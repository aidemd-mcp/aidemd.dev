import templateLabels from "@/data/learn/templateLabels";
import type { LearnCopy } from "@/types/learn";

/**
 * Every id the template and the record put on one /learn page, in page order:
 * section ids, glossary term ids, then the FAQ and Related heading ids. The FAQ
 * question ids are assigned against this list so no two ids on a page collide.
 */
export default function listPageIds(copy: LearnCopy): string[] {
  const ids: string[] = [];
  for (const section of copy.sections) {
    ids.push(section.id);
    for (const block of section.blocks) {
      if (block.kind !== "glossary") continue;
      for (const term of block.terms) ids.push(term.id);
    }
  }
  ids.push(templateLabels.faqId, templateLabels.relatedId);
  return ids;
}
