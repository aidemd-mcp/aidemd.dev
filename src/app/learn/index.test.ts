import { Children, cloneElement, createElement, isValidElement } from "react";
import type { ReactElement, ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import copyBySlug from "@/data/learn/copyBySlug";
import listTextUnits from "@/data/learn/checkCopyRules/listTextUnits";
import siteIdentity from "@/data/siteIdentity";
import templateLabels from "@/data/learn/templateLabels";
import type { LearnBlock as LearnBlockRecord, LearnCopy } from "@/types/learn";
import type { SitePage } from "@/types/sitePage";
import ComparisonTable from "./_components/ComparisonTable";
import LearnBlock from "./_components/LearnSection/LearnBlock";
import LearnArticle from "./_components/LearnArticle";
import listContents from "./_components/LearnArticle/listContents";
import learnRoster from "@/data/learn";
import learnIndex from "@/data/learn/learnIndex";
import findSitePage from "@/app/_shared/listSitePages/findSitePage";
import pickNewestModified from "./_shared/pickNewestModified";
import LearnIndexPage, { generateMetadata } from "./page";

const record: LearnCopy = copyBySlug["spec-kit-alternatives"];
const faqRecord: LearnCopy = copyBySlug["intent-driven-engineering"];

function pageFor(copy: LearnCopy, modified?: string): SitePage {
  return {
    urlPath: `/learn/${copy.slug}/`,
    title: copy.title,
    description: copy.description,
    kind: "learn",
    ogImage: `/og/learn/${copy.slug}.png`,
    breadcrumb: [
      { name: templateLabels.breadcrumbHome, urlPath: "/" },
      { name: templateLabels.breadcrumbLearn, urlPath: "/learn/" },
      { name: copy.crumb, urlPath: `/learn/${copy.slug}/` },
    ],
    modified,
  };
}

/**
 * React 18 server rendering cannot await async components (Next does that in
 * the app router), so resolve them here: call every function component, awaiting
 * async ones, and leave components that need a React dispatcher (next/link, the
 * CodeBlock copy button) for the renderer.
 */
async function resolveAsync(node: ReactNode): Promise<ReactNode> {
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<{ children?: ReactNode }>;
  if (typeof element.type === "function") {
    const component = element.type as (props: unknown) => ReactNode | Promise<ReactNode>;
    const isAsync = component.constructor.name === "AsyncFunction";
    try {
      return await resolveAsync(await component(element.props));
    } catch (error) {
      if (isAsync) throw error;
      return element;
    }
  }
  const children = await Promise.all(Children.toArray(element.props.children).map(resolveAsync));
  return cloneElement(element, undefined, ...children);
}

async function render(copy: LearnCopy, modified?: string): Promise<string> {
  const tree = await resolveAsync(
    createElement(LearnArticle, { copy, page: pageFor(copy, modified) }),
  );
  return renderToStaticMarkup(tree as ReactElement);
}

/** Strips tags and decodes the entities React emits, to compare rendered text with record text. */
function decodeText(markup: string): string {
  return markup
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

async function renderBlock(block: LearnBlockRecord): Promise<string> {
  const tree = await resolveAsync(createElement(LearnBlock, { block }));
  return renderToStaticMarkup(tree as ReactElement);
}

describe("LearnArticle", () => {
  it("renders the article in the fixed order, answer right after the H1", async () => {
    const html = await render(faqRecord, "2026-11-27T10:00:00-05:00");
    const order = [
      '<div class="ln ln-a"><main class="ln-main" id="main"><div class="ln-wrap"><article class="ln-art">',
      '<nav class="ln-crumbs" aria-label="Breadcrumb">',
      '<header class="ln-head"><h1 class="ln-h1">',
      '</h1><p class="ln-answer">',
      '<p class="ln-meta">',
      '<section class="ln-sec"',
      `<h2 id="${templateLabels.faqId}" class="ln-h2">`,
      `<section class="ln-sec ln-related" aria-labelledby="${templateLabels.relatedId}">`,
      "</article>",
      '<aside class="ln-rail">',
    ].map((marker) => html.indexOf(marker));
    expect(order.every((index) => index >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("renders the rail after the article: six set links in roster order, one current page, one contents link per heading", async () => {
    const html = await render(faqRecord);
    const rail = html.slice(html.indexOf('<aside class="ln-rail">'));
    const set = rail.slice(rail.indexOf('<nav class="ln-set"'), rail.indexOf('<nav class="ln-toc"'));
    const toc = rail.slice(rail.indexOf('<nav class="ln-toc"'));

    const setLinks = [...set.matchAll(/<a ([^>]*)>/g)]
      .map((match) => ({
        href: /href="([^"]+)"/.exec(match[1])?.[1].replace(/\/$/, ""),
        current: match[1].includes('aria-current="page"'),
      }))
      .filter((link) => link.href !== "/learn");
    expect(setLinks.map((link) => link.href)).toEqual(
      learnRoster.map((entry) => entry.urlPath.replace(/\/$/, "")),
    );
    expect(set.match(/aria-current="page"/g)).toHaveLength(1);
    expect(setLinks.find((link) => link.current)?.href).toBe(`/learn/${faqRecord.slug}`);
    learnRoster.forEach((entry, index) => {
      expect(set).toContain(
        `<span class="n">${String(index + 1).padStart(2, "0")}</span><span>${entry.crumb}</span>`,
      );
    });
    expect(set).toContain(`<p class="ln-rail-h" id="set-h">`);

    const contents = listContents(faqRecord);
    expect(toc).toContain(`<p class="ln-rail-h" id="toc-h">${templateLabels.contentsLabel}</p>`);
    expect([...toc.matchAll(/<li><a href="#([^"]+)">/g)].map((match) => match[1])).toEqual(
      contents.map((entry) => entry.id),
    );
  });

  it("renders every FAQ question as an anchored H3 followed by its visible answer, with no details element", async () => {
    const html = await render(faqRecord);
    const items = faqRecord.faq ?? [];
    expect(items).toHaveLength(4);
    const questions = [
      ...html.matchAll(
        /<h3 id="([^"]+)" class="ln-h3"><a href="#\1">(.*?)<\/a><\/h3><p>(.*?)<\/p>/g,
      ),
    ];
    expect(questions).toHaveLength(items.length);
    items.forEach((item, index) => {
      expect(decodeText(questions[index][2])).toBe(item.question);
      expect(decodeText(questions[index][3])).toBe(
        item.answer.map((run) => run.text).join(""),
      );
    });
    expect(html).not.toContain("<details");
  });

  it("renders the Related links as cards with the label and the path line", async () => {
    const html = await render(record);
    for (const link of record.related) {
      const path = link.href.replace(/^https?:\/\//, "");
      expect(html).toContain(
        `<span class="t">${link.label}</span><span class="u">${path}</span>`,
      );
    }
  });

  it("renders the byline with the date and the organization", async () => {
    const html = await render(record, "2026-11-27T10:00:00-05:00");
    expect(html).toContain(
      `<p class="ln-meta">${templateLabels.updatedLabel} <time dateTime="2026-11-27">2026-11-27</time> · <span class="by">Lowmeadow LLC</span></p>`,
    );
  });

  it("renders the author alone when no date is known", async () => {
    const html = await render(record);
    expect(html).not.toContain("<time");
    expect(html).toContain('<p class="ln-meta"><span class="by">Lowmeadow LLC</span></p></header>');
  });

  it("gives every section its record id on the H2", async () => {
    const html = await render(record);
    for (const section of record.sections) {
      expect(html).toContain(`<h2 id="${section.id}" class="ln-h2"><a href="#${section.id}">`);
    }
  });

  it("omits the FAQ block when the record has no FAQ", async () => {
    expect(await render(record)).not.toContain(templateLabels.faqHeading);
    expect(await render(faqRecord)).toContain(templateLabels.faqHeading);
  });

  it("renders the visible breadcrumb labels in the page list order, last step unlinked", async () => {
    const html = await render(record);
    expect(html).toMatch(/<a [^>]*href="\/learn\/?">learn<\/a>/);
    expect(html).toContain(`<li aria-current="page">${record.crumb}</li>`);
  });

  it("never reads the review marker", async () => {
    const draft = await render({ ...record, status: "draft" });
    const reviewed = await render({ ...record, status: "reviewed" });
    expect(draft).toBe(reviewed);
  });
});

/** The review markers the copy rules define; the same pattern the page wraps. */
const markerPattern = /\[(?:VERIFY|NEEDS COLLECTION)(?::[^\]]*)?\]/g;

/** Where of the units that render through rich-text runs or table cells, the only places a marker is wrapped. */
const markedWherePattern =
  /^(answer|section:.+:(paragraph|list|glossary:.+:definition)|comparison:cell|faq:\d+:answer)/;

/** Lower-cased word tokens (letter first), so numbers, dates and punctuation never count as words. */
function listWords(text: string): string[] {
  return (text.match(/\p{L}[\p{L}\p{N}'’-]*/gu) ?? []).map((word) => word.toLowerCase());
}

/** Every string a page may show: its record text, code, Related paths, the template labels, the author, and the rail's page names. */
function listAllowedText(copy: LearnCopy): string {
  const code = copy.sections.flatMap((section) =>
    section.blocks.flatMap((block) => (block.kind === "code" ? [block.code, block.lang] : [])),
  );
  return [
    ...listTextUnits(copy).map((unit) => unit.text),
    ...code,
    ...copy.related.map((link) => link.href),
    ...Object.values(templateLabels),
    siteIdentity.name,
    ...learnRoster.map((entry) => entry.crumb),
  ].join(" ");
}

const slugs = Object.keys(copyBySlug) as LearnCopy["slug"][];
const comparisonSlugs = slugs.filter((slug) => (copyBySlug[slug].comparison?.rows.length ?? 0) > 0);

describe.each(slugs)("Variant A render of %s", (slug) => {
  const copy: LearnCopy = copyBySlug[slug];

  it("puts the answer right after the H1 and the rail after the article", async () => {
    const html = await render(copy, "2026-11-27T10:00:00-05:00");
    expect(html.split("</h1>")[1].startsWith('<p class="ln-answer">')).toBe(true);
    expect(html.indexOf("</article>")).toBeGreaterThan(-1);
    expect(html.indexOf("</article>")).toBeLessThan(html.indexOf('<aside class="ln-rail">'));
  });

  it("gives every heading and glossary entry an id, and keeps every id on the page unique", async () => {
    const html = await render(copy);
    for (const tag of html.match(/<h[23]\b[^>]*>/g) ?? []) expect(tag).toMatch(/ id="[^"]+"/);
    for (const glossary of html.match(/<dl class="ln-gloss">.*?<\/dl>/g) ?? []) {
      const entries = glossary.match(/<div\b[^>]*>/g) ?? [];
      expect(entries.length).toBeGreaterThan(0);
      for (const tag of entries) expect(tag).toMatch(/ id="[^"]+"/);
    }
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves every contents link to an id on the page", async () => {
    const html = await render(copy);
    const toc = html.slice(html.indexOf('<nav class="ln-toc"'));
    const hrefs = [...toc.matchAll(/<a href="#([^"]+)">/g)].map((match) => match[1]);
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(html).toContain(`id="${href}"`);
  });

  it("is plain server markup: no details, no script, no Tailwind-style class token", async () => {
    const html = await render(copy);
    expect(html).not.toContain("<details");
    expect(html).not.toContain("<script");
    const classValues = [...html.matchAll(/class="([^"]*)"/g)].map((match) => match[1]);
    expect(classValues.length).toBeGreaterThan(0);
    for (const value of classValues) expect(value).not.toMatch(/[[:]/);
  });

  it("contains every word of the record", async () => {
    const text = decodeText(await render(copy));
    for (const unit of listTextUnits(copy)) {
      if (["title", "description"].includes(unit.where)) continue;
      expect(text, unit.where).toContain(unit.text);
    }
  });

  it("wraps every review marker as written and nothing else", async () => {
    const html = await render(copy);
    const expected = listTextUnits(copy)
      .filter((unit) => markedWherePattern.test(unit.where))
      .flatMap((unit) => unit.text.match(markerPattern) ?? []);
    const wrapped = [...html.matchAll(/<span class="ln-mk">(.*?)<\/span>/g)].map((match) =>
      decodeText(match[1]),
    );
    expect(wrapped).toEqual(expected);
  });

  it("adds no words beyond the record, the template labels and the author", async () => {
    // Tags become spaces so adjacent elements (rail links, table cells) do not fuse into one token.
    const text = decodeText((await render(copy, "2026-11-27T10:00:00-05:00")).replace(/<[^>]*>/g, " "));
    const allowed = new Set(listWords(listAllowedText(copy)));
    const extra = [...new Set(listWords(text))].filter((word) => !allowed.has(word));
    expect(extra).toEqual([]);
  });
});

describe("Variant A template words", () => {
  it("never supplies a bare AIDE", () => {
    for (const word of [...Object.values(templateLabels), siteIdentity.name]) {
      expect(word).not.toMatch(/\bAIDE\b/);
    }
  });
});

describe.each(comparisonSlugs)("Variant A comparison table of %s", (slug) => {
  const copy: LearnCopy = copyBySlug[slug];

  it("renders exactly one captioned table inside the record's last section, with every as-of date", async () => {
    const html = await render(copy);
    expect(html.match(/<table/g)).toHaveLength(1);
    const last = copy.sections[copy.sections.length - 1];
    const start = html.indexOf(`<section class="ln-sec wide" aria-labelledby="${last.id}">`);
    expect(start).toBeGreaterThanOrEqual(0);
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section).toContain("<table");
    expect(section).toContain(`<caption id="comparison-caption">`);
    const dated = (copy.comparison?.rows ?? []).flatMap((row) => row.cells).filter((cell) => cell.asOf);
    for (const cell of dated) {
      expect(section).toContain(
        `<span class="asof">(${templateLabels.asOfPrefix} ${cell.asOf})</span>`,
      );
    }
  });
});

describe("ComparisonTable", () => {
  it("renders a captioned region with scoped headers, count columns and dated cells", async () => {
    const html = renderToStaticMarkup(
      createElement(ComparisonTable, {
        table: {
          caption: "Caption text",
          columns: ["Tool", "Stars", "License"],
          rows: [
            { cells: [{ text: "Alpha" }, { text: "1,000", asOf: "2026-11-25" }, { text: "unknown" }] },
            { cells: [{ text: "Beta" }, { text: "unknown" }, { text: "MIT" }] },
          ],
        },
      }),
    );
    expect(html).toContain(
      '<div class="ln-tbl" role="region" aria-labelledby="comparison-caption" tabindex="0">',
    );
    expect(html).toContain('<caption id="comparison-caption">Caption text</caption>');
    expect(html).toContain("min-width:720px");
    expect(html).toContain('<th scope="col">Tool</th>');
    expect(html).toContain('<th scope="col" class="num">Stars</th>');
    expect(html).toContain('<th scope="row">Alpha</th>');
    expect(html).toContain(
      `<td class="num"><span class="v">1,000</span> <span class="asof">(${templateLabels.asOfPrefix} 2026-11-25)</span></td>`,
    );
    expect(html).toContain('<td class="unk">unknown</td>');
  });

  it("widens the table past four columns", () => {
    const html = renderToStaticMarkup(
      createElement(ComparisonTable, {
        table: { caption: "c", columns: ["a", "b", "c", "d", "e"], rows: [] },
      }),
    );
    expect(html).toContain("min-width:880px");
  });

  it("shows a review marker in a cell as written, wrapped in the marker span", () => {
    const html = renderToStaticMarkup(
      createElement(ComparisonTable, {
        table: {
          caption: "c",
          columns: ["Tool", "Note"],
          rows: [{ cells: [{ text: "Alpha" }, { text: "[NEEDS COLLECTION]" }] }],
        },
      }),
    );
    expect(html).toContain('<td><span class="ln-mk">[NEEDS COLLECTION]</span></td>');
  });

  it("sits inside the last section of the spec-kit page, after that section's last list", async () => {
    const html = await render(record);
    const last = record.sections[record.sections.length - 1];
    const start = html.indexOf(`<section class="ln-sec wide" aria-labelledby="${last.id}">`);
    expect(start).toBeGreaterThanOrEqual(0);
    const end = html.indexOf("</section>", start);
    const section = html.slice(start, end);
    expect(html.match(/<table/g)).toHaveLength(1);
    expect(section.indexOf("<table")).toBeGreaterThan(section.lastIndexOf("</ul>"));
  });
});

describe("LearnBlock", () => {
  it("renders a code block as the plain handoff block, with no highlighter", async () => {
    const html = await renderBlock({ kind: "code", lang: "bash", code: "npm install" });
    expect(html).toBe(
      '<div class="ln-code"><div class="ln-code-h">bash</div><pre tabindex="0"><code>npm install</code></pre></div>',
    );
    expect(html).not.toContain("shiki");
  });

  it("renders a list block as ul.ln-ul", async () => {
    const html = await renderBlock({ kind: "list", items: [[{ kind: "text", text: "One" }]] });
    expect(html).toBe('<ul class="ln-ul"><li>One</li></ul>');
  });

  it("renders a glossary as a definition list carrying the record anchors", async () => {
    const html = await renderBlock({
      kind: "glossary",
      terms: [{ id: "term-a", term: "Term A", definition: [{ kind: "text", text: "Means a." }] }],
    });
    expect(html).toBe(
      '<dl class="ln-gloss"><div id="term-a"><dt><a href="#term-a">Term A</a></dt><dd>Means a.</dd></div></dl>',
    );
  });

  it("renders internal links through next/link and external links as plain anchors", async () => {
    const html = await renderBlock({
      kind: "paragraph",
      text: [
        { kind: "text", text: "See " },
        { kind: "link", text: "docs", href: "/docs/hooks/" },
        { kind: "text", text: " and " },
        { kind: "link", text: "site", href: "https://example.com/" },
      ],
    });
    // next/link normalizes the trailing slash from build config, absent in this test process.
    expect(html).toMatch(/^<p>See <a href="\/docs\/hooks\/?">docs<\/a> and /);
    expect(html).toMatch(/<a href="https:\/\/example\.com\/" rel="noopener">site<\/a><\/p>$/);
  });
});

describe("LearnIndexPage", () => {
  async function renderIndex(): Promise<string> {
    const tree = await resolveAsync(createElement(LearnIndexPage));
    return renderToStaticMarkup(tree as ReactElement);
  }

  it("renders the six rows in roster order with each page's H1 and own description", async () => {
    const html = await renderIndex();
    expect(html).toContain(`<h1 class="ln-h1">${learnIndex.h1}</h1>`);
    const ids = [...html.matchAll(/<div class="ln-ixrow" id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids).toEqual(learnRoster.map((entry) => `learn-${entry.slug}`));
    for (const entry of learnRoster) {
      const row = html.split(`id="learn-${entry.slug}"`)[1].split('<div class="ln-ixrow"')[0];
      expect(row).toMatch(/<h2 class="ln-h2"><a [^>]*>([^<]*)<\/a><\/h2>/);
      expect(decodeText(row.match(/<h2 class="ln-h2">.*?<\/h2>/)![0])).toBe(entry.h1);
      expect(decodeText(row.match(/<\/h2><p>(.*?)<\/p>/)![1])).toBe(entry.description);
    }
  });

  it("shows the newest article's date in the header, or the author alone when none is dated", async () => {
    const html = await renderIndex();
    const pages = await Promise.all(learnRoster.map((entry) => findSitePage(entry.urlPath)));
    const newest = pickNewestModified(pages);
    const header = html.match(/<p class="ln-meta">.*?<\/p>/)![0];
    if (newest === undefined) {
      expect(header).toBe('<p class="ln-meta"><span class="by">Lowmeadow LLC</span></p>');
    } else {
      const date = newest.slice(0, 10);
      expect(header).toBe(
        `<p class="ln-meta">Updated <time dateTime="${date}">${date}</time> · <span class="by">Lowmeadow LLC</span></p>`,
      );
    }
  });

  it("dates each row with its own page's date only", async () => {
    const html = await renderIndex();
    for (const entry of learnRoster) {
      const page = await findSitePage(entry.urlPath);
      const side = html
        .split(`id="learn-${entry.slug}"`)[1]
        .split('<div class="ln-ixrow"')[0]
        .match(/<div class="side">.*$/)![0];
      if (page.modified === undefined) {
        expect(side).not.toContain("<time");
      } else {
        const date = page.modified.slice(0, 10);
        expect(side).toContain(`Updated <time dateTime="${date}">${date}</time>`);
      }
    }
  });

  it("links Related to the index record's links and keeps the two records", async () => {
    const html = await renderIndex();
    expect(learnIndex.related.map((link) => link.href)).toEqual(["/docs/methodology/", "/docs/"]);
    for (const link of learnIndex.related) {
      expect(html).toContain(`<span class="t">${link.label}</span><span class="u">${link.href}</span>`);
    }
    const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
    expect(match).not.toBeNull();
    const types = (JSON.parse(match![1].replace(/</g, "<")) as { "@graph": { "@type": string }[] })[
      "@graph"
    ].map((node) => node["@type"]);
    expect(types).toEqual(["CollectionPage", "BreadcrumbList"]);
  });

  it("builds metadata from the page-list entry with the trailing-slash canonical", async () => {
    const metadata = await generateMetadata();
    expect(metadata.alternates?.canonical).toBe("https://aidemd.dev/learn/");
    expect(metadata.openGraph?.url).toBe("https://aidemd.dev/learn/");
  });
});
