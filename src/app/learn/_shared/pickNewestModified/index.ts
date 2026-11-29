import type { SitePage } from "@/types/sitePage";

/**
 * The newest `modified` among the given pages, compared as instants (author
 * dates carry their own offsets, so the strings do not sort). Returns the
 * winning page's own string unchanged, or `undefined` when no page has a
 * proven date, so the caller shows no date rather than a guessed one.
 */
export default function pickNewestModified(
  pages: SitePage[],
): string | undefined {
  let newest: string | undefined;
  let newestInstant = Number.NEGATIVE_INFINITY;

  for (const page of pages) {
    if (page.modified === undefined) continue;
    const instant = Date.parse(page.modified);
    if (instant > newestInstant) {
      newest = page.modified;
      newestInstant = instant;
    }
  }

  return newest;
}
