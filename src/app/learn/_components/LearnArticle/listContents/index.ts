import templateLabels from "@/data/learn/templateLabels";
import type { LearnCopy, LearnSection } from "@/types/learn";

/**
 * The rail's contents list: one entry per H2 on the page, in page order. Each
 * record section, then the FAQ when the record has items, then Related. Ids
 * are the ones the headings carry, so every contents link has a target.
 */
export default function listContents(
  copy: LearnCopy,
): Pick<LearnSection, "id" | "heading">[] {
  const contents: Pick<LearnSection, "id" | "heading">[] = copy.sections.map(
    ({ id, heading }) => ({ id, heading }),
  );
  if (copy.faq !== undefined && copy.faq.length > 0) {
    contents.push({ id: templateLabels.faqId, heading: templateLabels.faqHeading });
  }
  contents.push({
    id: templateLabels.relatedId,
    heading: templateLabels.relatedHeading,
  });
  return contents;
}
