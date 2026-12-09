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
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url?: string }> };
};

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
        const FIELDS = "id,slug,title,excerpt,date,featured_media";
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
        const fresh: Post[] = all.map((p) => ({
          id: p.id,
          title: { rendered: p.title?.rendered || p.slug },
          excerpt: { rendered: p.excerpt?.rendered || "" },
          slug: p.slug,
          date: p.date,
          cover: covers.get(p.featured_media) || staticCover.get(p.slug),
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

  const filtered = useMemo(() => {
    // Posts without a slug (e.g. untranslated polylang copies) would render
    // /blog/null links that crawlers keep hitting; drop them at the source.
    const list = posts.filter((p) => !!p.slug);
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) =>
      (p.title.rendered + " " + stripTags(p.excerpt.rendered)).toLowerCase().includes(q)
    );
  }, [posts, query]);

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

        {/* Search */}
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("blog.search", "Search by title or keyword...")}
          className="w-full rounded-2xl border border-[#e8e8ed] bg-white px-5 py-3 text-sm shadow-sm placeholder:text-[#a0a0a8] focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#B9C9E2] mb-8"
        />

        <div className="bg-white rounded-2xl border border-[#e8e8ed] shadow-sm p-5 mb-8">
          <h2 className="text-base font-bold mb-1">{t("footer.stay_updated", "Stay Updated")}</h2>
          <p className="text-xs text-[#6e6e73] mb-4">{t("footer.newsletter", "Get Windows and Microsoft AI news in your inbox.")}</p>
          <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
              placeholder={t("footer.email_placeholder", "Your email address")}
              className="flex-1 px-4 py-3 rounded-xl border border-[#e8e8ed] text-sm min-h-[44px] focus:outline-none focus:border-[#1E3A5F]"
            />
            <button type="submit" className="bg-[#1E3A5F] hover:bg-[#152A47] text-white font-semibold px-6 py-3 rounded-xl text-sm min-h-[44px] transition cursor-pointer">
              {t("footer.subscribe", "Subscribe")}
            </button>
          </form>
          {newsStatus && <p className="text-xs text-green-600 mt-3">{newsStatus}</p>}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#6e6e73]">{t("blog.empty")}</div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map((p, i) => {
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
                        {isDaily ? "Windows AI News" : "Windows Guide"}
                      </span>
                      <span className="text-xs text-[#6e6e73]">
                        {new Date(p.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold mb-2 text-[#1d1d1f] group-hover:text-[#152A47] transition-colors line-clamp-2">
                      {title}
                    </h2>
                    <p className="text-sm text-[#6e6e73] mb-4 line-clamp-2">
                      {stripTags(p.excerpt.rendered).substring(0, 140)}
                    </p>
                    <span className="text-sm text-[#1E3A5F] font-semibold group-hover:underline">
                      {t("blog.read_more")} &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
