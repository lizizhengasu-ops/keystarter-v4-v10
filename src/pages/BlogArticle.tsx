import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { stripTags, sanitizeHtml } from "../utils/html";
import { api, SITE } from "../site-config";
import { SourcesChecked } from "../components/SourcesChecked";

/* R2 root-cause fix: staging's WP database is an older snapshot, so newer
   articles (e.g. the activation-guides hub) return [] same-origin and the
   page rendered "Article not found". If the same-origin lookup is empty we
   retry once against the canonical origin (CORS allows it) before giving
   up; on production both are the same origin and behaviour is unchanged. */
async function fetchArticle(slug: string): Promise<any | null> {
  const path = "/wp-json/wp/v2/posts?slug=" + encodeURIComponent(slug);
  // R5: a slug that does not exist (or a stalled wp-json) must land on
  // the not-found state, never an endless skeleton. 9s per attempt.
  const timed = () => { try { return AbortSignal.timeout(9000); } catch { return undefined; } };
  try {
    const r = await fetch(api(path), { signal: timed() });
    const d = await r.json();
    if (Array.isArray(d) && d.length > 0) return d[0];
  } catch { /* fall through to canonical retry */ }
  try {
    const origin = SITE.canonicalOrigin.replace(/\/$/, "");
    if (typeof window !== "undefined" && window.location.origin !== origin) {
      const r = await fetch(origin + path, { signal: timed() });
      const d = await r.json();
      if (Array.isArray(d) && d.length > 0) return d[0];
    }
  } catch { /* not found state below */ }
  return null;
}

export default function BlogArticlePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    fetchArticle(slug).then((a) => {
      if (!cancelled) { setArticle(a); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [slug]);
  const [activeHead, setActiveHead] = useState(0);
  useEffect(() => {
    if (!article) return;
    const root = document.querySelector(".article-body");
    if (!root) return;
    const hs = Array.from(root.querySelectorAll("h2"));
    hs.forEach((h, i) => { h.id = "section-" + (i + 1); (h as HTMLElement).style.scrollMarginTop = "96px"; });
    root.querySelectorAll("p, li").forEach((el) => {
      if (/^0x[0-9A-Fa-f]{8}/.test((el.textContent || "").trim())) el.classList.add("ks-code-row");
    });
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActiveHead(hs.indexOf(e.target as HTMLHeadingElement)); });
    }, { rootMargin: "-80px 0px -70% 0px" });
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [article]);
  if (loading) return (
    <div className="bg-white text-[#1d1d1f] px-5 py-12" aria-busy="true">
      <div className="max-w-[720px] mx-auto">
        <div className="shimmer h-4 w-28 mb-8 rounded" />
        <div className="shimmer h-10 w-3/4 mb-4 rounded" />
        <div className="shimmer h-4 w-1/3 mb-8 rounded" />
        <div className="shimmer h-4 w-full mb-3 rounded" />
        <div className="shimmer h-4 w-full mb-3 rounded" />
        <div className="shimmer h-4 w-2/3 rounded" />
      </div>
    </div>
  );
  if (!article) return (
    <div className="bg-white text-[#1d1d1f] px-5 py-14">
      <div className="max-w-[720px] mx-auto">
        <p className="ks-eyebrow mb-3">Guides</p>
        <h1 className="ks-h1 font-bold mb-4">{t("blog.not_found")}</h1>
        <p className="text-base leading-relaxed text-[#515154] mb-8">That guide may have moved. Start from the symptom instead — an error code, an edition mismatch, or the product you were about to buy.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <Link to="/tools/error-code-lookup" className="ks-card block p-5"><p className="font-bold mb-1">Error code lookup</p><p className="text-sm text-[#515154]">What the code on your screen means, and the next step.</p></Link>
          <Link to="/blog" className="ks-card block p-5"><p className="font-bold mb-1">All guides</p><p className="text-sm text-[#515154]">Activation, licensing and buying guides, searchable.</p></Link>
          <Link to="/products" className="ks-card block p-5"><p className="font-bold mb-1">Products</p><p className="text-sm text-[#515154]">Licence type and binding rule on every card.</p></Link>
        </div>
      </div>
    </div>
  );
  const headings: string[] = (() => {
    const html = String(article.content?.rendered || "");
    const out: string[] = [];
    const re = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) && out.length < 12) {
      const t = stripTags(m[1]).trim();
      if (t) out.push(t);
    }
    return out;
  })();
  const dateLabel = article.date
    ? new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";
  return (
    <div className="bg-white text-[#1d1d1f] antialiased px-5 py-10 md:py-14">
      <div className="max-w-[720px] xl:max-w-[1000px] mx-auto xl:grid xl:grid-cols-[720px_240px] xl:gap-10 xl:items-start">
        <div className="min-w-0">
        <Link to="/blog" className="text-sm font-semibold text-[#0B5AA3] hover:underline underline-offset-4 mb-6 inline-block">&larr; {t("blog.back")}</Link>
        <p className="ks-eyebrow ks-eyebrow-ink mb-3">Activation guides</p>
        <h1 className="ks-h1 font-bold mb-4">{stripTags(article.title.rendered)}</h1>
        {article.excerpt?.rendered && <p className="text-[19px] leading-[1.55] text-[#33475E] mb-5">{stripTags(article.excerpt.rendered).slice(0, 220)}</p>}
        <p className="text-sm font-medium text-[#41546B] mb-8 pb-6 border-b border-[#D5E0EC] flex flex-wrap gap-x-2 gap-y-1">{dateLabel ? dateLabel + " · " : ""}Reviewed against Microsoft documentation · Sources linked · <Link to="/about" className="text-[#0B5AA3] underline underline-offset-2">About the KeyStarter team</Link></p>
        {headings.length > 2 && (
          <details className="xl:hidden mb-8 border border-[#D5E0EC] rounded-2xl p-5 bg-[#F6F9FC]">
            <summary className="font-bold text-[#0A1628] cursor-pointer">On this page</summary>
            <nav className="ks-toc mt-3" aria-label="On this page">
              {headings.map((h, i) => <a key={i} href={"#section-" + (i + 1)}>{h}</a>)}
            </nav>
          </details>
        )}
        <div className="article-body" dangerouslySetInnerHTML={{__html: sanitizeHtml(article.content.rendered)}} />
        {slug ? <SourcesChecked slug={slug} /> : null}
        <section aria-labelledby="related-guides-heading" className="mt-14">
          <p className="ks-eyebrow mb-2">Keep reading</p>
          <h2 id="related-guides-heading" className="text-[24px] font-bold text-[#0A1628] mb-5">Related guides</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[["Activation guides hub","Every error code and problem type, organised the way support works through them.","/blog/windows-activation-guides"],
              ["Error code lookup","Type the code on your screen and get the meaning plus the next step.","/tools/error-code-lookup"],
              ["Which licence type fits?","Three questions — including when the answer is a licence we do not sell.","/tools/license-chooser"]].map(([h,d,to]) => (
              <Link key={to} to={to} className="ks-card ks-related-card group p-5 no-underline" data-reveal>
                <p className="font-bold text-[16px] text-[#0A1628] mb-1.5 group-hover:text-[#0B5AA3] transition-colors">{h}</p>
                <p className="text-[14.5px] leading-relaxed text-[#41546B] mb-3">{d}</p>
                <span className="text-sm font-semibold text-[#0B5AA3]">Open <span className="ks-arrow" aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
        <aside className="ks-band-dark mt-14 p-6 sm:p-8" data-reveal>
          <p className="ks-eyebrow mb-2" style={{color:"#9CC3E5"}}>Next step</p>
          <h2 className="text-2xl font-bold mb-3">Still stuck, or buying next?</h2>
          <p className="text-[15.5px] leading-relaxed text-[#D7E3F0] mb-6 max-w-[58ch]">The error-code lookup reads the code on your screen and gives the next step. If the fix is a different licence, the catalogue is grouped by the machine it has to fit.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/tools/error-code-lookup" className="inline-flex min-h-[48px] items-center gap-2 bg-white text-[#0A1628] px-6 rounded-full font-semibold text-[15px] no-underline hover:bg-[#EAF2FA] transition">Look up an error code <span className="ks-arrow" aria-hidden="true">→</span></Link>
            <Link to="/products" className="inline-flex min-h-[48px] items-center px-6 rounded-full font-semibold text-[15px] text-white border border-white/40 no-underline hover:bg-white/10 transition">Browse products</Link>
          </div>
        </aside>
        </div>
        {headings.length > 2 && (
          <aside className="hidden xl:block sticky top-24" aria-label="On this page">
            <p className="ks-eyebrow mb-3">On this page</p>
            <nav className="ks-toc">
              {headings.map((h, i) => (
                <a key={i} href={"#section-" + (i + 1)} aria-current={activeHead === i ? "true" : undefined}>{h}</a>
              ))}
            </nav>
            <div className="ks-card bg-[#F6F9FC] p-5 mt-8">
              <p className="font-bold text-[#0A1628] mb-1">Have the code?</p>
              <p className="text-sm leading-relaxed text-[#41546B] mb-3">Look it up before you buy anything.</p>
              <Link to="/tools/error-code-lookup" className="ks-action-link text-sm">Error code lookup <span className="ks-arrow" aria-hidden="true">→</span></Link>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
