// Home page FAQ (R2): single source for the visible accordion and the
// FAQPage JSON-LD so search engines extract exactly what users read.
import type { FAQItem } from "./faq";

export const HOME_FAQS: FAQItem[] = [
  {
    q: "Why do these keys cost less than the Microsoft Store?",
    a: "Licence type, mostly. The catalog sells OEM Windows keys and perpetual Office keys, not transferable Retail boxes or Microsoft 365 subscriptions. An OEM key is cheaper because it stays with one motherboard. If that limit fits your machine, you are not paying for transfer rights you will never use.",
  },
  {
    q: "Can I move the key to a new PC later?",
    a: "Not with the Windows keys listed here. OEM activates on one PC and binds to its motherboard; reinstalling on that same board is fine, a board swap is not. Office keys cover one Windows PC each. If moving machines is part of your plan, buy a Retail licence elsewhere — we would rather say that now than after checkout.",
  },
  {
    q: "What paperwork do business orders get?",
    a: "An invoice and a delivery record listing the keys supplied, with PO-based purchasing and wire transfer for larger orders. That covers the usual licence-file questions: what was bought, how many, and when. It does not turn an OEM key into a Volume agreement, and the quote will say which licence type each seat is getting.",
  },
];
