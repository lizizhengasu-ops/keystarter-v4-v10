import { useState, useEffect } from "react";
import { pushEvent } from "../tracking";
import { SITE, api } from "../site-config";
import { RESELLER_FAQS } from "../data/faq";
import { FieldRows } from "../components/R9";

// Reseller program page (2026-12-29, Tony approved build).
// Pricing model: trade pricing confirmed after approval — no public discount
// or commission figures (zero fabrication; costs vary per SKU and volume).
// KeyStarter is an independent reseller; this page never claims Microsoft
// authorized distribution. Form reuses the B2B send-email endpoint.

const WHO = [
  { n: "MSPs & IT service providers", d: "Provision client fleets and managed estates with keys delivered by email plus CSV export for your deployment tools." },
  { n: "Computer stores & builders", d: "License new builds, refurbs and upgrades for your customers with trade pricing and activation support behind you." },
  { n: "System integrators", d: "Bundle Windows, Office, Server and IoT licensing into projects, kiosks, terminals and fixed-function devices." },
  { n: "Regional distributors", d: "Serve your local market from a 30-product catalogue, with invoices and bulk key delivery from one supplier." },
];

const WHY = [
  { n: "Trade pricing", d: "Wholesale price list confirmed after approval, quoted per product line and volume — no public discount table, no surprises." },
  { n: "30-product catalogue", d: "Windows, Office, Windows Server, SQL Server and IoT Enterprise editions from a single account and invoice." },
  { n: "Bulk orders, 5–5,000+ seats", d: "The same volume operation behind our B2B licensing: tiered quotes, PO-based purchasing and wire transfer for larger orders." },
  { n: "Fast digital delivery", d: "Keys delivered by email, typically within 10 minutes for standard orders; CSV key lists for bulk provisioning." },
  { n: "Faulty-key handling", d: "A key that fails to activate through no fault of the buyer is replaced or refunded within 14 days — the same policy your customers would get buying direct." },
  { n: "Activation guides & support", d: "Step-by-step activation guides and a support team your customers' hardest error codes can be escalated to." },
];

const STEPS = [
  { s: "1", t: "Apply", d: "Tell us about your company, market and expected monthly volume in the form below." },
  { s: "2", t: "Verification", d: "We check your business details and sales channel. Applications are reviewed individually." },
  { s: "3", t: "Trade price list", d: "Approved resellers receive wholesale pricing for the product lines and volumes they applied for." },
  { s: "4", t: "Order & deliver", d: "Order against your trade pricing; keys arrive by email with an invoice and delivery record." },
];

const TIERS = [
  { n: "Starter", d: "For stores and providers starting with regular small orders.", p: "Confirmed after approval" },
  { n: "Volume", d: "For MSPs and integrators ordering in bulk every month.", p: "Confirmed after approval" },
  { n: "Regional distributor", d: "For partners reselling at scale in their local market.", p: "Confirmed after approval" },
];

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export default function ResellersPage() {
  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.getElementById(window.location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);
  const empty = { company: "", country: "", website: "", contact: "", email: "", volume: "5-20 keys / month", lines: "Windows", message: "", honeypot_website: "" };
  const [form, setForm] = useState(empty);
  const [formStatus, setFormStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.country.trim()) e.country = "Country is required";
    if (!form.contact.trim()) e.contact = "Contact name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = "A valid business email is required";
    return e;
  };

  const handleSubmit = async (ev: any) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    if (form.honeypot_website) return;
    setFormStatus("sending");
    try {
      const r = await fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: SITE.supportEmail,
          from_email: form.email.trim(),
          from_name: form.company,
          reply_to: form.email.trim(),
          subject: "Reseller Application — " + form.company,
          message:
            "<h2>Reseller Application</h2>" +
            "<p><b>Company:</b> " + esc(form.company) + "</p>" +
            "<p><b>Country:</b> " + esc(form.country) + "</p>" +
            "<p><b>Website / channel:</b> " + esc(form.website || "-") + "</p>" +
            "<p><b>Contact:</b> " + esc(form.contact) + "</p>" +
            "<p><b>Business email:</b> " + esc(form.email.trim()) + "</p>" +
            "<p><b>Expected monthly volume:</b> " + esc(form.volume) + "</p>" +
            "<p><b>Product lines:</b> " + esc(form.lines) + "</p>" +
            "<p><b>Message:</b> " + esc(form.message || "-") + "</p>",
        }),
      });
      const data = await r.json();
      if (data.ok) {
        pushEvent("quote", { form_name: "reseller_application", company: form.company, volume: form.volume, lines: form.lines });
        setFormStatus("sent");
      } else {
        setErrorMsg(data.message || "Failed to send");
        setFormStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setFormStatus("error");
    }
  };

  const inputCls = "w-full p-3 border border-[#e8e8ed] rounded-xl text-sm bg-white";
  const labelCls = "text-xs font-medium text-[#6e6e73] block mb-1";

  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ color: "#fff" }}>Become a KeyStarter Reseller</h1>
        <p className="text-lg font-light max-w-2xl mx-auto mb-8">
          Wholesale Microsoft licence keys for IT providers, computer stores and integrators — trade pricing, bulk delivery and activation support.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#apply-form" className="inline-block bg-white text-[#152A47] px-8 py-3 rounded-xl font-semibold text-sm no-underline hover:bg-gray-100 transition">Apply for trade pricing</a>
          <a href="/b2b" className="inline-block bg-transparent text-white border border-white/40 px-8 py-3 rounded-xl font-semibold text-sm no-underline hover:bg-white/10 transition">See B2B volume licensing</a>
        </div>
      </div>

      <section aria-labelledby="resellers-qa-heading" className="bg-white border-b border-[#e8e8ed]">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <h2 id="resellers-qa-heading" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F] mb-3">How the programme works</h2>
          <p className="text-sm leading-relaxed text-[#1d1d1f]">
            <strong>Approved resellers buy at trade pricing confirmed after application review.</strong>{" "}
            The programme covers Windows, Office, Windows Server, SQL Server and IoT Enterprise across a 30-product catalogue, with bulk orders from 5 to 5,000+ seats,
            email and CSV key delivery, and an invoice with a delivery record on every order.
            There is no public discount table: pricing is quoted per product line and volume once your business is verified.
            KeyStarter is an independent reseller — reselling with us does not make you a Microsoft authorized distributor, and licences must be resold in line with Microsoft's licence terms for each product.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 pt-8"><FieldRows rows={[["You apply","Registered business, business email, sales channel"],["We review","Individually; no public discount table"],["Trade pricing","Quoted per product line and volume after approval"],["Delivery","Keys by email or CSV, invoice and delivery record on every order"]]} /></div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 pt-6 text-xs font-medium text-[#1d1d1f]/80">
        <span>Trade pricing after approval</span>
        <span>30-product catalogue</span>
        <span>Bulk CSV delivery</span>
        <span>Invoice + delivery record</span>
        <span>Licence limits stated per SKU</span>
      </div>

      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-6">Who Is the Reseller Programme For?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHO.map((w) => (
            <div key={w.n} className="bg-white rounded-2xl border border-[#e8e8ed] p-5">
              <p className="text-sm font-bold mb-2">{w.n}</p>
              <p className="text-xs text-[#6e6e73] leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-6">Why Resell With KeyStarter?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY.map((w) => (
            <div key={w.n} className="bg-white rounded-2xl border border-[#e8e8ed] p-5">
              <p className="text-sm font-bold mb-2">{w.n}</p>
              <p className="text-xs text-[#6e6e73] leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#6e6e73] mt-4">
          Browse the catalogue you would be reselling: <a href="/products" className="text-[#1E3A5F] hover:underline">all products</a> ·{" "}
          <a href="/product-category/windows" className="text-[#1E3A5F] hover:underline">Windows keys</a> ·{" "}
          <a href="/product-category/office" className="text-[#1E3A5F] hover:underline">Office keys</a> ·{" "}
          <a href="/product-category/server-sql" className="text-[#1E3A5F] hover:underline">Server &amp; SQL keys</a> ·{" "}
          <a href="/product-category/iot-enterprise" className="text-[#1E3A5F] hover:underline">IoT Enterprise keys</a>
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-6">How Does It Work?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STEPS.map((step) => (
            <div key={step.s} className="bg-white rounded-2xl border border-[#e8e8ed] p-5">
              <p className="text-sm font-bold mb-1">{step.t}</p>
              <p className="text-xs text-[#6e6e73] leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-2">What Are the Requirements?</h2>
        <p className="text-xs text-[#6e6e73] mb-6 max-w-3xl leading-relaxed">
          We approve resellers individually rather than publishing a one-size price list. To apply you need a registered business,
          a business email address, and a website or a clear description of your sales channel. Approved resellers agree to resell
          each licence in line with Microsoft's licence terms for that product (for example, OEM keys bind to the first machine they
          activate on) and to present themselves accurately — as an independent reseller, not as Microsoft or a Microsoft authorized
          distributor. There is no published minimum order: tell us your expected monthly volume and pricing is quoted against it,
          with volume pricing available from 5 keys as on our <a href="/b2b" className="text-[#1E3A5F] hover:underline">B2B page</a>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TIERS.map((t) => (
            <div key={t.n} className="bg-white rounded-2xl border border-[#e8e8ed] p-5 text-center">
              <p className="text-sm font-bold">{t.n}</p>
              <p className="text-xs text-[#6e6e73] mt-1 leading-relaxed">{t.d}</p>
              <p className="text-xs font-semibold text-[#1E3A5F] mt-3">Trade pricing: {t.p.toLowerCase()}</p>
              <a href="#apply-form" className="inline-block mt-2 text-xs font-semibold text-[#1E3A5F] hover:underline">Apply →</a>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div id="apply-form" className="text-center py-12 pb-16 border-t border-[#e8e8ed] mt-12">
          <h2 className="text-2xl font-bold mb-2">Apply for Trade Pricing</h2>
          <p className="text-xs text-[#6e6e73] mb-8">Applications are reviewed individually; we reply within 24 hours. Prefer email? Write to{" "}
            <a href={"mailto:" + SITE.supportEmail} className="text-[#1E3A5F] hover:underline">{SITE.supportEmail}</a>.</p>
          {formStatus === "sent" ? (
            <div className="text-center">
              <p className="text-green-600 font-semibold text-sm">Thank you! Your reseller application has been received — we will reply within 24 hours.</p>
              <button onClick={() => { setForm(empty); setFormStatus(""); setErrors({}); }}
                className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">Send another application</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left space-y-4">
              <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                <input tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={(e) => setForm({ ...form, honeypot_website: e.target.value })} />
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-company">Company name</label>
                <input id="rs-company" type="text" name="company" placeholder="Company / Organization Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required className={inputCls} />
                {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls} htmlFor="rs-country">Country</label>
                  <input id="rs-country" type="text" name="country" placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required className={inputCls} />
                  {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                </div>
                <div>
                  <label className={labelCls} htmlFor="rs-website">Website / sales channel</label>
                  <input id="rs-website" type="text" name="website" placeholder="https://… or channel" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className={inputCls} />
                </div>
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-contact">Contact name</label>
                <input id="rs-contact" type="text" name="contact" placeholder="Contact Name" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} required className={inputCls} />
                {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact}</p>}
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-email">Business email</label>
                <input id="rs-email" type="email" name="email" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className={inputCls} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-volume">Expected monthly volume</label>
                <select id="rs-volume" name="volume" value={form.volume} onChange={(e) => setForm({ ...form, volume: e.target.value })} className={inputCls}>
                  <option>5-20 keys / month</option>
                  <option>21-50 keys / month</option>
                  <option>51-200 keys / month</option>
                  <option>200+ keys / month</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-lines">Product lines you want to resell</label>
                <select id="rs-lines" name="lines" value={form.lines} onChange={(e) => setForm({ ...form, lines: e.target.value })} className={inputCls}>
                  <option>Windows</option>
                  <option>Office</option>
                  <option>Windows + Office</option>
                  <option>Server / SQL</option>
                  <option>IoT Enterprise</option>
                  <option>Full catalogue</option>
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="rs-message">Anything we should know? (optional)</label>
                <textarea id="rs-message" name="message" rows={3} placeholder="Your market, customers, current supplier…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputCls} />
              </div>
              <button type="submit" disabled={formStatus === "sending"}
                className="w-full bg-[#1E3A5F] text-white py-3 rounded-xl font-semibold hover:bg-[#152A47] transition disabled:opacity-50">
                {formStatus === "sending" ? "Sending..." : "Apply for Trade Pricing"}
              </button>
              {formStatus === "error" && <p className="text-red-500 text-sm text-center">{errorMsg}<br /><span className="text-xs">Or email us directly at {SITE.supportEmail}.</span></p>}
            </form>
          )}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-base font-bold mb-4">Reseller Programme FAQ</h2>
        <div className="space-y-2">
          {RESELLER_FAQS.map((f, i) => (
            <details key={i} className="bg-white rounded-xl border border-[#e8e8ed] p-4">
              <summary className="text-sm font-semibold cursor-pointer">{f.q}</summary>
              <p className="text-xs text-[#6e6e73] mt-2 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-xs text-[#6e6e73] mt-6 leading-relaxed">
          KeyStarter is operated by Shenzhen LogiCtech Technology Co., Ltd. and sells Microsoft licence keys as an independent reseller.
          Learn more <a href="/about" className="text-[#1E3A5F] hover:underline">about KeyStarter</a>, read our{" "}
          <a href="/licensing" className="text-[#1E3A5F] hover:underline">licensing guide</a> and{" "}
          <a href="/refund" className="text-[#1E3A5F] hover:underline">refund policy</a>, or{" "}
          <a href="/contact" className="text-[#1E3A5F] hover:underline">contact us</a>.
          Buying for your own team instead of reselling? See <a href="/b2b" className="text-[#1E3A5F] hover:underline">B2B volume licensing</a>.
        </p>
      </section>
    </div>
  );
}
