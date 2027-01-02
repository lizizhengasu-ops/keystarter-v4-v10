import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/woocommerce";
import type { SPAProduct } from "../api/woocommerce";
import { useCart } from "../data/CartContext";
import ProductImage from "../components/ProductImage";
import CountdownTimer from "../components/CountdownTimer";
import CtaBand from "../components/CtaBand";
import { SPECIAL_OFFER_IDS } from "../data/constants";
import { SITE, filterBySiteCatalog } from "../site-config";
import { Verdict, Rail, EntryCards, Fold, Plates } from "../components/R7";
import { KeySpecimen, EditionLadder, IndexRows, BindingMap, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { CatalogLedger, NextRows } from "../components/R9";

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

  const bindingOf = (slug: string): [string, string] => {
    if (/bundle/.test(slug)) return ["Bundle", "OEM Windows + perpetual Office · key by email"];
    if (/office/.test(slug)) return ["Perpetual", /3pc|5pc|pack/.test(slug) ? "Perpetual · multi-PC pack · key by email" : "Perpetual · 1 PC · key by email"];
    if (/iot/.test(slug)) return ["IoT LTSC", "Device-bound · tier by processor · sticker"];
    if (/svr|sql/.test(slug)) return ["Server / SQL", "Core & CAL rules on the product page"];
    return ["OEM", "OEM · binds to motherboard · key by email"];
  };
  const card = (x: SPAProduct, i: number) => {
    const isSpecial = SPECIAL_OFFER_IDS.includes(x.slug);
    const orig = isSpecial ? (SITE.priceAnchors?.[x.slug] || x.regularPrice || 0) : 0;
    const off = x.price > 0 && orig > x.price ? Math.round((1 - x.price / orig) * 100) : 0;
    return (
      <div key={x.slug} className="ks-card p-5 flex flex-col relative overflow-hidden">
        {isSpecial && off > 0 && <div className="absolute top-0 right-0 bg-[#E8EEF5] text-[#1E3A5F] text-xs font-bold px-2 py-0.5 rounded-bl-lg">-{off}%</div>}
        <Link to={"/product/" + x.slug} className="block group">
          <div className="relative">
            <ProductImage slug={x.slug} name={x.name} eager={i < 2} />
            <span className="ks-chip absolute top-3 left-3 z-[2]">{bindingOf(x.slug)[0]}</span>
          </div>
          <h3 className="text-[17px] font-bold leading-snug text-[#0A1628] mt-3 mb-1 group-hover:text-[#0B5AA3] transition-colors">{x.name}</h3>
          <p className="text-[15px] text-[#41546B]">{bindingOf(x.slug)[1]}</p>
        </Link>
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="ks-price text-[22px]">{x.price > 0 ? new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(x.price) : "See price"}</span>
            {off > 0 && <span className="text-xs text-[#6e6e73] line-through">{new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(orig)}</span>}
          </div>
          <div className="ks-buyrow flex items-center gap-3">
            <button onClick={(e) => { e.stopPropagation(); buyNow(x.slug, x.name, x.price); }}
              className="flex-1 min-h-[48px] bg-[#0F6CBD] hover:bg-[#0B5AA3] text-white text-sm font-semibold rounded-full transition">{t("product.buy_now", "Buy Now")}</button>
            <button onClick={(e) => { e.stopPropagation(); addToCart(x.slug, x.name, x.price); }}
              className="min-h-[48px] px-1 text-sm font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82] whitespace-nowrap">{t("product.add_to_cart")}</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="ks-glow border-b border-[#D5E0EC]">
        <div className="ks-container pt-6 pb-5 sm:pt-12 sm:pb-10 lg:grid lg:grid-cols-[1fr_360px] lg:gap-14 lg:items-start">
          <div>
          <p className="ks-eyebrow mb-3">Products</p>
          <h1 className="ks-h1 font-bold mb-3">{t("store.title")}</h1>
          <p className="text-[15px] leading-snug sm:text-lg sm:leading-relaxed text-[#515154] max-w-2xl">The licence type on each card decides the fit. Price comes second.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-3.5 sm:pt-6 text-sm font-medium text-[#33475E]">
            <span><span aria-hidden="true" className="text-[#107C41] font-bold mr-1.5">✓</span>OEM Windows · perpetual Office · IoT/Server</span>
            <span><span aria-hidden="true" className="text-[#107C41] font-bold mr-1.5">✓</span>Key emailed after payment</span>
            <span><span aria-hidden="true" className="text-[#107C41] font-bold mr-1.5">✓</span>Retail and Microsoft 365 not listed</span>
          </div>
          <CatalogLedger />
          <KeySpecimen note="Every card below delivers this object: five groups of five, by email, bound as the card states." /><BindingMap />
          <div className="flex flex-nowrap items-center gap-3 sm:gap-4 pt-4 sm:pt-6 text-sm text-[#41546B]"><span className="whitespace-nowrap font-medium"><span className="sm:hidden">Offer ends in</span><span className="hidden sm:inline">Current offer ends in</span></span><CountdownTimer /></div>
          </div>
          <aside className="hidden lg:block ks-card bg-white p-6" aria-label="Licence type quick check">
            <p className="ks-eyebrow mb-4">Which type fits?</p>
            <ul className="space-y-4 text-[15px] leading-relaxed text-[#33475E]">
              <li><strong className="text-[#0A1628]">OEM Windows</strong> — one PC, stays with its motherboard.</li>
              <li><strong className="text-[#0A1628]">Perpetual Office</strong> — paid once, redeems to one PC.</li>
              <li><strong className="text-[#0A1628]">IoT / Server</strong> — fixed devices; tier and core rules first.</li>
            </ul>
            <Link to="/tools/license-chooser" className="ks-action-link inline-block mt-5 text-sm">Answer three questions <span className="ks-arrow" aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </div>

      <div className="ks-container py-5 sm:py-10">
        <div className="ks-filterbar flex overflow-x-auto mb-5 sm:mb-10 ks-fade-x ks-no-scrollbar">
          <div className="flex space-x-1.5 bg-[#f5f5f7] p-1.5 rounded-full border border-[#e8e8ed] whitespace-nowrap" role="tablist" aria-label="Product filter">
            {filterTabs.map(function (tb) {
              var cnt = countByTab(tb.key);
              return (
                <button key={tb.key}
                  onClick={function () { setActiveTab(tb.key) }}
                  className={"px-5 min-h-[40px] rounded-full text-sm font-semibold transition " + (activeTab === tb.key ? "bg-[#1E3A5F] text-white" : "text-[#6e6e73] hover:text-[#1d1d1f]")}
                >
                  {tb.label} <span className="font-medium opacity-70">({cnt})</span>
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

        {error && <div className="ks-empty" role="alert"><h2>Catalogue did not load</h2><p>{t("store.load_error")}</p><button type="button" onClick={() => window.location.reload()} className="ks-btn-secondary">Try again</button></div>}

        {!loading && !error && (
          <div>
            {retail.length > 0 && (
              <section aria-labelledby="retail-heading" className="mb-10">
                <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">01</span> Windows &amp; Office</p><h2 id="retail-heading" className="ks-h2 font-bold mb-2" data-reveal>For one PC</h2>
                <p className="text-[15px] text-[#41546B] mb-4 sm:mb-8 max-w-2xl">OEM stays with its motherboard. Office redeems to one PC.</p>
                <div className="ks-prod-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {retail.map((x, i) => card(x, i))}
                  {retail.length % 3 === 1 && (
                    <div className="ks-card ks-spotlight ks-store-cta bg-[#F6F9FC] p-6 sm:p-8 flex flex-col justify-center sm:col-span-2" data-reveal>
                      <p className="ks-eyebrow mb-3">Not sure which fits?</p>
                      <p className="text-xl sm:text-2xl font-bold leading-snug text-[#0A1628] mb-4">Answer three questions before the cart.</p>
                      <div className="ks-plate grid-cols-1 sm:grid-cols-3 mb-6">
                        <div><p className="ks-plate-k">Q1</p><p className="ks-plate-v">How many PCs?</p></div>
                        <div><p className="ks-plate-k">Q2</p><p className="ks-plate-v">Motherboard stays?</p></div>
                        <div><p className="ks-plate-k">Q3</p><p className="ks-plate-v">Licence must move?</p></div>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#33475E] mb-6 max-w-[56ch]">Including when the honest answer is a licence we do not sell.</p>
                      <div className="flex flex-wrap gap-3">
                        <Link to="/tools/license-chooser" className="ks-btn-primary no-underline">Which licence type fits? <span className="ks-arrow" aria-hidden="true">→</span></Link>
                        <a href="/compare/windows-11-pro-vs-home" className="ks-btn-secondary no-underline">Compare editions</a>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {devices.length > 0 && (
              <section aria-labelledby="device-heading">
                <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">02</span> IoT, Server &amp; SQL</p><h2 id="device-heading" className="ks-h2 font-bold mb-2" data-reveal>For devices &amp; servers</h2>
                <p className="text-[15px] text-[#41546B] mb-8 max-w-2xl">Tier follows the exact CPU model. Not sure? <Link to="/tools/license-chooser" className="text-[#1E3A5F] underline underline-offset-2">Answer three questions</Link>.</p>
                <div className="ks-table-wrap ks-compare-wrap mb-6" data-reveal>
                  <table className="ks-table ks-compare min-w-[640px]">
                    <thead>
                      <tr className="bg-[#f5f5f7] text-left">
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">IoT Enterprise LTSC</th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">Entry<span className="block text-[13px] font-medium text-[#46586E]">Basic kiosk class</span></th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">Value<span className="block text-[13px] font-medium text-[#46586E]">Standard POS / IPC</span></th>
                        <th className="px-5 py-3 font-semibold text-[#1d1d1f]">High End<span className="block text-[13px] font-medium text-[#46586E]">Performance hardware</span></th>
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
                <Plates items={[["Entry","Tier","basic kiosk class"],["Value","Tier","standard POS / IPC"],["High End","Tier","performance hardware"],["Exact CPU","Decides","suffixes matter"]]} />
                <p className="ks-statusline mb-8"><span className="ks-dot" aria-hidden="true" />Tier by exact CPU model · Release by certification · Sticker delivery</p>
                <p className="ks-eyebrow mb-4">Server &amp; SQL listings</p>
                <div className="ks-prod-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {devices.filter((p) => !/iot/.test(p.slug) || /svr|sql/.test(p.slug)).map((x, i) => card(x, i))}
                </div>
              </section>
            )}
          </div>
        )}
<EditionLadder /><SnapRail title="Reading a card sideways" items={[["Edition","Home, Pro, IoT or Server — capability first."],["Binding","Stated on the card before checkout."],["Delivery","By email, usually within 10 minutes."],["Window","14 days to replace or refund."]]} />
<div className="ks-chapter max-w-3xl mt-12"><p className="ks-eyebrow"><span className="ks-chapter-num">03</span> Before you order</p><h2 className="ks-section-title" data-reveal>Read the binding rule, then the price</h2></div>
<Verdict sub="Edition, binding, dates, counting — in that order, before any card.">Four things to check before you add anything to the cart</Verdict>
        <Rail label="Four checks before the cart" steps={[
          ["Edition ✓", "Read it in Settings on the target machine"],
          ["Binding ✓", "OEM dies with the board; stickers stay on the device"],
          ["Dates ✓", "Win10/Office 2019 ended Oct 2025; LTSC to 2029–2034"],
          ["Counting ✓", "One key per PC; 16 cores; CALs separate; exact CPU tier"],
        ]} />
        <EntryCards items={[
          ["home", "Windows keys", "Home everyday · Pro for BitLocker / RDP / domain", "/product-category/windows"],
          ["doc", "Office keys", "2019 or 2021, paid once per PC", "/product-category/office"],
          ["cpu", "IoT Enterprise", "Frozen LTSC, tiered by processor, stickers", "/product-category/iot-enterprise"],
          ["layers", "Server & SQL", "Core count + CALs decide the order", "/product-category/server-sql"],
        ]} />
        <Fold title="Read the full binding rule">
<div className="grid md:grid-cols-1 gap-6">
          <div className="ks-card p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
            <h3 className="text-xl font-bold text-[#0A1628] mb-3">Start with the device, not the edition</h3>
            <p className="mb-4">A desktop you will keep, an Office suite for one PC, a kiosk that must not change, a server counting cores — each takes a different licence type. Pick the category that matches the machine, then check the binding rule on the product page. A supplied key that will not activate, through no fault of yours, is swapped or refunded inside 14 days.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><Link to="/product-category/windows" className="text-[#1E3A5F] underline underline-offset-2">Windows license keys</Link> — Home for the everyday machine, Pro where BitLocker, Remote Desktop hosting or domain join actually get used.</li>
              <li><Link to="/product-category/office" className="text-[#1E3A5F] underline underline-offset-2">Office license key</Link> — 2019 or 2021 Professional Plus, paid once per PC; the version you install is the version the key must match.</li>
              <li><Link to="/product-category/iot-enterprise" className="text-[#1E3A5F] underline underline-offset-2">IoT Enterprise license key</Link> — frozen LTSC baselines for terminals and controllers, tiered by processor, shipped as stickers.</li>
              <li><Link to="/product-category/server-sql" className="text-[#1E3A5F] underline underline-offset-2">Server SQL license key</Link> — Server IoT and SQL Runtime, where the core count and client access decide the order before price enters it.</li>
            </ul>
          </div>
          <div className="ks-card p-6 sm:p-8 text-[15px] leading-7 text-[#3a3a3c]">
            <h3 className="text-xl font-bold text-[#0A1628] mb-4">Four checks before the cart</h3>
            <ol className="space-y-0">
              {[["01 · Edition","Open Settings on the target machine and read what is installed today, because a Pro key typed into a Home install, a 2021 Office key redeemed against 2019, or an LTSC sticker applied to a consumer image all fail in ways that look exactly like a bad key and are not."],
                ["02 · Binding rule","OEM Windows stays with its motherboard through reinstalls and drive swaps, and dies with that board; IoT and server stickers belong to the device they were affixed to; perpetual Office redeems into a Microsoft account for one PC. If the machine is about to be rebuilt, sold or moved to another role, that sentence matters more than any card."],
                ["03 · Dates","Windows 10 support ended in October 2025, Office 2019 with it, Office 2021 runs to October 2026, and the LTSC releases stretch from 2029 to 2034 depending on the baseline — each product page states its own horizon."],
                ["04 · Counting","One key per PC unless the listing is an explicit pack, sixteen cores per server listing, CALs counted separately, and processor tiers checked by exact CPU model for IoT. Send the device model and quantity through the B2B page when the count is not obvious."]].map(([h,d]) => (
                <li key={h} className="border-t border-[#E7EEF6] py-4 first:border-t-0 first:pt-0"><strong className="block text-[#0A1628] mb-1"><span className="font-mono text-[13px] text-[#0B5AA3] mr-2">{h.split(" · ")[0]}</span>{h.split(" · ")[1]}</strong>{d}</li>
              ))}
            </ol>
          </div>
        </div>
        </Fold>
        <div className="mt-14">
          <div className="ks-container"><CropPlate glyph="5×5" label="Every card, same object" rows={[["Groups","Five groups of five characters."],["Price","Live from the store, never printed in copy."],["After","Activation binds it as the card states."]]} /><TimeScale /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /><NextRows rows={[{k:"Not sure which type",v:"Four questions, including “buy nothing” where that is the answer",to:"/tools/license-chooser"},{k:"Error code on screen",v:"Look it up before buying a second key",to:"/tools/error-code-lookup"},{k:"Five or more PCs",v:"Written volume quote within 24 hours",to:"/b2b"}]} /></div>
          <CtaBand bare eyebrow="Ready when the checks pass" title="Pick the card that matches the machine"
            lede="Live price on the card. Key by email. 14-day cover. Five or more? Quote in 24 hours."
            primary={{ label: "Back to the catalog", to: "/products" }}
            secondary={{ label: "Get a volume quote", to: "/b2b" }}
            aside={[
              { k: "Edition", v: "Read it in Settings first" },
              { k: "Binding", v: "Stated on every card" },
              { k: "Delivery", v: "Key by email · stickers ship" },
              { k: "Cover", v: "14-day replacement or refund", to: "/refund" },
            ]} />
        </div>

              </div>
    </div>
  );
}