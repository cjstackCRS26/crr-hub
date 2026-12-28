"""O.W.N. Your Next · Counselor's Toolkit: one content file, one page per school.
python3 build.py  -> writes tools/counselors/index.html (and tools/schooldeck/) into each listed hub repo."""
import os, re, shutil, html
HERE = os.path.dirname(os.path.abspath(__file__))
CONTENT = open(os.path.join(HERE, 'content.html'), encoding='utf-8').read()
DECK = os.path.join(HERE, 'schooldeck.html')   # School Edition deck (from its Claude artifact)

SCHOOLS = [
  dict(repo='/home/claude/crr-hub', school='College Recruiting Standard', hub='CRR Hub',
       primary='#10243E', deep='#0A1828', accent='#C8A44D', accent_text='#7A5E00', tint='#F4EEDD'),
  dict(repo='/home/claude/catoctin-hub', school='Catoctin High School', hub='Catoctin hub',
       primary='#32264C', deep='#211933', accent='#8FCDE3', accent_text='#2A7896', tint='#E6F3F8'),
]

TEMPLATE = r'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>O.W.N. Your Next · Counselor's Toolkit · {{SCHOOL}}</title><meta name="theme-color" content="{{P}}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap" rel="stylesheet">
<style>
:root{--p:{{P}};--deep:{{D}};--a:{{A}};--at:{{AT}};--tint:{{T}};--ink:#1C2A40;--mute:#5C6B82;--line:#D5DBE5;--chalk:#F5F5F2}
*{box-sizing:border-box}body{margin:0;font-family:"IBM Plex Sans",-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--chalk);font-size:16px;line-height:1.6}
header{background:var(--p);color:#fff;padding:26px 20px 22px;border-bottom:5px solid var(--a)}
.hw{max-width:980px;margin:0 auto}.kick{font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--a);margin:0}
header h1{font-family:"IBM Plex Serif",Georgia,serif;font-size:32px;line-height:1.15;margin:6px 0 4px}
header .sub{margin:0;color:#DCE4EF;font-size:15px}header .sub b{color:#fff}
nav{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--line);overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch}
nav .nw{max-width:980px;margin:0 auto;padding:0 12px;display:flex;gap:2px}
nav a{display:inline-block;padding:13px 12px 11px;font-weight:600;font-size:14px;color:var(--mute);text-decoration:none;border-bottom:3px solid transparent}
nav a.on{color:var(--p);border-bottom-color:var(--a)}nav a:focus-visible{outline:3px solid var(--a);outline-offset:-3px}
main{max-width:980px;margin:0 auto;padding:22px 18px 40px}
.pane{display:none}.pane.on{display:block}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--at);margin:4px 0 2px}
h2{font-family:"IBM Plex Serif",Georgia,serif;color:var(--p);font-size:24px;line-height:1.25;margin:26px 0 10px}.pane>h2:nth-of-type(1){margin-top:4px}
h3{font-size:16px;margin:0 0 6px;color:var(--p)}
.lead{font-size:17.5px;margin:0 0 16px}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 18px}
.card ul{margin:0;padding-left:20px}.card li{margin:0 0 6px}.card p{margin:0}
.card.good{border-top:4px solid #2F7A4A}.card.stop{border-top:4px solid #A33A3A}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 14px}
.grid4 .card{border-top:4px solid var(--a)}
@media(max-width:760px){.two{grid-template-columns:1fr}.grid4{grid-template-columns:1fr 1fr}header h1{font-size:26px}}
@media(max-width:420px){.grid4{grid-template-columns:1fr}}
ol.ten li,ol li,ul li{margin:0 0 8px}
.tw{overflow-x:auto;margin:0 0 14px;border:1px solid var(--line);border-radius:10px;background:#fff}
table{border-collapse:collapse;width:100%;font-size:15px}th{background:var(--tint);color:var(--p);text-align:left;font-weight:700;padding:10px 12px;font-size:13.5px}
td{padding:10px 12px;border-top:1px solid var(--line);vertical-align:top}table.num td:not(:first-child),table.num th:not(:first-child){text-align:center}
.note{background:var(--tint);border-left:4px solid var(--a);border-radius:0;padding:12px 14px;margin:14px 0}.note.warn{background:#FBF1E6;border-left-color:#B86A1C}
.formula{font-size:18px;background:#fff;border:1px dashed var(--a);border-radius:10px;padding:14px;text-align:center}
.btn{display:inline-block;background:var(--p);color:#fff;font-weight:700;text-decoration:none;padding:12px 18px;border-radius:8px;margin:4px 0}.btn:focus-visible{outline:3px solid var(--a);outline-offset:2px}
.grade{background:#fff;border:1px solid var(--line);border-radius:10px;margin:0 0 14px;overflow:hidden}.grade p{margin:0;padding:8px 18px}.grade p:last-child{padding-bottom:16px}
.gh{background:var(--p);color:#fff;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px}.gh span{background:var(--a);color:var(--deep);font-weight:700;font-size:13px;border-radius:20px;padding:2px 10px}.gh b{font-size:17px}.gh em{font-style:normal;color:#DCE4EF;font-size:14px}
ul.checks{list-style:none;padding:0}ul.checks li{padding-left:28px;position:relative}ul.checks li:before{content:"✓";position:absolute;left:4px;color:#2F7A4A;font-weight:700}
.pager{display:flex;justify-content:space-between;gap:10px;margin-top:26px;border-top:1px solid var(--line);padding-top:16px}.pager a{color:var(--p);font-weight:700;text-decoration:none}
.tools{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin:-6px 0 8px}.tools button{font:inherit;font-size:14px;background:none;border:1px solid var(--line);border-radius:6px;padding:6px 10px;color:var(--p);cursor:pointer}
footer{text-align:center;color:var(--mute);font-size:13px;padding:20px 16px 34px}
@media print{nav,.tools,.pager,.btn{display:none!important}.pane{display:block!important;break-before:page}.pane:first-of-type{break-before:auto}body{background:#fff}header{border-bottom-width:3px}.tw{overflow:visible}}
</style></head><body>
<header><div class="hw"><p class="kick">COLLEGE RECRUITING READINESS</p><h1>O.W.N. Your Next · Counselor's Toolkit</h1><p class="sub"><b>{{SCHOOL_LINE}}</b> · How to support student-athletes, even if you're new to college athletics</p></div></header>
<nav aria-label="Toolkit sections"><div class="nw" id="navw"></div></nav>
<main><div class="tools"><button type="button" onclick="window.print()">Print the whole toolkit</button></div>
{{CONTENT}}
</main>
<footer>O.W.N. Your Next · College Recruiting Readiness · Powered by College Recruiting Standard</footer>
<script>(function(){
var panes=[].slice.call(document.querySelectorAll('.pane')),nav=document.getElementById('navw');
panes.forEach(function(p,i){var a=document.createElement('a');a.href='#'+p.id;a.textContent=p.dataset.label;a.id='n-'+p.id;nav.appendChild(a);
  var pg=document.createElement('div');pg.className='pager';var prev=panes[i-1],next=panes[i+1];
  pg.innerHTML=(prev?'<a href="#'+prev.id+'">← '+prev.dataset.label+'</a>':'<span></span>')+(next?'<a href="#'+next.id+'">'+next.dataset.label+' →</a>':'<span></span>');p.appendChild(pg);});
function show(){var id=(location.hash||'#'+panes[0].id).slice(1);if(!document.getElementById(id)||!document.getElementById(id).classList.contains('pane'))id=panes[0].id;
  panes.forEach(function(p){p.classList.toggle('on',p.id===id)});[].forEach.call(nav.children,function(a){var on=a.id==='n-'+id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','page');try{a.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}else a.removeAttribute('aria-current')});}
window.addEventListener('hashchange',function(){show();window.scrollTo(0,0)});show();
})();</script>
</body></html>'''

def build(s):
    page = TEMPLATE
    content = CONTENT.replace('{{HUB}}', s['hub']).replace('{{HUBLINK}}', '../../index.html').replace('{{DECKLINK}}', '../schooldeck/index.html')
    line = s['school'] if s['school'] != 'College Recruiting Standard' else 'College Recruiting Standard edition'
    for k, v in [('{{CONTENT}}', content), ('{{SCHOOL_LINE}}', html.escape(line)), ('{{SCHOOL}}', html.escape(s['school'])),
                 ('{{P}}', s['primary']), ('{{D}}', s['deep']), ('{{AT}}', s['accent_text']), ('{{A}}', s['accent']), ('{{T}}', s['tint'])]:
        page = page.replace(k, v)
    assert '{{' not in page, re.findall(r'\{\{\w+\}\}', page)
    out = os.path.join(s['repo'], 'tools', 'counselors'); os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page)
    d = os.path.join(s['repo'], 'tools', 'schooldeck'); os.makedirs(d, exist_ok=True); shutil.copy(DECK, os.path.join(d, 'index.html'))
    print('built', out)

if __name__ == '__main__':
    import sys
    only = sys.argv[1:]
    for s in SCHOOLS:
        if not only or os.path.basename(s['repo']) in only: build(s)
