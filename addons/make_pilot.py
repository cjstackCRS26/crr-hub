"""Make a new sample pilot hub by copying the Walkersville hub and swapping the school name, colors and mark.
Usage: python3 make_pilot.py  (edits /home/claude/pilot-hubs)"""
import os, re, shutil
from PIL import Image, ImageDraw, ImageFont
ROOT='/home/claude/pilot-hubs'; SRC='walkersville'
SRC_NAME='Walkersville High School'
# Walkersville's ten palette slots (by role), in the order below
SRC_PAL=['#0B3D91','#1C4FA8','#3A66B5','#C9D6EE','#071F4A','#F5C518','#7A5E00','#FFF7D9','#FBE08A','#FDEFB5']
SCHOOLS=[
 dict(slug='springdale', name='Springdale Preparatory School', init='SPS', label='SPRINGDALE',
      pal=['#6B1E2E','#82303F','#9C4A59','#EBD3D8','#3A0E17','#E9B42C','#7A5E00','#FFF7D9','#FBE08A','#FDEFB5']),
 dict(slug='seneca-valley', name='Seneca Valley High School', init='SVHS', label='SENECA VALLEY',
      pal=['#1F5A32','#2B6E40','#4F8C5F','#CFE4D5','#0F3019','#F2B830','#7A5E00','#FFF7D9','#FBE08A','#FDEFB5']),
]
def mark(path,init,label,P,A):
    S=4; W=600*S; im=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.ellipse([0,0,W-1,W-1],fill=A); m=int(W*.045); d.ellipse([m,m,W-m,W-m],fill=P)
    r=int(W*.085); d.ellipse([r,r,W-r,W-r],outline=A,width=int(W*.006))
    fs=int(W*(.31 if len(init)<=3 else .245)); f=ImageFont.truetype('/tmp/f/SerifBold.ttf',fs)
    bb=d.textbbox((0,0),init,font=f); d.text(((W-(bb[2]-bb[0]))/2-bb[0],W*.5-(bb[3]-bb[1])/2-bb[1]-W*.03),init,font=f,fill='white')
    f2=ImageFont.truetype('/tmp/f/SansBold.ttf',int(W*.064)); sp=int(W*.01)
    ws=[d.textlength(c,font=f2) for c in label]; tw=sum(ws)+sp*(len(label)-1); x=(W-tw)/2; y=W*.635
    for c,w in zip(label,ws): d.text((x,y),c,font=f2,fill=A); x+=w+sp
    im.resize((600,600),Image.LANCZOS).save(path)
for s in SCHOOLS:
    dst=os.path.join(ROOT,s['slug']); shutil.rmtree(dst,ignore_errors=True); shutil.copytree(os.path.join(ROOT,SRC),dst)
    reps=[(SRC_NAME,s['name']),(SRC_NAME.upper(),s['name'].upper()),(SRC_NAME.replace(' ','%20'),s['name'].replace(' ','%20'))]
    for dp,_,fs in os.walk(dst):
        for fn in fs:
            if not fn.endswith(('.html','.css','.js','.json','.webmanifest','.svg')): continue
            p=os.path.join(dp,fn); t=open(p,encoding='utf-8').read(); o=t
            for a,b in reps: t=t.replace(a,b)
            for a,b in zip(SRC_PAL,s['pal']): t=re.sub(re.escape(a),b,t,flags=re.I)
            if t!=o: open(p,'w',encoding='utf-8').write(t)
    mark(os.path.join(dst,'mark.png'),s['init'],s['label'],s['pal'][0],s['pal'][5])
    import base64
    old=base64.b64encode(open(os.path.join(ROOT,SRC,'mark.png'),'rb').read()).decode(); new=base64.b64encode(open(os.path.join(dst,'mark.png'),'rb').read()).decode()
    for dp,_,fs in os.walk(dst):
        for fn in fs:
            if fn.endswith('.html'):
                p=os.path.join(dp,fn); t=open(p,encoding='utf-8').read()
                if old in t: open(p,'w',encoding='utf-8').write(t.replace(old,new))
    print('made',s['slug'])
# landing page cards
L=os.path.join(ROOT,'index.html'); t=open(L,encoding='utf-8').read()
for s in SCHOOLS:
    if f'href="{s["slug"]}/index.html"' in t: continue
    card=f'<a class="c" href="{s["slug"]}/index.html" style="border-top:6px solid {s["pal"][0]}"><img src="{s["slug"]}/mark.png" alt=""><b>{s["name"]}</b><span>Open the sample hub →</span></a>'
    i=t.index('</div><h2 style="text-align:center;font-family:Georgia,serif;margin:10px 0 0">Partners'); t=t[:i]+card+t[i:]
open(L,'w',encoding='utf-8').write(t); print('landing updated')
