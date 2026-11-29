import templateLabels from "@/data/learn/templateLabels";
import type { LearnRosterEntry, LearnSlug } from "@/types/learn";
import SiteLink from "../../shared/SiteLink";

interface PageSetProps {
  roster: LearnRosterEntry[];
  currentSlug: LearnSlug;
}

/**
 * The /learn page set: the section label links to the index, then one numbered
 * link per page in roster order, each labelled by the page's crumb. Only the
 * current page's link carries `aria-current="page"`.
 */
export default function PageSet({ roster, currentSlug }: PageSetProps) {
  return (
    <nav className="ln-set" aria-labelledby="set-h">
      <p className="ln-rail-h" id="set-h">
        <SiteLink href="/learn/">{templateLabels.breadcrumbLearn}</SiteLink>
      </p>
      <ol>
        {roster.map((entry, index) => (
          <li key={entry.slug}>
            <SiteLink
              href={entry.urlPath}
              ariaCurrent={entry.slug === currentSlug ? "page" : undefined}
            >
              <span className="n">{String(index + 1).padStart(2, "0")}</span>
              <span>{entry.crumb}</span>
            </SiteLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
