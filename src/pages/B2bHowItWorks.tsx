import { Link } from "react-router-dom";

/* B2B process page (UHC-assets batch, 2026-12-30). Five steps, low-pressure
   wording. Reply-time wording matches the existing /b2b page ("written
   quote comes back within 24 hours") — softened to one business day here
   so the promise survives weekends. No price figures (site rule). */

const STEPS = [
  { n: "1", t: "You send an inquiry", d: "Company, seat count, product mix — the form on the B2B page, or WhatsApp if that is easier. Not sure which licence type fits? Choose \"Not sure yet\" in the form; that is a normal answer, not a wrong one. An inquiry starts a conversation. It does not place an order, reserve stock, or commit you to anything." },
  { n: "2", t: "You get a written quote", d: "Itemised by product and licence type, with validity stated, usually within one business day. Quotes start at 5 keys and are priced per order, because SKU costs move and product mix matters as much as quantity — which is why there is no published price table to mislead you. One limit stated up front: a bulk order here is individual OEM, perpetual or IoT licences, not a Microsoft Volume agreement. If your estate needs agreement rights, the quote says so." },
  { n: "3", t: "You confirm — or you don't", d: "Reply to accept, ask for changes, or do nothing. A quote you ignore simply expires at the end of its validity; nobody chases you with a countdown. Purchase orders are supported, card checkout works for smaller orders, and larger orders can pay by wire." },
  { n: "4", t: "Keys are delivered by email", d: "A formatted key list after payment, CSV export on request, with an invoice and a delivery record for your licensing files. Bulk orders are fulfilled against the quote, not from a published delivery timer. If a pool is empty when you order, we email you rather than leave you waiting in silence — that has happened, and the fix is telling you, not hiding it." },
  { n: "5", t: "After delivery", d: "Any key in a business order that fails activation, through no fault of yours: tell us within 14 days of purchase and replacement comes first; if we cannot replace it with a working key, you are refunded under the refund policy. Activation errors have specific meanings — the error-code lookup tells you which problem you actually have before anyone sells you a second key." },
];

export default function B2bHowItWorksPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-14">
      <p className="text-xs text-[#6e6e73] mb-2"><Link className="underline" to="/b2b">For business</Link> / How it works</p>
      <h1 className="text-3xl md:text-4xl font-bold mb-4">How B2B ordering works</h1>
      <p className="text-sm text-[#6e6e73] leading-relaxed mb-8 max-w-2xl">
        Five steps, written down so you know what happens after you press send. The short version: an inquiry is not an order, the quote is written and itemised, and nothing is charged until you confirm.
      </p>
      <div className="grid gap-4">
        {STEPS.map((s) => (
          <section key={s.n} className="bg-white rounded-2xl border border-[#e8e8ed] p-6 flex gap-4">
            <span className="inline-flex w-8 h-8 shrink-0 rounded-full bg-[#1E3A5F] text-white text-sm font-bold items-center justify-center">{s.n}</span>
            <div>
              <h2 className="font-bold mb-1">{s.t}</h2>
              <p className="text-sm text-[#6e6e73] leading-relaxed">{s.d}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="mt-10 bg-[#f5f5f7] rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-2">What this process does not do</h2>
        <ul className="text-sm leading-relaxed list-disc pl-5 space-y-1">
          <li>It does not turn individual keys into a Microsoft Volume agreement, however many you buy.</li>
          <li>It does not lock a quote beyond its stated validity — SKU costs move, and pretending otherwise would just move the surprise.</li>
          <li>It does not require a call. Everything above works by email if that is how your procurement runs.</li>
        </ul>
      </section>
      <p className="text-sm mt-8 flex flex-wrap gap-4">
        <Link className="text-[#1E3A5F] underline" to="/b2b#quote-form">Send an inquiry</Link>
        <Link className="text-[#1E3A5F] underline" to="/tools/license-chooser">Not sure which licence type?</Link>
        <Link className="text-[#1E3A5F] underline" to="/resellers">Reselling instead?</Link>
      </p>
      <p className="text-xs text-[#6e6e73] mt-4">An inquiry starts a conversation. It doesn't place an order.</p>
    </main>
  );
}
