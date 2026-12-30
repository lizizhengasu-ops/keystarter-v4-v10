import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/woocommerce";
import type { SPAProduct } from "../api/woocommerce";
import { useCart } from "../data/CartContext";
import ProductImage from "../components/ProductImage";
import CountdownTimer from "../components/CountdownTimer";
import { SPECIAL_OFFER_IDS } from "../data/constants";
import { SITE, filterBySiteCatalog } from "../site-config";

// categories removed - using filter tabs from homepage style

export default function StorePage() {
    const { t, i18n } = useTranslation();
  const [products, setProducts] = useState<SPAProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart, buyNow } = useCart();
  const [activeTab, setActiveTab] = useState("all");

  const filterTabs = [
    { key: "all", label: "All Products" },
    { key: "windows", label: "Windows" },
    { key: "office", label: "Office" },
    { key: "server", label: "Server / SQL" },
  ];

  // Test SKUs (payment-test products) are never shown to customers.
  const catalogProducts = products.filter(function(p) {
    return !/^(testms|shop1-payment-test)$/.test(p.slug || "");
  });

  const filteredProducts = activeTab === "all"
    ? catalogProducts
    : catalogProducts.filter(function(p) {
        var s = (p.slug || "").toLowerCase();
        if (activeTab === "windows") return /windows/.test(s) || /^win-/.test(s);
        if (activeTab === "office") return /office/.test(s);
        if (activeTab === "server") return /svr/.test(s) || /sql/.test(s);
        return true;
      });

  function countByTab(tabKey: string): number {
    if (tabKey === "all") return catalogProducts.length;
    return products.filter(function(p) {
      var s = (p.slug || "").toLowerCase();
      if (tabKey === "windows") return /windows/.test(s) || /^win-/.test(s);
      if (tabKey === "office") return /office/.test(s);
      if (tabKey === "server") return /svr/.test(s) || /sql/.test(s);
      return true;
    }).length;
  }

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    fetchProducts(i18n.language).then(data => {
      if (!cancelled) { setProducts(data); setLoading(false); }
    }).catch(err => {
      if (!cancelled) { setError(err.message); setLoading(false); }
    });
   return () => { cancelled = true; };
   }, [i18n.language]);

  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{t("store.title")}</h1>
        <p className="text-lg font-light max-w-2xl mx-auto">Genuine Microsoft product keys for Windows, Office, IoT Enterprise and Server/SQL — instant email delivery and a genuine delivery guarantee for worry-free compliance.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 pt-6 text-xs font-medium text-[#1d1d1f]/80">
        <span>Genuine OEM / Retail / Volume keys</span>
        <span>Instant email delivery</span>
        <span>14-day refund on unused keys</span>
        <span>Activation support included</span>
      </div>
      <div className="flex justify-center px-6 pt-6">
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-orange-50 border-2 border-[#ff6b35]/30 px-6 py-4 shadow-[0_8px_24px_rgba(255,107,53,0.12)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">Limited Time Offer ends in</span>
          <CountdownTimer large />
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 pt-10">
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
          <h2 className="text-lg font-bold mb-3">Microsoft product keys by category</h2>
          <p className="mb-4">Every Microsoft product key below is a genuine license key delivered by email. Choose the category that matches your device: desktop and laptop editions, perpetual Office suites, fixed-purpose IoT devices, or server workloads.</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><Link to="/product-category/windows" className="text-[#1E3A5F] underline underline-offset-2">Windows license keys</Link> — Windows 10 and 11 Home and Pro for PCs.</li>
            <li><Link to="/product-category/office" className="text-[#1E3A5F] underline underline-offset-2">Office license key</Link> — perpetual Office 2019 and 2021 Professional Plus, no subscription.</li>
            <li><Link to="/product-category/iot-enterprise" className="text-[#1E3A5F] underline underline-offset-2">IoT Enterprise license key</Link> — LTSC editions for kiosks, POS and embedded devices.</li>
            <li><Link to="/product-category/server-sql" className="text-[#1E3A5F] underline underline-offset-2">Server SQL license key</Link> — Windows Server IoT and SQL Server Runtime for business workloads.</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter Tabs - matching homepage style */}
          <div className="flex justify-center mb-10 py-2 overflow-x-auto">
            <div className="flex space-x-1.5 bg-white p-1.5 rounded-full border border-[#e8e8ed] shadow-[0_4px_12px_rgba(0,0,0,0.03)] whitespace-nowrap">
              {filterTabs.map(function(t) {
                var cnt = countByTab(t.key);
                return (
                  <button key={t.key}
                    onClick={function(){setActiveTab(t.key)}}
                    className={"px-6 py-2 rounded-full text-xs font-semibold transition " + (activeTab === t.key ? "bg-[#1d1d1f] text-white" : "text-[#6e6e73] hover:text-black")}
                  >
                    {t.label} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>
        
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[#e8e8ed]">
                <div className="shimmer w-full aspect-[4/3] rounded-xl mb-3" />
                <div className="shimmer h-4 w-3/4 mb-2 rounded" />
                <div className="shimmer h-3 w-1/2 mb-2 rounded" />
                <div className="shimmer h-8 w-full rounded-xl" />
              </div>
            ))}
          </div>
        )}
        
        {error && <div className="text-red-500 text-center py-8">{t("store.load_error")}</div>}
        
        {!loading && !error && (
          <div>
          <h2 className="text-xl font-bold mb-6 text-center">
            {activeTab === "windows" ? "Windows License Keys" : activeTab === "office" ? "Office Suites" : activeTab === "server" ? "Server & SQL Licenses" : "All License Keys"}
            {" "}({filterBySiteCatalog(filteredProducts).length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {filterBySiteCatalog(filteredProducts).map((x,i) => {
              const isSpecial = SPECIAL_OFFER_IDS.includes(x.slug);
              const orig = isSpecial ? (SITE.priceAnchors?.[x.slug] || x.regularPrice || 0) : 0;
              const off = x.price > 0 && orig > x.price ? Math.round((1 - x.price / orig) * 100) : 0;
              return (
              <div key={i} className={"bg-white rounded-2xl border p-5 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden " + (isSpecial ? "border-[#ff6b35]/40" : "border-[#e8e8ed]")}>
                {isSpecial && off > 0 && <div className="absolute top-0 right-0 bg-[#c2410c] text-white text-xs font-bold px-2 py-0.5 rounded-bl-lg">-{off}%</div>}
                <Link to={"/product/"+x.slug} className="block">
                  <ProductImage slug={x.slug} name={x.name} eager={i < 2} />
                  {isSpecial && <span className="inline-block text-xs font-bold uppercase tracking-wide text-[#c2410c] bg-orange-50 border border-orange-200 px-2 py-0.5 rounded mt-2 mb-2">Special Price</span>}
                  <h3 className="text-sm font-bold text-[#1d1d1f] mb-1">{x.name}</h3>
                  <p className="text-xs text-[#6e6e73] mb-4">{x.category || 'Microsoft License'}</p>
                  <ul className="space-y-1.5 mb-4 text-xs text-[#1d1d1f]/80 border-t border-[#f5f5f7] pt-3">
                    {(x.specs ? Object.entries(x.specs).slice(0, 4) : []).map(([_k,v],fi) => (
                      <li key={fi} className="flex items-start space-x-1.5"><span className="text-green-500 font-bold">✓</span><span>{v}</span></li>
                    ))}
                  </ul>
                </Link>
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <div className="flex items-baseline gap-1.5">
                    <span className={"text-xl font-extrabold " + (isSpecial ? "text-[#c2410c]" : "text-[#1d1d1f]")}>
                      {x.price > 0 ? new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(x.price) : "See price"}
                    </span>
                    {off > 0 && <span className="text-xs text-[#6e6e73] line-through">{new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(orig)}</span>}
                    </div>
                  </div>
                  {isSpecial && <CountdownTimer className="mb-3" />}
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); addToCart(x.slug, x.name, x.price); }}
                      className={"flex-1 border-2 text-xs font-semibold py-2 rounded-xl transition " + (isSpecial ? "border-[#c2410c] text-[#c2410c] hover:bg-orange-50" : "border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#E8EEF5]")}>{t("product.add_to_cart")}</button>
                    <button onClick={(e) => { e.stopPropagation(); buyNow(x.slug, x.name, x.price); }}
                      className={"flex-1 text-white text-xs font-semibold py-2 rounded-xl transition " + (isSpecial ? "bg-[#c2410c] hover:bg-[#b03a09]" : "bg-[#1E3A5F] hover:bg-[#152A47]")}>{t('product.buy_now', 'Buy Now')}</button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
          </div>
        )}
      </div>
    </div>
  );
}

