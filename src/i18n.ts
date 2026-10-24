import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./i18n/en.json";

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en", "ja", "ko", "es", "pt", "fr"],
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "ks_lang",
    },
    backend: { loadPath: "/i18n/{{lng}}.json" },
    interpolation: { escapeValue: false },
    react: {
      useSuspense: false,
    },
    resources: {
      en: { translation: en },
    },
  });

i18n.on("languageChanged", (lng) => {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lng || "en";
    // Only the home route owns this translated SEO title. Inner pages
    // (product/blog/...) get their title from SeoManager per route — an
    // unconditional reset here used to wipe it to the home title whenever
    // the visitor switched language on an inner page.
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (path === "/") {
      document.title = i18n.t("seo.title", "KeyStarter - Buy Genuine Windows & Office Keys Online");
    }
  }
});

export default i18n;
