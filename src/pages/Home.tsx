import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { fetchProducts } from '../api/woocommerce';
import type { SPAProduct } from '../api/woocommerce';
import { SITE, api } from '../site-config';
import Portal from '../Portal';
import { useTranslation } from 'react-i18next';
import { TESTIMONIALS } from '../data/testimonials';
import { CLIENTS } from '../data/clients';
import { BLOG_ARTICLES } from "../data/blog-articles";
import SoftwarePortfolio from '../components/SoftwarePortfolio';
import { DeliveryLine, bindingLine } from '../components/R9';
import { AtlasStrip, KeySpecimen, EditionLadder, RouteTrack, IndexRows, BindingMap, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";

import { HOME_FAQS } from "../data/home-faqs";
import { useCart } from "../data/CartContext";
import { products } from "../data/products";
import { SPECIAL_OFFER_IDS } from "../data/constants";
import ProductImage from "../components/ProductImage";
import { stripTags } from "../utils/html";
import { pushEvent } from "../tracking";
import { Verdict, Matrix, Split, Rail, Fold, Docs, PromiseRow, DeliveryDiagram } from "../components/R7";


const WindowsIcon = ({ colorClass = "text-[#1E3A5F]" }) => (
  <svg className={`w-8 h-8 ${colorClass}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.8 1.95L24 0v11.55H10.8V1.95zM10.8 12.45H24v11.55l-13.2-1.95v-9.6z" />
  </svg>
);

const OfficeIcon = () => (
  <svg className="w-8 h-8 text-[#f25022]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.5 0h-9L0 7.5v9L7.5 24h9l7.5-7.5v-9L16.5 0zm1.5 15.75l-3.75 3.75H10.5L6.75 15.75V10.5l3.75-3.75h3.75l3.75 3.75v5.25z" />
  </svg>
);

const DatabaseIcon = () => (
  <svg className="w-8 h-8 text-[#3D7AB8]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 4.02 2 6.5s4.48 4.5 10 4.5 10-2.02 10-4.5S17.52 2 12 2zm0 6.5c-4.42 0-8-1.34-8-3s3.58-3 8-3 8 1.34 8 3-3.58 3-8 3zm0 1c-5.52 0-10-1.52-10-3.5v3.5c0 1.98 4.42 3.5 10 3.5s10-1.52 10-3.5V6c0 1.98-4.48 3.5-10 3.5zm0 4.5c-4.42 0-8-1.34-8-3s3.58-3 8-3 8 1.34 8 3-3.58 3-8 3zm0 1c-5.52 0-10-1.52-10-3.5v3.5c0 1.98 4.42 3.5 10 3.5s10-1.52 10-3.5v-3.5c0 1.98-4.48 3.5-10 3.5zm0 4.5c-4.42 0-8-1.34-8-3s3.58-3 8-3 8 1.34 8 3-3.58 3-8 3z" />
  </svg>
);

const TrustIcon = ({ type }: { type: string }) => {
  const common: React.SVGProps<SVGSVGElement> = { className: "w-7 h-7", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  if (type === "delivery") {
    return <svg {...common}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
  }
  if (type === "genuine") {
    return <svg {...common}><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /><path d="m9 12 2 2 4-4" /></svg>;
  }
  if (type === "refund") {
    return <svg {...common}><path d="m16 16 2 2 4-4" /><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" /><path d="M3.29 7 12 12l8.71-5" /><path d="M12 22V12" /></svg>;
  }
  return <svg {...common}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg>;
};

const PREMIUM_SKUS: any[] = [
  {id:'windows-11-pro-official',category:'windows',title:'Windows 11 Pro OEM Key Official',subtitle:'Microsoft Direct OEM — order screenshot sent with the key',price:0,originalPrice:0,tag:'Microsoft Official',type:'Microsoft Direct OEM',features:['Order screenshot included in the delivery email','OEM: stays with the first motherboard','Match Home/Pro to the installed edition'],icon:<WindowsIcon />},
  {id:'windows-10-pro-official',category:'windows',title:'Windows 10 Pro OEM Key Official',subtitle:'Microsoft Direct OEM — order screenshot sent with the key',price:0,originalPrice:0,tag:'Microsoft Official',type:'Microsoft Direct OEM',features:['Order screenshot included in the delivery email','OEM: stays with the first motherboard','Match Home/Pro to the installed edition'],icon:<WindowsIcon colorClass="text-[#7fba00]" />},
  {id:'windows-11-home-official',category:'windows',title:'Windows 11 Home OEM Key Official',subtitle:'Microsoft Direct OEM — order screenshot sent with the key',price:0,originalPrice:0,tag:'Microsoft Official',type:'Microsoft Direct OEM',features:['Order screenshot included in the delivery email','OEM: stays with the first motherboard','Match Home/Pro to the installed edition'],icon:<WindowsIcon colorClass="text-[#00a4ef]" />},
  {id:'windows-10-home-official',category:'windows',title:'Windows 10 Home OEM Key Official',subtitle:'Microsoft Direct OEM — order screenshot sent with the key',price:0,originalPrice:0,tag:'Microsoft Official',type:'Microsoft Direct OEM',features:['Order screenshot included in the delivery email','OEM: stays with the first motherboard','Match Home/Pro to the installed edition'],icon:<WindowsIcon colorClass="text-[#00a4ef]" />},
  {id:'windows-11-pro',category:'windows',title:'Windows 11 Pro OEM Key',subtitle:'OEM key — email delivery',price:0,originalPrice:0,tag:'Special Price',type:'OEM',features:['One PC, bound to its motherboard','Key sent to your order email','Installer is a free Microsoft download'],icon:<WindowsIcon />},
  {id:'windows-10-pro',category:'windows',title:'Windows 10 Pro OEM Key',subtitle:'OEM key — email delivery',price:0,originalPrice:0,tag:'Special Price',type:'OEM',features:['One PC, bound to its motherboard','Key sent to your order email','Installer is a free Microsoft download'],icon:<WindowsIcon colorClass="text-[#7fba00]" />},
  {id:'windows-11-home',category:'windows',title:'Windows 11 Home OEM Key',subtitle:'OEM key — email delivery',price:0,originalPrice:0,tag:'Special Price',type:'OEM',features:['Home edition for one PC','Bound to the first motherboard','No BitLocker or Remote Desktop host'],icon:<WindowsIcon colorClass="text-[#00a4ef]" />},
  {id:'windows-10-home',category:'windows',title:'Windows 10 Home OEM Key',subtitle:'OEM key — email delivery',price:0,originalPrice:0,tag:'Special Price',type:'OEM',features:['Home edition for one PC','Bound to the first motherboard','Check Windows 10 support dates before buying'],icon:<WindowsIcon colorClass="text-[#00a4ef]" />},
  {id:'office-2019-pro-plus',category:'office',title:'Office 2019 Professional Plus',subtitle:'Perpetual licence — 1 Windows PC',price:0,originalPrice:0,tag:'Special Price',type:'Perpetual License',features:['Word, Excel, PowerPoint, Outlook, Access, Publisher','One Windows PC per key','Paid once; no Microsoft 365 subscription'],icon:<OfficeIcon />},
  {id:'office-2021-pro-plus',category:'office',title:'Office 2021 Professional Plus',subtitle:'Perpetual licence — 1 Windows PC',price:0,originalPrice:0,tag:'Special Price',type:'Perpetual License',features:['Word, Excel, PowerPoint, Outlook, Access, Publisher','One Windows PC per key','2021 key does not activate Office 2019'],icon:<OfficeIcon />},
  {id:'win-11-iot-2024-entry',category:'server',title:'Win 11 IoT Ent LTSC 2024 Entry',subtitle:'IoT Enterprise LTSC — sticker delivery',price:0,originalPrice:0,tag:'IoT',type:'Enterprise IoT',features:['LTSC 2024 baseline for fixed-purpose devices','Entry tier — check hardware class first','Physical sticker shipped to you'],icon:<DatabaseIcon />},
  {id:'win-10-iot-2021-entry',category:'server',title:'Win 10 IoT Ent 2021 LTSC Entry',subtitle:'IoT Enterprise LTSC — sticker delivery',price:0,originalPrice:0,tag:'IoT',type:'Enterprise IoT',features:['LTSC 2021 baseline for fixed-purpose devices','Entry tier — check hardware class first','Physical sticker shipped to you'],icon:<DatabaseIcon />},
  {id:'win-10-iot-2019-entry',category:'server',title:'Win 10 IoT Ent 2019 LTSC Entry',subtitle:'IoT Enterprise LTSC — sticker delivery',price:0,originalPrice:0,tag:'IoT',type:'Enterprise IoT',features:['LTSC 2019 baseline for fixed-purpose devices','Entry tier — check hardware class first','Physical sticker shipped to you'],icon:<DatabaseIcon />},
];
const inSiteCatalog = (id: string) => !SITE.productSlugs || SITE.productSlugs.includes(id);

const TRUST_ITEMS = [
  { img: "/assets/images/trust-paypal.jpg?v=3", title: "PayPal or Stripe checkout", desc: "Card details go to the payment provider, not to us", alt: "PayPal" },
  { icon: "delivery", bg: "#9A6700", title: "Key by email", desc: "Sent to the address on your order; keep that email" },
  { icon: "genuine", bg: "#00aa13", title: "Licence type stated", desc: "OEM, perpetual or IoT — on the product page, before checkout" },
  { icon: "refund", bg: "#2563eb", title: "Invoice on request", desc: "Business orders get an invoice and a delivery record" },
  { icon: "ssl", bg: "#1E3A5F", title: "TLS checkout", desc: "Encrypted connection from cart to payment" }
];

// Safari (all versions, incl. iOS 27) never shipped requestIdleCallback — an
// unguarded call inside the first useEffect throws during React's initial
// mount and blanks the whole page (iOS Safari white screen, 2026-10-08).
const whenIdle = (fn: () => void, timeout = 3000): (() => void) => {
  const w = window as any;
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(fn, { timeout });
    return () => { if (typeof w.cancelIdleCallback === "function") w.cancelIdleCallback(id); };
  }
  const id = window.setTimeout(fn, 200);
  return () => window.clearTimeout(id);
};

export default function App() {
  const { t } = useTranslation();
  const [apiProducts, setApiProducts] = useState<SPAProduct[] | null>(null);
  useEffect(() => {
    return whenIdle(() => {
      fetchProducts().then(setApiProducts).catch(function(e){console.warn("API fetch failed:",e)});
    });
  }, []);
const [activeTab, setActiveTab] = useState('all');
 const [openFaqId, setOpenFaqId] = useState<number | null>(null);
 // Render-decoupling (61857242, pageseed 2026-10-01): blog cards render from
 // the bundled local catalog immediately — the posts API only refreshes them.
 // Cold-API first visitors no longer see an empty section (cold LCP lever).
 const [blogPosts, setBlogPosts] = useState<any[]>((() => {
  try {
    return Object.entries(BLOG_ARTICLES)
      .map(([slug, a]) => ({ id: slug, link: a.url, title: { rendered: a.title }, excerpt: { rendered: a.description }, _dm: a.dateModified || "" }))
      .sort((a, b) => b._dm.localeCompare(a._dm))
      .slice(0, 3);
  } catch { return []; }
 })());
  const [showOffer, setShowOffer] = useState(true);
  useEffect(() => {
    return whenIdle(() => {
      fetch(api("/wp-json/wp/v2/posts?per_page=3"))
        .then((r) => r.json())
        .then(setBlogPosts)
        .catch(() => {});
    });
  }, []);
  
  const { addToCart, buyNow } = useCart();

  // Custom Toast State
  const [heroPersona, setHeroPersona] = useState("retail");
  const [toast, setToast] = useState({ visible: false, message: '', icon: '🚀' });
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(m.matches);
    const h = () => setReduceMotion(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);

  // Helper smooth scrolling for single page navigation
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 48; // nav height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const showToast = (message: string, icon?: string) => {
    setToast({ visible: true, message, icon: icon || "" });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 4000);
  };

  const toggleFAQ = (id: number) => {
    setOpenFaqId(prevId => (prevId === id ? null : id));
  };


  // Listen for hash nav (from header nav buttons)
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#business') {
        setHeroPersona("enterprise");
        setTimeout(() => scrollToSection('business'), 200);
      }
    };
    if (window.location.hash === '#business') setTimeout(onHash, 100);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleB2BSubmit = async (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const msg = "<h2>Compliance Quote Request</h2>" +
      "<p><b>Company:</b> " + (fd.get("company") || "") + "</p>" +
      "<p><b>Units:</b> " + (fd.get("units") || "") + "</p>" +
      "<p><b>Product:</b> " + (fd.get("product") || "") + "</p>" +
      "<p><b>Contact:</b> " + (fd.get("contact") || "") + "</p>" +
      "<p><b>Phone/Email:</b> " + String(fd.get("phone") || "") + "</p>";
    try {
      await fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          to: SITE.supportEmail,
          from_email: String(fd.get("phone") || "").includes("@") ? String(fd.get("phone") || "") : "",
          from_name: (fd.get("contact") || ""),
          reply_to: String(fd.get("phone") || "").includes("@") ? String(fd.get("phone") || "") : "",
          subject: "Compliance Quote from " + (fd.get("company") || "Unknown"),
          message: msg
        })
      });
      // Auto-reply to customer
      const ce = String(fd.get("phone") || "");
      if (ce.includes("@")) {
        fetch(api("/wp-json/keystarter/v1/send-email"), {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({
            to: ce,
            from_email: ce,
            from_name: (fd.get("contact") || ""),
            reply_to: ce,
            subject: "Thank you for your Compliance Quote - " + SITE.siteName,
            message: "<p>Hi " + (fd.get("contact") || "") + ",</p><p>Thank you for your compliance quote request. Our experts will review your needs and provide a cost-effective quote within 24 hours.</p><p>For urgent inquiries, please email " + SITE.supportEmail + ".</p><p>Best regards,<br>" + SITE.siteName + " Compliance Team</p>"
          })
        }).catch(() => {});
      }
      showToast("Quote submitted! A specialist will email you shortly.", "🔵");
      pushEvent("quote", {
        form_name: "home_b2b",
        company: String(fd.get("company") || ""),
        units: String(fd.get("units") || ""),
        product: String(fd.get("product") || ""),
      });
      e.target.reset();
    } catch {
      showToast("Network error. Please email " + SITE.supportEmail + " directly.", "⚠️");
    }
  };

  const handleB2BWhatsApp = (e: any) => {
    const fd = new FormData(e.currentTarget.form);
    const text = "New B2B Quote Request\n\n" +
      "Company: " + (fd.get("company") || "") + "\n" +
      "Estimated Licenses: " + (fd.get("units") || "") + "\n" +
      "Primary Product Needs: " + (fd.get("product") || "") + "\n" +
      "Contact Name: " + (fd.get("contact") || "") + "\n" +
      "Phone / Email: " + (fd.get("phone") || "");
    window.open("https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(text), "_blank");
  };

  // Filtered SKUs
  const getLiveData = (sku: any) => {
    if (!apiProducts) return sku;
    const live = apiProducts.find((p: any) => p.slug === sku.id);
    if (!live) return sku;
    return { ...sku, price: live.price, originalPrice: live.regularPrice };
  };

const filteredSkus = PREMIUM_SKUS.filter((sku, idx, arr) =>
    arr.findIndex(s => s.id === sku.id) === idx &&
    inSiteCatalog(sku.id) && (activeTab === 'all' || sku.category === activeTab)
  );
// Audit P1-11 (2026-10-14): tab counts were hardcoded (13/8/2/3) and drifted
// from the live catalog; compute them from the same predicate as the grid.
const catalogSkus = PREMIUM_SKUS.filter(sku => inSiteCatalog(sku.id));
const windowsCount = catalogSkus.filter(s => s.category === "windows").length;
const officeCount = catalogSkus.filter(s => s.category === "office").length;
const serverCount = catalogSkus.filter(s => s.category === "server").length;

  return (
    <div className="overflow-x-hidden bg-[#f5f5f7] text-[#1d1d1f] antialiased font-sans">
      
            {/* Navigation Bar */}

      {}
      {/* Hero — light canvas, single alignment axis (uxui-redesign) */}
      <section id="hero" className="ks-glow border-b border-[#D5E0EC]">
        <div className="ks-container pt-6 pb-8 md:pt-14 md:pb-12"><div className="grid lg:grid-cols-[1.05fr_.95fr] gap-6 lg:gap-14 items-center"><div>
          <div className="flex w-full sm:inline-flex sm:w-auto bg-white border border-[#e8e8ed] p-1 rounded-full mb-4 sm:mb-7 shadow-sm" role="tablist" aria-label="Buyer type">
            <button onClick={() => setHeroPersona("retail")} className={"flex-1 min-w-0 sm:flex-none px-2 sm:px-5 min-h-[44px] text-[13px] sm:text-sm font-semibold rounded-full transition whitespace-nowrap overflow-hidden " + (heroPersona==="retail" ? "bg-[#1E3A5F] text-white" : "text-[#6e6e73] hover:text-[#1d1d1f]")}><svg className="w-4 h-4 inline-block -mt-0.5 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>{t("home.persona.retail")}</button>
            <button onClick={() => setHeroPersona("enterprise")} className={"flex-1 min-w-0 sm:flex-none px-2 sm:px-5 min-h-[44px] text-[13px] sm:text-sm font-semibold rounded-full transition whitespace-nowrap overflow-hidden " + (heroPersona==="enterprise" ? "bg-[#1E3A5F] text-white" : "text-[#6e6e73] hover:text-[#1d1d1f]")}><svg className="w-4 h-4 inline-block -mt-0.5 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>{t("home.persona.enterprise")}</button>
          </div>

          <h1 className="ks-h1-hero font-bold max-w-3xl mb-5">
            {heroPersona==="retail" ? t("home.hero.headline") : t("home.enterprise.sub_heading")}
          </h1>
          <p className="text-[15px] sm:text-lg leading-relaxed text-[#41546B] max-w-[560px] mb-5 sm:mb-8">
            {heroPersona==="retail" ? t("hero.desc") : t("home.enterprise.sub_desc")}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
            <button onClick={() => scrollToSection(heroPersona==="retail" ? "store" : "business")} className="ks-btn-primary w-full sm:w-auto">
              {heroPersona==="retail" ? t("hero.cta") : t("home.enterprise.compliance_btn")}
            </button>
            <button onClick={() => window.location.href="/b2b#enterprise-b2b"} className="ks-btn-secondary w-full sm:w-auto">
              {heroPersona==="retail" ? t("hero.enterprise") : t("home.enterprise.verify_btn")} {String.fromCharCode(0x203A)}
            </button>
          </div>

          {heroPersona==="retail" && (
            <div className="hidden sm:flex items-center gap-3 mb-2">
              <span className="ks7-keymotif" aria-hidden="true"><span className="on">XXXXX</span><span className="on">XXXXX</span><span>XXXXX</span><span className="done">✓</span></span>
              <span className="text-[13px] text-[#515154]">Example key — yours lands in your inbox</span>
            </div>
          )}

          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Featured products" data-reveal>
            {PREMIUM_SKUS.filter(sku => ["windows-11-pro","office-2021-pro-plus"].includes(sku.id)).map((sku) => (
              <Link key={sku.id} to={"/product/" + sku.id} className="ks-card group flex flex-col h-full p-4 sm:p-5 bg-white">
                <ProductImage slug={sku.id} name={sku.title} eager />
                <p className="text-base sm:text-lg font-bold text-[#0A1628] leading-snug mt-3 mb-1 sm:min-h-[50px]">{sku.title}</p>
                <p className="text-sm text-[#41546B] leading-relaxed mb-3"><span className="ks-chip mr-2">{sku.type.replace(" License","")}</span><span className="r9-bindline">{bindingLine(sku.type, sku.title)}</span></p>
                <p className="mt-auto flex items-baseline justify-between gap-2">
                  <span className="ks-price text-[22px]">{getLiveData(sku).price > 0 ? "$" + getLiveData(sku).price : "See price"}</span>
                  <span className="text-sm font-semibold text-[#0B5AA3]">View <span className="ks-arrow" aria-hidden="true">→</span></span>
                </p>
              </Link>
            ))}
            <p className="col-span-2 text-sm text-[#33475E]">Binding rule before price, on every page. <Link to="/products" className="font-semibold text-[#0B5AA3] underline underline-offset-4">All products</Link></p>
          </div>
          </div>
<dl className="grid grid-cols-2 md:grid-cols-4 border-t border-[#e8e8ed] mt-8">
            {(heroPersona==="retail" ? [
              { num: "Binds to its motherboard", label: "OEM Windows" },
              { num: "Key by email", label: "After payment" },
              { num: "Invoice on request", label: "For business orders" },
              { num: "Support within 24h", label: "Shenzhen (GMT+8)" }
            ] : [
              { num: t("home.enterprise.vat_label"), label: t("home.enterprise.dedicated_invoice") },
              { num: t("home.enterprise.enterprise_label"), label: "Volume Pricing" },
              { num: t("home.enterprise.po_terms"), label: t("home.enterprise.corporate_transfer") },
              { num: t("home.enterprise.support_247"), label: t("home.enterprise.sla_manager") }
            ]).map((s, i) => (
              <div key={i} className={"py-5 pr-6 " + (i > 0 ? "md:border-l md:border-[#D5E0EC] md:pl-6" : "")}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-lg sm:text-xl font-bold text-[#0A1628] leading-snug min-h-[50px] sm:min-h-0">{s.num}</dd>
                <dd className="text-[13px] font-medium text-[#46586E] mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AtlasStrip />
      <section className="bg-white"><div className="ks-container"><KeySpecimen /><BindingMap /></div></section>
      {heroPersona === "retail" && (
<section id="store" className={`py-14 md:py-20 bg-white ${heroPersona!=="retail"?"persona-hidden":""}`}>
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-14 items-end mb-10">
            <div className="max-w-2xl">
              <p className="ks-eyebrow mb-3"><span className="ks-chapter-num">01</span> Choose by machine</p>
              <h2 className="ks-h2 font-bold mb-3" data-reveal>{t("store.section_title")}</h2>
              <p className="ks-lede">Live prices. Binding rule on every card.</p>
            </div>
            <div className="ks-plate grid-cols-3" aria-label="Catalogue at a glance">
              <div><p className="ks-plate-k">Windows</p><p className="ks-plate-v ks-num">{windowsCount}</p><p className="ks-plate-n">OEM, board-bound</p></div>
              <div><p className="ks-plate-k">Office</p><p className="ks-plate-v ks-num">{officeCount}</p><p className="ks-plate-n">Perpetual, 1 PC</p></div>
              <div><p className="ks-plate-k">IoT / Svr</p><p className="ks-plate-v ks-num">{serverCount}</p><p className="ks-plate-n">Device-bound</p></div>
            </div>
          </div>

          {/* Filter Categories */}
          <div className="flex mb-8 py-1 overflow-x-auto ks-fade-x ks-no-scrollbar">
            <div className="flex space-x-1.5 bg-white p-1.5 rounded-full border border-[#e8e8ed] shadow-[0_4px_12px_rgba(0,0,0,0.03)] whitespace-nowrap">
              <button 
                onClick={() => setActiveTab('all')} 
                className={`px-6 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'all' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-black'}`}
              >
                All Products ({catalogSkus.length})
              </button>
              <button 
                onClick={() => setActiveTab('windows')} 
                className={`px-6 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'windows' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-black'}`}
              >
                Windows ({windowsCount})
              </button>
              <button 
                onClick={() => setActiveTab('office')} 
                className={`px-6 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'office' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-black'}`}
              >
                Office ({officeCount})
              </button>
              <button 
                onClick={() => setActiveTab('server')} 
                className={`px-6 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'server' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-black'}`}
              >
                Server / SQL ({serverCount})
              </button>
            </div>
          </div>

          {/* Featured SKU grid (catalogSkus) with preserved premium copy */}
          <div className="ks-prod-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {filteredSkus.map((sku, i) => (
              <div 
                key={sku.id} 
                className={`bg-white v5-card rounded-2xl border ${SPECIAL_OFFER_IDS.includes(sku.id)?"border-[#9A6700]/30":"border-[#e8e8ed]"} p-6 flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow relative`}
              >
                <Link to={`/product/${sku.id}`} aria-label={sku.title} className="absolute inset-0 z-10" />
                {SPECIAL_OFFER_IDS.includes(sku.id) && getLiveData(sku).originalPrice > getLiveData(sku).price && getLiveData(sku).price > 0 && <div className="absolute top-0 right-0 bg-[#9A6700] text-white text-xs font-bold px-2 py-0.5 rounded-bl-lg">-{Math.round((1 - getLiveData(sku).price/getLiveData(sku).originalPrice)*100)}%</div>}
                <div>
                  <ProductImage slug={sku.id} name={sku.title} eager={i < 2} />
                  <p className="mt-3"><span className="ks-chip">{sku.type.replace(" License","")}</span></p><h3 className="text-lg font-bold text-[#0A1628] mt-2 mb-2">{sku.title}</h3><p className="r9-bindline mb-4">{sku.features[0]}</p>
               </div>

               <div>
                 <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="ks-price text-2xl">{getLiveData(sku).price > 0 ? "$" + getLiveData(sku).price : "See price"}</span>
                      {getLiveData(sku).originalPrice > getLiveData(sku).price && getLiveData(sku).price > 0 && <span className="text-xs text-[#6e6e73] line-through ml-1.5">${getLiveData(sku).originalPrice}</span>}
                    </div>
                  </div>
                  
                  <div className="ks-buyrow flex items-center gap-3 relative z-20">
                    <button
                      onClick={(e) => { e.stopPropagation(); buyNow(sku.id, sku.title, getLiveData(sku).price) }}
                      className="flex-1 min-h-[48px] bg-[#0F6CBD] hover:bg-[#0B5AA3] text-white text-sm font-semibold rounded-full transition"
                    >
                      {t('product.buy_now', 'Buy Now')}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(sku.id, sku.title, getLiveData(sku).price) }}
                      className="min-h-[48px] px-1 text-sm font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82] whitespace-nowrap"
                    >
                      {t('product.add_to_cart', 'Add to Cart')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="ks-band-dark p-6 sm:p-8 flex flex-col justify-center md:col-span-2 lg:col-span-2" data-reveal>
              <p className="ks-eyebrow mb-3" style={{color:"#9CC3E5"}}>Not sure which fits?</p>
              <p className="text-xl sm:text-2xl font-bold leading-snug mb-3">Start with the machine, not the edition name.</p>
              <p className="text-[15px] leading-relaxed text-[#D7E3F0] mb-6 max-w-[52ch]">Three questions sort the licence — including “do not buy here”.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/tools/license-chooser" className="inline-flex min-h-[48px] items-center gap-2 bg-white text-[#0A1628] px-6 rounded-full font-semibold text-[15px] no-underline hover:bg-[#EAF2FA] transition">Answer three questions <span className="ks-arrow" aria-hidden="true">→</span></Link>
                <Link to="/products" className="inline-flex min-h-[48px] items-center px-6 rounded-full font-semibold text-[15px] text-white border border-white/40 no-underline hover:bg-white/10 transition">See all products</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
)}



      <section aria-labelledby="quick-answer-heading" className="ks-band-surface">
        <div className="ks-container py-12 md:py-14">
          <p className="ks-eyebrow mb-2">In short</p>
          <h2 id="quick-answer-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">What we sell, and what we don&apos;t</h2>
          <Verdict>What we sell, and the rule each licence lives by</Verdict>
          <Matrix head={["", "OEM Windows", "Perpetual Office", "IoT / Server"]} caption="The three licence families sold here" rows={[
            ["Binds to", "One motherboard", "One Windows PC", "One device"],
            ["Moves to a new machine?", "—", "—", "—"],
            ["Arrives as", "Key by email", "Key by email", "Physical sticker"],
            ["Pick it when", "the PC stays as built", "you pay once, no subscription", "the device has one job"],
          ]} />
          <Split yesT="Sold here" noT="Not sold here"
            yes={["OEM Windows, board-bound", "Office 2019 / 2021 perpetual", "IoT Enterprise + Server/SQL"]}
            no={["Transferable Retail Windows", "Microsoft 365 subscriptions", "Volume licence agreements"]} />
          <Fold title="The full answer, in words">
            <p><strong>Three licence families live here: OEM Windows for one PC, perpetual Office 2019/2021 for one Windows machine, and IoT Enterprise plus Server/SQL for devices with a single job.</strong> Transferable Retail Windows and Microsoft 365 subscriptions are not listed. Planning a motherboard swap? Then OEM is the wrong purchase, however attractive the card price looks. Email delivery usually lands inside ten minutes of payment, and a key that refuses to activate through no fault of yours is replaced or refunded inside 14 days. Teams start at five keys with a <a href="/b2b">volume quote</a>.</p>
          </Fold>
        </div>
      </section>

      {/* G9 orphan page internal links (R21/R53) — R4: link cards, same destinations */}
      <section aria-label="Guides and comparisons" className="bg-white">
        <div className="ks-container py-10 md:py-12">
          <p className="ks-eyebrow mb-2">Guides &amp; Comparisons</p>
          <h2 className="ks-section-title mb-6">Compare before you commit</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[["OEM vs Retail License","/compare/oem-vs-retail","Binding and transfer, side by side"],["Windows 11 Pro vs Home","/compare/windows-11-pro-vs-home","BitLocker, RDP host, domain join"],["IoT Enterprise vs Pro","/compare/windows-iot-enterprise-vs-windows-11-pro","Frozen LTSC vs feature updates"],["Activation Error Codes","/guide/activate-windows-error-codes","Read the code before buying a key"],["Digital License vs Product Key","/guide/digital-license-vs-product-key","What each activation method proves"]].map(([label,href,desc]) => (
              <a key={href} href={href} className="ks-card group flex items-start justify-between gap-3 p-4 no-underline" data-reveal>
                <span><span className="block text-[15px] font-semibold leading-snug text-[#0A1628] group-hover:text-[#0B5AA3] transition-colors">{label}</span>
                <span className="block text-[13.5px] leading-snug text-[#41546B] mt-1">{desc}</span></span>
                <span className="ks-arrow text-[#0B5AA3] font-bold" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {heroPersona === "enterprise" && (
      <section className="py-16 bg-[#f3f4f6] border-t border-[#d1d5db] text-center">
        <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f] mb-4">{t("home.enterprise.cta_title")}</h2>
        <p className="text-sm text-[#6e6e73] mb-6 max-w-xl mx-auto">{t("home.enterprise.cta_desc")}</p>
        <div className="flex justify-center gap-4 flex-wrap items-center">
          <a href={"mailto:" + SITE.supportEmail} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-[#1E3A5F] text-white hover:bg-[#152A47] transition cursor-pointer no-underline">Contact Enterprise Sales</a>
          <span className="text-sm text-[#1E3A5F] font-semibold">{SITE.supportEmail}</span>
        </div>
      </section>
      )}

{heroPersona === "enterprise" && (
      <section className="py-12 bg-white border-b border-[#e8e8ed] overflow-hidden">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold text-[#1E3A5F] tracking-wider uppercase">{t("home.enterprise.trusted_title")}</span>
            <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f] mt-2">{t("home.enterprise.partners_title")}</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-[#1E3A5F] text-white">Microsoft AppSource Listed</span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#e8e8ed] text-[#515154]">OEM / Volume channels</span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#e8e8ed] text-[#515154]">Enterprise volume quotes</span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#e8e8ed] text-[#515154]">Delivery records for your files</span>
          </div>
        </div>
        <div className="ks-container">
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-x-8 gap-y-6 items-center">
            {CLIENTS.map((c, i) => (
              <img key={i} src={`/assets/images/about/clients/${c.file}`} alt={`${c.name} logo`} className="h-7 max-w-[140px] w-full object-contain mx-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition" loading="lazy" />
            ))}
          </div>
        </div>
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 pt-10">
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold tracking-tight text-[#1d1d1f]">Software lines behind our integration projects</h3>
          </div>
          <SoftwarePortfolio compact />
        </div>
      </section>
      )}

{/* Testimonials (B-phase2, 2026-10-04 user-approved): marquee replaced by a
    static grid of 6 reviews — removes the scroll animation and 12 duplicated
    cards entirely. Full 24-review dataset stays in src/data/testimonials.ts
    for a future dedicated reviews page. */}
      {heroPersona === "retail" && (<>
<section className="bg-white"><div className="ks-container py-4"><p className="ks-eyebrow"><span className="ks-chapter-num">ATLAS</span> Capability, drawn to scale</p><h2 className="ks-section-title">Which Windows family, by what it can do</h2><EditionLadder /><SnapRail title="Before you pay, read sideways" items={[["Binding first","OEM stays with the motherboard; Office is one PC."],["Delivery","Key by email, usually within 10 minutes."],["If it fails","14-day replacement or refund window."],["People","Support replies within 24 hours, GMT+8."]]} /></div></section>
<section id="testimonials" className={`py-10 md:py-14 ks-band-warm ${heroPersona!=="retail"?"persona-hidden":""}`}>
        <div className="ks-container">
          <div className="ks-chapter grid lg:grid-cols-[1fr_300px] gap-6 lg:gap-14 items-end">
            <div className="max-w-3xl">
              <p className="ks-eyebrow"><span className="ks-chapter-num">02</span> Reviews</p>
              <h2 className="ks-section-title" data-reveal>What buyers wrote after ordering</h2>
              <p className="ks-lede">Unedited, from order follow-ups.</p>
            </div>
            <p className="text-[15px] leading-relaxed text-[#41546B] border-t-2 border-[#201D18] pt-4"><span className="ks-stars" aria-hidden="true">★★★★★</span> Six buyer notes, unedited. Their words, not a computed rating.</p>
          </div>
        </div>
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="ks7-review-row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TESTIMONIALS.slice(0,2).map((t,i) => (
              <div key={i} className="ks-card ks-quote bg-white p-6 flex flex-col" data-reveal>
                <div className="text-yellow-500 text-sm mb-2" aria-label={t.stars + " of 5 stars"}>
                  {[...Array(5)].map((_,s) => (
                    <span key={s} aria-hidden="true" className={s < t.stars ? "text-yellow-500" : "text-gray-300"}>
                      {s < t.stars ? String.fromCharCode(9733) : String.fromCharCode(9734)}
                    </span>
                  ))}
                </div>
                <p className="ks-review-body mb-4">&ldquo;{String(t.text).split(/(under 5 minutes|2 minutes flat|activated|worked perfectly|without a hitch|super responsive)/i).map((part,j) =>
                  /^(under 5 minutes|2 minutes flat|activated|worked perfectly|without a hitch|super responsive)$/i.test(part)
                    ? <mark key={j} className="ks7-mark">{part}</mark> : part)}&rdquo;</p>
                <p className="text-sm font-bold text-[#0A1628] border-t border-[#E7EEF6] pt-3 mt-auto">{t.name}</p>
              </div>
            ))}
          </div>
          <Fold title="Read 4 more buyer notes">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TESTIMONIALS.slice(2,6).map((t,i) => (
              <div key={i} className="ks-card ks-quote bg-white p-6 flex flex-col" data-reveal>
                <div className="text-yellow-500 text-sm mb-2" aria-label={t.stars + " of 5 stars"}>
                  {[...Array(5)].map((_,s) => (
                    <span key={s} aria-hidden="true" className={s < t.stars ? "text-yellow-500" : "text-gray-300"}>
                      {s < t.stars ? String.fromCharCode(9733) : String.fromCharCode(9734)}
                    </span>
                  ))}
                </div>
                <p className="ks-review-body mb-4">&ldquo;{String(t.text).split(/(under 5 minutes|2 minutes flat|activated|worked perfectly|without a hitch|super responsive)/i).map((part,j) =>
                  /^(under 5 minutes|2 minutes flat|activated|worked perfectly|without a hitch|super responsive)$/i.test(part)
                    ? <mark key={j} className="ks7-mark">{part}</mark> : part)}&rdquo;</p>
                <p className="text-sm font-bold text-[#0A1628] border-t border-[#E7EEF6] pt-3 mt-auto">{t.name}</p>
              </div>
            ))}
            </div>
          </Fold>
        </div>
      </section>
</>)}


     
      
      {}
      {/* B2B Section */}
      {heroPersona === "enterprise" && (
<section id="business" className={`relative py-24 ks-dark-glow text-white overflow-hidden ${heroPersona!=="enterprise"?"persona-hidden":""}`}>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#1E3A5F]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
            
            {/* Business value propositions */}
            <div>
              <span className="text-[#1E3A5F] text-xs font-bold tracking-wider uppercase bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                {t("home.enterprise.compliance_section_title")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-6 mb-6 leading-tight">
                Paperwork your licence file can actually use
              </h2>
              <p className="text-[16px] text-[#D7E3F0] leading-relaxed mb-8 max-w-[58ch]">
                When a licence review lands, the questions are simple: what did you buy, for how many machines, and where is the invoice? Business orders here come with an invoice and a delivery record listing the keys supplied, so those answers are already in your file.
              </p>
              <p className="text-sm leading-relaxed mb-8">
                <a href="/resellers" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-[#1E3A5F] text-white hover:bg-[#152A47] transition no-underline">Resell with us — apply for trade pricing →</a>
                <span className="block text-xs text-[#6e6e73] mt-3">IT providers, computer stores and integrators: wholesale pricing confirmed after approval.</span>
              </p>

              <div className="space-y-4">
                <div className="flex space-x-4 v5-card-light bg-white/5 p-4 rounded-xl border border-white/10 hover:border-blue-500/40 transition duration-300">
                  <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center shrink-0"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg></div>
                  <div>
                    <h3 className="text-sm font-semibold">{t("home.enterprise.compliance_verified_label")}</h3>
                    <p className="text-sm text-[#B9CBE0] mt-1 leading-relaxed">{t("home.compare.enterprise_desc")}</p>
                  </div>
                </div>
                <div className="flex space-x-4 v5-card-light bg-white/5 p-4 rounded-xl border border-white/10 hover:border-blue-500/40 transition duration-300">
                  <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center shrink-0"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></div>
                  <div>
                    <h3 className="text-sm font-semibold">{t("home.enterprise.volume_pricing_title")}</h3>
                    <p className="text-sm text-[#B9CBE0] mt-1 leading-relaxed">{t("home.enterprise.compliance_flexible")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* B2B Interactive Intake Form */}
            <div className="bg-white text-[#1d1d1f] p-8 rounded-2xl border border-[#e8e8ed] shadow-2xl relative">
              <h3 className="text-xl font-bold mb-2">{t("home.b2b.contact_title")}</h3>
              <p className="text-[15px] text-[#41546B] mb-6">{t("home.b2b.quote")}</p>
              
              <form onSubmit={handleB2BSubmit} className="space-y-4">
                <div>
                  <label className="ks-label">{t("home.b2b.company")}</label>
                  <input type="text" name="company" required placeholder="e.g. TechCorp Solutions Ltd." className="ks-field" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="ks-label">{t("home.b2b.employees")}</label>
                    <select name="units" aria-label="Estimated licenses" className="ks-field">
                      <option>5 - 20 Units</option>
                      <option>21 - 50 Units</option>
                      <option>51 - 100 Units</option>
                      <option>100+ Units</option>
                    </select>
                  </div>
                  <div>
                    <label className="ks-label">{t("home.b2b.needs")}</label>
                    <select name="product" aria-label="Primary product needs" className="ks-field">
                      <option>{t("home.b2b.windows")}</option>
                      <option>{t("home.b2b.m365")}</option>
                      <option>{t("home.b2b.server")}</option>
                      <option>{t("home.b2b.compliance")}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="ks-label">{t("home.b2b.contact_name")}</label>
                    <input type="text" name="contact" required placeholder="Your name" className="ks-field" />
                  </div>
                  <div>
                    <label className="ks-label">{t("home.b2b.phone")}</label>
                    <input type="text" name="phone" required placeholder="manager@company.com" className="ks-field" />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="submit" className="flex-1 bg-[#1E3A5F] hover:bg-[#152A47] text-white text-xs font-bold py-3.5 rounded-lg transition shadow-lg shadow-blue-500/10">
                    Get Free Custom Quote
                  </button>
                  <button type="button" onClick={handleB2BWhatsApp} className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa55] text-white text-xs font-bold py-3.5 rounded-lg transition shadow-lg shadow-green-500/10">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    Get Quote by WhatsApp
                  </button>
                </div>
                <p className="text-xs text-center text-[#6e6e73] mt-3">We use these details only to prepare your quote. See the Privacy Policy for how order data is handled.</p>
              </form>
            </div>

          </div>
        </div>
      </section>
)}


      {}
      {/* Compare Section */}
      <section id="compare" className="py-10 md:py-14 bg-white">
        <div className="ks-container">
          <div className="ks-chapter max-w-3xl">
            <p className="ks-eyebrow"><span className="ks-chapter-num">03</span> {t("home.compare.title")}</p>
            <h2 className="ks-section-title" data-reveal>{t("home.compare.subtitle")}</h2>
            <Verdict sub="The binding row in the table above matters more than the edition name.">Check what the key binds to before you compare editions</Verdict>
          </div>

          <div className="ks-table-wrap ks-compare-wrap" data-reveal>
            <table className="ks-table ks-compare min-w-[720px]">
              <thead>
                <tr className="bg-[#f5f5f7] border-b border-[#e8e8ed]">
                  <th className="w-1/4">{t("home.compare.dimension")}</th>
                  <th className="w-1/4 ks-rec">{t("home.compare.retail")}<span className="ks-rec-badge">Sold here</span></th>
                  <th className="w-1/4">{t("home.compare.smb")}</th>
                  <th className="w-1/4">{t("home.compare.enterprise")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{t("home.compare.features")}</th>
                  <td className="ks-rec">{t("home.compare.lowest_price")}</td>
                  <td>{t("home.compare.retail_desc")}</td>
                  <td>{t("home.compare.smb_desc")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("home.compare.ownership")}</th>
                  <td className="ks-rec">{t("home.compare.retail_ownership")}</td>
                  <td>{t("home.compare.smb_ownership")}</td>
                  <td>{t("home.compare.enterprise_ownership")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("home.compare.reinstall")}</th>
                  <td className="ks-rec">Same board, as often as needed</td>
                  <td>Same PC; second PC, second key</td>
                  <td>Reimage inside the LTSC baseline</td>
                </tr>
                <tr>
                  <th scope="row">Paperwork supplied</th>
                  <td className="ks-rec">Order email; invoice on request</td>
                  <td>Order email + invoice</td>
                  <td>Invoice + delivery record</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {}
      {/* Support & FAQ Section */}
      <section id="support" className="py-10 md:py-14 ks-band-surface">
        <div className="ks-container">
          <div className="ks-chapter max-w-3xl">
            <p className="ks-eyebrow"><span className="ks-chapter-num">04</span> {t("home.support.help_guides")}</p>
            <h2 className="ks-section-title" data-reveal>{t("home.support.tech_center")}</h2>
            <p className="ks-lede">Most error codes have a known fix; check yours before writing to us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            <div className="ks-card bg-white p-6" data-reveal>
              <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-4"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg></div>
              <h3 className="text-[17px] font-bold text-[#0A1628] mb-2">{t("home.support.activation_faq")}</h3>
              <p className="text-[15px] text-[#41546B] leading-relaxed mb-4">{t("home.support.activation_guide")}</p>
              <button onClick={() => scrollToSection('portal')} className="text-sm font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82] focus:outline-none text-left">Go to User Portal{' > '}</button>
            </div>
            <div className="ks-card bg-white p-6" data-reveal>
              <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-4"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 9.4L7.55 4.24"/><path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></div>
              <h3 className="text-[17px] font-bold text-[#0A1628] mb-2">{t("support.download_title")}</h3>
              <p className="text-[15px] text-[#41546B] leading-relaxed mb-4">{t("support.download_desc")}</p>
              <a href="https://setup.office.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82]">{t("home.support.activation_link")}{' > '}</a>
            </div>
            <div className="ks-card bg-white p-6" data-reveal>
              <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-4"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg></div>
              <h3 className="text-[17px] font-bold text-[#0A1628] mb-2">{t("support.server_title")}</h3>
              <p className="text-[15px] text-[#41546B] leading-relaxed mb-4">{t("support.server_desc")}</p>
              <button onClick={() => window.open("https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent("Hello KeyStarter, I need help with my license."), "_blank")} className="text-sm font-semibold text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82] text-left focus:outline-none">{t("home.support.contact_expert")} &gt;</button>
            </div>
          </div>

          {/* Interactive Collapsible FAQ */}
          <div className="bg-white rounded-3xl border border-[#D5E0EC] shadow-[0_12px_32px_-16px_rgba(15,60,110,.16)] p-6 sm:p-8" data-reveal>
            <h3 className="text-xl font-bold mb-2 text-[#0A1628]">Questions buyers ask before ordering</h3>
            
            <div className="grid lg:grid-cols-2 gap-x-10">
              
              {HOME_FAQS.map((item, idx) => {
                const n = idx + 1;
                return (
                  <div key={n} className={idx === 0 ? "pt-4 first:pt-0" : "pt-4"}>
                    <button
                      onClick={() => toggleFAQ(n)}
                      className="w-full flex items-center justify-between gap-4 text-left font-semibold text-base text-[#0A1628] hover:text-[#0B5AA3] focus:outline-none transition min-h-[48px]"
                    >
                      <span>{item.q}</span>
                      <span className={`transform transition-transform duration-200 text-xs ${openFaqId === n ? 'rotate-180' : ''}`}>▼</span>
                    </button>
                    {openFaqId === n && (
                      <p className="text-[15px] text-[#41546B] mt-2 leading-[1.68] max-w-[68ch]">{item.a}</p>
                    )}
                  </div>
                );
              })}

            </div>
          </div>
        </div>
     </section>

     {}
     {/* Deliver & Account Portal Section */}
      {/* Latest from Blog */}
      {heroPersona === "retail" && (
<section id="blog-preview" className={`py-10 md:py-14 bg-white ${heroPersona!=="retail"?"persona-hidden":""}`}>
        <div className="ks-container">
          <div className="ks-chapter max-w-3xl">
            <p className="ks-eyebrow"><span className="ks-chapter-num">05</span> {t("blog.section_label")}</p>
            <h2 className="ks-section-title" data-reveal>{t("home.blog.guides_resources")}</h2>
            <p className="ks-lede">Error-code fixes first. Search by the code on your screen.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogPosts.length === 0 ? (
              <div className="md:col-span-3 text-center text-sm text-[#6e6e73] py-8">Loading latest articles...</div>
            ) : blogPosts.slice(0, 3).map(post => (
              <a key={post.id} href={`/blog/${post.slug || post.id}`} className="ks-card group flex flex-col overflow-hidden no-underline" data-reveal>
                <div className="ks-cover-fallback px-5 py-4 flex items-center justify-between" aria-hidden="true">
                  <span className="text-xs font-bold uppercase tracking-[.08em] text-[#0B5AA3]">Guide</span>
                  <span className="text-[13px] font-medium text-[#46586E]">{post.date ? new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[17px] font-bold leading-snug text-[#0A1628] group-hover:text-[#0B5AA3] transition-colors mb-2 line-clamp-3">{stripTags(post.title.rendered)}</h3>
                  {post.excerpt?.rendered && <p className="text-[14.5px] leading-relaxed text-[#41546B] mb-3">{stripTags(post.excerpt.rendered).split(/\s+/).slice(0,11).join(" ")}…</p>}
                  <span className="mt-auto text-sm font-semibold text-[#0B5AA3]">{t("home.blog.read_more")} <span className="ks-arrow" aria-hidden="true">→</span></span>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-8">
            <a href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-[#1E3A5F] transition-colors">
              View All Articles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
        </div>
      </section>
)}

      {}
      {heroPersona === "retail" && (
<section id="portal" className={`py-10 md:py-14 ks-band-surface ${heroPersona!=="retail"?"persona-hidden":""}`}>
        <div className="ks-container">
          <div className="ks-chapter max-w-3xl">
            <p className="ks-eyebrow"><span className="ks-chapter-num">06</span> {t("portal.label")}</p>
            <h2 className="ks-section-title" data-reveal>{t("portal.title")}</h2>
            <p className="ks-lede">Your orders and the keys sent to your email.</p>
          </div>
          <div className="ks-card bg-white p-6 sm:p-10 grid md:grid-cols-[1fr_auto] gap-8 items-center" data-reveal>
            <div>
              <h3 className="text-xl font-bold text-[#0A1628] mb-2">Already ordered?</h3>
              <p className="text-[15px] leading-relaxed text-[#41546B] max-w-[58ch]">Key email in spam? The order record still shows what was supplied.</p>
<Rail label="Find a past order" steps={[
                ["Sign in", "with the checkout email"],
                ["Open the order", "see the key supplied"],
                ["Still missing?", "support replies within 24 hours"],
              ]} />
            </div>
            <button onClick={() => window.location.href="/account"} className="ks-btn-primary border-none cursor-pointer">{t("account.signin")} <span className="ks-arrow" aria-hidden="true">→</span></button>
          </div>
        </div>
      </section>
)}


      <section className="bg-white"><div className="ks-container py-4"><CropPlate glyph="25" label="The object, cropped" rows={[["Characters","Five groups of five, typed once."],["Record","Kept with your order, not on a sticker."],["Limit","Retail and Volume licences are not sold here."]]} /><TimeScale /><RouteTrack title="ACTIVATION ROUTE" stations={[["Payment clears","order confirmed"],["Key by email","usually within 10 minutes"],["Settings","System, then Activation"],["Change product key","type the 25 characters"],["Activated","bound to this machine"]]} /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /></div></section>
<section id="trusted-secure" className="py-14 md:py-20 bg-white">
        <div className="ks-container">
          <div className="ks-chapter max-w-3xl">
            <p className="ks-eyebrow"><span className="ks-chapter-num">07</span> Payment and records</p>
            <h2 className="ks-section-title" data-reveal>How payment, delivery and invoices work</h2>
          </div>
          <Verdict sub="This is everything that arrives after payment, in order.">From payment to an activated PC, and the paperwork after</Verdict>
          <DeliveryLine />
          <DeliveryDiagram />
          <Docs items={[
            ["Delivery email", ["From: KeyStarter orders", "Key: XXXXX-XXXXX-… (masked)", "Edition + binding rule stated"], "Keep this email — it is your licence drawer."],
            ["Invoice", ["Buyer + licence type", "Quantity + order reference", "Issued on request"], "For the licence file and the audit."],
            ["Activated screen", ["Settings → System → Activation", "“Windows is activated”", "Bound to this motherboard"], "Screenshot it next to the invoice."],
          ]} />
          <PromiseRow />
          <Fold title="Payment details, in full">
            <ul>{TRUST_ITEMS.map((item, i) => <li key={i}><strong>{item.title}.</strong> {item.desc}</li>)}</ul>
          </Fold>
        </div>
      </section>

      <section aria-label="Choose your key" className="ks-container pb-16 md:pb-20">
        <div className="ks-band-dark ks-spotlight px-6 py-10 sm:px-10 sm:py-12" data-reveal>
          <div className="ks-cta-grid">
            <div>
              <p className="ks-eyebrow mb-3" style={{color:"#9CC3E5"}}>08 — Next step</p>
              <h2 className="text-[28px] sm:text-[36px] font-bold leading-[1.12] mb-3 max-w-2xl">Tell us about the machine first; the right key follows from its motherboard and edition.</h2>
              <p className="text-[15.5px] leading-relaxed text-[#D7E3F0] mb-7 max-w-[62ch]">Each product page states the binding rule before the price, with 14-day cover and volume quotes from five keys.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="inline-flex min-h-[52px] items-center gap-2 bg-white text-[#0A1628] px-7 rounded-full font-semibold text-[15.5px] no-underline hover:bg-[#EAF2FA] transition">Browse products <span className="ks-arrow" aria-hidden="true">→</span></Link>
                <Link to="/b2b" className="inline-flex min-h-[52px] items-center px-7 rounded-full font-semibold text-[15.5px] text-white border border-white/40 no-underline hover:bg-white/10 transition">Talk to us about bulk</Link>
              </div>
            </div>
            <div className="ks-cta-aside" aria-label="Licence families">
              {[["OEM Windows","One PC · board-bound","/product-category/windows"],["Perpetual Office","Paid once · 1 PC","/product-category/office"],["IoT / Server","Fixed devices · stickers","/product-category/iot-enterprise"],["Volume","From 5 keys · written quote","/b2b"]].map(([k,v,to]) => (
                <Link key={k} to={to} className="ks-cta-row"><span className="k">{k}</span><span className="v">{v}</span></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {}
      {/* Deep-dark corporate footer */}

      {}


      {}


      

      


      {/* Global Interactive Notification Toast */}
      {toast.visible && <Portal>
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1d1d1f] text-white text-xs font-medium px-5 py-3.5 rounded-full shadow-2xl flex items-center space-x-2.5 border border-white/10 transition-all duration-300">
          <span>{toast.icon}</span>
          <span>{toast.message}</span>
        </div>
      </Portal>}

    </div>
  );
}
