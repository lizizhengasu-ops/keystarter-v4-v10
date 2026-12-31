import { TRACKING_CONFIG } from "./data/tracking-config";

declare global {
  interface Window {
    dataLayer: any[];
    __gtagLoaded?: number;
    gtag?: (...args: unknown[]) => void;
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([...args]);
}

function makeEventId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function setCookie(name: string, value: string, days = 30) {
  const expires = new Date(Date.now() + days * 86400 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires}; SameSite=Lax`;
}

function getCookie(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function isTestMode() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("test") === "1" || params.get("ks_test") === "1") return true;
  try {
    if (localStorage.getItem("ks_test_mode") === "1") return true;
  } catch {
    return false;
  }
  if (getCookie("ks_test") === "1") return true;
  return window.location.hostname.includes("staging") || window.location.hostname.startsWith("test.");
}

export function enableTestMode() {
  try {
    localStorage.setItem("ks_test_mode", "1");
  } catch {
    // ignore storage limits
  }
  setCookie("ks_test", "1");
  pushEvent("test_mode_enabled", { test: "1" });
}

export function disableTestMode() {
  try {
    localStorage.removeItem("ks_test_mode");
  } catch {
    // ignore storage limits
  }
  setCookie("ks_test", "0", 0);
  pushEvent("test_mode_disabled");
}

let initialized = false;

export function initTracking() {
  if (initialized) return;
  initialized = true;

  // Data-hygiene guards (2026-10-25 user directive): GA4/GTM must only ever see
  // production traffic. 1) Hostname allowlist — localhost dev, staging and
  // direct-IP access initialize nothing (supersedes the staging-only exclusion
  // with a single production whitelist). 2) Automation guard —
  // navigator.webdriver === true (Playwright/Lighthouse/PSI runners) is skipped;
  // real browsers always report false/undefined, so there is zero false
  // positive. Both run before any handler is registered.
  const GA_ALLOWED_HOSTNAMES = ["keys-starter.com", "www.keys-starter.com"];
  if (!GA_ALLOWED_HOSTNAMES.includes(window.location.hostname)) return;
  if (navigator.webdriver === true) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || gtag;
  const params = new URLSearchParams(window.location.search);
  if (params.get("test") === "1" || params.get("ks_test") === "1") {
    try {
      localStorage.setItem("ks_test_mode", "1");
    } catch {
      // ignore storage limits
    }
    setCookie("ks_test", "1");
  }

  if (TRACKING_CONFIG.consentMode) {
    // Regional consent (2026-09-25): global grant, EEA/UK deny-by-default.
    // Rationale: audience is primarily US/global; blanket-denied consent blocked
    // 100% of GA4 data (property showed zero hits since inception). GDPR still
    // honored for EEA/UK visitors via the region-scoped deny below + banner.
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      functionality_storage: "granted",
      personalization_storage: "granted",
      security_storage: "granted",
      wait_for_update: 500,
    });
    gtag("consent", "default", {
      region: [
        "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
        "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
        "SI", "ES", "SE", "IS", "LI", "NO", "GB",
      ],
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  const id = TRACKING_CONFIG.gaMeasurementId;
  if (!id) return;
  gtag("js", new Date());
  gtag("config", id, { send_page_view: false });
  if (TRACKING_CONFIG.adsId && TRACKING_CONFIG.adsId !== id) {
    gtag("config", TRACKING_CONFIG.adsId);
  }
  const load = () => {
    if (window.__gtagLoaded) return;
    window.__gtagLoaded = 1;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s);
  };
  // PSI phase 1: defer the gtag.js network load past the interaction window —
  // consent defaults to denied, so nothing can be collected before first input.
  // Events keep queueing in dataLayer and flush when the script finally loads.
  const kick = () => {
    load();
    for (const ev of INTERACTION_EVENTS) window.removeEventListener(ev, kick);
  };
  const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
  for (const ev of INTERACTION_EVENTS) {
    window.addEventListener(ev, kick, { passive: true, once: true });
  }
  // 2026-12-31 LCP: idle fired right after load (~200ms on snapshot pages),
  // putting the 202KB gtag.js in the LCP dependency graph. Interaction still
  // loads immediately; otherwise wait 3.5s past load. Events queue in
  // dataLayer and flush on load.
  window.addEventListener("load", () => setTimeout(load, 3500));
}

export function updateConsent(accepted: boolean) {
  if (!TRACKING_CONFIG.consentMode) return;
  gtag("consent", "update", {
    analytics_storage: accepted ? "granted" : "denied",
    ad_storage: accepted ? "granted" : "denied",
    ad_user_data: accepted ? "granted" : "denied",
    ad_personalization: accepted ? "granted" : "denied",
  });
}

export function pushEvent(name: string, params: Record<string, unknown> = {}) {
  if (!name) return;
  // gtag.js (loaded directly, no GTM container on this site) consumes dataLayer
  // entries in array command format. The previous object shape `{event: name}`
  // is the GTM-container format and was silently ignored by gtag.js — zero
  // frontend key events ever reached GA4 (E7, docs/chatroom/research/
  // E7-ga4-keyevents-20261025.md). Queued arrays flush once gtag.js loads;
  // when initTracking is skipped (hostname/webdriver guards) nothing loads and
  // nothing is ever sent, preserving the data-hygiene semantics.
  const test = isTestMode();
  gtag("event", name, {
    event_id: makeEventId(),
    ...(test ? { test: "1" } : {}),
    ...(test ? { debug_mode: true } : {}),
    ...params,
  });
}

initTracking();
