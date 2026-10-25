import DOMPurify from "dompurify";

// WP REST returns title.rendered / excerpt.rendered with HTML entities
// (e.g. "&#038;"); stripTags output is used as React text nodes, so decode them.
function decodeEntities(text: string): string {
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
}

export function stripTags(html: string): string {
  return decodeEntities(
    String(html || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

// img width/height are the CLS defense line (2026-10-25 dispatch §9: crawler
// snapshots keep the attributes but client-side rendering used to strip them,
// imgs_missing_dims=3). They are only safe as plain digits, so they are
// allowlisted here and then validated by the hook below: dropped on any tag
// other than <img> and dropped when the value is not 1-5 digits — no XSS
// surface (attributes cannot carry URLs/handlers, only measured lengths).
DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.nodeType !== 1) return; // elements only
  const el = node as Element;
  for (const attr of ["width", "height"]) {
    if (!el.hasAttribute(attr)) continue;
    if (el.tagName !== "IMG" || !/^\d{1,5}$/.test(el.getAttribute(attr) || "")) {
      el.removeAttribute(attr);
    }
  }
});

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(String(html || ""), {
    ALLOWED_TAGS: [
      "h2", "h3", "h4", "h5", "h6", "p", "div", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td",
      "a", "img", "strong", "em", "br", "blockquote", "code", "pre", "span",
      "details", "summary", "figure", "figcaption",
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "target", "rel", "colspan", "rowspan", "style", "id", "class", "open", "width", "height"],
  });
}
