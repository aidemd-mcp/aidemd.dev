'use client';

import type { ReactNode } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';

const DOCS_SEGMENT = 'docs';

interface FooterPlacementProps {
  children: ReactNode;
  footer: ReactNode;
}

/**
 * The one decision of where the site footer goes. On every route the footer
 * renders full width after the content slot, except docs: the docs layout
 * closes its own content column with the same Footer so its sidebar never
 * scrolls away, so on the docs segment the children render alone.
 *
 * The slot's `flex-1` pins the footer to the viewport bottom on short pages
 * and its 80px bottom padding is the one gap above the footer, so pages carry
 * no bottom padding of their own.
 *
 * The footer arrives as a prop so it stays a server-rendered element; this
 * client file never imports it.
 */
export default function FooterPlacement({ children, footer }: FooterPlacementProps) {
  const segment = useSelectedLayoutSegment();

  if (segment === DOCS_SEGMENT) return <>{children}</>;

  return (
    <>
      <div className="flex flex-1 flex-col pb-[80px]">{children}</div>
      {footer}
    </>
  );
}
