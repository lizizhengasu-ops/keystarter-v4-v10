// "Sources checked" registry for blog pillar articles (UHC-assets batch,
// 2026-12-30). One entry per article that has had its sources verified:
// the official pages actually consulted, and the date they were checked.
// Articles without an entry render no section — never invent a checked
// date or a source list for an article nobody verified.
//
// The 48 de-AI rewrite articles (batch B) already link Microsoft sources
// inline but carry no tail section and no recorded check date; their
// backfill list lives in the ops report (uhc-assets-dev-part2.md) and
// entries should be added here only once batch B confirms the date the
// sources were checked.
export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogSourcesEntry {
  /** ISO date (YYYY-MM-DD) the sources below were last checked. */
  checkedOn: string;
  sources: BlogSource[];
}

export const BLOG_SOURCES: Record<string, BlogSourcesEntry> = {};
