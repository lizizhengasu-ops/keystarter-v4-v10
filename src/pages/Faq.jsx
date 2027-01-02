import { useTranslation } from "react-i18next";
import { SITE_FAQS as faqs } from "../data/faq";
import { Verdict, Plates, Fold } from "../components/R7";
import { KeySpecimen, IndexRows, BindingMap } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import { NextRows } from "../components/R9";

export default function FaqPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="ks-glow border-b border-[#D5E0EC]"><div className="ks-container py-10 md:py-14"><div className="max-w-3xl">
        <p className="ks-eyebrow mb-3">Support</p>
        <h1 className="ks-h1 font-bold mb-3">{t("faq.title")}</h1>
        <p className="text-lg leading-relaxed text-[#41546B]">{t("faq.desc")}</p>
      </div></div></div>
      <div className="ks-container py-10 md:py-14 grid lg:grid-cols-[1fr_340px] gap-10 items-start"><div className="min-w-0 max-w-3xl">
<section aria-labelledby="quick-answer-heading">
          <p className="ks-eyebrow mb-2">In short</p>
          <h2 id="quick-answer-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">The short version</h2>
          <Verdict>Each key activates one device, unless the listing is a multi-PC pack</Verdict>
          <Plates items={[
            ["10 min", "Key by email", "usually, after payment"],
            ["OEM", "Windows binds", "to the first motherboard"],
            ["1 PC", "Office perpetual", "paid once, no subscription"],
            ["5+", "Volume quotes", "written, within 24 hours"],
          ]} />
          <Fold title="The short version, in full">
            <p><strong>Keys are emailed after payment, usually within 10 minutes, and each activates one device.</strong> Windows keys here are OEM, so they bind to the first motherboard; Office keys are perpetual for one PC; IoT and Server licences ship as stickers for fixed-purpose devices. Volume quotes start at 5 keys. The detailed answers — including what happens when a key will not activate — are below.</p>
          </Fold>
        </section>
        <nav className="ks-anchor-strip mt-10" aria-label="Answer groups"><a href="#faq-buying">Buying &amp; delivery</a><a href="#faq-volume">Volume, support &amp; payment</a></nav>
        <div id="faq-buying" className="flex items-baseline justify-between gap-4 mt-8 mb-3"><h2 className="text-[22px] font-bold text-[#0A1628]">Buying &amp; delivery</h2><span className="ks-num text-[13.5px] font-semibold text-[#46586E]">{Math.min(4, faqs.length)} answers</span></div>
        <div className="faq-accordion">
          {faqs.slice(0, 4).map((item,i) => (
            <details key={item.q} className="faq-item" open={i === 0}>
              <summary className="faq-question"><h3 className="m-0">{item.q}</h3></summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
        <div id="faq-volume" className="flex items-baseline justify-between gap-4 mt-10 mb-3"><h2 className="text-[22px] font-bold text-[#0A1628]">Volume, support &amp; payment</h2><span className="ks-num text-[13.5px] font-semibold text-[#46586E]">{Math.max(0, faqs.length - 4)} answers</span></div>
        <div className="faq-accordion">
          {faqs.slice(4).map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-question"><h3 className="m-0">{item.q}</h3></summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
      <aside className="ks-card bg-[#F6F9FC] p-6 lg:sticky lg:top-24" aria-label="Still stuck">
        <p className="ks-eyebrow mb-3">Still stuck?</p>
        <p className="font-bold text-[17px] text-[#0A1628] mb-2">Send the error code, not just the symptom</p>
        <p className="text-[15px] leading-relaxed text-[#41546B] mb-5">The trio below → 24h reply (GMT+8).</p>
        <div className="ks-index mb-5">
          <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Order number</span><span className="ks-index-s">Send</span></div>
          <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Error code, as shown</span><span className="ks-index-s">Send</span></div>
          <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Screenshot</span><span className="ks-index-s">24h reply</span></div>
        </div>
        <Link to="/support" className="ks-btn-primary no-underline w-full">Contact support</Link>
        <Link to="/tools/error-code-lookup" className="ks-action-link inline-block mt-4 text-sm">Look up an error code first <span className="ks-arrow" aria-hidden="true">→</span></Link>
      </aside>
      </div>
      <div className="ks-container pb-4"><CropPlate glyph="14d" label="Answers with a window" rows={[["Replace","Or refund, within 14 days."],["Reply","Within 24 hours, GMT+8."],["Binding","Stated before you pay."]]} /><SnapRail title="Most-asked, sideways" items={[["Where it binds","Motherboard, or one PC."],["How fast","Usually 10 minutes by email."],["If it fails","Code, order number, screenshot."],["Not sold","Retail and Volume licences."]]} /><BindingMap /><KeySpecimen note="Most answers below are about this object: where it binds, how fast it arrives, what happens if it will not activate." /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /><NextRows rows={[{k:"Which type fits?",v:"Four questions, including “buy nothing” where that is the answer",to:"/tools/license-chooser"},{k:"Error code on screen",v:"Look it up before buying a second key",to:"/tools/error-code-lookup"},{k:"Still stuck",v:"Send order number, code and screenshot; reply within 24 hours",to:"/support"}]} /></div>
      <CtaBand dark={false} eyebrow="Answered?" title="Choose by machine, not by edition name"
        lede="Binding rule before price. Teams from five keys."
        primary={{ label: "Browse products", to: "/products" }}
        secondary={{ label: "Volume quotes", to: "/b2b" }}
        aside={[
          { k: "Delivery", v: "Key by email after payment" },
          { k: "Binding", v: "Stated before the price" },
          { k: "Volume", v: "From 5 keys, written quote", to: "/b2b" },
          { k: "Cover", v: "14-day replacement or refund", to: "/refund" },
        ]} />
    </div>
  );
}
