# Handoff — `/learn` index and article pages

**Target:** a design of their own for the seven live `/learn` routes on AIDEMD.DEV: the index (`/learn/`) and six articles (`/learn/<slug>/`). One template serves all six articles.
**Status:** a redesign of existing routes. The site top bar, the site footer, the docs pages and the page copy don't change.
**Source design:** `learn.html` in this package. It shows **two variants** on the design canvas: the index and all six articles, each at 1280 and 390. Pick one (§1).
**Design widths:** desktop **1280px**, mobile **390px**. Layout breakpoints sit at **1000px** and **640px** of page width (§4c).

---

## 1. Pick a variant

| | Variant A — Docs rail | Variant B — Single column |
|---|---|---|
| Source file | `learn-variant-rail.jsx` | `learn-variant-column.jsx` |
| Components | `<LearnRailArticle slug>`, `<LearnRailIndex>` | `<LearnColumnArticle slug>`, `<LearnColumnIndex>` |
| Article shape | Main column: breadcrumb → H1 → answer (2px green rule) → date line → sections → Related. A left rail, sticky on desktop, holds the /learn set (current page marked) and the page's contents. | One 680px column: breadcrumb → H1 → answer card (the answer, then the date line inside it) → numbered contents → sections → Related → the /learn set. The comparison tables break out to 1080px. |
| Index shape | Numbered rows: number · title + first sentence · path + date | 3 × 2 grid of numbered cards (2 columns ≤ 1000px, 1 ≤ 640px) |
| Where neighbours are | Always in view beside the article on desktop; below the article on mobile | At the end of every page |
| Comparison tables at 1280 | 904px main column; the 6-column table (880px min) fits without scrolling | 1080px; more room per cell |
| Below 1000px | Rail drops under the article; contents hidden | Unchanged order; tables return to the column width |
| Client-side JS | **None** | **None** |

**Recommendation: ship A (Docs rail).** Most readers land on one article from a search or an answer-engine citation, and the next thing they usually need is a neighbouring /learn page or the docs. A keeps the whole set and the page's contents in view beside the article without anything going between the H1 and the answer: the rail comes *after* the article in the HTML, and CSS grid places it on the left. Its left-rail-plus-column shape also matches the docs shell, so moving between /learn and /docs feels like the same site. B is the better choice if you'd rather have one identical reading order on every width and wider tables. It's simpler, but on desktop a reader has to reach the end of the page to find the neighbours.

Both variants pass the same checks (§10): no script, the answer right after the H1, all text present, axe clean, Lighthouse 100/100/100/100 on the pages measured.

The rest of this handoff assumes A. **Variant B substitution** notes are inline.

---

## 2. What to ship

The seven routes keep their URLs. The build already renders the pages from `content/*.md`; what changes is the markup and the styles it renders into.

```
/learn/                                          ← index template (§4a)
/learn/intent-driven-engineering/                ← article template (§4b), one per content file
/learn/spec-driven-vs-intent-driven-development/
/learn/spec-kit-alternatives/
/learn/claude-code-subagents-pipeline/
/learn/mcp-server-for-development-workflow/
/learn/open-source-agentic-sdlc-framework/
learn.css                                        ← all /learn styles, scoped under .ln
```

No new build step, no client bundle, no fonts beyond the JetBrains Mono the site already loads.

---

## 3. Source files

| File (this package) | What it is | Ship? |
|---|---|---|
| `learn.css` | All styles, scoped under `.ln`; tokens at the top (§6) | **Yes.** Import once for the /learn routes. Map the custom properties to the site's `:root` names if you prefer (§6a). |
| `learn-shared.jsx` | The template primitives: breadcrumb, answer header, date line, anchored headings, paragraph/list/glossary/FAQ/table/code blocks, Related, the /learn set, contents. All pure functions: no state, effects or handlers. | **Port** into the site's components (they're plain React; in a static export they render on the server). Drop `SiteTopStandIn` / `SiteFootStandIn` and use the real chrome. |
| `learn-variant-rail.jsx` | Variant A page layouts (article + index) | **Port** (or `learn-variant-column.jsx` for B) |
| `learn-variant-column.jsx` | Variant B page layouts | Only for B |
| `learn-content.jsx` | The six articles as structured data, generated from `content/*.md` by `tools/gen_content.py`; plus the index header | **No.** Prototype data only; the site keeps rendering from the markdown. Its block model (§4d) is the mapping to follow. |
| `learn.html` | The design canvas (both variants, all pages, both widths) | **No** |
| `design-canvas.jsx` | Canvas harness, unchanged; included so `learn.html` opens on its own | **No** |
| `static-preview/` | Every page in both variants, server-rendered to plain HTML with **no `<script>`**: proof the content stands without JS, and the reference markup for §4 | **No.** Reference only. Open `a-*.html` in a browser. |
| `tools/gen_content.py` | Regenerates `learn-content.jsx` from `content/` after copy edits, so the canvas stays current | No |
| `content/` | The six markdown files as received with the brief | Already in the site |

---

## 4. The templates (site version)

### 4a. Index — `/learn/` (Variant A)

```html
<div class="ln ln-a ln-ix">
  <!-- site top bar (existing) -->
  <main class="ln-main" id="main">
    <div class="ln-wrap">
      <nav class="ln-crumbs" aria-label="Breadcrumb"><ol>
        <li><a href="https://aidemd.dev/">home</a></li>
        <li aria-current="page">learn</li>
      </ol></nav>
      <header class="ln-head">
        <h1 class="ln-h1">Intent-driven engineering guides and comparisons</h1>
        <p class="ln-answer">These six pages answer …</p>
        <p class="ln-meta">Updated <time datetime="2026-11-27">2026-11-27</time> · <span class="by">Lowmeadow LLC</span></p>
      </header>
      <ol class="ln-ixlist">
        <li><div class="ln-ixrow" id="learn-intent-driven-engineering">
          <span class="n" aria-hidden="true">01</span>
          <div><h2 class="ln-h2"><a href="/learn/intent-driven-engineering/">What is intent-driven engineering?</a></h2>
               <p>{first sentence of the article's answer}</p></div>
          <div class="side"><span>/learn/intent-driven-engineering/</span><span>Updated <time …>2026-11-27</time></span></div>
        </div></li>
        … five more, in the brief's order …
      </ol>
      <div class="ln-prose ln-ixrel"><section class="ln-sec ln-related">… Related (§4e) …</section></div>
    </div>
  </main>
  <!-- site footer (existing) -->
</div>
```

- The whole row is clickable (the title link's `::after` covers it). Only the title is a link in the HTML, so each row has one link with one accessible name.
- Entry titles are the articles' H1s. The line under each is the **first sentence of that article's answer paragraph**, verbatim (see Open items: the brief's descriptions weren't supplied).
- Entry order is fixed: intent-driven engineering · spec-driven vs intent-driven development · spec-kit alternatives · Claude Code subagents pipeline · MCP server for development workflow · open source agentic SDLC framework.
- **Variant B substitution:** `ln-b ln-ix`; the answer and date line sit inside `<div class="ln-box">`; the list is `<ol class="ln-ixgrid">` of `<div class="ln-ixcard">` with the same children (number, h2, p, `.side`).

### 4b. Article — `/learn/<slug>/` (Variant A)

```html
<div class="ln ln-a">
  <!-- site top bar (existing) -->
  <main class="ln-main" id="main">
    <div class="ln-wrap">
      <article class="ln-art">
        <nav class="ln-crumbs" aria-label="Breadcrumb"><ol>
          <li><a href="https://aidemd.dev/">home</a></li>
          <li><a href="https://aidemd.dev/learn/">learn</a></li>
          <li aria-current="page">intent-driven engineering</li>
        </ol></nav>
        <header class="ln-head">
          <h1 class="ln-h1">What is intent-driven engineering?</h1>
          <p class="ln-answer">Intent-driven engineering is a way of building software …</p>   <!-- nothing between h1 and this -->
          <p class="ln-meta">Updated <time datetime="2026-11-27">2026-11-27</time> · <span class="by">Lowmeadow LLC</span></p>
        </header>
        <div class="ln-prose">
          <section class="ln-sec" aria-labelledby="{id}">
            <h2 class="ln-h2" id="{id}"><a href="#{id}">{H2 text}</a></h2>
            … blocks (§4d) …
          </section>
          … one section per H2 …
          <section class="ln-sec ln-related" aria-labelledby="related">… (§4e) …</section>
        </div>
      </article>
      <aside class="ln-rail">               <!-- AFTER the article in source; grid puts it on the left -->
        <div class="ln-rail-in">
          <nav class="ln-set" aria-labelledby="set-h">
            <p class="ln-rail-h" id="set-h"><a href="https://aidemd.dev/learn/">learn</a></p>
            <ol><li><a href="…" aria-current="page"><span class="n">01</span><span>intent-driven engineering</span></a></li> … </ol>
          </nav>
          <nav class="ln-toc" aria-labelledby="toc-h">
            <p class="ln-rail-h" id="toc-h">contents</p>
            <ol><li><a href="#{id}">{H2 text}</a></li> … every H2, including Related …</ol>
          </nav>
        </div>
      </aside>
    </div>
  </main>
  <!-- site footer (existing) -->
</div>
```

- **Answer first:** in source order the only things before the answer are the breadcrumb and the H1. The answer paragraph is the first element after the H1. The date line follows it, as in the markdown.
- **Breadcrumb page names** (lower case, from the brief's list): `intent-driven engineering`, `spec-driven vs intent-driven development`, `spec-kit alternatives`, `Claude Code subagents pipeline`, `MCP server for development workflow`, `open source agentic SDLC framework`. The `/` separators are CSS, not text.
- **Updated** is the page's own `Updated YYYY-MM-DD` line from its markdown, in a `<time datetime>`. Author and publisher are "Lowmeadow LLC", as plain text with no link.
- **Variant B substitution:** `ln ln-b`; wrap the answer and the date line in `<div class="ln-box">` (still nothing between the H1 and the answer's text). After the header add `<nav class="ln-contents">` with the same contents list. Drop the `<aside>` and instead put `<div class="ln-end">` with the same `.ln-set` nav after `</article>`.

### 4c. Layout and breakpoints

- `.ln` is a container (`container-type: inline-size`), and every responsive rule is a **container query** on it. On the site `.ln` is full width, so the thresholds are page widths: **≤ 1000px** and **≤ 640px**. (The canvas needs container queries because artboards aren't viewports. If the site prefers media queries, the same two thresholds work.)
- A desktop: `.ln-wrap` max 1280px, padding `44px 40px 0`; grid `232px | 64px gap | 1fr` → main column 904px at 1280. Prose children cap at 680px; tables use the full 904px.
- A ≤ 1000px: one column; the rail follows the article 60px below it; the contents nav is hidden (the /learn set stays).
- B: `.ln-wrap` max 760px (680px column); tables `width: min(1080px, 100cqw − 80px)` centred on the column; ≤ 1000px tables go back to the column width.
- ≤ 640px (both): padding `24px 20px 0`; type steps down (§6d); glossary and Related go to one column; tables bleed to the right edge and scroll sideways; the `#` heading marker moves inline.
- **Footer:** `.ln` is a min-height flex column and `.ln-main` grows, with `padding-bottom: 80px`. The footer therefore sits 80px below the content and at the viewport bottom on a short page. If the site layout already positions its footer, keep `padding-bottom: 80px` on `.ln-main` and drop the flex rules.
- **Sticky:** the A rail is `position: sticky; top: 80px` (clears the sticky site top bar). Headings, glossary entries and index rows have `scroll-margin-top: 80px`. If the real top bar isn't ~52px high, adjust both.

### 4d. Markdown → markup (the block model)

| Markdown | Markup | Notes |
|---|---|---|
| `# …` | `h1.ln-h1` | once, first |
| first paragraph | `p.ln-answer` | immediately after the H1 |
| `Updated YYYY-MM-DD · Lowmeadow LLC` | `p.ln-meta` | `Updated <time datetime>date</time> · <span class="by">…</span>` |
| `## …` | `section.ln-sec[aria-labelledby]` > `h2.ln-h2#id > a[href="#id"]` | every heading self-links; `#` drawn by CSS |
| `### …` | `h3.ln-h3#id > a[href="#id"]` | |
| paragraph | `p` | |
| `- …` list | `ul.ln-ul > li` | square accent bullet |
| list under an H2 containing "Glossary" (`- **Term**: definition`) | `dl.ln-gloss > div#term-id > dt > a[href="#term-id"] + dd` | the term/definition split replaces the markdown colon; each term is linkable |
| `## Frequently asked questions` then `### Q` + paragraph(s) | `div.ln-faq > div > h3 + p` | **all answers visible**: no `<details>`, no toggles |
| paragraph immediately before a table | `<caption>` of that table | |
| table | `div.ln-tbl[role=region][tabindex=0][aria-labelledby=caption-id] > table` | first column `th[scope=row]`, sticky; header `th[scope=col]` |
| table cell `N (as of YYYY-MM-DD)` | `<span class="v">N</span> <span class="asof">(as of YYYY-MM-DD)</span>` | same text, value on one line and the date under it |
| table cell starting `unknown` | `td.unk` | dimmed italic |
| column whose cells are all `N (as of …)` or `unknown` | `.num` on its `th`/`td` | right-aligned, tabular figures (GitHub stars) |
| ```` ```bash ```` fence | `div.ln-code > div.ln-code-h{lang} + pre[tabindex=0] > code` | `$ ` prompt is CSS (not copied); `pre` is focusable because it scrolls on phones |
| `\[VERIFY…\]`, `\[NEEDS COLLECTION…\]` (and the unescaped forms in tables) | `span.ln-mk` | shown exactly as written: amber dashed outline |
| `**bold**` | `strong` | |
| `[text](url)` | `a` | external hosts get a CSS `↗` |
| `## Related` + list | §4e | |

**Ids:** lower-case the heading text, turn each run of non-alphanumerics into `-`, trim the dashes, and add `-2`, `-3` on a repeat. Glossary terms and FAQ questions get ids the same way. Example: `## Is intent-driven development just waterfall with more markdown?` → `#is-intent-driven-development-just-waterfall-with-more-markdown`. `tools/gen_content.py` (`slug`, `uid`) is the reference.

### 4e. Related

```html
<section class="ln-sec ln-related" aria-labelledby="related">
  <h2 class="ln-h2" id="related"><a href="#related">Related</a></h2>
  <ul class="ln-rel">
    <li><a href="https://aidemd.dev/learn/spec-kit-alternatives/"><span class="t">Spec-kit alternatives compared</span><span class="u">/learn/spec-kit-alternatives/</span></a></li>
  </ul>
</section>
```

Each card shows the link text and its path, so a reader can tell docs (`/docs/…`) from /learn (`/learn/…`). Links and their order come from the page's own `## Related` list. The index has no Related list in `content/`, so it reuses two link texts that already appear in the articles' lists (see Open items).

---

## 5. Site chrome and nav

- **No change** to the top bar or the footer. The prototype draws stand-ins (dashed amber outline, "stand-in" tag) taken from the live site: `$ aidemd.dev` · docs · brain · observer · github ↗ · npm ↗ · discord ↗, and footer `© 2026 Lowmeadow LLC` · install · github ↗ · discord ↗ · learn · privacy. Use the real components.
- The live footer already links `learn`. Adding `learn` to the top bar is not part of this brief.
- Within /learn, navigation between pages is the breadcrumb, the /learn set (A: rail; B: end of page) and Related.

---

## 6. Tokens — colours, type, spacing

### 6a. Colour (all from the site's `:root`)

| `learn.css` | Value | Site token (per the theme notes) | Used for |
|---|---|---|---|
| `--bg` | `#0d0b08` | `--color-bg` | page |
| `--card` | `#16120d` | `--color-card` | tables, Related cards, B answer card, B index cards, top-bar stand-in |
| `--deep` | `#0a0906` | third surface | code blocks, table header row |
| `--fg` | `#e8dfce` | `--color-fg` | H1–H3, answer, table row heads, current breadcrumb, author name |
| `--d72` | `rgba(232,223,206,.72)` → 7.9:1 | dim 72% | body text, meta, breadcrumb links, table cells, rail links |
| `--d55` | `rgba(232,223,206,.55)` → 5.0:1 | dim 55% | paths, `(as of …)`, `unknown`, index numbers in the rail, `#` markers |
| `--d38` | `rgba(232,223,206,.38)` → 2.9:1 | dim 38% | defined but **not used for text** |
| `--line` | `rgba(232,223,206,.12)` | border 12% | every rule and border |
| `--hover` | `rgba(232,223,206,.05)` | hover 5% | row/link hover, current rail item, `:target` glossary entry |
| `--accent` | `#3d6b4a` | forest green | answer rule, current-page bars, bullets, code-block left rule, card hover border. **Never text** |
| `--green` | `#6aaa7c` → 7.2:1 | green as text/icon | links, index numbers, `$` prompt, focus rings, `:target` headings |
| `--warn` | `#d6b25a` → 9.7:1 | semantic amber | **only** the `[VERIFY]` / `[NEEDS COLLECTION]` markers and the stand-in tags |
| — | `#1b1712` | card + hover, flattened | table row hover, Related card hover |

Contrast is measured on all three surfaces: `--d72` ≥ 7.7:1 and `--d55` ≥ 4.97:1 on `#0d0b08` / `#16120d` / `#0a0906`. `#7aa6d6` and `#ff5f56` aren't used.

### 6b. Type

JetBrains Mono only (400, 500, 600). Base `15px / 1.7`.

| Element | Desktop | ≤ 640px |
|---|---|---|
| H1 | 34px / 1.2, 600, −0.4px | 26px / 1.25 |
| Answer | 18px / 1.65, `--fg` | 16.5px |
| H2 | 22px / 1.35, 600 | 19px |
| H3 | 17px / 1.45, 600 (FAQ questions 16px) | 16px |
| Body, lists, glossary | 15px / 1.7, `--d72` | same |
| Index row title (A) | 20px | 17px |
| Index card title (B) | 18px / 1.4 | same |
| Tables | 13.5px / 1.6; header 12px 600; `(as of)` 12px | same |
| Code | 14px / 1.6; language label 12px | same |
| Breadcrumb, meta, rail, contents, captions | 13px / 1.5 | same |
| Paths, rail headings | 12px | same |
| Review markers | 12.5px 500 | same |

### 6c. Spacing (site scale only: 4 8 12 14 16 18 20 24 28 32 40 44 60 64 80)

| Thing | Value |
|---|---|
| Page padding | `44px 40px 0` (≤ 640: `24px 20px 0`) |
| A grid | rail 232px, gap 64px |
| Breadcrumb → H1 → answer → meta | 20 / 20 / 20 (≤ 640: 16 / 16 / 20) |
| A answer rule | 2px, text inset 20px (16 ≤ 640); header bottom rule after 32px (28) |
| B answer card | padding `24px 28px` (20), 3px accent left border, radius 6; meta 20px below the answer, rule + 16px |
| Between sections | 60px (44 ≤ 640) |
| Inside a section | 16px between blocks; H3 32px above; code 20px; table 24px |
| List items | 8px apart, bullet indent 20px |
| Glossary row | 16px vertical, term column 200px, gap 24px |
| FAQ item | 20px vertical; answer 8px under its question |
| Table cells | `12px 16px` (`12px 14px` ≤ 640); caption `14px 16px`; radius 6 |
| Code | header `8px 16px`; body 16px; radius 6 |
| Related | grid gap 12px; card `16px 18px`; radius 6 |
| Rail | sticky `top: 80px`; groups 32px apart; items `8px 12px`; heading inset 14px |
| B contents | 20px above and below, two columns, 32px gap |
| A index rows | `28px` vertical; columns 64px · 1fr · 260px, gap 24px |
| B index cards | gap 16px, padding 24px (20 ≤ 640) |
| Main → footer | 80px |

---

## 7. External links to verify

Every link in the pages comes from `content/` or the live site chrome. Check that each resolves, in particular the docs pages the copy points to:

| Target | Used by |
|---|---|
| `https://aidemd.dev/docs/hooks/` | subagents pipeline (×2). **Confirm the Hooks docs page exists at this path**; the /observer handoff assumed a Hooks section that hadn't shipped yet. |
| `https://aidemd.dev/docs/tools/` | MCP server |
| `https://aidemd.dev/docs/agents/` | subagents pipeline |
| `https://aidemd.dev/docs/commands/`, `/docs/commands/aide/` | subagents pipeline, intent-driven engineering |
| `https://aidemd.dev/docs/methodology/`, `/aide-spec/`, `/cascading-alignment/`, `/brain-aide/`, `/automated-qa/` | several pages |
| `https://aidemd.dev/docs/` | MCP server, agentic SDLC, index Related |
| `https://aidemd.dev/observer/` | subagents pipeline (×2) |
| `https://aidemd.dev/learn/<slug>/` (all six) | cross-links, Related, the /learn set, index |
| `https://github.com/aidemd-mcp/server`, `https://www.npmjs.com/package/@aidemd-mcp/server` | agentic SDLC; site chrome |
| `https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html` | spec-driven vs intent-driven |
| `https://www.thoughtworks.com/radar/techniques/spec-driven-development` | spec-driven vs intent-driven |
| Breadcrumb `home` → `https://aidemd.dev/`, `learn` → `https://aidemd.dev/learn/` | every page |

The content uses absolute `https://aidemd.dev/…` URLs; relative paths work the same on the site.

---

## 8. Functional dependencies

**No client-side JavaScript is needed on any /learn page, in either variant.** Every component is a pure render. `static-preview/` holds every page as plain HTML with no `<script>` tag.

What looks interactive is CSS:
- **Heading anchors:** each heading's text is a link to its own `#id`; the `#` is a CSS pseudo-element with empty alt text, so it's neither read aloud nor copied. A targeted heading turns green (`:target`); a targeted glossary entry gets a hover background.
- **Sticky rail (A):** `position: sticky`.
- **Responsive layout:** container queries (§4c).
- **Wide tables:** an `overflow-x: auto` region with `tabindex="0"` and the caption as its name, so keyboard users can scroll it. The first column is `position: sticky`.
- **Code on phones:** `pre` scrolls sideways and is focusable.
- **Index rows / cards:** fully clickable through the title link's `::after`.
- **FAQ:** always expanded. Nothing is hidden behind interaction, so the visible FAQ and glossary text can feed the build's structured data directly (FAQ: `.ln-faq` question `h3` + answer `p`; glossary: `dl.ln-gloss` `dt` + `dd`).
- **Reduced motion:** there are no animations; a `prefers-reduced-motion` guard is included anyway.

The only things removed at ≤ 1000px are navigation (A's contents list). All content shows at every width.

---

## 9. Copy reference

**Article copy is `content/*.md`, verbatim.** The template adds no words to an article beyond the fixed labels below. `learn-content.jsx` is generated from those files; a check (§10) confirms every heading, paragraph, list item, table cell, FAQ, link text and marker appears unchanged in the rendered HTML.

**Index copy (from the brief):**
- H1: `Intent-driven engineering guides and comparisons`
- Answer: `These six pages answer what intent-driven engineering is, how it differs from spec-driven development, which spec-kit alternatives exist, how a Claude Code subagents pipeline runs, how to install the AIDE MCP server (intent-driven, aidemd), and how it maps to an agentic SDLC.`
- Date line: `Updated 2026-11-27 · Lowmeadow LLC` (newest article date; see Open items)
- Entry titles: the six H1s. Entry lines: the first sentence of each answer:
  1. `Intent-driven engineering is a way of building software in which a short written statement of intent, covering what a module is for and what success and failure look like, is the contract that planning, building and testing all work from.`
  2. `Spec-driven development builds from a specification written up front, while intent-driven development builds from a short statement of what each module is for and how to tell it is right, kept beside the code.`
  3. `The main spec-kit alternatives are OpenSpec, BMAD-METHOD, superpowers, Kiro, Tessl, Agent OS and Task Master, plus intent-driven AIDE (aidemd) for teams that want the spec kept as short .aide files beside the code.`
  4. `A Claude Code subagents pipeline is a chain of separate agents, each started with fresh context to do one stage of the work and to hand its result to the next through files rather than chat memory.`
  5. `@aidemd-mcp/server is the MCP server for aidemd, the intent-driven engineering method.`
  6. `AIDE (intent-driven, aidemd) is an open source agentic SDLC framework: it runs the software lifecycle as a pipeline of specialised AI agents in Claude Code, each working from a written intent spec instead of a chat prompt.`
- Entry side: the path (`/learn/<slug>/`) and `Updated <date>`
- Related: `Intent-driven methodology docs` → `/docs/methodology/`, `aidemd docs` → `/docs/`

**Fixed template labels (from the brief):** `Frequently asked questions` · `Related` · `Updated` · `as of` · `home` · `learn`.

**Template label added by this design:** `contents` (heading of the contents list: A rail, B under the header). See Open items.

**Derived, not written:** breadcrumb page names (the brief's list), the numbers `01`–`06`, Related card paths, the `Breadcrumb` aria-label.

---

## 10. Validation checklist

Run against `static-preview/` before handoff; repeat on the built site:

- [x] **No script:** every page renders from HTML alone (0 `<script>` tags in `static-preview/`).
- [x] **Answer first:** on all seven pages, the element right after `</h1>` is the answer paragraph (in B, inside `.ln-box`).
- [x] **All text present:** every line of every `content/*.md` appears verbatim in the rendered article. The one structural change is in glossaries, where `Term:` becomes `dt` + `dd`.
- [x] **axe-core 4.10** (WCAG 2 A/AA + best practice): 0 violations, all 14 pages × 1280 and 390.
- [x] **Lighthouse 12.2** on the static pages: 100 performance / 100 accessibility / 100 best practices / 100 SEO, desktop and mobile. The SEO and best-practice scores need a `<meta name="description">` and a favicon, which the site already supplies.
- [ ] Built pages match the artboards at **1280** and **390** (chrome excepted).
- [ ] Every heading, glossary term and FAQ question has an id, and `#id` URLs land below the sticky top bar.
- [ ] The two comparison tables render as `<table>` with caption, `th[scope]`, the `(as of …)` dates and the `unknown` cells as given.
- [ ] FAQ answers visible without interaction; the structured data built from them matches the visible text.
- [ ] No horizontal page scroll at 375–390 (tables and code scroll inside their own frames).
- [ ] Footer 80px below the content, at the viewport bottom on a short page (the index at a tall viewport).
- [ ] Every link in §7 resolves.
- [ ] "AIDE" is always paired with "intent-driven" or "aidemd" in the template's own text. The template adds none; the copy is the founder's.

---

## 11. Files in this handoff

```
learn-handoff/
├── handoff.md                 this file
├── learn.html                 design canvas: index + 6 articles × A/B × 1280/390 (28 artboards)
├── learn.css                  styles (ship)
├── learn-shared.jsx           primitives (port)
├── learn-variant-rail.jsx     Variant A (port)
├── learn-variant-column.jsx   Variant B
├── learn-content.jsx          generated page data (prototype only)
├── design-canvas.jsx          canvas harness, unchanged
├── static-preview/            14 pages (a-*, b-*) as script-free HTML + learn.css
├── tools/gen_content.py       regenerates learn-content.jsx from content/
└── content/                   the six articles as received
```

**Site repo:** new `learn.css`; the /learn index and article templates rebuilt to §4 (Variant A). No other route changes.

---

## 12. Out of scope

- The page copy (`content/*.md`), including the `[VERIFY]` / `[NEEDS COLLECTION]` markers, which are shown as given.
- The site top bar, the footer and the docs pages.
- Structured data, share images and the markdown copies: the build generates those from the content.
- A search box, filtering, or a copy button on code blocks (a copy button would need JS).

---

## Open items

1. **Index descriptions.** The brief says a description is available for each index entry, but none came with it. The design uses the first sentence of each article's answer, verbatim. If the founder has descriptions, they replace those lines with no layout change. The B cards were sized for descriptions of about 1–3 sentences.
2. **Index date.** `content/` gives no date for the index; the design shows the newest article date (2026-11-27). Confirm what "true last-updated" means for the index (newest article, or the index's own edit date).
3. **Index Related.** There is no Related list for the index in `content/`. The design reuses two link texts from the articles' lists (`Intent-driven methodology docs`, `aidemd docs`). Confirm or supply the list.
4. **New label `contents`.** It's the only template text not in the brief's fixed labels. Approve it, rename it, or drop the heading (the list still works without it).
5. **Glossary colon.** In the two glossaries, the markdown's `**Term**: definition` renders as a definition list (term, then definition), so the colon isn't shown. Everything else is character-for-character.
6. **Spec-driven vs intent-driven has no FAQ.** The brief's table lists an FAQ for this page, but `content/spec-driven-vs-intent-driven-development.md` has none. Nothing was drawn for it. If one is added under `## Frequently asked questions`, the template picks it up.
7. **Review markers on the live site.** `[VERIFY]` / `[NEEDS COLLECTION]` show as amber dashed tags, as given. Decide whether pages ship to production while markers remain; a marker inside the answer would be quoted by answer engines. None is in an answer paragraph today; all are in section bodies, FAQ answers and table cells.
8. **Breadcrumb page names** use the brief's §3 list, so case varies (`Claude Code subagents pipeline` vs `spec-kit alternatives`). Confirm.
9. **Top-bar height.** Sticky offsets assume a ~52px top bar (`top: 80px`, `scroll-margin-top: 80px`). Adjust to the real bar.
10. **Hooks docs link.** `/docs/hooks/` is linked twice from the pipeline article; check it exists (see §7).
11. **Stand-in chrome.** The top bar and footer in the prototype are approximations of the live site, marked as stand-ins; the build keeps the real ones.
