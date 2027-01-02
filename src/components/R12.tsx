import React from "react";

/* R12: editorial crop plate + horizontal snap rail. The numeral is
   the picture, cropped at plate scale; the rail reads sideways
   inside a vertical page. Facts only, no pills or icon seats. */
export function CropPlate({ glyph, label, rows }: { glyph: string; label: string; rows: [string, string][] }) {
  return (
    <figure className="r12-plate">
      <span className="r12-plate-glyph" aria-hidden="true">{glyph}</span>
      <figcaption>
        <span className="r12-plate-label">{label}</span>
        {rows.map(([k, v]) => (
          <span key={k} className="r12-plate-row"><b>{k}</b><span>{v}</span></span>
        ))}
      </figcaption>
    </figure>
  );
}

export function SnapRail({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div className="r12-rail-wrap">
      <p className="r12-rail-title">{title}<span aria-hidden="true">scroll →</span></p>
      <div className="r12-rail" tabIndex={0} aria-label={title}>
        {items.map(([t, d], i) => (
          <article key={t} className={i === items.length - 1 ? "r12-rail-item r12-rail-end" : "r12-rail-item"}>
            <span className="r12-rail-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{t}</h3><p>{d}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
