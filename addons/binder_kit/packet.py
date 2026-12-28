"""O.W.N. Your Next school sales packet: CRS-branded Letter PDFs (mailed folder + email packet)."""
import os, io, html
import qrcode, qrcode.image.svg as qsvg
import pymupdf as fz
from playwright.sync_api import sync_playwright

K = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(K, 'packet'); os.makedirs(OUT, exist_ok=True)
F = 'file://' + os.path.join(K, 'fonts')
WM = 'file:///mnt/user-data/outputs/own-your-next/OWN_Your_Next_stacked_white.png'
N, ND, G, GD, CREAM, CHALK = '#10243E', '#0A1828', '#C8A44D', '#7A5E00', '#F4EEDD', '#F5F5F2'
INK, MUTE, RULE = '#1B2230', '#4A5366', '#DDD6C4'
VER = 'January 2027'
SITE = 'collegerecruitingstandard.com'
PHONE = '301.219.9011'
EMAIL = 'c.stack@collegerecruitingstandard.com'
DEMO = 'https://cjstackcrs26.github.io/pilot-hubs/'
TOOLKIT = 'https://cjstackcrs26.github.io/crr-hub/tools/counselors/'

def qr(url, px):
    buf = io.BytesIO(); qrcode.make(url, image_factory=qsvg.SvgPathImage, border=0).save(buf)
    s = buf.getvalue().decode().split('?>', 1)[-1]
    s = s.replace('width="', 'data-w="', 1).replace('height="', 'data-h="', 1)
    return s.replace('<svg ', f'<svg style="width:{px}px;height:{px}px;display:block" role="img" aria-label="QR code" ', 1)

HEAD = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face{{font-family:Sans;src:url({F}/SansRegular.ttf);font-weight:400}}
@font-face{{font-family:Sans;src:url({F}/SansMedium.ttf);font-weight:500}}
@font-face{{font-family:Sans;src:url({F}/SansSemiBold.ttf);font-weight:600}}
@font-face{{font-family:Sans;src:url({F}/SansBold.ttf);font-weight:700}}
@font-face{{font-family:Serif;src:url({F}/SerifBold.ttf);font-weight:700}}
@page{{size:8.5in 11in;margin:0}}
*{{box-sizing:border-box}} html,body{{margin:0;padding:0}}
body{{font-family:Sans,sans-serif;color:{INK};-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pg{{width:8.5in;height:11in;position:relative;overflow:hidden}}
h1,h2,h3,.serif{{font-family:Serif,serif;font-weight:700;margin:0}}
p{{margin:0}} ul{{margin:0;padding-left:18px}} li{{margin:3px 0}}
.kick{{font-size:11px;letter-spacing:2.2px;font-weight:700}}
.h2{{font-family:Serif,serif;font-weight:700;font-size:17px;color:{N};margin-bottom:6px}}
.body{{padding:.3in .75in 0;display:flex;flex-direction:column;gap:14px;font-size:10.5pt;line-height:1.5}}
.card{{border:1px solid {RULE};border-radius:8px;padding:12px 14px}}
.cream{{background:{CREAM};border-radius:8px;padding:12px 16px}}
.foot{{position:absolute;left:.75in;right:.75in;bottom:.42in;display:flex;justify-content:space-between;font-size:9pt;color:{MUTE};border-top:1px solid {RULE};padding-top:8px}}
.foot b{{color:{N}}}
table{{width:100%;border-collapse:collapse;font-size:10pt;line-height:1.38}}
th{{background:{N};color:#fff;text-align:left;padding:6px 10px;font-weight:600}}
td{{padding:6px 10px;border-bottom:1px solid {RULE};vertical-align:top}}
</style></head><body>"""
END = '</body></html>'

def top(kicker, title, sub=''):
    s = f'<p style="font-size:14px;line-height:1.45;color:#DCE3EC;margin-top:8px;max-width:6.2in">{sub}</p>' if sub else ''
    return (f'<div style="background:{N};color:#fff;padding:.42in .75in .32in;border-bottom:6px solid {G}">'
            f'<p class="kick" style="color:{G}">{kicker}</p><h1 style="font-size:30px;line-height:1.12;margin-top:8px">{title}</h1>{s}</div>')

def foot(label):
    return f'<div class="foot"><span><b>O.W.N. Your Next</b> · {label}</span><span>{VER} · {SITE}</span></div>'

def page(inner, style=''):
    return f'<div class="pg" style="{style}">{inner}</div>'

# ---------- pieces ----------
def cover():
    return page(f"""<div style="position:absolute;top:0;left:0;right:0;height:.32in;background:{G}"></div>
<div style="position:absolute;top:1.45in;left:.9in;right:.9in;display:flex;flex-direction:column;gap:22px">
<p class="kick" style="color:{G};font-size:13px;letter-spacing:3px">A PROGRAM FOR HIGH SCHOOLS</p>
<h1 style="font-size:78px;line-height:1.0">O.W.N.<br>Your Next</h1>
<div style="width:120px;height:5px;background:{G}"></div>
<p style="font-size:17px;letter-spacing:4px;font-weight:600;color:#E3E8EF">COLLEGE RECRUITING READINESS</p>
<p class="serif" style="font-size:27px;line-height:1.25;margin-top:20px;max-width:5.8in">Every athlete who wants to play in college deserves a plan, starting in 9th grade.</p>
<p style="font-size:15px;line-height:1.55;color:#DCE3EC;max-width:5.6in">A school-based program that brings college recruiting education into your college and career readiness work, for students, families, counselors and coaches.</p>
</div>
<div style="position:absolute;left:.9in;right:.9in;bottom:.85in;display:flex;justify-content:space-between;align-items:flex-end;color:#fff">
<div><p style="font-weight:700;font-size:14px">Christopher J. Stack</p><p style="color:#DCE3EC;font-size:12.5px;margin-top:3px">Founder, College Recruiting Standard</p><p style="color:#DCE3EC;font-size:12.5px;margin-top:2px">{PHONE} · {EMAIL}</p><p style="color:#DCE3EC;font-size:12.5px;margin-top:2px">{SITE}</p></div>
<div style="text-align:right"><p style="font-size:12.5px;color:#DCE3EC">Inside</p><p style="font-size:12.5px;margin-top:3px">Program overview · Impact Day<br>For your principal · For your counselors<br>Getting started</p></div>
</div>""", f'background:{N};color:#fff')

STATS = [('8.27 million', 'high school sports participants, 2024–25'),
         ('About 7%', 'go on to compete in the NCAA'),
         ('About 2%', 'receive athletics scholarships'),
         ('400+', 'Division III schools, with no athletics scholarships at all')]

def tiles():
    return '<div style="display:flex;gap:10px">' + ''.join(
        f'<div style="flex:1;background:{CHALK};border-top:4px solid {G};border-radius:6px;padding:10px 12px"><p class="serif" style="font-size:21px;color:{N}">{a}</p><p style="font-size:9.5pt;line-height:1.35;color:{MUTE};margin-top:3px">{b}</p></div>'
        for a, b in STATS) + '</div>'

def overview():
    gets = [('A school-branded hub', 'in your colors, with 13 Step lessons, digital tools and each student\'s own dashboard.'),
            ('Intent to Play', 'so your counseling office sees every athlete\'s plans, whether or not they choose to play.'),
            ("The Counselor's Toolkit", 'a short guide for counselors with no college athletics background.'),
            ('Conversation cards', '78 cards for one-on-ones, groups and team meetings.'),
            ('Role one-pagers and a binder', 'for counselors, coaches, the AD, students and families, plus a flash drive of every file.')]
    gl = ''.join(f'<li><b>{a}</b> {html.escape(b)}</li>' for a, b in gets)
    lv = [('I Launch', 'Own the Process · Know the Landscape'), ('II Discover', 'Define Your Purpose · Commit to the Process'),
          ('III Pathways', 'Power of Academics · Find Your Best Fit'), ('IV Identity & Presence', 'Be Recruitable · Build Your Brand'),
          ('V Exposure & Engagement', 'Share Your Story · Be Seen · Visit Campus'), ('VI Align & Commit', 'Weigh Your Options & Select Best Fit'),
          ('VII Transition', 'Prepare for the Transition')]
    cells = ''.join(f'<div style="display:flex;gap:8px;padding:5px 0;border-bottom:1px solid {RULE}"><p style="flex:0 0 112px;font-weight:700;color:{N}">{html.escape(a)}</p><p>{html.escape(b)}</p></div>' for a, b in lv)
    cells += f'<div style="display:flex;gap:8px;padding:5px 8px;background:{CREAM};grid-column:1 / span 2;border-radius:4px;margin-top:4px"><p style="flex:0 0 104px;font-weight:700;color:{N}">Three Habits</p><p>Be Informed &amp; Organized · Be Realistic &amp; Resilient · Prioritize Health &amp; Wellness</p></div>'
    return page(top('O.W.N. YOUR NEXT · COLLEGE RECRUITING READINESS', 'Recruiting education your athletes aren\'t getting',
                    'College recruiting has its own eligibility rules, timelines and money decisions, and most schools leave it to chance.') + f"""
<div class="body" style="gap:12px">
{tiles()}
<p>Families who learn the system early do well. Families who learn it late lose options, often to a missing core course or a missed window. <b>O.W.N. Your Next</b> puts that knowledge inside your school, for every athlete at every level, not only your top prospects.</p>
<div><p class="h2">How it works</p>
<p style="margin-bottom:4px">Students <b>own</b> the process. From Grade 9 to graduation they work through Seven Levels and 13 Steps in their own hub, while counselors, coaches and families support the work. It launches with an Impact Day on your campus.</p>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px;font-size:9.5pt;line-height:1.35">{cells}</div></div>
<div><p class="h2">What your school keeps, free</p><ul style="font-size:9.8pt;line-height:1.38;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px">{gl}</ul>
</div>
<div style="border-top:1px solid {RULE};padding-top:9px;display:flex;gap:18px;font-size:9.5pt;color:{MUTE};line-height:1.4">
<p><b style="color:{N}">Education before promotion.</b> We teach students to navigate recruiting. We never market athletes, judge talent or promise outcomes.</p>
<p><b style="color:{N}">No new platform.</b> It works alongside your college and career readiness platform, and student work stays on the student's device.</p></div>
</div>{foot('Program overview')}""")

def impact_day():
    rows = [('Morning', 'Launch and Pathways workshops', '30–60 students, Grades 9–10', 'Hub set up, Readiness Wheel baseline, Intent to Play, academic plan started'),
            ('Afternoon', 'Counselor session', 'Counseling team', 'How College Recruiting Readiness fits college and career readiness; reading Intent to Play responses'),
            ('After school or virtual', 'Coaches session', 'Coaches and AD', "Their role on each student's support team"),
            ('Evening', 'Community night', 'Families', 'How to support their student at home, and what to watch out for')]
    tr = ''.join(f'<tr><td style="font-weight:700;color:{N}">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in rows)
    steps = [('Before', 'We set a date with your AD and counselors, and build your school hub in your colors.'),
             ('On the day', 'Coach Stack leads every session. You provide the rooms and invite the students and families.'),
             ('After', 'Students work the Steps at home. We check in with your counselors and hand over the binder and flash drive.')]
    st = ''.join(f'<div style="flex:1;border:1px solid {RULE};border-top:4px solid {N};border-radius:6px;padding:12px 14px"><p class="kick" style="color:{GD}">{a.upper()}</p><p style="margin-top:4px;font-size:10.5pt">{html.escape(b)}</p></div>' for a, b in steps)
    return page(top('O.W.N. YOUR NEXT · IMPACT DAY', 'One day on campus that launches the program',
                    'A full day, led by Coach Stack, that introduces College Recruiting Readiness to everyone who supports a student-athlete.') + f"""
<div class="body">
<div><p class="h2">What the day includes</p>
<table><tr><th style="width:16%">When</th><th style="width:22%">Session</th><th style="width:22%">Who</th><th>They leave with</th></tr>{tr}</table></div>
<div><p class="h2">How it is delivered</p><div style="display:flex;gap:10px">{st}</div></div>
<div style="display:flex;gap:14px">
<div class="cream" style="flex:1"><p style="font-weight:700;color:{N}">Your school keeps, free</p>
<ul style="font-size:10pt;margin-top:4px"><li>Your school hub, Intent to Play form and family pages</li><li>The Counselor's Toolkit and the conversation cards</li><li>A binder and flash drive with every one-pager and guide</li></ul></div>
<div class="card" style="flex:1"><p style="font-weight:700;color:{N}">Investment</p>
<p style="font-size:10pt;margin-top:4px">Impact Day is a paid program, quoted for each school based on its size and schedule. The hub and every resource above stay free to your school.</p>
<p style="font-size:10pt;margin-top:6px"><b>Pricing on request</b> · {PHONE} · {EMAIL}</p></div>
</div>
<p style="font-size:10pt;color:{MUTE}">Best timing: early in a semester, before course selection or a sports season begins. Workshops fit inside a school day; the family night works well alongside an existing parent event.</p>
</div>{foot('Impact Day')}""")

def principal():
    fit = [('Blueprint for Maryland\'s Future', 'College and career readiness by Grade 10, with pathways after. CRR adds the athletic pathway.'),
           ('ASCA Student Standards', 'Goal-setting, informed decisions, self-advocacy and perseverance, practiced at real stakes.'),
           ('Conley\'s Four Keys', 'Recruiting knowledge is transition knowledge: program selection, aid and college culture.'),
           ('ESSA well-rounded education', 'Locally chosen readiness content fits within existing flexibility.')]
    fr = ''.join(f'<tr><td style="font-weight:700;color:{N};width:34%">{html.escape(a)}</td><td>{html.escape(b)}</td></tr>' for a, b in fit)
    why = [('It completes the readiness promise.', 'Many of your students are pursuing a college pathway your CCR plan doesn\'t yet teach.'),
           ('It strengthens the metrics you already report.', 'Eligibility makes GPA, course selection and attendance personal for athletes.'),
           ('It brings families in.', 'Few topics fill a room of parents like their child\'s athletic future.'),
           ('It protects families.', 'Neutral, school-based guidance is a check on costly services of uneven quality.')]
    wl = ''.join(f'<li><b>{a}</b> {html.escape(b)}</li>' for a, b in why)
    return page(top('FOR YOUR PRINCIPAL', 'College Recruiting Readiness belongs inside college and career readiness',
                    'Not another athletics initiative: the same readiness skills your school already teaches, applied to the student-athlete\'s pathway.') + f"""
<div class="body">
<div><p class="h2">Why it matters to your school</p><ul>{wl}</ul></div>
<div><p class="h2">Where it fits the standards you already use</p><table>{fr}</table></div>
<div style="display:flex;gap:14px">
<div class="card" style="flex:1"><p style="font-weight:700;color:{N}">Two benchmarks every student can reach</p>
<p style="font-size:10pt;margin-top:4px"><b>Recruit Ready</b> by the start of Grade 11, before the busiest recruiting year. <b>College Bound Ready</b> at graduation, whether the student plays in college or chooses another path.</p></div>
<div class="card" style="flex:1"><p style="font-weight:700;color:{N}">What we ask of your school</p>
<ul style="font-size:10pt;margin-top:4px"><li>A lead contact in athletics and one in counseling</li><li>One Impact Day date, rooms and invitations</li><li>Short counselor check-ins at conferences you already hold</li></ul></div>
</div>
<div class="cream" style="font-size:10pt"><b style="color:{N}">Equity and privacy.</b> Every athlete gets the same guidance, whatever their family's connections. Students' work stays on their own devices, and your counseling office owns any school records, such as Intent to Play responses.</div>
</div>{foot('For your principal')}""")

def counselors():
    yes = ['Keep academics and eligibility on track at conferences you already hold',
           'Run a core-course check at every course-selection window',
           'Ask the questions that keep students moving, using the grade-by-grade guide',
           'Know when to refer, and to whom']
    no = ['Become a recruiting expert', 'Judge talent or tell a student what level to play',
          'Contact college coaches for students', 'Endorse or rule on paid recruiting services']
    grades = [('Grade 9', 'Launch: Intent to Play, Readiness Wheel baseline, a four-year plan built on core courses'),
              ('Grade 10', 'Core courses on track, free NCAA Profile Page, coach outreach planned'),
              ('Grade 11', 'College list by fit, Eligibility Center account, transcripts sent'),
              ('Grade 12', 'FAFSA, final transcript and amateurism, a decision by May 1')]
    gr = ''.join(f'<tr><td style="font-weight:700;color:{N};width:18%">{a}</td><td>{html.escape(b)}</td></tr>' for a, b in grades)
    li = lambda xs: ''.join(f'<li>{html.escape(x)}</li>' for x in xs)
    return page(top('FOR YOUR COUNSELING TEAM', 'You don\'t need to know college athletics to support it',
                    'Students do the work in their hub. You keep the academic side on track, ask good questions and know when to refer.') + f"""
<div class="body">
<div style="display:flex;gap:14px">
<div class="card" style="flex:1;border-top:4px solid #2E7D4F"><p style="font-weight:700;color:#1F5A38">What we ask of counselors</p><ul style="font-size:10pt;margin-top:4px">{li(yes)}</ul></div>
<div class="card" style="flex:1;border-top:4px solid #A33B32"><p style="font-weight:700;color:#8A2E26">What we never ask</p><ul style="font-size:10pt;margin-top:4px">{li(no)}</ul></div>
</div>
<div><p class="h2">One conference a year, tied to moments you already own</p><table>{gr}</table></div>
<div style="display:flex;gap:14px;align-items:stretch">
<div class="cream" style="flex:1.4;font-size:10pt"><p style="font-weight:700;color:{N}">Built to sit beside your platform</p>
<p style="margin-top:4px">O.W.N. Your Next works alongside Xello, Naviance, SchooLinks, Scoir and other college and career readiness platforms. It adds the athletic pathway; it doesn't replace what your district already bought. Student work stays on the student's device, and your office owns the Intent to Play responses.</p></div>
<div class="card" style="flex:1;display:flex;gap:12px;align-items:center"><div>{qr(TOOLKIT, 92)}</div>
<div><p style="font-weight:700;color:{N};font-size:10.5pt">See the Counselor's Toolkit</p><p style="font-size:9.5pt;color:{MUTE};margin-top:3px">Scan to read the CRS edition. Your school gets its own, in your colors.</p></div></div>
</div>
</div>{foot('For your counseling team')}""")

def getting_started():
    steps = [('1', 'A 20-minute call', 'We talk about your athletes, families and calendar, and whether the program fits this year.'),
             ('2', 'See a sample school hub', 'Scan the code to explore demo hubs built for other schools, on your phone.'),
             ('3', 'Pick an Impact Day date', 'We build your hub in your colors and plan the day with your AD and counselors.'),
             ('4', 'Launch and support', 'Students start the Steps; we check in with counselors and gather feedback.')]
    st = ''.join(f'<div style="display:flex;gap:14px;align-items:flex-start;padding:10px 0;border-bottom:1px solid {RULE}"><p style="flex:0 0 40px;height:40px;border-radius:20px;background:{N};color:#fff;font-weight:700;font-size:17px;text-align:center;line-height:40px">{a}</p><div><p style="font-weight:700;color:{N};font-size:12pt">{b}</p><p style="color:{MUTE};margin-top:2px">{html.escape(c)}</p></div></div>' for a, b, c in steps)
    return page(top('GETTING STARTED', 'From first call to your first Impact Day',
                    'Four simple steps, planned around your school calendar and sports seasons.') + f"""
<div class="body">
<div>{st}</div>
<div style="display:flex;gap:16px;align-items:stretch">
<div class="card" style="flex:1;display:flex;gap:14px;align-items:center"><div>{qr(DEMO, 110)}</div>
<div><p style="font-weight:700;color:{N}">Sample school hubs</p><p style="font-size:9.5pt;color:{MUTE};margin-top:3px">Demo hubs for other schools, in their colors. Best opened on a phone or home computer.</p></div></div>
<div style="flex:1;background:{N};color:#fff;border-radius:8px;padding:16px 18px;display:flex;flex-direction:column;gap:6px;justify-content:center">
<p class="kick" style="color:{G}">CONTACT</p>
<p class="serif" style="font-size:19px">Christopher J. Stack</p>
<p style="color:#DCE3EC">Founder, College Recruiting Standard</p>
<p style="margin-top:4px">{PHONE}</p><p>{EMAIL}</p><p style="font-weight:600">{SITE}</p></div>
</div>
<div class="cream" style="font-size:10pt"><b style="color:{N}">About College Recruiting Standard.</b> CRS was founded by Christopher J. Stack, a former Division I and Division III college coach and author of <i>Own Your College Recruiting Process</i> (2023) and <i>College Recruiting Playbook</i> (2015), to make college recruiting education accessible, systematic and equitable for every student-athlete.</div>
</div>{foot('Getting started')}""")

def build():
    pieces = [('00_Cover', cover()), ('01_Program_Overview', overview()), ('02_Impact_Day', impact_day()),
              ('03_For_Your_Principal', principal()), ('04_For_Your_Counseling_Team', counselors()), ('05_Getting_Started', getting_started())]
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, body in pieces:
            hp = os.path.join(OUT, name + '.html'); open(hp, 'w').write(HEAD + body + END)
            pg = b.new_page(); pg.goto('file://' + hp); pg.wait_for_timeout(250)
            pg.pdf(path=os.path.join(OUT, name + '.pdf'), width='8.5in', height='11in', print_background=True,
                   margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
            pg.close()
        b.close()
    def join(names, out):
        d = fz.open()
        for n in names: d.insert_pdf(fz.open(os.path.join(OUT, n + '.pdf')))
        d.save(out); return len(d)
    full = join([n for n, _ in pieces], os.path.join(OUT, 'OWN_Your_Next_School_Packet_Mailed.pdf'))
    em = join(['01_Program_Overview', '02_Impact_Day', '05_Getting_Started'], os.path.join(OUT, 'OWN_Your_Next_School_Packet_Email.pdf'))
    print('mailed pages', full, 'email pages', em)

if __name__ == '__main__':
    build()
