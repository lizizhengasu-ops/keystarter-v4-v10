import { useEffect, useState } from "react";

const WEEKLY_DEADLINE = (() => {
  const now = new Date();
  const target = new Date(now);
  target.setHours(0, 0, 0, 0);
  const add = (8 - now.getDay()) % 7 || 7;
  target.setDate(now.getDate() + add);
  return target.getTime();
})();

let sharedNow = Date.now();
const listeners = new Set<() => void>();
setInterval(() => {
  sharedNow = Date.now();
  listeners.forEach((fn) => fn());
}, 1000);

export default function CountdownTimer({ className = "", large = false }: { className?: string; large?: boolean }) {
  const [now, setNow] = useState<number>(sharedNow);

  useEffect(() => {
    const fn = () => setNow(sharedNow);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);

  const diff = Math.max(0, WEEKLY_DEADLINE - now);
  const total = Math.floor(diff / 1000);
  const cells = [
    { label: "Days", value: String(Math.floor(total / 86400)).padStart(2, "0") },
    { label: "Hours", value: String(Math.floor((total % 86400) / 3600)).padStart(2, "0") },
    { label: "Mins", value: String(Math.floor((total % 3600) / 60)).padStart(2, "0") },
    { label: "Secs", value: String(total % 60).padStart(2, "0") },
  ];

  return (
    <div className={"flex items-center " + (large ? "gap-2 " : "gap-1 ") + className}>
      {cells.map((c) => (
        <div key={c.label} className={(large ? "min-w-[52px] " : "min-w-[40px] ") + "text-center"}>
          <div className={(large ? "text-[28px] " : "text-xl ") + "font-bold leading-none text-[#0A1628] tabular-nums"}>{c.value}</div>
          <div className="text-xs text-[#46586E] mt-1">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
