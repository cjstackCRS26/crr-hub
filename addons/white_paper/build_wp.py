import re, glob, os, markdown
from playwright.sync_api import sync_playwright

D = os.path.dirname(os.path.abspath(__file__))
F = 'file:///home/claude/kit/fonts'
N, G, GD, CREAM, INK, MUTE, RULE = '#10243E', '#C8A44D', '#7A5E00', '#F4EEDD', '#1B2230', '#4A5366', '#DDD6C4'

src = ''.join(open(p).read() + '\n\n' for p in sorted(glob.glob(os.path.join(D, '0*.md'))))

ROMAN = {'1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V', '6': 'VI', '7': 'VII'}
def rom(m):
    return m.group(1) + ROMAN[m.group(2)] + (m.group(3) or '') + (ROMAN[m.group(4)] if m.group(4) else '')
src = re.sub(r'\b(Levels? )([1-7])(–| and | through )?([1-7])?\b', rom, src)

html_body = markdown.markdown(src, extensions=['tables', 'md_in_html'])

# ids + TOC
toc, n = [], 0
def addid(m):
    global n
    n += 1
    tag, text = m.group(1), m.group(2)
    toc.append((tag, re.sub('<[^>]+>', '', text), f's{n}'))
    return f'<{tag} id="s{n}">{text}</{tag}>'
html_body = re.sub(r'<(h[12])>(.*?)</\1>', addid, html_body)
# start each part on a new page
html_body = html_body.replace('<h1 ', '<h1 class="part" ')

toc_html = ''
for tag, text, i in toc:
    if tag == 'h1':
        toc_html += f'<p class="t1"><a href="#{i}">{text}</a></p>'
    elif text not in ('Chapter Executive Summary', 'Key Insights', 'Recommendations for School Leaders', 'Reflection Questions for School Leaders', 'Key Insight and Recommendation'):
        toc_html += f'<p class="t2"><a href="#{i}">{text}</a></p>'

CSS = f"""
@font-face{{font-family:Sans;src:url({F}/SansRegular.ttf);font-weight:400}}
@font-face{{font-family:Sans;src:url({F}/SansMedium.ttf);font-weight:500}}
@font-face{{font-family:Sans;src:url({F}/SansSemiBold.ttf);font-weight:600}}
@font-face{{font-family:Sans;src:url({F}/SansBold.ttf);font-weight:700}}
@font-face{{font-family:Serif;src:url({F}/SerifBold.ttf);font-weight:700}}
@page{{size:Letter;margin:0.85in 0.9in 0.85in}}
*{{box-sizing:border-box}}
body{{font-family:Sans,sans-serif;color:{INK};font-size:10.5pt;line-height:1.55;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
h1,h2,h3{{font-family:Serif,serif;font-weight:700;color:{N};break-after:avoid}}
h1{{font-size:24pt;line-height:1.15;margin:0 0 16pt;padding-bottom:10pt;border-bottom:3px solid {G}}}
h1.part{{break-before:page}}
h2{{font-size:14.5pt;margin:20pt 0 6pt}}
h3{{font-size:12pt;margin:14pt 0 4pt}}
p{{margin:0 0 8pt;orphans:3;widows:3}}
ul,ol{{margin:0 0 8pt;padding-left:18pt}} li{{margin:2pt 0}}
table{{width:100%;border-collapse:collapse;margin:8pt 0 12pt;font-size:9pt;line-height:1.4;break-inside:auto}}
th{{background:{N};color:#fff;text-align:left;padding:5pt 7pt;font-weight:600}}
td{{border-bottom:1px solid {RULE};padding:5pt 7pt;vertical-align:top}}
tr{{break-inside:avoid}} tbody tr:nth-child(even) td{{background:#FAF8F2}}
.callout{{background:{CREAM};border-left:0;border-top:4px solid {G};padding:10pt 14pt;margin:10pt 0 12pt;break-inside:avoid;font-size:10pt}}
.callout.thesis{{font-family:Serif,serif;font-size:13pt;line-height:1.4;color:{N};text-align:center;padding:16pt 20pt}}
.chain{{background:{N};color:#fff;padding:12pt 14pt;font-weight:600;font-size:10pt;line-height:1.6;margin:8pt 0 12pt}}
.closer{{font-family:Serif,serif;font-size:14pt;color:{N};text-align:center;margin-top:20pt}}
a{{color:{N};text-decoration:none}}
.cover{{width:8.5in;height:11in;background:{N};color:#fff;position:relative;break-after:page}}
.toc p{{margin:0}} .toc .t1{{font-weight:700;color:{N};margin-top:9pt;font-size:10.5pt}} .toc .t2{{padding-left:14pt;color:{MUTE};font-size:9.5pt}}

.back{{break-before:page;text-align:center;padding-top:2.2in}}
.back p{{margin-bottom:10pt}}
"""

cover = f"""<div class="cover">
<div style="position:absolute;top:0;left:0;right:0;height:.3in;background:{G}"></div>
<div style="position:absolute;top:1.6in;left:.95in;right:.95in">
<p style="font-size:11pt;letter-spacing:3px;font-weight:700;color:{G}">A FOUNDATIONAL WHITE PAPER</p>
<h1 style="color:#fff;border:0;font-size:46pt;line-height:1.05;margin:16pt 0 0;padding:0">College<br>Recruiting<br>Readiness</h1>
<div style="width:110px;height:5px;background:{G};margin:24pt 0"></div>
<p style="font-size:15pt;line-height:1.45;color:#DCE3EC;max-width:5.6in">A Framework for Integrating College Recruiting Readiness into College &amp; Career Readiness</p>
</div>
<div style="position:absolute;left:.95in;right:.95in;bottom:.95in;display:flex;justify-content:space-between;align-items:flex-end">
<div><p style="font-size:13pt;font-weight:700;margin:0">Christopher J. Stack</p><p style="color:#DCE3EC;margin:2pt 0 0">Founder, College Recruiting Standard</p><p style="color:#DCE3EC;margin:2pt 0 0">collegerecruitingstandard.com</p></div>
<div style="text-align:right"><p style="font-weight:700;color:{G};margin:0">2026 Edition</p><p style="color:#DCE3EC;margin:2pt 0 0">Revised January 2027 · Thirteen Steps and Three Habits</p></div>
</div></div>"""

toc_page = f'<h1 id="toc">Contents</h1><div class="toc">{toc_html}</div>'

note = f"""<div class="callout" style="margin-top:18pt"><b>About this revision.</b> This edition updates the framework's learning progression from Seven Levels and Sixteen Steps to <b>Seven Levels, Thirteen Steps and Three Habits</b>. Be Informed &amp; Organized, Be Realistic &amp; Resilient, and Prioritize Health &amp; Wellness now sit outside the numbered sequence and are taught at every level. Level, Step and participation figures have been updated to match.</div>"""

back = f"""<div class="back">
<p style="font-family:Serif,serif;font-size:20pt;color:{N}">COLLEGE RECRUITING STANDARD</p>
<p style="font-style:italic;color:{MUTE}">Making college recruiting education accessible, systematic, and equitable for every student-athlete in America.</p>
<div style="width:80px;height:3px;background:{G};margin:24pt auto"></div>
<p style="font-weight:700;color:{N};font-size:9.5pt;letter-spacing:1.5px">SUGGESTED CITATION</p>
<p style="font-size:10pt">Stack, Christopher J. <i>College Recruiting Readiness: A Framework for Integrating College Recruiting Readiness into College &amp; Career Readiness.</i> College Recruiting Standard, 2026 (rev. 2027).</p>
<p style="font-weight:700;color:{N};font-size:9.5pt;letter-spacing:1.5px;margin-top:18pt">ABOUT THIS PAPER</p>
<p style="font-size:10pt;max-width:5.4in;margin:0 auto 10pt">This white paper is the technical reference for the College Recruiting Readiness framework. It is accompanied by a designed report for school and district leaders, and by implementation materials for schools adopting the framework. Educators are free to quote, cite, and adapt this material for non-commercial use in their own schools and districts with attribution.</p>
<p style="font-weight:700;color:{N};font-size:9.5pt;letter-spacing:1.5px;margin-top:18pt">TERMS</p>
<p style="font-size:10pt">College Recruiting Readiness™ · SMART Recruit Framework™ · Recruit Ready School™ · Recruit Ready™</p>
<p style="margin-top:24pt;font-weight:700;color:{N}">collegerecruitingstandard.com</p>
<p style="font-size:9pt;color:{MUTE}">© 2026 College Recruiting Standard. All rights reserved.</p></div>"""

doc = f'<!doctype html><html lang="en"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{toc_page}{note}{html_body}{back}</body></html>'
cdoc = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}@page{{margin:0}}</style></head><body>{cover}</body></html>'
open(os.path.join(D, 'cover.html'), 'w').write(cdoc)
open(os.path.join(D, 'white_paper.html'), 'w').write(doc)

out = os.path.join(D, 'CRS_White_Paper_rev2027.pdf')
foot = f'<div style="font-family:sans-serif;font-size:7.5pt;color:#6B7486;width:100%;padding:0.38in 0.9in 0;display:flex;justify-content:space-between"><span>College Recruiting Readiness · A Foundational White Paper · Revised January 2027</span><span class="pageNumber"></span></div>'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto('file://' + os.path.join(D, 'white_paper.html')); pg.wait_for_timeout(500)
    pg.pdf(path=out, format='Letter', print_background=True, display_header_footer=True,
           header_template='<span></span>', footer_template=foot,
           margin={'top': '0.85in', 'bottom': '0.85in', 'left': '0.9in', 'right': '0.9in'})
    pc = b.new_page(); pc.goto('file://' + os.path.join(D, 'cover.html')); pc.wait_for_timeout(300)
    pc.pdf(path=os.path.join(D,'cover.pdf'), width='8.5in', height='11in', print_background=True, margin={'top':'0','bottom':'0','left':'0','right':'0'})
    b.close()
import pymupdf as f
c=f.open(os.path.join(D,'cover.pdf')); c.insert_pdf(f.open(out)); c.save(out+'.tmp'); os.replace(out+'.tmp', out)
print('built', out, len(f.open(out)))
