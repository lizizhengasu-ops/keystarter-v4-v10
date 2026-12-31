import { useTranslation } from "react-i18next";

const versions = [
  {v:"6.2.0", d:"Answer-first sections on FAQ, Support, Contact and this page; category structured data; heading order cleaned up across templates"},
  {v:"6.1.0", d:"Licence type and binding rule stated on every product page; volume quote entry for fleet orders"},
  {v:"6.0.0", d:"Structured data unified across organisation, product, FAQ and breadcrumb markup; crawler policy documented"},
  {v:"5.2.0", d:"Guide series on OEM against Retail and Volume, bulk purchasing, and activation error codes"},
  {v:"5.1.0", d:"Prerender snapshots for all routes and products - full content visible without JavaScript execution"},
  {v:"5.0.0", d:"Performance: mobile PSI 57 to 78, product image srcset variants, deferred analytics, nginx static caching"},
  {v:"4.2.0", d:"Conversion: hero price anchor, catalog-derived pricing, test-product exclusion"},
  {v:"4.0.0", d:"Multi-language support, Polylang integration, product translations"},
  {v:"3.1.0", d:"i18n framework, LanguageSwitcher, 9 language files"},
  {v:"3.0.0", d:"Product API endpoint, SPA rebuild, cart improvements"},
  {v:"2.1.0", d:"CSP fix, keystarter-email-api v2.1, checkout improvements"},
  {v:"2.0.0", d:"React SPA launch, WooCommerce integration, checkout flow"},
  {v:"1.1.0", d:"Rank Math SEO, GA4, 12 blog articles"},
  {v:"1.0.0", d:"Initial launch with WooCommerce + React SPA"},
];

export default function ChangelogPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">{t("changelog.title")}</h1>
        <p className="text-[#5B6B7F] mb-10">{t("changelog.desc")}</p>
        <p className="text-sm text-[#3a3a3c] leading-7 mb-10">This page records storefront changes, not licence changes. Microsoft sets edition names, support dates and activation behaviour; we set how plainly those limits are stated before checkout. Entries run newest first, and the version number is the storefront build, unrelated to any Windows or Office release mentioned elsewhere on the site.</p>
        {versions.map((v,i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-[#e8e8ed] mb-4">
            <h2 className="text-xs font-bold text-[#0078d4] mb-1">v{v.v}</h2>
            <p className="text-sm text-[#1d1d1f]">{v.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
