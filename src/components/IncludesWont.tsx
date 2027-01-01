import { PRODUCT_INCLUDES } from "../data/product-includes";

// "What's included / This key won't…" contrast section (UHC-assets batch,
// 2026-12-30). Renders only for SKUs with a hand-written entry in
// product-includes.ts; unknown slugs render nothing rather than a
// templated fallback.
export function IncludesWont({ slug }: { slug: string }) {
  const entry = PRODUCT_INCLUDES[slug];
  if (!entry) return null;
  return (
    <div className="md:col-span-2 mt-10 pt-8 border-t border-[#D5E0EC]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section aria-labelledby="includes-heading" className="ks-card bg-[#F6F9FC] p-5 sm:p-6" style={{borderTop:"3px solid #107C41"}}>
          <h2 id="includes-heading" className="text-[22px] font-bold text-[#0A1628] mb-4">What&rsquo;s included</h2>
          <ul className="space-y-2">
            {entry.includes.map(function (f: string, i: number) {
              return (
                <li key={i} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#2B3A4F]">
                  <span className="text-green-600 mt-0.5">{"✓"}</span>
                  {f}
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-labelledby="wont-heading" className="ks-card bg-[#FFFBF2] p-5 sm:p-6" style={{borderTop:"3px solid #B25F00"}}>
          <h2 id="wont-heading" className="text-[22px] font-bold text-[#0A1628] mb-4">This key won&rsquo;t&hellip;</h2>
          <ul className="space-y-2">
            {entry.wont.map(function (f: string, i: number) {
              return (
                <li key={i} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#2B3A4F]">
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
