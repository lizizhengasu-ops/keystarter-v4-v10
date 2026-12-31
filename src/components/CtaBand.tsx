import { Link } from "react-router-dom";

/* R5 tail closing band: every page type ends with one page-relevant
   next step instead of falling straight into the guarantee strip and
   footer. Dark variant is the page's single deep-navy band; light
   variant is used where a dark band already exists higher up. */
export default function CtaBand(props: {
  eyebrow: string;
  title: string;
  lede: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
  dark?: boolean;
  bare?: boolean;
}) {
  const dark = props.dark !== false;
  return (
    <section aria-label={props.title} className={(props.bare ? "" : "ks-container ") + "pb-14 md:pb-16"}>
      <div className={(dark ? "ks-band-dark" : "ks-cta-light") + " px-6 py-9 sm:px-10 sm:py-11"} data-reveal>
        <p className="ks-eyebrow mb-3" style={dark ? { color: "#9CC3E5" } : undefined}>{props.eyebrow}</p>
        <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.15] mb-3 max-w-2xl">{props.title}</h2>
        <p className={"text-[15.5px] leading-relaxed mb-7 max-w-[62ch] " + (dark ? "text-[#D7E3F0]" : "text-[#41546B]")}>{props.lede}</p>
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
    </section>
  );
}
