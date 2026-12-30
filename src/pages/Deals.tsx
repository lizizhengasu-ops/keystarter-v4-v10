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
  { to: "/product/bundle-win11-office-2021", name: "Windows 11 Pro + Office 2021 Bundle", blurb: "Two genuine keys, one order - the complete setup for one PC" },
  { to: "/product/windows-11-pro-5pc", name: "Windows 11 Pro 5-PC Pack", blurb: "Five activation keys in one order for small teams" },
  { to: "/product/office-2021-3pc", name: "Office 2021 Pro Plus 3-PC Pack", blurb: "Three perpetual Office keys, no subscription" },
  { to: "/product/windows-11-pro", name: "Windows 11 Pro OEM Key", blurb: "Instant email delivery, lifetime activation" },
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
          <span className="text-[#c2410c]">verified coupons.</span>
        </h1>
        <p className="text-[#6e6e73] max-w-2xl mx-auto">
          Two live coupon codes, bundle packs and the best-value genuine Microsoft
          keys - all delivered by email within 10 minutes with a 14-day refund
          guarantee. Use code <strong>WELCOME10</strong> on your first
          order or <strong>KEYFIVE</strong> on larger orders - the discount
          is shown at checkout.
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
            <p className="text-xs text-[#6e6e73]">OEM vs retail vs volume, explained in plain language</p>
          </Link>
          <Link to="/products" className="bg-white rounded-xl border border-[#e8e8ed] px-5 py-4 hover:shadow-md transition-shadow">
            <p className="font-semibold">Browse the full catalog</p>
            <p className="text-xs text-[#6e6e73]">All genuine Windows, Office, IoT and Server keys</p>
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
            <summary className="font-semibold cursor-pointer">Are deal keys the same genuine licenses?</summary>
            <p className="text-sm text-[#6e6e73] mt-3">
              Yes. Every key on this page is the same genuine Microsoft license
              with instant email delivery (usually within 10 minutes), lifetime
              activation and the 14-day refund guarantee. Coupon codes simply
              lower the price - they never change the product.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
