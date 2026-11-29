import type { RichText } from "@/types/learn";
import MarkedText from "../MarkedText";
import SiteLink from "../SiteLink";

interface RichTextRunsProps {
  text: RichText;
}

/**
 * Renders one piece of record prose: runs in order with nothing added between
 * them. A text run goes through MarkedText; a link run goes through SiteLink
 * (internal next/link for `/` hrefs, otherwise an external anchor).
 *
 * The visible text still equals the record's flattened text (every run's `text`
 * concatenated in order), which is what the FAQ and definition records carry.
 * Review markers are wrapped, never changed.
 */
export default function RichTextRuns({ text }: RichTextRunsProps) {
  return (
    <>
      {text.map((run, index) =>
        run.kind === "text" ? (
          <MarkedText key={index} text={run.text} />
        ) : (
          <SiteLink key={index} href={run.href}>
            {run.text}
          </SiteLink>
        ),
      )}
    </>
  );
}
