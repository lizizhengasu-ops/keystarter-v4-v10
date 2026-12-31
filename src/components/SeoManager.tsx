import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products";
import { DEFAULT_OG_IMAGE, PRODUCT_OG_IMAGES } from "../data/product-og-images";
// Type-only: BLOG_ARTICLES (~88KB) is dynamically imported on /blog/<slug>
// routes only (2026-12-31 JS split) so it stays out of the index chunk.
import type { BlogArticle } from "../data/blog-articles";
import { EDGE_PRODUCT_META, EDGE_BLOG_INDEX, EDGE_PRODUCTS_INDEX } from "../data/seo-edge";
import { SITE as SITE_CONFIG } from "../site-config";
import { SITE_FAQS, B2B_FAQS, RESELLER_FAQS, GENERIC_FAQS, FAQ_BY_SERIES } from "../data/faq";
import { HOME_FAQS } from "../data/home-faqs";
import { CONTENT_UPDATED } from "../data/content-meta";
import { FAQ_SERIES_MAP } from "../data/product-comparison";
import type { FAQItem } from "../data/faq";

const SITE = SITE_CONFIG.canonicalOrigin;
const SITE_NAME = SITE_CONFIG.siteName;
const FALLBACK_TITLE = SITE_CONFIG.defaultTitle;
const FALLBACK_DESC = SITE_CONFIG.defaultDesc;

interface PageMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<string, PageMeta> = {
  "/": { title: FALLBACK_TITLE, description: FALLBACK_DESC },
  "/product-category/windows": {
    title: "Windows License Keys — Windows 10 & 11 OEM | KeyStarter",
    description: "Windows 10 and 11 OEM licence keys: Home, Pro and direct-order editions, bound to one motherboard. Key by email after payment.",
  },
  "/product-category/office": {
    title: "Office License Key — 2019 & 2021 Pro Plus | KeyStarter",
    description: "Office 2019 and 2021 Professional Plus perpetual keys for one Windows PC each. No subscription; 14-day replace-or-refund window.",
  },
  "/product-category/server-sql": {
    title: "Server SQL License Key — Windows Server & SQL Server | KeyStarter",
    description: "Server SQL license key options: Windows Server 2019, 2022 and 2025 plus SQL Server runtime keys, CAL and core licensing guidance, volume pricing and email delivery.",
  },
  "/product-category/iot-enterprise": {
    title: "IoT Enterprise License Key — Windows LTSC Editions | KeyStarter",
    description: "Buy an IoT Enterprise license key: Windows 10 and 11 LTSC in Entry, Value and High-End tiers, 10-year lifecycle support, email delivery and volume pricing.",
  },
  "/products": {
    title: "Microsoft Product Keys — Windows, Office, IoT & Server | KeyStarter",
    description:
      "Microsoft product keys for Windows 11/10, Office 2019/2021, IoT Enterprise and Server/SQL. Licence type and binding rule stated per product.",
  },
  "/blog": {
    title: "Blog — KeyStarter",
    description:
      "Guides and updates from KeyStarter about Windows, Office and software licensing.",
  },
  "/compare/oem-vs-retail": {
    title: "OEM vs Retail Windows License | KeyStarter",
    description:
      "OEM vs Retail Windows licenses compared: transfer rights, hardware binding, support and price, so you can pick the right license type before buying.",
  },
  "/compare/windows-11-pro-vs-home": {
    title: "Windows 11 Pro vs Home Compared | KeyStarter",
    description:
      "Windows 11 Pro vs Home compared: BitLocker, Remote Desktop, domain join, RAM limits (Home 128GB, Pro 2TB) and which edition fits your PC or business.",
  },
  "/compare/windows-iot-enterprise-vs-windows-11-pro": {
    title: "Windows IoT Enterprise vs 11 Pro | KeyStarter",
    description:
      "Windows IoT Enterprise vs Windows 11 Pro: LTSC lifecycle, per-device licensing, fixed-purpose use and when IoT Enterprise is the right choice.",
  },
  "/links": {
    title: "Quick Links — KeyStarter",
    description:
      "Shop best sellers, read the blog, subscribe for updates and request a B2B quote at KeyStarter.",
  },
  "/tools": { title: "Microsoft Licensing Tools — Error Codes, Licence Chooser, ESU Check | KeyStarter", description: "Free in-browser tools: activation error code lookup, OEM vs Retail vs Volume licence chooser, and a Windows 10 ESU eligibility check. No email required." },
  "/tools/error-code-lookup": { title: "Windows Activation Error Code Lookup (0xC004F074 & More) | KeyStarter", description: "Type an activation error code such as 0xC004F074, 0xC004C003 or 0xC004F034 and get what it means, the next step, and what will not fix it." },
  "/tools/license-chooser": { title: "OEM vs Retail vs Volume — Which Licence Type Fits? | KeyStarter", description: "Three questions on PC count, motherboard changes and licence transfer, answered straight: OEM, Retail, or a volume route — including when the answer is not ours to sell." },
  "/tools/esu-checker": { title: "Windows 10 ESU Eligibility Check | KeyStarter", description: "Windows 10 support ended 14 October 2025. Check whether consumer ESU (to 12 October 2027), commercial ESU, a Windows 11 upgrade or a new PC is your route." },
  "/microsoft-licensing-rules": { title: "Microsoft Licensing & Support Rules Tracker — ESU, 26H1/26H2, Secure Boot | KeyStarter", description: "Tracked dates with status and official Microsoft sources: Windows 10 ESU, Windows 11 26H1 and 26H2, Secure Boot certificate expiry, Office and Windows Server end of support." },
  "/b2b/how-it-works": { title: "How B2B Ordering Works — Inquiry to Delivery in Five Steps | KeyStarter", description: "Inquiry, written quote usually within one business day, confirmation, email delivery, 14-day replace-or-refund. An inquiry starts a conversation; it does not place an order." },
  "/b2b": {
    title: "Volume Licensing for Business | KeyStarter",
    description:
      "Buy Microsoft license keys in volume: genuine Windows, Office, IoT and Server keys for teams of 5 to 5,000+, custom quotes in 24h and VAT invoices.",
  },
  "/resellers": {
    title: "Become a Reseller | Wholesale Microsoft Licence Keys — KeyStarter",
    description:
      "Resell genuine Windows, Office, Server and IoT licence keys with trade pricing confirmed after approval, bulk CSV delivery, official invoices and activation support.",
  },
  "/about": {
    title: "About KeyStarter",
    description:
      "KeyStarter provides genuine Microsoft license keys with instant delivery and lifetime support.",
  },
  "/support": {
    title: "Support Center — Activation, Licensing & Refund Help | KeyStarter",
    description:
      "Get help with Windows, Office, IoT and Server license keys at KeyStarter: activation errors, installation, refunds, invoices and account questions.",
  },
  "/faq": {
    title: "FAQ — License Keys, Delivery & Refunds | KeyStarter",
    description:
      "Answers about KeyStarter license keys: delivery time, activation, OEM vs Retail, refunds within 14 days, VAT invoices and volume orders for business.",
  },
  "/black-friday": {
    title: "Black Friday 2026 — Microsoft Key Deals, Early Access | KeyStarter",
    description:
      "Join the Black Friday 2026 early-access list: genuine Windows and Office license keys at Black Friday prices, instant email delivery and a 14-day refund guarantee.",
  },
  "/deals": {
    title: "Microsoft Key Deals & Coupons | KeyStarter",
    description:
      "Live coupon codes and bundle deals on genuine Microsoft license keys: coupon offers for first and larger orders, bundle packs, instant email delivery. Discounts shown at checkout.",
  },
  "/contact": {
    title: "Contact — KeyStarter",
    description: "Contact KeyStarter support for order and licensing questions.",
  },
  "/account": {
    title: "My Account — KeyStarter",
    description: "Manage your KeyStarter orders and licenses.",
  },
  "/cart": {
    title: "Cart — KeyStarter",
    description: "Review your KeyStarter cart and check out securely.",
  },
  "/privacy": {
    title: "Privacy Policy — How KeyStarter Protects Your Data",
    description:
      "How KeyStarter collects, uses and protects personal data: order data, analytics, cookies and your GDPR/CCPA rights.",
  },
  "/terms": {
    title: "Terms of Service — KeyStarter Software Licensing",
    description:
      "The terms governing purchases and use of Microsoft license keys delivered by KeyStarter, including licensing scope and delivery.",
  },
  "/refund": {
    title: "14-Day Refund Policy — KeyStarter License Keys",
    description:
      "Keys that fail to activate through no fault of the buyer are replaced or refunded within 14 days. See the full policy and process.",
  },
  "/cookies": {
    title: "Cookie Policy — How KeyStarter Uses Cookies & Tracking",
    description: "How KeyStarter uses essential, analytics and third-party cookies, and how to manage your cookie choices.",
  },
  "/disclaimer": {
    title: "Disclaimer — KeyStarter",
    description: "Legal disclaimer for KeyStarter product listings and services.",
  },
  "/licensing": {
    title: "Licensing Information — KeyStarter",
    description:
      "Licensing details for Windows, Office, IoT and Server products at KeyStarter.",
  },
  "/changelog": {
    title: "Product Changelog — KeyStarter Platform Updates",
    description: "Recent updates and improvements to the KeyStarter website.",
  },
  "/downloads": {
    title: "Downloads & Delivery — KeyStarter",
    description:
      "Official Microsoft installers and delivery instructions for your Windows, Office, Server and SQL licenses.",
  },
};

const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found — KeyStarter",
  description: FALLBACK_DESC,
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(nodes: object | object[] | null) {
  // SPA owns #seo-jsonld. Worker-injected blocks (no id) carry live WP data:
  // ABSORB their BlogPosting/FAQPage into the rebuilt graph (worker data wins
  // - it has real dateModified), drop the rest, then rebuild as one owner
  // block. Pitfall 26 fix: this stops hydration from stripping the worker's
  // FAQPage on blog articles (crawler view and browser view now agree).
  const absorbed: Record<string, object> = {};
  document.head
    .querySelectorAll('script[type="application/ld+json"]:not(#seo-jsonld)')
    .forEach((el) => {
      try {
        const j = JSON.parse(el.textContent || "") as { "@graph"?: object[] };
        ((j["@graph"] || [j]) as { "@type"?: string }[]).forEach((n) => {
          if (
            n &&
            (n["@type"] === "BlogPosting" ||
              n["@type"] === "FAQPage" ||
              n["@type"] === "BreadcrumbList") &&
            !absorbed[n["@type"]]
          ) {
            absorbed[n["@type"]] = n;
          }
        });
      } catch {
        /* malformed external block - ignore */
      }
      el.remove();
    });
  document.head
    .querySelectorAll("script#seo-jsonld")
    .forEach((el) => el.remove());
  if (!nodes || (Array.isArray(nodes) && nodes.length === 0)) return;
  let list: object[] = Array.isArray(nodes) ? nodes.slice() : [nodes];
  list = list.filter(
    (n) => !absorbed[(n as { "@type"?: string })["@type"] ?? ""]
  );
  list = list.concat(Object.values(absorbed));
  if (list.length === 0) return;
  const payload = { "@context": "https://schema.org", "@graph": list };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "seo-jsonld";
  script.textContent = JSON.stringify(payload);
  document.head.appendChild(script);
}

// Stable entity id so every page references the same Organization node.
const ORG_ID = `${SITE}/#organization`;
const ORG_NODE = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE,
  logo: `${SITE}/keystarter-logo.svg`,
  description:
    "KeyStarter is a third-party reseller of genuine Microsoft Windows, Office, IoT and Server license keys, serving individuals and businesses with instant delivery, volume pricing and compliance support.",
  sameAs: ["https://www.trustpilot.com/review/keys-starter.com"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE_CONFIG.supportEmail,
      availableLanguage: ["English"],
    },
  ],
};
const ORG_JSONLD = ORG_NODE;

const faqNode = (id: string, faqs: FAQItem[], dateModified?: string) => ({
  "@type": "FAQPage",
  "@id": id,
  ...(dateModified ? { dateModified } : {}),
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

const breadcrumbNode = (id: string, items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
});

export default function SeoManager() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);
  // True only on the very first effect run when the edge already injected
  // title/canonical/og — those stay edge-owned; JSON-LD never does.
  const firstRenderEdgeOwned = useRef(false);

  useEffect(() => {
    // Remove the edge-injected sr-only brand/product H1 so each page has exactly
    // one visible main H1.
    document
      .querySelectorAll('h1[style*="position:absolute"], h1[style*="left:-9999px"]')
      .forEach((el) => el.remove());
    // Keep the server/edge-injected SEO v2 title/meta/canonical/og, but the SPA
    // is the single owner of structured data: on every route (including the
    // edge-owned first paint) replace all JSON-LD with the current @graph.
    if (firstRender.current) {
      firstRender.current = false;
      if (document.head.querySelector('link[rel="canonical"]')) {
        firstRenderEdgeOwned.current = true;
        // Some deployments do not ship an og:image — never let the page go out
        // without one.
        if (!document.head.querySelector('meta[property="og:image"]')) {
          upsertMeta("property", "og:image", DEFAULT_OG_IMAGE);
        }
        const prodLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
          .map(s => { try { return { s, j: JSON.parse(s.textContent) }; } catch { return null; } })
          .find(x => x && x.j && x.j["@type"] === "Product" && !x.j.image);
        if (prodLd) {
          try {
            const sl = location.pathname.replace(/^.*\/product\//, "").replace(/\/+$/, "");
            prodLd.j.image = PRODUCT_OG_IMAGES[sl] || DEFAULT_OG_IMAGE;
            prodLd.s.textContent = JSON.stringify(prodLd.j);
          } catch { /* leave edge LD untouched */ }
        }
        // fall through to the shared JSON-LD builder below
      }
    }
    const path = pathname.replace(/\/+$/, "") || "/";
    const product =
      path.startsWith("/product/") && path.length > "/product/".length
        ? products.find((p) => p.slug === path.slice("/product/".length))
        : undefined;
    const blogSlug =
      path.startsWith("/blog/") && path.length > "/blog/".length
        ? path.slice("/blog/".length)
        : null;
    // article is undefined on the synchronous pass (fallback meta); on
    // /blog/<slug> the real entry arrives via dynamic import below and
    // re-applies meta + JSON-LD. JSON-LD is only built on the final pass:
    // setJsonLd absorbs worker BlogPosting/FAQPage blocks, and running it
    // twice would drop the absorbed FAQPage on the second pass.
    const applyMeta = (article: BlogArticle | undefined, withJsonLd: boolean) => {
    const meta = product
      ? (EDGE_PRODUCT_META[product.slug] ?? {
          title: `${product.n} — ${SITE_NAME}`,
          description: `${product.d} - ${product.specs.version}, ${product.specs.type}. Instant delivery with lifetime support.`,
        })
      : article
        ? { title: `${article.title} | ${SITE_NAME}`, description: article.description }
        : blogSlug
          ? {
              title: `${blogSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} | ${SITE_NAME}`,
              description: ROUTE_META["/blog"].description,
            }
          : path === "/products"
            ? EDGE_PRODUCTS_INDEX
            : path === "/blog"
              ? EDGE_BLOG_INDEX
              : ROUTE_META[path] ?? NOT_FOUND_META;

    // SPA owns structured data on every route; title/meta/canonical stay
    // edge-owned on the first render when the edge already injected them.
    const edgeOwned = firstRenderEdgeOwned.current;

    if (!edgeOwned) {
      document.title = meta.title;
      upsertMeta("name", "description", meta.description);
      // P1-10: a ?lang= page is a distinct language variant — canonical must be
      // self-referencing WITH the param (worker hreflang cross-links handle the
      // cluster); stripping it told Google every translated view duplicates /.
      const langParam = new URLSearchParams(window.location.search).get("lang");
      setCanonical(langParam ? `${SITE}${path}?lang=${encodeURIComponent(langParam)}` : `${SITE}${path}`);
      upsertMeta("property", "og:title", meta.title);
      upsertMeta("property", "og:description", meta.description);
      upsertMeta("property", "og:url", `${SITE}${path}`);
      upsertMeta("property", "og:type", product ? "product" : article ? "article" : "website");
      upsertMeta("property", "og:site_name", SITE_NAME);
      upsertMeta("name", "twitter:card", "summary");
      upsertMeta("name", "twitter:title", meta.title);
      upsertMeta("name", "twitter:description", meta.description);
      const ogImage = product
        ? PRODUCT_OG_IMAGES[product.slug] || DEFAULT_OG_IMAGE
        : DEFAULT_OG_IMAGE;
      upsertMeta("property", "og:image", ogImage);
      upsertMeta("name", "twitter:image", ogImage);
    }

    let jsonLd: object | object[] | null = null;
    if (path === "/") {
      jsonLd = [
        ORG_NODE,
        {
          "@type": "WebSite",
          "@id": `${SITE}/#website`,
          name: SITE_NAME,
          url: SITE,
          publisher: { "@id": ORG_ID },
        },
        {
          "@type": "WebPage",
          "@id": `${SITE}/#webpage`,
          url: `${SITE}/`,
          name: SITE_NAME,
          isPartOf: { "@id": `${SITE}/#website` },
          dateModified: CONTENT_UPDATED,
        },
        faqNode(`${SITE}/#faq`, HOME_FAQS, CONTENT_UPDATED),
      ];
    } else if (article) {
      jsonLd = {
        "@type": "BlogPosting",
        headline: article.title,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: article.url,
        url: article.url,
      };
    } else if (product) {
      const productFaqs = [
        ...(FAQ_SERIES_MAP[product.slug]
          ? FAQ_BY_SERIES[FAQ_SERIES_MAP[product.slug]] || []
          : []),
        ...GENERIC_FAQS,
      ];
      const productUrl = `${SITE}/product/${product.slug}`;
      jsonLd = [
        {
          "@type": "Product",
          "@id": `${productUrl}#product`,
          name: product.n,
          description: meta.description,
          image: PRODUCT_OG_IMAGES[product.slug] || DEFAULT_OG_IMAGE,
          brand: { "@type": "Brand", name: "Microsoft" },
          category: product.specs.type,
          dateModified: CONTENT_UPDATED,
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            url: productUrl,
            // Price intentionally omitted: WooCommerce is the single source of truth.
          },
        },
        faqNode(`${productUrl}#faq`, productFaqs, CONTENT_UPDATED),
        breadcrumbNode(`${productUrl}#breadcrumb`, [
          { name: "Home", url: `${SITE}/` },
          { name: "Products", url: `${SITE}/products` },
          { name: product.n, url: productUrl },
        ]),
      ];
    } else if (path === "/b2b") {
      jsonLd = [
        {
          "@type": "Service",
          "@id": `${SITE}/b2b#service`,
          name: "Microsoft Licensing for Business",
          serviceType: "Genuine Microsoft license key supply for business",
          description:
            "Genuine Microsoft keys for businesses from 5 to 5,000+ seats: tiered volume pricing from 5 keys, official invoices, PO-based purchasing, wire transfer, CSV key delivery and documentation for your licensing records. Custom quotes within 24 hours.",
          provider: { "@id": ORG_ID },
          areaServed: "Worldwide",
          url: `${SITE}/b2b`,
          dateModified: CONTENT_UPDATED,
        },
        faqNode(`${SITE}/b2b#faq`, B2B_FAQS, CONTENT_UPDATED),
        breadcrumbNode(`${SITE}/b2b#breadcrumb`, [
          { name: "Home", url: `${SITE}/` },
          { name: "Business / B2B Licensing", url: `${SITE}/b2b` },
        ]),
      ];
    } else if (path === "/resellers") {
      jsonLd = [
        {
          "@type": "Service",
          "@id": `${SITE}/resellers#service`,
          name: "KeyStarter Reseller Programme",
          serviceType: "Wholesale Microsoft licence key supply for resellers",
          description:
            "Trade pricing for approved resellers across Windows, Office, Server, SQL and IoT licence keys: bulk orders from 5 to 5,000+ seats, email and CSV delivery, official invoices and 14-day refund or replacement. Pricing confirmed after application review.",
          provider: { "@id": ORG_ID },
          areaServed: "Worldwide",
          url: `${SITE}/resellers`,
          dateModified: CONTENT_UPDATED,
        },
        faqNode(`${SITE}/resellers#faq`, RESELLER_FAQS, CONTENT_UPDATED),
        breadcrumbNode(`${SITE}/resellers#breadcrumb`, [
          { name: "Home", url: `${SITE}/` },
          { name: "Reseller Programme", url: `${SITE}/resellers` },
        ]),
      ];
    } else if (path === "/faq") {
      jsonLd = [faqNode(`${SITE}/faq#faq`, SITE_FAQS, CONTENT_UPDATED)];
    } else if (path.startsWith("/product-category/")) {
      const catSlug = path.slice("/product-category/".length);
      const catNames = {
        windows: "Windows License Keys",
        office: "Office License Keys",
        "server-sql": "Windows Server & SQL License Keys",
        "iot-enterprise": "Windows IoT Enterprise License Keys",
      };
      const catMatch = {
        windows: (sl: string) => /^windows-1[01]-(pro|home)(-official)?$/.test(sl),
        office: (sl: string) => /^office-\d{4}-pro-plus$/.test(sl),
        "server-sql": (sl: string) => /^(win-svr-iot|sql-svr)-/.test(sl),
        "iot-enterprise": (sl: string) => /^win-1[01]-iot-/.test(sl),
      }[catSlug];
      const catName = (catNames as Record<string, string>)[catSlug] || catSlug;
      const catProducts = catMatch ? products.filter((p) => catMatch(p.slug)) : [];
      jsonLd = [
        {
          "@type": "ItemList",
          "@id": `${SITE}${path}#list`,
          name: catName,
          dateModified: CONTENT_UPDATED,
          numberOfItems: catProducts.length,
          itemListElement: catProducts.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE}/product/${p.slug}`,
            name: p.n,
          })),
        },
        breadcrumbNode(`${SITE}${path}#breadcrumb`, [
          { name: "Home", url: `${SITE}/` },
          { name: catName, url: `${SITE}${path}` },
        ]),
      ];
    } else {
      jsonLd = ORG_JSONLD;
    }
    if (withJsonLd) setJsonLd(jsonLd);
    };

    if (!blogSlug) {
      applyMeta(undefined, true);
      return;
    }
    // Fallback meta first (slug-derived title; edge-owned first paint is
    // untouched either way), then the article chunk updates meta/JSON-LD.
    // Import failure keeps the fallback and still builds JSON-LD, matching
    // the old unknown-slug behaviour.
    applyMeta(undefined, false);
    let cancelled = false;
    import("../data/blog-articles")
      .then((m) => {
        if (!cancelled) applyMeta(m.BLOG_ARTICLES[blogSlug], true);
      })
      .catch(() => {
        if (!cancelled) applyMeta(undefined, true);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
