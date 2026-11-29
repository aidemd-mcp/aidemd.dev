import type { ComparisonTable } from "@/types/learn";

const COUNT_TEXT = /^[\d,]+$/;

/**
 * One flag per table column: `true` when the column holds counts to right-align.
 * Column 0 (the row header) is always `false`. Column j is numeric when every
 * row's cell j is either the bare text "unknown" or a dated count, and at
 * least one row has a dated count there.
 */
export default function findNumericColumns(table: ComparisonTable): boolean[] {
  return table.columns.map((_, column) => {
    if (column === 0) return false;
    const cells = table.rows.map((row) => row.cells[column]);
    const isCount = (cell: (typeof cells)[number]) =>
      cell?.asOf !== undefined && COUNT_TEXT.test(cell.text);
    const isUnknown = (cell: (typeof cells)[number]) => cell?.text === "unknown";
    return cells.every((cell) => isCount(cell) || isUnknown(cell)) && cells.some(isCount);
  });
}
