// /learn — Variant B: single column.
// Article: breadcrumb → H1 → an answer card (answer, then the date line inside it) → a numbered contents
// list → sections in one 680px column, with the comparison tables breaking out to 1080px. The /learn set
// closes the page after Related. No rail at any width, so desktop and phone read the same way.
// Index: same header, then the six articles as a 3 × 2 grid of cards (2 columns ≤ 1000px, 1 ≤ 640px).
// Requires learn-shared.jsx.

function LearnColumnArticle({ slug, chromeTag = true }) {
  const page = LEARN_PAGES.find((p) => p.slug === slug);
  const { h1, answer, meta, secs } = splitPage(page);
  return (
    <LearnFrame variant="b" chromeTag={chromeTag}>
      <div className="ln-wrap">
        <article className="ln-art">
          <Crumbs page={page} />
          <header className="ln-head">
            <h1 className="ln-h1"><Inl c={h1.c} /></h1>
            <div className="ln-box">
              <p className="ln-answer"><Inl c={answer.c} /></p>
              <Meta date={meta.date} by={meta.by} />
            </div>
          </header>
          <Contents secs={secs} className="ln-contents" idPrefix={'toc-' + slug} />
          <div className="ln-prose">
            {secs.map((s) => <Section key={s.h.id} s={s} />)}
          </div>
        </article>
        <div className="ln-end"><LearnSet current={slug} idPrefix={'set-' + slug} /></div>
      </div>
    </LearnFrame>
  );
}

function LearnColumnIndex({ chromeTag = true }) {
  const ix = LEARN_INDEX;
  return (
    <LearnFrame variant="b" index chromeTag={chromeTag}>
      <div className="ln-wrap">
        <Crumbs />
        <header className="ln-head">
          <h1 className="ln-h1">{ix.title}</h1>
          <div className="ln-box">
            <p className="ln-answer">{ix.answer}</p>
            <Meta date={ix.updated} by={ix.by} />
          </div>
        </header>
        <ol className="ln-ixgrid">
          {LEARN_PAGES.map((p, i) => (
            <li key={p.slug}>
              <div className="ln-ixcard" id={lnSlugOf(p)}>
                <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="ln-h2"><a href={p.href}>{p.title}</a></h2>
                <p>{p.excerpt}</p>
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

Object.assign(window, { LearnColumnArticle, LearnColumnIndex });
