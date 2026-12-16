"""Etsy hero images v2 for O.W.N. Your Next (Nov 28, 2026).

Safe zone: Etsy's phone app crops square images to 4:5 (sides trimmed), desktop
search crops to 4:3 (top/bottom trimmed). Everything important sits inside
x 100-900, y 125-875 on the 1000px canvas (rendered at 2x = 2000px).
"""
import subprocess, os, sys
from PIL import Image

D = '/home/claude/etsy2'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
F = 'file:///home/claude/fonts/'
CSS = f"""
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:600;src:url({F}IBMPlexSans-SemiBold.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1000px;height:1000px;overflow:hidden;font-family:Plex;color:#10243E;position:relative}}
.cream{{background:radial-gradient(circle at 50% 55%,#FBF8F1 0,#EFE8D8 100%)}}
.gold{{background:radial-gradient(circle at 50% 50%,#D9BC62 0,#C29E3F 100%)}}
.top{{position:absolute;left:100px;right:100px;top:122px;text-align:center}}
.eyebrow{{font-weight:700;letter-spacing:.16em;font-size:17px;color:#86671C}}
.gold .eyebrow{{color:#10243E}}
h1{{font-family:Serif;font-weight:700;font-size:70px;line-height:1;margin-top:10px;letter-spacing:-.01em}}
.ed{{font-weight:700;letter-spacing:.2em;font-size:24px;color:#A8822A;margin-top:10px}}
.gold .ed{{color:#10243E}}
.bigcard{{position:absolute;background:#FBF8F1;border-radius:22px;overflow:hidden;
  box-shadow:0 30px 60px rgba(16,36,62,.30),0 4px 10px rgba(16,36,62,.15)}}
.band{{height:74px;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff}}
.band b{{font-size:30px;letter-spacing:.04em}} .band span{{font-size:13px;letter-spacing:.12em;opacity:.85}}
.chip{{display:inline-block;background:#10243E;color:#fff;font-weight:700;font-size:15px;letter-spacing:.1em;padding:7px 16px;border-radius:20px}}
.q{{font-weight:700;line-height:1.16;text-align:center}}
.cfoot{{position:absolute;left:24px;right:24px;bottom:20px;display:flex;align-items:center;gap:10px;font-size:12px;font-weight:700;letter-spacing:.06em}}
.cfoot img{{width:26px}}
.back{{position:absolute;width:300px;border-radius:14px;box-shadow:0 14px 30px rgba(16,36,62,.25)}}
.badge{{position:absolute;left:50%;transform:translateX(-50%);top:808px;background:#10243E;color:#fff;
  border-radius:40px;padding:13px 26px 13px 16px;display:flex;align-items:center;gap:12px;white-space:nowrap;
  font-size:19px;font-weight:600;box-shadow:0 8px 18px rgba(16,36,62,.25)}}
.badge img{{width:30px}} .badge em{{font-style:normal;color:#D9BC62}}
.pills{{position:absolute;left:100px;right:100px;top:742px;text-align:center}}
.pill{{display:inline-block;font-weight:700;font-size:16px;letter-spacing:.06em;color:#10243E;margin:0 10px}}
.pill:before{{content:"✓ ";color:#A8822A}}
.gold .pill:before{{color:#fff}}
.lab{{position:absolute;text-align:center;width:220px;font-family:Serif;font-weight:700;font-size:26px}}
.lab small{{display:block;font-family:Plex;font-size:14px;letter-spacing:.2em}}
"""


def render(name, body, cls):
    html = f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body class="{cls}">{body}</body></html>'
    p = f'{D}/{name}.html'
    open(p, 'w').write(html)
    png = f'{D}/tmp_{name}.png'
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--hide-scrollbars', '--window-size=1000,1000',
                    '--force-device-scale-factor=2', '--virtual-time-budget=3000', f'--screenshot={png}', f'file://{p}'],
                   capture_output=True)
    im = Image.open(png).convert('RGB')
    assert im.size == (2000, 2000), im.size
    os.makedirs(f'{D}/final', exist_ok=True)
    im.save(f'{D}/final/{name}.jpg', quality=90, optimize=True)
    os.remove(png)


def card(x, y, w, h, rot, band_bg, band_txt, band_sub, chip, q, qsize, foot, z=5, extra=''):
    tc = '#10243E' if band_bg.startswith('#C') else '#fff'
    return f'''<div class="bigcard" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({rot}deg);z-index:{z}">
<div class="band" style="background:{band_bg};color:{tc}"><b>{band_txt}</b><span>{band_sub}</span></div>
<div style="padding:26px 34px 0;text-align:center">{f'<span class="chip">{chip}</span>' if chip else ''}
<p class="q" style="font-size:{qsize}px;margin-top:{30 if chip else 6}px">{q}</p>{extra}</div>
<div class="cfoot"><img src="{LOGO}"><span>O.W.N. YOUR NEXT · {foot}</span></div></div>'''


BADGE = f'<div class="badge"><img src="{LOGO}">Created by a <em>former NCAA D-I &amp; D-III coach</em></div>'


def top(eyebrow, edition):
    return f'<div class="top"><p class="eyebrow">{eyebrow}</p><h1>O.W.N. Your Next</h1><p class="ed">{edition}</p></div>'


def pills(*items):
    return '<div class="pills">' + ''.join(f'<span class="pill">{i}</span>' for i in items) + '</div>'


def single(name, edition, img_l, img_r, bigcard, pill_items):
    body = (top('COLLEGE RECRUITING CONVERSATION CARDS', edition)
            + f'<img class="back" src="{img_l}" style="left:178px;top:330px;width:250px;transform:rotate(-11deg)">'
            + f'<img class="back" src="{img_r}" style="left:572px;top:330px;width:250px;transform:rotate(11deg)">'
            + bigcard + pills(*pill_items) + BADGE)
    render(name, body, 'cream')


H = '/home/claude/huddle/etsy/img/'
FI = '/home/claude/fitdeck/etsy/img/'
A = '/home/claude/athletedeck/etsy/img/'
GOLD, NAVY, TEAL = '#C8A44D', '#10243E', '#1C8A78'

# Parent Edition
single('01_hero_parent', 'PARENT EDITION', H + 'spark.png', H + 'mirror.png',
       card(310, 262, 380, 452, -1.5, GOLD, 'CAPSTONE', 'OWN IT TOGETHER', 'TOGETHER · BOTH ANSWER',
            'What does success look like for our family — signed or not, win or lose?', 33, 'PARENT EDITION'),
       ['81 CARDS', 'PRINT OR PHONE', 'INSTANT DOWNLOAD'])

# College Fit Edition
single('01_hero_fit', 'COLLEGE FIT EDITION', FI + 'c01.png', FI + 'c53.png',
       card(310, 262, 380, 452, -1.5, GOLD, 'CAPSTONE', 'YOUR NON-NEGOTIABLES', 'WRITE IT DOWN',
            'What are your top five non-negotiables in a college experience?', 35, 'COLLEGE FIT EDITION'),
       ['81 CARDS', 'PRINT OR PHONE', 'INSTANT DOWNLOAD'])

# Athlete Edition (52-week challenge)
win = ('<div style="margin-top:26px;background:#F0E9D6;border-left:4px solid #C8A44D;padding:10px 14px;text-align:left">'
       '<p style="font-size:12px;font-weight:700;letter-spacing:.14em;color:#86671C">WIN THE WEEK</p>'
       '<p style="font-size:16px;font-style:italic;margin-top:4px">Your goal, in writing, shared with your coach.</p></div>')
athcard = f'''<div class="bigcard" style="left:310px;top:262px;width:380px;height:452px;transform:rotate(-1.5deg);z-index:5">
<div style="background:{NAVY};color:#fff;text-align:center;padding:14px 0 12px"><b style="font-size:36px;letter-spacing:.03em">WEEK 1</b>
<p style="font-size:12px;letter-spacing:.12em;opacity:.85;margin-top:2px">STEP 1 · OWN THE PROCESS</p></div>
<div style="padding:24px 32px 0;text-align:center"><p class="q" style="font-size:36px">Say it out loud.</p>
<p style="font-size:20px;line-height:1.35;margin-top:16px;color:#2F3B4C">Tell your family and your coach what you want from your sport after high school.</p>{win}</div>
<div class="cfoot"><img src="{LOGO}"><span>O.W.N. YOUR NEXT · ATHLETE EDITION</span></div></div>'''
body = (top('THE 52-WEEK RECRUITING CHALLENGE', 'ATHLETE EDITION')
        + f'<img class="back" src="{A}w17.png" style="left:178px;top:330px;width:250px;transform:rotate(-11deg)">'
        + f'<img class="back" src="{A}w52.png" style="left:572px;top:330px;width:250px;transform:rotate(11deg)">'
        + athcard + pills('52 CARDS', 'ONE A WEEK', 'PRINT OR PHONE') + BADGE)
render('01_hero_athlete', body, 'cream')

# Family Bundle (gold background kept)
B = '/home/claude/familybundle/etsy/img/'
body = (top('ALL 3 COLLEGE RECRUITING CARD DECKS', 'FAMILY BUNDLE')
        + f'<img class="back" src="{B}a_w01.png" style="left:150px;top:318px;width:262px;transform:rotate(-10deg);z-index:2">'
        + f'<img class="back" src="{B}f_c01.png" style="left:588px;top:318px;width:262px;transform:rotate(10deg);z-index:2">'
        + card(318, 262, 364, 440, -1, NAVY, 'SPARK', 'PARENT → ATHLETE', 'PARENT EDITION',
               'What kind of support do you want from me right now — more, less, or just different?', 30, 'PARENT EDITION')
        + '<div class="lab" style="left:170px;top:676px;z-index:6"><small>DO</small>Athlete</div>'
        + '<div class="lab" style="left:610px;top:676px;z-index:6"><small>DECIDE</small>College Fit</div>'
        + pills('3 DECKS', '214 CARDS', 'PRINT OR PHONE') + BADGE)
render('01_hero_bundle', body, 'gold')
print('ok')
