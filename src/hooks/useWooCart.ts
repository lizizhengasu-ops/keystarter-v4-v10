// useWooCart.ts - Dual-sync cart: local state + WooCommerce
// Reads from Store API (GET, no nonce needed)
// Writes via cart-sync.php (our endpoint, no nonce needed)
import { useState, useCallback, useRef } from "react";
import { WC_IDS } from "../data/woo-ids";
import { pushEvent } from "../tracking";
import { api } from "../site-config";

const CART_KEY = "ks_cart_v5";
const API = api("/wp-json/wc/store/v1/cart");
const SYNC = api("/cart-sync.php");
const ID_TO_SLUG = Object.fromEntries(
  Object.entries(WC_IDS).map(([slug, id]) => [String(id), slug])
);

export type WCItem = {
  id: number;
  slug: string;
  name: string;
  quantity: number;
  price?: number;
  totals: { line_total: string; line_subtotal?: string };
  images?: { src: string }[];
};

export type WCCart = {
  items: WCItem[];
  items_count: number;
  total: string;
  currency: string;
  loading: boolean;
};

const EMPTY: WCCart = { items: [], items_count: 0, total: "0", currency: "USD", loading: false };

function loadCart(): WCCart {
  try {
    const c = sessionStorage.getItem(CART_KEY);
    if (c) return { ...JSON.parse(c), loading: false };
  } catch {}
  return EMPTY;
}

function saveCart(c: WCCart) {
  try { sessionStorage.setItem(CART_KEY, JSON.stringify(c)); } catch {}
}

function parseCartFromApi(d: any): WCCart {
  const items: WCItem[] = (d.items || []).map((i: any) => ({
    id: i.id || 0,
    slug: ID_TO_SLUG[String(i.id)] || "",
    name: i.name || "",
    quantity: i.quantity || 0,
    totals: i.totals || { line_total: "0" },
  }));
  return {
    items,
    items_count: d.items_count || items.reduce((s: number, i: WCItem) => s + i.quantity, 0),
    total: d.totals?.total_items || "0",
    currency: d.totals?.currency_code || "USD",
    loading: false,
  };
}

function xhr(method: string, url: string, body?: any): Promise<any> {
  return new Promise((ok, fail) => {
    const x = new XMLHttpRequest();
    x.open(method, url, true);
    x.setRequestHeader("Content-Type", "application/json");
    x.timeout = 20000;
    x.onload = () => {
      // P0-12: a 5xx from the WP backend (php-fpm saturation windows) must be
      // treated as FAILURE — the old code parsed any response as success, so a
      // failed cart-sync POST silently cleared the pending queue.
      if (x.status < 200 || x.status >= 300) { fail(new Error("HTTP " + x.status)); return; }
      try {
        const d = JSON.parse(x.responseText);
        if (d && d.ok === false) { fail(new Error("api error")); return; }
        ok(d);
      } catch { ok({}); }
    };
    x.onerror = () => fail(x.statusText);
    x.ontimeout = () => fail(new Error("timeout"));
    if (body) x.send(JSON.stringify(body)); else x.send();
  });
}

export function useWooCart() {
  const [cart, setCart] = useState<WCCart>(loadCart);
  const [syncError, setSyncError] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<{ slug: string; qty: number }[]>([]);
  // P0-12: bumped on every local mutation. A GET /cart that was already in
  // flight when the user changed something must NOT clobber the newer local
  // state when its (older) server view arrives — WP latency makes this race
  // routine (observed live: increment reverted from 2 to 1).
  const localGen = useRef(0);

  const syncPending = useCallback(async () => {
    if (pendingRef.current.length === 0) return;
    const items = [...pendingRef.current];
    // P0-12: retry once and only clear on success — the old code cleared the
    // queue BEFORE posting, so a failed POST silently dropped the sync and the
    // drawer diverged from /cart without any user-visible signal.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await xhr("POST", SYNC, { items });
        pendingRef.current = pendingRef.current.filter((p) => !items.some((i) => i.slug === p.slug));
        setSyncError(false);
        return;
      } catch { /* retry */ }
    }
    setSyncError(true);
  }, []);

  const refresh = useCallback(async () => {
    try {
      // P0-12: flush unsynced ops BEFORE reconciling, and if the flush is
      // failing, trust the local cart — never wipe it against a stale Woo view.
      if (pendingRef.current.length > 0) {
        await syncPending();
        if (pendingRef.current.length > 0) return;
      }
      const gen = localGen.current;
      const d = await xhr("GET", API);
      if (gen !== localGen.current) return; // local changed mid-flight — discard stale server view
      const wcCart = parseCartFromApi(d);
      const current = loadCart();
      // Woo cart is authoritative; keep ONLY local items still waiting to be
      // synced. The old merge never removed — a synced-away or emptied server
      // cart left ghost items in the drawer forever.
      const pendingSlugs = new Set(pendingRef.current.map((p) => p.slug));
      const apiSlugs = new Set(wcCart.items.map((i) => i.slug));
      const kept = current.items.filter((li) => li.slug && pendingSlugs.has(li.slug) && !apiSlugs.has(li.slug));
      const merged = {
        ...wcCart,
        items: [...wcCart.items, ...kept],
        items_count: wcCart.items_count + kept.reduce((s: number, i: WCItem) => s + i.quantity, 0),
      };
      if (JSON.stringify(current) !== JSON.stringify(merged)) {
        saveCart(merged);
        setCart(merged);
      }
    } catch { /* network fail - keep local cart */ }
  }, [syncPending]);

  const addToCart = useCallback((slug: string, name: string, price: number, qty = 1) => {
    localGen.current++;
    pushEvent("add_to_cart", {
      currency: "USD",
      value: price * qty,
      items: [{ item_id: slug, item_name: name, quantity: qty, price }],
    });
    // 1. Update local state immediately
    setCart(prev => {
      const existing = prev.items.find(i => i.slug === slug);
      let newItems: WCItem[];
      if (existing) {
        const newQty = existing.quantity + qty;
        newItems = prev.items.map(i =>
          i.slug === slug
            ? { ...i, quantity: newQty, totals: { ...i.totals, line_total: String(newQty * price * 100) } }
            : i
        );
      } else {
        newItems = [...prev.items, { id: WC_IDS[slug] || 0, slug, name, price, quantity: qty, totals: { line_total: String(qty * price * 100) } }];
      }
      const nc = { items: newItems, items_count: newItems.reduce((s, i) => s + i.quantity, 0), total: String(newItems.reduce((s, i) => s + parseInt(i.totals.line_total), 0)), currency: "USD", loading: false };
      saveCart(nc);
      return nc;
    });
    // 2. Debounced sync to WooCommerce (batches rapid adds)
    pendingRef.current.push({ slug, qty });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { syncPending(); }, 250);
  }, [syncPending]);

  const checkout = useCallback(async () => {
    pushEvent("begin_checkout", { currency: "USD" });
    // Flush pending debounced sync first
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    await syncPending();
    // Then sync ALL items to WC and redirect
    const items = loadCart().items.filter(i => i.slug).map(i => ({ slug: i.slug, qty: i.quantity }));
    const encoded = encodeURIComponent(JSON.stringify(items));
    window.location.href = api('/checkout-sync.php?items=') + encoded;
  }, [syncPending]);

  const flushCart = useCallback(async () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    await syncPending();
  }, [syncPending]);

  const openCart = useCallback(async () => {
    await flushCart();
    window.location.href = api('/cart/');
  }, [flushCart]);

  const buyNow = useCallback(async (slug: string, name: string, price: number) => {
    addToCart(slug, name, price, 1);
    pushEvent("begin_checkout", { currency: "USD", items: [{ item_id: slug, item_name: name, quantity: 1, price }] });
    try {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
      await syncPending();
    } finally {
      // P1-14: navigate regardless of sync outcome — a slow/failed sync must
      // never leave the click without any response (checkout owns the error UX).
      window.location.href = api('/checkout-sync.php?items=') + encodeURIComponent(JSON.stringify([{ slug, qty: 1 }]));
    }
  }, [addToCart, syncPending]);

  // P0-12: drawer increment/decrement/remove. cart-sync v2 contract:
  // qty > 0 adds that many; qty < 0 decreases; qty == 0 removes the line.
  const increaseQty = useCallback((slug: string) => {
    localGen.current++;
    setCart(prev => {
      const items = prev.items.map(i => i.slug === slug
        ? { ...i, quantity: i.quantity + 1, totals: { ...i.totals, line_total: String((parseInt(i.totals.line_total) || 0) + Math.round((i.price || 0) * 100)) } }
        : i);
      const nc = { items, items_count: items.reduce((s, i) => s + i.quantity, 0), total: String(items.reduce((s, i) => s + parseInt(i.totals.line_total || "0"), 0)), currency: "USD", loading: false };
      saveCart(nc);
      return nc;
    });
    pendingRef.current.push({ slug, qty: 1 });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { syncPending(); }, 250);
  }, [syncPending]);

  const decreaseQty = useCallback((slug: string) => {
    localGen.current++;
    let removing = false;
    setCart(prev => {
      const target = prev.items.find(i => i.slug === slug);
      if (!target) return prev;
      removing = target.quantity <= 1;
      const items = removing
        ? prev.items.filter(i => i.slug !== slug)
        : prev.items.map(i => i.slug === slug
            ? { ...i, quantity: i.quantity - 1, totals: { ...i.totals, line_total: String((parseInt(i.totals.line_total) || 0) - Math.round((i.price || 0) * 100)) } }
            : i);
      const nc = { items, items_count: items.reduce((s, i) => s + i.quantity, 0), total: String(items.reduce((s, i) => s + parseInt(i.totals.line_total || "0"), 0)), currency: "USD", loading: false };
      saveCart(nc);
      return nc;
    });
    pendingRef.current.push({ slug, qty: -1 });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { syncPending(); }, 250);
  }, [syncPending]);

  const removeItem = useCallback((slug: string) => {
    localGen.current++;
    setCart(prev => {
      const items = prev.items.filter(i => i.slug !== slug);
      const nc = { items, items_count: items.reduce((s, i) => s + i.quantity, 0), total: String(items.reduce((s, i) => s + parseInt(i.totals.line_total || "0"), 0)), currency: "USD", loading: false };
      saveCart(nc);
      return nc;
    });
    pendingRef.current.push({ slug, qty: 0 });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { syncPending(); }, 250);
  }, [syncPending]);

  const clearCart = useCallback(() => {
    saveCart(EMPTY);
    setCart(EMPTY);
  }, []);

  return { cart, addToCart, checkout, buyNow, openCart, flushCart, clearCart, refresh, increaseQty, decreaseQty, removeItem, syncError };
}
