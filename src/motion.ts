// Scroll damping + cursor follow (Tony 2027-01-02, staging trial).
// Self-written, no library: wheel input is eased toward a target with a
// time-based lerp; native scrolling stays authoritative for keyboard,
// scrollbar drag, anchors, find-in-page and touch. Desktop fine-pointer
// only; prefers-reduced-motion disables both effects entirely.
//
// Tune feel here — one place. Values from award-site research
// (scroll-damping-20270102/REPORT.md): Lenis lerp 0.1 is the SOTD
// consensus (Daddy Yankee SOTD 0.1, Signal-A 0.12, Agrumea syncTouch
// 0.085, 99-SOTD survey 0.1-0.14); tau 165ms = lerp ~0.096/frame@60fps.
// Cursor: 6px dot + 36px ring is the repeated SOTD pattern, hover grow
// to ~60px, ring lag lerp 0.08-0.18 (tau 100ms = ~0.15).
//   smaller TAU = tighter/snappier, larger = floatier.
export const MOTION = {
  scrollTauMs: 165,
  cursorTauMs: 100,
  cursorRingPx: 36,
  cursorDotPx: 6,
  cursorHoverScale: 1.7,
} as const;

let target = 0;
let current = 0;
let raf = 0;
let lastSet = -1;
let lastT = 0;
let enabled = false;

const maxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
const clamp = (v: number) => Math.min(maxScroll(), Math.max(0, v));

function stopAnim(sync = true) {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  if (sync) target = current = window.scrollY;
}

export function resetScrollDamping() {
  stopAnim(false);
  target = current = 0;
  lastSet = -1;
}

function frame(t: number) {
  const dt = Math.min(50, t - lastT || 16.7);
  lastT = t;
  const k = 1 - Math.exp(-dt / MOTION.scrollTauMs);
  current += (target - current) * k;
  if (Math.abs(target - current) < 0.5) current = target;
  lastSet = current;
  window.scrollTo(0, current);
  if (current !== target) {
    raf = requestAnimationFrame(frame);
  } else {
    raf = 0;
  }
}

function onWheel(e: WheelEvent) {
  if (!enabled || e.ctrlKey || e.metaKey) return; // pinch-zoom untouched
  if (location.pathname.startsWith("/cart")) return;
  if (document.body.style.overflow === "hidden") return; // drawer/modal open
  const el = e.target instanceof HTMLElement ? e.target : null;
  if (el?.closest("textarea, select, [data-native-scroll]")) return;
  // Nested scrollable region under the pointer keeps native behaviour.
  for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 2) {
      const oy = getComputedStyle(n).overflowY;
      if (oy === "auto" || oy === "scroll") return;
    }
  }
  e.preventDefault();
  const scale = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1;
  if (!raf) target = current = window.scrollY;
  target = clamp(target + e.deltaY * scale);
  if (!raf) {
    lastT = performance.now();
    raf = requestAnimationFrame(frame);
  }
}

function onScroll() {
  // External scroll (keyboard, scrollbar, anchor, find-in-page): yield.
  if (raf && Math.abs(window.scrollY - lastSet) > 2) stopAnim();
  if (!raf) target = current = window.scrollY;
}

function onKey(e: KeyboardEvent) {
  if (["PageDown", "PageUp", "Home", "End", "ArrowDown", "ArrowUp", " "].includes(e.key)) {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    stopAnim();
  }
}

export function initScrollDamping() {
  if (enabled) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  enabled = true;
  // CSS smooth would double-animate every programmatic scrollTo.
  document.documentElement.style.scrollBehavior = "auto";
  target = current = window.scrollY;
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("mousedown", () => stopAnim(), { passive: true });
  window.addEventListener("touchstart", () => stopAnim(), { passive: true });
  // In-page anchors glide with the same damping (CSS smooth is off above).
  document.addEventListener("click", (e) => {
    const a = e.target instanceof HTMLElement ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (!a) return;
    const id = a.getAttribute("href")!.slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, "", "#" + id);
    current = window.scrollY;
    target = clamp(el.getBoundingClientRect().top + window.scrollY - 88);
    if (!raf) {
      lastT = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });
}

/* ---- Cursor follow: small dot + trailing ring, native cursor kept ---- */
export function initCursorFollow() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.querySelector(".ks-cursor-ring")) return;

  const ring = document.createElement("div");
  ring.className = "ks-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  const dot = document.createElement("div");
  dot.className = "ks-cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  const base =
    "position:fixed;top:0;left:0;pointer-events:none;z-index:9998;border-radius:9999px;opacity:0;will-change:transform;";
  ring.style.cssText =
    base +
    `width:${MOTION.cursorRingPx}px;height:${MOTION.cursorRingPx}px;border:1.5px solid rgba(15,108,189,.55);transition:opacity .25s;`;
  dot.style.cssText =
    base +
    `width:${MOTION.cursorDotPx}px;height:${MOTION.cursorDotPx}px;background:rgba(15,108,189,.85);transition:opacity .25s;`;
  document.body.append(ring, dot);

  let mx = -100, my = -100, rx = -100, ry = -100, scale = 1, scaleT = 1;
  let cRaf = 0, cLast = 0, visible = false;

  const draw = (t: number) => {
    const dt = Math.min(50, t - cLast || 16.7);
    cLast = t;
    const k = 1 - Math.exp(-dt / MOTION.cursorTauMs);
    rx += (mx - rx) * k;
    ry += (my - ry) * k;
    scale += (scaleT - scale) * Math.min(1, dt / 90);
    ring.style.transform = `translate(${rx - MOTION.cursorRingPx / 2}px,${ry - MOTION.cursorRingPx / 2}px) scale(${scale})`;
    dot.style.transform = `translate(${mx - MOTION.cursorDotPx / 2}px,${my - MOTION.cursorDotPx / 2}px)`;
    if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 || Math.abs(scaleT - scale) > 0.01) {
      cRaf = requestAnimationFrame(draw);
    } else cRaf = 0;
  };
  const kick = () => {
    if (!cRaf) { cLast = performance.now(); cRaf = requestAnimationFrame(draw); }
  };

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx; ry = my;
      ring.style.opacity = "1"; dot.style.opacity = "1";
    }
    const t = e.target as HTMLElement | null;
    const interactive = !!t?.closest("a, button, [role='button'], input, select, textarea, label, summary");
    scaleT = interactive ? MOTION.cursorHoverScale : 1;
    ring.style.borderColor = interactive ? "rgba(15,108,189,.9)" : "rgba(15,108,189,.55)";
    kick();
  }, { passive: true });
  window.addEventListener("mousedown", () => { scaleT = 0.8; kick(); }, { passive: true });
  window.addEventListener("mouseup", () => { scaleT = 1; kick(); }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => {
    visible = false;
    ring.style.opacity = "0"; dot.style.opacity = "0";
  });
}
