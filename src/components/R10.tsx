import React from "react";
import { Link } from "react-router-dom";

/* R10 atlas components: the product itself as the visual — a masked
   25-character key specimen, an activation route track, a fact strip,
   an edition ladder, a dated index. No pills, no gradients, no icon
   seats; numerals and rules carry the layout (award-site editorial
   practice adapted to a licence shop, facts only from this site). */

const FACTS = [
  "OEM Windows binds to the motherboard",
  "Office perpetual, one PC",
  "Key by email, usually 10 minutes",
  "Support replies within 24 hours (GMT+8)",
  "14-day replacement or refund",
  "Volume quotes from 5 seats",
  "Retail and Volume licences are not sold here",
];

export function AtlasStrip() {
  const row = FACTS.map((f) => <span key={f} className="r10-strip-item">{f}</span>);
  return (
    <div className="r10-strip" aria-label={FACTS.join(". ")}>
      <div className="r10-strip-track" aria-hidden="true">{row}{row}</div>
    </div>
  );
}

/* The object being sold, drawn at specimen scale: five groups of five,
   annotated with what each part of the purchase actually means. */
export function KeySpecimen({ note }: { note?: string }) {
  const groups = ["XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX"];
  const notes = ["25 characters", "typed once", "sent by email", "bound on activation", "kept on your record"];
  return (
    <figure className="r10-specimen">
      <div className="r10-specimen-key" aria-label="A product key is five groups of five characters">
        {groups.map((g, i) => (
          <span key={i} className="r10-specimen-group">
            <span className="r10-specimen-chars">{g.split("").map((c, j) => <span key={j} className="r11-char" style={{ "--i": i * 5 + j } as React.CSSProperties}>{c}</span>)}</span>
            <span className="r10-specimen-note">{notes[i]}</span>
          </span>
        ))}
      </div>
      <figcaption>{note || "What you are buying, at full size. The real characters arrive by email after payment; this specimen stays masked."}</figcaption>
    </figure>
  );
}

/* A route, not a step list: stations on one track, distance is the
   reading order, the last station is where the reader ends up. */
export function RouteTrack({ title, stations }: { title: string; stations: [string, string][] }) {
  return (
    <div className="r10-route">
      <p className="r10-route-title">{title}</p>
      <ol className="r10-route-track">
        {stations.map(([t, d], i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties} className={i === stations.length - 1 ? "r10-station r10-station-end" : "r10-station"}>
            <span className="r10-station-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="r10-station-t">{t}</span>
            <span className="r10-station-d">{d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Edition ladder: capability as height, so "which edition" is read
   off the shape before the words. Windows families sold here only. */
export function EditionLadder() {
  const rungs: [string, string, string][] = [
    ["Home", "38%", "one PC, everyday use"],
    ["Pro", "62%", "BitLocker, Remote Desktop host, domain join"],
    ["IoT Enterprise", "84%", "fixed-purpose devices, long servicing"],
    ["Server", "100%", "roles, CALs counted separately"],
  ];
  return (
    <div className="r10-ladder" aria-label="Windows families sold here, by capability">
      {rungs.map(([name, w, d], i) => (
        <div key={name} className="r10-rung" style={{ "--i": i } as React.CSSProperties}>
          <span className="r10-rung-name">{name}</span>
          <span className="r10-rung-bar"><span style={{ width: w }} /></span>
          <span className="r10-rung-d">{d}</span>
        </div>
      ))}
    </div>
  );
}

/* Tail index: big numerals, one line each — a contents page for the
   next move instead of a slogan band. */
export function IndexRows({ rows }: { rows: [string, string, string][] }) {
  return (
    <nav className="r10-index" aria-label="Next steps">
      {rows.map(([t, d, href], i) => (
        <Link key={href + t} to={href} className="r10-index-row">
          <span className="r10-index-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="r10-index-t">{t}</span>
          <span className="r10-index-d">{d}</span>
          <span className="r10-index-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}

/* R11: the three clocks this shop actually runs on, drawn on one
   axis — delivery, reply, replacement. Log-ish widths so all three
   stay readable; the numerals carry the fact. */
export function TimeScale() {
  const rows: [string, string, string, string][] = [
    ["10", "minutes", "18%", "key by email, usually"],
    ["24", "hours", "52%", "support reply, GMT+8"],
    ["14", "days", "100%", "replacement or refund window"],
  ];
  return (
    <div className="r11-time" aria-label="Delivery usually 10 minutes, support reply within 24 hours, 14-day replacement or refund">
      <p className="r11-scale-title">THREE CLOCKS, ONE AXIS</p>
      {rows.map(([n, u, w, d], i) => (
        <div key={u} className="r11-time-row" style={{ "--i": i } as React.CSSProperties}>
          <span className="r11-time-n">{n}<small>{u}</small></span>
          <span className="r11-time-track"><span style={{ width: w }} /></span>
          <span className="r11-time-d">{d}</span>
        </div>
      ))}
    </div>
  );
}

/* R11 binding map: what the key attaches to, drawn as wiring —
   the limit stated as a diagram instead of a paragraph. */
export function BindingMap() {
  const rows: [string, string, string][] = [
    ["Windows OEM", "the motherboard", "stays with that board"],
    ["Office perpetual", "one PC", "no subscription, no second seat"],
    ["Retail / Volume", "not sold here", "stated before you pay, not after"],
  ];
  return (
    <div className="r11-bind" aria-label="Windows OEM binds to the motherboard, Office perpetual is one PC, Retail and Volume licences are not sold here">
      <p className="r11-scale-title">WHAT IT BINDS TO</p>
      {rows.map(([a, b, d], i) => (
        <div key={a} className={i === 2 ? "r11-bind-row r11-bind-off" : "r11-bind-row"}>
          <span className="r11-bind-a">{a}</span>
          <span className="r11-bind-wire" aria-hidden="true"><i /></span>
          <span className="r11-bind-b">{b}</span>
          <span className="r11-bind-d">{d}</span>
        </div>
      ))}
    </div>
  );
}

/* R11 seat scale: 5 to 5,000 on a log axis, ticks at each decade. */
export function SeatScale() {
  const ticks = ["5", "50", "500", "5,000"];
  return (
    <div className="r11-seats" aria-label="Volume quotes from 5 seats to 5,000 and beyond">
      <p className="r11-scale-title">SEATS, LOG SCALE</p>
      <div className="r11-seats-track" aria-hidden="true">
        {ticks.map((t, i) => (
          <span key={t} className="r11-seat" style={{ left: `${(i / (ticks.length - 1)) * 100}%` }}>
            <i /><b>{t}</b>
          </span>
        ))}
      </div>
      <p className="r11-seats-d">Written quote from 5 seats; the same paperwork at 5,000.</p>
    </div>
  );
}
