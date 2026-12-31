import { useTranslation } from "react-i18next";
import { SITE_FAQS as faqs } from "../data/faq";
import { QuickAnswer } from "../components/QuickAnswer";

export default function FaqPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">{t("faq.title")}</h1>
        <p className="text-[#5B6B7F] mb-10">{t("faq.desc")}</p>
        <QuickAnswer title="The short version">
          <p>
            <strong>Keys are emailed after payment, usually within 10 minutes, and each activates one device.</strong> Windows keys here are OEM, so they bind to the first motherboard; Office keys are perpetual for one PC; IoT and Server licences ship as stickers for fixed-purpose devices. Volume quotes start at 5 keys. The detailed answers — including what happens when a key will not activate — are below.
          </p>
        </QuickAnswer>
        <div className="mt-8 space-y-3">
          {faqs.map((item,i) => (
            <details key={i} className="bg-white rounded-2xl border border-[#e8e8ed] overflow-hidden" open={i === 0}>
              <summary className="px-6 py-4 font-semibold text-sm cursor-pointer flex justify-between items-center">
                <h3 className="text-sm font-semibold m-0">{item.q}</h3><span className="text-[#5B6B7F]">+</span>
              </summary>
              <div className="px-6 pb-4 text-sm text-[#5B6B7F]">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
