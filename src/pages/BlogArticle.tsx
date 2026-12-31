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
  try {
    const r = await fetch(api(path));
    const d = await r.json();
    if (Array.isArray(d) && d.length > 0) return d[0];
  } catch { /* fall through to canonical retry */ }
  try {
    const origin = SITE.canonicalOrigin.replace(/\/$/, "");
    if (typeof window !== "undefined" && window.location.origin !== origin) {
      const r = await fetch(origin + path);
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
  const dateLabel = article.date
    ? new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";
  return (
    <div className="bg-white text-[#1d1d1f] antialiased px-5 py-10 md:py-14">
      <div className="max-w-[720px] mx-auto">
        <Link to="/blog" className="text-sm font-semibold text-[#1E3A5F] hover:underline underline-offset-4 mb-6 inline-block">&larr; {t("blog.back")}</Link>
        <h1 className="ks-h1 font-bold mb-4">{stripTags(article.title.rendered)}</h1>
        <p className="text-sm text-[#515154] mb-8 pb-6 border-b border-[#e8e8ed]">{dateLabel ? dateLabel + " · " : ""}Reviewed against Microsoft documentation · Sources linked · <Link to="/about" className="text-[#1E3A5F] underline underline-offset-2">About the KeyStarter team</Link></p>
        <div className="article-body" dangerouslySetInnerHTML={{__html: sanitizeHtml(article.content.rendered)}} />
        {slug ? <SourcesChecked slug={slug} /> : null}
        <aside className="mt-12 border border-[#e8e8ed] rounded-2xl p-6 bg-[#F6F9FC]" data-reveal>
          <p className="ks-eyebrow mb-2">Next step</p>
          <h2 className="text-xl font-bold mb-2">Still stuck, or buying next?</h2>
          <p className="text-[15px] leading-relaxed text-[#33475E] mb-4">The error-code lookup reads the code on your screen and gives the next step. If the fix is a different licence, the catalogue is grouped by the machine it has to fit.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/tools/error-code-lookup" className="ks-btn-primary min-h-[48px] text-sm">Look up an error code</Link>
            <Link to="/products" className="ks-btn-secondary min-h-[48px] text-sm">Browse products</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
