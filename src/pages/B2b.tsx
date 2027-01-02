import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import SoftwarePortfolio from "../components/SoftwarePortfolio";
import { SeatBand, FieldRows } from "../components/R9";
import { AtlasStrip, RouteTrack, IndexRows, SeatScale, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { pushEvent } from "../tracking";
import { SITE, api } from "../site-config";
import { B2B_FAQS } from "../data/faq";
import { Verdict, Rail, Split, Cards, Plates, Docs, Fold } from "../components/R7";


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
            message: "<p>Hi " + form.contact + ",</p><p>Thank you for your compliance quote request. Our experts will review your needs and reply within 24 hours.</p><p>For urgent inquiries, please email " + SITE.supportEmail + ".</p><p>Best regards,<br>" + SITE.siteName + " Compliance Team</p>"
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
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div id="enterprise-b2b" className="ks-dark-glow text-white"><div className="ks-container py-14 md:py-20 lg:grid lg:grid-cols-[1fr_400px] lg:gap-16 lg:items-center">
        <div>
        <p className="ks-eyebrow mb-4" style={{color:"#9CC3E5",letterSpacing:".06em"}}>For business · From 5 keys</p><h1 className="ks-h1 font-bold mb-4 max-w-3xl" style={{color:"#FFFFFF"}}>{t("b2b.title")}</h1>
        <p className="text-lg leading-relaxed text-[#D7E3F0] max-w-2xl mb-8">From 5 keys. Invoice + delivery record on every order. Written quote in 24 hours.</p>
        <a href="#quote-form" className="group inline-flex min-h-[52px] items-center gap-2 bg-white text-[#0A1628] px-7 rounded-full font-semibold text-base no-underline hover:bg-[#EAF2FA] transition">{t("b2b.contact")} <span className="ks-arrow" aria-hidden="true">→</span></a>
        <p className="text-sm text-[#B9CBE0] mt-3">Written quote within 24 hours. An inquiry does not place an order.</p>
        <FieldRows dark rows={[["Quote back","Within 24 hours, itemised by licence type"],["You send","Seat count and product mix"],["You receive","Keys by email, invoice, delivery record"]]} />
        <p className="text-sm mt-6">Buying to resell? <a href="/resellers" className="text-white font-semibold underline underline-offset-4 hover:text-[#B9C9E2]">See our Reseller Programme — trade pricing after approval</a></p>
        </div>
        <aside className="hidden lg:block bg-white text-[#0A1628] rounded-[20px] p-6 shadow-[0_24px_48px_-20px_rgba(0,0,0,.45)]" aria-label="What a quote and delivery record contain">
          <p className="ks-eyebrow mb-4">Quote &amp; delivery record</p>
          <dl className="text-[15px]">
            {[["Product mix","Itemised by licence type"],["Seats","From 5 keys, quoted per order"],["Invoice","Included with every order"],["Delivery","Keys by email · CSV on request"]].map(([k,v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-[#E3EAF2]">
                <dt className="font-semibold">{k}</dt><dd className="text-[#41546B] text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="font-mono text-[13px] text-[#46586E] mt-4" aria-hidden="true">XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</p>
          <p className="text-[13px] text-[#46586E] mt-1">Key list masked here; the real list arrives on your order thread.</p>
        </aside>
      </div></div>
      <AtlasStrip />
      <section aria-labelledby="b2b-qa-heading" className="bg-white border-b border-[#D5E0EC]">
        <div className="ks-container py-12">
          <p className="ks-eyebrow mb-2">In short</p>
          <h2 id="b2b-qa-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">How business ordering works</h2>
<Verdict sub="Priced per order, not from a published table. An inquiry places no order.">Tell us how many seats; we reply with a written quote within a day</Verdict>
          <Rail label="How business ordering works" steps={[
            ["Send seats + mix", "Form below or WhatsApp"],
            ["Written quote · 24 h", "Itemised by licence type"],
            ["PO, wire or card", "Wire for orders above 20 keys"],
            ["Keys + record", "Email list, CSV on request, invoice"],
          ]} />
          <Split yesT="Every order includes" noT="This is not"
            yes={["Invoice + delivery record", "Keys by email, CSV on request", "14-day replace-or-refund cover"]}
            no={["A Microsoft Volume agreement", "Transferable Retail rights", "A published price table"]} />
          <Fold title="The limit, in full">
            <p>One limit worth knowing before you ask: a bulk order here is individual OEM, perpetual or IoT licences, not a Microsoft Volume agreement — if your estate needs agreement rights, the quote will say so. <a href="/b2b/how-it-works">How it works, step by step</a> — inquiry, quote, PO, delivery and the paperwork that comes with it.</p>
          </Fold>
        </div>
      </section>

      {/* Who is this for */}
      <section className="ks-container pt-10 md:pt-14">
        <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">01</span> Who it serves</p>
        <div className="ks-card bg-[#F6F9FC] p-6 sm:p-8" data-reveal>
          <h2 className="ks-section-title mb-6">Who KeyStarter B2B is for</h2>
<Cards cols={3} items={[
            ["users", "IT teams & MSPs", "Client fleets by email + CSV for install tools."],
            ["brief", "Small & mid-size offices", "5–50 desktops, one invoice, one delivery record."],
            ["cpu", "Embedded & IoT builders", "Kiosks and panels on LTSC tiers matched to hardware."],
          ]} />
        </div>
      </section>

      {/* License-type comparison (question H2) */}
      <section className="ks-container pt-10 md:pt-14">
        <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">02</span> Licence types</p>
        <h2 className="ks-section-title mb-3">Which License Types Fit Business Deployment?</h2>
        <Verdict sub="Retail and Volume shown for honesty — if your fleet needs those rights, the quote says so.">Of the three licence types below, we only sell OEM</Verdict>
        <div className="ks-table-wrap ks-compare-wrap" data-reveal>
          <table className="ks-table ks-compare min-w-[640px]">
            <thead>
              <tr className="border-b border-[#e8e8ed] text-left text-[#1d1d1f]">
                <th className="p-4 font-bold w-[18%]"> </th>
                <th className="p-4 font-bold ks-rec">OEM<span className="ks-rec-badge">Sold here</span></th>
                <th className="p-4 font-bold">Retail<span className="ks-rec-badge ks-rec-badge-mute">Not listed</span></th>
                <th className="p-4 font-bold">Volume<span className="ks-rec-badge ks-rec-badge-mute">Not listed</span></th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e8e8ed]">
                <td className="p-4 font-bold text-[#1d1d1f]">Best for</td>
                <td className="p-4 ks-rec">New builds, refurbs, fixed devices</td>
                <td className="p-4">Machines that may move</td>
                <td className="p-4">Central purchasing, 5+ seats</td>
              </tr>
              <tr className="border-b border-[#e8e8ed]">
                <td className="p-4 font-bold text-[#1d1d1f]">Machine binding</td>
                <td className="p-4 ks-rec">First PC it activates on</td>
                <td className="p-4">Transferable to another machine</td>
                <td className="p-4">Per your agreement</td>
              </tr>
              <tr className="border-b border-[#e8e8ed]">
                <td className="p-4 font-bold text-[#1d1d1f]">You need it if…</td>
                <td className="p-4 ks-rec">machines stay as built</td>
                <td className="p-4">licences must move</td>
                <td className="p-4">you need agreement rights</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#1d1d1f]">Typical buyer</td>
                <td className="p-4 ks-rec">Builders, refurbishers, IoT</td>
                <td className="p-4">Small offices, professionals</td>
                <td className="p-4">IT departments, MSPs</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#515154] mt-3">
          Dig deeper: <a href="/blog/windows-iot-licensing-models-oem-vs-volume" className="text-[#1E3A5F] hover:underline">IoT licensing models (OEM vs volume)</a> · <a href="/compare/oem-vs-retail" className="text-[#1E3A5F] hover:underline">OEM vs retail comparison</a> · <a href="/blog/bulk-windows-licenses-business" className="text-[#1E3A5F] hover:underline">bulk Windows licenses for business</a>
        </p>
      </section>

      {/* Volume pricing (question H2) */}
      <section className="ks-band-surface mt-14 md:mt-16"><div className="ks-container py-10 md:py-14">
        <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">03</span> Volume pricing</p>
        <h2 className="ks-section-title mb-3">How Does Volume Pricing Work?</h2>
        <Verdict sub="SKU costs move; mix matters as much as quantity. Itemised quote within 24 hours.">Why there is no published price list for volume orders</Verdict>
<Plates items={[
          ["5–20", "Seats", "small office refresh"],
          ["21–50", "Seats", "department rollout"],
          ["51–200", "Seats", "fleet provisioning"],
          ["200+", "Seats", "programme pricing"],
        ]} />
        <SeatBand />
        <SeatScale /><SnapRail title="Quote material, sideways" items={[["Seats","From 5 to 5,000 and beyond."],["Mix","Products and editions per team."],["Reply","Itemised quote within 24 hours."],["Paperwork","One order, one invoice, delivery record."]]} /><RouteTrack title="QUOTE ROUTE" stations={[["You send","seat count and product mix"],["We reply","itemised quote within 24 hours"],["You approve","one order, one invoice"],["Keys arrive","by email, with delivery record"]]} />
        <p className="text-[15px]"><a href="#quote-form" className="font-semibold text-[#0B5AA3] underline underline-offset-4">Request pricing for your seat count <span className="ks-arrow" aria-hidden="true">→</span></a></p>
        <p className="ks-statusline mt-4"><span className="ks-dot" aria-hidden="true" />Written quote within 24 hours · Itemised by licence type · Validity stated</p>
      </div></section>

      {/* Invoicing / PO / delivery (question H2) */}
      <section className="ks-container pt-10 md:pt-14">
        <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">04</span> Paperwork &amp; delivery</p>
        <h2 className="ks-section-title mb-6">How Do Invoicing, Purchase Orders &amp; Delivery Work?</h2>
<Verdict sub="Quote, invoice and delivery record — the three papers procurement asks for.">The documents your procurement team will ask for</Verdict>
        <Docs items={[
          ["Written quote", ["Itemised by licence type", "Validity stated", "“Do not buy here” when true"], "Back within 24 hours, no obligation."],
          ["Invoice", ["Buyer + licence types", "Seat count + order reference", "PO number when you give one"], "Card, wire (20+) or purchase order."],
          ["Delivery record", ["Keys supplied, listed", "CSV export on request", "Masked here: XXXXX-XXXXX-…"], "File it; activation help stays on the thread."],
        ]} />
      </section>
      <div className="ks-container py-10">
        <h2 className="ks-section-title mb-8">{t("b2b.solutions")}</h2>
<Cards cols={4} items={[
          ["doc", "Quoted per order", "From 5 keys, by mix and quantity."],
          ["chat", "One thread per order", "Quote, invoice, record, help — same thread."],
          ["layers", "Invoice and records", "Keys supplied, listed on every order."],
          ["eye", "Licence-type check", "Mapped before pricing; Retail/Volume named when better."],
        ]} />
        <div className="mb-12 ks-card bg-[#F6F9FC] p-6 sm:p-8">
          <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">05</span> Evidence</p>
          <h2 className="ks-section-title mb-3">Windows, Office, Server &amp; IoT Licensing — and the Ecosystems We Support</h2>
          <p className="ks-lede mb-6">Brands our integration work touches — listing them does not make us their reseller.</p>
          <SoftwarePortfolio iconOnly />
        </div>
        <div className="mb-12">
          <h2 className="ks-section-title mb-3">Industries We Serve</h2>
          <p className="ks-lede mb-6">Where the devices we licence actually run.</p>
          <div className="ks-plate grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((s) => (
              <div key={s.img} className="group" data-reveal>
                <div className="h-14 overflow-hidden rounded-xl bg-[#EEF5FC] mb-3">
                  <img src={s.img} alt="" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" loading="lazy" />
                </div>
                <p className="text-[15.5px] font-bold text-[#0A1628]">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-12">
          <p className="ks-eyebrow mb-2">Before the form</p>
          <h2 className="ks-section-title mb-4">What the paperwork proves</h2>
          <div className="ks-index">
            {[["Invoice + delivery record","Keys supplied, listed for procurement.","/b2b/how-it-works","Included"],
              ["PO and wire","PO supported; wire above 20 keys.","/b2b/how-it-works","Payment"],
              ["14-day cover","A key that fails through no fault of yours is replaced or refunded.","/refund","Cover"],
              ["Retail / Volume honesty","OEM, perpetual, IoT — not a Volume agreement.","/faq","Limits"]].map(([h,d,to,tag]) => (
              <a key={h} href={to} className="ks-index-row">
                <span className="ks-index-t">{h}</span>
                <span className="ks-index-s">{tag}</span>
                <span className="ks-index-d">{d}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="ks-container"><CropPlate glyph="5" label="Where volume starts" rows={[["Floor","Written quotes from five seats."],["Ceiling","Same paperwork at five thousand."],["Clock","Quote reply within 24 hours."]]} /><TimeScale /><IndexRows rows={[["How it works","Inquiry, quote, PO, delivery, paperwork","/b2b/how-it-works"],["Reselling instead","Trade pricing after approval","/resellers"],["One PC only","Retail cards, live price, key by email","/products"]]} /></div>
        <div id="quote-form" className="py-14 pb-32 md:pb-14 border-t border-[#D5E0EC]">
          <h2 className="ks-section-title mb-4">{t("b2b.ready")}</h2>
          <p className="ks-lede mb-8">An inquiry places no order. <a href="/b2b/how-it-works" className="text-[#1E3A5F] underline">How it works</a>.</p>
  {formStatus === "sent" ? (
    <div className="ks-status-ok max-w-xl mx-auto text-center" role="status">
    <p className="font-bold">Quote request sent.</p><p className="text-[15px] text-[#33475E] mt-2">Thank you! Our team will contact you within 24 hours.</p>
    <button onClick={()=>{setForm({company:"",units:"5-20 Units",product:"Windows 11 Series",contact:"",phone:"",honeypot_website:""});setFormStatus("");setErrors({});}}
      className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">{t("b2b.send_another_quote")}</button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="ks-form-panel max-w-xl mx-auto text-left space-y-5" data-reveal>
      <div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
        <input tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={e=>setForm({...form,honeypot_website:e.target.value})} />
      </div>
                  <div><label className="ks-label" htmlFor="b2b-company">Company / organization</label>
                  <input id="b2b-company" type="text" name="company" autoComplete="organization" placeholder="e.g. TechCorp Solutions Ltd." value={form.company} onChange={e=>setForm({...form,company:e.target.value})} required aria-invalid={!!errors.company} className="ks-field" />
      {errors.company && <p className="ks-error">{errors.company}.</p>}</div>
      
      <div><label className="ks-label" htmlFor="b2b-units">{t("b2b.estimated_licenses")}</label>
      <select id="b2b-units" name="units" value={form.units} onChange={e=>setForm({...form,units:e.target.value})}
        className="ks-field">
        <option>5-20 Units</option><option>21-50 Units</option><option>51-200 Units</option><option>200+ Units</option><option>Not sure yet</option>
      </select></div>
      
      <div><label className="ks-label" htmlFor="b2b-product">{t("b2b.primary_needs")}</label>
      <select id="b2b-product" name="product" value={form.product} onChange={e=>setForm({...form,product:e.target.value})}
        className="ks-field">
        <option>{t("b2b.product_windows11")}</option><option>{t("b2b.product_windows10")}</option><option>{t("b2b.product_office")}</option><option>{t("b2b.product_server")}</option><option>{t("b2b.product_other")}</option><option>Not sure yet — advise me</option>
      </select></div>
      
      <div><label className="ks-label" htmlFor="b2b-contact">Contact name</label>
      <input id="b2b-contact" type="text" name="contact" autoComplete="name" placeholder="Your name" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} required aria-invalid={!!errors.contact} className="ks-field" />
      {errors.contact && <p className="ks-error">{errors.contact}.</p>}</div>
      
      <div><label className="ks-label" htmlFor="b2b-phone">Phone / email</label>
      <input id="b2b-phone" type="text" name="phone" autoComplete="email" placeholder="name@company.com" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required aria-invalid={!!errors.phone} className="ks-field" />
      <p className="ks-helper">The written quote comes back here within 24 hours.</p>
      {errors.phone && <p className="ks-error">{errors.phone}.</p>}</div>
                  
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
      <section className="ks-container pb-14">
        <p className="ks-eyebrow mb-2">Before you ask</p><h2 className="ks-section-title mb-6">B2B &amp; Volume Pricing FAQ</h2>
        <div className="faq-accordion max-w-3xl">
          {B2B_FAQS.map((f, i) => (
            <details key={i} className="faq-item" open={i === 0}>
              <summary className="faq-question"><h3 className="m-0">{f.q}</h3></summary>
              <div className="faq-answer">{f.a}</div>
              {i === 2 && (
                <p className="text-sm px-5 pb-5 -mt-2 leading-relaxed">
                  <a href="/blog/windows-iot-licensing-models-oem-vs-volume" className="text-[#1E3A5F] hover:underline">IoT licensing models (OEM vs volume)</a> · <a href="/blog/bulk-windows-licenses-business" className="text-[#1E3A5F] hover:underline">bulk Windows licenses for business</a> · <a href="/compare/oem-vs-retail" className="text-[#1E3A5F] hover:underline">OEM vs retail comparison</a>
                </p>
              )}
            </details>
          ))}
        </div>
        <div className="ks-band-dark ks-spotlight mt-14 px-6 py-10 sm:px-10" data-reveal>
          <div className="ks-cta-grid">
            <div>
              <p className="ks-eyebrow mb-3" style={{color:"#9CC3E5"}}>Ready when you are</p>
              <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.15] mb-3 max-w-2xl">Send the seat count and we will price it in writing.</h2>
              <p className="text-[15.5px] leading-relaxed text-[#D7E3F0] mb-7 max-w-[62ch]">Itemised quote in 24 hours. Invoice + delivery record included.</p>
              <div className="flex flex-wrap gap-3">
                <a href="#quote-form" className="inline-flex min-h-[52px] items-center gap-2 bg-white text-[#0A1628] px-7 rounded-full font-semibold text-[15.5px] no-underline hover:bg-[#EAF2FA] transition">Request a volume quote <span className="ks-arrow" aria-hidden="true">→</span></a>
                <a href="/products" className="inline-flex min-h-[52px] items-center px-7 rounded-full font-semibold text-[15.5px] text-white border border-white/40 no-underline hover:bg-white/10 transition">Browse products</a>
              </div>
            </div>
            <div className="ks-cta-aside" aria-label="At a glance">
              <div className="ks-cta-row"><span className="k">From</span><span className="v">5 keys, written quote</span></div>
              <div className="ks-cta-row"><span className="k">Paperwork</span><span className="v">Invoice + delivery record</span></div>
              <div className="ks-cta-row"><span className="k">Payment</span><span className="v">Card · wire · PO</span></div>
              <div className="ks-cta-row"><span className="k">Cover</span><span className="v">14-day replacement or refund</span></div>
            </div>
          </div>
        </div>
        <p className="text-sm text-[#515154] mt-8">
          {/* 2026-10-26 (E20): /compare/<slug> variants of these two pages never
              existed (worker COMPARE_PAGES has no such entries, edge 404s); the
              live pages are the /blog/ counterparts. Links fixed to /blog/. */}
          Buying to resell rather than deploy? <a href="/resellers" className="text-[#1E3A5F] hover:underline">Reseller Programme &amp; trade pricing</a> · More licensing guides: <a href="/blog/windows-server-2025-vs-2022" className="text-[#1E3A5F] hover:underline">Windows Server 2025 vs 2022</a> · <a href="/blog/office-2021-vs-microsoft-365" className="text-[#1E3A5F] hover:underline">Office 2021 vs Microsoft 365</a> · <a href="/support" className="text-[#1E3A5F] hover:underline">activation &amp; support center</a>
        </p>
      </section>
    </div>
  );
}
