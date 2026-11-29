import type { ReactNode } from "react";
import Link from "next/link";

interface SiteLinkProps {
  href: string;
  className?: string;
  ariaCurrent?: "page";
  children: ReactNode;
}

/**
 * The one internal/external link split for /learn: a root-relative href goes
 * through next/link; any other href is a plain anchor with `rel="noopener"`.
 * Breadcrumb, rail, index rows, Related and prose links all render through it.
 */
export default function SiteLink({
  href,
  className,
  ariaCurrent,
  children,
}: SiteLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} aria-current={ariaCurrent}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      aria-current={ariaCurrent}
      rel="noopener"
    >
      {children}
    </a>
  );
}
