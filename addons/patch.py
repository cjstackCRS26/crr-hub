import sys
JS=open('/home/claude/welcome/welcome.js',encoding='utf-8').read()
OLD='d.default.createElement("div",{className:"card"},d.default.createElement("h2",null,"Put the hub on your home screen")'
CARD='d.default.createElement("div",{className:"card"},d.default.createElement("h2",null,"Your welcome letter"),d.default.createElement("p",{className:"n"},"A note from Coach Stack to start your recruiting journey. Share it with your family too."),d.default.createElement("button",{type:"button",className:"btn sm",onClick:()=>{window.crsWelcome&&window.crsWelcome()}},"Read your welcome letter")),'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    if 'crs:welcome:v1' in s: print(f,'already'); continue
    assert s.count(OLD)==1, f
    s=s.replace(OLD,CARD+OLD,1)
    i=s.rindex('</body>'); s=s[:i]+'<script>'+JS+'</script>\n'+s[i:]
    open(f,'w',encoding='utf-8').write(s); print(f,'patched')
