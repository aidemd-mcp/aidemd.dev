import type { LearnRosterEntry } from "@/types/learn";
import IndexRow from "./IndexRow";

interface LearnIndexListProps {
  rows: { entry: LearnRosterEntry; modified?: string }[];
}

/**
 * The /learn index list: a numbered row per page, in the order given. The
 * title is the page's H1 and the line is the page's own description (the
 * user's choice, "Page descriptions"), with the page's own date when proven.
 */
export default function LearnIndexList({ rows }: LearnIndexListProps) {
  return (
    <ol className="ln-ixlist">
      {rows.map(({ entry, modified }, index) => (
        <li key={entry.slug}>
          <IndexRow entry={entry} number={index + 1} modified={modified} />
        </li>
      ))}
    </ol>
  );
}
