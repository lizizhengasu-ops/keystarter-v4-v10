import { BLOG_SOURCES } from "../data/blog-sources";

// "Sources checked" tail section for blog articles (UHC-assets batch,
// 2026-12-30). Data-driven from blog-sources.ts; renders nothing for
// articles with no verified entry, so an unchecked article never shows
// a fabricated check date.
export function SourcesChecked({ slug }: { slug: string }) {
  const entry = BLOG_SOURCES[slug];
  if (!entry || entry.sources.length === 0) return null;
  return (
    <section aria-labelledby="sources-checked-heading" className="mt-12 rounded-2xl border border-[#D5E0EC] bg-[#F6F9FC] p-6">
      <p className="ks-eyebrow mb-2">Evidence</p><h2 id="sources-checked-heading" className="text-xl font-bold text-[#0A1628] mb-2">Sources checked</h2>
      <p className="text-[15px] leading-relaxed text-[#41546B] mb-4">
        Checked against these official pages on {entry.checkedOn}. If Microsoft has changed
        something since, the linked page wins — and tell us via the corrections address on
        the About page so we can update the article.
      </p>
      <ul className="space-y-1.5">
        {entry.sources.map(function (s, i) {
          return (
            <li key={i} className="text-[15px] leading-relaxed">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0B5AA3] underline underline-offset-4 hover:text-[#0C4A82]">
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
