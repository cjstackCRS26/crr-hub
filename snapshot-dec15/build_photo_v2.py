"""Photo-led main images v2: real-looking card + phone over the photo (Nov 28, 2026)."""
src = open('/home/claude/etsy2/build_heroes.py').read().split("H = '/home/claude/huddle")[0]
g = {}
exec(src, g)
render, LOGO = g['render'], g['LOGO']
GOLD, NAVY = '#C8A44D', '#10243E'


def make(name, panel, cls, photo, band_bg, band, sub, q, foot, edition, phone_src, phone_top=470):
    band_fg = NAVY if band_bg == GOLD else '#fff'
    fade_from = 'rgba(243,237,224,0)' if panel == '#F3EDE0' else 'rgba(210,178,85,0)'
    body = f'''<style>
body{{background:{panel}!important}}
.ph{{position:absolute;left:0;top:0;width:1000px;height:640px;background:url({photo}) center/cover}}
.fade{{position:absolute;left:0;right:0;top:520px;height:121px;background:linear-gradient({fade_from},{panel})}}
.cd{{position:absolute;left:132px;top:500px;width:536px;background:#FBF8F1;border-radius:18px;overflow:hidden;
  transform:rotate(-1.5deg);box-shadow:0 24px 46px rgba(16,36,62,.36);z-index:4}}
.cd .bd{{background:{band_bg};color:{band_fg};padding:10px 22px;display:flex;align-items:baseline;gap:10px}}
.cd .bd b{{font-size:20px;letter-spacing:.05em}} .cd .bd span{{font-size:11px;letter-spacing:.14em;opacity:.85}}
.cd .qq{{font-weight:700;font-size:25px;line-height:1.2;padding:14px 22px 6px}}
.cd .ft{{display:flex;align-items:center;gap:8px;padding:4px 22px 12px;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#46505E}}
.cd .ft img{{width:18px}}
.phn{{position:absolute;left:700px;top:{phone_top}px;width:158px;height:318px;background:#0B1628;border-radius:26px;padding:7px;
  transform:rotate(5deg);box-shadow:0 22px 44px rgba(16,36,62,.38);z-index:5}}
.phn .s{{width:100%;height:100%;border-radius:20px;overflow:hidden;background:#EEF1F5}} .phn img{{width:100%;display:block}}
.lt{{position:absolute;left:140px;top:706px;width:540px}}
.lt h1{{font-size:48px;margin:0}}
.lt .ed{{font-size:16px;margin-top:6px;text-align:left}}
.pp{{display:inline-block;background:{NAVY};color:#fff;font-weight:700;font-size:17px;padding:8px 18px;border-radius:22px;margin:12px 8px 0 0}}
.cb{{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:15px;font-weight:600;color:{NAVY}}}
.cb img{{width:22px}} .cb em{{font-style:normal;color:{'#86671C' if cls == 'cream' else '#fff'};font-weight:700}}
</style>
<div class="ph"></div><div class="fade"></div>
<div class="cd"><div class="bd"><b>{band}</b><span>{sub}</span></div><p class="qq">{q}</p>
<div class="ft"><img src="{LOGO}">O.W.N. YOUR NEXT · {foot}</div></div>
<div class="phn"><div class="s"><img src="{phone_src}"></div></div>
<div class="lt"><h1>O.W.N. Your Next</h1><p class="ed">{edition}</p>
<span class="pp">Printable cards</span><span class="pp">Phone version</span>
<div class="cb"><img src="{LOGO}">Created by a <em>former NCAA D-I &amp; D-III coach</em></div></div>'''
    render(name, body, cls)


P = '/home/claude/etsy2/people/'
make('01_hero_parent_people', '#F3EDE0', 'cream', P + 'parent.png', GOLD, 'CAPSTONE', 'OWN IT TOGETHER',
     'What does success look like for our family — signed or not, win or lose?', 'PARENT EDITION',
     'PARENT EDITION · 81 CARDS', '/home/claude/huddle/etsy/img/phone_card.png')
make('01_hero_athlete_people', '#F3EDE0', 'cream', P + 'athlete.png', NAVY, 'WEEK 1', 'STEP 1 · OWN THE PROCESS',
     'Say it out loud: tell your family and your coach what you want from your sport after high school.', 'ATHLETE EDITION',
     'ATHLETE EDITION · 52-WEEK CHALLENGE', '/home/claude/athletedeck/etsy/img/phone_week.png')
make('01_hero_fit_people', '#F3EDE0', 'cream', P + 'fit.png', NAVY, 'SPARK', 'FIT 1 · ACADEMIC',
     'What matters more to you: a specific major, or playing your sport?', 'COLLEGE FIT EDITION',
     'COLLEGE FIT EDITION · 81 CARDS', '/home/claude/fitdeck/etsy/img/phone_card.png')
make('01_hero_bundle_photo', '#D2B255', 'gold', '/home/claude/etsy2/photo_crop.png', NAVY, 'SPARK', 'PARENT → ATHLETE',
     'What kind of support do you want from me right now — more, less, or just different?', 'PARENT EDITION',
     'FAMILY BUNDLE · 3 DECKS · 214 CARDS', '/home/claude/familybundle/etsy/img/ph_home.png', phone_top=530)
print('ok')
