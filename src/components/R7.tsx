import React from "react";
import { Link } from "react-router-dom";

/* R7 visual-narrative primitives (research-r7 V1-V14).
   Rule: conclusion first, visual evidence second, long copy folded.
   All inline SVG/CSS, zero images, zero libraries. Text inside visuals
   is real HTML text (SEO + screen readers), colour never carries
   meaning alone (check/cross/labels always paired). */

const PATHS: Record<string, React.ReactNode> = {
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></>,
  key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9"/><path d="m17 6 3 3"/></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></>,
  doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  cpu: <><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></>,
  users: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 5.6M18.5 15.4c1.6.7 2.6 2.2 3 4.6"/></>,
  cal: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
  gear: <><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></>,
  check: <path d="m4 12.5 5 5L20 6.5"/>,
  x: <path d="M5 5l14 14M19 5L5 19"/>,
  warn: <><path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17.5v.5"/></>,
  chat: <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/>,
  layers: <><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></>,
  swap: <><path d="M4 7h13l-3-3M20 17H7l3 3"/></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></>,
  brief: <><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>,
  eye: <><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
};

export function Icon({ n, cls = "ks7-ic" }: { n: string; cls?: string }) {
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[n] || PATHS.check}</svg>
  );
}

/* Conclusion sentence, big. The 3-second read. */
export function Verdict({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="ks7-verdict" data-reveal>
      <p className="ks7-verdict-t">{children}</p>
      {sub ? <p className="ks7-verdict-s">{sub}</p> : null}
    </div>
  );
}

/* V11 big-number / nameplate row: [big, label, note?] */
export function Plates({ items, dark }: { items: [string, string, string?][]; dark?: boolean }) {
  return (
    <div className={"ks7-plates" + (dark ? " ks7-plates-dark" : "")} data-reveal
      style={{ "--n": items.length } as React.CSSProperties}>
      {items.map(([v, k, n]) => (
        <div key={k} className="ks7-plate">
          <span className="ks7-plate-v">{v}</span>
          <span className="ks7-plate-k">{k}</span>
          {n ? <span className="ks7-plate-n">{n}</span> : null}
        </div>
      ))}
    </div>
  );
}

/* The promise, once per page, as plates instead of repeated prose. */
export function PromiseRow() {
  return <Plates items={[
    ["10 min", "Email delivery", "usually, after payment"],
    ["14 days", "Replace or refund", "if it will not activate"],
    ["24 h", "Human reply", "Shenzhen, GMT+8"],
    ["Invoice", "On request", "with a delivery record"],
  ]} />;
}

/* V2 step rail: [title, note][] — whole journey visible at a glance */
export function Rail({ steps, label }: { steps: [string, string][]; label?: string }) {
  return (
    <ol className="ks7-rail" aria-label={label} data-reveal
      style={{ "--n": steps.length } as React.CSSProperties}>
      {steps.map(([t, d], i) => (
        <li key={t} className="ks7-step">
          <span className="ks7-step-n" aria-hidden="true">{i + 1}</span>
          <span className="ks7-step-t">{t}</span>
          <span className="ks7-step-d">{d}</span>
        </li>
      ))}
    </ol>
  );
}

/* V1 icon + short-sentence cards: [icon, title, note][] */
export function Cards({ items, cols }: { items: [string, string, string][]; cols?: number }) {
  return (
    <div className="ks7-cards" data-reveal
      style={{ "--n": cols || Math.min(items.length, 4) } as React.CSSProperties}>
      {items.map(([ic, t, d]) => (
        <div key={t} className="ks7-card">
          <span className="ks7-card-ic"><Icon n={ic} /></span>
          <span className="ks7-card-t">{t}</span>
          <span className="ks7-card-d">{d}</span>
        </div>
      ))}
    </div>
  );
}

/* V5 include / exclude split */
export function Split({ yesT = "Included", noT = "Not included", yes, no }:
  { yesT?: string; noT?: string; yes: string[]; no: string[] }) {
  return (
    <div className="ks7-split" data-reveal>
      <div className="ks7-split-y">
        <p className="ks7-split-h"><Icon n="check" cls="ks7-ic-sm" />{yesT}</p>
        <ul>{yes.map(s => <li key={s}>{s}</li>)}</ul>
      </div>
      <div className="ks7-split-n">
        <p className="ks7-split-h"><Icon n="x" cls="ks7-ic-sm" />{noT}</p>
        <ul>{no.map(s => <li key={s}>{s}</li>)}</ul>
      </div>
    </div>
  );
}

/* V3 compare matrix. Cells: "✓" / "—" / short text. hi = highlighted column (1-based among data cols) */
export function Matrix({ head, rows, hi, caption }:
  { head: string[]; rows: string[][]; hi?: number; caption?: string }) {
  return (
    <div className="ks7-matrix-wrap" data-reveal>
      <table className="ks7-matrix">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead><tr>{head.map((h, i) => (
          <th key={h} scope="col" className={hi === i ? "ks7-hi" : undefined}>{h}</th>))}</tr></thead>
        <tbody>{rows.map(r => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((c, i) => (
              <td key={i} className={hi === i + 1 ? "ks7-hi" : undefined}>
                {c === "✓" ? <span className="ks7-yes" aria-label="Yes">✓</span>
                  : c === "—" ? <span className="ks7-no" aria-label="No">—</span> : c}
              </td>))}
          </tr>))}</tbody>
      </table>
    </div>
  );
}

/* V8 timeline: [when, title, note][] */
export function Timeline({ items }: { items: [string, string, string][] }) {
  return (
    <ol className="ks7-timeline" data-reveal>
      {items.map(([w, t, d]) => (
        <li key={w + t}>
          <span className="ks7-tl-w">{w}</span>
          <span className="ks7-tl-dot" aria-hidden="true" />
          <span className="ks7-tl-b"><strong>{t}</strong><span>{d}</span></span>
        </li>
      ))}
    </ol>
  );
}

/* V7 decision cards: [question, if-yes, if-no][] */
export function Decide({ items }: { items: [string, string, string][] }) {
  return (
    <div className="ks7-decide" data-reveal
      style={{ "--n": items.length } as React.CSSProperties}>
      {items.map(([q, y, n], i) => (
        <div key={q} className="ks7-dec">
          <span className="ks7-dec-n" aria-hidden="true">Q{i + 1}</span>
          <p className="ks7-dec-q">{q}</p>
          <p className="ks7-dec-y"><span>Yes</span>{y}</p>
          <p className="ks7-dec-n2"><span>No</span>{n}</p>
        </div>
      ))}
    </div>
  );
}

/* V10 document wall: wireframe paperwork cards, clearly examples.
   [title, lines[], note][] */
export function Docs({ items }: { items: [string, string[], string][] }) {
  return (
    <div className="ks7-docs" data-reveal
      style={{ "--n": items.length } as React.CSSProperties}>
      {items.map(([t, lines, note]) => (
        <figure key={t} className="ks7-doc">
          <span className="ks7-doc-ex" aria-hidden="true">Example</span>
          <span className="ks7-doc-t">{t}</span>
          {lines.map(l => <span key={l} className="ks7-doc-l">{l}</span>)}
          <figcaption>{note}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* V6 delivery exploded diagram: layers of what arrives, labelled.
   Pure CSS/SVG wireframe; the key string is masked, never realistic. */
export function DeliveryDiagram() {
  const layers: [string, string, string][] = [
    ["mail", "Delivery email", "to the order address"],
    ["key", "The key itself", "XXXXX-XXXXX-… (masked)"],
    ["gear", "Activation screen", "Settings → System → Activation"],
    ["shield", "Activated state", "bound to this motherboard"],
  ];
  return (
    <div className="ks7-explode" role="img" data-reveal
      aria-label="What arrives, in four layers: delivery email, the key, the Windows activation screen, and the activated state bound to the motherboard.">
      {layers.map(([ic, t, d], i) => (
        <div key={t} className="ks7-layer" style={{ "--i": i } as React.CSSProperties}>
          <span className="ks7-layer-ic"><Icon n={ic} /></span>
          <span className="ks7-layer-t">{t}</span>
          <span className="ks7-layer-d">{d}</span>
          <span className="ks7-layer-n" aria-hidden="true">{i + 1}</span>
        </div>
      ))}
    </div>
  );
}

/* Long copy sink: facts stay in the DOM, out of the reading path. */
export function Fold({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="ks7-fold">
      <summary>{title}<span className="ks7-fold-plus" aria-hidden="true" /></summary>
      <div className="ks7-fold-body">{children}</div>
    </details>
  );
}

/* Symptom / entry chips row with links: [icon,label,note,to][] */
export function EntryCards({ items }: { items: [string, string, string, string][] }) {
  return (
    <div className="ks7-cards" data-reveal
      style={{ "--n": Math.min(items.length, 4) } as React.CSSProperties}>
      {items.map(([ic, t, d, to]) => (
        <Link key={t} to={to} className="ks7-card ks7-card-link">
          <span className="ks7-card-ic"><Icon n={ic} /></span>
          <span className="ks7-card-t">{t}</span>
          <span className="ks7-card-d">{d}</span>
          <span className="ks7-card-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
