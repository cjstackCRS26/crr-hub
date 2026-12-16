"""Printable School Edition cards: poker size (2.5 x 3.5 in), 9 per letter page, front page then back page
for duplex printing (flip on the long edge). Crop marks at the card corners."""
import json, subprocess
D = '/home/claude/schooldeck'
F = 'file:///home/claude/fonts/'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
d = json.load(open(f'{D}/schoolcards.json'))
CARDS, STEPS, TIERS, LEVELS = d['cards'], d['steps'], d['tiers'], d['levels']
ST = {'spark': ('#C9A227', '#0B1420'), 'mirror': ('#14233F', '#fff'), 'playbook': ('#1C8A78', '#fff')}
SET = {'one': '1-on-1', 'group': 'Group', 'team': 'Team'}
lv = lambda s: next(L for L in LEVELS if s in L['steps'])
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Plex;-webkit-print-color-adjust:exact;print-color-adjust:exact;color:#0B1420}}
.pg{{width:8.5in;height:11in;position:relative;page-break-after:always;overflow:hidden}}
.grid{{position:absolute;left:.5in;top:.25in;display:grid;grid-template-columns:repeat(3,2.5in);grid-template-rows:repeat(3,3.5in)}}
.c{{width:2.5in;height:3.5in;position:relative;background:#FBF8F2;display:flex;flex-direction:column;outline:.5px dashed #C8CDD6}}
.h{{padding:.11in .14in .09in;display:flex;align-items:baseline;gap:6px}} .h b{{font-size:12pt;letter-spacing:.08em}} .h span{{font-size:6.5pt;letter-spacing:.06em;opacity:.9}}
.b{{padding:.1in .14in 0;flex:1;display:flex;flex-direction:column}}
.k{{font-size:6pt;font-weight:700;letter-spacing:.1em;color:#86671C;text-transform:uppercase}}
.sn{{font-family:Serif;font-size:8.5pt;color:#14233F;margin:1px 0 .07in}}
.q{{font-size:10pt;line-height:1.3;font-weight:600}}
.q.s{{font-size:9pt}}
.a{{margin-top:auto;margin-bottom:.06in;background:#fff;border-left:2.5px solid #C9A227;padding:.05in .07in;font-size:7.2pt;line-height:1.35;color:#33455F}}
.a i{{display:block;font-style:normal;font-size:5.5pt;font-weight:700;letter-spacing:.12em;color:#86671C}}
.f{{display:flex;align-items:center;gap:4px;padding:.05in .14in .09in;font-size:5.6pt;color:#5C6B82;border-top:.5px solid #E2DBC8}}
.f img{{width:10px}} .f .u{{margin-left:auto;font-weight:600}} .f .id{{font-weight:700;color:#33455F}}
.back{{background:#14233F;color:#fff;align-items:center;justify-content:center;text-align:center;outline-color:#8E99AD}}
.back img{{width:.62in;margin-bottom:.12in}} .back b{{font-family:Serif;font-size:12pt;line-height:1.15}} .back span{{display:block;font-size:6.5pt;letter-spacing:.16em;color:#C9A227;margin-top:.08in;font-weight:700}}
.back .bar{{position:absolute;left:0;right:0;bottom:.3in;height:3px;background:#C9A227}}
.cover .grid{{display:none}}
.cv{{padding:1in .9in}} .cv h1{{font-family:Serif;font-size:30pt;color:#14233F;line-height:1.1;margin:.2in 0 .15in}}
.cv p{{font-size:11.5pt;line-height:1.55;color:#33455F;margin:.08in 0}} .cv li{{font-size:11pt;line-height:1.55;color:#33455F;margin-left:.25in}}
.cv .ey{{font-size:9pt;font-weight:700;letter-spacing:.14em;color:#86671C}}
"""

def front(c):
    fg = ST[c['tier']]
    L = lv(c['step'])
    long = len(c['q']) > 140
    return (f"<div class='c'><div class='h' style='background:{fg[0]};color:{fg[1]}'><b>{TIERS[c['tier']][0].upper()}</b><span>{TIERS[c['tier']][1]}</span></div>"
            f"<div class='b'><p class='k'>Level {L['roman']} · {esc(L['name'])} · Step {c['step']}</p><p class='sn'>{esc(STEPS[str(c['step'])])}</p>"
            f"<p class='q{' s' if long else ''}'>{esc(c['q'])}</p><div class='a'><i>ASK NEXT</i>{esc(c['ask'])}</div></div>"
            f"<div class='f'><img src='{LOGO}'>School Edition<span class='u'>{' · '.join(SET[u] for u in c['use'])}</span><span class='id'>{c['id']}</span></div></div>")

BACK = (f"<div class='c back'><img src='{LOGO}'><b>College Recruiting<br>Readiness</b><span>SCHOOL EDITION</span><div class='bar'></div></div>")

pages = []
pages.append(f"""<div class='pg cover'><div class='cv'><p class='ey'>COLLEGE RECRUITING STANDARD</p>
<h1>College Recruiting Readiness · School Edition</h1>
<p><b>78 conversation cards</b> for counselors, career advisors and coaches: 13 Steps, 6 cards each (2 Spark, 2 Mirror, 2 Playbook).</p>
<p><b>Printing:</b></p><ul>
<li>Print on heavy cardstock (80–110 lb cover), letter size, at 100% scale ("Actual size", not "Fit to page").</li>
<li>Print double-sided and flip on the long edge. Each page of fronts is followed by a page of backs.</li>
<li>Cut along the dashed lines. Each card is 2.5 × 3.5 inches, the size of a playing card.</li>
<li>Prefer to print one side only? Skip the even-numbered back pages after this one.</li></ul>
<p><b>Card key:</b> the colored band shows the tier (Spark gold, Mirror navy, Playbook teal). The bottom line shows the settings each card works best in (1-on-1, Group, Team) and its card number.</p>
<p>See the Facilitator Guide for how to run a 1-on-1 meeting, a class or advisory session, and a team talk with these cards.</p></div></div>""")
for i in range(0, len(CARDS), 9):
    chunk = CARDS[i:i + 9]
    pages.append("<div class='pg'><div class='grid'>" + ''.join(front(c) for c in chunk) + "</div></div>")
    # backs mirrored left-right within each row for long-edge duplex
    rows = [chunk[r:r + 3] for r in range(0, len(chunk), 3)]
    cells = []
    for r in rows:
        row = [BACK] * len(r) + ["<div></div>"] * (3 - len(r))
        cells += row[::-1]
    pages.append("<div class='pg'><div class='grid'>" + ''.join(cells) + "</div></div>")
html = f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(pages)}</body></html>"
open(f'{D}/cards_print.html', 'w').write(html)
pdf = f'{D}/out/CRR_School_Edition_Printable_Cards.pdf'
import os; os.makedirs(f'{D}/out', exist_ok=True)
subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--no-pdf-header-footer', '--virtual-time-budget=4000', f'--print-to-pdf={pdf}', f'file://{D}/cards_print.html'], capture_output=True)
print(pdf)
