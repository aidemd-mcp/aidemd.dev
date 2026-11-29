import type { ReactNode } from "react";
import TopBar from "@/app/_components/TopBar";

interface LearnLayoutProps {
  children: ReactNode;
}

/**
 * /learn section layout: skip link, sticky site TopBar, one centred docs
 * reading column.
 *
 * Not the docs layout: that shell carries the docs sidebar and drawer, and
 * docsRegistry renders package markdown only, which /learn is not. Not the
 * /brain layout either: /brain scopes its own palette. /learn reuses the
 * site chrome and the docs reading-column values (padding-top 40, max-width
 * 1000, px 20 / md 64) so it introduces no new spacing. No `active` on the
 * TopBar: /learn is not a nav destination.
 *
 * The site footer, the 80px gap above it and pinning it to the viewport
 * bottom come from the root layout's SiteFrame, so this layout sets no
 * height or bottom padding of its own.
 *
 * Server component; nothing under src/app/learn is a client component.
 */
export default function LearnLayout({ children }: LearnLayoutProps) {
  return (
    <div className="bg-[color:var(--color-bg)] text-[color:var(--color-fg)]">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <TopBar sticky />
      <main id="main" className="flex justify-center pt-[40px]">
        <div className="w-full max-w-[1000px] px-[20px] md:px-[64px]">
          {children}
        </div>
      </main>
    </div>
  );
}
