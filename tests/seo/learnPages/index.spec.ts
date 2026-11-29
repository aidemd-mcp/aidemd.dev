import fs from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import copyBySlug from '../../../src/data/learn/copyBySlug';
import learnIndex from '../../../src/data/learn/learnIndex';
import learnRoster from '../../../src/data/learn';
import templateLabels from '../../../src/data/learn/templateLabels';
import flattenRichText from '../../../src/service/structuredData/flattenRichText';
import resolveOutFile from '../shared/resolveOutFile';
import readJsonLd from '../shared/readJsonLd';
import textFromHtml from '../shared/textFromHtml';
import type { FaqItem, LearnCopy, LearnIndexCopy } from '../../../src/types/learn';

type LearnPage = {
  urlPath: string;
  copy: LearnIndexCopy;
  article?: LearnCopy;
  faq?: FaqItem[];
  hasGlossary: boolean;
};

const DESKTOP = { width: 1280, height: 800 };
const NARROW_VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 390, height: 844 },
];
const TOP_BAR_HEIGHT = 44;
const INDEX_PATH = '/learn/';

const articles: LearnCopy[] = Object.values(copyBySlug);

const pages: LearnPage[] = [
  { urlPath: INDEX_PATH, copy: learnIndex, hasGlossary: false },
  ...articles.map((copy) => ({
    urlPath: `/learn/${copy.slug}/`,
    copy,
    article: copy,
    faq: copy.faq,
    hasGlossary: copy.sections.some((section) => section.blocks.some((block) => block.kind === 'glossary')),
  })),
];

const articlePages = pages.filter((entry) => entry.article);
const tablePages = articles.filter((copy) => copy.comparison);

/** The collapsed text a visitor reads in an element: runs of whitespace become one space. */
function collapse(text: string | null): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}

/** The `datetime` of the page's date line, or undefined when the page shows no date. */
async function readDateLine(page: Page): Promise<string | undefined> {
  const times = page.locator('p.ln-meta time');
  if ((await times.count()) === 0) return undefined;
  return (await times.first().getAttribute('datetime')) ?? undefined;
}

for (const { urlPath, copy, article, faq, hasGlossary } of pages) {
  const answer = flattenRichText(copy.answer);

  test.describe(urlPath, () => {
    test('the h1 is followed by a paragraph that is the answer', async ({ page }) => {
      await page.goto(urlPath);
      const sibling = await page.locator('h1').evaluate((h1) => ({
        tag: h1.nextElementSibling?.tagName,
        text: h1.nextElementSibling?.textContent,
      }));
      expect(sibling.tag).toBe('P');
      expect(sibling.text).toBe(answer);
    });

    test('FAQPage questions and answers equal the visible FAQ, in order', async ({ page }) => {
      await page.goto(urlPath);
      const nodes = (await readJsonLd(page)).filter((node) => node['@type'] === 'FAQPage');
      if (!faq) {
        expect(nodes, 'no FAQ in the record, no FAQPage').toHaveLength(0);
        return;
      }
      expect(nodes).toHaveLength(1);
      const structured = (
        nodes[0].mainEntity as { name: string; acceptedAnswer: { text: string } }[]
      ).map((question) => ({ name: question.name, text: question.acceptedAnswer.text }));
      const visible = await page.locator('main section h3').evaluateAll((headings) =>
        headings
          .filter(
            (h3) =>
              h3.nextElementSibling?.tagName === 'P' &&
              h3.closest('section')?.querySelector('h2')?.id === 'faq',
          )
          .map((h3) => ({ name: h3.textContent ?? '', text: h3.nextElementSibling?.textContent ?? '' })),
      );
      expect(structured).toEqual(visible);
      expect(visible).toEqual(faq.map((item) => ({ name: item.question, text: flattenRichText(item.answer) })));
    });

    test('DefinedTerm records equal the visible glossary and resolve to ids', async ({ page }) => {
      await page.goto(urlPath);
      const sets = (await readJsonLd(page)).filter((node) => node['@type'] === 'DefinedTermSet');
      if (!hasGlossary) {
        expect(sets, 'no glossary in the record, no DefinedTermSet').toHaveLength(0);
        return;
      }
      expect(sets).toHaveLength(1);
      const terms = sets[0].hasDefinedTerm as { name: string; description: string; url: string }[];
      expect(terms.length).toBeGreaterThan(0);
      for (const term of terms) {
        const fragment = new URL(term.url).hash.slice(1);
        expect(fragment, `${term.name}: url has a fragment`).not.toBe('');
        const item = page.locator(`[id="${fragment}"]`);
        await expect(item, `${term.name}: #${fragment} exists once`).toHaveCount(1);
        const visible = await item.evaluate((div) => ({
          tag: div.tagName,
          inGlossary: div.parentElement?.matches('dl.ln-gloss') ?? false,
          name: div.querySelector('dt')?.textContent ?? '',
          definition: div.querySelector('dd')?.textContent ?? '',
        }));
        expect(visible.tag, `${term.name}: the entry is a div`).toBe('DIV');
        expect(visible.inGlossary, `${term.name}: the entry sits in dl.ln-gloss`).toBe(true);
        expect(visible.name).toBe(term.name);
        expect(visible.definition).toBe(term.description);
      }
    });

    test('BreadcrumbList names equal the visible trail', async ({ page }) => {
      await page.goto(urlPath);
      const lists = (await readJsonLd(page)).filter((node) => node['@type'] === 'BreadcrumbList');
      expect(lists).toHaveLength(1);
      const names = (lists[0].itemListElement as { name: string }[]).map((item) => item.name);
      const trail = await page
        .locator('nav[aria-label="Breadcrumb"] li')
        .evaluateAll((items) => items.map((item) => item.textContent ?? ''));
      expect(names).toEqual(trail);
      if (article) {
        expect(names[names.length - 1], 'the last name is the record crumb').toBe(article.crumb);
      }
    });

    test('every internal link in main resolves to a built file', async ({ page }) => {
      await page.goto(urlPath);
      const hrefs = await page
        .locator('main a[href^="/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
      expect(hrefs.length).toBeGreaterThan(0);
      const missing = hrefs.filter((href) => !fs.existsSync(resolveOutFile(href)));
      expect(missing).toEqual([]);
    });

    test('the raw HTML already holds the answer and every FAQ answer', async ({ request }) => {
      const response = await request.get(urlPath);
      expect(response.ok()).toBe(true);
      const text = textFromHtml(await response.text());
      expect(text).toContain(answer);
      for (const item of faq ?? []) {
        expect(text).toContain(flattenRichText(item.answer));
      }
    });

    test('the page is not noindex', async ({ page }) => {
      await page.goto(urlPath);
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    });

    test('every id on the page is unique and there is no details element in main', async ({ page }) => {
      await page.goto(urlPath);
      const ids = await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id));
      const duplicates = ids.filter((id, position) => ids.indexOf(id) !== position);
      expect(duplicates, 'ids that occur more than once').toEqual([]);
      await expect(page.locator('main details')).toHaveCount(0);
    });

    for (const viewport of NARROW_VIEWPORTS) {
      test(`no horizontal page scroll at ${viewport.width} x ${viewport.height}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto(urlPath);
        const widths = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        expect(widths.scroll).toBeLessThanOrEqual(widths.client);
      });
    }
  });
}

for (const { urlPath, article } of articlePages) {
  const copy = article!;

  test.describe(`${urlPath} article layout`, () => {
    test('the article precedes the rail in document order', async ({ page }) => {
      await page.goto(urlPath);
      const follows = await page.evaluate(() => {
        const art = document.querySelector('article.ln-art');
        const rail = document.querySelector('aside.ln-rail');
        if (!art || !rail) return null;
        return Boolean(art.compareDocumentPosition(rail) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      expect(follows, 'article.ln-art and aside.ln-rail both exist').not.toBeNull();
      expect(follows, 'the rail follows the article').toBe(true);
    });

    test('the rail set lists the six pages in roster order and marks only this page current', async ({ page }) => {
      await page.goto(urlPath);
      const links = await page.locator('aside.ln-rail nav.ln-set ol a').evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          href: anchor.getAttribute('href') ?? '',
          label: anchor.querySelector('span:not(.n)')?.textContent ?? '',
          current: anchor.getAttribute('aria-current'),
        })),
      );
      expect(links.map(({ href, label }) => ({ href, label }))).toEqual(
        learnRoster.map((entry) => ({ href: entry.urlPath, label: entry.crumb })),
      );
      const current = links.filter((link) => link.current !== null);
      expect(current).toEqual([{ href: urlPath, label: copy.crumb, current: 'page' }]);
      await expect(page.locator('aside.ln-rail nav.ln-set [aria-current]')).toHaveCount(1);
    });

    test('every contents link targets an element that exists', async ({ page }) => {
      await page.goto(urlPath);
      const hrefs = await page
        .locator('nav.ln-toc a[href^="#"]')
        .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
      expect(hrefs.length).toBeGreaterThan(0);
      const missing = await page.evaluate(
        (fragments) =>
          fragments.filter((fragment) => !document.getElementById(decodeURIComponent(fragment.slice(1)))),
        hrefs,
      );
      expect(missing).toEqual([]);
    });

    test('a #id URL lands every heading, glossary entry and FAQ question below the top bar', async ({ page }) => {
      await page.setViewportSize(DESKTOP);
      await page.goto(urlPath);
      const ids = await page
        .locator('article.ln-art h2[id], article.ln-art h3[id], article.ln-art dl.ln-gloss > div[id]')
        .evaluateAll((nodes) => nodes.map((node) => node.id));
      expect(ids.length).toBeGreaterThan(0);
      const tops = await page.evaluate(async (targets) => {
        const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const landed: { id: string; top: number }[] = [];
        for (const id of targets) {
          window.scrollTo(0, 0);
          location.hash = id;
          await nextFrame();
          await nextFrame();
          landed.push({ id, top: document.getElementById(id)!.getBoundingClientRect().top });
        }
        return landed;
      }, ids);
      const hidden = tops.filter(({ top }) => top < TOP_BAR_HEIGHT);
      expect(hidden, `ids landing under the ${TOP_BAR_HEIGHT}px top bar`).toEqual([]);
    });

    for (const viewport of NARROW_VIEWPORTS) {
      test(`the rail drops under the article and contents hides at ${viewport.width} x ${viewport.height}`, async ({
        page,
      }) => {
        await page.setViewportSize(viewport);
        await page.goto(urlPath);
        await expect(page.locator('nav.ln-toc')).toBeHidden();
        const boxes = await page.evaluate(() => ({
          articleBottom: document.querySelector('article.ln-art')!.getBoundingClientRect().bottom,
          railTop: document.querySelector('aside.ln-rail')!.getBoundingClientRect().top,
        }));
        expect(boxes.railTop).toBeGreaterThanOrEqual(boxes.articleBottom);
      });
    }
  });
}

for (const copy of tablePages) {
  const comparison = copy.comparison!;
  const urlPath = `/learn/${copy.slug}/`;

  test.describe(`${urlPath} comparison table`, () => {
    test('the table is one captioned region with scoped headers', async ({ page }) => {
      await page.goto(urlPath);
      const region = page.locator('div.ln-tbl[role="region"]');
      await expect(region).toHaveCount(1);
      await expect(region.locator('table')).toHaveCount(1);
      await expect(region.locator('table > caption')).toHaveCount(1);
      const scopes = await region.locator('table').evaluate((table) => ({
        headCells: table.querySelectorAll('thead th').length,
        headColumns: table.querySelectorAll('thead th[scope="col"]').length,
        bodyHeaders: table.querySelectorAll('tbody th').length,
        bodyRows: table.querySelectorAll('tbody th[scope="row"]').length,
      }));
      expect(scopes.headCells).toBe(comparison.columns.length);
      expect(scopes.headColumns).toBe(scopes.headCells);
      expect(scopes.bodyHeaders).toBe(comparison.rows.length);
      expect(scopes.bodyRows).toBe(scopes.bodyHeaders);
    });

    test('every cell reads as its record, dated cells carry as-of, unknown cells are marked', async ({ page }) => {
      await page.goto(urlPath);
      const rows = await page.locator('div.ln-tbl table tbody tr').evaluateAll((trs) =>
        trs.map((tr) =>
          [...tr.children].map((cell) => ({
            text: cell.textContent ?? '',
            unk: cell.classList.contains('unk'),
          })),
        ),
      );
      expect(rows).toHaveLength(comparison.rows.length);
      comparison.rows.forEach((row, rowIndex) => {
        expect(rows[rowIndex], `row ${rowIndex + 1} has every cell`).toHaveLength(row.cells.length);
        row.cells.forEach((cell, cellIndex) => {
          const expected = cell.asOf ? `${cell.text} (${templateLabels.asOfPrefix} ${cell.asOf})` : cell.text;
          const visible = rows[rowIndex][cellIndex];
          expect(collapse(visible.text), `row ${rowIndex + 1}, cell ${cellIndex + 1}`).toBe(expected);
          if (cell.text === 'unknown') {
            expect(visible.unk, `row ${rowIndex + 1}, cell ${cellIndex + 1} is marked unk`).toBe(true);
          }
        });
      });
    });
  });
}

test.describe(`${INDEX_PATH} index rows`, () => {
  test('six rows in roster order with ids, titles, links and descriptions from the records', async ({ page }) => {
    await page.goto(INDEX_PATH);
    const rows = await page.locator('ol.ln-ixlist div.ln-ixrow').evaluateAll((nodes) =>
      nodes.map((row) => ({
        id: row.id,
        title: row.querySelector('h2 a')?.textContent ?? '',
        href: row.querySelector('h2 a')?.getAttribute('href') ?? '',
        description: row.querySelector('p')?.textContent ?? '',
      })),
    );
    expect(rows).toEqual(
      learnRoster.map((entry) => ({
        id: `learn-${entry.slug}`,
        title: copyBySlug[entry.slug].h1,
        href: entry.urlPath,
        description: copyBySlug[entry.slug].description,
      })),
    );
  });

  test('the header date is the newest date on the six article pages', async ({ page }) => {
    const dates: string[] = [];
    for (const entry of learnRoster) {
      await page.goto(entry.urlPath);
      const date = await readDateLine(page);
      if (date) dates.push(date);
    }
    await page.goto(INDEX_PATH);
    const shown = await readDateLine(page);
    if (dates.length === 0) {
      expect(shown, 'no article is dated, so the index shows no date').toBeUndefined();
      await expect(page.locator('p.ln-meta span.by')).toHaveCount(1);
      return;
    }
    const newest = dates.reduce((winner, date) => (Date.parse(date) > Date.parse(winner) ? date : winner));
    expect(shown).toBe(newest);
    await expect(page.locator('p.ln-meta time').first()).toHaveText(newest);
  });

  test('the Related links are the index record links, in order', async ({ page }) => {
    await page.goto(INDEX_PATH);
    const links = await page.locator('div.ln-ixrel ul.ln-rel > li > a').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        label: anchor.querySelector('span.t')?.textContent ?? '',
        href: anchor.getAttribute('href') ?? '',
      })),
    );
    expect(links).toEqual(learnIndex.related.map((link) => ({ label: link.label, href: link.href })));
  });
});
