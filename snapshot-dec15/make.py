"""15s Etsy video for the Family Bundle from Stack's screen recording."""
import subprocess, os
from PIL import Image, ImageDraw

D = '/home/claude/vid'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
F = 'file:///home/claude/fonts/'
PX, PY, PW, PH = 568, 66, 452, 934  # phone screen box on 1080 canvas
DECKS = [('TALK', 'Parent Edition', '81 conversations for parents and athletes'),
         ('DO', 'Athlete Edition', 'The 52-Week Challenge: one card a week'),
         ('DECIDE', 'College Fit Edition', '81 conversations about the right college')]


def bg(name, active=None, end=False):
    items = ''
    for i, (k, t, s) in enumerate(DECKS):
        on = (i == active)
        op = '1' if (active is None or on) else '.38'
        items += f'''<div style="opacity:{op};margin-top:26px;padding-left:18px;border-left:6px solid {'#C8A44D' if on else 'transparent'}">
<p style="font-weight:700;letter-spacing:.2em;font-size:{20 if on else 16}px;color:#A8822A">{k}</p>
<p style="font-family:Serif;font-weight:700;font-size:{40 if on else 28}px;line-height:1.1;margin-top:4px">{t}</p>
{f'<p style="font-size:19px;color:#46505E;margin-top:6px;line-height:1.3">{s}</p>' if on else ''}</div>'''
    lead = 'Three decks. One app.' if active is None and not end else ''
    if end:
        left = f'''<p class="eb">COLLEGE RECRUITING CARD DECKS</p>
<h1 style="font-size:64px">O.W.N.<br>Your Next</h1><p class="ed">FAMILY BUNDLE</p>
<p style="font-family:Serif;font-weight:700;font-size:34px;margin-top:40px;line-height:1.2">Talk. Do. Decide.</p>
<p style="font-size:22px;color:#46505E;margin-top:14px;line-height:1.4">3 decks · 214 cards<br>Print at home or play on your phone<br>Instant digital download</p>
<div class="badge"><img src="{LOGO}">Created by a <em>former NCAA D-I &amp; D-III coach</em></div>'''
    else:
        left = f'''<p class="eb">O.W.N. YOUR NEXT · FAMILY BUNDLE</p>
{f'<p style="font-family:Serif;font-weight:700;font-size:46px;line-height:1.1;margin-top:18px">{lead}</p>' if lead else ''}
<div style="margin-top:{20 if lead else 34}px">{items}</div>
<p style="position:absolute;left:70px;bottom:70px;font-size:18px;font-weight:700;letter-spacing:.08em;color:#10243E">PRINT OR PLAY ON YOUR PHONE</p>'''
    phone = '' if end else f'<div style="position:absolute;left:{PX-12}px;top:{PY-12}px;width:{PW+24}px;height:{PH+24}px;background:#0B1628;border-radius:58px;box-shadow:0 30px 60px rgba(16,36,62,.35)"></div>'
    if end:
        phone = f'<img src="/home/claude/etsy2/final/01_hero_bundle.jpg" style="position:absolute;left:560px;top:110px;width:470px;border-radius:24px;box-shadow:0 30px 60px rgba(16,36,62,.3)">'
    html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1080px;overflow:hidden;font-family:Plex;color:#10243E;position:relative;
 background:radial-gradient(circle at 40% 50%,#FBF8F1 0,#EFE8D8 100%)}}
.l{{position:absolute;left:70px;top:90px;width:460px}}
.eb{{font-weight:700;letter-spacing:.16em;font-size:16px;color:#86671C}}
h1{{font-family:Serif;font-weight:700;line-height:1;margin-top:14px}}
.ed{{font-weight:700;letter-spacing:.2em;font-size:22px;color:#A8822A;margin-top:12px}}
.badge{{margin-top:40px;display:inline-flex;align-items:center;gap:10px;background:#10243E;color:#fff;border-radius:30px;padding:11px 20px 11px 12px;font-size:16px;font-weight:700}}
.badge img{{width:26px}} .badge em{{font-style:normal;color:#D9BC62}}
</style></head><body><div class="l">{left}</div>{phone}</body></html>'''
    p = f'{D}/{name}.html'
    open(p, 'w').write(html)
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--hide-scrollbars', '--window-size=1080,1080',
                    '--virtual-time-budget=3000', '--allow-file-access-from-files', f'--screenshot={D}/{name}.png', f'file://{p}'],
                   capture_output=True)


for n, a in [('bg_home', None), ('bg_talk', 0), ('bg_do', 1), ('bg_decide', 2)]:
    bg(n, a)
bg('bg_end', end=True)

# rounded mask for the phone screen
m = Image.new('L', (PW, PH), 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, PW - 1, PH - 1), radius=46, fill=255)
m.save(f'{D}/mask.png')

# segments: (bg, start, end) in raw seconds
SEG = [('bg_home', 0.0, 1.6), ('bg_talk', 7.8, 10.3), ('bg_do', 16.6, 18.4), ('bg_do', 19.6, 21.8), ('bg_decide', 26.6, 30.2)]
parts = []
for i, (b, s, e) in enumerate(SEG):
    out = f'{D}/seg{i}.mp4'
    fc = (f'[0:v]trim={s}:{e},setpts=PTS-STARTPTS,crop=1290:2666:0:130,scale={PW}:{PH},fps=30[v];'
          f'[2:v]format=gray,scale={PW}:{PH}[m];[v][m]alphamerge[vm];'
          f'[1:v][vm]overlay={PX}:{PY},format=yuv420p[o]')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/raw.mp4', '-loop', '1', '-i', f'{D}/{b}.png', '-i', f'{D}/mask.png',
                    '-filter_complex', fc, '-map', '[o]', '-t', str(e - s), '-r', '30', '-c:v', 'libx264', '-preset', 'veryfast',
                    '-crf', '20', '-an', out], check=True)
    parts.append(out)
end = f'{D}/seg_end.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', f'{D}/bg_end.png', '-t', '2.4', '-r', '30', '-vf', 'format=yuv420p',
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', end], check=True)
parts.append(end)
open(f'{D}/list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/list.txt', '-c:v', 'libx264', '-preset', 'veryfast',
                '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{D}/OWNYourNext_FamilyBundle_Video.mp4'], check=True)
print('done')
