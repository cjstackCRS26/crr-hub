"""Facilitator Guide PDF for CRR School Edition."""
import json, subprocess
D = '/home/claude/schooldeck'
F = 'file:///home/claude/fonts/'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
d = json.load(open(f'{D}/schoolcards.json'))
CARDS, STEPS, TIERS, LEVELS = d['cards'], d['steps'], d['tiers'], d['levels']
BYID = {c['id']: c for c in CARDS}
SET = {'one': '1-on-1', 'group': 'Group', 'team': 'Team'}
TC = {'spark': '#C9A227', 'mirror': '#14233F', 'playbook': '#1C8A78'}
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

# Per-step blueprint: focus, open, deeper, practice, action, home
BP = {
 1: ("Students see recruiting as their process, not something done to them.",
     "S01-S1", "S01-M1", "S01-P1",
     "Each student names one recruiting task they will own this month.",
     "Ask a parent: \"Which part of this should I be doing myself?\""),
 2: ("Students learn every level of college sports, not only Division I.",
     "S02-S1", "S02-M2", "S02-P1",
     "Each student adds one school from a level they had not considered.",
     "Look up one school together at a level that's new to your family."),
 3: ("Students name who they are beyond the jersey: strengths, values, purpose.",
     "S03-S1", "S03-M1", "S03-P1",
     "Each student writes three values and one strength a stat sheet misses.",
     "Ask a parent: \"What do you see in me that has nothing to do with my sport?\""),
 4: ("Students build habits that hold up on hard weeks.",
     "S04-S2", "S04-M2", "S04-P1",
     "Each student writes one if-then plan for a crazy week.",
     "Share the if-then plan at home and ask for one check-in."),
 5: ("Students treat academics as the base of recruiting and eligibility.",
     "S05-S1", "S05-M1", "S05-P1",
     "Each student books a course-check with their school counselor.",
     "Walk through the transcript together: which class can move the most?"),
 6: ("Students define fit as a school they'd love without their sport.",
     "S06-S1", "S06-M1", "S06-P1",
     "Each student runs their list through the \"injury test\" and cuts or adds one school.",
     "Start the budget conversation: what can our family afford per year?"),
 7: ("Students see recruitability as character, coachability and growth, not talent alone.",
     "S07-S1", "S07-M1", "S07-P1",
     "Each student asks their coach: \"What's one thing I could do better?\"",
     "Ask a parent what a teacher would say about them."),
 8: ("Students shape what coaches find: posts, video and how they talk about themselves.",
     "S08-S1", "S08-M1", "S08-P1",
     "Each student audits their own social media and writes a posting rule.",
     "Scroll their profile together and pick one thing to change."),
 9: ("Students write and speak to coaches in their own voice.",
     "S09-S1", "S09-M1", "S09-P1",
     "Each student drafts one personal email to a real program.",
     "Read the draft out loud at home before sending it."),
 10: ("Students choose where to be seen on purpose, by the right coaches.",
      "S10-S1", "S10-M2", "S10-P2",
      "Each student lists three ways to be seen live, cheapest first.",
      "Agree on an event budget before signing up for anything."),
 11: ("Students run their own campus visits and ask their own questions.",
      "S11-S1", "S11-M2", "S11-P1",
      "Each student writes three questions only they will ask on the next visit.",
      "Agree who asks what before the next visit."),
 12: ("Students compare offers on fit and real cost, and make their own choice.",
      "S12-S1", "S12-M2", "S12-P1",
      "Each student calculates cost per year after aid for two schools.",
      "Compare the real numbers together, side by side."),
 13: ("Students prepare for the first year: time, confidence, belonging.",
      "S13-S2", "S13-M1", "S13-P1",
      "Each student names who they'll call in a hard first month, and tells them.",
      "Ask a parent: \"How will we stay in touch when it gets hard?\""),
}

CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
@page{{size:letter;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Plex;color:#0B1420;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pg{{width:8.5in;height:11in;position:relative;page-break-after:always;overflow:hidden;padding:.75in .8in .9in;background:#FBF8F2}}
.ft{{position:absolute;left:.8in;right:.8in;bottom:.4in;display:flex;align-items:center;gap:6px;font-size:7.5pt;color:#5C6B82;border-top:.5px solid #E2DBC8;padding-top:.08in}}
.ft img{{width:12px}} .ft .n{{margin-left:auto;font-weight:700;color:#33455F}}
.ey{{font-size:8.5pt;font-weight:700;letter-spacing:.14em;color:#86671C;text-transform:uppercase}}
h1{{font-family:Serif;font-size:24pt;color:#14233F;line-height:1.12;margin:.08in 0 .16in}}
h2{{font-family:Serif;font-size:13.5pt;color:#14233F;margin:.2in 0 .07in}}
h3{{font-size:10pt;font-weight:700;color:#14233F;margin:.12in 0 .04in}}
p,li{{font-size:10pt;line-height:1.5;color:#33455F}} p{{margin:.05in 0}}
ul,ol{{margin:.04in 0 .06in .22in}} li{{margin:.025in 0}}
b{{color:#0B1420}}
.lead{{font-size:11.5pt;line-height:1.55;color:#14233F}}
.box{{background:#fff;border:1px solid #E2DBC8;border-radius:6px;padding:.14in .18in;margin:.12in 0}}
.gold{{border-left:4px solid #C9A227}}
.cols{{display:grid;grid-template-columns:1fr 1fr;gap:.18in}}
.cols3{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.14in}}
.tier{{border-radius:6px;overflow:hidden;background:#fff;border:1px solid #E2DBC8}}
.tier .t{{padding:.07in .12in;color:#fff;font-weight:700;letter-spacing:.08em;font-size:10pt}}
.tier .x{{padding:.08in .12in}} .tier p,.tier li{{font-size:9pt}}
table{{width:100%;border-collapse:collapse;margin:.08in 0}}
td,th{{font-size:9pt;text-align:left;padding:.05in .07in;border-bottom:.5px solid #E2DBC8;vertical-align:top;color:#33455F}}
th{{font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase;color:#86671C}}
.cover{{background:#14233F;color:#fff;padding:1.3in .95in}}
.cover h1{{color:#fff;font-size:34pt}} .cover p{{color:#D5DBE6;font-size:12pt}}
.cover img{{width:1in}} .cover .bar{{position:absolute;left:0;right:0;bottom:1.1in;height:5px;background:#C9A227}}
.cover .ey{{color:#C9A227}}
.bp{{background:#fff;border:1px solid #E2DBC8;border-radius:6px;padding:.12in .16in;margin:.1in 0;page-break-inside:avoid}}
.bp .hd{{display:flex;align-items:baseline;gap:.1in;border-bottom:.5px solid #E2DBC8;padding-bottom:.05in;margin-bottom:.06in}}
.bp .hd b{{font-family:Serif;font-size:12.5pt;color:#14233F}} .bp .hd span{{font-size:7.5pt;font-weight:700;letter-spacing:.1em;color:#86671C}}
.bp .fo{{font-size:9.3pt;font-style:italic;color:#33455F;margin-bottom:.05in}}
.row{{display:grid;grid-template-columns:.95in 1fr;gap:.08in;margin:.035in 0;font-size:8.8pt;line-height:1.4;color:#33455F}}
.row .l{{font-size:7pt;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding-top:2px}}
.id{{display:inline-block;font-size:7pt;font-weight:700;color:#fff;border-radius:3px;padding:0 4px;margin-right:4px;vertical-align:1px}}
.lv{{background:#14233F;color:#fff;border-radius:5px;padding:.08in .16in;margin:.14in 0 .02in;font-size:9pt;font-weight:700;letter-spacing:.1em}}
.lv span{{color:#C9A227}}
.log td{{height:.42in}}
.ix td{{font-size:7.4pt;padding:.025in .05in;line-height:1.3}}
"""

pn = [0]
def page(body, cls=''):
    pn[0] += 1
    ft = '' if cls == 'cover' else f"<div class='ft'><img src='{LOGO}'>College Recruiting Readiness · School Edition · Facilitator Guide<span class='n'>{pn[0]}</span></div>"
    return f"<div class='pg {cls}'>{body}{ft}</div>"

def chip(cid):
    c = BYID[cid]
    return f"<span class='id' style='background:{TC[c['tier']]}'>{cid}</span>"

def lvl(s):
    return next(L for L in LEVELS if s in L['steps'])

pages = []

# 1 Cover
pages.append(page(f"""<img src='{LOGO}'><p class='ey' style='margin-top:.35in'>College Recruiting Standard</p>
<h1>College Recruiting Readiness<br>School Edition</h1>
<p style='font-size:15pt;color:#fff;font-family:Serif;margin-bottom:.25in'>Facilitator Guide</p>
<p>For counselors, career advisors and coaches who lead the 78 School Edition conversation cards: 13 Steps, three tiers, three settings.</p>
<p style='margin-top:.3in'>The conversations that should take place in school.</p><div class='bar'></div>""", 'cover'))

# 2 Welcome + guardrails
pages.append(page(f"""<p class='ey'>Start here</p><h1>What this deck is for</h1>
<p class='lead'>Most student-athletes meet college recruiting at home, in a hurry, after someone else has already shaped it. This deck brings the conversation into school, where trained adults can make it calm, honest and the same for every student.</p>
<h2>Who leads it</h2>
<div class='cols3'>
<div class='box'><h3>School counselors</h3><p>1-on-1 check-ins and small groups. You hold the academic and eligibility thread.</p></div>
<div class='box'><h3>Career advisors</h3><p>Advisory, seminar and class sessions. You connect the sport to the bigger college and career picture.</p></div>
<div class='box'><h3>Coaches</h3><p>Ten-minute team huddles before or after practice. You hold the character and coachability thread.</p></div>
</div>
<h2>What's in the box</h2>
<ul><li><b>78 cards</b>, 6 for each of the 13 Steps of College Recruiting Readiness: 2 Spark, 2 Mirror, 2 Playbook.</li>
<li>Every card has a main question, an <b>Ask next</b> follow-up, the settings it works in, and an ID (for example <b>S06-M1</b> = Step 6, Mirror, card 1).</li>
<li>This guide: how the deck works, three session formats, ground rules, a plan for each Step, a session log and a card index.</li></ul>
<div class='box gold'><h3>Five promises we make to students</h3>
<ol><li><b>Education before promotion.</b> We teach the process. We don't sell services, showcases or products, and we don't name or endorse commercial recruiting services.</li>
<li><b>No talent verdicts.</b> We never tell a student what level they \"should\" play at. We help them ask better questions and find honest feedback.</li>
<li><b>Every level counts.</b> Division I, II, III, NAIA and junior college are all real paths.</li>
<li><b>The student owns it.</b> Answers belong to the student. We guide; they decide.</li>
<li><b>Privacy first.</b> Cards need no personal data. Any notes you keep follow your school's records policy, and the counseling office owns school data.</li></ol></div>"""))

# 3 How the deck works
lvrows = ''.join(f"<tr><td><b>Level {L['roman']}</b> · {esc(L['name'])}</td><td>{'<br>'.join(f'Step {s} · {esc(STEPS[str(s)])}' for s in L['steps'])}</td></tr>" for L in LEVELS)
pages.append(page(f"""<p class='ey'>How it works</p><h1>7 Levels, 13 Steps, 3 tiers</h1>
<p>The cards follow the College Recruiting Readiness framework. Work through the Steps in order the first time; after that, pull any Step a student needs.</p>
<table><tr><th style='width:38%'>Level</th><th>Steps</th></tr>{lvrows}</table>
<h2>The three tiers</h2>
<div class='cols3'>
<div class='tier'><div class='t' style='background:#C9A227;color:#0B1420'>SPARK</div><div class='x'><p><b>Icebreakers and quick energy.</b> Fast picks, true-or-false, 30-second challenges. Use to open a session and lower the guard.</p><p><b>Time:</b> 2–5 min</p></div></div>
<div class='tier'><div class='t' style='background:#14233F'>MIRROR</div><div class='x'><p><b>Reflection and identity.</b> Values, motives, fears, family. Best 1-on-1 or in a trusting small group.</p><p><b>Time:</b> 5–10 min</p></div></div>
<div class='tier'><div class='t' style='background:#1C8A78'>PLAYBOOK</div><div class='x'><p><b>Real scenarios and strategy.</b> Coach emails, offers, visits, social media. Students practice what to say and do.</p><p><b>Time:</b> 8–15 min</p></div></div>
</div>
<h2>Reading a card</h2>
<ul><li><b>Top band:</b> the tier and its color.</li>
<li><b>Level and Step:</b> where the card sits in the framework.</li>
<li><b>Question:</b> read it out exactly as written.</li>
<li><b>Ask next:</b> the follow-up that turns an answer into a next step. Don't skip it; it's where the learning lands.</li>
<li><b>Footer:</b> the settings the card suits (1-on-1, Group, Team) and its ID for your session log.</li></ul>"""))

# 4 Formats
pages.append(page(f"""<p class='ey'>Session formats</p><h1>Three ways to run it</h1>
<div class='box'><h3>1-on-1 check-in · 15–20 minutes · counselors and career advisors</h3>
<ol><li><b>Warm up (2 min):</b> one Spark card, or ask how their season is going.</li>
<li><b>Go deeper (8 min):</b> two Mirror cards from the Step they're on. Listen more than you talk.</li>
<li><b>Practice (5 min):</b> one Playbook card. Have them say or write the answer.</li>
<li><b>Commit (2 min):</b> they name one action and a date. Write it down together.</li>
<li><b>Hand it home:</b> give them the kitchen-table question from the Step plan.</li></ol></div>
<div class='box'><h3>Group or class · 30–45 minutes · advisory, seminar, small groups</h3>
<ol><li><b>Open (5 min):</b> a Spark card for the whole room. Hands up, quick votes, or a 30-second partner turn.</li>
<li><b>Reflect (10 min):</b> one Mirror card. Students write first, then share in pairs. Nobody is required to share with the room.</li>
<li><b>Scenario (15 min):</b> breakout groups of four, one Playbook card each. Each group gives a 90-second plan to the room.</li>
<li><b>Close (5 min):</b> each student writes one action on an exit slip.</li></ol></div>
<div class='box'><h3>Team huddle · 10 minutes · coaches, before or after practice</h3>
<ol><li><b>One card, one question:</b> pick a Spark or a Team-tagged Playbook card.</li>
<li><b>Pairs, then three voices:</b> 2 minutes in pairs, then hear from three players.</li>
<li><b>One sentence to finish:</b> close with the card's Ask next and move on.</li></ol>
<p>Run it weekly and you cover all 13 Steps in a season. Leave Mirror cards about money, family or confidence for 1-on-1 time.</p></div>
<p><b>Quick-pick tip:</b> the web version of the deck filters cards by Step, tier and setting and builds a session list you can print.</p>"""))

# 5 Ground rules + moves + referrals
pages.append(page(f"""<p class='ey'>In the room</p><h1>Ground rules and facilitator moves</h1>
<h2>Read these to the group the first time</h2>
<ol><li><b>Pass is always allowed.</b> Anyone can say \"pass\" or \"come back to me.\"</li>
<li><b>What's said here stays here.</b> Share your own story, not a teammate's.</li>
<li><b>No ranking each other.</b> We talk about the process, not who's better.</li>
<li><b>Every path is respected.</b> Division I, II, III, NAIA, junior college, or not playing in college.</li>
<li><b>Honest beats impressive.</b> \"I don't know yet\" is a good answer.</li></ol>
<h2>Moves that work</h2>
<ul><li><b>Wait seven seconds</b> after asking. Silence is students thinking.</li>
<li><b>Ask \"what else?\"</b> once before moving on.</li>
<li><b>Turn opinions into actions</b> with the Ask next line.</li>
<li><b>Say it out loud.</b> On Playbook cards, have students practice the actual words: the email line, the phone call, the answer to a coach.</li>
<li><b>Hold back your verdict.</b> If a student asks \"am I good enough for D-I?\", turn it into a question: \"Who could give you honest feedback on that, and what would you ask them?\"</li></ul>
<h2>When to pause and refer</h2>
<table><tr><th style='width:42%'>If you hear…</th><th>Do this</th></tr>
<tr><td>Questions about core courses, credits or eligibility</td><td>Connect the student with their school counselor to check courses against NCAA or NAIA eligibility rules.</td></tr>
<tr><td>Money stress or family conflict about cost</td><td>Keep it private. Point the family to the counseling office and to the financial aid offices of the schools on their list.</td></tr>
<tr><td>Signs of real distress, pressure at home, or a safety concern</td><td>Stop the activity for that student and follow your school's student support and reporting policy.</td></tr>
<tr><td>Questions about a specific paid recruiting service</td><td>Stay neutral. Help the student list the questions they'd ask any service, and talk with their family.</td></tr></table>"""))

# Step blueprints: group 2-3 per page
def bp(s):
    f, o, m, p, act, home = BP[s]
    rows = (f"<div class='row'><span class='l'>Open</span><span>{chip(o)}{esc(BYID[o]['q'])}</span></div>"
            f"<div class='row'><span class='l'>Go deeper</span><span>{chip(m)}{esc(BYID[m]['q'])}</span></div>"
            f"<div class='row'><span class='l'>Practice</span><span>{chip(p)}{esc(BYID[p]['q'])}</span></div>"
            f"<div class='row'><span class='l'>Action</span><span>{esc(act)}</span></div>"
            f"<div class='row'><span class='l'>Kitchen table</span><span>{esc(home)}</span></div>")
    others = [c['id'] for c in CARDS if c['step'] == s and c['id'] not in (o, m, p)]
    rows += f"<div class='row'><span class='l'>Also in deck</span><span>{''.join(chip(i) for i in others)}</span></div>"
    return f"<div class='bp'><div class='hd'><b>Step {s} · {esc(STEPS[str(s)])}</b><span>LEVEL {lvl(s)['roman']} · {esc(lvl(s)['name']).upper()}</span></div><p class='fo'>Goal: {esc(f)}</p>{rows}</div>"

groups = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12], [13]]
for gi, g in enumerate(groups):
    head = "<p class='ey'>Session plans</p><h1>A plan for every Step</h1><p>Each plan works as a 1-on-1 or a group session. For a team huddle, use just the Open or Practice card. Swap in any card from \"Also in deck\" to fit your students.</p>" if gi == 0 else "<p class='ey'>Session plans</p>"
    extra = ''
    if g == [13]:
        extra = """<h2>A suggested rhythm</h2>
<p>Every school is different. One rhythm that works: start every new student at Step 1, then aim for about one Step a month.</p>
<table><tr><th>Grade</th><th>Focus</th></tr>
<tr><td>9th</td><td>Levels I–II (Steps 1–4): ownership, the landscape, purpose and habits</td></tr>
<tr><td>10th</td><td>Levels III–IV (Steps 5–8): academics, fit, recruitability and brand</td></tr>
<tr><td>11th</td><td>Level V (Steps 9–11): contact, exposure and visits</td></tr>
<tr><td>12th</td><td>Levels VI–VII (Steps 12–13): decisions and the transition to college</td></tr></table>
<p>Students who start late should still begin at Step 1; most move quickly through the early Steps.</p>"""
    pages.append(page(head + ''.join(bp(s) for s in g) + extra))

# Session log
rows = ''.join("<tr><td></td><td></td><td></td><td></td><td></td></tr>" for _ in range(14))
pages.append(page(f"""<p class='ey'>Tracking</p><h1>Session log</h1>
<p>Keep this on paper or copy it into your school's own system. Write only what you need: no dates of birth, addresses, phone numbers or health details. The counseling office owns school data.</p>
<table class='log'><tr><th style='width:13%'>Date</th><th style='width:22%'>Student or group</th><th style='width:15%'>Format</th><th style='width:18%'>Cards used</th><th>Action they committed to</th></tr>{rows}</table>"""))

# Card index (2 pages)
def idx(cards):
    r = ''.join(f"<tr><td><span class='id' style='background:{TC[c['tier']]}'>{c['id']}</span></td><td>{esc(c['q'])}</td><td style='white-space:nowrap'>{' · '.join(SET[u] for u in c['use'])}</td></tr>" for c in cards)
    return f"<table class='ix'><tr><th style='width:11%'>ID</th><th>Question</th><th style='width:16%'>Settings</th></tr>{r}</table>"
pages.append(page("<p class='ey'>Card index</p><h1 style='font-size:18pt'>All 78 cards · Steps 1–7</h1>" + idx([c for c in CARDS if c['step'] <= 7])))
pages.append(page("<p class='ey'>Card index</p><h1 style='font-size:18pt'>All 78 cards · Steps 8–13</h1>" + idx([c for c in CARDS if c['step'] > 7])))

html = f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(pages)}</body></html>"
open(f'{D}/guide.html', 'w').write(html)
subprocess.run(['/usr/bin/google-chrome', '--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer',
                f'--print-to-pdf={D}/out/CRR_School_Edition_Facilitator_Guide.pdf', f'file://{D}/guide.html'],
               check=True, capture_output=True)
print('pages', pn[0])
