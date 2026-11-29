import templateLabels from "@/data/learn/templateLabels";
import type { FaqItem } from "@/types/learn";
import AnchoredHeading from "../shared/AnchoredHeading";
import RichTextRuns from "../shared/RichTextRuns";
import assignQuestionIds from "./assignQuestionIds";

interface FaqListProps {
  items: FaqItem[];
  takenIds: string[];
}

/**
 * The visible FAQ: one anchored H3 question and an always-visible answer
 * paragraph per item, under the shared heading. No toggle, so every answer is
 * readable without interaction; the FAQPage record is built from the same
 * items. Question ids follow the handoff's slug rule, de-duplicated against
 * `takenIds` (every other id on the page).
 */
export default function FaqList({ items, takenIds }: FaqListProps) {
  const ids = assignQuestionIds({
    questions: items.map((item) => item.question),
    takenIds,
  });
  return (
    <section className="ln-sec" aria-labelledby={templateLabels.faqId}>
      <AnchoredHeading level={2} id={templateLabels.faqId}>
        {templateLabels.faqHeading}
      </AnchoredHeading>
      <div className="ln-faq">
        {items.map((item, index) => (
          <div key={ids[index]}>
            <AnchoredHeading level={3} id={ids[index]}>
              {item.question}
            </AnchoredHeading>
            <p>
              <RichTextRuns text={item.answer} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
