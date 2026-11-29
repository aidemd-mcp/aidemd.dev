import templateLabels from "@/data/learn/templateLabels";
import type { LearnSection } from "@/types/learn";

interface ContentsProps {
  contents: Pick<LearnSection, "id" | "heading">[];
}

/**
 * The page's own contents: one in-page link per H2, in page order, under the
 * `contents` label. Plain anchors; the targets are the headings' ids.
 */
export default function Contents({ contents }: ContentsProps) {
  return (
    <nav className="ln-toc" aria-labelledby="toc-h">
      <p className="ln-rail-h" id="toc-h">
        {templateLabels.contentsLabel}
      </p>
      <ol>
        {contents.map((entry) => (
          <li key={entry.id}>
            <a href={"#" + entry.id}>{entry.heading}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
