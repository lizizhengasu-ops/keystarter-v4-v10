import { Link } from "react-router-dom";

/* R5 tail closing band + R6: the right half carries this page's own
   index rows (nameplate k/v, optionally linked) instead of empty navy,
   so 11 page types no longer end on the same face. Dark bands get the
   spotlight border light (pointer vars from animations.tsx). */
export type CtaAsideRow = { k: string; v: string; to?: string };

export default function CtaBand(props: {
  eyebrow: string;
  title: string;
  lede: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
  dark?: boolean;
  bare?: boolean;
  aside?: CtaAsideRow[];
}) {
  const dark = props.dark !== false;
  return (
    <section aria-label={props.title} className={(props.bare ? "" : "ks-container ") + "pb-14 md:pb-16"}>
      <div className={(dark ? "ks-band-dark ks-spotlight" : "ks-cta-light") + " px-6 py-9 sm:px-10 sm:py-11"} data-reveal>
        <div className={props.aside ? "ks-cta-grid" : undefined}>
          <div>
            <p className="ks-eyebrow mb-3" style={dark ? { color: "#9CC3E5" } : undefined}>{props.eyebrow}</p>
            <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.15] mb-3 max-w-2xl">{props.title}</h2>
            <p className={"text-[15.5px] leading-relaxed mb-7 max-w-[62ch] " + (dark ? "text-[#D7E3F0]" : "text-[#33475E]")}>{props.lede}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={props.primary.to}
                className={dark
                  ? "inline-flex min-h-[52px] items-center gap-2 bg-white text-[#0A1628] px-7 rounded-full font-semibold text-[15.5px] no-underline hover:bg-[#EAF2FA] transition"
                  : "ks-btn-primary no-underline"}
              >
                {props.primary.label} <span className="ks-arrow" aria-hidden="true">→</span>
              </Link>
              {props.secondary && (
                <Link
                  to={props.secondary.to}
                  className={dark
                    ? "inline-flex min-h-[52px] items-center px-7 rounded-full font-semibold text-[15.5px] text-white border border-white/40 no-underline hover:bg-white/10 transition"
                    : "ks-btn-secondary no-underline"}
                >
                  {props.secondary.label}
                </Link>
              )}
            </div>
          </div>
          {props.aside && (
            <div className={"ks-cta-aside" + (dark ? "" : " ks-cta-aside-light")} aria-label="At a glance">
              {props.aside.map((r) => r.to ? (
                <Link key={r.k} to={r.to} className="ks-cta-row">
                  <span className="k">{r.k}</span><span className="v">{r.v}</span>
                </Link>
              ) : (
                <div key={r.k} className="ks-cta-row">
                  <span className="k">{r.k}</span><span className="v">{r.v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
