import { useState } from "react";
import { SITE } from "../site-config";

// Disclaimer rewritten 2026-12-30: real operator, real licence limits,
// no invented registered address (Chinese original not yet supplied).
const SECTIONS: Array<{ title: string; toc: string; body: string[] }> = [
  {
    title: "Who operates this store", toc: "Operator",
    body: [
      "KeyStarter (keys-starter.com) is operated by Shenzhen LogiCtech Technology Co., Ltd., based in Shenzhen, China (GMT+8). Support is by email. The address is below. No phone line is published for this store, and there is no live-chat desk either.",
      "No registered street address is printed here. The company has not supplied a verified English rendering for publication, so rather than invent one, this page leaves the line out. Invoices issued for business orders carry the company details needed for your records.",
    ],
  },
  {
    title: "Independent reseller", toc: "Reseller status",
    body: [
      "This store is an independent reseller, not Microsoft. Product names appear here to identify what a key activates. They belong to Microsoft Corporation. Their use implies no endorsement of this store, its prices or its advice.",
    ],
  },
  {
    title: "What the catalog does and does not sell", toc: "Catalog scope",
    body: [
      "What is sold here is narrow on purpose: board-bound OEM Windows, pay-once Office 2019/2021 for a single PC, and device-bound IoT or server licences. Transferable Retail Windows and Microsoft 365 subscriptions are absent from the catalog, and a planned motherboard swap makes an OEM key the wrong purchase, whatever the saving appears to be.",
      "The licence type and binding rule on each product page govern that purchase. If a guide or blog article describes a licence type we do not sell, it is there to explain the difference, not to offer it.",
    ],
  },
  {
    title: "Prices and product information", toc: "Prices",
    body: [
      "The checkout figure governs. Screenshots, articles and old emails freeze a price at the moment they were made, and the live catalog may have moved since. Each listing states four things: edition, language, platform, activation type. Compare all four against the machine in front of you before paying. Edition mismatches present exactly like invalid keys.",
    ],
  },
  {
    title: "Activation problems and refunds", toc: "Refunds",
    body: [
      "A key that arrives invalid, duplicated or already redeemed is replaced, or the payment returned, inside the 14-day window in the Refund Policy. Successful activations fall outside it. So do machines below the stated requirements. Statutory consumer rights, where they apply to you, are untouched by anything on this page.",
    ],
  },
  {
    title: "Guides and third-party links", toc: "Guides & links",
    body: [
      "Guides describe screens and dates as they stood when written. Microsoft revises both without asking us. So the Microsoft page a guide links to outranks the guide, every time. Outbound links are conveniences. What those sites publish, and what they collect, is governed by their own policies, not by anything written here.",
      "Licence comparisons here are general information, not legal advice for your organisation. For an audit or a fleet decision, work from your own licence records and, where needed, qualified advice.",
    ],
  },
  {
    title: "Liability", toc: "Liability limits",
    body: [
      "Indirect or consequential loss from using this site, or from running a licence outside its terms, is not ours to carry where the law allows that allocation. Liability the law refuses to limit stays unlimited, and the replacement and refund terms above stand as written.",
    ],
  },
  {
    title: "Contact", toc: "Reach us",
    body: ["Questions about this page: " + SITE.supportEmail + ". About a purchase? Include the order number."],
  },
];

export default function DisclaimerPage() {
  const [active, setActive] = useState(0);
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-screen">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-14 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            Last updated: December 30, 2026
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Disclaimer</h1>
          <p className="text-lg font-light max-w-2xl mx-auto text-white/85">Who runs this store, what it sells, and where its responsibility ends.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 bg-white rounded-2xl border border-[#e8e8ed] p-4 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6e6e73] mb-3 px-2">On this page</div>
            <nav className="space-y-0.5 max-h-[70vh] overflow-auto pr-1">
              {SECTIONS.map(function (sec, i) {
                return (
                  <a key={sec.title} href={"#s" + (i + 1)} onClick={function () { setActive(i); }}
                    className={"block text-xs px-3 py-2 rounded-lg transition-colors " + (i === active ? "bg-[#1E3A5F]/10 text-[#1E3A5F] font-semibold" : "text-[#6e6e73] hover:text-[#1d1d1f]")}>{sec.toc}</a>
                );
              })}
            </nav>
          </div>
        </aside>
        <div className="bg-white rounded-2xl border border-[#e8e8ed] p-8 sm:p-12 shadow-sm">
          <div className="text-sm text-[#1d1d1f]/80 leading-relaxed">
            {SECTIONS.map(function (sec, i) {
              return (
                <section key={sec.title} id={"s" + (i + 1)} className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <h2 className="text-lg font-bold text-[#1d1d1f] pt-0.5">{sec.title}</h2>
                  </div>
                  {sec.body.map(function (para, j) {
                    return <p key={j} className="mb-3 last:mb-0 pl-10">{para}</p>;
                  })}
                </section>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl bg-[#E8EEF5] border border-[#e8e8ed] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <div className="text-sm font-semibold text-[#1d1d1f]">Anything here unclear?</div>
              <div className="text-xs text-[#6e6e73] mt-0.5">Email us; answers land inside 24 hours (GMT+8).</div>
            </div>
            <a href={"mailto:" + SITE.supportEmail} className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap">{SITE.supportEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
