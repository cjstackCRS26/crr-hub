"""Etsy image 2 (talking vs. tracking) for each O.W.N. Your Next listing. Same safe zone as the heroes."""
import sys
sys.path.insert(0, '/home/claude/etsy2')
import importlib.util
spec = importlib.util.spec_from_file_location('h', '/home/claude/etsy2/build_heroes.py')
# reuse CSS/render without re-running hero builds: exec only the top half
src = open('/home/claude/etsy2/build_heroes.py').read().split("H = '/home/claude/huddle")[0]
g = {}
exec(src, g)
render, LOGO, BADGE = g['render'], g['LOGO'], g['BADGE']

EXTRA = """
<style>
h2{font-family:Serif;font-weight:700;font-size:54px;line-height:1.05;margin-top:10px}
.sub2{font-size:21px;line-height:1.4;color:#46505E;margin:14px auto 0;width:640px}
.panel{position:absolute;border-radius:20px;overflow:hidden}
.tr{left:100px;top:352px;width:300px;height:368px;background:#fff;border:1px solid #DDD6C6}
.tr .hd{background:#E9E5DC;color:#6B7480;font-weight:700;font-size:14px;letter-spacing:.16em;padding:16px 20px}
.row{display:flex;gap:8px;padding:12px 20px;border-top:1px solid #EEE9DF;align-items:center}
.row i{display:block;height:11px;border-radius:6px;background:#D8D3C8}
.tag{font-size:11px;font-weight:700;color:#8E96A3;background:#EFEDE8;border-radius:10px;padding:3px 8px}
.tr .cap{position:absolute;left:20px;right:20px;bottom:18px;font-size:16px;line-height:1.35;color:#6B7480}
.ow{left:420px;top:332px;width:480px;height:408px;background:#10243E;color:#fff;box-shadow:0 24px 50px rgba(16,36,62,.3)}
.ow .hd{display:flex;align-items:center;gap:10px;padding:18px 24px 6px;font-weight:700;font-size:14px;letter-spacing:.16em;color:#D9BC62}
.ow .hd img{width:26px}
.bub{margin:12px 24px 0;background:#FBF8F1;color:#10243E;border-radius:14px;padding:14px 18px;font-weight:700;font-size:19px;line-height:1.28}
.bub small{display:block;font-size:11px;letter-spacing:.14em;color:#A8822A;margin-bottom:4px}
.vs{position:absolute;left:383px;top:512px;width:54px;height:54px;border-radius:50%;background:#C8A44D;color:#10243E;
  font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center;z-index:3;box-shadow:0 6px 14px rgba(0,0,0,.18)}
.both{position:absolute;left:100px;right:100px;top:758px;text-align:center;font-size:19px;color:#10243E}
.both b{color:#86671C}
</style>"""


def tracker():
    rows = ''
    for w, t in [(120, 'Contacted'), (96, 'Visit'), (134, 'Camp'), (110, 'Emailed'), (88, 'Waiting'), (124, 'Applied')]:
        rows += f'<div class="row"><i style="width:{w}px"></i><span class="tag">{t}</span></div>'
    return (f'<div class="panel tr"><div class="hd">A RECRUITING TRACKER</div>{rows}'
            '<p class="cap">Keeps the list: schools, coaches, emails, camps and dates.</p></div>')


def ours(head, bubbles):
    b = ''.join(f'<div class="bub"><small>{k}</small>{q}</div>' for k, q in bubbles)
    return f'<div class="panel ow"><div class="hd"><img src="{LOGO}">{head}</div>{b}</div>'


def make(name, head, bubbles, cls='cream', eyebrow='WHY THIS IS DIFFERENT'):
    body = (EXTRA
            + f'<div class="top"><p class="eyebrow">{eyebrow}</p><h2>Not another recruiting tracker.</h2>'
            + '<p class="sub2">Trackers keep the list. These cards start the conversations a list can\'t.</p></div>'
            + tracker() + '<div class="vs">vs</div>' + ours(head, bubbles)
            + '<p class="both"><b>Use both.</b> The tracker keeps the list. The cards keep your family on the same page.</p>'
            + BADGE)
    render(name, body, cls)


make('02_different_parent', 'O.W.N. YOUR NEXT · PARENT EDITION', [
    ('SPARK · PARENT → ATHLETE', 'What kind of support do you want from me right now — more, less, or just different?'),
    ('MIRROR · ON YOUR OWN', "Are you chasing the scholarship, the status, or your child's actual goals?"),
    ('CAPSTONE · TOGETHER', 'What does success look like for our family — signed or not?')])

make('02_different_fit', 'O.W.N. YOUR NEXT · COLLEGE FIT EDITION', [
    ('SPARK · ACADEMIC', 'What matters more to you: a specific major, or playing your sport?'),
    ('SPARK · ATHLETIC', 'Start immediately at a lower level, or develop for two years at a higher one?'),
    ('MIRROR · FINANCIAL', 'Are you weighing long-term financial outcomes when comparing schools?')])

make('02_different_athlete', 'O.W.N. YOUR NEXT · ATHLETE EDITION', [
    ('WEEK 1 · OWN THE PROCESS', 'Say it out loud: tell your family and coach what you want from your sport.'),
    ('WEEK 17 · ACADEMICS', 'Find your core course list and mark the ones you have left.'),
    ('WEEK 52 · THE TRANSITION', 'Build your support on campus: three names for your first year.')])

make('02_different_bundle', 'O.W.N. YOUR NEXT · FAMILY BUNDLE', [
    ('TALK · PARENT EDITION', 'What kind of support do you want from me right now?'),
    ('DO · ATHLETE EDITION', 'One action a week for 52 weeks, Step by Step.'),
    ('DECIDE · COLLEGE FIT EDITION', 'What are your top five non-negotiables in a college experience?')], cls='gold')
print('ok')
