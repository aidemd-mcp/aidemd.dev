import templateLabels from "@/data/learn/templateLabels";
import type { LearnRosterEntry } from "@/types/learn";
import SiteLink from "../../shared/SiteLink";

interface IndexRowProps {
  entry: LearnRosterEntry;
  number: number;
  modified?: string;
}

/**
 * One numbered row of the /learn index: the page's H1 as the link title, its
 * own description as the line, then its path and, when its date is proven,
 * "Updated <date>". The row id is `learn-<slug>`.
 */
export default function IndexRow({ entry, number, modified }: IndexRowProps) {
  const date = modified?.slice(0, 10);

  return (
    <div className="ln-ixrow" id={`learn-${entry.slug}`}>
      <span className="n" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h2 className="ln-h2">
          <SiteLink href={entry.urlPath}>{entry.h1}</SiteLink>
        </h2>
        <p>{entry.description}</p>
      </div>
      <div className="side">
        <span>{entry.urlPath}</span>
        {date && (
          <span>
            {templateLabels.updatedLabel} <time dateTime={date}>{date}</time>
          </span>
        )}
      </div>
    </div>
  );
}
