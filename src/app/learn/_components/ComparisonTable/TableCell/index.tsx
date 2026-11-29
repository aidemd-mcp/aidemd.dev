import templateLabels from "@/data/learn/templateLabels";
import type { ComparisonCell } from "@/types/learn";
import MarkedText from "../../shared/MarkedText";

interface TableCellProps {
  cell: ComparisonCell;
  numeric: boolean;
}

/**
 * One body cell. A cell whose text starts with the word "unknown" gets `unk`;
 * a cell in a numeric column gets `num`. A dated cell splits into the value and
 * its "(as of <date>)" note; review markers in the text are shown as written.
 */
export default function TableCell({ cell, numeric }: TableCellProps) {
  const classes = [/^unknown\b/.test(cell.text) ? "unk" : "", numeric ? "num" : ""].filter(Boolean);
  return (
    <td className={classes.length > 0 ? classes.join(" ") : undefined}>
      {cell.asOf ? (
        <>
          <span className="v">
            <MarkedText text={cell.text} />
          </span>{" "}
          <span className="asof">
            ({templateLabels.asOfPrefix} {cell.asOf})
          </span>
        </>
      ) : (
        <MarkedText text={cell.text} />
      )}
    </td>
  );
}
