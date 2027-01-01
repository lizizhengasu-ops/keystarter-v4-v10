import { useState } from "react";
import { Link } from "react-router-dom";

/* R9 craft components: each is built from a real object on this site
   (masked key, delivery record, error code, seat count, catalogue
   count) rather than a reusable landing-page mould. Forms differ by
   page on purpose; no pills, no gradients, no icon seats. */

export function FieldRows({ rows, dark = false }: { rows: [string, string][]; dark?: boolean }) {
  return (
    <dl className={"r9-fields" + (dark ? " r9-fields-dark" : "")}>
      {rows.map(([k, v]) => (
        <div key={k} className="r9-field">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CommandBar({ cmd, note }: { cmd: string; note?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(cmd); } catch { /* clipboard may be blocked; text stays selectable */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="r9-cmd">
      <code>{cmd}</code>
      <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
      {note ? <span className="r9-cmd-note">{note}</span> : null}
    </div>
  );
}

export function PathBar({ steps }: { steps: string[] }) {
  return (
    <p className="r9-path" aria-label={"Path: " + steps.join(", then ")}>
      {steps.map((s, i) => (
        <span key={s}>{i > 0 ? <span className="r9-path-sep" aria-hidden="true">›</span> : null}<span className={i === steps.length - 1 ? "r9-path-end" : undefined}>{s}</span></span>
      ))}
    </p>
  );
}

/* Delivery as a state line: tick marks on a hairline, each node a
   different kind of fact (a time, an object, a place, a document). */
export function DeliveryLine({ compact = false }: { compact?: boolean }) {
  const nodes: [string, string][] = compact
    ? [["Payment clears", "order confirmed"], ["Key by email", "usually 10 min"], ["Activate on the PC", "Settings › System › Activation"]]
    : [["Payment clears", "order confirmed"], ["Key by email", "usually 10 min"], ["Activate on the PC", "Settings › System › Activation"], ["Invoice + delivery record", "on request, for your files"]];
  return (
    <ol className="r9-stateline" aria-label="How an order runs">
      {nodes.map(([t, d]) => (
        <li key={t}><span className="r9-state-t">{t}</span><span className="r9-state-d">{d}</span></li>
      ))}
    </ol>
  );
}

/* Catalogue filter counts as ledger rows with per-row proportion
   bars (tabs overlap by slug, so no fake stacked total). */
export function CatalogLedger() {
  const parts: [string, number][] = [["All listings", 30], ["Windows", 24], ["Office", 4], ["Server / SQL", 5]];
  return (
    <div className="r9-catalog" aria-label="Catalogue counts: 30 listings in all, Windows filter 24, Office 4, Server and SQL 5">
      {parts.map(([k, n]) => (
        <p key={k} className="r9-catalog-row">
          <span className="r9-catalog-k">{k}</span>
          <span className="r9-catalog-track" aria-hidden="true"><span style={{ width: (n / 30) * 100 + "%" }} /></span>
          <strong>{n}</strong>
        </p>
      ))}
    </div>
  );
}

/* Seat count -> the quote band it falls in. No prices (site rule);
   the output is which written-quote band applies, in place. */
export function SeatBand() {
  const [n, setN] = useState("");
  const v = parseInt(n, 10);
  const band = !v || v < 1 ? "" : v < 5 ? "Under five: retail listings, one key per PC." : v <= 20 ? "5–20 seats: small-office band, quoted in writing." : v <= 50 ? "21–50 seats: department band, quoted in writing." : v <= 200 ? "51–200 seats: fleet band, quoted in writing." : "200+ seats: quoted per order, mix included.";
  return (
    <div className="r9-seatband">
      <label htmlFor="r9-seats">How many PCs?</label>
      <input id="r9-seats" inputMode="numeric" pattern="[0-9]*" value={n}
        onChange={(e) => setN(e.target.value.replace(/[^0-9]/g, "").slice(0, 5))} placeholder="e.g. 35" />
      <p className="r9-seatband-out" aria-live="polite">{band || "Type a seat count and the quote band appears here. Asking places no order."}</p>
    </div>
  );
}

/* Windows 10 support lifecycle as a dated line; today marker is
   computed, dates are the ones already stated on the site. */
export function SupportLine() {
  const start = Date.UTC(2025, 9, 14), end = Date.UTC(2027, 9, 12), now = Date.now();
  const pct = Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
  return (
    <div className="r9-supportline" aria-label="Windows 10 support ended 14 October 2025; consumer ESU runs to 12 October 2027">
      <div className="r9-supportline-track" aria-hidden="true">
        <span className="r9-supportline-fill" style={{ width: pct + "%" }} />
        <span className="r9-supportline-today" style={{ left: pct + "%" }} />
      </div>
      <p className="r9-supportline-keys">
        <span><strong>14 Oct 2025</strong> Windows 10 support ended</span>
        <span className="r9-supportline-mid">today</span>
        <span><strong>12 Oct 2027</strong> consumer ESU ends</span>
      </p>
    </div>
  );
}

/* Error-code anatomy as a stage strip: prefix = stage, tail = cause. */
export function CodeAnatomy({ code = "0xC004F074" }: { code?: string }) {
  const head = code.slice(0, 6), tail = code.slice(6);
  return (
    <div className="r9-anatomy" aria-label={`Reading ${code}: ${head} names the licence or activation channel, ${tail} names the specific cause`}>
      <span className="r9-anatomy-head"><b>{head}</b><small>licence / activation channel</small></span>
      <span className="r9-anatomy-tail"><b>{tail}</b><small>the specific cause</small></span>
    </div>
  );
}

/* Tail closure: the real next step as document rows, per page. */
export function NextRows({ rows }: { rows: { k: string; v: string; to: string }[] }) {
  return (
    <nav className="r9-next" aria-label="Next steps">
      {rows.map((r) => (
        <Link key={r.to + r.k} to={r.to} className="r9-next-row">
          <span className="r9-next-k">{r.k}</span>
          <span className="r9-next-v">{r.v}</span>
          <span className="r9-next-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}

/* Binding line for product cards, derived from the licence type the
   card already states. Keeps every card answerable at a glance. */
export function bindingLine(type: string, name = ""): string {
  const s = (type + " " + name).toLowerCase();
  if (s.includes("iot")) return "Fixed-purpose device, exact CPU tier";
  if (s.includes("server") || s.includes("sql") || s.includes("cal")) return "Counted by cores or users, CALs separate";
  if (s.includes("office") || s.includes("perpetual")) return "One PC, perpetual, no subscription";
  if (s.includes("bundle") || s.includes("pack")) return "Each key binds to its own motherboard";
  return "OEM: stays with this motherboard";
}
