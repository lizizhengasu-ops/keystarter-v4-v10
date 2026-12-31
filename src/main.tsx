import { createRoot } from "react-dom/client"
import "./index.css"
import "./i18n"
import "./tracking"
import App from "./MainApp.tsx"

// Snapshot LCP consistency (2026-12-31): on product pages the prerendered
// snapshot's lead paragraph is the LCP element. React's first render used to
// replace it with fallback copy, then swap the deai lead back in when its
// chunk resolved — that second paint became the LCP (PSI mobile 4.7s sim).
// Capture the snapshot lead + review count before React wipes the DOM so
// Product's first frame renders the identical block; the later deai swap is
// then same-node/same-text and does not repaint.
try {
  const m = location.pathname.match(/^\/product\/([a-z0-9-]+)/);
  if (m) {
    const p = document.querySelector("div.mb-6.min-h-\\[76px\\] > p");
    const lead = p?.textContent?.trim();
    let reviews: string | undefined;
    document.querySelectorAll("p").forEach((el) => {
      if (!reviews && el.textContent?.includes("buyer reviews below")) {
        reviews = el.querySelector("strong")?.textContent?.trim() || undefined;
      }
    });
    if ((lead && lead.length > 40) || reviews) {
      (window as unknown as Record<string, unknown>).__ksSnapshotProduct = {
        slug: m[1],
        lead: lead && lead.length > 40 ? lead : undefined,
        reviews,
      };
    }
  }
} catch {
  // Snapshot capture is best-effort; fallback copy still renders.
}

const startApp = () => {
  createRoot(document.getElementById("root")!).render(<App />);
};

// Let the SSR hero paint before React takes over; this keeps the first LCP
// candidate visible instead of being replaced before the browser paints it.
setTimeout(startApp, 150);
