import { useState } from "react";
import { SITE } from "../site-config";

export default function TermsPage() {
  const [active, setActive] = useState(0);
  const sections = [
    { id: "s1", title: "Acceptance of Terms" },
    { id: "s2", title: "About KeyStarter" },
    { id: "s3", title: "Products and Licenses" },
    { id: "s4", title: "Orders and Payment" },
    { id: "s5", title: "Delivery of Digital Products" },
    { id: "s6", title: "Physical (Sticker) Products" },
    { id: "s7", title: "Usage Restrictions" },
    { id: "s8", title: "Account Registration" },
    { id: "s9", title: "Intellectual Property" },
    { id: "s10", title: "Disclaimers" },
    { id: "s11", title: "Limitation of Liability" },
    { id: "s12", title: "Indemnification" },
    { id: "s13", title: "Termination" },
    { id: "s14", title: "Governing Law" },
    { id: "s15", title: "Severability" },
    { id: "s16", title: "Changes to These Terms" },
    { id: "s17", title: "Contact" },
  ];
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-screen">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-14 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Last updated: December 30, 2026
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Terms of Service</h1>
          <p className="text-lg font-light max-w-2xl mx-auto text-white/85">Terms for using KeyStarter and purchasing software licenses.</p>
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
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Acceptance of Terms</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">These terms cover buying from KeyStarter (keys-starter.com) and using the site. Placing an order means you accept them for that order; browsing alone creates no purchase obligation.</p>
            </section>
            <section id="s2" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">2</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">About KeyStarter</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">KeyStarter is operated by Shenzhen LogiCtech Technology Co., Ltd., based in Shenzhen, China (GMT+8), selling Microsoft licence keys as an independent reseller. Microsoft product names are trademarks of Microsoft Corporation, used to identify the products; Microsoft does not endorse this store or its prices.</p>
            </section>
            <section id="s3" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">3</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Products and Licenses</h2>
              </div>
              <p className="mb-3 pl-10">What is offered here is board-bound OEM Windows, pay-once Office 2019/2021, device-bound IoT and server licences, and the explicit packs and bundles named as such. Retail Windows, Microsoft 365 subscriptions and Volume Licensing agreements are not part of the offer. The licence type and binding rule stated on a product page form part of that listing's terms.</p>
              <p className="mb-3 last:mb-0 pl-10">Each key activates one device within its edition and tier, unless the listing is an explicit multi-PC pack or bundle. Use is governed by Microsoft's licence terms for that product. If a key we supplied is invalid, duplicate or already used and cannot be replaced, the Refund Policy gives a 14-day window from purchase.</p>
            </section>
            <section id="s4" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">4</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Orders and Payment</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">The price at checkout is the price of the order, including any taxes shown there. Payment is by Stripe or PayPal at checkout, or by wire transfer against a written quote for larger business orders. Business orders receive an invoice and a delivery record. Use only payment methods you are authorised to use.</p>
            </section>
            <section id="s5" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">5</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Delivery of Digital Products</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Delivery goes to the order email address, usually inside ten minutes of cleared payment, with the key also shown in your account where one exists. Verification checks can slow that down. Nothing in the inbox? Spam folder first, then support with the order number.</p>
            </section>
            <section id="s6" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">6</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Physical (Sticker) Products</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">IoT Enterprise and some Server/SQL products are supplied as physical licence stickers and ship separately by tracked courier. Timing depends on destination and is confirmed by email; the sticker is the licence record for that device, so keep it with the hardware.</p>
            </section>
            <section id="s7" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">7</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Usage Restrictions</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Do not resell, redistribute or transfer keys except as Microsoft's terms for that licence type permit, and do not use keys for counterfeit manufacturing or other unlawful purposes. Approved resellers must present themselves as independent resellers, not as Microsoft or its authorised distributor.</p>
            </section>
            <section id="s8" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">8</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Account Registration</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Some features require you to create an account. You agree to provide accurate, current, and complete information and to keep your login credentials secure. You are responsible for all activity that occurs under your account.</p>
            </section>
            <section id="s9" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">9</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Intellectual Property</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">The Website, its content, design, logos, and software are the property of KeyStarter or its licensors. Microsoft, Windows, Office, and other product names are trademarks of Microsoft Corporation and are used for identification purposes only.</p>
            </section>
            <section id="s10" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">10</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Disclaimers</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Guides and comparisons on this site are general information; Microsoft can change activation screens and support dates, and its pages are the final word. This does not remove the replacement and refund terms in the Refund Policy, or rights you hold under applicable consumer law.</p>
            </section>
            <section id="s11" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">11</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Limitation of Liability</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">To the extent permitted by law, KeyStarter is not liable for indirect or consequential loss arising from use of the site or from a licence used outside its terms. Liability that cannot be limited by law is not limited.</p>
            </section>
            <section id="s12" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">12</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Indemnification</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">You agree to indemnify and hold harmless KeyStarter and its officers, employees, and agents from any claims, damages, liabilities, and expenses arising out of your use of the Website, your violation of these Terms, or your violation of any rights of a third party.</p>
            </section>
            <section id="s13" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">13</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Termination</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">We reserve the right to suspend or terminate your access to the Website and your account, without notice, if you violate these Terms or any applicable law.</p>
            </section>
            <section id="s14" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">14</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Governing Law</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">These terms are governed by the laws of the People's Republic of China, where the operator is based, without removing mandatory consumer protections that apply in your country of residence. Disputes go first to support by email — most are order problems with a fix — and otherwise to the competent courts of the operator's jurisdiction.</p>
            </section>
            <section id="s15" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">15</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Severability</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">If any provision of these Terms is held to be invalid or unenforceable, that provision shall be struck and the remaining provisions shall remain in full force and effect.</p>
            </section>
            <section id="s16" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">16</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Changes to These Terms</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Revised terms are posted here with a new date and apply to orders placed after that date. The December 30, 2026 revision named the operator, corrected the licence types the catalog sells, and aligned the refund window at 14 days.</p>
            </section>
            <section id="s17" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">17</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Contact</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Questions about these terms: {SITE.supportEmail}. Include your order number for order questions.</p>
            </section>
          </div>
          <div className="mt-8 rounded-2xl bg-[#E8EEF5] border border-[#e8e8ed] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-[#1d1d1f]">Questions? Contact us</div>
              <div className="text-xs text-[#6e6e73] mt-0.5">Replies within one working day, Shenzhen time.</div>
            </div>
            <a href={"mailto:" + SITE.supportEmail} className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap">{SITE.supportEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
