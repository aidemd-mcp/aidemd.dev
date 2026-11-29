import templateLabels from "@/data/learn/templateLabels";
import type { RelatedLink } from "@/types/learn";
import AnchoredHeading from "../shared/AnchoredHeading";
import SiteLink from "../shared/SiteLink";
import formatLinkPath from "./formatLinkPath";

interface RelatedLinksProps {
  links: RelatedLink[];
}

/**
 * The page's Related section: an anchored heading and one card per link, in
 * the record's order, each showing the label and its path. Internal and
 * external hrefs both go through SiteLink.
 */
export default function RelatedLinks({ links }: RelatedLinksProps) {
  return (
    <section
      className="ln-sec ln-related"
      aria-labelledby={templateLabels.relatedId}
    >
      <AnchoredHeading level={2} id={templateLabels.relatedId}>
        {templateLabels.relatedHeading}
      </AnchoredHeading>
      <ul className="ln-rel">
        {links.map((link) => (
          <li key={link.href}>
            <SiteLink href={link.href}>
              <span className="t">{link.label}</span>
              <span className="u">{formatLinkPath(link.href)}</span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
