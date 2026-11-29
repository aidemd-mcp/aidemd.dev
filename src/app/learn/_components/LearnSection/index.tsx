import type {
  ComparisonTable as ComparisonTableRecord,
  LearnSection as LearnSectionRecord,
} from "@/types/learn";
import ComparisonTable from "../ComparisonTable";
import AnchoredHeading from "../shared/AnchoredHeading";
import LearnBlock from "./LearnBlock";

interface LearnSectionProps {
  section: LearnSectionRecord;
  table?: ComparisonTableRecord;
}

/**
 * One headed section. The H2 `id` comes from the record, so a heading edit
 * never breaks an inbound anchor link. The section that closes with the page's
 * comparison table gets the `wide` class and renders the table after its blocks.
 */
export default function LearnSection({ section, table }: LearnSectionProps) {
  return (
    <section
      className={table ? "ln-sec wide" : "ln-sec"}
      aria-labelledby={section.id}
    >
      <AnchoredHeading level={2} id={section.id}>
        {section.heading}
      </AnchoredHeading>
      {section.blocks.map((block, index) => (
        <LearnBlock key={index} block={block} />
      ))}
      {table && <ComparisonTable table={table} />}
    </section>
  );
}
