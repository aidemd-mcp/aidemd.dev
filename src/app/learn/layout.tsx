import type { ReactNode } from "react";
import TopBar from "@/app/_components/TopBar";
import "./learn.css";

interface LearnLayoutProps {
  children: ReactNode;
}

/**
 * /learn section layout: the skip link and the sticky site TopBar, then the
 * page. Each page renders its own `.ln` frame with `main#main` (see Frame), so
 * this layout adds no wrapper of its own.
 *
 * Not the docs layout: that shell carries the docs sidebar and drawer, and
 * docsRegistry renders package markdown only, which /learn is not. The
 * handoff stylesheet imported here is scoped under `.ln`, so it cannot reach
 * docs or the landing pages. No `active` on the TopBar: /learn is not a nav
 * destination.
 *
 * The site footer, the 80px gap above it and pinning it to the viewport
 * bottom come from the root layout's SiteFrame, so this layout sets no
 * height or bottom padding of its own.
 *
 * Server component; nothing under src/app/learn is a client component.
 */
export default function LearnLayout({ children }: LearnLayoutProps) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <TopBar sticky />
      {children}
    </>
  );
}
