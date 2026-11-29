import type { BreadcrumbItem } from "@/types/sitePage";
import SiteLink from "../shared/SiteLink";

interface LearnBreadcrumbProps {
  breadcrumb: BreadcrumbItem[];
}

/**
 * The visible trail as the handoff's `nav.ln-crumbs > ol > li` list. The labels
 * and order are the page list's entry for this page, the same entry the
 * BreadcrumbList record is built from; every step but the last is a link, and
 * the last is plain text marked `aria-current="page"`.
 */
export default function LearnBreadcrumb({ breadcrumb }: LearnBreadcrumbProps) {
  const lastIndex = breadcrumb.length - 1;
  return (
    <nav className="ln-crumbs" aria-label="Breadcrumb">
      <ol>
        {breadcrumb.map((item, index) =>
          index === lastIndex ? (
            <li key={item.urlPath} aria-current="page">
              {item.name}
            </li>
          ) : (
            <li key={item.urlPath}>
              <SiteLink href={item.urlPath}>{item.name}</SiteLink>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
