// /learn — shared primitives for the index and the six articles.
// Requires learn-content.jsx (LEARN_INDEX, LEARN_PAGES) and learn.css.
// Every component is pure (no state, no effects, no event handlers), so the site's static export
// renders the full page into HTML and the page needs no client-side script.

const LN_SITE = 'https://aidemd.dev';
const LN_FIXED = {                       // the brief's fixed template labels
  faq: 'Frequently asked questions',
  related: 'Related',
  updated: 'Updated',
  asOf: 'as of',
  home: 'home',
  learn: 'learn',
};
const LN_NEW = { contents: 'contents' };  // template label added by this design — see handoff Open items

// ── existing site chrome: STAND-INS, drawn from the live site so the pages can be judged in context.
// The build keeps the site's real top bar and footer; these are not part of the design.
const LN_TOP_LINKS = [
  ['docs', LN_SITE + '/docs/'], ['brain', LN_SITE + '/brain/'], ['observer', LN_SITE + '/observer/'],
  ['github ↗', 'https://github.com/aidemd-mcp/server'], ['npm ↗', 'https://www.npmjs.com/package/@aidemd-mcp/server'],
  ['discord ↗', 'https://discord.gg/N4NqMXuvTR'],
];
const LN_FOOT_LINKS = [
  ['install', LN_SITE + '/docs/'], ['github ↗', 'https://github.com/aidemd-mcp/server'], ['discord ↗', 'https://discord.gg/N4NqMXuvTR'],
  ['learn', LN_SITE + '/learn/'], ['privacy', LN_SITE + '/privacy'],
];
function SiteTopStandIn({ tag = true }) {
  return (
    <header className={'ln-site-top' + (tag ? ' ln-standin' : '')}>
      <span className="dots" aria-hidden="true"><i style={{ background: '#ff5f56' }}></i><i style={{ background: '#ffbd2e' }}></i><i style={{ background: '#27c93f' }}></i></span>
      <a className="brand" href={LN_SITE + '/'}><b>$</b> aidemd.dev</a>
      <nav aria-label="site">{LN_TOP_LINKS.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</nav>
      <span className="menu" aria-hidden="true">≡ menu</span>
      {tag && <span className="ln-standin-tag" aria-hidden="true">existing site top bar · stand-in</span>}
    </header>
  );
}
function SiteFootStandIn({ tag = true }) {
  return (
    <footer className={'ln-site-foot' + (tag ? ' ln-standin' : '')}>
      <span>© 2026 Lowmeadow LLC</span>
      <div>{LN_FOOT_LINKS.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div>
      {tag && <span className="ln-standin-tag" aria-hidden="true">existing site footer · stand-in</span>}
    </footer>
  );
}

// Page frame: chrome + main + chrome. The footer sits 80px below the content and at the
// viewport bottom on a short page (.ln is a min-height flex column; main grows).
function LearnFrame({ variant, index, chromeTag, children }) {
  return (
    <div className={'ln ln-' + variant + (index ? ' ln-ix' : '')}>
      <SiteTopStandIn tag={chromeTag} />
      <main className="ln-main" id="main">{children}</main>
      <SiteFootStandIn tag={chromeTag} />
    </div>
  );
}

// ── inline tokens: "text" | {a,t} link | {b} bold | {m} review marker
function Inl({ c }) {
  return c.map((t, i) => {
    if (typeof t === 'string') return <React.Fragment key={i}>{t}</React.Fragment>;
    if (t.a) return <a key={i} href={t.a}>{t.t}</a>;
    if (t.b) return <strong key={i}>{t.b}</strong>;
    if (t.m) return <span key={i} className="ln-mk">{t.m}</span>;
    return null;
  });
}
const plain = (c) => c.map((t) => (typeof t === 'string' ? t : t.t || t.b || t.m)).join('');

// ── breadcrumb: home / learn / page
function Crumbs({ page }) {
  return (
    <nav className="ln-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href={LN_SITE + '/'}>{LN_FIXED.home}</a></li>
        {page
          ? <React.Fragment><li><a href={LN_SITE + '/learn/'}>{LN_FIXED.learn}</a></li><li aria-current="page">{page.crumb}</li></React.Fragment>
          : <li aria-current="page">{LN_FIXED.learn}</li>}
      </ol>
    </nav>
  );
}

// ── "Updated 2026-11-27 · Lowmeadow LLC"
function Meta({ date, by }) {
  return <p className="ln-meta">{LN_FIXED.updated} <time dateTime={date}>{date}</time> · <span className="by">{by}</span></p>;
}

// ── headings with an anchor: the heading text links to itself; a "#" is drawn by CSS (not text)
function H({ level, id, children, className = '' }) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return <Tag id={id} className={(level === 2 ? 'ln-h2' : 'ln-h3') + ' ' + className}><a href={'#' + id}>{children}</a></Tag>;
}

// ── table: value + "(as of …)" split onto two lines; "unknown" dimmed; first column sticky
const AS_OF = /^(.*) \((as of \d{4}-\d{2}-\d{2})\)$/;
function cellKind(c) {
  if (c.length === 1 && typeof c[0] === 'string') {
    if (/^unknown\b/.test(c[0])) return 'unk';
    if (AS_OF.test(c[0])) return 'asof';
  }
  return '';
}
function Cell({ c, num }) {
  const k = cellKind(c);
  if (k === 'asof') {
    const [, v, d] = c[0].match(AS_OF);
    return <td className={num ? 'num' : ''}><span className="v">{v}</span> <span className="asof">({d})</span></td>;
  }
  return <td className={(k === 'unk' ? 'unk ' : '') + (num ? 'num' : '')}><Inl c={c} /></td>;
}
function Table({ b }) {
  // numeric column: every body cell is "<digits> (as of …)" or "unknown"
  const numCols = b.head.map((_, j) => b.rows.every((r) => { const c = r[j]; return c.length === 1 && typeof c[0] === 'string' && (/^[\d,]+ \(as of/.test(c[0]) || c[0] === 'unknown'); }) && b.rows.some((r) => /^[\d,]+ /.test(r[j][0])));
  const capId = b.id + '-cap';
  const minW = b.head.length > 4 ? 880 : 720;
  return (
    <div className="ln-tbl" role="region" aria-labelledby={capId} tabIndex={0}>
      <table style={{ minWidth: minW }}>
        {b.caption && <caption id={capId}><Inl c={b.caption} /></caption>}
        <thead><tr>{b.head.map((c, j) => <th key={j} scope="col" className={numCols[j] ? 'num' : ''}><Inl c={c} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Inl c={c} /></th> : <Cell key={j} c={c} num={numCols[j]} />))}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function Code({ b }) {
  return (
    <div className="ln-code">
      <div className="ln-code-h">{b.lang}</div>
      <pre tabIndex={0}><code>{b.text}</code></pre>
    </div>
  );
}

function Gloss({ b }) {
  return (
    <dl className="ln-gloss">
      {b.items.map((x) => (
        <div key={x.id} id={x.id}>
          <dt><a href={'#' + x.id}>{x.term}</a></dt>
          <dd><Inl c={x.c} /></dd>
        </div>
      ))}
    </dl>
  );
}

const lnPath = (href) => (href.startsWith(LN_SITE) ? href.slice(LN_SITE.length) : href.replace(/^https?:\/\//, ''));

// ── Related: cards with the link text and its path (so /docs vs /learn reads at a glance)
function Related({ id, items }) {
  return (
    <section className="ln-sec ln-related" aria-labelledby={id}>
      <H level={2} id={id}>{LN_FIXED.related}</H>
      <ul className="ln-rel">
        {items.map((c, i) => { const a = c.find((t) => t.a); return <li key={i}><a href={a.a}><span className="t">{a.t}</span><span className="u">{lnPath(a.a)}</span></a></li>; })}
      </ul>
    </section>
  );
}

// ── split a page's blocks: header (h1, answer, meta) + sections grouped by h2
function splitPage(page) {
  const [h1, answer, meta, ...rest] = page.blocks;
  const secs = [];
  rest.forEach((b) => { if (b.k === 'h2') secs.push({ h: b, body: [] }); else secs[secs.length - 1].body.push(b); });
  return { h1, answer, meta, secs };
}

function Block({ b }) {
  switch (b.k) {
    case 'p': return <p><Inl c={b.c} /></p>;
    case 'h3': return <H level={3} id={b.id}><Inl c={b.c} /></H>;
    case 'ul': return <ul className="ln-ul">{b.items.map((c, i) => <li key={i}><Inl c={c} /></li>)}</ul>;
    case 'gloss': return <Gloss b={b} />;
    case 'table': return <Table b={b} />;
    case 'code': return <Code b={b} />;
    default: return null;
  }
}

// FAQ: h3 question + its answer paragraph(s), all visible
function Faq({ body }) {
  const qs = [];
  body.forEach((b) => { if (b.k === 'h3') qs.push({ q: b, a: [] }); else qs[qs.length - 1].a.push(b); });
  return (
    <div className="ln-faq">
      {qs.map(({ q, a }) => <div key={q.id}><H level={3} id={q.id}><Inl c={q.c} /></H>{a.map((b, i) => <Block key={i} b={b} />)}</div>)}
    </div>
  );
}

function Section({ s }) {
  const t = plain(s.h.c);
  if (t === LN_FIXED.related) return <Related id={s.h.id} items={s.body[0].items} />;
  const wide = s.body.some((b) => b.k === 'table');
  return (
    <section className={'ln-sec' + (wide ? ' wide' : '')} aria-labelledby={s.h.id}>
      <H level={2} id={s.h.id}><Inl c={s.h.c} /></H>
      {t === LN_FIXED.faq ? <Faq body={s.body} /> : s.body.map((b, i) => <Block key={i} b={b} />)}
    </section>
  );
}

// ── the section list (index + six), current page marked
function LearnSet({ current, idPrefix = 'set' }) {
  return (
    <nav className="ln-set" aria-labelledby={idPrefix + '-h'}>
      <p className="ln-rail-h" id={idPrefix + '-h'}><a href={LN_SITE + '/learn/'}>{LN_FIXED.learn}</a></p>
      <ol>
        {LEARN_PAGES.map((p, i) => (
          <li key={p.slug}><a href={p.href} aria-current={p.slug === current ? 'page' : undefined}><span className="n">{String(i + 1).padStart(2, '0')}</span><span>{p.crumb}</span></a></li>
        ))}
      </ol>
    </nav>
  );
}

// ── contents: the page's H2s
function Contents({ secs, className = 'ln-toc', idPrefix = 'toc' }) {
  return (
    <nav className={className} aria-labelledby={idPrefix + '-h'}>
      <p className="ln-rail-h" id={idPrefix + '-h'}>{LN_NEW.contents}</p>
      <ol>{secs.map((s) => <li key={s.h.id}><a href={'#' + s.h.id}><Inl c={s.h.c} /></a></li>)}</ol>
    </nav>
  );
}

// index: Related links reuse link texts that already appear in the articles' Related lists
const LN_INDEX_RELATED = [
  [{ a: LN_SITE + '/docs/methodology/', t: 'Intent-driven methodology docs' }],
  [{ a: LN_SITE + '/docs/', t: 'aidemd docs' }],
];
const lnPageUpdated = (p) => p.blocks[2].date;
const lnSlugOf = (p) => 'learn-' + p.slug;

Object.assign(window, {
  LN_SITE, LN_FIXED, LN_NEW, SiteTopStandIn, SiteFootStandIn, LearnFrame, Inl, plain, Crumbs, Meta, H, Table, Code, Gloss,
  Related, splitPage, Block, Faq, Section, LearnSet, Contents, LN_INDEX_RELATED, lnPath, lnPageUpdated, lnSlugOf,
});
