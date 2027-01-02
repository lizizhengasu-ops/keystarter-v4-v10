import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { stripTags } from "../utils/html";
import { BLOG_ARTICLES } from "../data/blog-articles";
import { pushEvent } from "../tracking";
import { api } from "../site-config";
import { Verdict, EntryCards } from "../components/R7";
import { AtlasStrip, RouteTrack, IndexRows, TimeScale } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";

type Post = {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  date: string;
  cover?: string;
  categories?: string[];
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string }> };
};

const PAGE_SIZE = 12;

// Keyword groups used only when the posts API returns no category names
// (static fallback list, or categories endpoint unavailable). Labels say
// "topic" in the UI so readers are not told these are editorial sections.
const TOPIC_GROUPS: Array<{ label: string; re: RegExp }> = [
  { label: "Activation & errors", re: /activat|error|0x[0-9a-f]{4}|slmgr|watermark|blocked|not activated/i },
  { label: "Office", re: /office|outlook|excel|word|powerpoint/i },
  { label: "Server, SQL & IoT", re: /server|sql|iot|ltsc|cal|rds/i },
  { label: "Licensing & buying", re: /licen[cs]|oem|retail|volume|key|buy|esu|upgrade|downgrade/i },
  { label: "Windows guides", re: /windows|install|iso|download|update/i },
];

function topicOf(p: Post): string {
  const hay = p.slug + " " + stripTags(p.title.rendered);
  for (const g of TOPIC_GROUPS) if (g.re.test(hay)) return g.label;
  return "More guides";
}

const DAILY_RE = /windows-microsoft-ai-news/i;

const STATIC_POSTS: Post[] = Object.entries(BLOG_ARTICLES).map(([slug, a], i) => ({
  id: i + 1,
  title: { rendered: a.title },
  excerpt: { rendered: a.description },
  slug,
  date: a.datePublished,
  cover: a.cover,
}));

const CATEGORY_LABELS: Record<string, string> = {
  "uncategorized": "More guides", "uncategorised": "More guides",
  "licensing": "Licensing & buying", "office-guides": "Office",
  "windows-guides": "Windows guides", "b2b": "Business",
  "activation": "Activation & errors", "news": "Windows news",
};
function humanCategory(name: string): string {
  const key = name.trim().toLowerCase();
  if (CATEGORY_LABELS[key]) return CATEGORY_LABELS[key];
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// Cover fallback differentiation: a specific subtopic label (not the same
// "Windows guides" on every card) + one of four blue tints picked by slug
// hash, so no-image cards read as distinct covers. Text stays ink-900 (AA).
const COVER_LABELS: Array<[RegExp, string]> = [
  [/ai-news|microsoft-ai/i, "Windows & AI news"],
  [/error|0x[0-9a-f]{4}|slmgr|watermark|not-activated/i, "Activation errors"],
  [/office-2021|office2021/i, "Office 2021"],
  [/office-2019|office2019/i, "Office 2019"],
  [/office/i, "Office guides"],
  [/iot|ltsc/i, "IoT & LTSC"],
  [/sql/i, "SQL Server"],
  [/server/i, "Windows Server"],
  [/hyper-v|virtual/i, "Virtual machines"],
  [/esu/i, "Extended Security Updates"],
  [/oem/i, "OEM licensing"],
  [/retail/i, "Retail licensing"],
  [/volume|b2b|bulk/i, "Volume licensing"],
  [/install|iso|download|media-creation/i, "Install & ISO"],
  [/update|upgrade|downgrade/i, "Updates & upgrades"],
  [/windows-11|win-11|win11/i, "Windows 11"],
  [/windows-10|win-10|win10/i, "Windows 10"],
  [/activat/i, "Activation"],
  [/licen[cs]/i, "Licensing"],
];
function coverLabel(p: Post): string {
  const code = (p.slug + " " + stripTags(p.title.rendered)).match(/0x[0-9a-fA-F]{8}/);
  if (code) return code[0];
  if (DAILY_RE.test(p.slug)) return "AI news";
  const hay = p.slug + " " + stripTags(p.title.rendered);
  for (const [re, label] of COVER_LABELS) if (re.test(hay)) return label;
  return topicOf(p);
}
const COVER_TINTS = [
  "radial-gradient(420px circle at 85% 10%, rgba(15,108,189,.20), transparent 62%), linear-gradient(150deg,#EEF5FC,#C9DEF2)",
  "radial-gradient(420px circle at 10% 0%, rgba(15,108,189,.16), transparent 62%), linear-gradient(150deg,#FAF6F0,#EADFCB)",
];
function coverTint(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return COVER_TINTS[h % COVER_TINTS.length];
}

function coverOf(p: Post): string | undefined {
  return p.cover || p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
}

/* R6: a cover that 404s (or is unreachable) swaps to the designed tint
   block instead of leaving naked alt text on pale blue. Alt is
   decorative — the card title directly below names the article. */
function CoverBlock({ p, cover, featured }: { p: Post; cover?: string; featured: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!cover || failed) {
    return (
      <div className="ks-cover-fallback w-full h-full flex flex-col items-start justify-between p-5" style={{ background: coverTint(p.slug) }} aria-hidden="true">
        <span className="text-[13px] font-bold uppercase tracking-[.08em] text-[#0B5AA3]">{topicOf(p)}</span>
        <span className={"font-bold text-[#0A1628] leading-tight " + (/^0x/.test(coverLabel(p)) ? "font-mono text-[26px] tracking-tight" : "text-[26px]")}>{coverLabel(p)}</span>
        <span className="self-end text-[13.5px] font-medium text-[#33475E]">{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>
    );
  }
  return (
    <img
      src={cover}
      alt=""
      loading={featured ? "eager" : "lazy"}
      fetchPriority={featured ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={"ks-cover-img w-full h-full transition-transform duration-300 group-hover:scale-[1.03] " + (featured ? "ks-cover-contain" : "object-cover object-top")}
    />
  );
}

/* Excerpt ends at a sentence or word boundary, never mid-word. */
function excerptOf(p: Post): string {
  const raw = stripTags(p.excerpt.rendered).trim();
  if (raw.length <= 105) return raw;
  const cut = raw.slice(0, 105);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentence > 55) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

export default function BlogPage() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<Post[]>(STATIC_POSTS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName || "")) {
        e.preventDefault(); searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  // /blog list freshness (2026-12-09): the bundled catalog is the initial
  // paint and the fallback — the posts API refreshes it on mount so new
  // articles appear without a rebuild. Pagination + cover pick mirror
  // scripts/seo/generate-seo-data.mjs. Any failure, timeout, or empty
  // result silently keeps the static list; the page never blanks.
  useEffect(() => {
    (async () => {
      try {
        // Inside try: on a browser without AbortSignal.timeout this throws
        // and is caught below, leaving the static list in place.
        const signal = AbortSignal.timeout(5000);
        const FIELDS = "id,slug,title,excerpt,date,featured_media,categories";
        const base = api(
          "/wp-json/wp/v2/posts?per_page=100&status=publish&orderby=date&order=desc&_fields=" +
            FIELDS
        );
        const all: any[] = [];
        for (let page = 1; page <= 5; page++) {
          const res = await fetch(base + "&page=" + page, { signal });
          if (!res.ok) break;
          const items = await res.json();
          if (!Array.isArray(items) || items.length === 0) break;
          all.push(...items);
          if (items.length < 100) break;
        }
        if (!all.length) return;
        // Card-size covers, same pick as generate-seo-data.mjs; fall back to
        // the static catalog's cover for posts the media batch does not cover.
        const staticCover = new Map(STATIC_POSTS.map((p) => [p.slug, p.cover]));
        const ids = [...new Set(all.map((p) => p.featured_media).filter(Boolean))];
        const covers = new Map<number, string>();
        if (ids.length) {
          const mres = await fetch(
            api(
              "/wp-json/wp/v2/media?per_page=100&include=" +
                ids.join(",") +
                "&_fields=id,source_url,media_details"
            ),
            { signal }
          );
          if (mres.ok) {
            for (const m of await mres.json()) {
              const sizes = m.media_details?.sizes || {};
              const pick =
                sizes.medium_large?.source_url || sizes.large?.source_url || m.source_url;
              if (pick) covers.set(m.id, pick);
            }
          }
        }
        // Category names from wp-json; ids alone are useless in the UI.
        // Any failure leaves categories empty and the keyword-group
        // fallback below takes over.
        const catNames = new Map<number, string>();
        try {
          const cres = await fetch(
            api("/wp-json/wp/v2/categories?per_page=100&_fields=id,name,count"),
            { signal }
          );
          if (cres.ok) {
            for (const c of await cres.json()) {
              if (c && c.id && c.name && c.count > 0) catNames.set(c.id, stripTags(String(c.name)));
            }
          }
        } catch {
          // Keyword fallback handles it.
        }
        const fresh: Post[] = all.map((p) => ({
          id: p.id,
          title: { rendered: p.title?.rendered || p.slug },
          excerpt: { rendered: p.excerpt?.rendered || "" },
          slug: p.slug,
          date: p.date,
          cover: covers.get(p.featured_media) || staticCover.get(p.slug),
          categories: Array.isArray(p.categories)
            ? p.categories.map((id: number) => catNames.get(id)).filter(Boolean)
            : [],
        }));
        if (fresh.length) setPosts(fresh);
      } catch {
        // Silent fallback to the static list.
      }
    })();
  }, []);

  const subscribe = (e: any) => {
    e.preventDefault();
    if (!email) return;
    pushEvent("lead", { form_name: "blog_newsletter", email_present: true });
    fetch(api("/api/consumer/newsletter"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
      .then((r) => r.json())
      .then((d) => {
        setNewsStatus(d.message || "Subscribed!");
        setEmail("");
      })
      .catch(() => setNewsStatus("Error. Please try again."));
  };

  // Real wp-json categories when the API supplied names; otherwise
  // title/slug keyword groups, labelled as topics in the UI.
  const hasRealCategories = useMemo(
    () => posts.some((p) => p.categories && p.categories.length > 0),
    [posts]
  );
  const categoryOf = (p: Post): string[] =>
    hasRealCategories ? (p.categories && p.categories.length ? p.categories.map(humanCategory) : ["More guides"]) : [topicOf(p)];
  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      if (!p.slug) continue;
      for (const c of categoryOf(p)) counts.set(c, (counts.get(c) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posts, hasRealCategories]);

  const filtered = useMemo(() => {
    // Posts without a slug (e.g. untranslated polylang copies) would render
    // /blog/null links that crawlers keep hitting; drop them at the source.
    let list = posts.filter((p) => !!p.slug);
    if (category !== "All") list = list.filter((p) => categoryOf(p).includes(category));
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) =>
      (p.title.rendered + " " + stripTags(p.excerpt.rendered)).toLowerCase().includes(q)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posts, query, category, hasRealCategories]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pagePosts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <div className="ks-glow border-b border-[#D5E0EC]"><div className="ks-container pt-8 pb-2 sm:pt-12 lg:grid lg:grid-cols-[1fr_340px] lg:gap-14 lg:items-start"><div className="min-w-0">
        <p className="ks-eyebrow ks-eyebrow-ink mb-3">Guides &amp; News</p>
        <h1 className="ks-h1 font-bold mb-3">{t("blog.title")}</h1>
        <Verdict sub="Activation fixes, licence comparisons, buying notes — from real customer questions.">Find the guide that matches what your screen is showing</Verdict>
<p className="text-sm text-[#41546B] mb-4">{posts.length} {t("blog.articles", "articles")} · read the code → confirm the edition → touch the key.{posts[0]?.date ? " Latest guide: " + new Date(posts[0].date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + "." : ""}</p>

        {/* Search */}
        <div className="relative max-w-xl mb-4">
          <svg aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-[#46586E]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder={t("blog.search", "Search by title or keyword...")}
          className="w-full rounded-xl border border-[#C9D6E4] bg-white pl-11 pr-12 min-h-[52px] text-base placeholder:text-[#5B6B7F] focus:border-[#0F6CBD] focus:outline-none focus:ring-[3px] focus:ring-[#0F6CBD]/15"
        />
          <kbd aria-hidden="true" className="hidden sm:flex absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center rounded-md border border-[#D5E0EC] bg-[#F6F9FC] text-[13px] font-semibold text-[#46586E]">/</kbd>
        </div>

        <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-3 max-w-xl overflow-x-auto ks-fade-x ks-no-scrollbar pb-1" role="group" aria-label={hasRealCategories ? "Filter by category" : "Filter by topic"}>
          <span className="text-sm font-semibold text-[#41546B] mr-1">{hasRealCategories ? "Category:" : "Topic:"}</span>
          {["All", ...categoryOptions.map(([name]) => name)].map((name) => {
            const count = name === "All" ? posts.filter((p) => !!p.slug).length : (categoryOptions.find(([n]) => n === name)?.[1] || 0);
            const active = category === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => { setCategory(name); setPage(1); }}
                className={"r9-topic flex-none whitespace-nowrap text-[14px] font-semibold transition min-h-[44px] " + (active ? "r9-topic-on" : "")}
              >
                {name} <span className="font-medium opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-[#41546B] pb-6 lg:pb-10" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          {category !== "All" ? " in " + category : ""}
          {query.trim() ? ' matching "' + query.trim() + '"' : ""}
          {pageCount > 1 ? " — page " + safePage + " of " + pageCount : ""}
        </p>
      </div>
      <aside className="hidden lg:block ks-card bg-white p-6 mb-10" aria-label="Start here">
        <p className="ks-eyebrow mb-3">Start here</p>
        <ul className="space-y-3.5 text-[15px] leading-relaxed text-[#33475E]">
          <li><Link to="/blog/windows-activation-guides" className="font-semibold text-[#0B5AA3] underline underline-offset-2">Activation guides hub</Link> — by error code and problem type.</li>
          <li><Link to="/tools/error-code-lookup" className="font-semibold text-[#0B5AA3] underline underline-offset-2">Error code lookup</Link> — the code on your screen, explained.</li>
          <li><Link to="/tools/license-chooser" className="font-semibold text-[#0B5AA3] underline underline-offset-2">Which licence type fits?</Link> — three questions about the machine and how it will be used.</li>
        </ul>
      </aside>
      </div></div>
      <AtlasStrip />
      <div className="ks-container pt-8">
        <EntryCards items={[
          ["warn", "Error code on screen", "0xC004… → meaning + next step", "/tools/error-code-lookup"],
          ["swap", "Edition mismatch", "Home key, Pro install (or reverse)", "/blog/windows-activation-guides"],
          ["mail", "Wrong account", "Key redeemed where you cannot reach it", "/support"],
          ["key", "Which licence fits?", "Three questions about binding and transfer", "/tools/license-chooser"],
        ]} />
      </div>
      <div className="ks-container py-8 sm:py-10">

        {filtered.length === 0 ? (
          <div className="ks-empty">
            <h2>No guides match</h2>
            <p>{t("blog.empty")}</p>
            <button type="button" onClick={() => { setQuery(""); setCategory("All"); setPage(1); }} className="ks-btn-secondary min-h-[48px] text-sm">Clear search and filters</button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pagePosts.map((p, i) => {
              const cover = coverOf(p);
              const isDaily = DAILY_RE.test(p.slug);
              const title = stripTags(p.title.rendered);
              return (<>
                {i === 6 && safePage === 1 && (
                  <div key="tools-break" className="ks-band-dark ks-spotlight sm:col-span-2 lg:col-span-3 px-6 py-7 sm:px-8 flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="min-w-0">
                      <p className="ks-eyebrow mb-2" style={{color:"#9CC3E5"}}>Before the next guide</p>
                      <p className="text-xl font-bold leading-snug">Have the error code in front of you?</p>
                      <p className="text-[15px] leading-relaxed text-[#D7E3F0] mt-1">Meaning + next step, before you buy anything.</p>
                    </div>
                    <Link to="/tools/error-code-lookup" className="sm:ml-auto flex-none inline-flex min-h-[48px] items-center gap-2 bg-white text-[#0A1628] px-6 rounded-full font-semibold text-[15px] no-underline hover:bg-[#EAF2FA] transition">Look up a code <span className="ks-arrow" aria-hidden="true">→</span></Link>
                  </div>
                )}
                <Link
                  key={p.id}
                  to={"/blog/" + p.slug}
                  className={"ks-card group overflow-hidden flex flex-col " + (i === 0 && safePage === 1 ? "lg:col-span-2 lg:grid lg:grid-cols-2" : "")}
                >
                  <div className={"overflow-hidden bg-[#EEF5FC] " + (i === 0 && safePage === 1 ? "aspect-[2/1] lg:aspect-auto lg:min-h-[280px]" : "aspect-[2/1]")}>
                    <CoverBlock p={p} cover={cover} featured={i === 0 && safePage === 1} />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="ks-chip">
                        {isDaily ? "Windows AI News" : categoryOf(p)[0]}
                      </span>
                      <span className="text-[13.5px] font-medium text-[#33475E]">
                        {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <h2 className="text-[19px] font-bold leading-[1.35] mb-2 text-[#0A1628] group-hover:text-[#0B5AA3] transition-colors line-clamp-2">
                      {title}
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-[#41546B] mb-4 line-clamp-2">
                      {excerptOf(p)}
                    </p>
                    <span className="mt-auto text-sm font-semibold text-[#0B5AA3]">Read the guide <span className="ks-arrow" aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </>);
            })}
          </div>
        )}

        {pageCount > 1 && (
          <nav className="flex flex-wrap items-center justify-center gap-2 mt-10" aria-label="Blog pages">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="px-5 py-2 rounded-full text-[15px] font-semibold border border-[#D5E0EC] bg-white disabled:opacity-40 min-h-[48px]"
            >
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1)
              .filter((n) => n === 1 || n === pageCount || Math.abs(n - safePage) <= 2)
              .map((n, idx, arr) => (
                <span key={n} className="flex items-center gap-2">
                  {idx > 0 && arr[idx - 1] !== n - 1 && <span className="text-[#5B6B7F]">…</span>}
                  <button
                    type="button"
                    aria-current={n === safePage ? "page" : undefined}
                    onClick={() => setPage(n)}
                    className={"w-12 h-12 rounded-full text-[15px] font-semibold border " + (n === safePage ? "bg-[#1E3A5F] text-white border-[#1E3A5F]" : "bg-white border-[#e8e8ed] hover:border-[#1E3A5F]/50")}
                  >
                    {n}
                  </button>
                </span>
              ))}
            <button
              type="button"
              disabled={safePage >= pageCount}
              onClick={() => setPage(safePage + 1)}
              className="px-5 py-2 rounded-full text-[15px] font-semibold border border-[#D5E0EC] bg-white disabled:opacity-40 min-h-[48px]"
            >
              Next
            </button>
          </nav>
        )}

        <section aria-labelledby="blog-tail-heading" className="mt-16 ks-band-dark ks-spotlight px-6 py-10 sm:px-10"><div className="ks-cta-grid"><div>
          <p className="ks-eyebrow mb-3" style={{color:"#9CC3E5"}}>Keep the dates straight</p>
          <CropPlate glyph="24h" label="Guides on a clock" rows={[["Checked","Dates and support horizons stated."],["Answered","Support replies within 24 hours."],["Honest","Buy only if the guide says you need to."]]} /><SnapRail title="How to use a guide" items={[["Symptom","Start from the code on screen."],["Fix","Steps in order, no detours."],["Dates","Check the support horizon."],["Decision","Binding rule before price."]]} /><TimeScale /><RouteTrack title="READING ROUTE" stations={[["Find the symptom","error code or edition name"],["Read the fix","steps in order, no detours"],["Check the dates","support horizons stated"],["Buy only if needed","binding rule before price"]]} />
          <h2 id="blog-tail-heading" className="text-[26px] sm:text-[32px] font-bold leading-[1.15] mb-3 max-w-2xl">Licence dates and guide updates, occasionally</h2>
          <p className="text-[15.5px] leading-relaxed text-[#D7E3F0] mb-7 max-w-[62ch]">One email when something material changes. No weekly noise.</p>
          <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <label className="sr-only" htmlFor="blog-newsletter-email">Email address</label>
            <input id="blog-newsletter-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com"
              className="flex-1 min-w-0 min-h-[52px] rounded-full border border-white/30 bg-white/10 px-5 text-base text-white placeholder:text-white/70 focus:outline-none focus:border-[#9CC3E5]" />
            <button type="submit" className="min-h-[52px] px-7 rounded-full bg-white text-[#0A1628] font-semibold text-[15.5px] hover:bg-[#EAF2FA] transition">Subscribe</button>
          </form>
          {newsStatus && <p className="text-sm text-[#B9CBE0] mt-3" role="status">{newsStatus}</p>}
          </div>
          <div className="ks-cta-aside" aria-label="Start from the symptom">
            {[["Symptom","Activation guides hub","/blog/windows-activation-guides"],["Code","Error code lookup","/tools/error-code-lookup"],["Licence","Which type fits?","/tools/license-chooser"],["Catalog","All products, by machine","/products"]].map(([k,v,to]) => (
              <Link key={to} to={to} className="ks-cta-row"><span className="k">{k}</span><span className="v">{v}</span></Link>
            ))}
          </div>
          </div>
        </section>
      </div>
    </div>
  );
}
