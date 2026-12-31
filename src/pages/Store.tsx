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

  // Buyer-task partition (ia-redesign.md): retail first, devices/servers
  // after, IoT LTSC as a matrix instead of nine abbreviation cards.
  const isDevice = (slug: string) => /iot|svr|sql/.test(slug || "");
  const visible = filterBySiteCatalog(filteredProducts);
  const retail = visible.filter((p) => !isDevice(p.slug));
  const devices = visible.filter((p) => isDevice(p.slug));
  const bySlug = new Map(catalogProducts.map((p) => [p.slug, p]));
  const iotRows: Array<[string, string[]]> = [
    ["Windows 11 IoT Enterprise 2024 LTSC", ["win-11-iot-2024-entry", "win-11-iot-2024-value", "win-11-iot-2024-high-end"]],
    ["Windows 10 IoT Enterprise 2021 LTSC", ["win-10-iot-2021-entry", "win-10-iot-2021-value", "win-10-iot-2021-high-end"]],
    ["Windows 10 IoT Enterprise 2019 LTSC", ["win-10-iot-2019-entry", "win-10-iot-2019-value", "win-10-iot-2019-high-end"]],
    ["Windows 11 IoT Enterprise (multi-language)", ["win-11-iot-ml-entry", "win-11-iot-ml-value", "win-11-iot-ml-high-end"]],
  ];
  const priceOf = (slug: string) => {
    const p = bySlug.get(slug);
    return p && p.price > 0 ? new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(p.price) : "See price";
  };

  const card = (x: SPAProduct, i: number) => {
    const isSpecial = SPECIAL_OFFER_IDS.includes(x.slug);
    const orig = isSpecial ? (SITE.priceAnchors?.[x.slug] || x.regularPrice || 0) : 0;
    const off = x.price > 0 && orig > x.price ? Math.round((1 - x.price / orig) * 100) : 0;
    return (
      <div key={x.slug} className="ks-card p-5 flex flex-col relative overflow-hidden">
        {isSpecial && off > 0 && <div className="absolute top-0 right-0 bg-[#E8EEF5] text-[#1E3A5F] text-xs font-bold px-2 py-0.5 rounded-bl-lg">-{off}%</div>}
        <Link to={"/product/" + x.slug} className="block">
          <ProductImage slug={x.slug} name={x.name} eager={i < 2} />
          <h3 className="text-[17px] font-semibold leading-snug text-[#1d1d1f] mt-3 mb-1">{x.name}</h3><p className="text-sm text-[#515154]">Licence type &amp; binding on the product page · key by email</p>
        </Link>
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="ks-price text-xl">{x.price > 0 ? new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(x.price) : "See price"}</span>
            {off > 0 && <span className="text-xs text-[#6e6e73] line-through">{new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(orig)}</span>}
          </div>
          <div className="flex gap-2">
            <button onClick={(e) => { e.stopPropagation(); buyNow(x.slug, x.name, x.price); }}
              className="flex-1 min-h-[44px] bg-[#1E3A5F] hover:bg-[#152A47] text-white text-sm font-semibold rounded-full transition">{t("product.buy_now", "Buy Now")}</button>
            <button onClick={(e) => { e.stopPropagation(); addToCart(x.slug, x.name, x.price); }}
              className="flex-1 min-h-[44px] border border-[#e8e8ed] text-[#1d1d1f] hover:border-[#1E3A5F] hover:text-[#1E3A5F] text-sm font-semibold rounded-full transition">{t("product.add_to_cart")}</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="bg-[#f5f5f7] border-b border-[#e8e8ed]">
        <div className="ks-container pt-6 pb-5 sm:pt-10 sm:pb-8">
          <p className="ks-eyebrow mb-3">Products</p>
          <h1 className="ks-h1 font-bold mb-3">{t("store.title")}</h1>
          <p className="text-[15px] leading-snug sm:text-lg sm:leading-relaxed text-[#515154] max-w-2xl">Windows, Office, IoT Enterprise and Server/SQL keys. The licence type on each card — OEM, perpetual, device-bound — decides whether it fits your machine.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 pt-3.5 sm:pt-6 text-[13px] sm:text-sm font-medium text-[#515154]">
            <span>OEM Windows · perpetual Office · IoT/Server</span>
            <span>Key emailed after payment</span>
            <span>Retail and Microsoft 365 not listed</span>
          </div>
          <div className="flex flex-nowrap items-center gap-2 sm:gap-3 pt-3 sm:pt-5 text-[13px] sm:text-sm text-[#515154]"><span className="whitespace-nowrap"><span className="sm:hidden">Offer ends in</span><span className="hidden sm:inline">Current offer ends in</span></span><CountdownTimer /></div>
        </div>
      </div>

      <div className="ks-container py-5 sm:py-10">
        <div className="flex overflow-x-auto pb-2 mb-5 sm:mb-10">
          <div className="flex space-x-1.5 bg-[#f5f5f7] p-1.5 rounded-full border border-[#e8e8ed] whitespace-nowrap" role="tablist" aria-label="Product filter">
            {filterTabs.map(function (tb) {
              var cnt = countByTab(tb.key);
              return (
                <button key={tb.key}
                  onClick={function () { setActiveTab(tb.key) }}
                  className={"px-5 min-h-[40px] rounded-full text-sm font-semibold transition " + (activeTab === tb.key ? "bg-[#1E3A5F] text-white" : "text-[#6e6e73] hover:text-[#1d1d1f]")}
                >
                  {tb.label} ({cnt})
                </button>
              );
            })}
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="ks-card p-5">
                <div className="shimmer w-full aspect-[4/3] rounded-xl mb-3" />
                <div className="shimmer h-4 w-3/4 mb-2 rounded" />
                <div className="shimmer h-3 w-1/2 mb-2 rounded" />
                <div className="shimmer h-11 w-full rounded-full" />
              </div>
            ))}
          </div>
        )}

        {error && <div className="text-[#c2410c] text-center py-8">{t("store.load_error")}</div>}

        {!loading && !error && (
          <div>
            {retail.length > 0 && (
              <section aria-labelledby="retail-heading" className="mb-16">
                <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">01</span> Windows &amp; Office</p><h2 id="retail-heading" className="ks-h2 font-bold mb-2" data-reveal>For one PC</h2>
                <p className="text-sm sm:text-[15px] text-[#6e6e73] mb-4 sm:mb-8 max-w-2xl">Windows and Office for a machine you own and keep. OEM stays with its motherboard; perpetual Office redeems to one PC.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {retail.map((x, i) => card(x, i))}
                </div>
              </section>
            )}

            {devices.length > 0 && (
              <section aria-labelledby="device-heading">
                <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">02</span> IoT, Server &amp; SQL</p><h2 id="device-heading" className="ks-h2 font-bold mb-2" data-reveal>For devices &amp; servers</h2>
                <p className="text-[15px] text-[#6e6e73] mb-8 max-w-2xl">IoT Enterprise LTSC and Server/SQL for fixed-purpose devices. The IoT tier follows the processor — check the exact CPU model before ordering. Not sure which licence type fits? <Link to="/tools/license-chooser" className="text-[#1E3A5F] underline underline-offset-2">Answer three questions</Link>.</p>
                <div className="overflow-x-auto border border-[#e8e8ed] rounded-2xl mb-8">
                  <table className="w-full text-sm min-w-[640px]">
                    <thead>
                      <tr className="bg-[#f5f5f7] text-left">
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">IoT Enterprise LTSC</th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">Entry</th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">Value</th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">High End</th>
                      </tr>
                    </thead>
                    <tbody>
                      {iotRows.map(([label, slugs]) => (
                        <tr key={label} className="border-t border-[#e8e8ed]">
                          <th className="px-5 py-3 font-medium text-left text-[#3a3a3c]">{label}</th>
                          {slugs.map((slug) => (
                            <td key={slug} className="px-5 py-3">
                              <Link to={"/product/" + slug} className="text-[#1E3A5F] font-semibold hover:underline underline-offset-2">{priceOf(slug)}</Link>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {devices.filter((p) => !/iot/.test(p.slug) || /svr|sql/.test(p.slug)).map((x, i) => card(x, i))}
                </div>
              </section>
            )}
          </div>
        )}
<div className="grid md:grid-cols-2 gap-6 mt-16 mb-4">
          <div className="ks-card p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
            <h2 className="text-lg font-bold mb-3">Start with the device, not the edition</h2>
            <p className="mb-4">A desktop you will keep, an Office suite for one PC, a kiosk that must not change, a server counting cores — each takes a different licence type. Pick the category that matches the machine, then check the binding rule on the product page. A supplied key that will not activate, through no fault of yours, is swapped or refunded inside 14 days.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><Link to="/product-category/windows" className="text-[#1E3A5F] underline underline-offset-2">Windows license keys</Link> — Home for the everyday machine, Pro where BitLocker, Remote Desktop hosting or domain join actually get used.</li>
              <li><Link to="/product-category/office" className="text-[#1E3A5F] underline underline-offset-2">Office license key</Link> — 2019 or 2021 Professional Plus, paid once per PC; the version you install is the version the key must match.</li>
              <li><Link to="/product-category/iot-enterprise" className="text-[#1E3A5F] underline underline-offset-2">IoT Enterprise license key</Link> — frozen LTSC baselines for terminals and controllers, tiered by processor, shipped as stickers.</li>
              <li><Link to="/product-category/server-sql" className="text-[#1E3A5F] underline underline-offset-2">Server SQL license key</Link> — Server IoT and SQL Runtime, where the core count and client access decide the order before price enters it.</li>
            </ul>
          </div>
          <div className="ks-card p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
            <h2 className="text-lg font-bold mb-3">Four checks before the cart</h2>
            <p className="mb-4">Edition first. Open Settings on the target machine and read what is installed today, because a Pro key typed into a Home install, a 2021 Office key redeemed against 2019, or an LTSC sticker applied to a consumer image all fail in ways that look exactly like a bad key and are not.</p>
            <p className="mb-4">Then the binding rule. OEM Windows stays with its motherboard through reinstalls and drive swaps, and dies with that board; IoT and server stickers belong to the device they were affixed to; perpetual Office redeems into a Microsoft account for one PC. If the machine is about to be rebuilt, sold or moved to another role, that sentence matters more than any card below.</p>
            <p className="mb-4">Dates third. Windows 10 support ended in October 2025, Office 2019 with it, Office 2021 runs to October 2026, and the LTSC releases stretch from 2029 to 2034 depending on the baseline — each product page states its own horizon, and buying against a date you have not read is how a cheap key becomes an expensive migration.</p>
            <p>Counting last. One key per PC unless the listing is an explicit pack, sixteen cores per server listing, CALs counted separately for everyone reaching a server, and processor tiers checked by exact CPU model for IoT. Send the device model and quantity through the B2B page when the count is not obvious; a two-minute check beats a wrong sticker.</p>
          </div>
        </div>

              </div>
    </div>
  );
}