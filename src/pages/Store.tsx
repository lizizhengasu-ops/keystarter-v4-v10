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
        <p className="text-lg font-light max-w-2xl mx-auto">Windows, Office, IoT Enterprise and Server/SQL keys. The licence type on each card — OEM, perpetual, device-bound — decides whether it fits your machine.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 pt-6 text-xs font-medium text-[#1d1d1f]/80">
        <span>OEM Windows · perpetual Office · IoT/Server</span>
        <span>Key emailed after payment</span>
        <span>Retail and Microsoft 365 not listed</span>
      </div>
      <div className="flex justify-center px-6 pt-6">
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-orange-50 border-2 border-[#ff6b35]/30 px-6 py-4 shadow-[0_8px_24px_rgba(255,107,53,0.12)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">Limited Time Offer ends in</span>
          <CountdownTimer large />
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 pt-10">
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
          <h2 className="text-lg font-bold mb-3">Start with the device, not the edition</h2>
          <p className="mb-4">A desktop you will keep, an Office suite for one PC, a kiosk that must not change, a server counting cores — each takes a different licence type. Pick the category that matches the machine, then check the binding rule on the product page. A supplied key that will not activate, through no fault of yours, is swapped or refunded inside 14 days.</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><Link to="/product-category/windows" className="text-[#1E3A5F] underline underline-offset-2">Windows license keys</Link> — Home for the everyday machine, Pro where BitLocker, Remote Desktop hosting or domain join actually get used.</li>
            <li><Link to="/product-category/office" className="text-[#1E3A5F] underline underline-offset-2">Office license key</Link> — 2019 or 2021 Professional Plus, paid once per PC; the version you install is the version the key must match.</li>
            <li><Link to="/product-category/iot-enterprise" className="text-[#1E3A5F] underline underline-offset-2">IoT Enterprise license key</Link> — frozen LTSC baselines for terminals and controllers, tiered by processor, shipped as stickers.</li>
            <li><Link to="/product-category/server-sql" className="text-[#1E3A5F] underline underline-offset-2">Server SQL license key</Link> — Server IoT and SQL Runtime, where the core count and client access decide the order before price enters it.</li>
          </ul>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 pt-6">
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
          <h2 className="text-lg font-bold mb-3">Four checks before the cart</h2>
          <p className="mb-4">Edition first. Open Settings on the target machine and read what is installed today, because a Pro key typed into a Home install, a 2021 Office key redeemed against 2019, or an LTSC sticker applied to a consumer image all fail in ways that look exactly like a bad key and are not.</p>
          <p className="mb-4">Then the binding rule. OEM Windows stays with its motherboard through reinstalls and drive swaps, and dies with that board; IoT and server stickers belong to the device they were affixed to; perpetual Office redeems into a Microsoft account for one PC. If the machine is about to be rebuilt, sold or moved to another role, that sentence matters more than any card below.</p>
          <p className="mb-4">Dates third. Windows 10 support ended in October 2025, Office 2019 with it, Office 2021 runs to October 2026, and the LTSC releases stretch from 2029 to 2034 depending on the baseline — each product page states its own horizon, and buying against a date you have not read is how a cheap key becomes an expensive migration.</p>
          <p>Counting last. One key per PC unless the listing is an explicit pack, sixteen cores per server listing, CALs counted separately for everyone reaching a server, and processor tiers checked by exact CPU model for IoT. Send the device model and quantity through the B2B page when the count is not obvious; a two-minute check beats a wrong sticker.</p>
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
                  <h3 className="text-sm font-bold text-[#1d1d1f] mt-2 mb-1">{x.name}</h3>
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

