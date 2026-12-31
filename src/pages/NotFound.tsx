import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="ks-glow">
      <div className="ks-container py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="ks-eyebrow mb-3">Page not found</p>
          <div className="text-[64px] sm:text-[88px] leading-none font-extrabold tracking-tight text-[#0A1628] mb-4">{t("notfound.title")}</div>
          <p className="text-lg leading-relaxed text-[#41546B] mb-10 max-w-[52ch]">{t("notfound.subtitle")}</p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <Link to="/products" className="ks-card group block p-5 no-underline"><p className="font-bold text-[#0A1628] mb-1 group-hover:text-[#0B5AA3]">Products</p><p className="text-sm leading-relaxed text-[#41546B]">Licence type and binding rule on every card.</p></Link>
            <Link to="/tools/error-code-lookup" className="ks-card group block p-5 no-underline"><p className="font-bold text-[#0A1628] mb-1 group-hover:text-[#0B5AA3]">Error code lookup</p><p className="text-sm leading-relaxed text-[#41546B]">What the code on your screen means, and the next step.</p></Link>
            <Link to="/blog" className="ks-card group block p-5 no-underline"><p className="font-bold text-[#0A1628] mb-1 group-hover:text-[#0B5AA3]">Guides</p><p className="text-sm leading-relaxed text-[#41546B]">Activation, licensing and buying guides, searchable.</p></Link>
          </div>
          <Link to="/" className="ks-btn-primary no-underline">{t("notfound.back")} <span className="ks-arrow" aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  );
}
