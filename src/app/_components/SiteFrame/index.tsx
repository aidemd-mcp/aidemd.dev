import type { ReactNode } from 'react';
import Footer from '@/app/_components/Footer';
import FooterPlacement from './FooterPlacement';

interface SiteFrameProps {
  children: ReactNode;
}

/**
 * The root layout's frame: a full-height column that hands the site Footer and
 * the page to FooterPlacement, which puts the footer after the page on every
 * route but docs. Docs routes render the same Footer at the end of their
 * content column in `src/app/docs/layout.tsx`.
 */
export default function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <FooterPlacement footer={<Footer />}>{children}</FooterPlacement>
    </div>
  );
}
