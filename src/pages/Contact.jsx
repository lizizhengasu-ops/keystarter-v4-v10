import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE, api } from "../site-config";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState({name:"", email:"", subject:"general", message:"", honeypot_website:""});
  const [fs, setFs] = useState("");
  const [errs, setErrs] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!emailRe.test(form.email)) e.email = "Invalid email format";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrs(v);
    if (Object.keys(v).length > 0) return;
    if (form.honeypot_website) return;
    setFs("sending");
    try {
      const r = await fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          to: "admin@keys-starter.com",
          from_email: form.email,
          from_name: form.name,
          reply_to: form.email,
          subject: "Contact: " + form.subject + " from " + form.name,
          message: "<p><b>Name:</b> " + form.name + "</p><p><b>Email:</b> " + form.email + "</p><p><b>Subject:</b> " + form.subject + "</p><p><b>Message:</b> " + form.message + "</p>"
        })
      });
      fetch(api("/wp-json/keystarter/v1/send-email"), {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          to: form.email,
          from_email: form.email,
          from_name: form.name,
          reply_to: form.email,
          subject: "Thank you for contacting KeyStarter",
          message: "<p>Hi " + form.name + ",</p><p>Thank you for contacting KeyStarter. We will review your inquiry and respond within 24 hours.</p><p>Best regards,<br>KeyStarter Team</p>"
        })
      }).catch(() => {});
      const data = await r.json();
      if (data.ok) {
        setFs("sent");
      } else {
        setErrorMsg(data.message || "Failed to send");
        setFs("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection.");
      setFs("error");
    }
  };

  const resetForm = () => {
    setForm({name:"", email:"", subject:"general", message:"", honeypot_website:""});
    setFs("");
    setErrs({});
    setErrorMsg("");
  };

  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">{t("contact.title")}</h1>
        <p className="text-[#86868b] mb-10">{t("contact.desc")}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed]">
            {fs === "sent" ? (
              <div className="text-center py-8">
                <p className="text-green-600 font-semibold text-lg mb-2">✓ Thank you!</p>
                <p className="text-sm text-[#86868b] mb-4">We'll respond within 24 hours.</p>
                <button onClick={resetForm}
                  className="bg-[#1E3A5F] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#152A47] transition border-none cursor-pointer text-sm">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
                  <input name="website" tabIndex={-1} value={form.honeypot_website} onChange={e=>setForm({...form,honeypot_website:e.target.value})} />
                </div>
                <div className="mb-4">
                  <label className="text-sm font-semibold block mb-1">{t("contact.name")}</label>
                  <input name="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required autoFocus
                    className="w-full p-2.5 border border-[#e8e8ed] rounded-xl text-sm" />
                  {errs.name && <p className="text-red-500 text-xs mt-1">{errs.name}</p>}
                </div>
                <div className="mb-4">
                  <label className="text-sm font-semibold block mb-1">{t("contact.email")}</label>
                  <input name="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} type="email" required
                    className="w-full p-2.5 border border-[#e8e8ed] rounded-xl text-sm" />
                  {errs.email && <p className="text-red-500 text-xs mt-1">{errs.email}</p>}
                </div>
                <div className="mb-4">
                  <label className="text-sm font-semibold block mb-1">{t("contact.subject")}</label>
                  <select name="subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}
                    className="w-full p-2.5 border border-[#e8e8ed] rounded-xl text-sm bg-white">
                    <option value="general">{t("contact.general")}</option>
                    <option value="tech">{t("contact.tech")}</option>
                    <option value="b2b">{t("contact.b2b")}</option>
                    <option value="partnership">{t("contact.partnership")}</option>
                    <option value="other">{t("contact.other")}</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="text-sm font-semibold block mb-1">{t("contact.message")}</label>
                  <textarea name="message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required rows={4}
                    className="w-full p-2.5 border border-[#e8e8ed] rounded-xl text-sm" />
                  {errs.message && <p className="text-red-500 text-xs mt-1">{errs.message}</p>}
                </div>
                <button type="submit" disabled={fs==="sending"}
                  className="w-full bg-[#1E3A5F] text-white py-3 rounded-xl font-semibold border-none cursor-pointer hover:bg-[#152A47] transition disabled:opacity-50 text-sm">
                  {fs==="sending" ? "Sending..." : t("contact.send")}
                </button>
                {fs === "error" && <p className="text-red-500 text-sm text-center mt-3">{errorMsg}<br/><span className="text-xs">Or email admin@keys-starter.com directly</span></p>}
                <p className="text-xs text-[#86868b] text-center mt-3">{t("contact.response")}</p>
              </form>
            )}
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed]"><div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-3"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div><div className="font-semibold mb-1">{t("contact.email")}</div><div className="text-sm text-[#86868b]">admin@keys-starter.com</div></div>
            <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed]"><div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-3"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div><div className="font-semibold mb-1">{t("contact.chat")}</div><div className="text-sm text-[#86868b]">{t("contact.chat_avail")}: <a className="text-[#1E3A5F] hover:underline" href={"https://wa.me/" + SITE.whatsappNumber} target="_blank" rel="noopener noreferrer">+{SITE.whatsappNumber}</a></div></div>
            <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed]"><div className="w-8 h-8 rounded-lg bg-[#1E3A5F]/10 flex items-center justify-center mb-3"><svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div><div className="font-semibold mb-1">{t("contact.phone")}</div><div className="text-sm text-[#86868b]">{t("contact.hours")}</div><div className="text-sm text-[#86868b] mt-1">No phone line is published — email reaches the same team.</div></div>
            <div className="bg-white rounded-2xl p-6 border border-[#e8e8ed]">
              <h2 className="font-semibold mb-2 text-base">What to expect</h2>
              <ul className="text-sm text-[#86868b] space-y-1.5 list-disc pl-4">
                <li>Replies land within 24 hours from Shenzhen, GMT+8; order problems go first</li>
                <li>Key emails usually arrive inside ten minutes; check spam before writing</li>
                <li>Activation trouble: send the error code and a screenshot, not just the key</li>
                <li>Volume quotes need seat count, product mix and deadline — that is enough</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
