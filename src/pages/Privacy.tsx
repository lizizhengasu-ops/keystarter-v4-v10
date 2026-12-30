import { useState } from "react";
import { SITE } from "../site-config";

export default function PrivacyPage() {
  const [active, setActive] = useState(0);
  const sections = [
    { id: "s1", title: "Introduction" },
    { id: "s2", title: "Information We Collect" },
    { id: "s3", title: "How We Use Your Information" },
    { id: "s4", title: "Payment Processing" },
    { id: "s5", title: "Email and Communications" },
    { id: "s6", title: "Cookies" },
    { id: "s7", title: "Data Storage and Security" },
    { id: "s8", title: "Processors We Use" },
    { id: "s9", title: "Data Retention" },
    { id: "s10", title: "Your Rights (GDPR/CCPA)" },
    { id: "s11", title: "Children Privacy" },
    { id: "s12", title: "Changes to This Policy" },
  ];
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-screen">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-14 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Last updated: December 30, 2026
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-lg font-light max-w-2xl mx-auto text-white/85">How we collect, use, and protect your personal information.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 bg-white rounded-2xl border border-[#e8e8ed] p-4 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6e6e73] mb-3 px-2">On this page</div>
            <nav className="space-y-0.5 max-h-[70vh] overflow-auto pr-1">
              {sections.map(function(s:any,i:number){return(
                <a key={s.id} href={"#"+s.id} onClick={function(){setActive(i)}}
                   className={"block text-xs px-3 py-2 rounded-lg transition-colors "+(i===active?"bg-[#1E3A5F]/10 text-[#1E3A5F] font-semibold":"text-[#6e6e73] hover:text-[#1d1d1f]")}>{s.title}</a>
              );})}
            </nav>
          </div>
        </aside>
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-8 sm:p-12 shadow-sm">
          <div className="text-sm text-[#1d1d1f]/80 leading-relaxed">
            <section id="s1" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">1</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Introduction</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">KeyStarter (keys-starter.com) is operated by Shenzhen LogiCtech Technology Co., Ltd., based in Shenzhen, China (GMT+8). That company is the controller of the personal data described here. Order details. Account details. Support messages. And the technical data a browser sends when it loads a page. This page says what is collected, who processes it for us, and how long each kind is kept before it is deleted.</p>
            </section>
            <section id="s2" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">2</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Information We Collect</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">From you: name, email address, billing details and order contents at checkout; company details on quote and reseller forms; whatever you write in a support message. From your browser: IP address, browser and device type, pages viewed, and cookie identifiers. We do not need your Microsoft account password. We do not ask for it. The same goes for product keys already installed on your machines.</p>
            </section>
            <section id="s3" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">3</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">How We Use Your Information</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Order data runs the order: payment, key delivery, invoice, refund handling. Support messages are used to answer the ticket they belong to. Technical data is used for security, fraud screening and aggregate traffic measurement. We do not sell personal data. Quote-form details are used to prepare that quote, and they are not added to a marketing list afterwards.</p>
            </section>
            <section id="s4" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">4</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Payment Processing</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Card and wallet payments are processed by Stripe and PayPal. Card numbers go to them. Not to our servers. We receive the payment result and the details needed to match it to your order, nothing more. Wire transfers for business orders are handled through our bank. Each provider processes payment data under its own privacy policy and legal duties.</p>
            </section>
            <section id="s5" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">5</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Email and Communications</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Order confirmations, key delivery and support replies are sent through a transactional email provider (Brevo) acting on our instructions. Newsletter mail is separate. It goes only to people who subscribed, every issue carries an unsubscribe link, and unsubscribing does not affect order email at all.</p>
            </section>
            <section id="s6" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">6</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Cookies</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Essential cookies keep the cart, checkout and language choice working, and without them the store would forget your basket between pages. Analytics cookies (Google Analytics) measure visits in aggregate. The Cookie Policy lists the categories and how to block or delete them in your browser.</p>
            </section>
            <section id="s7" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">7</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Data Storage and Security</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">The store runs on our own server behind Cloudflare's network, with encrypted connections for checkout and account pages and access limited to the people who run orders and support. No system is risk-free. If a breach affecting your data is confirmed, we will notify affected customers and regulators, as the applicable law requires us to do.</p>
            </section>
            <section id="s8" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">8</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Processors We Use</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Processors acting for us, by job: Stripe and PayPal (payments), Brevo (transactional email), Cloudflare (content delivery and security), Google Analytics (traffic measurement), and our hosting provider (store operation). Each receives only the data its job needs. Microsoft receives data only when you activate or redeem a key with Microsoft, under Microsoft's own terms.</p>
            </section>
            <section id="s9" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">9</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Data Retention</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Retention follows the record, not a single clock. Order, invoice and delivery records are kept for the period tax and accounting law requires, because they are also your proof of purchase. Account data is kept while the account is active and deleted on request where no order record must remain. Support messages are kept while the ticket and any related refund window are open, then archived or deleted in routine cleanup. Newsletter addresses are kept until you unsubscribe. Analytics data follows Google Analytics retention settings and is reviewed in aggregate.</p>
            </section>
            <section id="s10" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">10</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Your Rights (GDPR/CCPA)</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Depending on where you live, you may have rights to access, correct, delete or export your data, and to object to or restrict some processing. Write to {SITE.supportEmail} from the address on the order so we can match the record; we reply within 24 hours and complete verified requests within the period your law sets. Deleting an order record that tax law requires us to keep is the usual exception, and we will say so plainly if it applies.</p>
            </section>
            <section id="s11" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">11</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Children Privacy</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">This store sells to adults and businesses and is not directed at children under 16. If a child's data reaches us, contact {SITE.supportEmail} and it will be deleted.</p>
            </section>
            <section id="s12" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">12</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Changes to This Policy</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">When this policy changes, the revised text and its date appear here. Material changes affecting existing orders will also be emailed to affected customers where we hold their address. The December 30, 2026 revision named the operator, the processors and the retention framework above.</p>
            </section>
          </div>
          <div className="mt-8 rounded-2xl bg-[#E8EEF5] border border-[#e8e8ed] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-[#1d1d1f]">Questions? Contact us</div>
              <div className="text-xs text-[#6e6e73] mt-0.5">Privacy questions answered within 24 hours.</div>
            </div>
            <a href={"mailto:" + SITE.supportEmail} className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap">{SITE.supportEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
