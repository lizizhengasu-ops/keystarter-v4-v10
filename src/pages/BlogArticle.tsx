import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { stripTags, sanitizeHtml } from "../utils/html";
import { api } from "../site-config";
import { SourcesChecked } from "../components/SourcesChecked";

export default function BlogArticlePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!slug) return;
    fetch(api("/wp-json/wp/v2/posts?slug="+slug))
      .then(r => r.json()).then((d:any[]) => { if (d.length>0) setArticle(d[0]); setLoading(false); }).catch(() => setLoading(false));
  }, [slug]);
  if (loading) return (
    <div className="bg-white text-[#1d1d1f] px-6 py-12">
      <div className="max-w-[720px] mx-auto">
        <div className="shimmer h-8 w-3/4 mb-4 rounded" />
        <div className="shimmer h-4 w-1/3 mb-8 rounded" />
        <div className="aspect-video shimmer rounded-xl mb-8" />
        <div className="shimmer h-4 w-full mb-2 rounded" />
        <div className="shimmer h-4 w-full mb-2 rounded" />
        <div className="shimmer h-4 w-2/3 rounded" />
      </div>
    </div>
  );
  if (!article) return (
    <div className="bg-white text-[#1d1d1f] px-6 py-12">
      <div className="max-w-3xl mx-auto text-center py-20"><div className="text-lg text-[#6e6e73] mb-4">{t("blog.not_found")}</div>
      <Link to="/blog" className="text-sm text-[#1E3A5F] hover:underline">{t("blog.back")}</Link></div>
    </div>
  );
  return (
    <div className="bg-white text-[#1d1d1f] antialiased px-6 py-12">
      <div className="max-w-[720px] mx-auto">
        <Link to="/blog" className="text-sm text-[#1E3A5F] hover:underline mb-6 inline-block">&larr; {t("blog.back")}</Link>
        <h1 className="text-3xl md:text-[40px] font-bold leading-tight mb-4">{stripTags(article.title.rendered)}</h1>
        <p className="text-sm text-[#6e6e73] mb-6">Reviewed against Microsoft documentation · Sources linked · Updated monthly · <Link to="/about" className="text-[#1E3A5F] hover:underline">About the KeyStarter team</Link></p>
        <div className="article-body [content-visibility:auto] [contain-intrinsic-size:auto_700px]" dangerouslySetInnerHTML={{__html: sanitizeHtml(article.content.rendered)}} />
        {slug ? <SourcesChecked slug={slug} /> : null}
        <aside className="mt-12 border border-[#e8e8ed] rounded-2xl p-6 bg-[#f5f5f7]">
          <h2 className="text-lg font-bold mb-2">Still stuck, or buying next?</h2>
          <p className="text-sm leading-relaxed text-[#515154] mb-4">The error-code lookup reads the code on your screen and gives the next step. If the fix is a different licence, the catalogue is grouped by the machine it has to fit.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/tools/error-code-lookup" className="ks-btn-primary min-h-[44px] text-sm">Look up an error code</Link>
            <Link to="/products" className="ks-btn-secondary min-h-[44px] text-sm">Browse products</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
