import type { GlossaryTerm } from "@/types/learn";
import RichTextRuns from "../../shared/RichTextRuns";

interface GlossaryListProps {
  terms: GlossaryTerm[];
}

/**
 * A glossary as a definition list: the term is a link to its own id in a `dt`,
 * the definition is the `dd`, and no colon is rendered. Each entry's `id` is the
 * stable anchor from the record, not derived from the term text; the
 * DefinedTerm records read the same items.
 */
export default function GlossaryList({ terms }: GlossaryListProps) {
  return (
    <dl className="ln-gloss">
      {terms.map((term) => (
        <div key={term.id} id={term.id}>
          <dt>
            <a href={"#" + term.id}>{term.term}</a>
          </dt>
          <dd>
            <RichTextRuns text={term.definition} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
