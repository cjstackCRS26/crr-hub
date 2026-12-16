"""Pilot-team handouts (Why / How / What) for City SC Frederick · College Pathways, powered by CRS.
Letter size, one page each. QR code is a placeholder box until the team link is set."""
import base64, subprocess, os
D = '/home/claude/pilot'
F = 'file:///home/claude/fonts/'
CITY = 'data:image/png;base64,' + base64.b64encode(open('/home/claude/mock/citysc.png', 'rb').read()).decode()
CRS = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
BLUE, DEEP, ORANGE, SOFT, INK, BODY, MUTE, LINE = '#1D3496', '#13216A', '#F37021', '#FFF1E6', '#0F1A3D', '#33405F', '#5C6B82', '#D7DCE8'

CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:8.5in;height:11in}}
body{{font-family:Plex;color:{INK};-webkit-print-color-adjust:exact;print-color-adjust:exact;position:relative;overflow:hidden}}
.hd{{background:{BLUE};color:#fff;padding:.42in .55in .34in;position:relative}}
.hd .brand{{display:flex;align-items:center;gap:12px;margin-bottom:.22in}}
.hd .brand img{{width:46px}} .hd .brand b{{font-size:12.5px;letter-spacing:.12em}} .hd .brand small{{display:block;font-size:10.5px;letter-spacing:.06em;opacity:.8;font-weight:400;margin-top:2px}}
.hd .tag{{display:inline-block;background:{ORANGE};color:#fff;font-weight:700;font-size:11px;letter-spacing:.16em;padding:5px 12px;border-radius:3px}}
.hd h1{{font-family:Serif;font-weight:700;font-size:34px;line-height:1.1;margin-top:10px;max-width:6.2in}}
.hd p{{font-size:14px;line-height:1.5;margin-top:8px;color:#DCE2F7;max-width:6in}}
.stripe{{height:6px;background:linear-gradient(90deg,#E2312B,{ORANGE},#F9C31A)}}
.bd{{padding:.3in .55in 0}}
h2{{font-size:12px;font-weight:700;letter-spacing:.14em;color:{ORANGE};margin:0 0 8px}}
.lead{{font-size:14.5px;line-height:1.55;color:{BODY}}}
.grid{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:10px}}
.box{{border:1px solid {LINE};border-radius:8px;padding:12px 14px}}
.box h3{{font-size:15px;color:{BLUE};margin-bottom:6px}}
.box p,.box li{{font-size:12.5px;line-height:1.5;color:{BODY}}}
.box ul{{padding-left:16px}} .box li{{margin:3px 0}}
.sec{{margin-top:.24in}}
.foot{{position:absolute;left:0;right:0;bottom:0;padding:.22in .55in;display:flex;align-items:center;gap:.3in;border-top:1px solid {LINE};background:#F6F7FB}}
.qr{{flex:none;width:1.25in;height:1.25in;border:2px dashed {BLUE};border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:{BLUE};font-size:10px;font-weight:700;letter-spacing:.08em;background:#fff}}
.qr span{{font-size:22px;letter-spacing:0;margin-bottom:4px}}
.foot .t b{{display:block;font-size:15px;color:{INK};margin-bottom:3px}} .foot .t p{{font-size:12px;line-height:1.45;color:{BODY}}}
.foot .url{{display:inline-block;margin-top:6px;border-bottom:1.5px solid {MUTE};min-width:3.3in;font-size:12px;color:{MUTE};padding-bottom:2px}}
.pw{{display:flex;align-items:center;gap:6px;font-size:10px;color:{MUTE};margin-top:8px;font-weight:600}} .pw img{{width:16px}}
.priv{{background:{SOFT};border-left:4px solid {ORANGE};padding:10px 14px;border-radius:0 6px 6px 0;font-size:12.5px;line-height:1.5;color:{BODY}}}
.steps{{counter-reset:s}}
.st{{display:grid;grid-template-columns:38px 1fr;gap:12px;padding:10px 0;border-top:1px solid {LINE}}}
.st:first-child{{border-top:none;padding-top:2px}}
.st .n{{width:34px;height:34px;border-radius:50%;background:{BLUE};color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center}}
.st h3{{font-size:15px;color:{INK};margin:2px 0 3px}} .st p{{font-size:12.5px;line-height:1.5;color:{BODY}}}
.st p b{{color:{INK}}}
.tbl{{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:4px}}
.tbl th{{text-align:left;font-size:10px;letter-spacing:.1em;color:{MUTE};padding:4px 6px;border-bottom:2px solid {BLUE}}}
.tbl td{{padding:4px 6px;border-bottom:1px solid #E6E9F2;vertical-align:top;color:{BODY}}}
.tbl td.l{{font-weight:700;color:{BLUE};white-space:nowrap}} .tbl td.g{{color:{MUTE};white-space:nowrap}} .tbl td.s b{{color:{INK}}}
.tbl tr.lv td{{border-top:1px solid #C9D0E3}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}}
.habit{{display:flex;gap:10px;align-items:baseline;font-size:12.5px;color:{BODY};margin:3px 0}} .habit b{{color:{INK};min-width:1.75in}}
"""

def page(name, tag, title, intro, body, foot_title, foot_text):
    html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="hd"><div class="brand"><img src="{CITY}"><div><b>CITY SC FREDERICK · COLLEGE PATHWAYS</b><small>College Recruiting Readiness for our players and families</small></div></div>
<span class="tag">{tag}</span><h1>{title}</h1><p>{intro}</p></div><div class="stripe"></div>
<div class="bd">{body}</div>
<div class="foot"><div class="qr"><span>▦</span>QR CODE<br>PLACEHOLDER</div><div class="t"><b>{foot_title}</b><p>{foot_text}</p><span class="url">Link: ______________________________</span>
<div class="pw"><img src="{CRS}">Powered by College Recruiting Standard</div></div></div>
</body></html>"""
    p = f'{D}/{name}.html'; open(p, 'w').write(html)
    pdf = f'{D}/out/{name}.pdf'; os.makedirs(f'{D}/out', exist_ok=True)
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--no-pdf-header-footer', '--virtual-time-budget=3000',
                    f'--print-to-pdf={pdf}', f'file://{p}'], capture_output=True)
    return pdf

FOOT_T = "Open College Pathways on your phone"
FOOT_P = "Scan the code, then tap Share → Add to Home Screen so it opens like an app."

why = f"""
<div class="sec" style="margin-top:0"><h2>THE PROBLEM</h2>
<p class="lead">Most families start the college recruiting process too late, and most chase only one level. But most college playing opportunity is outside Division I, and the students who find it start early, know the whole landscape and own the process themselves.</p></div>
<div class="sec"><h2>WHAT COLLEGE PATHWAYS GIVES OUR PLAYERS</h2>
<div class="grid">
<div class="box"><h3>A clear roadmap</h3><p>7 Levels and 13 Steps from Grade 9 to graduation. Every player always knows where they are and what comes next.</p></div>
<div class="box"><h3>Lessons and tools</h3><p>A short lesson for every Step, with video and podcast episodes, and a digital tool that turns each Step into action.</p></div>
<div class="box"><h3>Three Habits</h3><p>Be Informed &amp; Organized. Be Realistic &amp; Resilient. Prioritize Health &amp; Wellness. A two-minute weekly check-in.</p></div>
</div></div>
<div class="sec"><h2>WHY IT WORKS FOR EVERYONE</h2>
<div class="grid">
<div class="box"><h3>Players</h3><ul><li>Own your recruiting, one Step at a time</li><li>Build a college list that fits you, at every level</li><li>Know what to do this month, not someday</li></ul></div>
<div class="box"><h3>Parents</h3><ul><li>Support without taking over</li><li>Real conversations at the kitchen table</li><li>No more guessing what's next</li></ul></div>
<div class="box"><h3>Coaches &amp; director</h3><ul><li>Players send a one-page progress report</li><li>See who's on track and who needs help</li><li>No chasing, and no data to store</li></ul></div>
</div></div>
<div class="sec"><div class="priv"><b>Your information stays with you.</b> Everything saves on your own phone or computer. Nothing is sent to the club or anyone else unless you choose to share a progress report. We never ask for a date of birth, address or health information.</div></div>
"""
how = f"""
<div class="sec steps" style="margin-top:0">
<div class="st"><div class="n">1</div><div><h3>Open it and save it</h3><p>Scan the code below. On your phone, tap <b>Share → Add to Home Screen</b>. Use the same phone and browser each time: that's where your work is saved.</p></div></div>
<div class="st"><div class="n">2</div><div><h3>Set up in one minute</h3><p>In <b>My setup</b>, add your first and last name, sport, position and graduation year. Every tool fills these in for you after that.</p></div></div>
<div class="st"><div class="n">3</div><div><h3>Start with Step 1</h3><p>Sign your <b>Intent to Play</b> with your family, then take the <b>Wheel of Recruiting Success</b>, your Baseline. It measures your recruiting habits today, not how good an athlete you are.</p></div></div>
<div class="st"><div class="n">4</div><div><h3>Work one Step at a time</h3><p>Each Step has a lesson (read, watch or listen), a tool and a few milestones. Tick them off on the <b>Roadmap</b>. Most players finish a Step in two to four weeks.</p></div></div>
<div class="st"><div class="n">5</div><div><h3>Check in every week</h3><p>Sunday night, with a parent: the three <b>Habits</b> questions, two minutes. Keep your College List, Coach Log and Calendar current in <b>Recruiting</b>.</p></div></div>
<div class="st"><div class="n">6</div><div><h3>Share your progress</h3><p>Home → <b>Share my progress</b>. Pick who it's for (club college director, school counselor, or your high school or club coach), check what's included, preview it and send the link. Send one to our director by: ____________</p></div></div>
<div class="st"><div class="n">7</div><div><h3>Back it up now and then</h3><p>In <b>My setup</b>, save a backup file. If you change phones, restore it and pick up where you left off.</p></div></div>
</div>
"""
rows = []
LV = [("I", "Launch", "Gr 9 fall", [(1, "Own the Process", "Intent to Play · Wheel Baseline"), (2, "Know the Landscape", "My Sport Landscape")]),
      ("II", "Discover", "Gr 9 spr – 10 fall", [(3, "Define Your Purpose", "Discover Assessment"), (4, "Commit to the Process", "Goal Stack Planner")]),
      ("III", "Pathways", "Gr 10", [(5, "Understand the Power of Academics", "Academic Edge Planner"), (6, "Find Your Best Fit", "College Fit Tool")]),
      ("IV", "Identity & Presence", "Gr 10 spr – summer", [(7, "Be Recruitable", "O.W.N. ID · Development Wheel"), (8, "Build Your Brand", "O.W.N. ID")]),
      ("V", "Exposure & Engagement", "Gr 11", [(9, "Share Your Story", "Communication Lab"), (10, "Be Seen", "ID Event Tracker"), (11, "Visit Campus", "Campus Visit card deck")]),
      ("VI", "Align & Commit", "Gr 11 spr – 12", [(12, "Weigh Your Options & Select Best Fit", "Decision Lab")]),
      ("VII", "Making the Transition", "Gr 12 spr – summer", [(13, "Prepare for the Transition", "Lesson and checklist")])]
for r, nm, g, steps in LV:
    for i, (n, t, tool) in enumerate(steps):
        lvcell = f'<td class="l" rowspan="{len(steps)}">{r} · {nm}</td><td class="g" rowspan="{len(steps)}">{g}</td>' if i == 0 else ''
        rows.append(f'<tr class="{"lv" if i == 0 else ""}">{lvcell}<td class="s"><b>{n}</b> {t}</td><td>{tool}</td></tr>')
what = f"""
<div class="sec" style="margin-top:0"><h2>THE ROADMAP · 7 LEVELS, 13 STEPS, ONE TOOL FOR EACH</h2>
<table class="tbl"><tr><th>LEVEL</th><th>WHEN</th><th>STEP</th><th>DIGITAL TOOL</th></tr>{''.join(rows)}</table>
<p style="font-size:11px;color:{MUTE};margin-top:5px">Recruit Ready = Levels I–IV, by the start of Grade 11. College Bound Ready = Levels VI–VII, by graduation. Players who start later begin at their grade's Level.</p></div>
<div class="two">
<div class="box"><h3>Also inside</h3><ul><li><b>13 lessons</b> with articles, slides, video and podcast episodes</li><li><b>Recruiting tracker:</b> College List, Checklist, Coach Log, Visits and Calendar</li><li><b>Share my progress:</b> one-page reports for your director, counselor or coach</li><li><b>Backup and restore</b> for a new phone</li></ul></div>
<div class="box"><h3>The Three Habits · every week</h3>
<div class="habit"><b>Be Informed &amp; Organized</b>Is my Tracker up to date?</div>
<div class="habit"><b>Be Realistic &amp; Resilient</b>How did I handle my last setback?</div>
<div class="habit"><b>Prioritize Health &amp; Wellness</b>Am I sleeping well and feeling okay?</div></div>
</div>
"""
out = [
    page('1_Why_College_Pathways', 'WHY', 'Every player deserves a plan for what comes next.', 'College Pathways is our club\'s college recruiting program: a step-by-step roadmap, lessons and tools that help players and families own the process, from Grade 9 to graduation.', why, FOOT_T, FOOT_P),
    page('2_How_To_Get_Started', 'HOW', 'Getting started takes ten minutes.', 'Seven simple steps for players and parents. Do the first three this week, together.', how, FOOT_T, FOOT_P),
    page('3_What_Is_Inside', 'WHAT', 'What\'s inside College Pathways', 'One roadmap, thirteen Steps, a lesson and a tool for each, and the habits that hold it all together.', what, FOOT_T, FOOT_P),
]
print(out)
