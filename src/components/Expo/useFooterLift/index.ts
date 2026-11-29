import { useEffect, useState } from 'react';
import computeLift from './computeLift';

/**
 * Px Expo's fixed wrapper must rise so its bottom stays 24px above the site footer's top;
 * 0 while the footer is below the viewport. The sprite must stay clickable, so it moves
 * out of the footer's way instead of passing clicks through. The footer is read only
 * through its `<footer>` landmark, never through markup Expo owns; with no footer present
 * the lift stays 0.
 */
export default function useFooterLift(): number {
  const [lift, setLift] = useState(0);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    let pendingFrame: number | null = null;

    const measure = () => {
      pendingFrame = null;
      setLift(
        computeLift({
          footer: footer.getBoundingClientRect(),
          viewportHeight: document.documentElement.clientHeight,
        }),
      );
    };

    const schedule = () => {
      if (pendingFrame !== null) return;
      pendingFrame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // A page-height change can move the footer without any scroll (late fonts or images).
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
    };
  }, []);

  return lift;
}
