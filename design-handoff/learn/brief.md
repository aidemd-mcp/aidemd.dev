# Design brief — `/learn` index and article pages for AIDEMD.DEV

**For:** Claude Design. Run it in the project that already holds the AIDEMD.DEV prototypes (`Terminal.html`, `docs.html`, `brain.html`, the `/observer` handoff), so the new pages belong to the same site.
**Return:** a handoff in the same shape as the `/brain` and `/observer` ones: an HTML prototype, JSX, and a `handoff.md` saying what to ship, the design widths you drew at, and whether anything needs client-side JS and why.

**The design decisions are yours.** This brief gives you the problem, the readers, the real content and the hard constraints. It deliberately does not say how the pages should look: layout, hierarchy, components, section treatment and visual details are for you to decide. If you see two genuinely different directions, show both side by side on a design canvas and say which you'd ship.

---

## 1. What this is and why it needs a design

`/learn` is a section of seven pages: an index and six articles. Each article answers one phrase people search for. The pages are live at https://aidemd.dev/learn/. Today they have no design of their own: they were built from the site's top bar and footer plus the docs prose styles, with no design pass. The founder wants the index and the article pages improved.

## 2. Who reads them

- Most readers arrive from a search result or an answer engine's citation (ChatGPT, Perplexity, Google AI answers), not from the site's own navigation. They land on one article with one question in mind.
- They are developers and technical leads evaluating how to work with AI coding agents. Many are comparing tools (spec-kit, OpenSpec, Kiro and others).
- A reader who lands on one page usually needs a neighbouring /learn page or the canonical docs next.
- Answer engines read the visible HTML, quote mostly from the top third of a page, and ignore embedded structured data.

## 3. What the pages must achieve

These are the section's approved outcomes. They are constraints on the result, not a layout.

- **The answer comes first.** Each article's H1 is worded as the search phrase. The answer paragraph that follows must be the first thing a reader or crawler meets after the H1, with nothing standing between them. In the research, 44% of ChatGPT citations come from a page's first 30%, and headings closely matching the query were cited 41% of the time against 30% for loose matches.
- **The set reads as one section.** The index and the six articles are recognisably one family. They also need to sit comfortably beside the docs, since readers move between the two.
- **Every page shows:**
  - a visible breadcrumb (home / learn / page);
  - its true last-updated date;
  - Lowmeadow LLC credited as author and publisher (no person is named or linked);
  - sections under headings a reader can link to (each heading has an anchor);
  - related links at the end, into the docs and the other /learn pages.
- **The two comparison pages show their comparison as a table.** Tables raised how often Perplexity named the publisher (66% vs 55%). Those are *spec-driven vs intent-driven development* and *spec-kit alternatives*.
- **FAQs are visible on the page** wherever a page has one. The FAQ and glossary text a page shows is the only source of its structured data, so nothing may be hidden or shown only on interaction in a way a crawler can't read.
- **The index lists the six articles in this order** (research priority):
  1. intent-driven engineering
  2. spec-driven vs intent-driven development
  3. spec-kit alternatives
  4. Claude Code subagents pipeline
  5. MCP server for development workflow
  6. open source agentic SDLC framework
- **Static and crawler-readable.** The site is a static export (no server, no API). Every page's full content must be in the HTML without client-side script running.

## 4. Hard constraints

- **Site chrome stays.** The site's existing top bar and the one shared site footer appear on every page. Don't design a new nav or footer for this section. The footer is the same on every page, full width, 80px below the content, and at the viewport bottom when a page is short.
- **Brand tokens** (from the site's `:root`):
  - surfaces `#0d0b08` / `#16120d` / `#0a0906`;
  - text `#e8dfce`, with dims at 72% / 55% / 38% opacity of it;
  - border at 12%, hover at 5%;
  - forest green `#3d6b4a` is the site's only accent. Where green is text or an icon it is `#6aaa7c` (same hue, legible).
  - The site's other semantic colours (`#d6b25a`, `#7aa6d6`, `#ff5f56`) exist but are not general accents.
- **Type:** JetBrains Mono is the only typeface on the site.
- **Spacing:** the site's fixed scale is 4, 8, 12, 14, 16, 18, 20, 24, 28, 32, 40, 44, 60, 64, 80.
- **Accessibility:** WCAG AA contrast for all text (the site recently fixed green text for this reason). Every page should keep Lighthouse at 95 or above in all four categories.
- **Voice:** precise, deliberate, engineering-credible. Never salesy, never vague.
- **Name:** always pair "AIDE" with "intent-driven" or "aidemd", because another AIDE project and the Linux IDS share the name.

## 5. The content (real, not placeholder)

The words are not yours to write, and not to rewrite. They are drafted from research and await the founder's live review, so the wording may still change. Design for the content's shapes and lengths, and use the text as given.

The full text of each article is in `content/`, one markdown file per page, in the same order the page renders. It includes headings, paragraphs, bullet lists, tables, FAQs, inline links and the `[NEEDS COLLECTION]` / `[VERIFY]` markers:

| Page | File | Shape |
|---|---|---|
| What is intent-driven engineering? | `content/intent-driven-engineering.md` | definition, glossary of terms other pages link to, FAQ |
| Spec-driven development vs intent-driven development | `content/spec-driven-vs-intent-driven-development.md` | answer, comparison table, criticisms of spec-driven, FAQ |
| Spec-kit alternatives: nine spec-driven development tools compared | `content/spec-kit-alternatives.md` | answer, comparison table with dated star counts and "unknown" cells, who each tool fits |
| Claude Code subagents pipeline: from spec to QA | `content/claude-code-subagents-pipeline.md` | how-to walking each pipeline stage; links the hooks docs and /observer |
| MCP server for development workflow: install and first run | `content/mcp-server-for-development-workflow.md` | install quickstart with commands, the first run, the tools |
| An open source agentic SDLC framework: intent-driven AIDE | `content/open-source-agentic-sdlc-framework.md` | pipeline stages mapped onto SDLC phases, FAQ |

The articles run from about 780 to 1,680 words.

**The index page:**
- H1: *Intent-driven engineering guides and comparisons*
- Answer: *These six pages answer what intent-driven engineering is, how it differs from spec-driven development, which spec-kit alternatives exist, how a Claude Code subagents pipeline runs, how to install the AIDE MCP server (intent-driven, aidemd), and how it maps to an agentic SDLC.*
- Then the six articles in the order in §3. Each entry has its title, and a description is available if you want one.

**Fixed labels the template uses:**
- "Frequently asked questions"
- "Related"
- "Updated" (as in *Updated 2026-11-27 · Lowmeadow LLC*)
- "as of" (for dated figures)
- breadcrumb names "home" and "learn"

## 6. What happens after

The returned handoff becomes the source of truth for these routes and is implemented pixel-for-pixel, apart from the site top bar and footer. Please name the design widths you used for desktop and mobile in `handoff.md`, so the build can be checked against them.

## 7. Out of scope

- The page copy (§5).
- The site top bar, the footer and the docs pages.
- Structured data, share images and the markdown copies; the build generates those from the content.
