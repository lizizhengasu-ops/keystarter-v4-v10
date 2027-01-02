import { useState } from "react";
import CtaBand from "../components/CtaBand";
import { useTranslation } from "react-i18next";
import { SITE, api } from "../site-config";
import { Verdict, Rail, Cards, Matrix, Fold } from "../components/R7";
import { RouteTrack, IndexRows, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { CodeAnatomy, FieldRows, CommandBar } from "../components/R9";


const topics = [
  {n:"Activation", d:"Windows, Office, Server — step by step.", href:"/guide/activate-windows-error-codes", icon:(<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />)},
  {n:"Installation", d:"Install media and setup, in order.", href:"/blog/how-to-install-windows-11-pro", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 9.4L7.55 4.24" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>)},
  {n:"Licensing", d:"Which types this catalog sells.", href:"/licensing", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>)},
  {n:"Account", d:"Orders and keys, in one place.", href:"/account", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>)},
  {n:"Payments", d:"Methods, invoices, billing.", href:"/faq", icon:(<><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>)},
  {n:"Refunds", d:"14 days, replacement first.", href:"/refund", icon:(<><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></>)},
];

export default function SupportPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState({name:"", email:"", phone:"", subject:"", message:"", honeypot_website:""});
  const [formStatus, setFormStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState("");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!emailRe.test(form.email)) e.email = "Invalid email format";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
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
          from_email: form.email,
          from_name: form.name,
          reply_to: form.email,
          subject: "Support: " + form.subject,
          message: "<p><b>Name:</b> " + form.name + "</p><p><b>Email:</b> " + form.email + "</p><p><b>Phone:</b> " + form.phone + "</p><p><b>Subject:</b> " + form.subject + "</p><p><b>Message:</b> " + form.message + "</p>"
        })
      });
      // Auto-reply to customer
      fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          to: form.email,
          from_email: form.email,
          from_name: form.name,
          reply_to: form.email,
          subject: "Thank you for contacting " + SITE.siteName + " Support",
          message: "<p>Hi " + form.name + ",</p><p>Thank you for reaching out. Our support team will review your request and respond within 24 hours.</p><p>For urgent issues, email " + SITE.supportEmail + ".</p><p>Best regards,<br>" + SITE.siteName + " Support Team</p>"
        })
      }).catch(() => {});
      const data = await r.json();
      if (data.ok) {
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
  return (
    <div className="bg-white text-[#1d1d1f] antialiased"><div className="ks-container py-10 md:py-14"><div>
        <p className="ks-eyebrow mb-3">Support</p>
        <h1 className="ks-h1 font-bold mb-3">{t("support.title")}</h1>
        <p className="text-lg leading-relaxed text-[#515154] mb-8 max-w-2xl">{t("support.desc")}</p>

        <section aria-labelledby="quick-answer-heading" className="mb-12 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div>
        <p className="ks-eyebrow mb-2">In short</p>
        <h2 id="quick-answer-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">Before you write to us</h2>
<Verdict sub="The error code on your screen names the fix.">Most activation failures turn out to be the wrong edition</Verdict>
        <Rail label="Three checks before you write" steps={[
          ["Edition matches?", "Home vs Pro · Office 2019 vs 2021"],
          ["Type the key by hand", "Pasted text carries stray spaces"],
          ["Run the troubleshooter", "Note what it reports, word for word"],
        ]} />
        <Cards cols={3} items={[
          ["doc", "Order number", "From the delivery email."],
          ["code", "Exact error code", "As shown on screen."],
          ["eye", "Screenshot", "The message, not a summary."],
        ]} />
        <p className="text-[15px] text-[#41546B]">That trio → reply within <strong>24 hours</strong> (Shenzhen, GMT+8) · 14-day cover.</p>
        </div>
        <aside className="ks-card bg-[#F6F9FC] p-6">
          <p className="font-bold text-[#0A1628] mb-2">Key not arrived?</p>
          <p className="text-[15px] leading-relaxed text-[#33475E] mb-4">Check spam first — delivery goes to the order address.</p>
          <p className="font-bold text-[#0A1628] mb-2">Have an error code?</p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {["0xC004F074","0xC004C003","0xC004F050"].map((c) => (
              <a key={c} href="/tools/error-code-lookup" className="ks-chip font-mono hover:border-[#0F6CBD]">{c}</a>
            ))}
          </div>
          <a href="/tools/error-code-lookup" className="ks-action-link text-sm">Look up the code <span className="ks-arrow" aria-hidden="true">→</span></a>
        </aside>
        </section>
        <p className="ks-eyebrow mb-2">Start here</p><h2 className="ks-section-title mb-5">{t("support.topics")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {topics.map((tp,i) => (
            <a key={i} href={tp.href} className={"ks-card group p-5 flex items-start gap-4 " + (i === 0 ? "lg:col-span-2 bg-[#F6F9FC]" : "bg-white")}>
              <span className="min-w-0">
                <h3 className="font-bold text-[17px] text-[#0A1628] mb-1">{tp.n}</h3>
                <p className="text-[15px] leading-relaxed text-[#41546B]">{tp.d}</p>
              </span>
              <span aria-hidden="true" className="ks-arrow ml-auto text-[#0B5AA3] font-bold">→</span>
            </a>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="ks-card ks-support-copy bg-white p-6 sm:p-7 text-[15px] leading-7 text-[#2B3A4F]">
          <p className="ks-eyebrow mb-2">Self-help first</p>
          <h2 className="text-[24px] font-bold text-[#0A1628] mb-3">Reading the error code</h2>
<Verdict>Reading the first half of the error code</Verdict>
<CodeAnatomy />
          <CommandBar cmd="slmgr /dlv" note="Run this before writing: it shows the licence channel and activation state on the PC." />
          <Matrix head={["", "Windows 0xC004…", "Office redeem"]} caption="Windows versus Office failure families" rows={[
            ["Usual cause", "wrong edition / bound board", "region clash / trial still installed"],
            ["First move", "type key by hand, check edition", "remove trial, check account region"],
            ["Then", "Activation Troubleshooter", "confirm installed Office version"],
          ]} />
          <p className="text-[15px]"><a href="/tools/error-code-lookup" className="font-semibold text-[#0B5AA3] underline underline-offset-2">Look up your exact code</a> — meaning + next step, before you buy anything.</p>
          <Fold title="Reading the code, in full">
          <p className="ks-plate grid-cols-1 mb-5"><span className="ks-mono-num text-[22px] font-semibold text-[#0A1628]">0xC004…</span><span className="text-[14px] text-[#33475E]">Licence or activation channel — edition, binding, or reach. <a href="/tools/error-code-lookup" className="font-semibold text-[#0B5AA3] underline underline-offset-2">Look yours up</a></span></p>
          <h3>Windows codes: <code>0xC004…</code></h3>
          <p>Codes beginning <code>0xC004</code> usually point at the licence or the activation channel: wrong edition, a key already bound to another board, or a machine that cannot reach Microsoft's activation servers. Type the key again by hand first — pasted text carries stray spaces — then confirm the installed edition matches the key, then run the Activation Troubleshooter and note what it reports.</p>
          <h3>Office failures split differently</h3>
          <p>A perpetual key that will not redeem is often an account-region clash or a trial installation still claiming the file associations; a key that redeemed but will not activate usually means the wrong Office version is installed.</p>
          <h3>What to send us</h3>
          <p>Send the order number, the exact code and a screenshot of the error. That trio separates a five-minute fix from a replacement, and guessing without it wastes your afternoon and ours.</p>
          <p className="mt-4">Have the code in front of you? Look it up first: the <a href="/tools/error-code-lookup" className="text-[#0B5AA3] font-semibold underline underline-offset-2">activation error code lookup</a> explains what each common code means and the next step, before you buy anything.</p>
          </Fold>
        </div>
        <div className="ks-card bg-white p-6 sm:p-7 text-left">
          <h2 className="text-[22px] font-bold text-[#0A1628] mb-2">{t("support.more")}</h2>
  {formStatus === "sent" ? (
    <div className="text-left">
    <p className="flex items-center gap-3 font-bold text-[#0A1628]"><span aria-hidden="true" className="w-9 h-9 rounded-full bg-[#E6F3EC] text-[#107C41] flex items-center justify-center text-lg">✓</span>Message sent.</p>
    <p className="text-[15px] text-[#33475E] mt-3">Thank you! We will respond within 24 hours from Shenzhen (GMT+8).</p>
    <button onClick={()=>{setForm({name:"",email:"",phone:"",subject:"",message:"",honeypot_website:""});setFormStatus("");setErrors({});}}
      className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">{t("support.send_another")}</button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="text-left space-y-4" noValidate>
      <div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
        <input name="website" tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={e=>setForm({...form,honeypot_website:e.target.value})} />
      </div>
      <div>
        <label className="ks-label" htmlFor="sup-name">Name</label>
        <input id="sup-name" type="text" name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required aria-invalid={!!errors.name} className="ks-field" />
        {errors.name && <p className="ks-error">{errors.name} — so we know who to reply to.</p>}
      </div>
      <div>
        <label className="ks-label" htmlFor="sup-email">Email</label>
        <input id="sup-email" type="email" name="email" autoComplete="email" placeholder="name@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required aria-invalid={!!errors.email} className="ks-field" />
        <p className="ks-helper">Use the order email if you have one — it speeds up the lookup.</p>
        {errors.email && <p className="ks-error">{errors.email} — check for a typo, then send again.</p>}
      </div>
      <div>
        <label className="ks-label" htmlFor="sup-phone">Phone <span className="font-medium text-[#46586E]">(optional)</span></label>
        <input id="sup-phone" type="tel" name="phone" autoComplete="tel" placeholder="Country code + number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="ks-field" />
      </div>
      <div>
        <label className="ks-label" htmlFor="sup-subject">Subject</label>
        <input id="sup-subject" type="text" name="subject" placeholder="Order number + error code, if you have them" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} required aria-invalid={!!errors.subject} className="ks-field" />
        {errors.subject && <p className="ks-error">{errors.subject}.</p>}
      </div>
      <div>
        <label className="ks-label" htmlFor="sup-message">Message</label>
        <textarea id="sup-message" name="message" placeholder="What happened, and what the screen shows" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required rows={4} aria-invalid={!!errors.message} className="ks-field resize-none" />
        {errors.message && <p className="ks-error">{errors.message} — a screenshot description helps most.</p>}
      </div>
      <button type="submit" disabled={formStatus==="sending"}
        className="ks-btn-primary w-full disabled:opacity-50">
        {formStatus==="sending" ? "Sending..." : "Send Request"}
      </button>
      <p className="text-[13px] text-[#46586E]">Replies within 24 hours from Shenzhen (GMT+8).</p>
      {formStatus === "error" && <p className="ks-error">{errorMsg}<br/><span>{t("support.email_admin_direct")}</span></p>}
    </form>
          )}
        </div>
        </div>
        <section aria-labelledby="support-selfhelp-heading" className="mt-14">
          <p className="ks-eyebrow mb-2">While you wait</p>
          <SnapRail title="Write once, sideways" items={[["Code","Copy it exactly, e.g. 0xC004F074."],["Order","The order number from your email."],["Shot","A screenshot of the activation screen."],["Send","One message with all three."]]} /><RouteTrack title="SUPPORT ROUTE" stations={[["Copy the code","exactly as shown, e.g. 0xC004F074"],["Look it up","meaning before remedy"],["Write once","order number, code, screenshot"],["Reply","within 24 hours, GMT+8"]]} />
        <h2 id="support-selfhelp-heading" className="ks-section-title mb-6">Self-help that solves most cases</h2>
          <div className="ks-index">
            {[["Error code lookup","Code in → meaning + next step.","/tools/error-code-lookup","Tool"],
              ["Activation guides hub","Long versions, by code and problem.","/blog/windows-activation-guides","Hub"],
              ["FAQ","Delivery, binding, refunds, payment.","/faq","Answers"]].map(([h,d,to,tag]) => (
              <a key={to} href={to} className="ks-index-row">
                <span className="ks-index-t">{h}</span>
                <span className="ks-index-s">{tag}</span>
                <span className="ks-index-d">{d}</span>
              </a>
            ))}
          </div>
          <p className="ks-statusline mt-6"><span className="ks-dot" aria-hidden="true" />Replies within 24 hours · Shenzhen (GMT+8) · Order problems first</p>
        </section>
      </div></div>
      <div className="ks-container pb-4"><h2 className="text-xl font-bold text-[#0A1628] mb-2">Before you send, the three things that speed up the reply</h2>
        <FieldRows rows={[["Order number","From the delivery email"],["Error code","Exactly as shown on screen, for example 0xC004F074"],["Screenshot","The message itself, not a summary of it"],["Reply","Within 24 hours from Shenzhen (GMT+8); order problems first"]]} /></div>
      <section className="bg-white"><div className="ks-container py-4"><CropPlate glyph="24h" label="The reply clock" rows={[["Window","Within 24 hours, GMT+8."],["First","Order problems before general questions."],["Record","Your key stays on the order record."]]} /><TimeScale /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /></div></section>
      <CtaBand dark={false} eyebrow="Still unresolved?" title="A person reads every message"
        lede="Reply within 24 hours (GMT+8). 14-day cover. Order problems first."
        primary={{ label: "Back to the form", to: "/support" }}
        secondary={{ label: "Browse products", to: "/products" }}
        aside={[
          { k: "Send", v: "Order number" },
          { k: "Send", v: "Error code, as shown" },
          { k: "Send", v: "Screenshot of the message" },
          { k: "Reply", v: "Within 24 hours (GMT+8)" },
        ]} />
    </div>
  );
}
