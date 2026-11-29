import { test, expect, type Page } from '@playwright/test';

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 375, height: 812 },
];
const SPRITE = 'button[aria-label="Toggle Expo tip"]';
const BUBBLE_DISMISS = 'button[aria-label="Dismiss Expo tip"]';
const REST_OFFSET = 24;
const TOLERANCE = 1;
const SETTLE_FRAMES = 6;

type RestState = {
  position: string;
  bottom: string;
  right: string;
  zIndex: string;
  pointerEvents: string;
  transform: string;
  rectBottom: number;
  rectRight: number;
  clientHeight: number;
  clientWidth: number;
};
type FooterLinkHit = { href: string | null; reachable: boolean };

/** Opens the home page with motion reduced (settles the expoFloat bob) and waits for the footer. */
async function openHome(page: Page, viewport: { width: number; height: number }): Promise<void> {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize(viewport);
  await page.goto('/');
  await page.locator('footer').first().waitFor();
  await page.locator(SPRITE).waitFor();
}

/** Scrolls to an absolute offset and waits SETTLE_FRAMES frames: the scroll listener schedules a frame, then React commits the lift, so two frames is not enough. */
async function scrollToOffset(page: Page, offset: number): Promise<void> {
  await page.evaluate(
    ({ top, settleFrames }) =>
      new Promise<void>((resolve) => {
        window.scrollTo(0, top);
        let frames = 0;
        const tick = () => (++frames >= settleFrames ? resolve() : requestAnimationFrame(tick));
        requestAnimationFrame(tick);
      }),
    { top: offset, settleFrames: SETTLE_FRAMES },
  );
}

/** Scrolls to the very bottom of the document. */
async function scrollToBottom(page: Page): Promise<void> {
  const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  await scrollToOffset(page, maxScroll);
}

/** Reads the wrapper's computed style and rect: the wrapper is the sprite button's parent, so tests need no extra markup. */
async function readRestState(page: Page): Promise<RestState> {
  return page.locator(SPRITE).evaluate((sprite) => {
    const wrapper = sprite.parentElement!;
    const style = getComputedStyle(wrapper);
    const rect = wrapper.getBoundingClientRect();
    return {
      position: style.position,
      bottom: style.bottom,
      right: style.right,
      zIndex: style.zIndex,
      pointerEvents: style.pointerEvents,
      transform: style.transform,
      rectBottom: rect.bottom,
      rectRight: rect.right,
      clientHeight: document.documentElement.clientHeight,
      clientWidth: document.documentElement.clientWidth,
    };
  });
}

/** Asserts Expo sits at its unchanged resting corner: same inline style as before the lift existed, no transform. */
async function expectAtRest(page: Page): Promise<void> {
  const state = await readRestState(page);
  expect(state.position).toBe('fixed');
  expect(state.bottom).toBe(`${REST_OFFSET}px`);
  expect(state.right).toBe(`${REST_OFFSET}px`);
  expect(state.zIndex).toBe('20');
  expect(state.pointerEvents).toBe('none');
  expect(state.transform).toBe('none');
  expect(Math.abs(state.rectBottom - (state.clientHeight - REST_OFFSET))).toBeLessThanOrEqual(TOLERANCE);
  expect(Math.abs(state.rectRight - (state.clientWidth - REST_OFFSET))).toBeLessThanOrEqual(TOLERANCE);
}

/** Asserts the wrapper's bottom edge is at least the resting gap above the footer's top edge. */
async function expectAboveFooter(page: Page): Promise<void> {
  const { wrapperBottom, footerTop } = await page.locator(SPRITE).evaluate((sprite) => ({
    wrapperBottom: sprite.parentElement!.getBoundingClientRect().bottom,
    footerTop: document.querySelector('footer')!.getBoundingClientRect().top,
  }));
  expect(wrapperBottom).toBeLessThanOrEqual(footerTop - REST_OFFSET + TOLERANCE);
}

/** For every footer link, reports whether the element at its centre is the link or a descendant (null hits count as unreachable). */
async function readFooterLinkHits(page: Page): Promise<FooterLinkHit[]> {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll('footer a')).map((link) => {
      const rect = link.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return { href: link.getAttribute('href'), reachable: hit !== null && link.contains(hit) };
    }),
  );
}

/** Asserts there are footer links and every one of them is uncovered at its centre. */
async function expectFooterLinksUncovered(page: Page): Promise<void> {
  const hits = await readFooterLinkHits(page);
  expect(hits.length).toBeGreaterThan(0);
  expect(hits.filter((hit) => !hit.reachable)).toEqual([]);
}

/** Asserts the sprite is visible, inside the viewport, and is what a click at its centre would hit. */
async function expectSpriteReachable(page: Page): Promise<void> {
  const sprite = page.locator(SPRITE);
  await expect(sprite).toBeVisible();
  const { top, reachable } = await sprite.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return { top: rect.top, reachable: hit !== null && element.contains(hit) };
  });
  expect(top).toBeGreaterThanOrEqual(0);
  expect(reachable).toBe(true);
}

for (const viewport of VIEWPORTS) {
  test.describe(`Expo yields to the footer at ${viewport.width}x${viewport.height}`, () => {
    test('rests in its corner at scroll 0', async ({ page }) => {
      await openHome(page, viewport);
      await scrollToOffset(page, 0);
      await expectAtRest(page);
    });

    test('at the bottom with the bubble open: links uncovered, Expo above the footer and reachable', async ({ page }) => {
      await openHome(page, viewport);
      await expect(page.locator(BUBBLE_DISMISS)).toHaveCount(1);
      await scrollToBottom(page);
      await expectFooterLinksUncovered(page);
      await expectAboveFooter(page);
      await expectSpriteReachable(page);
    });

    test('the sprite stays clickable at the bottom and toggles the bubble', async ({ page }) => {
      await openHome(page, viewport);
      await scrollToBottom(page);
      await expect(page.locator(BUBBLE_DISMISS)).toHaveCount(1);

      await page.locator(SPRITE).click();
      await expect(page.locator(BUBBLE_DISMISS)).toHaveCount(0);
      await scrollToOffset(page, await page.evaluate(() => window.scrollY));
      await expectFooterLinksUncovered(page);
      await expectAboveFooter(page);

      await page.locator(SPRITE).click();
      await expect(page.locator(BUBBLE_DISMISS)).toHaveCount(1);
    });

    test('tracks the footer while it is half in view', async ({ page }) => {
      await openHome(page, viewport);
      const offset = await page.evaluate(() => {
        const footerHeight = document.querySelector('footer')!.getBoundingClientRect().height;
        return document.documentElement.scrollHeight - window.innerHeight - footerHeight / 2;
      });
      await scrollToOffset(page, offset);
      await expectAboveFooter(page);
    });

    test('drops back to the resting corner after scrolling up', async ({ page }) => {
      await openHome(page, viewport);
      await scrollToBottom(page);
      await expectAboveFooter(page);
      await scrollToOffset(page, 0);
      await expectAtRest(page);
    });
  });
}
