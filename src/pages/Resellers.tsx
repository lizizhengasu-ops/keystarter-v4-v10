import { useState, useEffect } from "react";
import { pushEvent } from "../tracking";
import { SITE, api } from "../site-config";
import { RESELLER_FAQS } from "../data/faq";
import { FieldRows, NextRows } from "../components/R9";

// Reseller programme page, enriched 2027-01-02 (Tony approved structure
// and copy; eight commercial terms still to be confirmed by Tony, so the
// copy keeps non-committal wording where terms are unconfirmed).
// Pricing model: trade pricing confirmed after approval — no public
// discount or commission figures. KeyStarter is an independent reseller;
// this page never claims Microsoft authorized distribution. Form reuses
// the B2B send-email endpoint. Presentation follows the R9 ledger /
// delivery-record language: ruled rows and document slips, no card grid.

const WHO: [string, string][] = [
  ["MSPs & IT service providers", "Licence client fleets and managed estates. Keys arrive by email with a CSV export your deployment tools can read."],
  ["Computer stores & builders", "Licence new builds, refurbs and upgrades at the counter, with activation support behind you when a customer hits an error code."],
  ["System integrators", "Bundle Windows, Office, Server and IoT licensing into projects, kiosks, terminals and fixed-function devices."],
  ["Regional distributors", "Serve your local market from one 30-product catalogue, one invoice, one delivery record per order."],
];

const GET: [string, string][] = [
  ["Trade pricing, quoted in writing", "After approval you receive a wholesale price list for the product lines and volumes you applied for. There is no public discount table, and your price list is confirmed before you order, not after."],
  ["The full catalogue from one account", "Windows, Office, Windows Server, SQL Server and IoT Enterprise editions, ordered together or separately, on one invoice."],
  ["Bulk delivery that fits provisioning", "Standard orders by email, typically within 10 minutes of payment. Bulk orders as a formatted key list with CSV export, so keys go straight into your deployment process."],
  ["An invoice and a delivery record on every order", "For your accounting and your customers' licence files: what was ordered, what was delivered, and the licence limits that apply to each SKU."],
  ["Faulty-key handling your customers can rely on", "A key that fails to activate through no fault of the buyer is replaced or refunded within 14 days, the same policy as buying direct."],
  ["Activation guides and escalation support", "Step-by-step guides for the common error codes, and our support team for the ones that are not common."],
];

const RECORD: [string, string][] = [
  ["Key list", "Each key masked in the record; full keys in the delivery email or CSV (columns: product, edition, key, seats)."],
  ["Invoice", "Issued to your company for the order."],
  ["Delivery record", "Order reference, products, quantities and delivery time."],
  ["Licence limits", "The binding rule for each SKU, stated before you resell it — for example, an OEM key binds to the first machine it activates on."],
];

const CATALOGUE: { n: string; d: string; to: string }[] = [
  { n: "Windows", d: "Windows 11 / 10, Home and Pro. OEM keys bind to the first machine.", to: "/product-category/windows" },
  { n: "Office", d: "Office 2021 / 2019, paid once per PC.", to: "/product-category/office" },
  { n: "Server & SQL", d: "Windows Server and SQL Server editions for project work.", to: "/product-category/server-sql" },
  { n: "IoT Enterprise", d: "LTSC editions for fixed-purpose devices.", to: "/product-category/iot-enterprise" },
  { n: "Full catalogue", d: "All 30 listings, by task.", to: "/products" },
];

const TIERS: { n: string; who: string; rows: string[] }[] = [
  {
    n: "Starter",
    who: "Stores and providers starting with regular small orders.",
    rows: ["Wholesale price list for your product lines", "Email delivery, CSV on bulk orders", "Email and WhatsApp support", "Terms confirmed in your agreement"],
  },
  {
    n: "Volume",
    who: "MSPs and integrators ordering in bulk every month.",
    rows: ["Price list quoted against your monthly volume", "CSV bulk delivery as standard", "Replacement cases handled under the same 14-day policy", "Payment terms confirmed in your agreement"],
  },
  {
    n: "Regional distributor",
    who: "Partners reselling at scale in their local market.",
    rows: ["Price list quoted for your market and volume", "Mixed catalogue orders on one invoice", "Orders and escalations through our support team", "Terms confirmed in your agreement"],
  },
];

const STEPS: [string, string][] = [
  ["1 · Apply", "Company, country, sales channel and expected monthly volume. Two minutes in the form below."],
  ["2 · Review", "We check your business details and sales channel, and reply within 24 hours."],
  ["3 · Trade price list", "Approved resellers receive wholesale pricing for the lines and volumes they applied for, confirmed before the first order."],
  ["4 · Order and deliver", "Order against your price list; keys arrive by email or CSV with an invoice and delivery record."],
];

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-14">
      <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">{title}</h2>
      {children}
    </section>
  );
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
  const empty = { company: "", country: "", website: "", contact: "", email: "", biztype: "MSP / IT service provider", volume: "5-20 keys / month", lines: "Windows", message: "", honeypot_website: "" };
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
            "<p><b>Type of business:</b> " + esc(form.biztype) + "</p>" +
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

  const inputCls = "w-full p-3 border border-[#d8d8de] text-sm bg-white";
  const labelCls = "text-[13px] font-medium text-[#4a4a52] block mb-1";

  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      {/* 1 · Hero: positioning + field ledger + routing rows */}
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-[32px] sm:text-[35px] lg:text-5xl leading-[1.08] font-bold tracking-tight mb-4" style={{ color: "#fff" }}>Become a KeyStarter Reseller</h1>
          <p className="text-lg font-light max-w-2xl mb-8">
            Wholesale Microsoft licence keys for IT providers, computer stores and integrators. You sell to your
            customers at prices you set; we supply the keys, the invoice and the delivery record behind every order.
          </p>
          <div className="flex flex-wrap gap-3 mb-4">
            <a href="#apply-form" className="inline-block bg-white text-[#152A47] px-8 py-3 font-semibold text-sm no-underline hover:bg-gray-100 transition">Apply for trade pricing</a>
            <a href="/b2b" className="inline-block bg-transparent text-white border border-white/40 px-8 py-3 font-semibold text-sm no-underline hover:bg-white/10 transition">Buying for your own team? See B2B volume licensing</a>
          </div>
          <FieldRows dark rows={[
            ["Catalogue", "30 Microsoft licence listings: Windows, Office, Windows Server, SQL Server, IoT Enterprise"],
            ["Volume", "5 to 5,000+ seats per order"],
            ["Delivery", "Keys by email, typically within 10 minutes; CSV key lists for bulk orders"],
            ["Reply", "Applications answered within 24 hours"],
          ]} />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-2">
        <FieldRows rows={[
          ["You resell licences to your customers", "This page — trade pricing quoted against your monthly volume"],
          ["You buy licences for your own team", "B2B volume licensing, quoted per order"],
          ["You only want to send us traffic", "We do not run an affiliate programme"],
        ]} />
      </div>

      {/* 2 · Who this is for */}
      <Section title="Who this is for">
        <FieldRows rows={WHO} />
      </Section>

      {/* 3 · What you get */}
      <Section title="What you get">
        <FieldRows rows={GET} />
      </Section>

      {/* 4 · Delivery record module */}
      <Section title="What lands in your inbox">
        <p className="text-[15px] text-[#4a4a52] mt-3 max-w-3xl leading-relaxed">
          One order, four things. The record below is the shape of every delivery, so your accounting and your
          customers' licence files can be kept without chasing us for paperwork.
        </p>
        <div className="bg-white border-t-[3px] border-[#1d1d1f] px-6 py-2 mt-6">
          <FieldRows rows={RECORD} />
          <p className="font-mono text-[13px] text-[#6e6e73] pb-4">Example CSV row — product,edition,key,seats: Windows 11 Pro,OEM,XXXXX-XXXXX-XXXXX-XXXXX-4F2K9,1</p>
        </div>
      </Section>

      {/* 5 · Catalogue ledger */}
      <Section title="The catalogue you would be reselling">
        <nav aria-label="Catalogue lines">
          <FieldRows rows={CATALOGUE.map((c) => [c.n, c.d])} />
        </nav>
        <p className="text-sm text-[#4a4a52] mt-4">
          {CATALOGUE.map((c, i) => (
            <span key={c.to}>{i > 0 ? " · " : ""}<a href={c.to} className="text-[#1E3A5F] font-medium hover:underline">{c.n}</a></span>
          ))}
        </p>
      </Section>

      {/* 6 · Tiers */}
      <Section title="Three tiers, quoted in writing">
        <div className="mt-2">
          {TIERS.map((t) => (
            <div key={t.n} className="border-t-2 border-[#1d1d1f] mt-8 pt-4 grid md:grid-cols-[240px_1fr] gap-x-10 gap-y-2">
              <div>
                <h3 className="text-lg font-bold tracking-tight">{t.n}</h3>
                <p className="text-sm text-[#4a4a52] mt-1 leading-relaxed">{t.who}</p>
                <a href="#apply-form" className="inline-block mt-2 text-sm font-semibold text-[#1E3A5F] hover:underline">Apply →</a>
              </div>
              <ul className="list-none m-0 p-0">
                {t.rows.map((r) => (
                  <li key={r} className="text-[15px] text-[#33333a] py-2.5 border-b border-[#e3e3e8]">{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#4a4a52] mt-6 max-w-3xl leading-relaxed">
          Pricing is quoted per product line and volume once your business is verified. Moving up a tier follows your
          ordering history; there is no fee to join and no published minimum to apply.
        </p>
      </Section>

      {/* 7 · How it works */}
      <Section title="How it works">
        <FieldRows rows={STEPS} />
      </Section>

      {/* 8 · Requirements and boundaries */}
      <Section title="Requirements and boundaries">
        <div className="text-[15px] text-[#33333a] mt-3 max-w-3xl leading-relaxed space-y-4">
          <p>To apply you need a registered business, a business email address, and a website or a clear description of your sales channel.</p>
          <p>
            Approved resellers agree to resell each licence in line with Microsoft's licence terms for that product, and
            to present themselves accurately — as an independent reseller, not as Microsoft or a Microsoft OEM distributor.
          </p>
          <p>
            What stays with you: your customer relationship, first-line support, and any deployment or migration work.
            What we supply: genuine keys, delivery records, activation guides and escalation support.
          </p>
          <p>
            KeyStarter is operated by Shenzhen LogiCtech Technology Co., Ltd. and sells Microsoft licence keys as an
            independent reseller. Reselling with us does not make you a Microsoft OEM distributor.
          </p>
        </div>
      </Section>

      {/* 9 · Apply */}
      <section className="max-w-5xl mx-auto px-6 pt-14">
        <div id="apply-form" className="border-t-2 border-[#1d1d1f] pt-8">
          <h2 className="text-2xl font-bold tracking-tight">Apply for trade pricing</h2>
          <p className="text-sm text-[#4a4a52] mt-2 mb-8">
            Applications are reviewed individually. Prefer email? Write to{" "}
            <a href={"mailto:" + SITE.supportEmail} className="text-[#1E3A5F] font-medium hover:underline">{SITE.supportEmail}</a>.
          </p>
          <div className="grid md:grid-cols-[1fr_300px] gap-10 items-start">
            {formStatus === "sent" ? (
              <div>
                <p className="text-green-700 font-semibold text-sm">Thank you! Your reseller application has been received — we will reply within 24 hours.</p>
                <button onClick={() => { setForm(empty); setFormStatus(""); setErrors({}); }}
                  className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">Send another application</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                  <input tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={(e) => setForm({ ...form, honeypot_website: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="rs-company">Company name</label>
                  <input id="rs-company" type="text" name="company" placeholder="Company / Organization Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputCls} />
                  {errors.company && <p className="text-red-600 text-xs mt-1">{errors.company}</p>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls} htmlFor="rs-country">Country</label>
                    <input id="rs-country" type="text" name="country" placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={inputCls} />
                    {errors.country && <p className="text-red-600 text-xs mt-1">{errors.country}</p>}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="rs-website">Website / sales channel</label>
                    <input id="rs-website" type="text" name="website" placeholder="https://… or channel" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls} htmlFor="rs-contact">Contact name</label>
                    <input id="rs-contact" type="text" name="contact" placeholder="Contact Name" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className={inputCls} />
                    {errors.contact && <p className="text-red-600 text-xs mt-1">{errors.contact}</p>}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="rs-email">Business email</label>
                    <input id="rs-email" type="email" name="email" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className={labelCls} htmlFor="rs-biztype">Type of business</label>
                  <select id="rs-biztype" name="biztype" value={form.biztype} onChange={(e) => setForm({ ...form, biztype: e.target.value })} className={inputCls}>
                    <option>MSP / IT service provider</option>
                    <option>Computer store / builder</option>
                    <option>System integrator</option>
                    <option>Regional distributor</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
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
                </div>
                <div>
                  <label className={labelCls} htmlFor="rs-message">Anything we should know? (optional)</label>
                  <textarea id="rs-message" name="message" rows={3} placeholder="Your market, customers, current supplier…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputCls} />
                </div>
                <button type="submit" disabled={formStatus === "sending"}
                  className="w-full bg-[#1E3A5F] text-white py-3 font-semibold hover:bg-[#152A47] transition disabled:opacity-50">
                  {formStatus === "sending" ? "Sending..." : "Apply for trade pricing"}
                </button>
                {formStatus === "error" && <p className="text-red-600 text-sm">{errorMsg}<br /><span className="text-xs">Or email us directly at {SITE.supportEmail}.</span></p>}
              </form>
            )}
            <aside aria-label="After you apply">
              <h3 className="text-base font-bold tracking-tight">After you apply</h3>
              <FieldRows rows={[
                ["Reply", "Within 24 hours"],
                ["Verification", "We check your business and sales channel"],
                ["Price list", "You receive your trade price list before any order"],
              ]} />
            </aside>
          </div>
        </div>
      </section>

      {/* 10 · FAQ */}
      <Section title="Reseller programme FAQ">
        <div className="mt-4 border-t border-[#d8d8de]">
          {RESELLER_FAQS.map((f, i) => (
            <details key={i} className="border-b border-[#e3e3e8] py-4">
              <summary className="text-[15px] font-semibold cursor-pointer">{f.q}</summary>
              <p className="text-sm text-[#4a4a52] mt-2 leading-relaxed max-w-3xl">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 11 · Tail */}
      <section className="max-w-5xl mx-auto px-6 pt-12 pb-16">
        <NextRows rows={[
          { k: "Buying for your own team", v: "B2B volume licensing, quoted per order — not the reseller programme", to: "/b2b" },
          { k: "How B2B ordering runs", v: "The five steps from seat count to delivery record", to: "/b2b/how-it-works" },
          { k: "About KeyStarter", v: "Who operates the store and how to reach us", to: "/about" },
        ]} />
        <p className="text-sm text-[#4a4a52] mt-6 leading-relaxed">
          KeyStarter is operated by Shenzhen LogiCtech Technology Co., Ltd. and sells Microsoft licence keys as an
          independent reseller. Support within 24 hours · Shenzhen (GMT+8) · WhatsApp and email. Read our{" "}
          <a href="/licensing" className="text-[#1E3A5F] font-medium hover:underline">licensing guide</a> and{" "}
          <a href="/refund" className="text-[#1E3A5F] font-medium hover:underline">refund policy</a>, or{" "}
          <a href="/contact" className="text-[#1E3A5F] font-medium hover:underline">contact us</a>.
        </p>
      </section>
    </div>
  );
}
