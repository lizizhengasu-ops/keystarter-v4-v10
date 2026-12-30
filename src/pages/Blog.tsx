import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { stripTags } from "../utils/html";
import { BLOG_ARTICLES } from "../data/blog-articles";
import { pushEvent } from "../tracking";
import { api } from "../site-config";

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

function coverOf(p: Post): string | undefined {
  return p.cover || p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
}

export default function BlogPage() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<Post[]>(STATIC_POSTS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("");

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
    hasRealCategories ? (p.categories && p.categories.length ? p.categories : ["Uncategorised"]) : [topicOf(p)];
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
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-[#1E3A5F] text-white px-8 py-12 mb-8 shadow-xl">
          <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute right-24 bottom-0 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-center gap-3 mb-4">
            <img src="/keystarter-logo.svg" alt="KeyStarter logo" className="w-8 h-8" />
            <span className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
              KeyStarter Blog
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            {t("blog.title")}
          </h1>
          <p className="text-white/85 max-w-2xl text-lg md:text-xl leading-relaxed mb-1">
            {t("blog.desc")}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-2 text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-300" />
            {posts.length} {t("blog.articles", "articles")}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e8ed] shadow-sm p-5 mb-8 text-sm leading-7 text-[#3a3a3c]">
          <p className="mb-3">Start from the symptom, not the product name. An activation error code, an edition mismatch, a key that redeemed into the wrong account — each has a known sequence of checks, and the guides below are ordered the way support actually works through them: read the code, confirm the edition, then touch the key.</p>
          <p>Licence comparisons sit alongside the fixes because half of all activation trouble is a purchasing decision surfacing late: OEM against Retail, Home against Pro, LTSC against a desktop build. Search by the code on your screen, or filter by topic when the question is which licence to buy rather than why one failed.</p>
        </div>

        {/* Search */}
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder={t("blog.search", "Search by title or keyword...")}
          className="w-full rounded-2xl border border-[#e8e8ed] bg-white px-5 py-3 text-sm shadow-sm placeholder:text-[#a0a0a8] focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#B9C9E2] mb-8"
        />

        <div className="flex flex-wrap items-center gap-2 mb-3" role="group" aria-label={hasRealCategories ? "Filter by category" : "Filter by topic"}>
          <span className="text-xs font-semibold text-[#6e6e73] mr-1">{hasRealCategories ? "Category:" : "Topic:"}</span>
          {["All", ...categoryOptions.map(([name]) => name)].map((name) => {
            const count = name === "All" ? posts.filter((p) => !!p.slug).length : (categoryOptions.find(([n]) => n === name)?.[1] || 0);
            const active = category === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => { setCategory(name); setPage(1); }}
                className={"px-3.5 py-1.5 rounded-full text-xs font-semibold border transition min-h-[36px] " + (active ? "bg-[#1E3A5F] text-white border-[#1E3A5F]" : "bg-white text-[#515154] border-[#e8e8ed] hover:border-[#1E3A5F]/50")}
              >
                {name} ({count})
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#6e6e73] mb-8" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          {category !== "All" ? " in " + category : ""}
          {query.trim() ? ' matching "' + query.trim() + '"' : ""}
          {pageCount > 1 ? " — page " + safePage + " of " + pageCount : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#6e6e73]">{t("blog.empty")}</div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {pagePosts.map((p, i) => {
              const cover = coverOf(p);
              const isDaily = DAILY_RE.test(p.slug);
              const title = stripTags(p.title.rendered);
              return (
                <Link
                  key={p.id}
                  to={"/blog/" + p.slug}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#e8e8ed] shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#B9C9E2] transition-all duration-200"
                >
                  <div className="aspect-video overflow-hidden bg-[#f0f0f2]">
                    {cover ? (
                      <img
                        src={cover}
                        alt={title}
                        loading={i === 0 ? "eager" : "lazy"}
                        fetchPriority={i === 0 ? "high" : "auto"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#c0c0c8] text-xs font-semibold">
                        KeyStarter
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={
                          "text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full " +
                          (isDaily
                            ? "bg-[#1E3A5F] text-white"
                            : "bg-[#f1edfb] text-[#1E3A5F]")
                        }
                      >
                        {isDaily ? "Windows AI News" : categoryOf(p)[0]}
                      </span>
                      <span className="text-xs text-[#6e6e73]">
                        {new Date(p.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold mb-2 text-[#1d1d1f] group-hover:text-[#152A47] transition-colors line-clamp-2">
                      {title}
                    </h2>
                    <p className="text-sm text-[#6e6e73] mb-4 line-clamp-2">
                      {stripTags(p.excerpt.rendered).substring(0, 80)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {pageCount > 1 && (
          <nav className="flex flex-wrap items-center justify-center gap-2 mt-10" aria-label="Blog pages">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-[#e8e8ed] bg-white disabled:opacity-40 min-h-[44px]"
            >
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1)
              .filter((n) => n === 1 || n === pageCount || Math.abs(n - safePage) <= 2)
              .map((n, idx, arr) => (
                <span key={n} className="flex items-center gap-2">
                  {idx > 0 && arr[idx - 1] !== n - 1 && <span className="text-[#a0a0a8]">…</span>}
                  <button
                    type="button"
                    aria-current={n === safePage ? "page" : undefined}
                    onClick={() => setPage(n)}
                    className={"w-11 h-11 rounded-xl text-sm font-semibold border " + (n === safePage ? "bg-[#1E3A5F] text-white border-[#1E3A5F]" : "bg-white border-[#e8e8ed] hover:border-[#1E3A5F]/50")}
                  >
                    {n}
                  </button>
                </span>
              ))}
            <button
              type="button"
              disabled={safePage >= pageCount}
              onClick={() => setPage(safePage + 1)}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-[#e8e8ed] bg-white disabled:opacity-40 min-h-[44px]"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
