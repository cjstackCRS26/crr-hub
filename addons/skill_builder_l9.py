"""Insert the Step 9 Skill Builder card (coach intro email) into a Lesson 9 page."""
import sys
CARD = r'''<!--SKILLBUILDER-->
<style>
.sb{background:#fff;border:1px solid var(--line);border-top:4px solid var(--gold);border-radius:12px;padding:18px 18px 16px;margin:16px 0 22px}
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
.sb ul{margin:4px 0 0;padding-left:20px}
.sb .mail{border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:8px}
.sb .mail .subj{background:var(--paper);padding:10px 14px;font-size:14px;border-bottom:1px solid var(--line);color:var(--navy)}
.sb .mail .bd{padding:6px 14px 12px}
.sb .part2{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed var(--line)}
.sb .part2:last-child{border-bottom:0}
.sb .lbl{flex:0 0 92px;font-size:11.5px;font-weight:700;letter-spacing:.06em;color:var(--gold-ink);padding-top:3px}
.sb .part2 p{margin:0;color:var(--navy)}
@media (max-width:520px){.sb .part2{flex-direction:column;gap:2px}.sb .lbl{flex:none}}
.sb .chk label{display:flex;gap:10px;align-items:flex-start;padding:5px 0;font-size:15px;color:var(--body);cursor:pointer}
.sb .chk input{margin-top:4px;width:18px;height:18px;flex:0 0 auto}
.sb .bad li{margin:3px 0}
.sb .do{background:var(--cream);border-radius:10px;padding:14px 16px;margin-top:18px}
.sb .do .btn{margin-top:8px}
.sb .done{margin-top:12px;font-weight:600}
</style>
<div class="sbwrap" style="margin-top:34px"><p class="eyebrow">PRACTICE THE SKILL</p><h2>Skill Builders</h2><p class="lead">Short, hands-on lessons that turn this Step into one real action.</p></div>
<div class="sb" id="skill-intro-email" style="scroll-margin-top:60px">
<div class="sbtop"><div><p class="sbk">SKILL BUILDER · STEP 9</p><h3>Write your intro email to a college coach</h3>
<p class="sbsub">One skill, one action: a first email a coach will actually read.</p></div><span class="sbtime">About 5 min to learn · 20 to write</span></div>
<details id="sbdet"><summary>Start the skill builder</summary>

<div class="sbstep"><h4><span>1</span>Why it matters</h4>
<p>A coach often meets you in your inbox before they ever see you play. A short, specific email tells them you're organized, you did your homework and you can speak for yourself.</p></div>

<div class="sbstep"><h4><span>2</span>What good looks like</h4>
<p>A model email, with each part labeled. The student, club and college are made up. Use the shape, not the words.</p>
<div class="mail"><div class="subj"><b>Subject:</b> 2028 Center Mid · Harbor City FC U17 · Spring Classic, Mar 14–16</div>
<div class="bd">
<div class="part2"><span class="lbl">GREETING</span><p>Dear Coach Ramirez,</p></div>
<div class="part2"><span class="lbl">WHO YOU ARE</span><p>My name is Jordan Ellis, a 2028 center midfielder at Ridgeview High School and with Harbor City FC's U17 team.</p></div>
<div class="part2"><span class="lbl">WHY THIS PROGRAM</span><p>I watched your win over Bayview this fall, and the way your midfield builds out of the back under pressure is how I like to play. Kestrel Valley's exercise science program is also exactly what I want to study.</p></div>
<div class="part2"><span class="lbl">WHAT YOU BRING</span><p>I'm a two-way midfielder who likes to set the tempo, and I carry a 3.7 GPA with all core courses on track.</p></div>
<div class="part2"><span class="lbl">LINKS + SCHEDULE</span><p>My highlight video and profile are below. I'll be at the Spring Classic in Richmond, March 14–16, field 6 on Saturday.</p></div>
<div class="part2"><span class="lbl">ONE QUESTION</span><p>What do you look for most in a center midfielder in your system?</p></div>
<div class="part2"><span class="lbl">SIGN-OFF</span><p>Thank you for your time,<br>Jordan Ellis · 2028 · CM · Ridgeview HS · Harbor City FC U17<br>Video link · Profile link · jordan.ellis@email.com</p></div>
</div></div>
<p style="margin-top:8px">About 130 words. Everything a coach needs, nothing they have to scroll past.</p></div>

<div class="sbstep"><h4><span>3</span>Check your draft</h4>
<div class="chk" id="sbchk">
<label><input type="checkbox" data-sb="subj"> My subject line has my grad year, position, team and something specific.</label>
<label><input type="checkbox" data-sb="why"> My "why this program" line could only be sent to this school.</label>
<label><input type="checkbox" data-sb="acad"> I mention my academics, not only my sport.</label>
<label><input type="checkbox" data-sb="links"> My video, profile and schedule are linked and work.</label>
<label><input type="checkbox" data-sb="q"> I end with one question the coach can answer.</label>
<label><input type="checkbox" data-sb="len"> It's 120 to 200 words, and I wrote it myself.</label>
</div></div>

<div class="sbstep"><h4><span>4</span>Avoid these</h4>
<ul class="bad">
<li><b>"Dear Coach, I am very interested in your program."</b> Coaches spot a copy-and-paste in one line.</li>
<li><b>A parent writing or sending it.</b> Coaches recruit you, so they want your voice.</li>
<li><b>The same email to 40 schools.</b> Five personal emails beat fifty generic ones.</li>
<li><b>No video or schedule.</b> Give them a way to see you.</li>
<li><b>The wrong coach's name.</b> Check the staff page before you hit send.</li>
</ul></div>

<div class="do"><p style="margin:0;color:var(--navy)"><b>Do it now.</b> Pick one school on your list. Draft your email in the Communication Lab, which checks each part and your length. Have a parent or coach read it, then send it and log it.</p>
<a class="btn" href="../../tools/lab/index.html" target="_blank" rel="noopener noreferrer">Open the Communication Lab</a>
<p class="done" id="sbdone" style="color:var(--gold-ink)"></p></div>
</details>
</div>
<script>(function(){var K='crs:skills:v1';function ld(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
var d=ld(),me=(d['s09-intro-email']=d['s09-intro-email']||{checks:{}}),bx=document.querySelectorAll('#sbchk input'),out=document.getElementById('sbdone');
function paint(){var n=0;bx.forEach(function(b){if(b.checked)n++});out.textContent=n===bx.length?'Draft checked. Send it, then log it in your Communication Log.':(n?n+' of '+bx.length+' checked':'');}
bx.forEach(function(b){b.checked=!!me.checks[b.dataset.sb];b.addEventListener('change',function(){var d=ld();d['s09-intro-email']=d['s09-intro-email']||{checks:{}};d['s09-intro-email'].checks[b.dataset.sb]=b.checked;if(b.checked)d['s09-intro-email'].opened=d['s09-intro-email'].opened||new Date().toISOString().slice(0,10);sv(d);paint();});});
var det=document.getElementById('sbdet');function hs(){if(location.hash==='#skill-intro-email')det.open=true}hs();window.addEventListener('hashchange',hs);det.addEventListener('toggle',function(){if(det.open){var d=ld();d['s09-intro-email']=d['s09-intro-email']||{checks:{}};d['s09-intro-email'].seen=d['s09-intro-email'].seen||new Date().toISOString().slice(0,10);sv(d);}});paint();})();</script>
<!--/SKILLBUILDER-->
'''
POINTER = """<!--SBPOINTER--><div class="card" style="margin:0 0 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-top:4px solid var(--gold)"><div><p class="eyebrow" style="margin:0 0 2px;color:var(--gold-ink)">SKILL BUILDER</p><b>Write your intro email to a college coach</b></div><a class="btn" href="#skill-intro-email">Start it in Learn →</a></div><!--/SBPOINTER-->
"""
f = sys.argv[1]
s = open(f).read()
for a_, b_ in [('<!--SKILLBUILDER-->', '<!--/SKILLBUILDER-->\n'), ('<!--SBPOINTER-->', '<!--/SBPOINTER-->\n')]:
    if a_ in s:
        a = s.index(a_); b = s.index(b_) + len(b_)
        s = s[:a] + s[b:]
learn_end = '<p class="no-print" style="margin:22px 0 0"><a class="btn" href="#toolkit">Next: the workbook →</a></p>\n</section>'
assert s.count(learn_end) == 1
s = s.replace(learn_end, CARD + learn_end)
anchor = '<p class="eyebrow">START HERE</p>'
assert s.count(anchor) == 1
s = s.replace(anchor, POINTER + anchor)
open(f, 'w').write(s)
print('placed in Learn, pointer in Overview:', f)
