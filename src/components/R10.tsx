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
            <span className="r10-specimen-chars">{g}</span>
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
          <li key={t} className={i === stations.length - 1 ? "r10-station r10-station-end" : "r10-station"}>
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
      {rungs.map(([name, w, d]) => (
        <div key={name} className="r10-rung">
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
