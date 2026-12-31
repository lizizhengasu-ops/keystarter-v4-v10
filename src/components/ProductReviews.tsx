import React, { useState } from "react";
interface Review { rating: number; author: string; text: string; }
export function ProductReviews({ reviews, t, heading }: { reviews: Review[]; t: (k: string) => string; heading?: string }) {
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;
  const totalPages = Math.ceil(reviews.length / PER_PAGE);
  const visible = showAll ? reviews.slice((page - 1) * PER_PAGE, page * PER_PAGE) : reviews.slice(0, 3);
  const pgArr = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1);
  if (reviews.length === 0) return null;
  return (
    <div id="product-reviews" className="ks-container pb-10 mt-12 pt-8 border-t border-[#D5E0EC]">
      <p className="ks-eyebrow mb-2">Buyer evidence</p><h2 className="text-[26px] font-bold text-[#0A1628] mb-5">{heading || t("reviews") || "Customer Reviews"}</h2>
      <div className="space-y-3">
        {visible.map((r, i) => (
          <div key={i} className="ks-card ks-quote bg-white p-5" data-reveal>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="ks-stars" aria-label={r.rating + " out of 5 stars"}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
              <span className="text-sm font-bold text-[#0A1628]">{r.author}</span>
            </div>
            <div className="ks-review-body">{r.text}</div>
          </div>
        ))}
      </div>
      {showAll && totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-4">
          <button onClick={() => setPage(Math.max(1, page - 1))}
            className="v5-btn min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-xs text-[#6e6e73] border border-[#e8e8ed] rounded-lg px-3 py-1.5 hover:bg-white transition disabled:opacity-30"
            disabled={page <= 1}>Prev</button>
          {pgArr.map((p) => (
            <button key={p} onClick={() => setPage(p)}
              className={"v5-btn min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-xs rounded-lg px-3 py-1.5 transition " + (p == page ? "bg-[#1E3A5F] text-white font-semibold" : "text-[#6e6e73] border border-[#e8e8ed] hover:bg-white")}>
              {p}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(totalPages, page + 1))}
            className="v5-btn min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-xs text-[#6e6e73] border border-[#e8e8ed] rounded-lg px-3 py-1.5 hover:bg-white transition disabled:opacity-30"
            disabled={page >= totalPages}>Next</button>
        </div>
      )}
      {reviews.length > 3 && (
        <button onClick={() => { setShowAll(!showAll); setPage(1); }}
          className="v5-btn mt-4 min-h-[44px] inline-flex items-center justify-center text-xs text-[#1E3A5F] font-semibold border border-[#1E3A5F]/20 rounded-lg px-4 py-2 hover:bg-[#1E3A5F]/5 transition">
          {showAll ? "Hide Reviews" : "View All Reviews (" + reviews.length + ")"}
        </button>
      )}
    </div>
  );
}
