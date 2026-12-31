"""Insert Skill Builder cards into each lesson: a 'Skill Builders' block at the end of Learn,
and a pointer list under the Step checklist in Overview. Idempotent.
Usage: python3 build_skills.py <hub repo root> [step ...]"""
import sys, os, html, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from skills_data import SKILLS

E = lambda t: html.escape(t, quote=True)

CSS = '''<style>
.sb{background:#fff;border:1px solid var(--line);border-top:4px solid var(--gold);border-radius:12px;padding:18px 18px 16px;margin:14px 0 18px;scroll-margin-top:60px}
.sb .sbtop{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
.sb .sbk{font-size:12px;font-weight:700;letter-spacing:.13em;color:var(--gold-ink);margin:0 0 4px}
.sb h3{font-family:'IBM Plex Serif',Georgia,serif;font-size:21px;margin:0 0 4px;color:var(--navy)}
.sb .sbsub{margin:0;color:var(--body);font-size:15px;line-height:1.5}
.sb .sbtime{font-size:12.5px;border:1px solid var(--line);border-radius:20px;padding:4px 10px;color:var(--body);white-space:nowrap}
.sb details{margin-top:12px}
.sb summary{cursor:pointer;list-style:none;display:inline-block;background:var(--navy);color:#fff;font-weight:600;font-size:15px;padding:11px 16px;border-radius:999px}
.sb summary::-webkit-details-marker{display:none}
.sb details[open] summary{background:#fff;color:var(--navy);border:1px solid var(--line)}
.sb .sbstep{margin:18px 0 0}
.sb .sbstep h4{font-size:16px;margin:0 0 6px;color:var(--navy)}
.sb .sbstep h4 span{display:inline-block;width:24px;height:24px;border-radius:12px;background:var(--navy);color:#fff;text-align:center;line-height:24px;font-size:13px;margin-right:8px}
.sb p,.sb li{color:var(--body);font-size:15px;line-height:1.55}
.sb ul,.sb ol{margin:4px 0 0;padding-left:20px}
.sb ol li{margin:6px 0}.sb ol li b{color:var(--navy)}
.sb .mail{border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:8px;padding:4px 14px}
.sb .part2{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed var(--line)}
.sb .part2:last-child{border-bottom:0}
.sb .lbl{flex:0 0 110px;font-size:11.5px;font-weight:700;letter-spacing:.06em;color:var(--gold-ink);padding-top:3px}
.sb .part2 p{margin:0;color:var(--navy)}
@media (max-width:520px){.sb .part2{flex-direction:column;gap:2px}.sb .lbl{flex:none}}
.sb .chk label{display:flex;gap:10px;align-items:flex-start;padding:5px 0;font-size:15px;color:var(--body);cursor:pointer}
.sb .chk input{margin-top:4px;width:18px;height:18px;flex:0 0 auto}
.sb .sbq{border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:10px 0}
.sb .sbq p.st{margin:0 0 8px;color:var(--navy);font-weight:600}
.sb .sbq button{font:inherit;font-size:14px;font-weight:600;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--navy);cursor:pointer;margin-right:6px;min-height:40px}
.sb .sbq button[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}
.sb .sbq .ans{margin:8px 0 0}
.sb .do{background:var(--cream);border-radius:10px;padding:14px 16px;margin-top:18px}
.sb .do .btn{margin-top:8px}
.sb .done{margin-top:12px;font-weight:600;color:var(--gold-ink)}
.sbptr a{display:block;padding:7px 0;border-bottom:1px solid var(--line);text-decoration:none;font-weight:600}
.sbptr a:last-child{border-bottom:0}
</style>'''

SCRIPT = '''<script>(function(){var K='crs:skills:v1';function ld(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function rec(id){var d=ld();d[id]=d[id]||{checks:{},quiz:{}};d[id].checks=d[id].checks||{};d[id].quiz=d[id].quiz||{};return d}
var today=function(){return new Date().toISOString().slice(0,10)};
document.querySelectorAll('.sb[data-sk]').forEach(function(card){var id=card.dataset.sk,det=card.querySelector('details'),out=card.querySelector('.done'),bx=card.querySelectorAll('.chk input'),qs=card.querySelectorAll('.sbq');
var me=rec(id)[id];
function paint(){var n=0;bx.forEach(function(b){if(b.checked)n++});var qd=0;qs.forEach(function(q){if(q.dataset.got)qd++});
var msg='';if(qs.length&&qd<qs.length)msg=qd+' of '+qs.length+' sorted.';
if(bx.length)msg=(n===bx.length?'All checked. Now do it for real.':(n?n+' of '+bx.length+' checked.':''))+(msg?' '+msg:'');out.textContent=msg.trim();}
bx.forEach(function(b){b.checked=!!me.checks[b.dataset.sbk];b.addEventListener('change',function(){var d=rec(id);d[id].checks[b.dataset.sbk]=b.checked;d[id].seen=d[id].seen||today();sv(d);paint();});});
qs.forEach(function(q){var key=q.dataset.sbk,myth=q.dataset.myth==='1',ans=q.querySelector('.ans');
function show(pick){q.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===pick?'true':'false')});var ok=(pick==='myth')===myth;ans.innerHTML='<b>'+(ok?'Right. ':'Not quite. ')+(myth?'Myth.':'Fact.')+'</b> '+ans.dataset.x;ans.hidden=false;q.dataset.got='1';}
if(me.quiz[key])show(me.quiz[key]);
q.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var d=rec(id);d[id].quiz[key]=b.dataset.v;d[id].seen=d[id].seen||today();sv(d);show(b.dataset.v);paint();});});});
det.addEventListener('toggle',function(){if(det.open){var d=rec(id);d[id].seen=d[id].seen||today();sv(d);}});
function hs(){if(location.hash==='#sk-'+id)det.open=true}hs();window.addEventListener('hashchange',hs);paint();});})();</script>'''


def card(n, sk):
    kind = sk.get('kind') or f'STEP {n}'
    parts, i = [], 1
    def step(title, body):
        nonlocal i
        parts.append(f'<div class="sbstep"><h4><span>{i}</span>{E(title)}</h4>{body}</div>'); i += 1
    step('Why it matters', f'<p>{E(sk["why"])}</p>')
    if 'model' in sk:
        mt, intro, rows, *after = sk['model']
        body = f'<p>{E(intro)}</p><div class="mail">' + ''.join(
            f'<div class="part2"><span class="lbl">{E(a)}</span><p>{E(b)}</p></div>' for a, b in rows) + '</div>'
        if after: body += f'<p style="margin-top:8px">{E(after[0])}</p>'
        step(mt, body)
    if 'howto' in sk:
        step('How to do it', '<ol>' + ''.join(f'<li><b>{E(a)}.</b> {E(b)}</li>' for a, b in sk['howto']) + '</ol>')
    if 'quiz' in sk:
        qh = ''.join(
            f'<div class="sbq" data-sbk="q{k}" data-myth="{1 if m else 0}"><p class="st">“{E(st)}”</p>'
            f'<button type="button" data-v="fact" aria-pressed="false">Fact</button><button type="button" data-v="myth" aria-pressed="false">Myth</button>'
            f'<p class="ans" hidden data-x="{E(x)}" aria-live="polite"></p></div>'
            for k, (st, m, x) in enumerate(sk['quiz']))
        step('Fact or myth?', '<p>Tap your answer for each one.</p>' + qh)
    if 'check' in sk:
        step('Check yourself', '<div class="chk">' + ''.join(
            f'<label><input type="checkbox" data-sbk="c{k}"> {E(c)}</label>' for k, c in enumerate(sk['check'])) + '</div>')
    if 'avoid' in sk:
        step('Avoid these', '<ul>' + ''.join(f'<li><b>{E(a)}</b> {E(b)}</li>' for a, b in sk['avoid']) + '</ul>')
    lab, href = sk['tool']
    ext = '' if href.startswith('../../index.html') else ''
    do = (f'<div class="do"><p style="margin:0;color:var(--navy)"><b>Do it now.</b> {E(sk["doit"])}</p>'
          f'<a class="btn" href="{href}" target="_blank" rel="noopener noreferrer">{E(lab)}</a><p class="done" aria-live="polite"></p></div>')
    return (f'<div class="sb" id="sk-{sk["id"]}" data-sk="{sk["id"]}"><div class="sbtop"><div><p class="sbk">SKILL BUILDER · {E(kind)}</p>'
            f'<h3>{E(sk["title"])}</h3><p class="sbsub">{E(sk["sub"])}</p></div><span class="sbtime">{E(sk["time"])}</span></div>'
            f'<details><summary>Start the skill builder</summary>{"".join(parts)}{do}</details></div>')


def block(n):
    sks = SKILLS[n]
    lead = 'Short, hands-on lessons that turn this Step into one real action.'
    return ('<!--SKILLBUILDER-->\n' + CSS +
            '<div style="margin-top:34px"><p class="eyebrow">PRACTICE THE SKILL</p><h2>Skill Builders</h2>'
            f'<p class="lead">{lead}</p></div>' + ''.join(card(n, s) for s in sks) + SCRIPT + '\n<!--/SKILLBUILDER-->\n')


def pointer(n):
    sks = SKILLS[n]
    links = ''.join(f'<a href="#sk-{s["id"]}">{E(s["title"])} →</a>' for s in sks)
    word = 'SKILL BUILDER' if len(sks) == 1 else f'{len(sks)} SKILL BUILDERS'
    return (f'<!--SBPOINTER--><div class="card sbptr" style="margin:0 0 18px;border-top:4px solid var(--gold)">'
            f'<p class="eyebrow" style="margin:0 0 4px;color:var(--gold-ink)">{word} · IN LEARN</p>{links}</div><!--/SBPOINTER-->\n')


def strip(s, a_, b_):
    while a_ in s:
        a = s.index(a_); b = s.index(b_, a) + len(b_)
        if s[b:b + 1] == '\n': b += 1
        s = s[:a] + s[b:]
    return s


def apply(root, n):
    f = os.path.join(root, f'lessons/lesson{n}/index.html')
    s = open(f).read()
    s = strip(s, '<!--SKILLBUILDER-->', '<!--/SKILLBUILDER-->')
    s = strip(s, '<!--SBPOINTER-->', '<!--/SBPOINTER-->')
    learn_end = '<p class="no-print" style="margin:22px 0 0"><a class="btn" href="#toolkit">Next: the workbook →</a></p>\n</section>'
    anchor = '<p class="eyebrow">START HERE</p>'
    assert s.count(learn_end) == 1 and s.count(anchor) == 1, f
    s = s.replace(learn_end, block(n) + learn_end).replace(anchor, pointer(n) + anchor)
    open(f, 'w').write(s)
    return len(SKILLS[n])


if __name__ == '__main__':
    root = sys.argv[1]
    steps = [int(x) for x in sys.argv[2:]] or sorted(SKILLS)
    total = sum(apply(root, n) for n in steps)
    print('steps', steps, 'cards', total)
