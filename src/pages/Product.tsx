import {useParams, Link} from "react-router-dom";
import {useState, useEffect, lazy, Suspense} from "react";
import {useTranslation} from "react-i18next";
import {fetchProduct} from "../api/woocommerce";
import type {SPAProduct} from "../api/woocommerce";
import { api } from "../site-config";
import { products } from "../data/products";
import { useCart } from "../data/CartContext";
import { PRODUCT_DETAILS } from "../data/product-details";
import { PRODUCT_IMAGES } from "../data/product-images";
import { FAQ_BY_SERIES } from "../data/faq";
import { FAQ_SERIES_MAP } from "../data/product-comparison";
import { ProductFAQ } from "../components/ProductFAQ";
import { pushEvent } from "../tracking";
import { getWooId } from "../data/woo-ids";
import type { DeaiCopy } from "../data/deai-copy-windows";
import { BUYBOX_COPY } from "../data/deai-copy-buybox";
import { IncludesWont } from "../components/IncludesWont";
import Portal from "../Portal";
import { Verdict, Rail, Fold, Cards, PromiseRow, DeliveryDiagram } from "../components/R7";
import { KeySpecimen, RouteTrack, IndexRows, BindingMap, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { FieldRows, PathBar, CommandBar, bindingLine } from "../components/R9";

// Per-SKU copy written for the de-AI batch (2026-12-30), split by family
// and dynamically imported (2026-12-31 JS split): a product page only
// downloads its own family's copy instead of all 30 SKUs. Until the chunk
// lands the page renders the existing fallback description/series FAQ,
// then swaps. inline-css.mjs preloads the family + notes chunks by slug
// so the swap normally happens before first paint settles (CLS guard).
// Slugs without an entry keep the fallback permanently.
type DeaiFamily = "windows" | "office" | "iot" | "server";

function deaiFamilyOf(slug: string): DeaiFamily | null {
  if (/^windows-1[01]-(pro|home)(-official)?$/.test(slug)) return "windows";
  if (/^office-/.test(slug) || slug === "bundle-win11-office-2021" || slug === "windows-11-pro-5pc") return "office";
  if (/^win-1[01]-iot-/.test(slug)) return "iot";
  if (/^(win-svr-iot|sql-svr)-/.test(slug)) return "server";
  return null;
}

const DEAI_LOADERS: Record<DeaiFamily, () => Promise<Record<string, DeaiCopy>>> = {
  windows: () => import("../data/deai-copy-windows").then((m) => m.DEAI_COPY_WINDOWS),
  office: () => import("../data/deai-copy-office").then((m) => m.DEAI_COPY_OFFICE),
  iot: () => import("../data/deai-copy-iot").then((m) => m.DEAI_COPY_IOT),
  server: () => import("../data/deai-copy-server").then((m) => m.DEAI_COPY_SERVER),
};

const deaiCache = new Map<DeaiFamily, Promise<Record<string, DeaiCopy>>>();
function loadDeaiCopy(family: DeaiFamily): Promise<Record<string, DeaiCopy>> {
  let p = deaiCache.get(family);
  if (!p) {
    p = DEAI_LOADERS[family]();
    deaiCache.set(family, p);
  }
  return p;
}

let notesPromise: Promise<Record<string, string[]>> | null = null;
function loadDeaiNotes(): Promise<Record<string, string[]>> {
  if (!notesPromise) {
    notesPromise = import("../data/deai-copy-notes").then((m) => m.DEAI_NOTES);
  }
  return notesPromise;
}

// Warm the family/notes chunks as soon as this chunk executes on a direct
// product landing, in parallel with first render (preload links injected
// by inline-css.mjs usually have them in cache already).
if (typeof window !== "undefined") {
  const m = window.location.pathname.match(/^\/product\/([a-z0-9-]+)/);
  const fam = m ? deaiFamilyOf(m[1]) : null;
  if (fam) {
    void loadDeaiCopy(fam).catch(() => undefined);
    void loadDeaiNotes().catch(() => undefined);
  }
}

// Below-the-fold review UI: lazy so it stays out of the Product chunk.
const ProductReviews = lazy(() =>
  import("../components/ProductReviews").then((m) => ({ default: m.ProductReviews }))
);
const ReviewForm = lazy(() => import("../components/ReviewForm"));

// Section headings rotate by slug (de-AI batch 3): one fixed heading set on
// all 30 listings made every boundary phrase identical across pages.
function headingFor(slug: string, options: string[]): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return options[h % options.length];
}

/* R7: long per-SKU copy becomes conclusion + visual + folded original.
   The lead paragraph is untouched (snapshot/LCP contract). */
function firstSentence(v: string | string[]): string {
  const t = Array.isArray(v) ? v[0] : v;
  const m = t.match(/^[^.!?]+[.!?]/);
  return (m ? m[0] : t).trim();
}
function wordClip(t: string, n: number): string {
  const w = t.split(/\s+/);
  return w.length <= n ? t : w.slice(0, n).join(" ").replace(/[,;:]$/,"");
}
function activationSteps(slug: string): [string, string][] {
  if (/^office-/.test(slug)) return [["Remove trials", "Uninstall trial Office first"], ["Redeem", "At Microsoft's setup page"], ["Sign in", "The account that owns it"], ["Open an app", "Confirm it says activated"]];
  if (/iot|svr|sql/.test(slug)) return [["Sticker arrives", "Physical delivery, plan postage"], ["Match the device", "Tier / cores checked first"], ["Enter the key", "On the target hardware"], ["File the sticker", "With the asset record"]];
  return [["Settings", "Open Windows Settings"], ["System → Activation", "Find Change product key"], ["Enter the key", "Edition must match the install"], ["Activated", "Bound to this motherboard"]];
}

const SECOND_IMAGE_SLUGS = new Set([
  "win-11-iot-2024-entry",
  "win-11-iot-ml-entry",
  "win-svr-iot-2025",
  "win-11-iot-ml-high-end",
  "win-11-iot-ml-value",
  "win-11-iot-2024-high-end",
  "win-11-iot-2024-value",
]);

// Related-guide internal links by product family (P1 #8). All targets verified
// live-200 on 2026-09-15. Plain <a> on purpose: /guide/* and /compare/* are
// edge-served pages outside the SPA route table.
const GUIDE_FAMILY: { match: (slug: string) => boolean; guides: { href: string; title: string; desc: string }[] }[] = [
  {
    match: (s) => /^windows-1[01]-(pro|home)(-official)?$/.test(s),
    guides: [
      { href: "/blog/windows-11-pro-key-buying-guide-2026", title: "How to Buy a Windows 11 Pro Key in 2026", desc: "Prices, risks and how to spot a safe seller" },
      { href: "/guide/activate-windows-11", title: "How to Activate Windows 11", desc: "Step-by-step activation with a product key" },
      { href: "/blog/windows-11-pro-vs-home-which-one-do-you-need", title: "Windows 11 Pro vs Home", desc: "Which edition fits your PC" },
      { href: "/compare/windows-11-pro-vs-home", title: "Pro vs Home Comparison Table", desc: "Feature-by-feature breakdown" },
      { href: "/blog/best-windows-license-buying-guide-2026", title: "Best Windows License Buying Guide", desc: "OEM, retail and volume licensing explained" },
      { href: "/blog/windows-activation-failure-causes-fixes", title: "Windows Activation Error Codes", desc: "Fixes for 0xC004F074 and other codes" },
    ],
  },
  {
    match: (s) => /^win-1[01]-iot/.test(s),
    guides: [
      { href: "/blog/windows-iot-enterprise-vs-windows-11-pro", title: "IoT Enterprise vs Windows 11 Pro", desc: "Which license fits your devices" },
      { href: "/compare/windows-iot-enterprise-vs-windows-11-pro", title: "IoT vs Pro Comparison Table", desc: "Lifecycle and licensing side by side" },
      { href: "/blog/windows-iot-licensing-models-oem-vs-volume", title: "IoT Licensing Models", desc: "OEM vs volume for embedded fleets" },
      { href: "/blog/ltsc-vs-regular-windows", title: "LTSC vs Regular Windows", desc: "Long-term servicing explained" },
    ],
  },
  {
    match: (s) => /^win-svr-|^sql-svr-/.test(s),
    guides: [
      { href: "/blog/windows-server-2022-licensing-explained", title: "Windows Server Licensing Explained", desc: "Per-core rules made simple" },
      { href: "/blog/bulk-windows-licenses-business", title: "Bulk Licenses for Business", desc: "Volume purchasing playbook" },
      { href: "/blog/windows-iot-licensing-models-oem-vs-volume", title: "IoT Licensing Models", desc: "OEM vs volume licensing" },
      { href: "/b2b", title: "B2B & Bulk Inquiries", desc: "Get a volume quote from KeyStarter" },
    ],
  },
  {
    match: (s) => /^office-/.test(s),
    guides: [
      { href: "/guide/activate-office-troubleshooting", title: "Office Activation Troubleshooting", desc: "Fix unlicensed-product banners" },
      { href: "/blog/office-2024-vs-microsoft-365", title: "Office 2024 vs Microsoft 365", desc: "One-time license or subscription" },
      { href: "/blog/how-to-activate-office-2021-phone", title: "Activate Office 2021 Pro Plus", desc: "Step-by-step 2021 activation guide" },
      { href: "/blog/windows-activation-failure-causes-fixes", title: "Activation Error Code Fixes", desc: "0xC004F074 and common Office errors" },
      { href: "/blog/how-to-install-office-2024", title: "How to Install Office 2024", desc: "Download and setup walkthrough" },
      { href: "/blog/digital-license-vs-product-key", title: "Digital License vs Product Key", desc: "How each activation method works" },
    ],
  },
];


// Three guides per listing, picked for that SKU (de-AI batch 2): the old
// six-card wall with descriptions rendered identically across each family.
const GUIDE_PICKS: Record<string, number[]> = {
  "windows-11-pro-official": [0, 1, 4], "windows-11-pro": [0, 2, 5],
  "windows-11-home-official": [3, 1, 5], "windows-11-home": [2, 3, 1],
  "windows-10-pro-official": [5, 4, 2], "windows-10-pro": [4, 5, 0],
  "windows-10-home-official": [5, 3, 4], "windows-10-home": [3, 4, 5],
  "office-2019-pro-plus": [0, 3, 5], "office-2021-pro-plus": [1, 2, 4],
  "office-2021-3pc": [2, 0, 1],
  "win-11-iot-2024-entry": [0, 3, 2], "win-11-iot-2024-value": [2, 0, 1],
  "win-11-iot-2024-high-end": [1, 2, 0], "win-11-iot-ml-entry": [2, 3, 0],
  "win-11-iot-ml-value": [0, 2, 3], "win-11-iot-ml-high-end": [1, 0, 2],
  "win-10-iot-2021-entry": [3, 0, 2], "win-10-iot-2021-value": [2, 1, 3],
  "win-10-iot-2021-high-end": [0, 1, 2], "win-10-iot-2019-entry": [3, 2, 1],
  "win-10-iot-2019-value": [1, 3, 0], "win-10-iot-2019-high-end": [2, 0, 1],
  "win-svr-iot-2025": [0, 1, 3], "win-svr-iot-2022": [1, 0, 2],
  "win-svr-iot-2019": [0, 2, 1], "sql-svr-2019-runtime": [2, 1, 0],
  "sql-svr-2022-runtime": [1, 3, 0],
};

export default function ProductPage() {
  const {slug} = useParams();

  const {t, i18n} = useTranslation();
  const [product, setProduct] = useState<SPAProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, buyNow } = useCart();
const [reviews, setReviews] = useState([]);
  const [imgIdx, setImgIdx] = useState(0);
  const details = PRODUCT_DETAILS[slug || ""];
  const localProduct = slug ? products.find(p => p.slug === slug) : null;
  const displayProduct: SPAProduct | null = product || (localProduct ? {
    slug: localProduct.slug,
    name: localProduct.n,
    price: localProduct.p,
    regularPrice: 0,
    description: localProduct.d,
    specs: localProduct.specs,
    color: localProduct.c,
  } : null);
  const sKey = FAQ_SERIES_MAP[slug || ""] || "";
  const [deai, setDeai] = useState<DeaiCopy | undefined>(undefined);
  const [notes, setNotes] = useState<string[] | undefined>(undefined);
  useEffect(() => {
    setDeai(undefined);
    setNotes(undefined);
    if (!slug) return;
    const family = deaiFamilyOf(slug);
    if (!family) return;
    let cancelled = false;
    loadDeaiCopy(family)
      .then((copy) => { if (!cancelled) setDeai(copy[slug]); })
      .catch(() => undefined); // keep fallback copy on chunk failure
    loadDeaiNotes()
      .then((all) => { if (!cancelled) setNotes(all[slug]); })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, [slug]);
  const allFaqs = deai ? deai.faq : (sKey ? (FAQ_BY_SERIES[sKey] || []) : []);
  const familyGuides = slug ? (GUIDE_FAMILY.find(f => f.match(slug))?.guides ?? []) : [];
  const relatedGuides = slug && GUIDE_PICKS[slug] ? GUIDE_PICKS[slug].map(i => familyGuides[i]).filter(Boolean) : familyGuides.slice(0, 3);
  // Pre-computed sub-columns (avoids Rolldown brace-nesting issue)
  const deaiList = (v: string | string[]) => Array.isArray(v) ? v : [v];
  const leftCol = deai ? (
    <div className="md:col-span-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section aria-labelledby="fit-heading" className="ks-card bg-[#F6F9FC] p-5 sm:p-6" style={{borderTop:"3px solid #107C41"}}>
          <h2 id="fit-heading" className="text-[22px] font-bold mb-4 text-[#0A1628]">{headingFor(slug || "", ["Who this is for", "Good fit if", "Buy it if", "Suited to"])}</h2>
          <ul className="space-y-2">
            {deai.fit.map(function(f:string,i:number){return(
              <li key={i} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#2B3A4F]"><span className="text-[#107C41] font-bold text-lg leading-snug" aria-hidden="true">{"\u2713"}</span>{f}</li>
            );})}
          </ul>
        </section>
        <section aria-labelledby="skip-heading" className="ks-card bg-[#FFFBF2] p-5 sm:p-6" style={{borderTop:"3px solid #B25F00"}}>
          <h2 id="skip-heading" className="text-[22px] font-bold mb-4 text-[#0A1628]">{headingFor(slug || "", ["Skip it if", "Who should skip it", "Not for", "Walk away if"])}</h2>
          <ul className="space-y-2">
            {deai.skip.map(function(f:string,i:number){return(
              <li key={i} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#2B3A4F]"><span className="text-[#9A6700] mt-0.5">{"\u2715"}</span>{f}</li>
            );})}
          </ul>
        </section>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <section aria-labelledby="diff-heading" className="ks-card bg-white p-5 sm:p-6">
        <p className="ks-eyebrow mb-2">In context</p><h2 id="diff-heading" className="text-[24px] font-bold text-[#0A1628] mb-3">{headingFor(slug || "", ["How it differs", "Versus the alternatives", "Where it sits", "The difference"])}</h2>
        <Verdict>{wordClip(firstSentence(deai.diff), 18)}</Verdict>
        <Fold title="The difference, in full">
          {deaiList(deai.diff).map(function(d:string,i:number){return(<p key={i}>{d}</p>);})}
        </Fold>
      </section>
      <section aria-labelledby="activation-notes-heading" className="ks-card bg-[#F6F9FC] p-5 sm:p-6">
        <KeySpecimen note="This licence arrives as five groups of five characters, by email. The specimen stays masked; yours arrives in full." /><BindingMap /><CropPlate glyph="25" label="This licence, at plate scale" rows={[["Arrival","By email after payment clears."],["Entry","Settings, System, Activation, change key."],["Bound","To this machine on activation."]]} />
        <p className="ks-eyebrow mb-2">After payment</p><h2 id="activation-notes-heading" className="text-[24px] font-bold text-[#0A1628] mb-3">{headingFor(slug || "", ["Activation notes", "Before you activate", "Getting it activated", "Activation, in order"])}</h2>
        <Rail label="Activation steps" steps={activationSteps(slug || "")} />
        {/office|bundle/.test(slug || "") ? <PathBar steps={["setup.office.com","Sign in","Redeem the key","Install Office"]} /> : <><PathBar steps={["Settings","System","Activation","Change product key"]} /><CommandBar cmd="slmgr /dlv" note="Shows the licence channel and activation state already on this PC, before you change anything." /></>}
        <Fold title="Activation notes, in full">
          {deaiList(deai.activation).map(function(d:string,i:number){return(<p key={i}>{d}</p>);})}
        </Fold>
      </section>
      </div>
    </div>
  ) : null;

  // Requirements table only (de-AI batch 2): the old specs block duplicated
  // version/platform/type already stated in the title, eyebrow and purchase
  // box, and generic display/internet rows are dropped.
  const reqRows = (details?.requirements || []).filter(function(r:any){return !["Display","Monitor","Internet","Browser","MS Account"].includes(r.l)});
  const reqCol = reqRows.length > 0 ? (
    <div className="md:col-span-2 mt-8 pt-8 border-t border-[#e8e8ed]">
      <p className="ks-eyebrow mb-2">Hardware floor</p><h2 id="requirements-heading" className="text-[24px] font-bold text-[#0A1628] mb-4">{headingFor(slug || "", ["System Requirements", "Hardware floor", "What the machine needs", "Requirements"])}</h2>
      <div className="ks-plate grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {reqRows.map(function(r:any,i:number){return(
          <div key={i}>
            <p className="ks-plate-k">{r.l}</p>
            <p className="ks-plate-v">{r.v}</p>
          </div>
        );})}
      </div>
      <p className="ks-statusline mt-4"><span className="ks-dot" aria-hidden="true" />As Microsoft states it · <strong>A key does not waive the floor</strong></p>
    </div>
  ) : null;

  const notesCol = notes ? (
    <div className="md:col-span-2 mt-8 pt-8 border-t border-[#e8e8ed]">
      <p className="ks-eyebrow mb-2">Records</p><h2 className="text-[24px] font-bold text-[#0A1628] mb-3">{headingFor(slug || "", ["Worth knowing", "Fine print, plainly", "Records and lifecycle", "Before checkout"])}</h2>
      <Cards cols={3} items={notes.slice(0, 3).map(function(n: string, i: number): [string, string, string] {
        return [["mail", "cal", "gear"][i % 3], wordClip(firstSentence(n).replace(/[.!?]$/, ""), 7), wordClip(n.split(/\.\s+/).slice(1).join(". "), 13) || "Details in the fold below."];
      })} />
      <Fold title="Records and lifecycle, in full">
        {notes.map(function(n: string, i: number) { return (<p key={i}>{n}</p>); })}
      </Fold>
      <PromiseRow />
    </div>
  ) : null;

  // Snapshot-consistent first frame (2026-12-31 LCP): main.tsx captured the
  // prerendered lead + review count before React replaced the snapshot DOM.
  // Rendering the identical lead block first means the deai chunk swap is
  // same-node/same-text (no LCP repaint); without a snapshot (SPA nav) the
  // fallback copy below still shows until deai resolves.
  const snapProduct = (typeof window !== "undefined"
    ? (window as unknown as Record<string, { slug?: string; lead?: string; reviews?: string } | undefined>).__ksSnapshotProduct
    : undefined);
  const snapshotLead = snapProduct && snapProduct.slug === slug ? snapProduct.lead : undefined;
  const snapshotReviews = snapProduct && snapProduct.slug === slug ? snapProduct.reviews : undefined;
  const leadText = deai ? deai.lead : snapshotLead;
  // min-h reserves roughly the lead paragraph's height so the
  // fallback -> deai swap does not shift the checklist/buttons (CLS).
  const descBlock = leadText ? (
    <div className="mb-6 min-h-[76px]">
      <p className="text-[15.5px] leading-[1.65] text-[#2B3A4F]">{leadText}</p>
    </div>
  ) : (
    <div className="mb-6 min-h-[76px]">
      <p className="text-sm text-[#6e6e73]">{details ? details.desc : displayProduct?.description?.substring(0,150)}</p>
      {details && details.tags && details.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {details.tags.map(function(tag:string,i:number){return(
            <span key={i} className="bg-[#1E3A5F]/10 text-[#1E3A5F] rounded-full px-2.5 py-1 text-xs font-medium">{tag}</span>
          );})}
        </div>
      )}
    </div>
  );

  const productImage = PRODUCT_IMAGES[slug || ""] || "";
  const galleryImages: string[] = [];
  if (productImage) galleryImages.push(productImage);
  if (productImage && SECOND_IMAGE_SLUGS.has(slug || "")) galleryImages.push("/assets/images/retail-box-verify.webp");
  const imageBlock = galleryImages.length > 0 ? (
    <div>
      <div className={"ks-stage w-full aspect-[4/3] flex items-center justify-center " + (/office/.test(slug || "") ? "ks-stage-office" : /iot|svr|sql/.test(slug || "") ? "ks-stage-server" : "ks-stage-win")}>
        <img src={galleryImages[imgIdx] || galleryImages[0]} alt={displayProduct?.name || ""} className="w-full h-full object-contain p-1 sm:p-2" loading="eager" fetchPriority="high" />
      </div>
      {galleryImages.length > 1 && (
        <div className="flex gap-2 mt-3">
          {galleryImages.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setImgIdx(i)}
              className={`w-24 h-20 rounded-lg overflow-hidden border-2 bg-white flex items-center justify-center transition ${i === imgIdx ? "border-[#1E3A5F]" : "border-[#e8e8ed] hover:border-[#B9C9E2]"}`}
            >
              <img src={src} alt="" className="w-full h-full object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  ) : (
    <div className="w-full aspect-[4/3] rounded-2xl bg-[#E8EEF5] flex items-center justify-center">
      <span className="text-8xl font-bold text-[#1E3A5F]/20">{product ? product.name[0] : ""}</span>
    </div>
  );

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setImgIdx(0);
    setLoading(true);
    fetchProduct(slug, i18n.language).then(p => {
      if (!cancelled) { setProduct(p); setLoading(false); }
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    // Reviews (low priority: deferred off the critical path)
    var loadReviews = function () {
      var m = {"windows-11-pro":629,"windows-10-pro":630,"windows-11-home":631,"windows-10-home":632,"office-2019-pro-plus":633,"office-2021-pro-plus":634,"win-11-iot-2024-entry":637,"win-10-iot-2021-entry":643,"win-10-iot-2019-entry":646,"windows-11-pro-official":652,"windows-10-pro-official":653,"windows-11-home-official":654,"windows-10-home-official":655,"win-11-iot-2024-high-end":656,"win-11-iot-2024-value":657,"win-10-iot-2021-high-end":658,"win-10-iot-2021-value":659,"win-11-iot-ml-high-end":660,"win-11-iot-ml-value":661,"win-11-iot-ml-entry":662,"win-10-iot-2019-high-end":663,"win-10-iot-2019-value":664,"win-svr-iot-2025":665,"win-svr-iot-2022":666,"win-svr-iot-2019":667,"sql-svr-2019-runtime":668,"sql-svr-2022-runtime":669};
      var id = (m as Record<string, number | undefined>)[slug] || product?.slug;
      if (id) fetch(api("/wp-json/keystarter/v1/reviews/"+id+"?lang="+i18n.language+"&per_page=100")).then(function(r){return r.text()}).then(function(t){var d=JSON.parse(t.replace(/^\\uFEFF/,""));if(!cancelled&&d&&d.reviews)setReviews(d.reviews)}).catch(function(){});
    };
    // 2026-12-31 LCP: idle fired ~immediately and the reviews fetch competed
    // with the LCP paint (and pushed the lead down when the count line
    // appeared). The count line is snapshot-prefilled; fetch after 3s.
    setTimeout(loadReviews, 3000);
    return () => { cancelled = true; };
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, i18n.language]);

  useEffect(() => {
    if (product) {
      pushEvent("view_item", {
        currency: "USD",
        value: product.price,
        items: [{ item_id: product.slug, item_name: product.name, price: product.price }],
      });
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.slug]);

  // Products outside the edge/SEO index (e.g. the internal "testms" payment-test
  // SKU) would otherwise keep whatever title the not-found fallback set. Only
  // replaces fallback titles — never the edge-injected SEO titles.
  useEffect(() => {
    if (!product) return;
    const t = document.title;
    const isFallback = /Page Not Found/i.test(t) || /\(internal\)/i.test(t) || t === "KeyStarter — Genuine Software Licenses";
    if (!isFallback) return;
    document.title = `${product.name} — KeyStarter`;
    const desc = String(product.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 155);
    if (desc) {
      let m = document.head.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", "description");
        document.head.appendChild(m);
      }
      m.setAttribute("content", desc);
    }
  }, [product]);

  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <nav aria-label="Breadcrumb" className="ks-container py-4 text-sm text-[#6e6e73]">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/" className="hover:text-[#1E3A5F] transition">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-[#1d1d1f]">{displayProduct?.name || slug}</li>
        </ol>
      </nav>
      
      {!displayProduct && (
        <div className="ks-container pb-16 min-h-[80vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="shimmer w-full aspect-[4/3] rounded-2xl" />
            <div><div className="shimmer h-6 w-1/3 mb-4 rounded" /><div className="shimmer h-10 w-2/3 mb-6 rounded" /><div className="shimmer h-4 w-full mb-2 rounded" /><div className="shimmer h-4 w-3/4 mb-6 rounded" /><div className="shimmer h-12 w-full rounded-xl" /></div>
          </div>
        </div>
      )}

      {displayProduct && 
      <div className="ks-container pb-28 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6 lg:gap-8 items-stretch">
        <div className="ks-card ks-card-static ks-product-stage-card flex h-full flex-col p-4 sm:p-5 bg-white">{imageBlock}<div className="mt-4 lg:mt-0 pt-4"><p className="text-[15px] font-semibold text-[#0A1628]">What you receive: the licence key by email.</p><p className="text-[13px] leading-relaxed text-[#46586E] mt-1 max-w-[56ch]">Installer: free Microsoft download. Binding rule below decides the fit.</p>
          <FieldRows rows={[["Delivered as","Licence key by email, usually within 10 minutes of payment"],["Key shown as","XXXXX-XXXXX-XXXXX-XXXXX-XXXXX (yours in full, in the email)"],["Binding",bindingLine(displayProduct!.specs?.type || "", displayProduct!.name)],["Paperwork","Invoice and delivery record on request"]]} /></div></div>
        <div className="ks-card ks-card-static flex h-full flex-col p-6 sm:p-7 bg-white">
          {displayProduct!.specs?.type && <div className="text-xs text-[#1E3A5F] font-semibold uppercase tracking-wider mb-3">{displayProduct!.specs.type}</div>}
          <h1 className="text-[32px] md:text-4xl font-bold leading-[1.12] mb-3">{displayProduct!.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            {(() => {
              const reg = displayProduct!.regularPrice;
              const hasReg = !!reg && reg > displayProduct!.price;
              const off = hasReg && reg ? Math.round((1 - displayProduct!.price / reg) * 100) : 0;
              return (
                <>
                  <span className="ks-price text-[34px] leading-none">
                    {displayProduct!.price > 0 ? new Intl.NumberFormat("en",{style:"currency",currency:"USD"}).format(displayProduct!.price) : "See checkout price"}
                  </span>
                  {hasReg && reg ? <span className="text-xs text-[#6e6e73] line-through">{new Intl.NumberFormat("en",{style:"currency",currency:"USD"}).format(reg)}</span> : null}
                  {hasReg && off > 0 && <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded">Save {off}%</span>}
                </>
              );
            })()}
          </div>
          {(reviews.length > 0 || snapshotReviews) && (
            <p className="flex items-center gap-2 mb-4 text-sm text-[#41546B]">
              <span aria-hidden="true" className="text-[#E8A33D] tracking-[2px]">★★★★★</span>
              <span><strong className="text-[#0A1628]">{reviews.length > 0 ? (reviews.length >= 100 ? "100+" : reviews.length) : snapshotReviews}</strong> buyer reviews below</span>
            </p>
          )}
          {descBlock}
          <ul className="text-[15px] leading-relaxed text-[#2B3A4F] space-y-2.5 mb-5" aria-label="Delivery and guarantee">
            <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#107C41]">✓</span>Key by email after payment; invoice on request</li>
            <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#107C41]">✓</span>14-day replacement or refund cover</li>
            <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#107C41]">✓</span>{(((slug && BUYBOX_COPY[slug]?.buy) || "Taxes are calculated and shown at checkout before you pay.").split(". ")[0] + ".")}</li>
          </ul>
          {slug && BUYBOX_COPY[slug]?.buy && BUYBOX_COPY[slug].buy.split(". ").length > 1 && (
            <div className="mb-5 rounded-xl border border-[#D5E0EC] bg-[#F6F9FC] px-4 py-3">
              <p className="text-[13px] leading-relaxed text-[#46586E]">{BUYBOX_COPY[slug].buy.split(". ").slice(1).join(". ")}</p>
            </div>
          )}
          <div className="mt-auto">
          <button onClick={() => addToCart(displayProduct!.slug, displayProduct!.name, displayProduct!.price)}
            className="ks-btn-primary w-full min-h-[52px] mb-2">
            {t("product.add_to_cart")}
          </button>
          <button onClick={() => buyNow(displayProduct!.slug, displayProduct!.name, displayProduct!.price)}
            className="group w-full min-h-[48px] px-1 text-left text-[15px] font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82]">
            {t("product.buy_now", "Buy Now")} <span className="ks-arrow" aria-hidden="true">→</span>
          </button>
          </div>
        </div>
      </div>
      <nav aria-label="On this page" className="ks-anchor-strip ks-fade-x ks-no-scrollbar mt-8">
        {[["Fit & limits","#fit-heading"],["Requirements","#requirements-heading"],["Guides","#related-guides-heading"],["Questions","#product-faq"],["Reviews","#product-reviews"]].map(([label,href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <div className="mt-6">
        <p className="ks-eyebrow mb-2">What arrives</p>
        <DeliveryDiagram />
      </div>
      <div className="ks-buybar hidden lg:flex items-center gap-5 px-6 py-3.5 mb-2">
        <p className="font-bold text-[#0A1628] truncate">{displayProduct!.name}</p>
        <span className="ks-price text-xl whitespace-nowrap">{displayProduct!.price > 0 ? new Intl.NumberFormat("en",{style:"currency",currency:"USD"}).format(displayProduct!.price) : "See checkout price"}</span>
        <span className="text-sm text-[#41546B] whitespace-nowrap">Key by email · 14-day cover</span>
        <button onClick={() => addToCart(displayProduct!.slug, displayProduct!.name, displayProduct!.price)} className="ks-btn-primary ml-auto min-h-[48px]">{t("product.add_to_cart")}</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8 pt-8 border-t border-[#e8e8ed]">
            {leftCol}
          {slug ? <IncludesWont slug={slug} /> : null}
          {reqCol}
          {notesCol}
        </div>
      </div>
      }
      

      {displayProduct && slug && BUYBOX_COPY[slug]?.volume && (
        <section aria-labelledby="volume-quote-heading" className="ks-container py-10">
          <div className="ks-band-dark ks-spotlight flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 px-6 py-7 sm:px-8" data-reveal>
            <div>
              <h2 id="volume-quote-heading" className="text-[22px] font-bold mb-2">{headingFor(slug || "", ["Need 5 or more licenses?", "Ordering for a fleet?", "Five-plus pricing", "Bulk order?"])}</h2>
              <p className="text-[15px] leading-relaxed text-[#D7E3F0] max-w-[58ch]">{BUYBOX_COPY[slug!].volume}</p>
            </div>
            <a href="/b2b#enterprise-b2b" className="flex-shrink-0 inline-flex min-h-[48px] items-center bg-white text-[#0A1628] px-6 rounded-full text-[15px] font-bold no-underline hover:bg-[#EAF2FA] transition">{headingFor(slug || "", ["Get a Volume Quote", "Ask for a quote", "Volume pricing", "Request pricing"])}</a>
          </div>
        </section>
      )}

      {displayProduct && relatedGuides.length > 0 && (
        <section aria-labelledby="related-guides-heading" className="ks-container pb-12 pt-2">
          <RouteTrack title="ACTIVATION ROUTE" stations={[["Payment clears","order confirmed"],["Key by email","usually within 10 minutes"],["Settings","System, then Activation"],["Change product key","type the 25 characters"],["Activated","bound to this machine"]]} />
          <p className="ks-eyebrow mb-2">Read next</p><h2 id="related-guides-heading" className="text-[24px] font-bold text-[#0A1628] mb-4">{headingFor(slug || "", ["Related Guides", "Read next", "Guides for this licence", "Before you install"])}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedGuides.map(function(g){return(
              <a key={g.href} href={g.href} className="ks-card group flex items-start gap-3 p-5 no-underline" data-reveal>
                <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                  </svg>
                </div>
                <div><p className="text-[15.5px] font-semibold leading-snug text-[#0A1628] group-hover:text-[#0B5AA3] transition-colors">{g.title}</p><p className="text-[14px] leading-relaxed text-[#41546B] mt-1">{g.desc}</p></div>
              </a>
            );})}
          </div>
        </section>
      )}

      {displayProduct && allFaqs.length > 0 && <ProductFAQ faqs={allFaqs} heading={headingFor(slug || "", ["FAQ", "Questions, answered", "Common questions", "Asked before ordering"])} />}
      {reviews.length > 0 && (
        <Suspense fallback={null}>
          <ProductReviews reviews={reviews} t={t} heading={headingFor(slug || "", ["Customer Reviews", "Buyer reviews", "What buyers said", "Reviews from buyers"])} />
        </Suspense>
      )}
      {displayProduct && (() => {
        const fam = /office/.test(slug || "") ? /office/ : /iot|svr|sql/.test(slug || "") ? /iot|svr|sql/ : /windows-1[01]/;
        const rel = products.filter((p: any) => p.slug !== slug && fam.test(p.slug)).slice(0, 3);
        if (!rel.length) return null;
        return (
        <section aria-labelledby="related-products-heading" className="ks-container pb-4 pt-2">
          <p className="ks-eyebrow mb-2">Same family</p>
          <SnapRail title="After checkout, sideways" items={[["Payment clears","Order confirmed first."],["Key arrives","Usually within 10 minutes."],["You activate","Type the 25 characters once."],["We stay","Reply within 24 hours if it stalls."]]} /><TimeScale /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} />
          <h2 id="related-products-heading" className="text-[24px] font-bold text-[#0A1628] mb-5">Related products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rel.map((p: any) => (
              <Link key={p.slug} to={"/product/" + p.slug} className="ks-card group block p-5 no-underline" data-reveal>
                <p className="mb-2"><span className="ks-chip">{/office/.test(p.slug) ? "Perpetual · 1 PC" : /iot|svr|sql/.test(p.slug) ? "Device-bound" : "OEM · board-bound"}</span></p>
                <p className="font-bold text-[16.5px] leading-snug text-[#0A1628] mb-1.5 group-hover:text-[#0B5AA3] transition-colors">{p.n}</p>
                <p className="text-[14.5px] leading-relaxed text-[#41546B] mb-3">{wordClip(String(p.d || ""), 9)}</p>
                <span className="text-sm font-semibold text-[#0B5AA3]">View product &amp; live price <span className="ks-arrow" aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
        );
      })()}
      {displayProduct && (
        <section className="ks-container py-12 w-full"><div className="ks-form-panel max-w-3xl" data-reveal>
          <p className="ks-eyebrow mb-2">Your turn</p><h2 className="text-[24px] font-bold text-[#0A1628] mb-5">{headingFor(slug || "", ["Bought this? Review it", "Leave a review", "Your turn to review", "Review your purchase"])}</h2>
          <Suspense fallback={<div aria-hidden="true" className="min-h-[280px]" />}>
            <ReviewForm productId={getWooId(slug || "") || 0} />
          </Suspense></div>
        </section>
      )}
      {displayProduct && (
        <section aria-label="Buy this licence" className="ks-container pb-16">
          <div className="ks-band-dark ks-spotlight px-6 py-9 sm:px-10 sm:py-11" data-reveal>
           <div className="ks-cta-grid">
            <div className="min-w-0">
              <p className="ks-eyebrow mb-2" style={{color:"#9CC3E5"}}>Decided?</p>
              <h2 className="text-[24px] sm:text-[28px] font-bold leading-tight mb-2">{displayProduct.name}</h2>
              <p className="text-[15px] leading-relaxed text-[#D7E3F0] mb-6 max-w-[56ch]">Key by email · invoice on request · 14-day cover.</p>
              <div className="flex flex-wrap items-center gap-4">
              <span className="ks-price text-2xl" style={{color:"#FFFFFF"}}>{displayProduct.price > 0 ? new Intl.NumberFormat("en",{style:"currency",currency:"USD"}).format(displayProduct.price) : "See checkout price"}</span>
              <button onClick={() => addToCart(displayProduct.slug, displayProduct.name, displayProduct.price)} className="inline-flex min-h-[52px] items-center bg-white text-[#0A1628] px-7 rounded-full font-semibold text-[15.5px] hover:bg-[#EAF2FA] transition">{t("product.add_to_cart")}</button>
              </div>
            </div>
            <div className="ks-cta-aside" aria-label="Before you order">
              <div className="ks-cta-row"><span className="k">Edition</span><span className="v">Matches the installed edition</span></div>
              <div className="ks-cta-row"><span className="k">Delivery</span><span className="v">Key by email after payment</span></div>
              <div className="ks-cta-row"><span className="k">Cover</span><span className="v">14-day replacement or refund</span></div>
            </div>
           </div>
          </div>
        </section>
      )}

      {displayProduct && (
        <Portal>
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 backdrop-blur-[12px] border-t border-[#D5E0EC] shadow-[0_-12px_32px_-16px_rgba(10,22,40,.28)] px-4 py-3 flex items-center gap-3" style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}>
          <span className="ks-price text-xl">{displayProduct.price > 0 ? new Intl.NumberFormat("en",{style:"currency",currency:"USD"}).format(displayProduct.price) : "See price"}</span>
          <button onClick={() => addToCart(displayProduct.slug, displayProduct.name, displayProduct.price)} className="ks-btn-primary flex-1 min-h-[48px]">{t("product.add_to_cart")}</button>
        </div>
        </Portal>
      )}
      {!displayProduct && (
        <div className="ks-container pb-16 text-center py-20">
          <div className="text-lg text-[#6e6e73]">{t("notfound.title")}</div>
          <Link to="/" className="text-sm text-[#1E3A5F] hover:underline mt-4 inline-block">{t("notfound.back")}</Link>
        </div>
      )}
    </div>
  );
}
