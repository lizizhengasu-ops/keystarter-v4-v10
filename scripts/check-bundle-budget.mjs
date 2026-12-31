// Bundle budget gate (2026-12-31 JS split, Tony approved).
// Runs at the end of `npm run build`; exits 1 when a budget is exceeded
// so eager-import regressions (Home/blog-articles back into index, all
// deai-copy families back into Product) fail the build instead of
// silently shipping. Sizes are gzip level 9 of the emitted chunks.
//
// Thresholds = measured post-split sizes (2026-12-31) + 10% headroom,
// rounded up to the nearest 500 B:
//   index chunk        35,034 B gz -> 39,000
//   Product chunk      27,092 B gz -> 30,000
//   product first-screen JS (worst family = iot):
//     index 35,034 + react-vendor 75,470 + i18n 17,699 + vendor 10,433
//     + Product 27,092 + deai-copy-iot 14,609 + deai-copy-notes 9,130
//     = 189,467 B gz -> 208,500
// Re-measure and re-justify here before raising any threshold.
import fs from "fs";
import path from "path";
import zlib from "zlib";

const assetsDir = path.join("dist", "assets");
const files = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));

function chunkGzip(prefix) {
  const found = files.find((f) => f.startsWith(prefix));
  if (!found) return null;
  const buf = fs.readFileSync(path.join(assetsDir, found));
  return { file: found, raw: buf.length, gz: zlib.gzipSync(buf, { level: 9 }).length };
}

const BUDGETS = {
  index: 39000,
  product: 30000,
  productFirstScreen: 208500,
};

const required = {
  index: "index-",
  react: "react-vendor-",
  i18n: "i18n-",
  vendor: "vendor-",
  product: "Product-",
  notes: "deai-copy-notes-",
};
const families = {
  windows: "deai-copy-windows-",
  office: "deai-copy-office-",
  iot: "deai-copy-iot-",
  server: "deai-copy-server-",
};

let failed = false;
const chunks = {};
for (const [name, prefix] of Object.entries({ ...required, ...families })) {
  chunks[name] = chunkGzip(prefix);
  if (!chunks[name]) {
    console.error(`BUDGET FAIL: chunk ${prefix}*.js missing (code split regressed?)`);
    failed = true;
  }
}

if (!failed) {
  const check = (label, actual, budget) => {
    const ok = actual <= budget;
    console.log(
      `BUDGET ${ok ? "OK  " : "FAIL"} ${label}: ${actual} B gz (limit ${budget})`
    );
    if (!ok) failed = true;
  };

  check("index chunk", chunks.index.gz, BUDGETS.index);
  check("Product chunk", chunks.product.gz, BUDGETS.product);

  // First-screen JS for a product landing, per deai family; the gate
  // applies to the worst family so no single family can bloat unchecked.
  const base =
    chunks.index.gz + chunks.react.gz + chunks.i18n.gz +
    chunks.vendor.gz + chunks.product.gz + chunks.notes.gz;
  let worst = { family: null, total: 0 };
  for (const family of Object.keys(families)) {
    const total = base + chunks[family].gz;
    console.log(`BUDGET INFO product first-screen (${family}): ${total} B gz`);
    if (total > worst.total) worst = { family, total };
  }
  check(
    `product first-screen JS (worst: ${worst.family})`,
    worst.total,
    BUDGETS.productFirstScreen
  );
}

if (failed) {
  console.error("BUDGET FAIL: bundle budget exceeded — see scripts/check-bundle-budget.mjs");
  process.exit(1);
}
console.log("BUDGET PASS");
