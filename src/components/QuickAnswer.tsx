import React from "react";

/**
 * Answer-first extractable block (AEO/GEO). Renders a 40–60 word complete
 * answer that AI search engines can lift verbatim. Pure presentational;
 * accepts children so callers can compose per-page answers.
 * R4: designed as a narrative hinge between chapters — surface band,
 * accent rule, readable 17px measure. Title/content unchanged per page.
 */
export function QuickAnswer({ title = "Quick Answer", children }: { title?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="quick-answer-heading" className="ks-band-surface">
      <div className="ks-container py-12 md:py-14">
        <div className="max-w-3xl border-l-4 border-[#0F6CBD] pl-5 sm:pl-7" data-reveal>
          <p className="ks-eyebrow mb-2">In short</p>
          <h2 id="quick-answer-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">{title}</h2>
          <div className="text-[17px] leading-[1.7] text-[#2B3A4F] [&_strong]:text-[#0A1628] [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4">{children}</div>
        </div>
      </div>
    </section>
  );
}
