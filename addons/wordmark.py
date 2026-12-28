from PIL import Image, ImageDraw, ImageFont
F='/tmp/f/'; OUT='/mnt/user-data/outputs/own-your-next/'
NAVY=(20,35,63); GOLD=(201,162,39); GOLDL=(224,190,84); WHITE=(255,255,255); GRAY=(92,107,130); LGRAY=(201,211,226)
S=3
def font(n,px): return ImageFont.truetype(F+n,int(px*S))
def spaced(d,xy,t,f,fill,track):
    x,y=xy
    for c in t: d.text((x,y),c,font=f,fill=fill); x+=d.textlength(c,font=f)+track*S
def spw(d,t,f,track): return sum(d.textlength(c,font=f) for c in t)+track*S*(len(t)-1)
shield=Image.open('/tmp/e165.png').convert('RGBA')
def stacked(name,title_c,sub_c,pw_c,dot_c,emblem):
    W,H=1900*S,520*S; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    ft=font('SerifBold.ttf',150); fs=font('SansSemiBold.ttf',40); fp=font('SansMedium.ttf',30)
    t1="O.W.N. Your Next"; tw=d.textlength(t1,font=ft)
    sub="COLLEGE RECRUITING READINESS"; sw=spw(d,sub,fs,9)
    pw="Powered by College Recruiting Standard"; pww=d.textlength(pw,font=fp)
    ex=0
    if emblem: eh=int(330*S); es=shield.resize((int(shield.width*eh/shield.height),eh),Image.LANCZOS); ex=es.width+int(60*S)
    blockw=max(tw,sw,pww); x0=(W-(blockw+ex))/2
    if emblem: im.paste(es,(int(x0),int(95*S)),es)
    x=x0+ex
    d.text((x,60*S),t1,font=ft,fill=title_c)
    # gold rule
    d.rectangle([x,int(268*S),x+tw,int(274*S)],fill=dot_c)
    spaced(d,(x,300*S),sub,fs,sub_c,9)
    d.text((x,390*S),pw,font=fp,fill=pw_c)
    bb=im.getbbox(); im=im.crop((bb[0]-40*S,bb[1]-40*S,bb[2]+40*S,bb[3]+40*S))
    im.resize((im.width//S*2,im.height//S*2),Image.LANCZOS).save(OUT+name)
def oneline(name,title_c,sub_c,dot_c):
    W,H=2200*S,200*S; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    ft=font('SerifBold.ttf',96); fs=font('SansSemiBold.ttf',34)
    t1="O.W.N. Your Next"; d.text((40*S,40*S),t1,font=ft,fill=title_c); x=40*S+d.textlength(t1,font=ft)+40*S
    d.rectangle([x,int(62*S),x+5*S,int(150*S)],fill=dot_c); x+=50*S
    spaced(d,(x,82*S),"COLLEGE RECRUITING READINESS",fs,sub_c,7)
    bb=im.getbbox(); im=im.crop((bb[0]-30*S,bb[1]-30*S,bb[2]+30*S,bb[3]+30*S))
    im.resize((im.width//S*2,im.height//S*2),Image.LANCZOS).save(OUT+name)
stacked('OWN_Your_Next_stacked_navy.png',NAVY,NAVY,GRAY,GOLD,False)
stacked('OWN_Your_Next_stacked_white.png',WHITE,GOLDL,LGRAY,GOLD,False)
stacked('OWN_Your_Next_emblem_navy.png',NAVY,NAVY,GRAY,GOLD,True)
stacked('OWN_Your_Next_emblem_white.png',WHITE,GOLDL,LGRAY,GOLD,True)
oneline('OWN_Your_Next_oneline_navy.png',NAVY,NAVY,GOLD)
oneline('OWN_Your_Next_oneline_white.png',WHITE,GOLDL,GOLD)
print('ok')
