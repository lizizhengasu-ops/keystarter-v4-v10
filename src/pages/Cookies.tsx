import { SITE } from "../site-config";

// Cookie policy rewritten 2026-12-30 alongside removal of the consent
// banner overlay: categories, processors, retention, browser controls.
const SECTIONS: Array<{ title: string; body: string[] }> = [
  {
    title: "Who sets cookies here",
    body: [
      "KeyStarter (keys-starter.com) is operated by Shenzhen LogiCtech Technology Co., Ltd. Cookies are small files your browser stores for this site. Some are ours; some are set by the services below when their code runs on a page. This page lists the categories in use — the exact names can change when a provider updates its scripts.",
    ],
  },
  {
    title: "Essential cookies",
    body: [
      "Cart contents, checkout session, account sign-in and language choice. Without these the store cannot remember what you put in the cart between pages. They are session cookies or short-lived, and blocking them breaks checkout rather than improving privacy.",
    ],
  },
  {
    title: "Security and delivery cookies",
    body: [
      "Cloudflare, which fronts the site, sets cookies that distinguish browsers for bot and abuse screening. These support security and page delivery; they are not used by us to build advertising profiles.",
    ],
  },
  {
    title: "Analytics cookies",
    body: [
      "Google Analytics measures visits in aggregate: which pages are read, where visitors arrive from, and whether the catalog is reachable. We read reports, not individual browsing histories. Analytics identifiers persist for the period set in Google Analytics and can be deleted in your browser at any time.",
    ],
  },
  {
    title: "Payment cookies",
    body: [
      "Stripe and PayPal set their own cookies during checkout, under their own policies, mainly for fraud prevention and to keep the payment session intact. Card details go to them directly and are not stored by KeyStarter.",
    ],
  },
  {
    title: "How long cookies stay",
    body: [
      "Session cookies disappear when the browser closes. Preference and analytics cookies stay until they expire or you delete them. Order and invoice records are kept separately under the Privacy Policy retention framework; deleting cookies does not delete an order record, and deleting an order record is a Privacy Policy request, not a browser setting.",
    ],
  },
  {
    title: "Controlling cookies",
    body: [
      "Every current browser can block or delete cookies per site — look under privacy or site settings. Blocking essential cookies will break the cart. To stop Google Analytics measurement across sites, Google offers an opt-out add-on at tools.google.com/dlpage/gaoptout. There is no consent banner on this site; browser controls are the switch, which is why this page describes the categories plainly.",
    ],
  },
  {
    title: "Contact",
    body: ["Cookie or privacy questions: " + SITE.supportEmail + ". The Privacy Policy covers the data behind the cookies."],
  },
];

export default function CookiesPage() {
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
          Last updated: December 30, 2026
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Cookie Policy</h1>
        <p className="text-lg font-light max-w-2xl mx-auto">What this site stores in your browser, who sets it, and how to switch it off.</p>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#e8e8ed]">
          <div className="text-[15.5px] text-[#33475E] leading-[1.75]">
            {SECTIONS.map(function (sec, i) {
              return (
                <div key={sec.title}>
                  <h2 className="text-lg font-bold text-[#1d1d1f] mt-8 mb-3 first:mt-0">{i + 1}. {sec.title}</h2>
                  {sec.body.map(function (para, j) {
                    return <p key={j} className="mb-4">{para}</p>;
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
