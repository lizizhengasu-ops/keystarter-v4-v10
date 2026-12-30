// Per-site runtime configuration. Main site = empty (src/site-config.ts defaults apply).
// Matrix deploy pipeline REPLACES this file per site with that site's config.
// Prices are display anchors only; checkout prices always come from WooCommerce.
window.__SITE_CONFIG__ = {
  priceAnchors: {} // no hardcoded display prices (G4, Tony 2026-12-30); was-prices come from Woo regular_price
};
