import { useState, useEffect, useMemo } from "react";
import { IndexRows, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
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

/* R7 framework layer: WP Quick Answer block -> conclusion + folded detail.
   Render-time transform (WP body itself never edited) so React re-renders
   cannot restore the unfolded DOM. No Quick Answer heading = untouched. */
function processArticleHtml(html: string): string {
  try {
    const doc = new DOMParser().parseFromString(html, "text/html");
    /* R9: WP cover card -> ledger head sheet, author mark -> ink
       square, fix-path box -> ruled steps. Presentation only;
       every word of the body stays. */
    doc.querySelectorAll("[style]").forEach((el) => {
      const st = (el as HTMLElement).style;
      const raw = el.getAttribute("style") || "";
      if (/linear-gradient\(135deg,#7c3aed/.test(raw)) { st.background = "#201D18"; st.borderRadius = "3px"; }
      if (/linear-gradient\(145deg,#0f172a/.test(raw)) {
        st.background = "#F7F5F0"; st.borderRadius = "0"; st.borderTop = "3px solid #201D18"; st.padding = "22px 24px 18px";
        el.querySelectorAll("[style]").forEach((c) => {
          const cs = (c as HTMLElement).style; const craw = c.getAttribute("style") || "";
          if (/letter-spacing:0\.14em/.test(craw)) { cs.color = "#655E54"; cs.letterSpacing = "0.01em"; cs.textTransform = "none"; }
          if (/font-size:2\.05rem/.test(craw)) { cs.color = "#201D18"; cs.fontSize = "1.45rem"; cs.fontWeight = "620"; }
          if (/color:#cbd5e1/.test(craw)) cs.color = "#45403A";
          if (/color:#a7f3d0/.test(craw)) cs.color = "#2E6B3E";
        });
      }
      if (/border-left:4px solid #16a34a/.test(raw)) { st.border = "0"; st.borderTop = "2px solid #201D18"; st.borderRadius = "0"; st.padding = "16px 0 4px"; }
      if (/background:#111827;color:#fff/.test(raw) && /STEPS/.test(el.textContent || "")) { st.background = "transparent"; st.color = "#201D18"; st.border = "1px solid #B8B8B2"; }
      if (/border-radius:50%;background:#16a34a/.test(raw)) { st.background = "transparent"; st.color = "#17557F"; st.border = "1px solid #17557F"; st.borderRadius = "3px"; }
    });
    const qa = Array.from(doc.querySelectorAll("h2, h3")).find((h) => /quick answer/i.test(h.textContent || ""));
    if (!qa) return html;
    const sibs: Element[] = [];
    let n = qa.nextElementSibling;
    while (n && n.tagName !== "H2" && n.tagName !== "H3") { sibs.push(n); n = n.nextElementSibling; }
    const first = sibs.find((e) => (e.textContent || "").trim().length > 40 && !/^(on this page|disclosure)/i.test((e.textContent || "").trim()));
    const sentence = (((first?.textContent || "").trim().replace(/^quick answer:\s*/i, "")).match(/^[^.!?]+[.!?]/) || [""])[0].trim();
    if (!sentence || sibs.length <= 1) return html;
    const box = doc.createElement("div"); box.className = "ks7-qa";
    const v = doc.createElement("p"); v.className = "ks7-verdict-t";
    v.textContent = sentence.split(/\s+/).slice(0, 22).join(" ");
    box.appendChild(v);
    const det = doc.createElement("details"); det.className = "ks7-fold";
    const sum = doc.createElement("summary"); sum.textContent = "Quick answer, in full";
    const plus = doc.createElement("span"); plus.className = "ks7-fold-plus"; plus.setAttribute("aria-hidden", "true");
    sum.appendChild(plus);
    const body = doc.createElement("div"); body.className = "ks7-fold-body";
    sibs.forEach((e) => body.appendChild(e));
    det.appendChild(sum); det.appendChild(body); box.appendChild(det);
    qa.after(box);
    return doc.body.innerHTML;
  } catch { return html; }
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
  const processedHtml = useMemo(() => article ? processArticleHtml(sanitizeHtml(article.content.rendered)) : "", [article]);
  const [activeHead, setActiveHead] = useState(0);
  useEffect(() => {
    if (!article) return;
    const root = document.querySelector(".article-body");
    if (!root) return;
    const hs = Array.from(root.querySelectorAll("h2"));
    hs.forEach((h, i) => { h.id = "section-" + (i + 1); (h as HTMLElement).style.scrollMarginTop = "132px"; });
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
      <div className="max-w-[960px] mx-auto">
        <p className="ks-eyebrow mb-3">Guides</p>
        <h1 className="ks-h1 font-bold mb-4">{t("blog.not_found")}</h1>
        <p className="text-[17px] leading-relaxed text-[#33475E] mb-8 max-w-2xl">That guide may have moved. Start from the symptom instead — an error code, an edition mismatch, or the product you were about to buy.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <Link to="/tools/error-code-lookup" className="ks-card ks-spotlight block p-5"><p className="font-bold text-[#0A1628] mb-1">Error code lookup</p><p className="text-[14.5px] leading-relaxed text-[#33475E]">What the code on your screen means, and the next step.</p></Link>
          <Link to="/blog" className="ks-card block p-5"><p className="font-bold text-[#0A1628] mb-1">All guides</p><p className="text-[14.5px] leading-relaxed text-[#33475E]">Activation, licensing and buying guides, searchable.</p></Link>
          <Link to="/products" className="ks-card block p-5"><p className="font-bold text-[#0A1628] mb-1">Products</p><p className="text-[14.5px] leading-relaxed text-[#33475E]">Licence type and binding rule on every card.</p></Link>
        </div>
        <p className="ks-eyebrow mb-2">Most-read starting points</p>
        <h2 className="text-[24px] font-bold text-[#0A1628] mb-4">Start from the symptom</h2>
        <div className="ks-index">
          {[["Activation guides hub","By error code and problem type.","/blog/windows-activation-guides","Hub"],
            ["Windows 11 Pro vs Home","BitLocker, Remote Desktop host and domain join — the features that actually differ.","/blog/windows-11-pro-vs-home-which-one-do-you-need","Compare"],
            ["OEM vs Retail vs Volume","Binding and transfer rules for business deployment, without the sales gloss.","/blog/oem-vs-retail-vs-volume-license-business","Licensing"],
            ["Which licence type fits?","Three questions. Sometimes: do not buy.","/tools/license-chooser","Tool"]].map(([h,d,to,tag]) => (
            <Link key={to} to={to} className="ks-index-row">
              <span className="ks-index-t">{h}</span>
              <span className="ks-index-s">{tag}</span>
              <span className="ks-index-d">{d}</span>
            </Link>
          ))}
        </div>
        <p className="ks-statusline mt-8"><span className="ks-dot" aria-hidden="true" />Support within 24 hours · Shenzhen (GMT+8) · <Link to="/support" className="underline underline-offset-2 font-semibold text-[#0B5AA3]">Ask support</Link></p>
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
      <div className="max-w-[720px] lg:max-w-[1000px] mx-auto lg:grid lg:grid-cols-[minmax(0,720px)_220px] lg:gap-10 lg:items-start">
        <div className="min-w-0">
        <Link to="/blog" className="text-sm font-semibold text-[#0B5AA3] hover:underline underline-offset-4 mb-6 inline-block">&larr; {t("blog.back")}</Link>
        <p className="ks-eyebrow ks-eyebrow-ink mb-3">Activation guides</p>
        <h1 className="ks-h1 font-bold mb-4">{stripTags(article.title.rendered)}</h1>
        {article.excerpt?.rendered && <p className="text-[19px] leading-[1.55] text-[#33475E] mb-5">{(stripTags(article.excerpt.rendered).trim().match(/^[^.!?]+[.!?]/) || [stripTags(article.excerpt.rendered).slice(0, 160)])[0]}</p>}
        <p className="text-sm font-medium text-[#41546B] mb-8 pb-6 border-b border-[#D5E0EC] flex flex-wrap gap-x-2 gap-y-1">{dateLabel ? dateLabel + " · " : ""}Reviewed against Microsoft documentation · Sources linked · <Link to="/about" className="text-[#0B5AA3] underline underline-offset-2">About the KeyStarter team</Link></p>
        {headings.length > 2 && (
          <details className="lg:hidden sticky top-[72px] z-30 mb-8 border border-[#D5E0EC] rounded-2xl px-5 py-4 bg-white shadow-[0_10px_24px_-16px_rgba(10,22,40,.35)]">
            <summary className="font-bold text-[#0A1628] cursor-pointer">On this page</summary>
            <nav className="ks-toc mt-3" aria-label="On this page">
              {headings.map((h, i) => <a key={i} href={"#section-" + (i + 1)}>{h.replace(/^\d{1,2}\s+/, "")}</a>)}
            </nav>
          </details>
        )}
        <div className="article-body" dangerouslySetInnerHTML={{__html: processedHtml}} />
        {slug ? <SourcesChecked slug={slug} /> : null}
        <section aria-labelledby="related-guides-heading" className="mt-14">
          <p className="ks-eyebrow mb-2">Keep reading</p>
          <CropPlate glyph="14d" label="After the article" rows={[["Window","14-day replacement or refund."],["Reply","Within 24 hours, GMT+8."],["Rule","Binding stated before payment."]]} /><SnapRail title="From reading to done" items={[["Apply","Follow the steps in order."],["Verify","Check activation status."],["Stuck","Copy the exact error code."],["Write","Order number, code, screenshot."]]} /><TimeScale /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} />
          <h2 id="related-guides-heading" className="text-[24px] font-bold text-[#0A1628] mb-5">Related guides</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[["Activation guides hub","By error code and problem type.","/blog/windows-activation-guides"],
              ["Error code lookup","Code in → meaning + next step.","/tools/error-code-lookup"],
              ["Which licence type fits?","Three questions. Sometimes: do not buy.","/tools/license-chooser"]].map(([h,d,to]) => (
              <Link key={to} to={to} className={"ks-card ks-related-card group p-5 no-underline " + (to === "/blog/windows-activation-guides" ? "sm:col-span-2 bg-[#F6F9FC]" : "")} data-reveal>
                <p className="ks-eyebrow mb-2">{to.startsWith("/tools") ? "Tool" : "Guide"}</p>
                <p className="font-bold text-[16.5px] text-[#0A1628] mb-1.5 group-hover:text-[#0B5AA3] transition-colors">{h}</p>
                <p className="text-[14.5px] leading-relaxed text-[#41546B] mb-3">{d}</p>
                <span className="text-sm font-semibold text-[#0B5AA3]">Open <span className="ks-arrow" aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
        <aside className="ks-band-dark ks-spotlight mt-14 p-6 sm:p-8" data-reveal>
          <div className="ks-cta-grid">
            <div>
              <p className="ks-eyebrow mb-2" style={{color:"#9CC3E5"}}>Next step</p>
              <h2 className="text-2xl font-bold mb-3">Still stuck, or buying next?</h2>
              <p className="text-[15.5px] leading-relaxed text-[#D7E3F0] mb-6 max-w-[58ch]">Lookup first. If the fix is a different licence, the catalogue is grouped by machine.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/tools/error-code-lookup" className="inline-flex min-h-[48px] items-center gap-2 bg-white text-[#0A1628] px-6 rounded-full font-semibold text-[15px] no-underline hover:bg-[#EAF2FA] transition">Look up an error code <span className="ks-arrow" aria-hidden="true">→</span></Link>
                <Link to="/products" className="inline-flex min-h-[48px] items-center px-6 rounded-full font-semibold text-[15px] text-white border border-white/40 no-underline hover:bg-white/10 transition">Browse products</Link>
              </div>
            </div>
            <div className="ks-cta-aside" aria-label="At a glance">
              <div className="ks-cta-row"><span className="k">Code</span><span className="v">Meaning + next step</span></div>
              <div className="ks-cta-row"><span className="k">Licence</span><span className="v">Grouped by machine</span></div>
              <div className="ks-cta-row"><span className="k">Support</span><span className="v">Within 24 hours (GMT+8)</span></div>
            </div>
          </div>
        </aside>
        </div>
        {headings.length > 2 && (
          <aside className="hidden lg:block sticky top-24" aria-label="On this page">
            <p className="ks-eyebrow mb-3">On this page</p>
            <nav className="ks-toc">
              {headings.map((h, i) => (
                <a key={i} href={"#section-" + (i + 1)} aria-current={activeHead === i ? "true" : undefined}>{h.replace(/^\d{1,2}\s+/, "")}</a>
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
