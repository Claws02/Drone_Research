"""Build the Drone RF course: interactive single-file HTML, Obsidian pack, print HTML (for PDF)."""
import os, re, json, html, subprocess, shutil, zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'out')
os.makedirs(OUT, exist_ok=True)

ORDER = ['m00', 'plan', 'videos', 'm01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'midterm',
         'm08', 'm09', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'final', 'oral',
         'equations', 'glossary', 'ham', 'sources']
LESSONS = json.load(open(os.path.join(SRC, 'lessons.json'), encoding='utf-8'))
LTITLE = {l['id']: l['title'] for l in LESSONS}
CALLOUT_NAMES = {'key': 'Key idea', 'eq': 'Key equations', 'practice': 'In practice', 'ham': 'Ham track'}


def read(id_):
    raw = open(os.path.join(SRC, id_ + '.md'), encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', raw, re.S)
    meta = dict(l.split(': ', 1) for l in m.group(1).splitlines() if ': ' in l)
    body = m.group(2)
    parts = re.split(r'^::(quiz|explain|cards|videos)\s*$', body, flags=re.M)
    doc = {'id': id_, 'meta': meta, 'body': parts[0], 'quiz': [], 'explain': [], 'cards': [], 'videos': []}
    for i in range(1, len(parts), 2):
        kind, text = parts[i], parts[i + 1]
        if kind == 'quiz':
            doc['quiz'] += parse_quiz(text)
        elif kind == 'cards':
            doc['cards'] += [[x.strip() for x in l[3:].split(' | ', 1)] for l in text.splitlines() if l.startswith('C: ')]
        elif kind == 'videos':
            doc['videos'] += [dict(zip(('t', 'u', 'n'), [x.strip() for x in l[3:].split(' | ')])) for l in text.splitlines() if l.startswith('V: ')]
        else:
            doc['explain'] += parse_explain(text)
    for c in doc['cards']:
        assert len(c) == 2 and c[0] and c[1], ('bad card', id_, c)
    for v in doc['videos']:
        assert v['u'].startswith('https://www.youtube.com/watch?v='), ('bad video', id_, v)
    return doc


def parse_quiz(text):
    qs = []
    for block in re.split(r'\n\s*\n', text.strip()):
        q = {'q': '', 'opts': [], 'ans': None, 'e': ''}
        for line in block.strip().splitlines():
            if line.startswith('Q: '):
                q['q'] = line[3:].strip()
            elif line.startswith('* '):
                q['ans'] = len(q['opts']); q['opts'].append(line[2:].strip())
            elif line.startswith('- '):
                q['opts'].append(line[2:].strip())
            elif line.startswith('E: '):
                q['e'] = line[3:].strip()
        if q['q']:
            assert q['ans'] is not None and len(q['opts']) >= 2, ('bad quiz', q)
            qs.append(q)
    return qs


def parse_explain(text):
    out = []
    for block in re.split(r'\n\s*\n', text.strip()):
        p = r = None
        for line in block.splitlines():
            if line.startswith('P: '):
                p = line[3:].strip().strip('"').strip('“”')
            elif line.startswith('R: '):
                r = [x.strip() for x in line[3:].split(';') if x.strip()]
        if p:
            out.append({'p': p, 'r': r or []})
    return out


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
    s = re.sub(r'`(.+?)`', r'<code>\1</code>', s)
    return s


def callouts_to_divs(md):
    out, lines, i = [], md.split('\n'), 0
    while i < len(lines):
        m = re.match(r'^> \[!(\w+)\]\s*(.*)$', lines[i])
        if m:
            kind, title = m.group(1), m.group(2).strip() or CALLOUT_NAMES.get(m.group(1), '')
            inner = []
            i += 1
            while i < len(lines) and lines[i].startswith('>'):
                inner.append(lines[i][2:] if lines[i].startswith('> ') else '')
                i += 1
            out += ['', f'::: {{.callout .co-{kind}}}', f'<div class="co-title">{html.escape(title)}</div>', '']
            out += inner + ['', ':::', '']
        else:
            out.append(lines[i]); i += 1
    return '\n'.join(out)


WNAMES = {'feedline': 'pigtail loss calculator', 'budget': 'link budget calculator', 'dbconv': 'decibel converter', 'fspl': 'path loss plot', 'horizon': 'radio horizon tool', 'fresnel': 'Fresnel zone tool',
          'tworay': 'ground reflection plot', 'pattern': 'antenna pattern tool', 'polar': 'polarization tool', 'swr': 'SWR tool', 'noise': 'noise floor tool',
          'spurs': 'harmonics and intermod checker', 'fade': 'fade margin plot', 'qam': 'constellation viewer', 'shannon': 'Shannon capacity plot',
          'relay': 'relay hop tool', 'isolation': 'antenna isolation tool', 'coverage': 'repeater coverage tool',
          'wavelen': 'wavelength tool', 'lora': 'LoRa airtime tool', 'jsr': 'interference margin tool', 'rangefit': 'range test fitter', 'eirp': 'power limit check'}
ANAMES = {'linkstack': 'three links and failsafe', 'wavelen': 'wavelength', 'dbstair': 'link budget staircase', 'fresnelfly': 'Fresnel zone fly-out',
          'multipath': 'ground bounce', 'polrot': 'polarization roll', 'superhet': 'receiver signal path', 'qambuild': 'constellation', 'chirp': 'LoRa chirp',
          'fhss': 'frequency hopping', 'relayflow': 'relay throughput', 'coverclimb': 'repeater climb', 'meshheal': 'mesh healing', 'rangewalk': 'range walk-out'}


def md2html(md):
    md = callouts_to_divs(md)
    md = re.sub(r'\{\{fig:(\w+)\}\}', r'\nXXFIGXX\1XX\n', md)
    md = re.sub(r'\{\{calc:(\w+)\}\}', r'\nXXCALCXX\1XX\n', md)
    md = re.sub(r'\{\{anim:(\w+)\}\}', r'\nXXANIMXX\1XX\n', md)
    md = re.sub(r'\{\{video:(\w+)\}\}', r'\nXXVIDXX\1XX\n', md)
    res = subprocess.run(['pandoc', '-f', 'markdown+pipe_tables+fenced_divs-smart', '-t', 'html5', '--wrap=none'],
                         input=md.encode(), capture_output=True, check=True)
    h = res.stdout.decode()
    h = re.sub(r'<table>', '<div class="tw"><table>', h).replace('</table>', '</table></div>')
    return h


def lesson(i):
    return next(l for l in LESSONS if l['id'] == i)


def obs_video(i):
    l = lesson(i)
    return ('> [!example]- Video lesson: ' + l['title'] + '\n> Plays in the course page, offline. MP4 copy: Drive, Drone RF Course, Video lessons.\n>\n'
            + '\n>\n'.join('> ' + str(n) + '. ' + sc['say'] for n, sc in enumerate(l['scenes'], 1)))


def print_video(i):
    l = lesson(i)
    return ('<div class="callout tip"><p><strong>Video lesson: ' + html.escape(l['title']) + '</strong> (plays in the course page; MP4 in Drive). Transcript:</p><ol>'
            + ''.join('<li>' + html.escape(sc['say']) + '</li>' for sc in l['scenes']) + '</ol></div>')


def fig_svg(name, idp=''):
    s = open(os.path.join(SRC, 'figs', name + '.svg'), encoding='utf-8').read()
    # make marker ids unique per inline svg
    return s.replace("id='a'", f"id='a{name}'").replace("url(#a)", f"url(#a{name})")


def ismod(i):
    return re.fullmatch(r'm\d\d', i) is not None


def kind_of(d):
    if ismod(d['id']):
        return 'module'
    if d['id'] in ('midterm', 'final'):
        return 'exam'
    if d['id'] == 'oral':
        return 'oral'
    return 'ref'


def label(d):
    if ismod(d['id']):
        n = int(d['id'][1:])
        return ('Module %d' % n) if n else 'Start'
    return {'midterm': 'Exam', 'final': 'Exam', 'oral': 'Exam', 'plan': 'Plan', 'videos': 'Videos'}.get(d['id'], 'Reference')


def build():
    docs = [read(i) for i in ORDER]
    # ---------- interactive HTML ----------
    pages, data = [], {}
    for d in docs:
        k = kind_of(d)
        body = md2html(d['body'])
        body = re.sub(r'<p>XXFIGXX(\w+)XX</p>', lambda m: f'<figure class="fig">{fig_svg(m.group(1))}</figure>', body)
        body = re.sub(r'<p>XXCALCXX(\w+)XX</p>', r'<div class="calc" data-calc="\1"></div>', body)
        body = re.sub(r'<p>XXANIMXX(\w+)XX</p>', r'<div class="anim" data-anim="\1"></div>', body)
        body = re.sub(r'<p>XXVIDXX(\w+)XX</p>', r'<div class="vlesson" data-lesson="\1"></div>', body)
        title = d['meta'].get('title', d['id'])
        meta_bits = []
        if 'day' in d['meta']:
            meta_bits.append('Day ' + d['meta']['day'])
        if 'minutes' in d['meta']:
            meta_bits.append(d['meta']['minutes'] + ' min')
        if d['quiz']:
            meta_bits.append('%d questions' % len(d['quiz']))
        data[d['id']] = {'quiz': [{'q': inline(q['q']), 'opts': [inline(o) for o in q['opts']], 'ans': q['ans'], 'e': inline(q['e'])} for q in d['quiz']],
                         'explain': [{'p': inline(x['p']), 'r': [inline(r) for r in x['r']]} for x in d['explain']],
                         'cards': [[inline(c[0]), inline(c[1])] for c in d['cards']],
                         'videos': [{'t': html.escape(v['t']), 'u': html.escape(v['u']), 'n': inline(v.get('n', ''))} for v in d['videos']],
                         'title': title, 'kind': k, 'label': label(d)}
        pages.append(f'''<section class="page" id="p-{d['id']}" data-id="{d['id']}" data-kind="{k}" hidden>
<div class="eyebrow">{label(d)}{' · ' + ' · '.join(meta_bits) if meta_bits else ''}</div>
<h1>{html.escape(title)}</h1>
<div class="lesson">{body}</div>
<div class="quizmount"></div>
<div class="explainmount"></div>
<div class="cardsmount"></div>
<div class="notesmount"></div>
<nav class="pager"></nav>
</section>''')
    tpl = open(os.path.join(ROOT, 'build', 'template.html'), encoding='utf-8').read()
    nav = []
    groups = [('Start', ['m00', 'plan', 'videos']), ('Part 1: Theory', ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'midterm']),
              ('Part 2: Systems and practice', ['m08', 'm09', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'final', 'oral']),
              ('Reference', ['equations', 'glossary', 'ham', 'sources'])]
    for g, ids in groups:
        nav.append(f'<div class="navgroup">{g}</div>')
        for i in ids:
            t = data[i]['title']
            num = (i[1:].lstrip('0') or '0') if ismod(i) and i != 'm00' else ''
            nav.append(f'<a href="#{i}" data-nav="{i}"><span class="num">{num}</span><span class="t">{html.escape(t)}</span><span class="st"></span></a>')
    nav.append('<div class="navgroup">You</div><a href="#notes" data-nav="notes"><span class="num"></span><span class="t">My notes, scores and export</span><span class="st"></span></a>')
    tpl = tpl.replace('/*WIDGETS*/', ''.join(open(os.path.join(ROOT, 'build', f), encoding='utf-8').read() + '\n' for f in ('widgets.js', 'widgets2.js', 'anim.js', 'lessons.js')).replace('/*LESSONDATA*/[]', json.dumps(LESSONS, ensure_ascii=False).replace('</', '<\\/')))
    out = (tpl.replace('/*DATA*/', 'const COURSE=' + json.dumps({'order': ORDER, 'pages': data}, ensure_ascii=False).replace('</', '<\\/') + ';')
              .replace('<!--NAV-->', '\n'.join(nav)).replace('<!--PAGES-->', '\n'.join(pages)))
    open(os.path.join(OUT, 'drone-rf-course.html'), 'w', encoding='utf-8').write(out)

    # ---------- Obsidian pack ----------
    pack = os.path.join(OUT, 'obsidian', 'Drone RF Course')
    shutil.rmtree(os.path.join(OUT, 'obsidian'), ignore_errors=True)
    os.makedirs(os.path.join(pack, 'figs'))
    for f in os.listdir(os.path.join(SRC, 'figs')):
        shutil.copy(os.path.join(SRC, 'figs', f), os.path.join(pack, 'figs', f))
    names = {}
    for n, d in enumerate(docs):
        names[d['id']] = '%02d %s' % (n, re.sub(r'[\\/:*?"<>|]', '', d['meta']['title']).replace(',', ''))
    for n, d in enumerate(docs):
        md = d['body']
        md = re.sub(r'\{\{fig:(\w+)\}\}', r'![[figs/\1.svg]]', md)
        md = re.sub(r'\{\{calc:(\w+)\}\}', lambda m: '> [!tip] Interactive\n> The ' + WNAMES.get(m.group(1), m.group(1)) + ' is interactive in the course page.', md)
        md = re.sub(r'\{\{anim:(\w+)\}\}', lambda m: '> [!tip] Animation\n> The ' + ANAMES.get(m.group(1), m.group(1)) + ' animation plays in the course page.', md)
        md = re.sub(r'\{\{video:(\w+)\}\}', lambda m: obs_video(m.group(1)), md)
        lines = ['---', 'course: Drone RF', 'id: ' + d['id']] + [f'{k}: {v}' for k, v in d['meta'].items() if k != 'id'] + ['tags: [drone-rf]', '---', '',
                 '# ' + d['meta']['title'], '', md.strip(), '']
        if d['quiz']:
            lines += ['## Quiz' if kind_of(d) != 'exam' else '## Questions', '']
            for qi, q in enumerate(d['quiz'], 1):
                lines.append(f'**{qi}. {q["q"]}**')
                lines += [f'- [ ] {o}' for o in q['opts']]
                lines += ['', f'> [!success]- Answer', f'> {q["opts"][q["ans"]]}. {q["e"]}', '']
        if d['cards']:
            lines += ['## Flashcards', ''] + [f'{c[0]} :: {c[1]}' for c in d['cards']] + ['']
        if d['videos']:
            lines += ['## Watch', ''] + [f'- [{v["t"]}]({v["u"]})' + (f' ({v["n"]})' if v.get('n') else '') for v in d['videos']] + ['']
        if d['explain']:
            lines += ['## Explain it back', '']
            for x in d['explain']:
                lines += [f'**Prompt:** {x["p"]}', '', '> [!example]- Rubric'] + [f'> - [ ] {r}' for r in x['r']] + ['', 'My answer:', '', '']
        if kind_of(d) in ('module', 'exam', 'oral'):
            lines += ['## My notes', '', '']
        nxt = docs[n + 1]['id'] if n + 1 < len(docs) else None
        if nxt:
            lines += ['---', f'Next: [[{names[nxt]}]]']
        open(os.path.join(pack, names[d['id']] + '.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    idx = ['# Drone RF Course map', '', 'Goal: explain anything about drone communications, radio and repeater drones by Dec 27, 2026.', '']
    for g, ids in groups:
        idx += ['## ' + g] + [f'- [[{names[i]}]]' for i in ids] + ['']
    open(os.path.join(pack, '00 Course map.md'), 'w', encoding='utf-8').write('\n'.join(idx))
    zpath = os.path.join(OUT, 'Drone RF Course (Obsidian).zip')
    with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, _, files in os.walk(os.path.join(OUT, 'obsidian')):
            for f in files:
                full = os.path.join(base, f)
                z.write(full, os.path.relpath(full, os.path.join(OUT, 'obsidian')))

    # ---------- print HTML (for PDF) ----------
    pp = []
    for d in docs:
        body = md2html(d['body'])
        body = re.sub(r'<p>XXFIGXX(\w+)XX</p>', lambda m: f'<figure class="fig">{fig_svg(m.group(1))}</figure>', body)
        body = re.sub(r'<p>XXCALCXX(\w+)XX</p>', lambda m: '<p class="small"><em>The ' + WNAMES.get(m.group(1), m.group(1)) + ' is interactive in the course page.</em></p>', body)
        body = re.sub(r'<p>XXANIMXX(\w+)XX</p>', lambda m: '<p class="small"><em>The ' + ANAMES.get(m.group(1), m.group(1)) + ' animation plays in the course page.</em></p>', body)
        body = re.sub(r'<p>XXVIDXX(\w+)XX</p>', lambda m: print_video(m.group(1)), body)
        s = f'<section class="pp"><div class="eyebrow">{label(d)}</div><h1>{html.escape(d["meta"]["title"])}</h1>{body}'
        if d['quiz']:
            s += '<h2>Questions</h2><ol class="pq">' + ''.join(
                '<li><p>' + inline(q['q']) + '</p><ol type="A">' + ''.join(f'<li>{inline(o)}</li>' for o in q['opts']) + '</ol></li>' for q in d['quiz']) + '</ol>'
        if d['cards']:
            s += '<h2>Flashcards</h2><dl class="cards">' + ''.join(f'<dt>{inline(c[0])}</dt><dd>{inline(c[1])}</dd>' for c in d['cards']) + '</dl>'
        if d['videos']:
            s += '<h2>Watch</h2><ul>' + ''.join(f'<li>{html.escape(v["t"])}: {html.escape(v["u"])}</li>' for v in d['videos']) + '</ul>'
        if d['explain']:
            s += '<h2>Explain it back</h2><ol>' + ''.join(f'<li>{inline(x["p"])}</li>' for x in d['explain']) + '</ol>'
        if d['quiz'] or d['explain']:
            s += '<div class="key"><h3>Answer key</h3><ol>' + ''.join(
                f'<li><strong>{"ABCDEF"[q["ans"]]}</strong>. {inline(q["e"])}</li>' for q in d['quiz']) + '</ol>'
            if d['explain']:
                s += '<p><strong>Rubrics</strong></p><ol>' + ''.join('<li>' + '; '.join(inline(r) for r in x['r']) + '</li>' for x in d['explain']) + '</ol>'
            s += '</div>'
        pp.append(s + '</section>')
    ptpl = open(os.path.join(ROOT, 'build', 'print.html'), encoding='utf-8').read()
    open(os.path.join(OUT, 'print.html'), 'w', encoding='utf-8').write(ptpl.replace('<!--PAGES-->', '\n'.join(pp)))
    nq = sum(len(d['quiz']) for d in docs)
    print('pages', len(docs), 'questions', nq, 'explain', sum(len(d['explain']) for d in docs))


if __name__ == '__main__':
    build()
