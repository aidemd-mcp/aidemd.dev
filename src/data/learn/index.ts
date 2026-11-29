import type { LearnRosterEntry } from "@/types/learn";
import copyBySlug from "./copyBySlug";
import priorityOrder from "./priorityOrder";
import sourcePathBySlug from "./sourcePathBySlug";

/**
 * The one list of /learn pages, in research priority order. Each entry's title
 * description, h1 and crumb are read from its copy record, never restated. listSitePages,
 * the llms files, the sitemap and the feed read pages in this order.
 */
const learnRoster: LearnRosterEntry[] = priorityOrder.map((slug) => {
  const copy = copyBySlug[slug];
  return {
    slug,
    title: copy.title,
    description: copy.description,
    h1: copy.h1,
    crumb: copy.crumb,
    urlPath: `/learn/${slug}/`,
    sourcePath: sourcePathBySlug[slug],
  };
});

export default learnRoster;
