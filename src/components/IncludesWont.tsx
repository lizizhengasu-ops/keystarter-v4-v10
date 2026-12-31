import { PRODUCT_INCLUDES } from "../data/product-includes";

// "What's included / This key won't…" contrast section (UHC-assets batch,
// 2026-12-30). Renders only for SKUs with a hand-written entry in
// product-includes.ts; unknown slugs render nothing rather than a
// templated fallback.
export function IncludesWont({ slug }: { slug: string }) {
  const entry = PRODUCT_INCLUDES[slug];
  if (!entry) return null;
  return (
    <div className="md:col-span-2 mt-8 pt-8 border-t border-[#e8e8ed]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section aria-labelledby="includes-heading">
          <h2 id="includes-heading" className="text-base font-bold mb-3">What&rsquo;s included</h2>
          <ul className="space-y-2">
            {entry.includes.map(function (f: string, i: number) {
              return (
                <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-[#1d1d1f]">
                  <span className="text-green-600 mt-0.5">{"✓"}</span>
                  {f}
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-labelledby="wont-heading">
          <h2 id="wont-heading" className="text-base font-bold mb-3">This key won&rsquo;t&hellip;</h2>
          <ul className="space-y-2">
            {entry.wont.map(function (f: string, i: number) {
              return (
                <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-[#1d1d1f]">
                  <span className="text-[#9A6700] mt-0.5">{"✕"}</span>
                  {f}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
