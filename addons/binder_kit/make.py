"""Build the Catoctin O.W.N. Your Next binder pieces as print-ready Letter PDFs."""
import json, os, html, io
import qrcode, qrcode.image.svg as qsvg
from playwright.sync_api import sync_playwright

K = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(K, 'build'); os.makedirs(OUT, exist_ok=True)
F = 'file://' + os.path.join(K, 'fonts')
WM = 'file:///mnt/user-data/outputs/own-your-next/OWN_Your_Next_stacked_white.png'
WMN = 'file:///mnt/user-data/outputs/own-your-next/OWN_Your_Next_oneline_navy.png'

SCHOOL = 'Catoctin High School'
HUB = 'catoctin-crr-hub.collegerecruitingstandard.com'
VER = 'v1 · January 2027'
P, PD, LB, B, PALE, LAV = '#32264C', '#211933', '#8FCDE3', '#2A7896', '#E6F3F8', '#CFC7E6'
INK, MUTE, RULE = '#1B2230', '#4A5366', '#D5DFE8'

def qr(url, px):
    img = qrcode.make(url, image_factory=qsvg.SvgPathImage, border=0,
                      error_correction=qrcode.constants.ERROR_CORRECT_M)
    buf = io.BytesIO(); img.save(buf)
    s = buf.getvalue().decode().split('?>', 1)[-1]
    s = s.replace('width="', 'data-w="', 1).replace('height="', 'data-h="', 1)
    return s.replace('<svg ', f'<svg style="width:{px}px;height:{px}px;display:block" role="img" aria-label="QR code" ', 1)

URLS = {
    'hub': 'https://' + HUB + '/',
    'toolkit': 'https://' + HUB + '/tools/counselors/',
    'deck': 'https://' + HUB + '/tools/schooldeck/',
}

TABS = [
    ('Welcome & Quick Start', 'Start here. What this binder is and how to open the toolkit.',
     ['Welcome letter', "Counselor's Toolkit quick start (with QR code)", 'Contents']),
    ('The Program', 'Why College Recruiting Readiness, and how Impact Day is delivered.',
     ['Why CRR: the framework in brief', 'O.W.N. Your Next Impact Day one-pager', 'Full White Paper (on the flash drive, for school leaders)']),
    ('Staff Roles', 'How each adult supports the student\'s work in the hub.',
     ['Counselor one-pager', 'High school coach one-pager', 'Athletic director one-pager']),
    ("Counselor's Toolkit", 'The full toolkit, printed. The live version is always current.',
     ['Start here', 'Athletics 101', 'Eligibility', 'Grade by grade', 'Conversations', 'Families', 'Quick reference']),
    ('Conversation Cards', 'The School Edition deck: 78 cards to cut out or use on screen.',
     ['How to use the cards', '78 cards: Spark, Mirror and Playbook, Steps 1–13']),
    ('Student Materials', 'Hand these to student-athletes.',
     ['Getting started with your hub', 'Student-athlete one-pager']),
    ('Family Materials', 'Send these home or use them at family nights.',
     ['Family one-pager', 'Parent letter']),
    ('Reference', 'Links, QR codes and feedback.',
     ['Links & QR codes', 'Pilot feedback form', 'Notes']),
]

HEAD = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face{{font-family:Sans;src:url({F}/SansRegular.ttf);font-weight:400}}
@font-face{{font-family:Sans;src:url({F}/SansMedium.ttf);font-weight:500}}
@font-face{{font-family:Sans;src:url({F}/SansSemiBold.ttf);font-weight:600}}
@font-face{{font-family:Sans;src:url({F}/SansBold.ttf);font-weight:700}}
@font-face{{font-family:Serif;src:url({F}/SerifBold.ttf);font-weight:700}}
@page{{size:8.5in 11in;margin:0}}
*{{box-sizing:border-box}}
html,body{{margin:0;padding:0}}
body{{font-family:Sans,sans-serif;color:{INK};-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pg{{width:8.5in;height:11in;position:relative;overflow:hidden;page-break-after:always;break-after:page}}
.pg:last-child{{page-break-after:auto;break-after:auto}}
h1,h2,h3,.serif{{font-family:Serif,serif;font-weight:700;margin:0}}
p{{margin:0}}
.kick{{font-size:11px;letter-spacing:2.2px;font-weight:700}}
.foot{{position:absolute;left:.75in;right:.75in;bottom:.45in;display:flex;justify-content:space-between;font-size:9.5pt;color:{MUTE};border-top:1px solid {RULE};padding-top:8px}}
.foot b{{color:{P}}}
</style></head><body>"""
END = '</body></html>'

def foot(left=f'{SCHOOL} · O.W.N. Your Next', right=VER):
    return f'<div class="foot"><span><b>{left}</b></span><span>{right} · Powered by College Recruiting Standard</span></div>'

def topbar(label):
    return (f'<div style="background:{P};color:#fff;padding:.42in .75in .3in;border-bottom:6px solid {LB}">'
            f'<p class="kick" style="color:{LB}">{SCHOOL.upper()} · COLLEGE RECRUITING READINESS</p>'
            f'<h1 style="font-size:30px;margin-top:8px">{label}</h1></div>')

# ---------------- pieces ----------------
def cover():
    return f"""<div class="pg" style="background:{P};color:#fff">
<div style="position:absolute;inset:0 0 auto 0;height:.35in;background:{LB}"></div>
<div style="position:absolute;top:1.25in;left:.9in;right:.9in;display:flex;flex-direction:column;gap:22px">
<p class="kick" style="color:{LB};font-size:13px;letter-spacing:3px">{SCHOOL.upper()}</p>
<h1 style="font-size:76px;line-height:1.02">O.W.N.<br>Your Next</h1>
<div style="width:120px;height:5px;background:{LB}"></div>
<p style="font-size:17px;letter-spacing:4px;font-weight:600;color:#E9E4F4">COLLEGE RECRUITING READINESS</p>
<p class="serif" style="font-size:30px;margin-top:26px">Counseling &amp; Athletics<br>Program Binder</p>
<p style="font-size:15px;line-height:1.55;color:#DCD6EA;max-width:5.2in;margin-top:4px">Everything your team needs to support student-athletes as they own their college recruiting journey.</p>
</div>
<div style="position:absolute;left:.9in;right:.9in;bottom:.85in;display:flex;justify-content:space-between;align-items:flex-end">
<div style="display:flex;gap:16px;align-items:center">
<div style="background:#fff;padding:8px;border-radius:6px">{qr(URLS['hub'],86)}</div>
<div><p style="font-size:12px;font-weight:700;color:{LB};letter-spacing:1.5px">THE CATOCTIN HUB</p><p style="font-size:12.5px;margin-top:4px;color:#fff">{HUB}</p></div>
</div>
<div style="text-align:right"><p style="font-size:12px;color:#DCD6EA">{VER}</p><p style="font-size:13px;font-weight:600;margin-top:4px">Powered by College Recruiting Standard</p></div>
</div></div>"""

def spines():
    strips = ''
    for w, lab in [(1, '1-inch binder'), (1.5, '1½-inch binder'), (2, '2-inch binder')]:
        strips += f"""<div style="display:flex;flex-direction:column;align-items:center;gap:8px">
<div style="width:{w}in;height:10in;border:1.5px dashed #8A93A6;background:{P};color:#fff;position:relative;overflow:hidden">
<div style="position:absolute;top:0;left:0;right:0;height:.5in;background:{LB}"></div>
<div style="position:absolute;left:50%;top:50%;width:9in;transform:translate(-50%,-50%) rotate(90deg);text-align:center;white-space:nowrap">
<span class="serif" style="font-size:{18 + 8*w}px">O.W.N. Your Next</span>
<span style="font-size:{8 + 3*w}px;letter-spacing:2px;font-weight:600;color:{LB};margin-left:14px">COUNSELING &amp; ATHLETICS · {SCHOOL.upper()}</span></div>
<p style="position:absolute;bottom:.25in;left:0;right:0;text-align:center;font-size:8px;color:#DCD6EA">{VER.split(' · ')[0]}</p>
</div><p style="font-size:9pt;color:{MUTE}">{lab}</p></div>"""
    return f"""<div class="pg"><div style="padding:.3in .5in 0;display:flex;justify-content:center;gap:.55in">{strips}</div>
<p style="position:absolute;bottom:.25in;left:0;right:0;text-align:center;font-size:9pt;color:{MUTE}">Spine inserts · cut along the dashed line for your binder size</p></div>"""

def contents():
    rows = ''
    for i, (t, d, items) in enumerate(TABS, 1):
        rows += f"""<div style="display:flex;gap:18px;padding:11px 0;border-bottom:1px solid {RULE}">
<p style="flex:0 0 38px;height:38px;border-radius:19px;background:{P};color:#fff;font-weight:700;font-size:16px;text-align:center;line-height:38px">{i}</p>
<div style="flex:1"><p style="font-size:15px;font-weight:700;color:{P}">{t}</p>
<p style="font-size:11pt;color:{MUTE};margin-top:2px;line-height:1.4">{' · '.join(items)}</p></div></div>"""
    return f"""<div class="pg">{topbar('What\'s in this binder')}
<div style="padding:.3in .75in 0">
<p style="font-size:12pt;line-height:1.5;color:{MUTE};margin-bottom:8px">Eight tabs. The flash drive and the shared folder hold the same files in folders with the same names. The live hub and toolkit are always the most current version.</p>
{rows}</div>{foot()}</div>"""

def divider(i, t, d, items):
    lis = ''.join(f'<li style="margin:7px 0">{html.escape(x)}</li>' for x in items)
    top = 1.0 + (i - 1) * 1.15
    return f"""<div class="pg">
<div style="position:absolute;right:0;top:{top}in;width:.55in;height:1.05in;background:{P};color:#fff;display:flex;align-items:center;justify-content:center"><span class="serif" style="font-size:28px">{i}</span></div>
<div style="position:absolute;left:0;top:0;bottom:0;width:.35in;background:{P}"></div>
<div style="position:absolute;left:1.1in;right:1.2in;top:3in">
<p class="kick" style="color:{B};font-size:13px;letter-spacing:3px">TAB {i}</p>
<h1 style="font-size:52px;color:{P};margin-top:10px;line-height:1.05">{html.escape(t)}</h1>
<div style="width:90px;height:5px;background:{LB};margin:22px 0"></div>
<p style="font-size:15pt;line-height:1.5;color:{MUTE}">{html.escape(d)}</p>
<p style="font-size:11pt;font-weight:700;color:{P};margin-top:30px;letter-spacing:1.2px">IN THIS TAB</p>
<ul style="font-size:13pt;line-height:1.4;padding-left:20px;margin:8px 0 0;color:{INK}">{lis}</ul>
</div>{foot()}</div>"""

def letter():
    return f"""<div class="pg">{topbar('Welcome to O.W.N. Your Next')}
<div style="padding:.35in .85in 0;font-size:11.5pt;line-height:1.58;display:flex;flex-direction:column;gap:12px">
<p>To the {SCHOOL} counseling and athletics team,</p>
<p>Thank you for bringing <b>O.W.N. Your Next</b> to Catoctin. This binder is your guide to supporting student-athletes as they work through College Recruiting Readiness.</p>
<p>The idea at the center of the program is simple: <b>the student owns the journey.</b> Students and families do the work in the Catoctin hub: learning the landscape, building a college list that fits, tracking schools and planning the next step. Counselors, coaches and athletic directors don't need to be recruiting experts. Your role is to support that work, keep the academic side on track and ask the questions that keep students moving.</p>
<p style="font-weight:700;color:{P};margin-top:4px">Where to start</p>
<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px">
<li><b>Read the quick start</b> behind this letter, then open the Counselor's Toolkit with its QR code.</li>
<li><b>Read your role one-pager</b> in Tab 3. Each takes two minutes.</li>
<li><b>Use the grade-by-grade plan</b> in the toolkit at each conference, and the conversation cards in Tab 5 for one-on-ones and groups.</li>
<li><b>Share Tabs 6 and 7</b> with students and families.</li>
</ol>
<p>Everything in the binder is also on the flash drive, in folders with the same names. The hub and the toolkit online are always the most current version, and they work on school computers at <b>{HUB}</b>.</p>
<p>The guardrails we hold to: education before promotion, no judging talent, no promises about outcomes, and neutrality on paid recruiting services. Student information stays on the student's own device, and the counseling office owns any school records.</p>
<p>Your feedback shapes what comes next. Please use the feedback form in Tab 8 or reach out anytime.</p>
<div style="margin-top:6px"><p>With gratitude,</p>
<p class="serif" style="font-size:22px;color:{P};margin-top:8px">Stack</p>
<p style="color:{MUTE}">Founder, College Recruiting Standard · collegerecruitingstandard.com</p></div>
</div>{foot()}</div>"""

def quickstart():
    steps = [
        ('Read Start here first.', 'Ten minutes covers your role and the ten things to know about college athletics.'),
        ('Before each conference,', 'open Grade by grade. Each grade has a goal, an opening card, what to check and one question to ask.'),
        ('At course selection,', 'run the Eligibility checklist. Graduating and being eligible to compete are two different tests.'),
        ('In a one-on-one,', 'use Conversations and the School Edition card deck, linked from the toolkit, for a 20-minute talk.'),
        ('When a family has questions,', 'share the Families section: real cost, common misconceptions, and what to ask any paid service.'),
        ('Need a date or a referral?', 'Quick reference has key moments, who to send questions to and official links.'),
    ]
    st = ''.join(f"""<div style="display:flex;gap:12px"><p style="flex:0 0 26px;height:26px;border-radius:13px;background:{P};color:#fff;font-size:13px;font-weight:700;text-align:center;line-height:26px">{i}</p><p style="font-size:13.5px;line-height:1.45"><b>{a}</b> {b}</p></div>""" for i, (a, b) in enumerate(steps, 1))
    secs = [('Start here', "Your role, what you own and don't do, and what students do in the hub"),
            ('Athletics 101', 'Levels of college sports, the real odds, what coaches evaluate, key terms'),
            ('Eligibility', 'Standards by level, NCAA core courses, accounts, transcripts, your checklist'),
            ('Grade by grade', 'One conference a year, Grades 9 to 12, tied to moments you already own'),
            ('Conversations', 'The card deck, a 20-minute one-on-one, and which cards to use when'),
            ('Families', 'Support vs. taking over, comparing real cost, questions for paid services'),
            ('Quick reference', 'Key moments, who to refer to, official resources')]
    rows = ''.join(f"""<div style="display:flex;{'' if i == len(secs)-1 else f'border-bottom:1px solid {RULE};'}"><p style="flex:0 0 150px;padding:5px 14px;font-size:13px;font-weight:700;color:{P};background:#F2F8FB">{a}</p><p style="padding:5px 14px;font-size:13px;line-height:1.4">{b}</p></div>""" for i, (a, b) in enumerate(secs))
    return f"""<div class="pg" style="display:flex;flex-direction:column">
<div style="background:{P};color:#fff;padding:30px 56px 24px;border-bottom:6px solid {LB};display:flex;gap:32px;align-items:center">
<div style="flex:1;display:flex;flex-direction:column;gap:10px">
<p class="kick" style="color:{LB}">{SCHOOL.upper()} · COLLEGE RECRUITING READINESS</p>
<h1 style="font-size:38px;line-height:1.1">O.W.N. Your Next<br>Counselor's Toolkit</h1>
<p style="font-size:15px;line-height:1.45;color:#E4E0EE">How to support student-athletes, even if you're new to college athletics. Plain-language guidance for every grade, ready on your phone or laptop.</p></div>
<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="background:#fff;padding:10px;border-radius:8px">{qr(URLS['toolkit'],128)}</div>
<p style="font-size:12px;font-weight:700;color:{LB};letter-spacing:1px">SCAN TO OPEN</p></div></div>
<div style="padding:20px 56px 0;display:flex;flex-direction:column;gap:16px">
<div style="background:{PALE};border-radius:8px;padding:14px 18px;display:flex;flex-direction:column;gap:4px">
<p style="font-size:13px;font-weight:700;color:{P}">Open it on a school computer</p>
<p style="font-size:14px">{HUB}/tools/counselors</p>
<p style="font-size:13px;line-height:1.45;color:{MUTE}">Bookmark it, or add it to your phone's home screen. Nothing to sign in to, and it keeps no student data. Need paper? Tab 4 is the full toolkit, printed.</p></div>
<div style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:22px;color:{P}">How to use the toolkit</h2>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 22px">{st}</div></div>
<div style="display:flex;flex-direction:column;gap:8px"><h2 style="font-size:22px;color:{P}">What's inside</h2>
<div style="border:1px solid {RULE};border-radius:8px;overflow:hidden">{rows}</div></div>
<div style="display:flex;gap:14px">
<div style="flex:1;border-top:4px solid #2E7D4F;background:#F5F8F5;border-radius:6px;padding:10px 14px"><p style="font-size:13px;font-weight:700;color:#1F5A38">Your role</p><p style="font-size:12.5px;line-height:1.45;margin-top:4px">Students own the work in the hub. You keep academics and eligibility on track, ask good questions and know when to refer.</p></div>
<div style="flex:1;border-top:4px solid #A33B32;background:#FBF4F3;border-radius:6px;padding:10px 14px"><p style="font-size:13px;font-weight:700;color:#8A2E26">Not your role</p><p style="font-size:12.5px;line-height:1.45;margin-top:4px">Judging talent, marketing athletes, endorsing paid services or predicting offers. Point students to coaches for honest feedback.</p></div>
</div></div>{foot()}</div>"""

STEPS = {1: 'Own the Process', 2: 'Know the Landscape', 3: 'Define Your Purpose', 4: 'Commit to the Process',
         5: 'Understand the Power of Academics', 6: 'Find Your Best Fit', 7: 'Be Recruitable', 8: 'Build Your Brand',
         9: 'Share Your Story', 10: 'Be Seen', 11: 'Visit Campus', 12: 'Weigh Your Options & Select Best Fit',
         13: 'Prepare for the Transition'}
TIER = {'spark': ('SPARK', '#B8902F', 'Icebreaker'), 'mirror': ('MIRROR', '#10243E', 'Reflection'),
        'playbook': ('PLAYBOOK', '#1F7A6D', 'Scenario')}
USE = {'one': '1-on-1', 'group': 'Group', 'team': 'Team'}

def deck_pages():
    cards = json.load(open(os.path.join(K, 'cards.json')))
    intro = f"""<div class="pg">{topbar('Conversation cards · School Edition')}
<div style="padding:.35in .85in 0;font-size:11.5pt;line-height:1.55;display:flex;flex-direction:column;gap:14px">
<p>78 cards, six for each of the 13 Steps. Print on cardstock, cut along the dashed lines, and keep them in a box by Step. They're also on screen at <b>{HUB}/tools/schooldeck</b>.</p>
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">
{''.join(f'<div style="border:1px solid {RULE};border-top:5px solid {c};border-radius:6px;padding:12px"><p style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:{c}">{n}</p><p style="font-weight:700;margin-top:4px">{d}</p></div>' for n, c, d in [('SPARK', TIER['spark'][1], 'Icebreakers and quick energy'), ('MIRROR', TIER['mirror'][1], 'Reflection and identity'), ('PLAYBOOK', TIER['playbook'][1], 'Real scenarios and strategy')])}
</div>
<p style="font-weight:700;color:{P}">Three settings</p>
<p><b>1-on-1:</b> pick one Mirror card and one Playbook card from the student's current Step. <b>Group:</b> open with a Spark, then give groups of four a Playbook scenario and two minutes to plan. <b>Team:</b> a coach uses one Spark or Playbook card before practice, five minutes, once a week.</p>
<p>Each card has an <b>Ask next</b> follow-up question and shows the settings it works best in.</p>
<p style="font-weight:700;color:{P}">Ground rules</p>
<p>No wrong answers. Students speak for themselves. What's shared in a 1-on-1 stays there. Hold back your verdict on talent; help the student find honest feedback from coaches.</p>
</div>{foot()}</div>"""
    out = [intro]
    for pgi in range(0, len(cards), 8):
        cells = ''
        for c in cards[pgi:pgi + 8]:
            nm, col, _ = TIER[c['tier']]
            uses = ' · '.join(USE.get(u, u) for u in c['use'])
            cells += f"""<div style="width:3.75in;height:2.5in;border:1px dashed #9AA3B5;padding:.16in .2in;display:flex;flex-direction:column;gap:6px;position:relative">
<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:9px;font-weight:700;letter-spacing:1.4px;color:#fff;background:{col};padding:3px 7px;border-radius:3px">{nm}</span>
<span style="font-size:8.5px;color:{MUTE};font-weight:600">STEP {c['step']} · {html.escape(STEPS[c['step']]).upper()}</span></div>
<p style="font-size:14.5px;line-height:1.38;font-weight:600;color:{INK};margin-top:4px">{html.escape(c['q'])}</p>
<div style="margin-top:auto;border-top:1px solid {RULE};padding-top:5px"><p style="font-size:11.5px;line-height:1.38;color:{INK}"><b style="color:{col}">Ask next:</b> {html.escape(c['ask'])}</p></div>
<div style="display:flex;justify-content:space-between;font-size:8px;color:{MUTE}"><span>{uses}</span><span>{c['id']} · O.W.N. Your Next</span></div>
</div>"""
        out.append(f'<div class="pg" style="padding:.5in"><div style="display:grid;grid-template-columns:repeat(2,3.75in)">{cells}</div></div>')
    return ''.join(out)

def reference():
    items = [('The Catoctin hub', 'Students and families do the work here.', URLS['hub']),
             ("Counselor's Toolkit", 'How to support student-athletes.', URLS['toolkit']),
             ('Conversation cards', 'The School Edition deck on screen.', URLS['deck'])]
    blocks = ''.join(f"""<div style="flex:1;border:1px solid {RULE};border-radius:8px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">
{qr(u,130)}<p style="font-weight:700;color:{P};font-size:14px">{t}</p><p style="font-size:10.5pt;color:{MUTE};line-height:1.35">{d}</p>
<p style="font-size:9pt;word-break:break-all;color:{INK}">{u.replace('https://','')}</p></div>""" for t, d, u in items)
    notes = ''.join(f'<div style="border-bottom:1px solid {RULE};height:30px"></div>' for _ in range(9))
    return f"""<div class="pg">{topbar('Links & QR codes')}
<div style="padding:.35in .75in 0;display:flex;flex-direction:column;gap:18px">
<div style="display:flex;gap:16px">{blocks}</div>
<div style="background:{PALE};border-radius:8px;padding:14px 18px;font-size:11pt;line-height:1.5">
<p><b style="color:{P}">Works on school computers.</b> These addresses use collegerecruitingstandard.com. If a page won't load on the school network, ask IT to allow <b>{HUB}</b>.</p>
<p style="margin-top:6px"><b style="color:{P}">Student data stays on the student's device.</b> Nothing a student types in the hub is sent anywhere. The counseling office owns school records, including Intent to Play responses.</p>
<p style="margin-top:6px"><b style="color:{P}">Questions or feedback:</b> collegerecruitingstandard.com</p></div>
<div><p style="font-weight:700;color:{P};font-size:15px;margin-bottom:4px">Notes</p>{notes}</div>
</div>{foot()}</div>"""

def start_here(files):
    rows = ''
    for folder, lst in files:
        rows += f'<p style="font-weight:700;color:{P};font-size:12.5px;margin-top:10px">{html.escape(folder)}</p>'
        rows += ''.join(f'<p style="font-size:10.5pt;line-height:1.4;padding-left:14px"><span style="color:{INK}">{html.escape(f)}</span> <span style="color:{MUTE}">· {html.escape(d)}</span></p>' for f, d in lst)
    return f"""<div class="pg">{topbar('Start here: what\'s on this drive')}
<div style="padding:.25in .75in 0">
<p style="font-size:11pt;line-height:1.5;color:{MUTE}">The folders match the binder's eight tabs. Print from here any time. For the newest version, use the live hub: <b style="color:{P}">{HUB}</b></p>
{rows}</div>{foot()}</div>"""


def why_crr():
    stats = [('8,266,244', 'high school sports participants, 2024–25'),
             ('554,298', 'NCAA student-athletes, about 7% of high school athletes'),
             ('About 2%', 'of high school athletes receive athletics scholarships'),
             ('400+', 'Division III schools, which offer no athletics scholarships')]
    tiles = ''.join(f'<div style="flex:1;background:{PALE};border-radius:8px;padding:12px 14px"><p class="serif" style="font-size:22px;color:{P}">{a}</p><p style="font-size:10pt;line-height:1.35;color:{MUTE};margin-top:4px">{b}</p></div>' for a, b in stats)
    principles = [('Education Before Promotion', 'We teach students to navigate recruiting. We never market athletes or promise outcomes.'),
                  ('Every Athlete, Every Level', 'The future Division III athlete gets the same seriousness as the scholarship prospect.'),
                  ('Academics Anchor Athletics', 'Eligibility, coursework and academic fit come first.'),
                  ('Families as Partners', 'Families are built up deliberately, not treated as an audience.'),
                  ('Integration, Not Addition', 'CRR rides structures the school already runs: advisory, counseling, team meetings, family nights.')]
    pr = ''.join(f'<li style="margin:2px 0"><b>{a}.</b> {b}</li>' for a, b in principles)
    p1 = f"""<div class="pg">{topbar('Why College Recruiting Readiness')}
<div style="padding:.22in .75in 0;display:flex;flex-direction:column;gap:10px;font-size:10.5pt;line-height:1.45">
<p>Schools already prepare students for admissions, financial aid, careers and the military. One pathway is still left to chance: the student-athlete's road to college runs through recruiting, with its own eligibility rules, timelines and money decisions. Families who know the system early benefit. Families who learn it late pay for it.</p>
<div style="display:flex;gap:10px">{tiles}</div>
<div style="border-top:4px solid {LB};background:#F7F5FB;padding:10px 16px;border-radius:6px"><p class="serif" style="font-size:14pt;line-height:1.35;color:{P}">College Recruiting Readiness is not another athletic initiative. It is an extension of College &amp; Career Readiness.</p></div>
<div><p style="font-weight:700;color:{P};font-size:13pt">What CRR means</p>
<p style="margin-top:4px">A student-athlete is College Recruiting Ready when they can navigate recruiting with clarity, confidence and integrity: they understand opportunity at every level, stay academically eligible, assess fit honestly, communicate professionally with college programs, compare offers and real cost, and make a values-based decision, with an informed family and a prepared school behind them.</p></div>
<div style="display:flex;gap:12px">
<div style="flex:1;border:1px solid {RULE};border-radius:8px;padding:12px 14px"><p style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:{B}">BENCHMARK 1 · START OF GRADE 11</p><p style="font-weight:700;color:{P};font-size:13pt;margin-top:2px">Recruit Ready</p><p style="font-size:10.5pt;margin-top:2px">Levels I–IV complete: eligible, self-aware, recruitable and presentable before the junior-year window opens.</p></div>
<div style="flex:1;border:1px solid {RULE};border-radius:8px;padding:12px 14px"><p style="font-size:10px;font-weight:700;letter-spacing:1.5px;color:{B}">BENCHMARK 2 · GRADUATION</p><p style="font-weight:700;color:{P};font-size:13pt;margin-top:2px">College Bound Ready</p><p style="font-size:10.5pt;margin-top:2px">An informed decision made and the transition prepared, whether to a college roster or another pathway.</p></div></div>
<div><p style="font-weight:700;color:{P};font-size:13pt">The Five Guiding Principles</p><ul style="margin:4px 0 0;padding-left:18px;font-size:10pt;line-height:1.4">{pr}</ul></div>
</div>{foot(right=VER + ' · Page 1 of 2')}</div>"""
    lv = [('I', 'Launch', '1 Own the Process · 2 Know the Landscape', '9'),
          ('II', 'Discover', '3 Define Your Purpose · 4 Commit to the Process', '9–10'),
          ('III', 'Pathways', '5 Understand the Power of Academics · 6 Find Your Best Fit', '10'),
          ('IV', 'Identity & Presence', '7 Be Recruitable · 8 Build Your Brand', '10–11'),
          ('V', 'Exposure & Engagement', '9 Share Your Story · 10 Be Seen · 11 Visit Campus', '11'),
          ('VI', 'Align & Commit', '12 Weigh Your Options & Select Best Fit', '11–12'),
          ('VII', 'Transition', '13 Prepare for the Transition', '12')]
    rows = ''.join(f'<tr><td style="padding:4px 10px;border-bottom:1px solid {RULE};font-weight:700;color:{P};white-space:nowrap">{a} · {html.escape(b)}</td><td style="padding:4px 10px;border-bottom:1px solid {RULE}">{html.escape(c)}</td><td style="padding:4px 10px;border-bottom:1px solid {RULE};text-align:center">{d}</td></tr>' for a, b, c, d in lv)
    rows += f'<tr><td style="padding:6px 10px;font-weight:700;color:#fff;background:{P}">The Three Habits</td><td style="padding:6px 10px;background:{PALE}">Be Informed &amp; Organized · Be Realistic &amp; Resilient · Prioritize Health &amp; Wellness</td><td style="padding:6px 10px;text-align:center;background:{PALE}">Every grade</td></tr>'
    roles = [('Students', 'own the work in the hub, Step by Step.'), ('Families', 'support the process without becoming it.'),
             ('Coaches', 'give honest evaluation and sport-specific guidance.'), ('Counselors', 'keep academics and eligibility on track and ask the questions that keep students moving.'),
             ('Athletic directors and leaders', 'protect the time, name the owners and celebrate every level of commitment.')]
    rl = ''.join(f'<li style="margin:3px 0"><b>{a}</b> {b}</li>' for a, b in roles)
    now = ['The Catoctin hub: 13 lessons, Intent to Play, college list and school research', "Counselor's Toolkit and the School Edition conversation cards", 'Role one-pagers for counselors, coaches, ADs, students and families', 'Getting-started guide for students, a parent letter and a feedback form']
    later = ['Scorecards and a school dashboard', 'The annual Recruit Ready Audit', 'Coach Academy and Parent Academy sessions', 'Recruiting Night and Recruiting Week', 'Recruit Ready School recognition (Bronze to Platinum)']
    li = lambda xs: ''.join(f'<li style="margin:3px 0">{html.escape(x)}</li>' for x in xs)
    p2 = f"""<div class="pg">{topbar('The framework in brief')}
<div style="padding:.22in .75in 0;display:flex;flex-direction:column;gap:10px;font-size:10.5pt;line-height:1.45">
<div><p style="font-weight:700;color:{P};font-size:13pt">Seven Levels, Thirteen Steps and Three Habits</p>
<p style="font-size:10.5pt;color:{MUTE};margin-top:2px">The student's journey from Grade 9 to graduation. Grades are typical, not rigid; late starters move through the early Steps faster.</p>
<table style="width:100%;border-collapse:collapse;font-size:10pt;line-height:1.35;margin-top:6px"><tr><th style="text-align:left;padding:5px 10px;background:{P};color:#fff">Level</th><th style="text-align:left;padding:5px 10px;background:{P};color:#fff">Steps</th><th style="padding:5px 10px;background:{P};color:#fff">Grade</th></tr>{rows}</table></div>
<div><p style="font-weight:700;color:{P};font-size:13pt">Everyone has a role</p><ul style="margin:4px 0 0;padding-left:18px;font-size:10pt;line-height:1.4">{rl}</ul></div>
<div style="display:flex;gap:12px">
<div style="flex:1;border-top:4px solid #2E7D4F;background:#F5F8F5;border-radius:6px;padding:12px 14px"><p style="font-weight:700;color:#1F5A38">In the Catoctin pilot now</p><ul style="margin:6px 0 0;padding-left:16px;font-size:10.5pt;line-height:1.4">{li(now)}</ul></div>
<div style="flex:1;border-top:4px solid {B};background:#F2F8FB;border-radius:6px;padding:12px 14px"><p style="font-weight:700;color:{B}">The full framework, phased in over time</p><ul style="margin:6px 0 0;padding-left:16px;font-size:10.5pt;line-height:1.4">{li(later)}</ul></div></div>
<p style="font-size:10.5pt;color:{MUTE}">The full White Paper, <i>College Recruiting Readiness: A Framework for Integrating College Recruiting Readiness into College &amp; Career Readiness</i>, is on the flash drive in folder 02 The Program. It is written for principals, athletic directors and district leaders.</p>
</div>{foot(right=VER + ' · Page 2 of 2')}</div>"""
    return p1 + p2


def hub_start():
    def step(n, title, body):
        return f'<div style="display:flex;gap:12px"><p style="flex:0 0 30px;height:30px;border-radius:15px;background:{P};color:#fff;font-weight:700;font-size:14px;text-align:center;line-height:30px">{n}</p><div style="flex:1"><p style="font-weight:700;color:{P};font-size:12pt">{title}</p><div style="font-size:10.3pt;line-height:1.42;margin-top:2px">{body}</div></div></div>'
    tabs = [('Home', 'Where you are, your current Step, this week\'s Weekly Reps and the year at a glance. Tap the big card to open your lesson.'),
            ('Roadmap', 'All 7 Levels and 13 Steps. Tick milestones as you finish them, one Step at a time.'),
            ('Recruiting', 'Your College List, Checklist, Communication Log, Visits and Calendar. Tap a school to research it.'),
            ('Habits', 'The Three Habits and a two-minute weekly check-in to do with a parent.'),
            ('My setup', 'Your name, sport and graduation year, your welcome letter, backups and help.')]
    tr = ''.join(f'<tr><td style="padding:4px 10px;border-bottom:1px solid {RULE};font-weight:700;color:{P};white-space:nowrap;vertical-align:top">{a}</td><td style="padding:4px 10px;border-bottom:1px solid {RULE}">{html.escape(b)}</td></tr>' for a, b in tabs)
    ios = '<b>iPhone or iPad:</b> open the link in <b>Safari</b>, tap <b>Share</b> (the square with an arrow), then <b>Add to Home Screen</b>, then <b>Add</b>.'
    andr = '<b>Android:</b> open the link in <b>Chrome</b>, tap the <b>three-dot menu</b>, then <b>Add to Home screen</b> (or <b>Install app</b>).'
    why = f'<span style="color:{MUTE}">Why it matters: your work saves on your device. On an iPhone, Safari can clear a site&#39;s saved work after 7 days without a visit. Opening the hub from your home screen icon keeps it safe.</span>'
    s1 = step(1, 'Save it to your home screen', ios + '<br>' + andr + '<br>' + why)
    return f"""<div class="pg">{topbar('Getting started with your hub')}
<div style="padding:.2in .75in 0;display:flex;flex-direction:column;gap:9px">
<div style="display:flex;gap:16px;align-items:center;background:{PALE};border-radius:8px;padding:12px 16px">
<div style="background:#fff;padding:6px;border-radius:6px">{qr(URLS['hub'],96)}</div>
<div><p style="font-weight:700;color:{P};font-size:12.5pt">Your hub is yours. You lead; your family, counselor and coach support you.</p>
<p style="font-size:10.3pt;margin-top:4px">Scan the code, or type <b>{HUB}</b>. It opens at home and is set up to open on school computers too. No account, no password.</p></div></div>
{s1}
{step(2, 'Set it up in My setup', 'Read your welcome letter, then add your first name, sport, position and graduation year. Your tools fill these in for you, so you only type them once.')}
{step(3, 'Start Step 1', 'On <b>Home</b>, tap the big card to open Lesson 1: Own the Process. Read it, or watch or listen if there is a video or podcast. Your checklist for the Step is at the top of every lesson.')}
<div><p style="font-weight:700;color:{P};font-size:12pt;margin-bottom:4px">How the hub works</p>
<table style="width:100%;border-collapse:collapse;font-size:10pt;line-height:1.35">{tr}</table>
<p style="font-size:10pt;margin-top:6px">Each lesson has the article, a <b>Workbook</b> and <b>Digital tools</b>. Do one Step at a time. Aim for about 30 minutes a week in Grade 9, 45–60 in Grade 10 and 60–90 in Grades 11–12.</p></div>
<div style="display:flex;gap:12px">
<div style="flex:1;border:1px solid {RULE};border-top:4px solid {P};border-radius:6px;padding:10px 12px"><p style="font-weight:700;color:{P};font-size:10.5pt">Keep your work safe</p>
<p style="font-size:9.8pt;margin-top:3px;line-height:1.4">Use the same phone and browser each time. Every few weeks, make a backup in My setup; you can restore it on a new device.</p></div>
<div style="flex:1;border:1px solid {RULE};border-top:4px solid {B};border-radius:6px;padding:10px 12px"><p style="font-weight:700;color:{P};font-size:10.5pt">Tapped a link out?</p>
<p style="font-size:9.8pt;margin-top:3px;line-height:1.4">Come back to the hub from your home screen icon. It reopens where you left off, for about 30 minutes.</p></div>
<div style="flex:1;border:1px solid {RULE};border-top:4px solid #2E7D4F;border-radius:6px;padding:10px 12px"><p style="font-weight:700;color:{P};font-size:10.5pt">Your privacy</p>
<p style="font-size:9.8pt;margin-top:3px;line-height:1.4">Nothing you type is sent to the school or anyone else. You choose what to share, and when.</p></div>
</div>
</div>{foot()}</div>"""

def render(name, body):
    path = os.path.join(OUT, name + '.html')
    open(path, 'w').write(HEAD + body + END)
    return path

def to_pdf(pairs):
    with sync_playwright() as p:
        b = p.chromium.launch()
        for html_path, pdf_path in pairs:
            pg = b.new_page()
            pg.goto('file://' + html_path); pg.wait_for_timeout(300)
            pg.pdf(path=pdf_path, width='8.5in', height='11in', print_background=True,
                   margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
            pg.close()
        b.close()

if __name__ == '__main__':
    import sys
    pieces = {
        'binder_cover': cover(), 'binder_spines': spines(), 'contents': contents(),
        'welcome_letter': letter(), 'toolkit_quickstart': quickstart(),
        'conversation_cards': deck_pages(), 'links_qr': reference(), 'why_crr': why_crr(), 'hub_start': hub_start(),
    }
    for i, t in enumerate(TABS, 1):
        pieces[f'tab{i}'] = divider(i, *t)
    if os.path.exists(os.path.join(K, 'drive_index.json')):
        pieces['start_here'] = start_here(json.load(open(os.path.join(K, 'drive_index.json'))))
    only = sys.argv[1:]
    pairs = [(render(k, v), os.path.join(OUT, k + '.pdf')) for k, v in pieces.items() if not only or k in only]
    to_pdf(pairs)
    for _, pdf in pairs: print('built', os.path.basename(pdf))
    for i, t in enumerate(TABS, 1):
        pass
    json.dump({'urls': URLS}, open(os.path.join(OUT, 'urls.json'), 'w'))
    # PNG QR codes for the drive
    for k, u in URLS.items():
        qrcode.make(u, border=2, box_size=20).save(os.path.join(OUT, f'QR_{k}.png'))
