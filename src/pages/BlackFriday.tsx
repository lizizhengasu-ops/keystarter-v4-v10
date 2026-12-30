import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TrustBar from "../components/bf/TrustBar";
import FunnelForm from "../components/bf/FunnelForm";

/** Black Friday 2026: Nov 27. Countdown renders client-side only (no SSR mismatch). */
const BF_DATE = new Date("2026-11-27T00:00:00Z").getTime();

function useCountdown(): { days: number; hours: number; mins: number } {
  const [left, setLeft] = useState<{ days: number; hours: number; mins: number } | null>(null);
  useEffect(() => {
    const tick = (): void => {
      const diff = Math.max(0, BF_DATE - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
      });
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  return left ?? { days: 0, hours: 0, mins: 0 };
}

const DEALS: Array<{ to: string; name: string; blurb: string }> = [
  { to: "/product/windows-11-pro", name: "Windows 11 Pro", blurb: "OEM key for one PC, bound to its motherboard" },
  { to: "/product/windows-11-home", name: "Windows 11 Home", blurb: "OEM key for one device" },
  { to: "/product/office-2021-pro-plus", name: "Office 2021 Pro Plus", blurb: "One-time purchase, no subscription" },
  { to: "/product/win-svr-iot-2022", name: "Windows Server IoT 2022", blurb: "Fixed-purpose systems" },
];

export default function BlackFriday(): React.ReactElement {
  const c = useCountdown();
  return (
    <div className="min-h-screen bg-[#0b1020] text-white" data-testid="bf-page">
      <TrustBar />
      <header className="max-w-5xl mx-auto px-4 pt-12 pb-6 text-center">
        <p className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#1E3A5F] mb-5">
          Black Friday 2026 — Early Access
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Microsoft licence keys,
          <br />
          <span className="text-[#B9C9E2]">Black Friday prices.</span>
        </h1>
        <p className="text-[#9ca3af] max-w-2xl mx-auto mb-6">
          Join the early-access list and the deal links arrive by email when they go live. One email, no follow-up campaign.</p>
        <FunnelForm source="bf_vip" />
      </header>

      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center mb-10" data-testid="bf-countdown">
          {[
            { v: c.days, l: "days" },
            { v: c.hours, l: "hours" },
            { v: c.mins, l: "mins" },
          ].map((x) => (
            <div key={x.l} className="bg-[#111827] rounded-xl py-4 border border-[#1f2937]">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#B9C9E2]">{x.v}</div>
              <div className="text-xs text-[#9ca3af] uppercase">{x.l}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-2 text-center">What to expect on Black Friday</h2>
        <p className="text-[#9ca3af] mb-6 text-center">
          Early-access members get the links first. Prices are set in the catalog when the sale opens and shown at checkout; licence types do not change for the season. The sale covers products like these:</p>
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto" data-testid="bf-deals">
          {DEALS.map((d) => (
            <Link
              key={d.to}
              to={d.to}
              className="block bg-[#111827] border border-[#1f2937] rounded-xl p-5 hover:border-[#1E3A5F] transition"
            >
              <div className="font-bold mb-1">{d.name}</div>
              <div className="text-sm text-[#9ca3af]">{d.blurb}</div>
              <div className="text-[#B9C9E2] text-sm font-semibold mt-3">View details →</div>
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-center">Black Friday FAQ</h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-[#111827] rounded-xl p-4 border border-[#1f2937]">
            <h3 className="font-semibold mb-1">When do the deals go live?</h3>
            <p className="text-sm text-[#9ca3af]">Black Friday, November 27, 2026. Early-access list members receive the links first, by email.</p>
          </div>
          <div className="bg-[#111827] rounded-xl p-4 border border-[#1f2937]">
            <h3 className="font-semibold mb-1">Does the sale change the licence type?</h3>
            <p className="text-sm text-[#9ca3af]">No. A Windows key sold here is OEM in November exactly as in June — one PC, bound to its motherboard. If a key fails to activate through no fault of yours, it is replaced or refunded within 14 days.</p>
          </div>
          <div className="bg-[#111827] rounded-xl p-4 border border-[#1f2937]">
            <h3 className="font-semibold mb-1">How fast is delivery?</h3>
            <p className="text-sm text-[#9ca3af]">By email after payment, usually within 10 minutes. Sticker products ship physically and are confirmed separately.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
