import { PRODUCT_INCLUDES } from "../data/product-includes";
import { Split, Fold } from "./R7";

/* "What's included / This key won't…" as a visual split (R7 V5).
   Short lines visible; the hand-written full lines fold below.
   Renders only for SKUs with an entry in product-includes.ts. */
function clip(t: string, n: number): string {
  const w = t.split(/\s+/);
  return w.length <= n ? t : w.slice(0, n).join(" ") + "…";
}

export function IncludesWont({ slug }: { slug: string }) {
  const entry = PRODUCT_INCLUDES[slug];
  if (!entry) return null;
  return (
    <div className="md:col-span-2 mt-10 pt-8 border-t border-[#D5E0EC]">
      <h2 id="includes-heading" className="text-[24px] font-bold text-[#0A1628] mb-2">What&rsquo;s included — and what isn&rsquo;t</h2>
      <Split yesT="Included" noT="This key won't…"
        yes={entry.includes.map((f: string) => clip(f, 11))}
        no={entry.wont.map((f: string) => clip(f, 11))} />
      <Fold title="Included / not included, in full">
        <ul>
          {entry.includes.map((f: string, i: number) => <li key={"y" + i}>✓ {f}</li>)}
          {entry.wont.map((f: string, i: number) => <li key={"n" + i}>✕ {f}</li>)}
        </ul>
      </Fold>
    </div>
  );
}
