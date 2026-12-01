import React from "react";

/**
 * Factual trust strip (compliance-safe: no authorization/reseller claims).
 * Items are stable, verifiable facts only — do not add volatile numbers here
 * unless they are rendered from live backend data (G4 discipline).
 * Icons are 24x24 2px-stroke feather-style SVGs (de-AI round 2: emoji removed).
 */
const ICON_CLASS = "w-4 h-4 shrink-0";
const SVG_ATTRS = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

const ITEMS: Array<{ icon: React.ReactElement; text: string }> = [
  {
    icon: (
      <svg className={ICON_CLASS} {...SVG_ATTRS}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    text: "Instant email delivery",
  },
  {
    icon: (
      <svg className={ICON_CLASS} {...SVG_ATTRS}>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
    text: "14-day refund guarantee",
  },
  {
    icon: (
      <svg className={ICON_CLASS} {...SVG_ATTRS}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    text: "Genuine licenses, verified activation",
  },
  {
    icon: (
      <svg className={ICON_CLASS} {...SVG_ATTRS}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
    text: "Support included with every order",
  },
];

export default function TrustBar(): React.ReactElement {
  return (
    <div className="w-full bg-[#111827] border-y border-[#1f2937]">
      <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
        {ITEMS.map((it) => (
          <div key={it.text} className="text-[#e5e7eb] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5">
            {it.icon}
            {it.text}
          </div>
        ))}
      </div>
    </div>
  );
}
