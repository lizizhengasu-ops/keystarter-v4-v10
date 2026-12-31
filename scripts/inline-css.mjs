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
// Product pages: preload the slug's deai-copy family chunk + notes chunk
// next to the Product chunk so the copy swap lands before paint settles.
// Family rules mirror deaiFamilyOf() in src/pages/Product.tsx.
const deaiChunks = {
  windows: asset("deai-copy-windows-"),
  office: asset("deai-copy-office-"),
  iot: asset("deai-copy-iot-"),
  server: asset("deai-copy-server-"),
  notes: asset("deai-copy-notes-"),
};
if (routeChunks.length) {
  const map = JSON.stringify(routeChunks);
  const deai = JSON.stringify(deaiChunks);
  const script = `<script>!function(){var p=location.pathname,c=${map},d=${deai};function pre(h){if(!h)return;var l=document.createElement("link");l.rel="modulepreload";l.href=h;document.head.appendChild(l);}for(var i=0;i<c.length;i++){if(c[i][0]?p===c[i][1]:p.indexOf(c[i][1])===0){pre(c[i][2]);if(c[i][1]!=="/")break;}}var m=p.match(/^\\/product\\/([a-z0-9-]+)/);if(m){var s=m[1],f=null;if(/^windows-1[01]-(pro|home)(-official)?$/.test(s))f="windows";else if(/^office-/.test(s)||s==="bundle-win11-office-2021"||s==="windows-11-pro-5pc")f="office";else if(/^win-1[01]-iot-/.test(s))f="iot";else if(/^(win-svr-iot|sql-svr)-/.test(s))f="server";if(f){pre(d[f]);pre(d.notes);}}}();</script>`;
  html = html.replace("</head>", script + "</head>");
  console.log(`CHUNK_PRELOAD ${routeChunks.length} DEAI_PRELOAD ${Object.values(deaiChunks).filter(Boolean).length}`);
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
