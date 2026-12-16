"""Lesson source PDFs for Gemini Notebook (NotebookLM): one per lesson still missing a video and/or podcast.
Pulls everything from the built lesson pages so the video/podcast match the lesson exactly:
overview, article, slides with speaker notes, toolkit, digital tools; plus a short production brief up top."""
import re, json, subprocess, os, html as H
from bs4 import BeautifulSoup

SRC = '/home/claude/hub/site/lessons'
OUT = '/home/claude/notebook_sources/out'
F = 'file:///home/claude/fonts/'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
NEED = {1: 'video', 4: 'video and podcast', 5: 'video and podcast', 6: 'podcast', 7: 'video and podcast', 8: 'video and podcast',
        9: 'video and podcast', 10: 'video and podcast', 11: 'video and podcast', 12: 'video and podcast', 13: 'video and podcast'}
# current names the pages may still lag on
FIXES = [('O.W.N. ID · Sport Wheel', 'O.W.N. ID · Athlete Development Wheel'), ("O.W.N. ID's Sport Wheel", "O.W.N. ID's Athlete Development Wheel"),
         ('Sport Wheel', 'Athlete Development Wheel'), ('Wheel of Recruiting Success', 'Recruiting Readiness Wheel')]

def fix(t):
    for a, b in FIXES: t = t.replace(a, b)
    return t

def clean(node):
    """keep headings, paragraphs, lists, tables and quotes as simple HTML; drop buttons, inputs, media, scripts"""
    for bad in node.select('script,style,button,input,textarea,select,video,audio,svg,img,nav,.vid,.aph,.ph'):
        bad.decompose()
    out = []
    for el in node.find_all(['h2', 'h3', 'h4', 'p', 'li', 'tr', 'blockquote', 'summary', 'figcaption'], recursive=True):
        if el.find_parent(['li', 'tr', 'blockquote']) and el.name not in ('li', 'tr'):
            continue
        if el.name == 'li' and el.find_parent('li'):
            continue
        txt = el.get_text(' ', strip=True)
        if not txt:
            continue
        txt = H.escape(fix(re.sub(r'\s+', ' ', txt)))
        if el.name in ('h2', 'summary'): out.append(f'<h3>{txt}</h3>')
        elif el.name in ('h3', 'h4'): out.append(f'<h4>{txt}</h4>')
        elif el.name == 'li': out.append(f'<li>{txt}</li>')
        elif el.name == 'tr':
            cells = [H.escape(fix(c.get_text(' ', strip=True))) for c in el.find_all(['td', 'th'])]
            out.append('<li>' + ' — '.join(c for c in cells if c) + '</li>')
        else: out.append(f'<p>{txt}</p>')
    # wrap runs of <li> in <ul>
    s = '\n'.join(out)
    s = re.sub(r'((?:<li>.*?</li>\n?)+)', lambda m: '<ul>' + m.group(1) + '</ul>', s)
    # de-duplicate consecutive identical lines
    lines, prev = [], None
    for ln in s.split('\n'):
        if ln != prev: lines.append(ln)
        prev = ln
    return '\n'.join(lines)

CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:.7in .75in .75in}}
body{{font-family:Plex;font-size:11pt;line-height:1.5;color:#14233F}}
.top{{display:flex;align-items:center;gap:10px;border-bottom:3px solid #C9A227;padding-bottom:10px;margin-bottom:14px}}
.top img{{width:34px}} .top b{{font-size:9pt;letter-spacing:.12em;color:#86671C}}
h1{{font-family:Serif;font-size:24pt;line-height:1.15;margin:4px 0 4px}}
h2{{font-family:Serif;font-size:15pt;margin:22px 0 6px;padding-top:8px;border-top:1px solid #D5DBE5;page-break-after:avoid}}
h3{{font-size:12pt;margin:14px 0 4px;page-break-after:avoid}} h4{{font-size:11pt;margin:10px 0 2px;color:#33455F;page-break-after:avoid}}
p{{margin:4px 0}} ul{{margin:4px 0 6px 18px;padding:0}} li{{margin:2px 0}}
.meta{{color:#5C6B82;font-size:10pt}}
.brief{{background:#FBF8F2;border:1px solid #E9DFC4;border-left:5px solid #C9A227;padding:10px 14px;margin:12px 0;font-size:10.5pt}}
.brief h2{{border:none;margin:0 0 6px;padding:0;font-size:13pt}}
.slide{{border:1px solid #D5DBE5;border-radius:6px;padding:8px 12px;margin:8px 0;page-break-inside:avoid}}
.slide .k{{font-size:8.5pt;letter-spacing:.1em;color:#86671C;font-weight:700}}
.slide .nt{{font-size:10pt;color:#33455F;border-top:1px dashed #D5DBE5;margin-top:6px;padding-top:4px}}
"""

def build(n):
    s = BeautifulSoup(open(f'{SRC}/lesson{n}/index.html').read(), 'html.parser')
    raw = open(f'{SRC}/lesson{n}/index.html').read()
    hd = s.find('header')
    eyebrow = fix(hd.find('p').get_text(' ', strip=True)) if hd.find('p') else ''
    title = fix(hd.find('h1').get_text(' ', strip=True))
    facts = [fix(li.get_text(' ', strip=True)) for li in hd.select('ul.facts li')]
    sub = fix(hd.select_one('p.sub, p.dek, .lead').get_text(' ', strip=True)) if hd.select_one('p.sub, p.dek, .lead') else ''
    sec = {x.get('id'): x for x in s.select('section.part')}
    m = re.search(r'const NOTES=(\[.*?\]);', raw, re.S)
    notes = json.loads(m.group(1)) if m else []
    slides = []
    for i, sl in enumerate(s.select('section.slide')):
        k = sl.find(class_='sk'); h = sl.find('h4')
        body = sl.find(class_='sbody')
        ktxt = H.escape(fix(k.get_text(' ', strip=True))) if k else ''
        htxt = H.escape(fix(h.get_text(' ', strip=True))) if h else ''
        btxt = clean(body) if body else ''
        nt = H.escape(fix(notes[i])) if i < len(notes) and notes[i] else ''
        slides.append(f'<div class="slide"><div class="k">SLIDE {i+1} · {ktxt}</div><h4>{htxt}</h4>{btxt}' + (f'<div class="nt"><b>Speaker notes:</b> {nt}</div>' if nt else '') + '</div>')
    need = NEED[n]
    brief = f"""<div class="brief"><h2>Production brief for this lesson's {need}</h2>
<ul>
<li><b>Audience:</b> high school student-athletes (Grades 9–12) and their parents. Plain language, warm and direct, never hype.</li>
<li><b>Voice:</b> Coach Stack, a former NCAA Division I and Division III coach and founder of College Recruiting Standard. Use the program's own words: College Recruiting Readiness (CRR), the 7 Levels, 13 Steps and Three Habits, Recruit Ready and College Bound Ready.</li>
<li><b>Cover:</b> the article's main ideas, the key facts and rules exactly as written here, the actions students take this week, and the milestones that complete this Step.</li>
<li><b>Keep it accurate:</b> use only the facts in this document. Where it says to confirm dates or rules each year, say so.</li>
<li><b>Keep it neutral:</b> don't name or recommend commercial recruiting services. Name only the CRR tools listed in this document.</li>
<li><b>No talent verdicts:</b> the tools measure habits and fit, not how good an athlete someone is.</li>
<li><b>End with</b> the "Next up" Step named in this document.</li>
</ul></div>"""
    parts = [f'<div class="top"><img src="{LOGO}"><b>COLLEGE RECRUITING STANDARD · LESSON SOURCE FOR GEMINI NOTEBOOK</b></div>',
             f'<p class="meta">{H.escape(eyebrow)}</p><h1>{H.escape(title)}</h1>',
             (f'<p>{H.escape(sub)}</p>' if sub else ''),
             '<ul class="meta">' + ''.join(f'<li>{H.escape(f)}</li>' for f in facts) + '</ul>', brief]
    for key, label in [('overview', 'Lesson overview'), ('read', 'Article'), (None, 'Slides and speaker notes'), ('toolkit', 'Toolkit'), ('tools', 'Digital tools and milestones')]:
        if key is None:
            parts.append(f'<h2>{label}</h2>' + ''.join(slides)); continue
        if key in sec:
            parts.append(f'<h2>{label}</h2>' + clean(sec[key]))
    doc = f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>Lesson {n} · {H.escape(title)}</title><style>{CSS}</style></head><body>{"".join(parts)}</body></html>'
    os.makedirs(OUT, exist_ok=True)
    slug = re.sub(r'[^A-Za-z0-9]+', '_', title).strip('_')
    hp = f'{OUT}/Lesson_{n:02d}_{slug}.html'; open(hp, 'w').write(doc)
    pdf = hp[:-5] + '.pdf'
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--no-pdf-header-footer', '--virtual-time-budget=3000',
                    f'--print-to-pdf={pdf}', f'file://{hp}'], capture_output=True)
    os.remove(hp)
    return pdf

if __name__ == '__main__':
    import sys
    ns = [int(x) for x in sys.argv[1:]] or sorted(NEED)
    for n in ns: print(build(n))
