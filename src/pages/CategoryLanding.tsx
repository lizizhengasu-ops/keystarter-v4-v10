import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProducts } from "../api/woocommerce";
import type { SPAProduct } from "../api/woocommerce";
import { useCart } from "../data/CartContext";
import ProductImage from "../components/ProductImage";
import { SPECIAL_OFFER_IDS } from "../data/constants";
import { SITE, filterBySiteCatalog } from "../site-config";
import CtaBand from "../components/CtaBand";
import { Verdict, Decide, Matrix, Timeline, Split, Rail, Fold, Cards, Plates } from "../components/R7";
import { EditionLadder, RouteTrack, BindingMap, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { SupportLine, NextRows, bindingLine } from "../components/R9";

// Category landing pages for /product-category/:slug (SEO landing routes).
// Copy blocks target the commercial keyword clusters; grid reuses the Store card.

interface CatMeta {
  qa: string;
  h1: string;
  lead: string;
  copyHtml: string;
}

const CATEGORIES: Record<string, CatMeta> = {
  windows: {
    qa: "Every Windows key in this category is OEM: one PC, bound to its motherboard.",
    h1: "Windows License Keys — Windows 10 & 11",
    lead: "OEM Home and Pro keys for a PC you plan to keep. Read the binding rule before the price.",
    copyHtml: `<p><strong>First question: will this motherboard stay?</strong> Every key below is OEM, so it activates one PC and binds to that board. Reinstall on the same board whenever you like. Swap the board and you need a new key. If a move to another machine is already in your plans, stop here — you want a transferable Retail licence, which this catalog does not list.</p>
<p><strong>Home or Pro?</strong> Home covers everyday use, gaming and study. Pro adds BitLocker encryption, Remote Desktop host, Hyper-V and domain join. Buy Pro for those features, not for speed; on the same hardware the two editions run alike.</p>
<ul>
<li><strong>Windows 11</strong> — for hardware that meets Windows 11 requirements. Check TPM and CPU support before ordering; a key does not waive them.</li>
<li><strong>Windows 10</strong> — for machines that cannot run Windows 11. Check Microsoft's support dates for the edition before committing a machine you rely on.</li>
<li><strong>"Official" listings</strong> — Microsoft Direct OEM, delivered with an order screenshot. Still OEM, still motherboard-bound; the screenshot is paperwork, not transfer rights.</li>
</ul>
<p>Edition mismatch is the failure we see most: a Pro key typed into a Home install reads as an invalid key. Confirm the installed edition in Settings first, then follow the <a href="/guide/activate-windows-11">Windows 11 activation guide</a>. A Windows key from us that refuses to activate on the right edition, through no fault of yours, gets replaced or refunded within 14 days.</p>
<p><strong>Windows 11 or Windows 10 is a hardware question before it is a preference.</strong> Windows 11 wants TPM 2.0, Secure Boot capability and a supported processor; a key does not waive any of that, and setup will say so plainly. Windows 10 support ended on 14 October 2025, with consumer ESU stretching security updates to 12 October 2027 for enrolled machines. Buying Windows 10 today therefore means naming the reason — a legacy driver, an instrument, a validated application — and the date the machine retires or migrates.</p>
<p><strong>Direct-order listings versus plain OEM.</strong> Both activate the same edition on the same board-bound terms. The direct-order tier arrives with a screenshot of the Microsoft order, which belongs in an asset file; the plain listing arrives as a key by email. Choose on paperwork, not on features, because the Windows that ends up on the PC does not differ.</p>
<p>Before checkout, read the installed edition in Settings, System, About. Pro keys upgrade a Home install in place and keep files; Home keys do not downgrade a Pro install; neither activates Enterprise or Education. Reinstalls on the same motherboard are fine whenever the machine needs a clean start. Five identical PCs are served by the 5-PC pack below, each key binding to its own board and recorded against its own hostname.</p>`,
  },
  office: {
    qa: "Perpetual Office 2019/2021 Professional Plus, for one Windows PC each, paid once and then owned outright. No subscription. No cloud services.",
    h1: "Office License Key — 2019 & 2021 Professional Plus",
    lead: "Paid once, installed on one Windows PC. Pick the version you will actually install.",
    copyHtml: `<p><strong>2019 or 2021 is an installation decision, not an upgrade path,</strong> and the two keys are not interchangeable in either direction. A 2019 key activates Office 2019. A 2021 key activates Office 2021. Decide which version the machine will run, then buy that key.</p>
<ul>
<li><strong>Office 2021 Professional Plus</strong> is the later perpetual release, at home on Windows 11 and the natural pick for a PC you will keep for years. Choose it for longevity.</li>
<li><strong>Office 2019 Professional Plus</strong> — for machines staying on older Windows builds or matching an existing office standard. Check Microsoft's support dates before standardising on it.</li>
<li><strong>3-PC pack</strong> — three separate keys for three machines, not one key used three times.</li>
</ul>
<p>Both editions include Word, Excel, PowerPoint, Outlook, Access and Publisher on Windows. Neither includes Microsoft 365 cloud storage, Teams entitlements or feature updates by subscription; if your team lives in shared cloud documents, a subscription fits better than anything on this page. Mac is not covered. These are Windows PC licences, and they will not redeem on a Mac.</p>
<p>Uninstall trial or subscription Office first. Redeem at Microsoft's setup page afterwards, or the wrong product keeps opening. The <a href="/guide/activate-office-2019">Office activation guide</a> walks through redemption. An Office key that will not redeem, through no fault of yours, is replaced or refunded inside the same 14-day window.</p>
<p><strong>Support dates, plainly.</strong> Office 2019 support ended 14 October 2025 and Office 2021 runs to 13 October 2026; after those dates the applications keep working and security patches stop. That trade suits fixed document workflows. It suits machines kept away from hostile attachments. A mailbox-facing daily driver is another matter, and no perpetual key changes the calendar.</p>
<p>Redemption binds each key to a Microsoft account, so decide whose account before anyone clicks: one office account simplifies reinstalls across seats, per-person accounts follow staff who leave. Keep the account country consistent with the purchase. A region clash can block redemption outright.</p>`,
  },
  "server-sql": {
    qa: "Windows Server IoT and SQL Server Runtime for fixed-purpose systems. Count cores and CALs before ordering.",
    h1: "Server SQL License Key — Windows Server & SQL Server",
    lead: "Server IoT and SQL Runtime licences, sticker delivery. The counting rules decide the order.",
    copyHtml: `<p><strong>Count first, buy second.</strong> Server licensing punishes guessing: the server licence, the physical cores and client access are separate questions, and a key for the wrong count is an expensive sticker.</p>
<ul>
<li><strong>Windows Server IoT Standard (16-core listings)</strong> — for dedicated server appliances and fixed-purpose systems. Confirm the core count of the actual hardware; larger machines need licensing beyond a single 16-core listing.</li>
<li><strong>SQL Server Runtime</strong> — for SQL Server embedded inside an application or appliance, not a general-purpose database server for arbitrary workloads. If developers will connect freely and build on it, Runtime is the wrong licence.</li>
<li><strong>CALs</strong> — user or device client access licences are separate unless the product page states otherwise. Count people for user CALs, shared machines for device CALs.</li>
</ul>
<p>Version choice follows the application: match the Server/SQL release your software is certified on, not simply the newest year. These products ship as physical stickers, so allow shipping time in the deployment plan and keep the sticker with the hardware record.</p>
<p>Work through <a href="/blog/sql-server-2022-core-vs-server-cal-licensing">core vs server+CAL licensing</a> and <a href="/blog/user-cal-vs-device-cal">user CAL vs device CAL</a> before ordering, or send the hardware and user count through <a href="/b2b">B2B quotes</a> and we will check the fit. A server sticker that fails activation, through no fault of yours, is replaced or refunded within 14 days of delivery.</p>
<p><strong>Release choice follows certification, not novelty.</strong> Server IoT 2025 carries security updates to November 2034, the 2022 release matches the industrial software validated against it, and the 2019 release ends extended support in January 2029. SQL Runtime follows the same logic per engine year, and its licence is tied to the application it was supplied with — a general-purpose database server needs full SQL licensing instead.</p>
<p>Stickers ship physically, so build postage into the deployment plan and photograph each label against its asset number on arrival. The core count, the CAL count and the support end date belong in the same asset record.</p>`,
  },
  "iot-enterprise": {
    qa: "IoT Enterprise LTSC tiers for devices with one job. Tier follows hardware class; release follows certification.",
    h1: "IoT Enterprise License Key — Windows LTSC 2019 / 2021 / 2024",
    lead: "LTSC baselines for kiosks, terminals and controllers that must not change underneath the application.",
    copyHtml: `<p><strong>Two choices, in this order: release, then tier.</strong> The LTSC release (2019, 2021 or 2024) must match the baseline your hardware and application are certified on. Only then does the tier matter, and the tier follows the hardware class of the device — not the importance of the project.</p>
<ul>
<li><strong>Entry</strong> — basic signage, simple kiosks and cost-sensitive single-purpose devices.</li>
<li><strong>Value</strong> — standard industrial PCs and POS terminals running everyday workloads.</li>
<li><strong>High End</strong> — performance hardware and GPU or mission-critical machines.</li>
<li><strong>MultiLang variants</strong> — where one image must serve several display languages across regions.</li>
</ul>
<p>LTSC freezes the feature set and takes security servicing. That stability is the reason to buy it, and also the reason it makes a poor desktop: no feature updates, and application compatibility follows the frozen baseline. Licences are device-bound and ship as physical stickers; plan shipping into the build schedule and keep each sticker with its device record.</p>
<p>Deploying a fleet? Send device model, quantity and target release through <a href="/b2b">B2B quotes</a> and we will check tier fit before pricing. An IoT sticker that will not activate on its device, through no fault of yours, is swapped or refunded within 14 days.</p>
<p><strong>The calendar differs by baseline.</strong> LTSC 2019 support ends 9 January 2029, LTSC 2021 runs to 13 January 2032 and LTSC 2024 to 10 October 2034 — so a new estate starting today should be priced against 2021 or 2024 unless certification pins it to 2019. MultiLanguage variants serve one image across several display languages; single-language deployments gain nothing from them.</p>
<p>Tier follows the exact processor model, and suffixes matter. Send the full CPU string for a fleet order and we check the band before payment, because a mid-production component change can move a device across tiers without anyone touching the enclosure.</p>`,
  },
};


/* R7: the buyer guide as visuals first; the full copy folds below. */
function CatVisual({ slug }: { slug: string }) {
  if (slug === "windows") return (<>
    <Verdict>Answer these three and the right key is usually obvious</Verdict>
    <Decide items={[
      ["Will this motherboard stay?", "OEM fits. Reinstall freely.", "Transferable Retail wanted. Not listed — stop."],
      ["Need BitLocker, RDP host or domain join?", "Buy Pro. Features, not speed.", "Home. Same speed, same hardware."],
      ["Does the machine meet Windows 11 rules?", "TPM 2.0 + Secure Boot + CPU → Windows 11.", "Windows 10. Name reason + retirement date."],
    ]} />
    <Matrix head={["", "Home", "Pro"]} hi={2} caption="Windows Home versus Pro features" rows={[
      ["Everyday, gaming, study", "✓", "✓"],
      ["BitLocker encryption", "—", "✓"],
      ["Remote Desktop host", "—", "✓"],
      ["Hyper-V", "—", "✓"],
      ["Domain join", "—", "✓"],
      ["You need it if…", "one PC, one person", "managed / remote PC"],
    ]} />
    <Timeline items={[
      ["14 Oct 2025", "Windows 10 support ended", "No default security updates."],
      ["12 Oct 2027", "Consumer ESU ends", "Enrolled machines only."],
      ["Before ordering", "Read the edition", "Settings → System → About."],
    ]} />
    <Split yesT="“Official” listing adds" noT="It does not add"
      yes={["Order screenshot", "Asset-file paperwork", "Same edition, same activation"]}
      no={["Transfer rights", "Different Windows", "Board-swap cover"]} />
    <Rail label="Check your edition before checkout" steps={[
      ["Settings", "Open Settings"],
      ["System → About", "Edition line"],
      ["Match the key", "Pro key ≠ Home install"],
      ["Activate", "Covered if it refuses"],
    ]} />
  </>);
  if (slug === "office") return (<>
    <Verdict sub="The two keys are not interchangeable in either direction.">Buy the version that matches the Windows already on the PC</Verdict>
    <Matrix head={["", "Office 2019", "Office 2021"]} hi={2} caption="Office 2019 versus 2021" rows={[
      ["Word, Excel, PowerPoint, Outlook", "✓", "✓"],
      ["Access and Publisher", "✓", "✓"],
      ["Microsoft 365 cloud / Teams", "—", "—"],
      ["Mac", "—", "—"],
      ["Support ends", "14 Oct 2025", "13 Oct 2026"],
      ["You need it if…", "matching an older standard", "keeping the PC for years"],
    ]} />
    <Split yesT="Every key includes" noT="Never included"
      yes={["One Windows PC, paid once", "Redeem to a Microsoft account", "14-day replace-or-refund cover"]}
      no={["Cloud storage or Teams", "Subscription feature updates", "Mac redemption"]} />
    <Rail label="Redeem in the right order" steps={[
      ["Remove trials", "Uninstall trial / subscription Office"],
      ["Pick the account", "Whose Microsoft account owns it?"],
      ["Redeem", "At Microsoft's setup page"],
      ["Keep the record", "Account + key together"],
    ]} />
  </>);
  if (slug === "server-sql") return (<>
    <Verdict sub="Server licence, core count and client access are three separate questions.">Count cores and users before you order</Verdict>
    <Decide items={[
      ["Counted the physical cores?", "16-core listing may fit — check the hardware.", "Count before ordering; guessing is expensive."],
      ["Who connects to it?", "People → user CALs. Shared machines → device CALs.", "CALs are separate unless stated otherwise."],
      ["SQL inside one application?", "Runtime fits an embedded appliance.", "Free developer access needs full SQL licensing."],
    ]} />
    <Timeline items={[
      ["Jan 2029", "Server IoT 2019 support ends", "Extended support horizon."],
      ["Nov 2034", "Server IoT 2025 updates to", "Longest runway for new estates."],
      ["Delivery", "Physical sticker ships", "Build postage into the plan; photograph it on arrival."],
    ]} />
    <Cards items={[
      ["cpu", "Core count", "Of the actual hardware, not the VM wish."],
      ["users", "CAL count", "People or shared devices — pick one basis."],
      ["cal", "Support end date", "In the same asset record as the sticker."],
    ]} />
  </>);
  return (<>
    <Verdict sub="Release must match certification; tier follows the hardware class.">Release first, then the hardware tier</Verdict>
    <Matrix head={["Tier", "Built for", "Watch out"]} caption="IoT Enterprise tiers" rows={[
      ["Entry", "Signage, simple kiosks", "Cost-sensitive single-purpose devices"],
      ["Value", "Industrial PCs, POS terminals", "Everyday workloads"],
      ["High End", "Performance / GPU hardware", "Mission-critical machines"],
      ["MultiLang", "One image, several languages", "Pointless for single-language fleets"],
    ]} />
    <Timeline items={[
      ["9 Jan 2029", "LTSC 2019 support ends", "Only if certification pins you here."],
      ["13 Jan 2032", "LTSC 2021 support ends", "Safe baseline for new estates."],
      ["10 Oct 2034", "LTSC 2024 support ends", "Longest frozen baseline."],
    ]} />
    <Split yesT="LTSC gives you" noT="LTSC never gives"
      yes={["Frozen feature set", "Security servicing", "Device-bound sticker licence"]}
      no={["Feature updates", "A good general desktop", "Tier by project importance"]} />
  </>);
}

export default function CategoryLandingPage() {
  const { t } = useTranslation();
  const { slug = "" } = useParams();
  const meta = CATEGORIES[slug];
  const [products, setProducts] = useState<SPAProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart, buyNow } = useCart();

  useEffect(() => {
    if (!meta) return;
    let cancelled = false;
    setLoading(true);
    setError("");
    fetchProducts().then(data => {
      if (!cancelled) { setProducts(data); setLoading(false); }
    }).catch(err => {
      if (!cancelled) { setError(err.message); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [slug]);

  if (!meta) {
    return (
      <div className="bg-white text-[#1d1d1f] antialiased">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="text-3xl font-bold mb-3">Category not found</h1>
          <p className="text-[#6e6e73] mb-8">Browse the full catalog instead.</p>
          <Link to="/products" className="inline-block bg-[#1E3A5F] text-white text-sm font-semibold px-6 py-3 rounded-xl">All Products</Link>
        </div>
      </div>
    );
  }

  const catProducts = filterBySiteCatalog(
    products.filter(p => !/^(testms|shop1-payment-test)$/.test(p.slug || ""))
      .filter(p => (p.categorySlugs || []).includes(slug))
  );

  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="ks-dark-glow text-white" style={{borderRadius:0}}><div className="ks-container py-12 md:py-16 lg:grid lg:grid-cols-[1fr_360px] lg:gap-14 lg:items-center">
        <div>
        <nav className="text-sm text-white/80 mb-5" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white">Home</Link><span className="mx-2">/</span><span className="text-white/90">{meta.h1.split("—")[0].trim()}</span>
        </nav>
        <h1 className="ks-h1 font-bold mb-4 max-w-3xl" style={{color:"#FFFFFF"}}>{meta.h1}</h1>
        <p className="text-lg leading-relaxed text-[#D7E3F0] max-w-2xl">{meta.lead}</p>
        </div>
        <aside className="hidden lg:block bg-white text-[#0A1628] rounded-[20px] p-6" aria-label="Before you choose">
          <p className="ks-eyebrow mb-4">Before you choose</p>
          <ul className="space-y-3.5 text-[15px] leading-relaxed text-[#33475E]">
            <li><strong className="text-[#0A1628]">Edition.</strong> Read it in Settings first.</li>
            <li><strong className="text-[#0A1628]">Binding.</strong> The rule on each card decides.</li>
            <li><strong className="text-[#0A1628]">Price.</strong> Live, on the cards below.</li>
          </ul>
        </aside>
      </div></div>

      <div className="ks-container pt-10"><p className="max-w-3xl border-l-4 border-[#0F6CBD] pl-5 sm:pl-7 text-[17px] leading-[1.7] text-[#2B3A4F]" data-reveal><strong className="text-[#0A1628]">{meta.qa}</strong></p></div>

      <div className="ks-container pt-10 pb-14">
        {!loading && !error && catProducts.length === 0 ? (
          <div className="ks-empty">
            <h2>Nothing here right now</h2>
            <p>Nothing in this category is on sale right now. The full catalog shows what is — or answer three questions and let the licence type point you at the right shelf.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/products" className="ks-btn-primary no-underline">All Products</Link>
              <Link to="/tools/license-chooser" className="ks-btn-secondary no-underline">Which licence type fits?</Link>
            </div>
            <div className="ks-index mt-8 text-left max-w-xl mx-auto">
              {[["Windows keys","OEM, board-bound","/product-category/windows"],["Office keys","Perpetual, 1 PC","/product-category/office"],["IoT Enterprise","Device-bound tiers","/product-category/iot-enterprise"],["Server & SQL","Sticker delivery","/product-category/server-sql"]].filter(([, , to]) => to !== "/product-category/" + slug).map(([h,d,to]) => (
                <Link key={to} to={to} className="ks-index-row"><span className="ks-index-t">{h}</span><span className="ks-index-d">{d}</span></Link>
              ))}
            </div>
          </div>
        ) : (
        <><p className="ks-eyebrow mb-2">On sale now</p><h2 className="ks-h2 font-bold mb-6">
          {meta.h1.split("—")[0].trim()}{!loading && !error ? " (" + catProducts.length + " on sale)" : ""}
        </h2></>
        )}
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
          <div className="ks-prod-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {catProducts.map((x, i) => {
              const isSpecial = SPECIAL_OFFER_IDS.includes(x.slug);
              const orig = isSpecial ? (SITE.priceAnchors?.[x.slug] || x.regularPrice || 0) : 0;
              const off = x.price > 0 && orig > x.price ? Math.round((1 - x.price / orig) * 100) : 0;
              return (
                <div key={i} className="ks-card group bg-white p-5 flex flex-col justify-between relative overflow-hidden">
                  {isSpecial && off > 0 && <div className="absolute top-0 right-0 bg-[#E8EEF5] text-[#0B5AA3] text-xs font-bold px-2 py-0.5 rounded-bl-lg">-{off}%</div>}
                  <Link to={"/product/"+x.slug} className="block">
                    <ProductImage slug={x.slug} name={x.name} eager={i < 2} />
                    <h3 className="text-[17px] font-bold leading-snug text-[#0A1628] mt-3 mb-2 group-hover:text-[#0B5AA3] transition-colors">{x.name}</h3><p className="r9-bindline mb-4">{bindingLine("", x.slug + " " + x.name)}</p>
                  </Link>
                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="ks-price text-xl">
                          {x.price > 0 ? new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(x.price) : "See price"}
                        </span>
                        {off > 0 && <span className="text-xs text-[#6e6e73] line-through">{new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(orig)}</span>}
                      </div>
                    </div>
                    <div className="ks-buyrow flex gap-2">
                      <button onClick={(e) => { e.stopPropagation(); addToCart(x.slug, x.name, x.price); }}
                        className="flex-1 min-h-[48px] border border-[#0F6CBD] text-sm font-semibold rounded-full transition text-[#0B5AA3] hover:bg-[#E8EEF5]">{t("product.add_to_cart")}</button>
                      <button onClick={(e) => { e.stopPropagation(); buyNow(x.slug, x.name, x.price); }}
                        className="flex-1 min-h-[48px] text-white text-sm font-semibold rounded-full transition bg-[#0F6CBD] hover:bg-[#0B5AA3]">{t('product.buy_now', 'Buy Now')}</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <section aria-labelledby="cat-guide-heading" className="ks-band-surface">
        <div className="ks-container py-14 md:py-16 grid lg:grid-cols-[1fr_340px] gap-10 items-start">
          <div>
            <p className="ks-eyebrow mb-2">Buyer guide</p>
            <EditionLadder /><BindingMap /><CropPlate glyph="25" label="One family, one object" rows={[["Form","Five groups of five characters."],["Binding","As stated for this family."],["Delivery","By email, usually 10 minutes."]]} />
            <h2 id="cat-guide-heading" className="ks-section-title mb-6">Choosing inside this category</h2>
            {slug === "windows" && <SupportLine />}
            <CatVisual slug={slug} />
            <Fold title="Read the full guide, word for word">
              <div dangerouslySetInnerHTML={{ __html: meta.copyHtml }} />
            </Fold>
          </div>
          <aside className="ks-card bg-white p-6 lg:sticky lg:top-24" aria-label="Choosing help">
            <p className="ks-eyebrow mb-3">Not sure?</p>
            <p className="font-bold text-[17px] text-[#0A1628] mb-2">Licence type, sorted</p>
            <p className="text-[15px] leading-relaxed text-[#41546B] mb-5">Including “do not buy here”.</p>
            <Link to="/tools/license-chooser" className="ks-btn-primary no-underline w-full">Answer three questions</Link>
            <div className="ks-plate grid-cols-1 mt-6">
              <div><p className="ks-plate-k">Edition</p><p className="ks-plate-v">Settings first</p></div>
              <div><p className="ks-plate-k">Binding</p><p className="ks-plate-v">On every card</p></div>
              <div><p className="ks-plate-k">Dates</p><p className="ks-plate-v">Dates before price</p></div>
            </div>
            <Link to="/support" className="ks-action-link inline-block mt-5 text-sm">Ask support instead <span className="ks-arrow" aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </section>

      <section aria-labelledby="cat-faq-heading" className="ks-container py-14">
        <p className="ks-eyebrow mb-2">Before you order</p>
        <h2 id="cat-faq-heading" className="ks-section-title mb-6">Questions this category raises</h2>
        <div className="faq-accordion max-w-3xl">
          {[["What if the key will not activate?","Check the installed edition first — most failures are an edition mismatch with a known fix. A key that refuses to activate on the right edition, through no fault of yours, is replaced or refunded within 14 days."],
            ["How is the key delivered?","Windows and Office keys arrive by email after payment, usually within 10 minutes. IoT and Server licences ship as physical stickers, with timing confirmed by email."],
            ["Buying for several machines?","Volume quotes start at 5 keys, priced per order with an invoice and delivery record. Send the seat count and product mix through the B2B page."]].map(([q,a],i) => (
            <details key={q} className="faq-item" open={i === 0}>
              <summary className="faq-question"><h3 className="m-0">{q}</h3></summary>
              <div className="faq-answer">{a}</div>
            </details>
          ))}
        </div>
        <p className="ks-eyebrow mt-12 mb-3">Other categories</p>
        <div className="ks-plate grid-cols-2 lg:grid-cols-4">
          {[["Windows keys","OEM · board-bound","/product-category/windows"],["Office keys","Perpetual · 1 PC","/product-category/office"],["IoT Enterprise","Device-bound tiers","/product-category/iot-enterprise"],["Server & SQL","Sticker delivery","/product-category/server-sql"]].filter(([, , to]) => to !== "/product-category/" + slug).map(([label,note,to]) => (
            <Link key={to} to={to} className="group no-underline">
              <p className="ks-plate-k">Category</p>
              <p className="ks-plate-v group-hover:text-[#0B5AA3] transition-colors">{label}</p>
              <p className="ks-plate-n">{note}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="ks-container pb-4"><SnapRail title="Choosing inside the family" items={[["Capability","Read the ladder shape first."],["Binding","Motherboard or one PC."],["Activation","Settings, then change key."],["Fallback","14-day replacement or refund."]]} /><TimeScale /><RouteTrack title="ACTIVATION ROUTE" stations={[["Payment clears","order confirmed"],["Key by email","usually within 10 minutes"],["Settings","System, then Activation"],["Change product key","type the 25 characters"],["Activated","bound to this machine"]]} /><NextRows rows={[{k:"Not sure which type",v:"Four questions about the machine and how it will be used",to:"/tools/license-chooser"},{k:"Error code on screen",v:"Meaning and next step before buying a second key",to:"/tools/error-code-lookup"},{k:"Five or more PCs",v:"Written volume quote within 24 hours",to:"/b2b"}]} /></div>
      <CtaBand eyebrow="Still deciding" title="Match the licence to the machine, then order"
        lede="Edition, binding rule and support dates are stated on every product page before the price. Buying for a team instead? Volume quotes start at five keys with a written quote within 24 hours."
        primary={{ label: "See all products", to: "/products" }}
        secondary={{ label: "Get a volume quote", to: "/b2b" }}
        aside={[
          { k: "Edition", v: "Matches the installed edition" },
          { k: "Binding", v: "On the card, before price" },
          { k: "Volume", v: "From 5 keys, written quote", to: "/b2b" },
          { k: "Cover", v: "14-day replacement or refund", to: "/refund" },
        ]} />
    </div>
  );
}
