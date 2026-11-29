import TopBar from "@/app/_components/TopBar";

/**
 * Brain-section layout — wraps /brain and /brain/recipes.
 *
 * Structure:
 *   <div className="brain-pal">          ← palette-scope: resolves --brain-* CSS vars
 *     <a href="#main" className="skip-link">  ← WCAG 2.4.1 skip-to-main (first child)
 *     <TopBar sticky />                  ← position:sticky top-0 z-10, 44px
 *     <main id="main">{children}</main>  ← no max-width here; each route owns its own
 *   </div>
 *
 * The shared site footer is rendered once for every route by the root layout's
 * SiteFrame, outside .brain-pal, so it carries the site palette, not the brain palette.
 *
 * No 'use client' — server component.
 */
export default function BrainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="brain-pal">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <TopBar sticky active="brain" />
      <main id="main">{children}</main>
    </div>
  );
}
