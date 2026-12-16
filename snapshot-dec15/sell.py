"""One-page sell sheet for the CRR School Edition kit."""
import subprocess
D = '/home/claude/toolkit'
F = 'file:///home/claude/fonts/'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
html = f"""<html><head><meta charset='utf-8'><style>
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:0}} *{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Plex;color:#0B1420;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pg{{width:8.5in;height:11in;position:relative;overflow:hidden;background:#FBF8F2}}
.top{{background:#14233F;color:#fff;padding:.5in .65in .4in}}
.brand{{display:flex;align-items:center;gap:.12in;font-size:8.5pt;font-weight:700;letter-spacing:.16em;color:#C9A227}}
.brand img{{width:.42in}}
h1{{font-family:Serif;font-size:25pt;line-height:1.12;margin:.2in 0 .1in}}
.top p{{font-size:11pt;line-height:1.5;color:#D5DBE6;max-width:6.6in}}
.stats{{display:grid;grid-template-columns:repeat(3,1fr);gap:.15in;margin-top:.25in}}
.stats div{{border-top:3px solid #C9A227;padding-top:.07in}} .stats b{{display:block;font-family:Serif;font-size:19pt;color:#fff}}
.stats span{{font-size:8.3pt;color:#AEB8C9;line-height:1.35;display:block}}
.main{{padding:.3in .65in 0}}
h2{{font-family:Serif;font-size:13pt;color:#14233F;margin:0 0 .08in}}
.ey{{font-size:7.5pt;font-weight:700;letter-spacing:.14em;color:#86671C;margin-bottom:.03in}}
.kit{{display:grid;grid-template-columns:repeat(4,1fr);gap:.1in;margin-bottom:.22in}}
.kit div{{background:#fff;border:1px solid #E2DBC8;border-radius:6px;padding:.1in .11in;border-top:4px solid #14233F}}
.kit div:nth-child(2){{border-top-color:#C9A227}} .kit div:nth-child(3){{border-top-color:#1C8A78}} .kit div:nth-child(4){{border-top-color:#86671C}}
.kit b{{font-size:9.3pt;display:block;margin-bottom:.03in;color:#14233F}} .kit span{{font-size:8pt;color:#33455F;line-height:1.4;display:block}}
.cols{{display:grid;grid-template-columns:1.05fr 1fr;gap:.3in}}
ul{{list-style:none}} li{{font-size:9pt;line-height:1.45;color:#33455F;padding-left:.17in;position:relative;margin:.04in 0}}
li:before{{content:'';position:absolute;left:0;top:.06in;width:.07in;height:.07in;background:#C9A227;border-radius:50%}}
li b{{color:#0B1420}}
.steps{{display:grid;gap:.07in}} .steps div{{display:flex;gap:.1in;align-items:flex-start}}
.steps i{{font-style:normal;flex:none;width:.28in;height:.28in;border-radius:50%;background:#14233F;color:#fff;font-weight:700;font-size:9.5pt;display:flex;align-items:center;justify-content:center}}
.steps p{{font-size:9pt;line-height:1.42;color:#33455F}} .steps p b{{color:#0B1420}}
.opts{{display:grid;grid-template-columns:repeat(3,1fr);gap:.1in;margin-top:.22in}}
.opts div{{background:#fff;border:1px solid #E2DBC8;border-radius:6px;padding:.1in .12in}}
.opts div.hi{{border:2px solid #C9A227}}
.opts b{{font-size:9.5pt;color:#14233F;display:block}} .opts span{{font-size:8pt;color:#33455F;line-height:1.4;display:block;margin-top:.03in}}
.ft{{position:absolute;left:0;right:0;bottom:0;background:#14233F;color:#fff;padding:.2in .65in;display:flex;justify-content:space-between;align-items:center}}
.ft .ab{{font-size:8pt;color:#D5DBE6;line-height:1.45;max-width:5in}} .ft .ab b{{color:#fff}}
.ft .ct{{text-align:right;font-size:9pt;font-weight:700;color:#C9A227;letter-spacing:.06em}}
.ft .ct span{{display:block;font-size:7.5pt;color:#AEB8C9;font-weight:400;letter-spacing:0;margin-top:2px}}
</style></head><body><div class='pg'>
<div class='top'><div class='brand'><img src='{LOGO}'>COLLEGE RECRUITING STANDARD</div>
<h1>Bring College Recruiting Readiness<br>into your counseling program</h1>
<p>The CRR School Edition Kit gives counselors, career advisors and coaches one shared framework, the conversations that should happen in school, and a Year One plan, with no new staff and no new platform.</p>
<div class='stats'>
<div><b>8.27 million</b><span>high school sports participants in 2024–25 (NFHS)</span></div>
<div><b>About 2%</b><span>of high school athletes receive athletics scholarships; most awards are partial (NCAA)</span></div>
<div><b>400+</b><span>Division III schools offer athletics with no athletics scholarships, a path most families never see</span></div>
</div></div>
<div class='main'>
<p class='ey'>WHAT'S IN THE KIT</p>
<div class='kit'>
<div><b>Counselor's Toolkit</b><span>37-page implementation manual: framework, roles, 90-day launch, annual calendar, conference protocols, eligibility brief, family nights, measurement</span></div>
<div><b>78 Conversation Cards</b><span>13 Steps × Spark, Mirror and Playbook cards for 1-on-1s, classes and team huddles</span></div>
<div><b>Facilitator Guide</b><span>Session formats, ground rules and a ready plan for every Step</span></div>
<div><b>Web Deck + Forms</b><span>The cards on any screen, plus 8 reproducibles: family letter, checklists, offer comparison, audit</span></div>
</div>
<div class='cols'>
<div><h2>Why schools choose it</h2><ul>
<li><b>It's College & Career Readiness.</b> Aligned to ASCA Mindsets & Behaviors and the CCR work you already report.</li>
<li><b>It closes an equity gap.</b> Every student-athlete gets the guidance that usually depends on money and connections.</li>
<li><b>It protects students.</b> Eligibility checks ride course selection, so gaps are found in Grade 9, not Grade 12.</li>
<li><b>It fits your day.</b> 10–20 minute conversations in advisory, counseling meetings and team huddles.</li>
<li><b>Education, not promotion.</b> No athlete rankings, no sales pitches to families, no student data sent anywhere.</li>
<li><b>Every level counts.</b> D-I, D-II, D-III, NAIA, junior college and informed decisions not to play.</li></ul></div>
<div><h2>How it works</h2><div class='steps'>
<div><i>1</i><p><b>Launch.</b> Name a coordinator, take the baseline audit and train counselors and coaches in one session each.</p></div>
<div><i>2</i><p><b>Deliver.</b> Start Grade 9 on Steps 1–2, hold Recruiting Night, and run the cards in counseling and team huddles.</p></div>
<div><i>3</i><p><b>Measure.</b> Track Step progress, report to leadership and work toward Bronze Recruit Ready School recognition in Year One.</p></div>
</div></div></div>
<div class='opts'>
<div><b>School Kit</b><span>Toolkit, card deck, Facilitator Guide, web deck and reproducibles</span></div>
<div class='hi'><b>Kit + Launch</b><span>Everything in the kit, plus a staff training session for counselors, career advisors and coaches</span></div>
<div><b>Kit + Recruiting Night</b><span>Launch package plus a Recruiting Night for your families, led by CRS</span></div>
</div></div>
<div class='ft'><div class='ab'><b>Christopher J. Stack, Founder.</b> Former NCAA Division I and III coach, GCDF- and CCSP-certified career coach, and author of <i>Own Your College Recruiting Process</i>.</div>
<div class='ct'>COLLEGERECRUITINGSTANDARD.COM<span>Contact us for school and district pricing</span></div></div>
</div></body></html>"""
open(f'{D}/sell.html', 'w').write(html)
subprocess.run(['/usr/bin/google-chrome', '--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer',
                f'--print-to-pdf={D}/out/CRR_School_Edition_Kit_Sell_Sheet.pdf', f'file://{D}/sell.html'], check=True, capture_output=True)
