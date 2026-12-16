"""15s Etsy videos for single O.W.N. Your Next decks from Stack's screen recordings.
Usage: deckvid.py <config name>. Crops off the Family Bundle header + deck tabs so only the single deck shows."""
import subprocess, sys, os
from PIL import Image, ImageDraw

D = '/home/claude/vid2'
LOGO = 'data:image/png;base64,' + open('/home/claude/logo_b64.txt').read().strip()
F = 'file:///home/claude/fonts/'

CFG = {
    'parent': dict(
        raw=f'{D}/raw.mp4', crop_top=512, edition='PARENT EDITION', lead='81 conversations.<br>One deck.',
        steps=[('FLIP', 'Flip a card', 'A real question for parent and athlete'),
               ('TALK', 'Talk it through', 'Tap "We talked about it" and keep going'),
               ('TRACK', 'Track what you\'ve played', 'Progress by Part, saved on your phone')],
        segs=[(None, 3.0, 4.8), (0, 9.6, 13.6), (1, 16.0, 17.8), (1, 21.0, 24.0), (2, 31.6, 33.8)],
        end_img='/home/claude/etsy2/final/01_hero_parent_people.jpg', end_line='81 cards · Parent Edition',
        out='OWNYourNext_ParentEdition_Video.mp4'),
}


def bg(c, name, active=None, end=False):
    items = ''
    for i, (k, t, s) in enumerate(c['steps']):
        on = (i == active)
        op = '1' if (active is None or on) else '.38'
        items += f'''<div style="opacity:{op};margin-top:30px;padding-left:20px;border-left:7px solid {'#C8A44D' if on else 'transparent'}">
<p style="font-weight:700;letter-spacing:.2em;font-size:{20 if on else 16}px;color:#A8822A">{k}</p>
<p style="font-family:Serif;font-weight:700;font-size:{46 if on else 32}px;line-height:1.08;margin-top:4px">{t}</p>
{f'<p style="font-size:22px;color:#46505E;margin-top:8px;line-height:1.3">{s}</p>' if on else ''}</div>'''
    if end:
        left = f'''<p class="eb">COLLEGE RECRUITING CONVERSATION CARDS</p>
<h1 style="font-size:62px">O.W.N.<br>Your Next</h1><p class="ed">{c['edition']}</p>
<div style="margin-top:34px"><span class="pp">Printable cards</span><span class="pp">Phone version</span></div>
<p style="font-size:22px;color:#46505E;margin-top:22px;line-height:1.4">{c['end_line']}<br>Instant digital download</p>
<div class="badge"><img src="{LOGO}">Created by a <em>former NCAA D-I &amp; D-III coach</em></div>'''
        right = f'<img src="{c["end_img"]}" style="position:absolute;left:560px;top:110px;width:470px;border-radius:24px;box-shadow:0 30px 60px rgba(16,36,62,.3)">'
        foot = ''
    else:
        lead = f'<p style="font-family:Serif;font-weight:700;font-size:54px;line-height:1.05;margin-top:20px">{c["lead"]}</p>' if active is None else ''
        left = f'<p class="eb">O.W.N. YOUR NEXT · {c["edition"]}</p>{lead}<div style="margin-top:{18 if active is None else 30}px">{items}</div>'
        right = f'<div style="position:absolute;left:{PX-12}px;top:{PY-12}px;width:{PW+24}px;height:{PH+24}px;background:#0B1628;border-radius:52px;box-shadow:0 30px 60px rgba(16,36,62,.35)"></div>'
        foot = '<p style="position:absolute;left:70px;bottom:80px;font-size:19px;font-weight:700;letter-spacing:.1em;color:#10243E">PRINTABLE CARDS · PHONE VERSION</p>'
    html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Plex;src:url({F}IBMPlexSans-Regular.ttf)}}
@font-face{{font-family:Plex;font-weight:700;src:url({F}IBMPlexSans-Bold.ttf)}}
@font-face{{font-family:Serif;font-weight:700;src:url({F}IBMPlexSerif-Bold.ttf)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1080px;overflow:hidden;font-family:Plex;color:#10243E;position:relative;
 background:radial-gradient(circle at 40% 50%,#FBF8F1 0,#EFE8D8 100%)}}
.l{{position:absolute;left:70px;top:110px;width:470px}}
.eb{{font-weight:700;letter-spacing:.16em;font-size:17px;color:#86671C}}
h1{{font-family:Serif;font-weight:700;line-height:1;margin-top:14px}}
.ed{{font-weight:700;letter-spacing:.2em;font-size:22px;color:#A8822A;margin-top:12px}}
.pp{{display:inline-block;background:#10243E;color:#fff;font-weight:700;font-size:18px;padding:9px 18px;border-radius:22px;margin-right:8px}}
.badge{{margin-top:30px;display:inline-flex;align-items:center;gap:10px;background:#10243E;color:#fff;border-radius:30px;padding:11px 20px 11px 12px;font-size:16px;font-weight:700}}
.badge img{{width:26px}} .badge em{{font-style:normal;color:#D9BC62}}
</style></head><body><div class="l">{left}</div>{foot}{right}</body></html>'''
    p = f'{D}/{name}.html'
    open(p, 'w').write(html)
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--hide-scrollbars', '--window-size=1080,1080',
                    '--virtual-time-budget=3000', '--allow-file-access-from-files', f'--screenshot={D}/{name}.png', f'file://{p}'],
                   capture_output=True)


key = sys.argv[1]
c = CFG[key]
src_w, src_h = 1290, 2796
ch = src_h - c['crop_top']
PW = 452
PH = round(PW * ch / src_w) // 2 * 2
PX, PY = 576, (1080 - PH) // 2

for n, a in [('home', None), ('s0', 0), ('s1', 1), ('s2', 2)]:
    bg(c, f'{key}_bg_{n}', a)
bg(c, f'{key}_bg_end', end=True)
m = Image.new('L', (PW, PH), 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, PW - 1, PH - 1), radius=42, fill=255)
m.save(f'{D}/{key}_mask.png')

parts = []
for i, (a, s, e) in enumerate(c['segs']):
    b = f'{D}/{key}_bg_{"home" if a is None else "s%d" % a}.png'
    out = f'{D}/{key}_seg{i}.mp4'
    fc = (f'[0:v]trim={s}:{e},setpts=PTS-STARTPTS,crop={src_w}:{ch}:0:{c["crop_top"]},scale={PW}:{PH},fps=30[v];'
          f'[2:v]format=gray,scale={PW}:{PH}[m];[v][m]alphamerge[vm];[1:v][vm]overlay={PX}:{PY},format=yuv420p[o]')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', c['raw'], '-loop', '1', '-i', b, '-i', f'{D}/{key}_mask.png',
                    '-filter_complex', fc, '-map', '[o]', '-t', str(round(e - s, 2)), '-r', '30', '-c:v', 'libx264',
                    '-preset', 'veryfast', '-crf', '17', '-an', out], check=True)
    parts.append(out)
end = f'{D}/{key}_seg_end.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', f'{D}/{key}_bg_end.png', '-t', '2.4', '-r', '30',
                '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', end], check=True)
parts.append(end)
open(f'{D}/{key}_list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/{key}_list.txt', '-c', 'copy',
                '-movflags', '+faststart', '-an', f'{D}/{c["out"]}'], check=True)
print('done', c['out'])
