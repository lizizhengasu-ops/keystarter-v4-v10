import { useState } from "react";
import { SITE } from "../site-config";

export default function RefundPage() {
  const [active, setActive] = useState(0);
  const sections = [
    { id: "s1", title: "Digital Product Policy" },
    { id: "s2", title: "Refund Eligibility" },
    { id: "s3", title: "How to Request a Refund" },
    { id: "s4", title: "Refund Review" },
    { id: "s5", title: "Processing Time" },
    { id: "s6", title: "Physical (Sticker) Products" },
    { id: "s7", title: "Non-Refundable Cases" },
    { id: "s8", title: "Contact" },
  ];
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-screen">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-14 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Last updated: December 30, 2026
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Refund Policy</h1>
          <p className="text-lg font-light max-w-2xl mx-auto text-white/85">One window, site-wide: 14 days from purchase, replacement first where a key is at fault.</p>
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
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Digital Product Policy</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">KeyStarter is operated by Shenzhen LogiCtech Technology Co., Ltd. Most products are licence keys delivered by email, so delivery starts as soon as payment clears. A key that has activated successfully has been consumed and cannot be returned to stock — that is the line this policy is built around. Nothing here removes statutory rights that apply in your country.</p>
            </section>
            <section id="s2" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">2</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Refund Eligibility</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Within 14 days of purchase you may request a refund when (a) the key was not delivered to you, or (b) the key is invalid, duplicate or already used and we cannot replace it with a working key. Replacement comes first for faulty keys, because most buyers want the working licence rather than the money back.</p>
            </section>
            <section id="s3" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">3</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">How to Request a Refund</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Email {SITE.supportEmail} within 14 days of purchase with the order number, product name and the activation error code or a screenshot. The error code matters: an edition mismatch has a fix, and sending the code gets you to a working key or a refund faster than a general complaint.</p>
            </section>
            <section id="s4" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">4</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Refund Review</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">We check the order record and the key's status, and may ask one round of follow-up questions. Approved refunds go back to the original payment method.</p>
            </section>
            <section id="s5" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">5</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Processing Time</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Once approved, refunds are processed within 5 to 10 business days; when the money appears depends on your payment provider. Wire-transfer orders are refunded by wire to the paying account.</p>
            </section>
            <section id="s6" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">6</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Physical (Sticker) Products</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Sticker products (IoT/Server) can be refunded before shipment, or if the sticker arrives damaged or for the wrong product. After shipment, contact us before returning anything so the return is tracked against your order.</p>
            </section>
            <section id="s7" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">7</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Non-Refundable Cases</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Outside the policy: keys that activated successfully, change-of-mind after delivery, the wrong edition bought against the product page's stated requirements, and OEM keys whose motherboard was replaced after activation. If you are unsure before buying, ask — that question is free, the wrong key is not.</p>
            </section>
            <section id="s8" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">8</span>
                <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">Contact</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Refund requests and questions: {SITE.supportEmail}, with your order number. Replies within 24 hours, Shenzhen time (GMT+8).</p>
            </section>
          </div>
          <div className="mt-8 rounded-2xl bg-[#E8EEF5] border border-[#e8e8ed] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-[#1d1d1f]">Questions? Contact us</div>
              <div className="text-xs text-[#6e6e73] mt-0.5">Refund questions answered within 24 hours.</div>
            </div>
            <a href={"mailto:" + SITE.supportEmail} className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap">{SITE.supportEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
