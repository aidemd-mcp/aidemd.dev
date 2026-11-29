import type { LearnRosterEntry, LearnSection, LearnSlug } from "@/types/learn";
import Contents from "./Contents";
import PageSet from "./PageSet";

interface RailProps {
  roster: LearnRosterEntry[];
  currentSlug: LearnSlug;
  contents: Pick<LearnSection, "id" | "heading">[];
}

/**
 * The Docs rail: the /learn page set with the current page marked, then this
 * page's contents. Rendered after the article in the HTML; the stylesheet's
 * grid places it on the left and keeps it sticky.
 */
export default function Rail({ roster, currentSlug, contents }: RailProps) {
  return (
    <aside className="ln-rail">
      <div className="ln-rail-in">
        <PageSet roster={roster} currentSlug={currentSlug} />
        <Contents contents={contents} />
      </div>
    </aside>
  );
}
