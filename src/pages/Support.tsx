import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE, api } from "../site-config";


const topics = [
  {n:"Activation", d:"How to activate your Windows, Office, or Server license.", href:"/guide/activate-windows-error-codes", icon:(<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />)},
  {n:"Installation", d:"Step-by-step installation guides for all Microsoft products.", href:"/blog/how-to-install-windows-11-pro", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 9.4L7.55 4.24" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>)},
  {n:"Licensing", d:"OEM, Retail and Volume — and which types this catalog sells.", href:"/licensing", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>)},
  {n:"Account", d:"Managing your orders, keys, and account settings.", href:"/account", icon:(<><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>)},
  {n:"Payments", d:"Payment methods, invoices, and billing questions.", href:"/faq", icon:(<><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>)},
  {n:"Refunds", d:"The 14-day window, replacement first, and what to send us.", href:"/refund", icon:(<><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></>)},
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

        <section aria-labelledby="quick-answer-heading" className="max-w-3xl mb-10 border-b border-[#e8e8ed] pb-8">
        <h2 id="quick-answer-heading" className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F] mb-3">Before you write to us</h2>
        <p className="text-base leading-relaxed text-[#1d1d1f]">
          <strong>Most activation failures are an edition mismatch, and the error code on your screen names the fix.</strong> Check that the installed edition matches the key (Home vs Pro, Office 2019 vs 2021), re-enter the key by typing it, then run the Activation Troubleshooter. Key not arrived? Check spam for the order email before anything else. Still stuck, or the key itself looks invalid? Send the order number, error code and a screenshot below — replies land within 24 hours from Shenzhen (GMT+8), and a key that fails through no fault of yours is replaced or refunded within 14 days.
        </p>
        </section>
        <h2 className="text-xl font-bold mb-4">{t("support.topics")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {topics.map((tp,i) => (
            <a key={i} href={tp.href} className="bg-white rounded-2xl p-5 border border-[#e8e8ed] block hover:border-[#1E3A5F] transition-colors">
              <div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-3"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">{tp.icon}</svg></div>
              <h3 className="font-semibold text-base mb-1">{tp.n}</h3>
              <p className="text-sm leading-relaxed text-[#515154]">{tp.d}</p>
            </a>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed] text-sm leading-7 text-[#3a3a3c]">
          <h2 className="text-xl font-bold mb-3">Reading the error code</h2>
          <p className="mb-3">Codes beginning 0xC004 usually point at the licence or the activation channel: wrong edition, a key already bound to another board, or a machine that cannot reach Microsoft's activation servers. Type the key again by hand first — pasted text carries stray spaces — then confirm the installed edition matches the key, then run the Activation Troubleshooter and note what it reports.</p>
          <p>Office failures split differently. A perpetual key that will not redeem is often an account-region clash or a trial installation still claiming the file associations; a key that redeemed but will not activate usually means the wrong Office version is installed. Send the order number, the exact code and a screenshot of the error. That trio separates a five-minute fix from a replacement, and guessing without it wastes your afternoon and ours.</p>
          <p className="mt-3">Have the code in front of you? Look it up first: the <a href="/tools/error-code-lookup" className="text-[#1E3A5F] underline">activation error code lookup</a> explains what each common code means and the next step, before you buy anything.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed] text-center">
          <h2 className="text-xl font-bold mb-2">{t("support.more")}</h2>
  {formStatus === "sent" ? (
    <div className="text-center">
    <p className="text-green-600 font-semibold text-sm">Thank you! We will respond within 24 hours.</p>
    <button onClick={()=>{setForm({name:"",email:"",phone:"",subject:"",message:"",honeypot_website:""});setFormStatus("");setErrors({});}}
      className="mt-3 bg-[#1E3A5F] text-white px-5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer hover:bg-[#152A47] transition">{t("support.send_another")}</button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left space-y-4">
      <div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
        <input name="website" tabIndex={-1} aria-hidden="true" value={form.honeypot_website} onChange={e=>setForm({...form,honeypot_website:e.target.value})} />
      </div>
              <input type="text" name="name" aria-label="Name" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base" />
      {errors.name && <p className="text-red-500 text-xs -mt-2">{errors.name}</p>}
      <input type="email" name="email" aria-label="Email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required
        className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base" />
      {errors.email && <p className="text-red-500 text-xs -mt-2">{errors.email}</p>}
      <input type="tel" name="phone" aria-label="Phone" placeholder="Phone (optional)" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base" />
              <input type="text" name="subject" aria-label="Subject" placeholder="Subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} required
                className="w-full min-h-[48px] px-3.5 border border-[#e8e8ed] rounded-xl text-base" />
      <textarea name="message" aria-label="Message" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required rows={4}
        className="w-full px-3.5 py-3 border border-[#e8e8ed] rounded-xl text-base resize-none" />
      {errors.message && <p className="text-red-500 text-xs -mt-2">{errors.message}</p>}
              <button type="submit" disabled={formStatus==="sending"}
                className="w-full bg-[#1E3A5F] text-white py-3 rounded-xl font-semibold hover:bg-[#152A47] transition disabled:opacity-50">
                {formStatus==="sending" ? "Sending..." : "Send Request"}
              </button>
              {formStatus === "error" && <p className="text-red-500 text-sm text-center">{errorMsg}<br/><span className="text-xs">{t("support.email_admin_direct")}</span></p>}
            </form>
          )}
        </div>
        </div>
      </div></div></div>
  );
}
