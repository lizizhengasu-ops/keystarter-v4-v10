import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import SoftwarePortfolio from "../components/SoftwarePortfolio";
import { pushEvent } from "../tracking";
import { SITE, api } from "../site-config";
import { B2B_FAQS } from "../data/faq";


const solutions = [
  {n:"Quoted per order", d:"From 5 keys, priced by product mix and quantity. No published table, because SKU costs move."},
  {n:"One thread per order", d:"Quote, invoice, delivery record and activation help stay on the same email thread."},
  {n:"Invoice and records", d:"Every business order includes an invoice and a delivery record listing the keys supplied."},
  {n:"Licence-type check", d:"We map seats to OEM, perpetual or IoT before pricing — and say when Retail or Volume fits better."},
];

const INDUSTRIES = [
  { img: "/assets/images/about/industries/factory.webp", name: "Factory Automation" },
  { img: "/assets/images/about/industries/energy.webp", name: "New Energy" },
  { img: "/assets/images/about/industries/transport.webp", name: "Transportation" },
  { img: "/assets/images/about/industries/healthcare.webp", name: "Healthcare" },
  { img: "/assets/images/about/industries/monitoring.webp", name: "Monitoring & Data Centers" },
  { img: "/assets/images/about/industries/kiosk.webp", name: "Self-service Terminals" },
  { img: "/assets/images/about/industries/logistics.webp", name: "Warehouse & Logistics" },
  { img: "/assets/images/about/industries/iot.webp", name: "IoT & Embedded" },
];

export default function B2bPage() {
  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.getElementById(window.location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);
  const { t } = useTranslation();
  const [form, setForm] = useState({company:"", units:"5-20 Units", product:"Windows 11 Series", contact:"", phone:"", honeypot_website:""});
  const [formStatus, setFormStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState("");
  
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.contact.trim()) e.contact = "Contact name is required";
    if (!form.phone.trim()) e.phone = "Phone or email is required";
    return e;
  };
  
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    if (form.honeypot_website) return;
    setFormStatus("sending");
    try {
      const r = await fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          to: SITE.supportEmail,
          from_email: form.phone.includes("@") ? form.phone : "",
          from_name: form.company,
          reply_to: form.phone.includes("@") ? form.phone : "",
          subject: t("b2b.compliance_quote_subject") + " (from " + form.company,
          message: "<h2>Compliance Quote Request</h2><p><b>Company:</b> " + form.company + "</p><p><b>Units:</b> " + form.units + "</p><p><b>Product:</b> " + form.product + "</p><p><b>Contact:</b> " + form.contact + "</p><p><b>Phone/Email:</b> " + form.phone + "</p>"
        })
      });
      // Auto-reply to customer (best-effort, no await)
      if (form.phone.includes("@")) {
        fetch(api("/wp-json/keystarter/v1/send-email"), {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({
            to: form.phone,
            from_email: form.phone,
            from_name: form.contact,
            reply_to: form.phone,
            subject: "Thank you for your Compliance Quote - " + SITE.siteName,
            message: "<p>Hi " + form.contact + ",</p><p>Thank you for your compliance quote request. Our experts will review your needs within 30 minutes.</p><p>For urgent inquiries, please email " + SITE.supportEmail + ".</p><p>Best regards,<br>" + SITE.siteName + " Compliance Team</p>"
          })
        }).catch(() => {});
      }
      const data = await r.json();
      if (data.ok) {
        pushEvent("quote", {
          form_name: "b2b",
          company: form.company,
          units: form.units,
          product: form.product,
        });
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

  const handleWhatsAppQuote = () => {
    const text = "New B2B Quote Request\n\n" +
      "Company: " + form.company + "\n" +
      "Estimated Licenses: " + form.units + "\n" +
      "Primary Product Needs: " + form.product + "\n" +
      "Contact Name: " + form.contact + "\n" +
      "Phone / Email: " + form.phone;
    window.open("https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(text), "_blank");
  };
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      <div id="enterprise-b2b" className="bg-[#0A1628] text-white"><div className="ks-container py-14 md:py-20">
        <p className="ks-eyebrow mb-4" style={{color:"#9CC3E5"}}>For business · From 5 keys</p><h1 className="ks-h1 font-bold mb-4 max-w-3xl" style={{color:"#FFFFFF"}}>{t("b2b.title")}</h1>
        <p className="text-lg leading-relaxed text-[#D7E3F0] max-w-2xl mb-8">{t("b2b.desc")}</p>
        <a href="#quote-form" className="inline-flex min-h-[52px] items-center bg-white text-[#0A1628] px-7 rounded-full font-semibold text-base no-underline hover:bg-[#EAF2FA] transition">{t("b2b.contact")}</a>
        <p className="text-sm font-light mt-6">Buying to resell? <a href="/resellers" className="text-white font-semibold underline underline-offset-4 hover:text-[#B9C9E2]">See our Reseller Programme — trade pricing after approval</a></p>
      </div></div>
      <section aria-labelledby="b2b-qa-heading" className="bg-white border-b border-[#e8e8ed]">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <h2 id="b2b-qa-heading" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F] mb-3">How business ordering works</h2>
          <p className="text-sm leading-relaxed text-[#1d1d1f]">
            <strong>Send the seat count and product mix; the written quote comes back within 24 hours.</strong> Quotes start at 5 keys and run to fleet orders, priced per order rather than from a published table. Every order includes an invoice and a delivery record, PO purchasing is supported, larger orders can pay by wire, and keys arrive by email with CSV export on request. One limit worth knowing before you ask: a bulk order here is individual OEM, perpetual or IoT licences, not a Microsoft Volume agreement — if your estate needs agreement rights, the quote will say so. Any key in a business order that fails activation, through no fault of yours, is replaced or refunded within 14 days.</p>
          <p className="text-sm mt-4"><a href="/b2b/how-it-works" className="text-[#1E3A5F] font-semibold underline underline-offset-4">How it works, step by step</a> — inquiry, quote, PO, delivery and the paperwork that comes with it.</p>
        </div>
      </section>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 pt-6 text-xs font-medium text-[#1d1d1f]/80">
        <span>Quotes from 5 keys</span>
        <span>Invoice + delivery record</span>
        <span>PO and wire supported</span>
        <span>CSV key lists on request</span>
      </div>

      {/* Who is this for */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-6">
          <h2 className="text-lg font-bold mb-4">Who Is KeyStarter B2B For?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-[#515154] leading-relaxed">
            <div>
              <p className="font-bold text-[#1d1d1f] mb-1">IT teams &amp; MSPs</p>
              Provision client fleets and employee machines with keys delivered by email plus CSV export for automated install tools.
            </div>
            <div>
              <p className="font-bold text-[#1d1d1f] mb-1">Small &amp; mid-size offices</p>
              Licence 5-50 desktops that keep their motherboards, with one invoice and a delivery record instead of a drawer of retail boxes.
            </div>
            <div>
              <p className="font-bold text-[#1d1d1f] mb-1">Embedded &amp; IoT builders</p>
              Licence fixed-function devices — kiosks, terminals, industrial panels — on IoT Enterprise LTSC tiers matched to the hardware class.
            </div>
          </div>
        </div>
      </section>

      {/* License-type comparison (question H2) */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-2">Which License Types Fit Business Deployment?</h2>
        <p className="text-sm text-[#515154] mb-6">The three licence families behave differently once machines change hands. Only the OEM column is sold in this catalog; Retail and Volume are shown so the comparison is honest — if your fleet needs those rights, we will say so in the quote.</p>
        <div className="overflow-x-auto bg-white rounded-2xl border border-[#e8e8ed]">
          <table className="w-full text-xs min-w-[640px]">
            <thead>
              <tr className="border-b border-[#e8e8ed] text-left text-[#1d1d1f]">
                <th className="p-4 font-bold w-[18%]"> </th>
                <th className="p-4 font-bold">OEM</th>
                <th className="p-4 font-bold">Retail</th>
                <th className="p-4 font-bold">Volume</th>
              </tr>
            </thead>
            <tbody className="text-[#6e6e73]">
              <tr className="border-b border-[#e8e8ed]">
                <td className="p-4 font-bold text-[#1d1d1f]">Best for</td>
                <td className="p-4">New builds, refurbs, fixed-function devices</td>
                <td className="p-4">Single machines that may need to move</td>
                <td className="p-4">Teams from 5 seats with central purchasing</td>
              </tr>
              <tr className="border-b border-[#e8e8ed]">
                <td className="p-4 font-bold text-[#1d1d1f]">Machine binding</td>
                <td className="p-4">Tied to the first PC it activates on</td>
                <td className="p-4">Transferable to another machine</td>
                <td className="p-4">Assigned per your license agreement</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#1d1d1f]">Typical buyer</td>
                <td className="p-4">System builders, refurbishers, kiosk &amp; IoT</td>
                <td className="p-4">Small offices, individual professionals</td>
                <td className="p-4">IT departments, MSPs, growing teams</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#515154] mt-3">
          Dig deeper: <a href="/blog/windows-iot-licensing-models-oem-vs-volume" className="text-[#1E3A5F] hover:underline">IoT licensing models (OEM vs volume)</a> · <a href="/compare/oem-vs-retail" className="text-[#1E3A5F] hover:underline">OEM vs retail comparison</a> · <a href="/blog/bulk-windows-licenses-business" className="text-[#1E3A5F] hover:underline">bulk Windows licenses for business</a>
        </p>
      </section>

      {/* Volume pricing (question H2) */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-2">How Does Volume Pricing Work?</h2>
        <p className="text-sm text-[#515154] mb-6">Pricing is quoted per order because SKU costs move and product mix matters as much as quantity. Send seat count and editions, and the written quote — itemised by licence type — comes back within 24 hours.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["5-20 Units", "21-50 Units", "51-200 Units", "200+ Units"].map((b) => (
            <div key={b} className="bg-white rounded-2xl border border-[#e8e8ed] p-5 text-center">
              <p className="text-sm font-bold">{b}</p>
              <p className="text-sm text-[#515154] mt-1">Tiered volume discount</p>
              <a href="#quote-form" className="inline-block mt-3 text-xs font-semibold text-[#1E3A5F] hover:underline">Request pricing →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Invoicing / PO / delivery (question H2) */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <h2 className="text-2xl font-bold mb-6">How Do Invoicing, Purchase Orders &amp; Delivery Work?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { s: "1", t: "Request a quote", d: "Form below or WhatsApp — company, seat count, product mix." },
            { s: "2", t: "Written quote in 24h", d: "Itemised by product and licence type, with validity stated." },
            { s: "3", t: "Pay your way", d: "Card checkout; wire transfer for orders above 20 keys; PO-based procurement supported." },
            { s: "4", t: "Keys by email", d: "Formatted key list after payment, CSV export on request, invoice and delivery record included." },
          ].map((step) => (
            <div key={step.s} className="bg-white rounded-2xl border border-[#e8e8ed] p-5">
              <span className="inline-flex w-7 h-7 rounded-full bg-[#1E3A5F] text-white text-xs font-bold items-center justify-center mb-3">{step.s}</span>
              <p className="text-sm font-bold mb-1">{step.t}</p>
              <p className="text-sm text-[#515154] leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">{t("b2b.solutions")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {solutions.map((s,i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[#e8e8ed]">
              <h3 className="font-bold text-sm mb-2">{s.n}</h3>
              <p className="text-sm text-[#515154]">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Windows, Office, Server &amp; IoT Licensing — and the Ecosystems We Support</h2>
          <p className="text-sm text-[#515154] mb-8">We sell Microsoft Windows, Office, Server and IoT keys. The brands below are environments and platforms our integration work touches; listing them does not make us their reseller. </p>
          <SoftwarePortfolio iconOnly />
        </div>
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Industries We Serve</h2>
          <p className="text-sm text-[#515154] mb-8">Where the devices we licence actually run: factories, clinics, vehicles, warehouses and terminals.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {INDUSTRIES.map((s) => (
              <div key={s.img} className="bg-white rounded-2xl border border-[#e8e8ed] overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-[#eef1f5]">
                  <img src={s.img} alt={s.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="px-4 py-3 text-sm font-bold">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
        <div id="quote-form" className="text-center py-12 pb-32 md:pb-12 border-t border-[#e8e8ed]">
          <h2 className="text-2xl font-bold mb-4">{t("b2b.ready")}</h2>
          <p className="text-sm text-[#515154] mb-6">An inquiry starts a conversation — it does not place an order. <a href="/b2b/how-it-works" className="text-[#1E3A5F] underline">How it works, step by step</a>.</p>
  {formStatus === "sent" ? (
    <div className="text-center">
    <p className="text-green-600 font-semibold text-sm">Thank you! Our team will contact you within 24 hours.</p>
    <button onClick={()=>{setForm({company:"",units:"5-20 Units",product:"Windows 11 Series",contact:"",phone:"",honeypot_website:""});setFormStatus("");setErrors({});}}
      className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">{t("b2b.send_another_quote")}</button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left space-y-4">
      <div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
        <input tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={e=>setForm({...form,honeypot_website:e.target.value})} />
      </div>
                  <input type="text" name="company" aria-label="Company / Organization Name" placeholder="Company / Organization Name" value={form.company} onChange={e=>setForm({...form,company:e.target.value})} required
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base bg-white" />
      {errors.company && <p className="text-red-500 text-xs">{errors.company}</p>}
      
      <label className="text-xs font-medium text-[#6e6e73] block mb-1">{t("b2b.estimated_licenses")}</label>
      <select name="units" aria-label="Estimated licenses" value={form.units} onChange={e=>setForm({...form,units:e.target.value})}
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base bg-white">
        <option>5-20 Units</option><option>21-50 Units</option><option>51-200 Units</option><option>200+ Units</option><option>Not sure yet</option>
      </select>
      
      <label className="text-xs font-medium text-[#6e6e73] block mb-1">{t("b2b.primary_needs")}</label>
      <select name="product" aria-label="Primary product needs" value={form.product} onChange={e=>setForm({...form,product:e.target.value})}
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base bg-white">
        <option>{t("b2b.product_windows11")}</option><option>{t("b2b.product_windows10")}</option><option>{t("b2b.product_office")}</option><option>{t("b2b.product_server")}</option><option>{t("b2b.product_other")}</option><option>Not sure yet — advise me</option>
      </select>
      
      <input type="text" name="contact" aria-label="Contact Name" placeholder="Contact Name" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} required
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base bg-white" />
      {errors.contact && <p className="text-red-500 text-xs">{errors.contact}</p>}
      
      <input type="text" name="phone" aria-label="Phone / Email" placeholder="Phone / Email" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base bg-white" />
      {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                  
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" disabled={formStatus==="sending"}
                  className="flex-1 bg-[#1E3A5F] text-white py-3 rounded-xl font-semibold hover:bg-[#152A47] transition disabled:opacity-50">
                  {formStatus==="sending" ? "Sending..." : "Get Free Custom Quote"}
                </button>
                <button type="button" onClick={handleWhatsAppQuote}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1FA855] hover:bg-[#178A45] text-white py-3 rounded-xl font-semibold transition">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  Get Quote by WhatsApp
                </button>
              </div>
              {formStatus === "error" && <p className="text-red-500 text-sm text-center">{errorMsg}<br/><span className="text-xs">{t("b2b.email_admin_direct")}</span></p>}
            </form>
          )}
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-base font-bold mb-4">B2B &amp; Volume Pricing FAQ</h2>
        <div className="space-y-2">
          {B2B_FAQS.map((f, i) => (
            <details key={i} className="bg-white rounded-xl border border-[#e8e8ed] p-4">
              <summary className="text-sm font-semibold cursor-pointer">{f.q}</summary>
              <p className="text-sm text-[#515154] mt-2 leading-relaxed">{f.a}</p>
              {i === 2 && (
                <p className="text-xs mt-2 leading-relaxed">
                  <a href="/blog/windows-iot-licensing-models-oem-vs-volume" className="text-[#1E3A5F] hover:underline">IoT licensing models (OEM vs volume)</a> · <a href="/blog/bulk-windows-licenses-business" className="text-[#1E3A5F] hover:underline">bulk Windows licenses for business</a> · <a href="/compare/oem-vs-retail" className="text-[#1E3A5F] hover:underline">OEM vs retail comparison</a>
                </p>
              )}
            </details>
          ))}
        </div>
        <p className="text-sm text-[#515154] mt-6">
          {/* 2026-10-26 (E20): /compare/<slug> variants of these two pages never
              existed (worker COMPARE_PAGES has no such entries, edge 404s); the
              live pages are the /blog/ counterparts. Links fixed to /blog/. */}
          Buying to resell rather than deploy? <a href="/resellers" className="text-[#1E3A5F] hover:underline">Reseller Programme &amp; trade pricing</a> · More licensing guides: <a href="/blog/windows-server-2025-vs-2022" className="text-[#1E3A5F] hover:underline">Windows Server 2025 vs 2022</a> · <a href="/blog/office-2021-vs-microsoft-365" className="text-[#1E3A5F] hover:underline">Office 2021 vs Microsoft 365</a> · <a href="/support" className="text-[#1E3A5F] hover:underline">activation &amp; support center</a>
        </p>
      </section>
    </div>
  );
}
