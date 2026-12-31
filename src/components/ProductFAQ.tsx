import React from "react";
import type { FAQItem } from "../data/faq";
export function ProductFAQ({ faqs, heading = "FAQ" }: { faqs: FAQItem[]; heading?: string }) {
  if (!faqs || faqs.length === 0) return null;
  return (
    <div id="product-faq" className="ks-container">
      <div className="mt-12 pt-8 border-t border-[#D5E0EC]">
        <p className="ks-eyebrow mb-2">Before ordering</p><h2 className="text-[22px] font-bold text-[#0A1628] mb-5">{heading}</h2>
        <div className="faq-accordion">
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary className="faq-question">{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
