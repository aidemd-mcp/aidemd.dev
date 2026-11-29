// /learn — Variant A: docs rail.
// Article: breadcrumb → H1 → answer (green rule) → date line, in the main column; a left rail holds the
// /learn set (current page marked) and the page's contents, sticky. The rail comes AFTER the article in
// the HTML and is placed left by CSS grid, so nothing precedes the answer in reading order but the
// breadcrumb and the H1. ≤ 1000px: the rail drops below the article (contents hidden).
// Index: same header, then the six articles as numbered rows.
// Requires learn-shared.jsx.

function LearnRailArticle({ slug, chromeTag = true }) {
  const page = LEARN_PAGES.find((p) => p.slug === slug);
  const { h1, answer, meta, secs } = splitPage(page);
  return (
    <LearnFrame variant="a" chromeTag={chromeTag}>
      <div className="ln-wrap">
        <article className="ln-art">
          <Crumbs page={page} />
          <header className="ln-head">
            <h1 className="ln-h1"><Inl c={h1.c} /></h1>
            <p className="ln-answer"><Inl c={answer.c} /></p>
            <Meta date={meta.date} by={meta.by} />
          </header>
          <div className="ln-prose">
            {secs.map((s) => <Section key={s.h.id} s={s} />)}
          </div>
        </article>
        <aside className="ln-rail">
          <div className="ln-rail-in">
            <LearnSet current={slug} idPrefix={'set-' + slug} />
            <Contents secs={secs} idPrefix={'toc-' + slug} />
          </div>
        </aside>
      </div>
    </LearnFrame>
  );
}

function LearnRailIndex({ chromeTag = true }) {
  const ix = LEARN_INDEX;
  return (
    <LearnFrame variant="a" index chromeTag={chromeTag}>
      <div className="ln-wrap">
        <Crumbs />
        <header className="ln-head">
          <h1 className="ln-h1">{ix.title}</h1>
          <p className="ln-answer">{ix.answer}</p>
          <Meta date={ix.updated} by={ix.by} />
        </header>
        <ol className="ln-ixlist">
          {LEARN_PAGES.map((p, i) => (
            <li key={p.slug}>
              <div className="ln-ixrow" id={lnSlugOf(p)}>
                <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="ln-h2"><a href={p.href}>{p.title}</a></h2>
                  <p>{p.excerpt}</p>
                </div>
                <div className="side"><span>{lnPath(p.href)}</span><span>{LN_FIXED.updated} <time dateTime={lnPageUpdated(p)}>{lnPageUpdated(p)}</time></span></div>
              </div>
            </li>
          ))}
        </ol>
        <div className="ln-prose ln-ixrel"><Related id="related" items={LN_INDEX_RELATED} /></div>
      </div>
    </LearnFrame>
  );
}

Object.assign(window, { LearnRailArticle, LearnRailIndex });
