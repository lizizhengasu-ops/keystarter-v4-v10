import { useState, useEffect } from "react";
import Portal from "../Portal";
import { useTranslation } from "react-i18next";
import { updateConsent } from "../tracking";

const CONSENT_KEY = "ks_cookie_consent";
const BANNER_ID = "ks-cookie-banner";

export default function CookieConsent() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        // P0-13: never render a second live instance (stale baked markup or
        // accidental remount must not stack banners — dead copies swallow clicks).
        if (document.getElementById(BANNER_ID)) return;
        const saved = localStorage.getItem(CONSENT_KEY);
        if (!saved) {
          setVisible(true);
        } else {
          updateConsent(saved === "accepted");
        }
      } catch {}
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    try { localStorage.setItem(CONSENT_KEY, "accepted"); } catch {}
    updateConsent(true);
    setVisible(false);
  };

  const reject = () => {
    try { localStorage.setItem(CONSENT_KEY, "rejected"); } catch {}
    updateConsent(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <Portal><div id={BANNER_ID} className="ks-rise fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-[520px] z-30 bg-white border border-[#D5E0EC] rounded-3xl shadow-[0_24px_48px_-20px_rgba(10,22,40,.35)] p-5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#33475E] leading-relaxed">
          {t("cookie_banner.text", "This site uses cookies to improve your experience and for analytics.")}{" "}
          <a href="/privacy" className="text-[#1E3A5F] underline underline-offset-2 hover:text-[#152A47]">{t("cookie_banner.privacy", "Privacy Policy")}</a>
          {t("cookie_banner.and", " and ")}
          <a href="/cookies" className="text-[#1E3A5F] underline underline-offset-2 hover:text-[#152A47]">{t("cookie_banner.cookie", "Cookie Policy")}</a>.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button onClick={reject}
            className="min-h-[44px] px-5 py-2 text-sm font-semibold border border-[#B9C6D6] rounded-full text-[#33475E] hover:border-[#0F6CBD] hover:text-[#0B5AA3] transition bg-white cursor-pointer">
            {t("cookie_banner.reject", "Reject All")}
          </button>
          <button onClick={accept}
            className="min-h-[44px] px-5 py-2 text-sm font-semibold bg-[#0F6CBD] text-white rounded-full hover:bg-[#0B5AA3] transition cursor-pointer border-none">
            {t("cookie_banner.accept", "Accept All")}
          </button>
        </div>
      </div>
    </div></Portal>
  );
}
