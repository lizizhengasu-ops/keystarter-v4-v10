import fs from "fs";
import path from "path";

const dir = "dist";
const htmlPath = path.join(dir, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
const links = Array.from(html.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+\.css)">/g));
for (const m of links) {
  const file = path.join(dir, m[1].replace(/^\//, ""));
  if (fs.existsSync(file)) {
    const css = fs.readFileSync(file, "utf8");
    html = html.replace(m[0], `<style>\n${css}\n</style>`);
  }
}

const asset = (name) => {
  const found = fs.readdirSync(path.join(dir, "assets")).find((f) => f.startsWith(name) && f.endsWith(".js"));
  return found ? `/assets/${found}` : "";
};
// Route chunk preloads (2026-12-31 JS split). Entries are
// [exactOnly, path, chunkFile]: "/" MUST be exact-only, as a prefix it
// would match every route. Home also sync-imports the shared
// blog-articles chunk, so preload it alongside on "/" to avoid a
// waterfall; other routes never download it.
const routeChunks = [
  [1, "/", asset("Home-")],
  [1, "/", asset("blog-articles-")],
  [0, "/product-category/", asset("CategoryLanding-")],
  [0, "/product/", asset("Product-")],
  [0, "/products", asset("Store-")],
  [0, "/blog/", asset("BlogArticle-")],
  [0, "/blog", asset("Blog-")],
  [0, "/b2b", asset("B2b-")],
].filter(([, , f]) => f);
// 2026-12-31 LCP: deai-copy/notes chunks are NOT preloaded anymore. The
// lead paragraph (LCP element) renders snapshot-consistently on first frame
// (main.tsx capture), so deai only feeds below-fold copy and loads from
// Product module eval without competing for critical bandwidth.
if (routeChunks.length) {
  const map = JSON.stringify(routeChunks);
  const script = `<script>!function(){var p=location.pathname,c=${map};function pre(h){if(!h)return;var l=document.createElement("link");l.rel="modulepreload";l.href=h;document.head.appendChild(l);}for(var i=0;i<c.length;i++){if(c[i][0]?p===c[i][1]:p.indexOf(c[i][1])===0){pre(c[i][2]);if(c[i][1]!=="/")break;}}}();</script>`;
  html = html.replace("</head>", script + "</head>");
  console.log(`CHUNK_PRELOAD ${routeChunks.length}`);
}

fs.writeFileSync(htmlPath, html);
console.log(`INLINE_CSS ${links.length}`);

const inlineRe = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g;
let sm, si = 0;
while ((sm = inlineRe.exec(html))) {
  si++;
  try {
    new Function(sm[1]);
  } catch (e) {
    throw new Error(`Inline script ${si} syntax error: ${e.message}`);
  }
}
console.log(`INLINE_SCRIPTS ${si}`);
