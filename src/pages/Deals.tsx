import React from "react";
import { Link } from "react-router-dom";

/** Deals & Coupons landing (audit P1-3, 2026-10-14).
 *  Static content page: coupon codes are maintained in WooCommerce (Marketing
 *  > Coupons) and mirrored here for humans + AI crawlers. No price math in
 *  this page (G4) - checkout applies real prices. */
const COUPONS: Array<{ code: string; value: string; terms: string }> = [
  { code: "WELCOME10", value: "Coupon offer for your first order", terms: "One use per customer. Applies to every product in the store. Discount shown at checkout." },
  { code: "KEYFIVE", value: "Coupon offer for larger orders", terms: "One use per order. Stacks with bundle pricing - great for team packs. Discount shown at checkout." },
];

const DEAL_ITEMS: Array<{ to: string; name: string; blurb: string }> = [
  { to: "/product/bundle-win11-office-2021", name: "Windows 11 Pro + Office 2021 Bundle", blurb: "Two keys, one order — OEM Windows plus perpetual Office for one PC" },
  { to: "/product/windows-11-pro-5pc", name: "Windows 11 Pro 5-PC Pack", blurb: "Five activation keys in one order for small teams" },
  { to: "/product/office-2021-3pc", name: "Office 2021 Pro Plus 3-PC Pack", blurb: "Three perpetual Office keys, no subscription" },
  { to: "/product/windows-11-pro", name: "Windows 11 Pro OEM Key", blurb: "OEM key for one PC, bound to its motherboard" },
  { to: "/product/office-2021-pro-plus", name: "Office 2021 Pro Plus", blurb: "Classic Office suite, one-time purchase" },
];

export default function Deals(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]" data-testid="deals-page">
      <header className="max-w-5xl mx-auto px-4 pt-12 pb-6 text-center">
        <p className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#c2410c] text-white mb-5">
          Deals &amp; Coupons
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Microsoft key deals,
          <br />
          <span className="text-[#c2410c]">codes that work at checkout.</span>
        </h1>
        <p className="text-[#6e6e73] max-w-2xl mx-auto">
          Two coupon codes and the multi-PC packs are the honest way to pay less here: the code applies at checkout, the pack price is in the catalog, and neither changes the licence type you receive. A coupon does not turn an OEM key into a Retail key.
        </p>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Current coupon codes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {COUPONS.map((c) => (
            <div key={c.code} className="bg-white rounded-2xl border border-[#e8e8ed] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-lg font-bold tracking-widest bg-[#f5f5f7] border border-dashed border-[#c2410c] text-[#c2410c] px-4 py-2 rounded-lg">{c.code}</span>
              </div>
              <p className="font-semibold mb-1">{c.value}</p>
              <p className="text-xs text-[#6e6e73]">{c.terms}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">Featured deals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {DEAL_ITEMS.map((d) => (
            <Link key={d.to} to={d.to} className="bg-white rounded-xl border border-[#e8e8ed] px-5 py-4 hover:shadow-md transition-shadow">
              <p className="font-semibold">{d.name}</p>
              <p className="text-xs text-[#6e6e73]">{d.blurb}</p>
            </Link>
          ))}
          <Link to="/licensing" className="bg-white rounded-xl border border-[#e8e8ed] px-5 py-4 hover:shadow-md transition-shadow">
            <p className="font-semibold">Licensing guide</p>
            <p className="text-xs text-[#6e6e73]">OEM vs Retail vs Volume — and which ones we sell</p>
          </Link>
          <Link to="/products" className="bg-white rounded-xl border border-[#e8e8ed] px-5 py-4 hover:shadow-md transition-shadow">
            <p className="font-semibold">Browse the full catalog</p>
            <p className="text-xs text-[#6e6e73]">Windows, Office, IoT and Server keys, licence type on each card</p>
          </Link>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-center">Deals FAQ</h2>
        <div className="max-w-3xl mx-auto mb-12">
          <details className="bg-white rounded-xl border border-[#e8e8ed] p-5 mb-4">
            <summary className="font-semibold cursor-pointer">How do I use a coupon code?</summary>
            <p className="text-sm text-[#6e6e73] mt-3">
              Add your key to the cart and continue to checkout. Enter the code in
              the coupon field above the payment step and click apply - the
              discount is deducted from your order total immediately. One coupon
              per order.
            </p>
          </details>
          <details className="bg-white rounded-xl border border-[#e8e8ed] p-5 mb-4">
            <summary className="font-semibold cursor-pointer">Does a coupon change the licence?</summary>
            <p className="text-sm text-[#6e6e73] mt-3">
              No. The key, its licence type and its binding rule are identical with or without a code; only the checkout total changes. If a key fails to activate through no fault of yours, it is replaced or refunded within 14 days, coupon or not.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
