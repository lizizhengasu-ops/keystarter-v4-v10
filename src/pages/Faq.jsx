import { useTranslation } from "react-i18next";
import { SITE_FAQS as faqs } from "../data/faq";
import { QuickAnswer } from "../components/QuickAnswer";

export default function FaqPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="ks-glow border-b border-[#D5E0EC]"><div className="ks-container py-10 md:py-14"><div className="max-w-3xl">
        <p className="ks-eyebrow mb-3">Support</p>
        <h1 className="ks-h1 font-bold mb-3">{t("faq.title")}</h1>
        <p className="text-lg leading-relaxed text-[#41546B]">{t("faq.desc")}</p>
      </div></div></div>
      <div className="ks-container py-10"><div className="max-w-3xl">
        <QuickAnswer title="The short version">
          <p>
            <strong>Keys are emailed after payment, usually within 10 minutes, and each activates one device.</strong> Windows keys here are OEM, so they bind to the first motherboard; Office keys are perpetual for one PC; IoT and Server licences ship as stickers for fixed-purpose devices. Volume quotes start at 5 keys. The detailed answers — including what happens when a key will not activate — are below.
          </p>
        </QuickAnswer>
        <div className="faq-accordion mt-10">
          {faqs.map((item,i) => (
            <details key={i} className="faq-item" open={i === 0}>
              <summary className="faq-question"><h3 className="text-base font-semibold m-0">{item.q}</h3></summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
      </div></div>
    </div>
  );
}
