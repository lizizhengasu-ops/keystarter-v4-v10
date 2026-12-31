import { useEffect } from "react";
import { type WCItem } from "../hooks/useWooCart";
import { useCart } from "../data/CartContext";
import Portal from "../Portal";

export default function WooCartFlyout({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, checkout, refresh, openCart, increaseQty, decreaseQty, removeItem, syncError, flushCart } = useCart();

  // Background verification when cart opens — always before early return
  useEffect(() => { if (open) refresh(); }, [open, refresh]);

  if (!open) return null;

  return (
    <Portal>
    <div
      className="fixed inset-0 z-50"
      onClick={onClose}
    >
      <div
        className="ks-rise absolute right-3 sm:right-4 top-[72px] w-[min(92vw,384px)] bg-white rounded-3xl shadow-2xl border border-[#D5E0EC] p-6 max-h-[82vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-lg font-bold text-[#0A1628] mb-1">Your Bag <span className="text-[#41546B] font-semibold">({cart.items_count})</span></p>
        <p className="text-sm text-[#41546B] mb-5">Key by email after payment · 14-day replacement or refund</p>

        {syncError && (
          <div className="ks-status-err flex items-center justify-between gap-3 mb-4" role="alert">
            <span>Some items aren't synced.</span>
            <button onClick={() => flushCart()} className="font-semibold underline hover:text-[#7f1d1d]">Retry</button>
          </div>
        )}

        {cart.loading ? (
          <div aria-busy="true"><div className="shimmer h-4 w-2/3 mb-3 rounded" /><div className="shimmer h-4 w-1/2 mb-3 rounded" /><div className="shimmer h-11 w-full rounded-full" /></div>
        ) : cart.items.length === 0 ? (
          <div className="ks-empty !py-10"><h3>Your cart is empty</h3><p>Licence type and binding rule are stated on every product card, before checkout.</p><a href="/products" className="ks-btn-primary no-underline">Browse products</a></div>
        ) : (
          <>
            {cart.items.map((item: WCItem) => (
              <div
                key={item.id}
                className="flex items-center gap-3 mb-3 pb-3 border-b border-[#f5f5f7] last:border-none last:mb-0 last:pb-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-semibold text-[#0A1628] leading-snug">
                    {item.name}
                  </p>
                  <p className="text-sm text-[#41546B] flex items-center gap-2 mt-2">
                    Qty {item.quantity}
                    <button
                      onClick={() => decreaseQty(item.slug)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full border border-[#B9C6D6] leading-none text-base font-bold text-[#0A1628] hover:border-[#0F6CBD] hover:text-[#0B5AA3] transition cursor-pointer bg-white"
                    >−</button>
                    <button
                      onClick={() => increaseQty(item.slug)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full border border-[#B9C6D6] leading-none text-base font-bold text-[#0A1628] hover:border-[#0F6CBD] hover:text-[#0B5AA3] transition cursor-pointer bg-white"
                    >+</button>
                    <button
                      onClick={() => removeItem(item.slug)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#B3261E] font-semibold underline underline-offset-4 ml-1 min-h-[32px]"
                    >Remove</button>
                  </p>
                </div>
                <p className="ks-price text-[17px] flex-shrink-0">
                  ${(parseInt(item.totals?.line_total || "0") / 100).toFixed(2)}
                </p>
              </div>
            ))}
            <a
              href="/cart/"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); openCart(); }}
              className="ks-btn-primary flex w-full mt-5 no-underline"
            >
              View Cart
            </a>
            <button
              onClick={(e) => { e.stopPropagation(); checkout(); }}
              className="block w-full min-h-[48px] text-center text-[15px] font-semibold text-[#0B5AA3] underline underline-offset-4 mt-1 cursor-pointer bg-transparent border-none"
            >
              Checkout
            </button>
        </>
        )}
      </div>
    </div>
    </Portal>
  );
}
