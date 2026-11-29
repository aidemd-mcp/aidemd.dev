import { test, expect, type Page } from '@playwright/test';
import listBuiltPages from '../shared/listBuiltPages';

const LEARN_HREF = '/learn/';
const COPYRIGHT = '© 2026 Lowmeadow LLC';
const GAP = 80;
const TOP_BAR = 44;
const SIDEBAR_WIDTH = 280;
const NOT_FOUND_PATH = '/no-such-page/';
const DOCS_NOT_FOUND_PATH = '/docs/no-such-page/';
const NOT_FOUND_HEADING = '> route not found (404) — try /docs';
const SIDEBAR = 'aside[aria-label="Documentation"]';
const FULL_WIDTH_SAMPLE = [
  '/',
  '/privacy/',
  '/observer/',
  '/brain/',
  '/brain/recipes/',
  '/learn/',
  '/learn/intent-driven-engineering/',
];
const DOCS_SAMPLE = ['/docs/', '/docs/methodology/', '/docs/methodology/aide-spec/'];
const SHORT_PAGES_DESKTOP = [
  '/privacy/',
  '/learn/',
  '/learn/intent-driven-engineering/',
  '/observer/',
  NOT_FOUND_PATH,
  '/docs/methodology/',
];
const DESKTOP = { width: 1440, height: 900 };
const MOBILE_WIDTH = 375;
const TOLERANCE = 1;

type Box = { x: number; y: number; width: number; height: number; top: number; bottom: number };
type Metrics = {
  clientWidth: number;
  innerHeight: number;
  scrollHeight: number;
  footer: Box;
  main: Box;
  sidebar: Box | null;
};

/** Opens a path and returns the status of its response, so the 404 page can be asserted as a real 404. */
async function open(page: Page, urlPath: string): Promise<number> {
  const response = await page.goto(urlPath);
  await page.locator('footer').first().waitFor();
  return response!.status();
}

/** Reads the viewport, document and element geometry the footer contract is stated in. */
async function readMetrics(page: Page): Promise<Metrics> {
  return page.evaluate((sidebarSelector) => {
    const toBox = (element: Element): Box => {
      const rect = element.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        top: rect.top,
        bottom: rect.bottom,
      };
    };
    const sidebar = document.querySelector(sidebarSelector);
    return {
      clientWidth: document.documentElement.clientWidth,
      innerHeight: window.innerHeight,
      scrollHeight: document.documentElement.scrollHeight,
      footer: toBox(document.querySelector('footer')!),
      main: toBox(document.querySelector('#main')!),
      sidebar: sidebar ? toBox(sidebar) : null,
    };
  }, SIDEBAR);
}

/** Scrolls to an absolute offset and waits one frame so sticky layout has settled before reading. */
async function scrollToOffset(page: Page, offset: number): Promise<void> {
  await page.evaluate(
    (top) =>
      new Promise<void>((resolve) => {
        window.scrollTo(0, top);
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      }),
    offset,
  );
}

let homeFooterHtml: string;

test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  await open(page, '/');
  homeFooterHtml = await page.locator('footer').evaluate((footer) => footer.outerHTML);
  await page.close();
});

test.describe('one identical footer on every built page and the 404', () => {
  for (const urlPath of [...listBuiltPages(), NOT_FOUND_PATH]) {
    test(urlPath, async ({ page }) => {
      const status = await open(page, urlPath);
      if (urlPath === NOT_FOUND_PATH) {
        expect(status).toBe(404);
        await expect(page.locator('h1')).toHaveText(NOT_FOUND_HEADING);
      }

      const footers = page.locator('footer');
      await expect(footers).toHaveCount(1);
      const footer = footers.first();
      await expect(page.locator('#main footer')).toHaveCount(0);
      await expect(page.locator('aside footer')).toHaveCount(0);

      const text = await footer.innerText();
      expect(text).toContain(COPYRIGHT);
      expect(text).toContain('canonical');

      const learnLinks = footer.locator(`a[href="${LEARN_HREF}"]`);
      await expect(learnLinks).toHaveCount(1);
      await expect(learnLinks).toHaveText('learn');

      expect(await footer.evaluate((element) => element.outerHTML)).toBe(homeFooterHtml);
    });
  }
});

/** Resolves once React has hydrated the document, so client-side segment detection has run. */
async function waitForHydration(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll('footer, #main, h1')).some((element) =>
      Object.keys(element).some((key) => key.startsWith('__reactFiber$')),
    ),
  );
}

/** Reads what a visitor gets from the footer (text and every link), independent of how the DOM was built. */
async function readFooterContent(page: Page): Promise<{ text: string; links: { href: string | null; text: string }[] }> {
  return page.locator('footer').evaluate((footer) => ({
    text: (footer as HTMLElement).innerText,
    links: Array.from(footer.querySelectorAll('a')).map((anchor) => ({
      href: anchor.getAttribute('href'),
      text: anchor.textContent ?? '',
    })),
  }));
}

test.describe('an unknown docs-prefixed URL served as the 404 page', () => {
  test(DOCS_NOT_FOUND_PATH, async ({ page, browser }) => {
    const reference = await browser.newPage();
    await open(reference, '/');
    await waitForHydration(reference);
    const homeFooter = await readFooterContent(reference);
    await reference.close();

    const status = await open(page, DOCS_NOT_FOUND_PATH);
    expect(status).toBe(404);
    await expect(page.locator('h1')).toHaveText(NOT_FOUND_HEADING);
    await waitForHydration(page);

    const footers = page.locator('footer');
    await expect(footers).toHaveCount(1);
    await expect(page.locator('#main footer')).toHaveCount(0);
    await expect(page.locator('aside footer')).toHaveCount(0);
    expect(await readFooterContent(page)).toEqual(homeFooter);
  });
});

test.describe('full width, 80px gap and viewport-bottom pinning off docs', () => {
  test.use({ viewport: DESKTOP });

  for (const urlPath of [...FULL_WIDTH_SAMPLE, NOT_FOUND_PATH]) {
    test(urlPath, async ({ page }) => {
      await open(page, urlPath);
      const { clientWidth, innerHeight, scrollHeight, footer, main } = await readMetrics(page);

      expect(footer.x).toBe(0);
      expect(footer.width).toBe(clientWidth);
      expect(footer.bottom).toBeCloseTo(scrollHeight, 0);

      const gap = footer.top - main.bottom;
      if (scrollHeight > innerHeight) {
        expect(Math.abs(gap - GAP)).toBeLessThanOrEqual(TOLERANCE);
      } else {
        expect(gap).toBeGreaterThanOrEqual(GAP - TOLERANCE);
      }
    });
  }
});

test.describe('docs footer closes the content column and the sidebar stays pinned', () => {
  test.use({ viewport: DESKTOP });

  for (const urlPath of DOCS_SAMPLE) {
    test(urlPath, async ({ page }) => {
      await open(page, urlPath);

      const placement = await page.evaluate(() => {
        const main = document.querySelector('#main')!;
        const footer = document.querySelector('footer')!;
        return {
          sameParent: footer.parentElement === main.parentElement,
          footerFollowsMain: Boolean(main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING),
        };
      });
      expect(placement.sameParent).toBe(true);
      expect(placement.footerFollowsMain).toBe(true);

      const initial = await readMetrics(page);
      expect(Math.abs(initial.footer.x - SIDEBAR_WIDTH)).toBeLessThanOrEqual(TOLERANCE);
      expect(Math.abs(initial.footer.x + initial.footer.width - initial.clientWidth)).toBeLessThanOrEqual(TOLERANCE);
      expect(Math.abs(initial.footer.top - initial.main.bottom - GAP)).toBeLessThanOrEqual(TOLERANCE);

      if (urlPath === '/docs/methodology/aide-spec/') {
        expect(initial.scrollHeight).toBeGreaterThan(initial.innerHeight + 900);
      }

      const maxScroll = initial.scrollHeight - initial.innerHeight;
      for (const offset of [0, maxScroll / 2, maxScroll]) {
        await scrollToOffset(page, offset);
        const metrics = await readMetrics(page);
        expect(metrics.sidebar).not.toBeNull();
        expect(Math.abs(metrics.sidebar!.top - TOP_BAR)).toBeLessThanOrEqual(TOLERANCE);
        expect(Math.abs(metrics.sidebar!.bottom - metrics.innerHeight)).toBeLessThanOrEqual(TOLERANCE);
        if (offset === maxScroll) {
          expect(Math.abs(metrics.footer.bottom - metrics.innerHeight)).toBeLessThanOrEqual(TOLERANCE);
        }
      }
    });
  }
});

test.describe('footer pins to the viewport bottom on short pages', () => {
  /** Loads once to read the page height, then reloads in a viewport 400px taller than the page. */
  async function openInTallViewport(page: Page, urlPath: string, width: number): Promise<Metrics> {
    await page.setViewportSize({ width, height: DESKTOP.height });
    await open(page, urlPath);
    const { scrollHeight } = await readMetrics(page);
    await page.setViewportSize({ width, height: scrollHeight + 400 });
    await page.reload();
    await page.locator('footer').first().waitFor();
    return readMetrics(page);
  }

  for (const urlPath of SHORT_PAGES_DESKTOP) {
    test(`${urlPath} at ${DESKTOP.width}`, async ({ page }) => {
      const metrics = await openInTallViewport(page, urlPath, DESKTOP.width);
      expect(Math.abs(metrics.footer.bottom - metrics.innerHeight)).toBeLessThanOrEqual(TOLERANCE);
      expect(metrics.scrollHeight).toBe(metrics.innerHeight);
      if (urlPath === '/docs/methodology/') {
        expect(Math.abs(metrics.sidebar!.bottom - metrics.innerHeight)).toBeLessThanOrEqual(TOLERANCE);
      }
    });
  }

  test(`/docs/methodology/ at ${MOBILE_WIDTH}`, async ({ page }) => {
    const metrics = await openInTallViewport(page, '/docs/methodology/', MOBILE_WIDTH);
    expect(Math.abs(metrics.footer.bottom - metrics.innerHeight)).toBeLessThanOrEqual(TOLERANCE);
    expect(metrics.scrollHeight).toBe(metrics.innerHeight);
    expect(metrics.footer.x).toBe(0);
    expect(metrics.footer.width).toBe(metrics.clientWidth);
  });
});
