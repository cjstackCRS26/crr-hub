"""Square photo-led main image for the Parent Edition (A/B test against the card hero)."""
from PIL import Image
src = open('/home/claude/etsy2/build_heroes.py').read().split("H = '/home/claude/huddle")[0]
g = {}
exec(src, g)
render, LOGO = g['render'], g['LOGO']

im = Image.open('/home/claude/life/base.png').convert('RGB')
crop = im.crop((850, 0, 1860, 850))  # just the two people; excludes old overlays, hoodie lettering and tumbler
crop.save('/home/claude/etsy2/photo_crop.png')
W, Hh = 1000, int(850 * 1000 / 1010)  # 842
TOP = 1000 - Hh  # 158

body = f'''<style>
.ph{{position:absolute;left:0;top:{TOP}px;width:1000px;height:{Hh}px;background:url(/home/claude/etsy2/photo_crop.png) center/cover}}
.fade{{position:absolute;left:0;right:0;top:{TOP}px;height:120px;background:linear-gradient(#F3EDE0,rgba(243,237,224,0))}}
.band{{position:absolute;left:0;right:0;top:0;height:{TOP}px;background:#F3EDE0}}
.qc{{position:absolute;left:120px;right:120px;top:690px;background:#FBF8F1;border-radius:22px;padding:22px 34px 20px;
  box-shadow:0 26px 50px rgba(16,36,62,.38);border-top:10px solid #10243E}}
.qc .k{{font-weight:700;font-size:14px;letter-spacing:.16em;color:#A8822A}}
.qc .qq{{font-weight:700;font-size:31px;line-height:1.18;margin-top:8px}}
.qc .ft{{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:15px;font-weight:600;color:#46505E}}
.qc .ft img{{width:24px}} .qc .ft em{{font-style:normal;color:#86671C;font-weight:700}}
</style>
<div class="band"></div><div class="ph"></div><div class="fade"></div>
<div class="top" style="top:120px"><p class="eyebrow">COLLEGE RECRUITING CONVERSATION CARDS</p>
<h1 style="font-size:62px">O.W.N. Your Next</h1>
<p class="ed" style="font-size:21px">PARENT EDITION · 81 CARDS · PRINT OR PHONE</p></div>
<div class="qc"><p class="k">CARD 01 · PARENT → ATHLETE</p>
<p class="qq">"What kind of support do you want from me right now — more, less, or just different?"</p>
<div class="ft"><img src="{LOGO}">Created by a <em>former NCAA D-I &amp; D-III coach</em></div></div>'''
render('01_hero_parent_photo', body, 'cream')
print('ok')
