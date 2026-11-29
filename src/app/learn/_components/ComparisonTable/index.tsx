import templateLabels from "@/data/learn/templateLabels";
import type { ComparisonCell, ComparisonTable as ComparisonTableRecord } from "@/types/learn";
import MarkedText from "../shared/MarkedText";
import findNumericColumns from "./findNumericColumns";
import TableCell from "./TableCell";

interface ComparisonTableProps {
  table: ComparisonTableRecord;
}

const CAPTION_ID = "comparison-caption";

/** A row header's visible string: its text, plus " (as of <date>)" when it carries a date. */
function formatCell(cell: ComparisonCell): string {
  return cell.asOf ? `${cell.text} (${templateLabels.asOfPrefix} ${cell.asOf})` : cell.text;
}

/**
 * The comparison as a scrollable region holding a real table: a `<caption>`,
 * `th[scope=col]` headers, and the first cell of each row as its `th[scope=row]`.
 * Count columns right-align, unknown cells are muted, and every dated cell shows
 * its as-of date. The region scrolls inside its own frame so the page never
 * does; the table's min-width is the prototype's own inline value (wider when
 * it has more than four columns), kept inline because no Tailwind utility may
 * sit inside the scoped `.ln` stylesheet.
 */
export default function ComparisonTable({ table }: ComparisonTableProps) {
  const numeric = findNumericColumns(table);
  return (
    <div className="ln-tbl" role="region" aria-labelledby={CAPTION_ID} tabIndex={0}>
      <table style={{ minWidth: table.columns.length > 4 ? 880 : 720 }}>
        <caption id={CAPTION_ID}>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((column, index) => (
              <th key={index} scope="col" className={numeric[index] ? "num" : undefined}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.cells.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row">
                    <MarkedText text={formatCell(cell)} />
                  </th>
                ) : (
                  <TableCell key={cellIndex} cell={cell} numeric={numeric[cellIndex]} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
