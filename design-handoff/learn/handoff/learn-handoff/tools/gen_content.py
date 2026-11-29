"""content/*.md -> learn-content.jsx (structured page data, text verbatim).

Block types: h1, p, meta, h2, h3, ul, gloss (glossary list), table (with caption), code.
Inline tokens: plain string | {a, t} link | {b} bold | {m} review marker.
Markdown escapes (\\[ \\] \\_) are removed, so the stored text is what the page shows.
"""
import json, re, sys, pathlib

ORDER = [
    ('intent-driven-engineering', 'intent-driven engineering'),
    ('spec-driven-vs-intent-driven-development', 'spec-driven vs intent-driven development'),
    ('spec-kit-alternatives', 'spec-kit alternatives'),
    ('claude-code-subagents-pipeline', 'Claude Code subagents pipeline'),
    ('mcp-server-for-development-workflow', 'MCP server for development workflow'),
    ('open-source-agentic-sdlc-framework', 'open source agentic SDLC framework'),
]

LINK = re.compile(r'\[((?:[^\]\\]|\\.)+)\]\((https?://[^)\s]+)\)')
MARK = re.compile(r'\\?\[((?:VERIFY|NEEDS COLLECTION)(?::[^\]\\]*)?)\\?\]')
BOLD = re.compile(r'\*\*(.+?)\*\*')


def unesc(s):
    return re.sub(r'\\([\[\]_*`\\])', r'\1', s)


def inline(s):
    """Split a markdown line into tokens. Order: links, markers, bold."""
    out = []
    pos = 0
    pat = re.compile('|'.join([LINK.pattern, MARK.pattern, BOLD.pattern]))
    for m in pat.finditer(s):
        if m.start() > pos:
            out.append(unesc(s[pos:m.start()]))
        if m.group(1) is not None:
            out.append({'a': m.group(2), 't': unesc(m.group(1))})
        elif m.group(3) is not None:
            out.append({'m': '[' + unesc(m.group(3)) + ']'})
        else:
            out.append({'b': unesc(m.group(4))})
        pos = m.end()
    if pos < len(s):
        out.append(unesc(s[pos:]))
    # merge adjacent strings
    merged = []
    for t in out:
        if isinstance(t, str) and merged and isinstance(merged[-1], str):
            merged[-1] += t
        elif t != '':
            merged.append(t)
    return merged


def slug(s):
    s = unesc(s).lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s


def parse(text):
    lines = text.split('\n')
    blocks = []
    i = 0
    cur_h2 = ''
    ids = set()

    def uid(s):
        base = slug(s) or 'section'
        u, n = base, 2
        while u in ids:
            u, n = f'{base}-{n}', n + 1
        ids.add(u)
        return u

    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1
            continue
        if ln.startswith('```'):
            lang = ln[3:].strip()
            j = i + 1
            body = []
            while not lines[j].startswith('```'):
                body.append(lines[j]); j += 1
            blocks.append({'k': 'code', 'lang': lang, 'text': '\n'.join(body)})
            i = j + 1
            continue
        if ln.startswith('# '):
            blocks.append({'k': 'h1', 'c': inline(ln[2:])}); i += 1; continue
        if ln.startswith('## '):
            t = ln[3:]
            cur_h2 = t
            blocks.append({'k': 'h2', 'id': uid(t), 'c': inline(t)}); i += 1; continue
        if ln.startswith('### '):
            t = ln[4:]
            blocks.append({'k': 'h3', 'id': uid(t), 'c': inline(t)}); i += 1; continue
        if ln.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r'-{3,}', c) for c in cells):
                    rows.append([inline(c) for c in cells])
                i += 1
            cap = None
            if blocks and blocks[-1]['k'] == 'p':
                cap = blocks.pop()['c']
            blocks.append({'k': 'table', 'id': uid('table-' + ''.join(x if isinstance(x, str) else '' for x in (cap or ['table']))[:40]), 'caption': cap, 'head': rows[0], 'rows': rows[1:]})
            continue
        if ln.startswith('- '):
            items = []
            while i < len(lines) and lines[i].startswith('- '):
                items.append(lines[i][2:]); i += 1
            if 'glossary' in cur_h2.lower():
                dl = []
                for it in items:
                    m = re.match(r'\*\*(.+?)\*\*:\s*(.*)', it)
                    dl.append({'id': uid(m.group(1)), 'term': unesc(m.group(1)), 'c': inline(m.group(2))})
                blocks.append({'k': 'gloss', 'items': dl})
            else:
                blocks.append({'k': 'ul', 'items': [inline(x) for x in items]})
            continue
        # paragraph (single line in these files)
        if re.match(r'^Updated \d{4}-\d{2}-\d{2} · ', ln):
            m = re.match(r'^Updated (\d{4}-\d{2}-\d{2}) · (.+)$', ln)
            blocks.append({'k': 'meta', 'date': m.group(1), 'by': m.group(2)})
        else:
            blocks.append({'k': 'p', 'c': inline(ln)})
        i += 1
    return blocks


def first_sentence(tokens):
    s = ''.join(t if isinstance(t, str) else t.get('t', t.get('b', t.get('m', ''))) for t in tokens)
    m = re.match(r'(.+?\.)(\s|$)', s)
    return m.group(1) if m else s


def main(src, out):
    pages = []
    for sl, crumb in ORDER:
        text = pathlib.Path(src, f'{sl}.md').read_text()
        blocks = parse(text)
        h1 = blocks[0]
        assert h1['k'] == 'h1' and blocks[1]['k'] == 'p' and blocks[2]['k'] == 'meta', sl
        pages.append({
            'slug': sl,
            'crumb': crumb,
            'href': f'https://aidemd.dev/learn/{sl}/',
            'title': ''.join(h1['c']),
            'excerpt': first_sentence(blocks[1]['c']),
            'blocks': blocks,
        })
    index = {
        'crumb': 'learn',
        'href': 'https://aidemd.dev/learn/',
        'title': 'Intent-driven engineering guides and comparisons',
        'answer': 'These six pages answer what intent-driven engineering is, how it differs from spec-driven development, which spec-kit alternatives exist, how a Claude Code subagents pipeline runs, how to install the AIDE MCP server (intent-driven, aidemd), and how it maps to an agentic SDLC.',
        'updated': max(p['blocks'][2]['date'] for p in pages),
        'by': 'Lowmeadow LLC',
    }
    js = ('// /learn — page data, generated from content/*.md by gen_content.py. Do not edit by hand:\n'
          '// change the markdown and regenerate. Text is verbatim; markdown escapes are removed.\n'
          '// Block kinds: h1 p meta h2 h3 ul gloss table code. Inline tokens: "text" | {a,t} link | {b} bold | {m} review marker.\n'
          '// LEARN_INDEX.updated is the newest article date (the index has no date of its own in content/; see handoff Open items).\n\n'
          f'const LEARN_INDEX = {json.dumps(index, ensure_ascii=False, indent=2)};\n\n'
          f'const LEARN_PAGES = {json.dumps(pages, ensure_ascii=False, indent=1)};\n\n'
          'Object.assign(window, { LEARN_INDEX, LEARN_PAGES });\n')
    pathlib.Path(out).write_text(js)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
