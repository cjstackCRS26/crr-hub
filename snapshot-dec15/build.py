"""Build the branded CRR Counselor's Toolkit PDF from toolkit.md."""
import re, markdown, asyncio
from pypdf import PdfWriter, PdfReader
from playwright.async_api import async_playwright

D = '/home/claude/toolkit'
F = 'file:///home/claude/fonts/'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
OUT = f'{D}/out/CRR_Counselors_Toolkit_School_Edition.pdf'

md = open(f'{D}/toolkit.md').read()
html = markdown.markdown(md, extensions=['tables'])

# split into sections at each h1
parts = re.split(r'(?=<h1>)', html)
secs = []
for p in parts:
    if not p.strip():
        continue
    m = re.match(r'<h1>(.*?)</h1>', p)
    title = m.group(1) if m else ''
    body = p[m.end():] if m else p
    cls, ey, t = 'sec', '', title
    pm = re.match(r'Part (\d) · (.*)', title)
    rm = re.match(r'(R\d) · (.*)', title)
    if pm:
        ey, t, cls = f'Part {pm.group(1)}', pm.group(2), 'sec partstart'
    elif rm:
        ey, t, cls = f'Reproducible {rm.group(1)}', rm.group(2), f'sec repro {rm.group(1).lower()}'
    elif title in ("What's in Your Kit", 'Contents', 'Sources and Official Resources'):
        ey = 'CRR Counselor\'s Toolkit'
    else:
        ey = ''
    eyh = f"<p class='ey'>{ey}</p>" if ey else ''
    secs.append(f"<section class='{cls}'>{eyh}<h1>{t}</h1>{body}</section>")

CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-style:italic;src:url({F}IBMPlexSans-Italic.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
*{{box-sizing:border-box}}
html,body{{margin:0;padding:0}}
body{{font-family:Plex;color:#0B1420;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-size:9.8pt;line-height:1.5}}
section{{page-break-before:always}} section:first-child{{page-break-before:auto}}
.ey{{font-size:8pt;font-weight:700;letter-spacing:.14em;color:#86671C;text-transform:uppercase;margin:0 0 .04in}}
h1{{font-family:Serif;font-size:22pt;color:#14233F;line-height:1.12;margin:0 0 .16in;padding-bottom:.1in;border-bottom:3px solid #C9A227}}
.partstart h1{{font-size:24pt}}
h2{{font-family:Serif;font-size:12.5pt;color:#14233F;margin:.2in 0 .06in;page-break-after:avoid}}
p{{margin:.05in 0;color:#33455F}} li{{color:#33455F;margin:.03in 0}} ul,ol{{margin:.04in 0 .08in;padding-left:.24in}}
strong{{color:#0B1420}} em{{color:#5C6B82}}
table{{width:100%;border-collapse:collapse;margin:.08in 0 .12in;page-break-inside:auto}}
tr{{page-break-inside:avoid}}
th{{background:#14233F;color:#fff;font-size:7.8pt;letter-spacing:.06em;text-transform:uppercase;text-align:left;padding:.06in .08in;font-weight:700}}
td{{font-size:8.8pt;padding:.06in .08in;border-bottom:.5px solid #E2DBC8;vertical-align:top;color:#33455F;line-height:1.4}}
tbody tr:nth-child(even) td{{background:#FBF8F2}}
th:empty{{background:#14233F}}
blockquote{{margin:.14in 0;padding:.12in .16in;background:#FBF6E8;border-left:4px solid #C9A227;border-radius:0 6px 6px 0;page-break-inside:avoid}}
blockquote p{{margin:0;color:#14233F}}
.repro td{{height:.36in}}
.repro.r2 td,.repro.r3 td{{height:.32in}}
.repro.r1 p{{font-size:10.5pt;line-height:1.65;margin:.1in 0}}
.repro.r7 td{{height:.55in}} .repro.r7 table{{border:1.5px dashed #8E99AD;margin:.15in 0 .3in}}
.repro.r8 td{{height:.42in}}
.repro.r6 td{{height:.34in}}
.repro{{font-size:9.5pt}}
"""
body_html = f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(secs)}</body></html>"
open(f'{D}/body.html', 'w').write(body_html)

cover = f"""<html><head><meta charset='utf-8'><style>
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:0}} html,body{{margin:0}}
body{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.c{{width:8.5in;height:11in;background:#14233F;color:#fff;position:relative;padding:1.25in .95in;box-sizing:border-box;font-family:Plex}}
img{{width:1.05in}}
.ey{{font-size:10pt;font-weight:700;letter-spacing:.16em;color:#C9A227;margin:.4in 0 .1in}}
h1{{font-family:Serif;font-size:38pt;line-height:1.06;margin:0 0 .2in}}
.sub{{font-family:Serif;font-size:17pt;color:#C9A227;margin:0 0 .35in}}
p{{font-size:12pt;line-height:1.55;color:#D5DBE6;max-width:5.6in}}
.bar{{position:absolute;left:0;right:0;bottom:1.25in;height:5px;background:#C9A227}}
.ft{{position:absolute;left:.95in;bottom:.6in;font-size:9pt;color:#AEB8C9;letter-spacing:.08em}}
.kit{{margin-top:.35in;display:flex;gap:.12in;flex-wrap:wrap}}
.kit span{{border:1px solid #3B4D6E;border-radius:20px;padding:.05in .14in;font-size:9pt;color:#fff}}
</style></head><body><div class='c'><img src='{LOGO}'>
<p class='ey'>COLLEGE RECRUITING STANDARD</p>
<h1>CRR Counselor's<br>Toolkit</h1>
<p class='sub'>College Recruiting Readiness · School Edition</p>
<p>The implementation manual for bringing College Recruiting Readiness into your counseling program: the framework, roles, a 90-day launch, the annual calendar, conference protocols, family programming, measurement and reproducible forms.</p>
<div class='kit'><span>Counselor's Toolkit</span><span>78 Conversation Cards</span><span>Facilitator Guide</span><span>Web Deck</span></div>
<div class='bar'></div><div class='ft'>COLLEGERECRUITINGSTANDARD.COM</div></div></body></html>"""
open(f'{D}/cover.html', 'w').write(cover)

FOOT = f"""<div style="width:100%;font-family:Helvetica,Arial;font-size:7px;color:#5C6B82;padding:0 .75in;display:flex;justify-content:space-between">
<span>CRR Counselor's Toolkit · School Edition · © 2026 College Recruiting Standard · Reproducibles may be copied for use within the purchasing school</span><span style="font-weight:bold;color:#33455F"><span class="pageNumber"></span></span></div>"""

async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page()
        await pg.goto(f'file://{D}/cover.html'); await pg.wait_for_timeout(300)
        await pg.pdf(path=f'{D}/out/_cover.pdf', format='Letter', print_background=True)
        await pg.goto(f'file://{D}/body.html'); await pg.wait_for_timeout(500)
        await pg.pdf(path=f'{D}/out/_body.pdf', format='Letter', print_background=True,
                     margin={'top': '.7in', 'bottom': '.75in', 'left': '.75in', 'right': '.75in'},
                     display_header_footer=True, header_template='<div></div>', footer_template=FOOT)
        await b.close()
asyncio.run(run())
w = PdfWriter()
for f in ['_cover', '_body']:
    for pgs in PdfReader(f'{D}/out/{f}.pdf').pages:
        w.add_page(pgs)
w.write(OUT)
print('pages', len(PdfReader(OUT).pages))
