import type { LearnBlock as LearnBlockRecord } from "@/types/learn";
import RichTextRuns from "../../shared/RichTextRuns";
import GlossaryList from "../GlossaryList";

interface LearnBlockProps {
  block: LearnBlockRecord;
}

/**
 * One content block of a section. Synchronous: there is no highlighter, because
 * the handoff code block is plain text (the `$ ` prompt is CSS) and a copy
 * button would need script, which /learn does not ship.
 */
export default function LearnBlock({ block }: LearnBlockProps) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p>
          <RichTextRuns text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="ln-ul">
          {block.items.map((item, index) => (
            <li key={index}>
              <RichTextRuns text={item} />
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <div className="ln-code">
          <div className="ln-code-h">{block.lang}</div>
          <pre tabIndex={0}>
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "glossary":
      return <GlossaryList terms={block.terms} />;
  }
}
