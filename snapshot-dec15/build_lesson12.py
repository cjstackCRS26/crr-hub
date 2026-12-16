import html, common
E=html.escape
DASH=common.DASH
DECISION="https://claude.ai/artifact/Enbwo2xDVketPbinD7Bhic"
WHEEL="https://claude.ai/artifact/JwwnAujYtWwCjyXDUen4qE"
STEP3="https://claude.ai/artifact/PEkGiyez8bBigtP2NcN9GK"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 12, built on the framework's Step 12 actions and the Decision Lab. Rules and dates were checked in November 2026; confirm them each year.</p>
<h3>The decision your whole journey builds toward</h3>
<p>Eleven steps got you here. You know the landscape, you know your purpose, you've built a list, gotten seen and walked the campuses. Now the offers, or the options, are on the table. Step 12 is about choosing well: by <strong>fit, cost and purpose</strong>, not by the loudest coach, the biggest logo or whichever visit happened last.</p>
<h3>Know what's actually on the table</h3>
<p>Not every “offer” means the same thing. Before you compare schools, be clear about what each one is offering you:</p>
<div class="tbl"><table><thead><tr><th>Level</th><th>What an offer can include</th></tr></thead><tbody>
<tr><td><b>NCAA Division I</b></td><td>A roster spot and athletic aid, full or partial. Schools in the House settlement now have roster limits instead of scholarship limits, so roster spots can be tighter.</td></tr>
<tr><td><b>NCAA Division II</b></td><td>A roster spot and athletic aid, often partial and combined with academic aid.</td></tr>
<tr><td><b>NCAA Division III</b></td><td>A roster spot and admissions support. No athletic scholarships; aid is merit-based or need-based.</td></tr>
<tr><td><b>NAIA and junior college</b></td><td>A roster spot and athletic aid in many programs, each with its own agreements.</td></tr>
</tbody></table></div>
<p>A roster spot with no aid is still a real offer. So is a strong academic scholarship at a school where you'd be a walk-on. Compare what's true, not what sounds biggest.</p>
<h3>Get it in writing</h3>
<p>A verbal offer or verbal commitment is a promise, not a contract. Either side can change its mind. The National Letter of Intent was retired in 2024; in NCAA Divisions I and II you now commit by signing a <strong>written athletics aid agreement</strong>. Once you sign one, your recruitment ends: other Division I and II coaches can no longer contact you.</p>
<p>Before you sign anything, ask:</p>
<ul>
<li>How much aid is it, and for how many years? Is it renewed one year at a time?</li>
<li>What happens to my aid if I'm injured, or if the coach leaves?</li>
<li>What do I have to do to keep it: grades, conduct, staying on the team?</li>
<li>Will outside scholarships reduce the school's own aid?</li>
</ul>
<h3>Run the numbers: net cost</h3>
<p>The sticker price isn't what you'll pay. The number that matters is <strong>net cost</strong>: the full cost of attendance minus grants and scholarships, the money you never pay back. Loans are not a discount; they're money you borrow. Compare every school on net cost per year, and then over four years.</p>
<p>That starts with the <strong>FAFSA</strong>. File it as soon as it opens in the fall of senior year; the 2027–28 form opened in late September 2026, the earliest ever. Most colleges use it to build your aid offer, athletes included, and some also ask for the CSS Profile. File it again every year you're in college.</p>
<h3>Decide with a framework</h3>
<p>When the choices are close, emotions run high and everyone has an opinion. A simple framework keeps the decision yours:</p>
<ol>
<li><strong>Rank your top five factors.</strong> Academics and your major, the coaching staff, your role, team culture, campus life, career outcomes, net cost. Only you can put them in order.</li>
<li><strong>Score your finalists</strong> on those factors, with your campus visit scores beside them.</li>
<li><strong>Take the injury test:</strong> if you never played a game here, would you still want to be a student here?</li>
<li><strong>Check your purpose.</strong> Reread what you wrote in Step 3. Which option fits it best?</li>
<li><strong>Check your gut.</strong> If the scores and your gut disagree, find out why before you decide.</li>
</ol>
<p>Talk it through with your family and your counselor or coach. Then make the call.</p>
<h3>Commit with class</h3>
<p>Once you decide, follow through: sign any written agreement, accept your admission and pay the enrollment deposit by the school's deadline (many schools use May 1). Then <strong>thank every coach who recruited you</strong>, including the ones you're turning down. Tell them yourself, kindly and soon. College sports is a small world, and how you say no is remembered.</p>
<h3>Your moves for Step 12</h3>
<ol>
<li>Complete the FAFSA as soon as it opens in the fall.</li>
<li>Compare the net cost of every offer.</li>
<li>Rank your top five factors and score your finalists.</li>
<li>Review any written offer with your family and counselor.</li>
<li>Decide, then thank every coach who recruited you.</li>
</ol>
<blockquote>“Choose the school you'd still choose if the ball stopped bouncing tomorrow.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL VI · ALIGN & COMMIT · STEP 12",t="Weigh Your Options & Select Best Fit",b="<p class='big'>Choose by fit, cost and purpose. Then commit with confidence.</p><p class='meta'>Lesson 12 · Student SMART focus: Targeted · Grade 11 spring – Grade 12 · 15 minutes</p>",n="Step 12 is the only Step in Level VI, Align & Commit. Everything before it builds to this decision.",cover=True),
 dict(k="THE HOOK",t="Two offers",b="<p class='big'>School A: a big name and a 25% scholarship. School B: a smaller school, a full roster spot and a large academic award. Which costs less?</p>",n="HOOK (0–2 min). Most students guess A. You can't know until you compare net cost. That's the lesson."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Explain what an offer can include at each level</li><li>Say why a written agreement matters</li><li>Calculate net cost per year</li><li>Rank your top five decision factors</li><li>Commit and decline with class</li></ol>",n="These match the Step 12 milestones: FAFSA completed (M1), net cost compared for every offer (M2), decision made and every coach thanked (M3)."),
 dict(k="WHY IT MATTERS",t="Four good years, on the team or off it",b="<p class='big'>The right choice still works if your playing career changes.</p>",n="Ask: what are reasons an athlete might stop playing in college? Injury, playing time, new coach, new interests. The right school works either way.",cover=True),
 dict(k="KNOW THE OFFER",t="Not every offer is the same",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Division I &amp; II</b><p>Roster spot + athletic aid, full or partial</p></div><div><b>Division III</b><p>Roster spot + merit or need-based aid</p></div><div><b>NAIA &amp; JUCO</b><p>Roster spot + athletic aid in many programs</p></div><div><b>Any level</b><p>A roster spot with no aid is still a real offer</p></div></div>",n="Division I schools in the House settlement have roster limits instead of scholarship limits (2025–26 on). Division III offers no athletic scholarships."),
 dict(k="GET IT IN WRITING",t="Verbal is a promise. Written is a commitment.",b="<p class='big'>In Divisions I and II you commit by signing a written athletics aid agreement. Signing ends your recruitment.</p>",n="The National Letter of Intent was retired in October 2024. After a student signs a written aid agreement, other DI and DII coaches can't contact them."),
 dict(k="BEFORE YOU SIGN",t="Four questions",b="<ul class='q'><li>How much, and for how many years?</li><li>What if I'm injured, or the coach leaves?</li><li>What do I have to do to keep it?</li><li>Will outside scholarships reduce the school's aid?</li></ul>",n="Have students write these into their phone now. They'll need them on a call with a coach."),
 dict(k="RUN THE NUMBERS",t="Net cost",b="<p class='big'>Cost of attendance − grants and scholarships = net cost</p><p>Loans are not a discount. Compare per year, then over four years.</p>",n="Work the hook example on the board with sample numbers. Comparing net cost for every offer ticks milestone S12-M2."),
 dict(k="RUN THE NUMBERS",t="The FAFSA starts it all",b="<p class='big'>File it as soon as it opens in the fall of senior year. File it again every year.</p>",n="The 2027–28 FAFSA opened in late September 2026, the earliest ever. Completing it ticks milestone S12-M1."),
 dict(k="DECIDE",t="A five-part framework",b="<ol class='num'><li>Rank your top five factors</li><li>Score your finalists</li><li>Take the injury test</li><li>Check your Step 3 purpose</li><li>Check your gut</li></ol>",n="The Decision Lab walks students through all five and builds a summary to share with family."),
 dict(k="DECIDE",t="The injury test, one last time",b="<p class='big'>If you never played a game here, would you still want to be a student here?</p>",n="Students first met this question in Step 6 and used it on visits in Step 11. Now it decides."),
 dict(k="COMMIT WITH CLASS",t="Say yes, and say no, well",b="<ul class='q'><li>Sign, accept admission and pay the deposit on time</li><li>Thank every coach who recruited you</li><li>Tell the ones you're turning down yourself, soon</li></ul>",n="Making the decision and thanking every coach ticks milestone S12-M3. The Communication Lab has a message for this."),
 dict(k="END OF LEVEL VI",t="Retake the Wheel",b="<p class='big'>Your fourth take. Compare it with your Baseline and your Level II and IV takes.</p>",n="The Wheel retake at the end of Level VI (CRR-L6-WR) is the last scheduled take. It's a good moment to see how far they've come."),
 dict(k="YOUR ACTION",t="Your moves for Step 12",b="<ol class='num'><li>Complete the FAFSA as soon as it opens.</li><li>Compare the net cost of every offer.</li><li>Rank your top five factors.</li><li>Review any written offer with family and counselor.</li><li>Decide, then thank every coach.</li></ol>",n="Close with the reflection: Which option best fits the purpose you wrote in Step 3?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

def offers():
    o=""
    for i in range(1,4):
        o+=(f"<p class='tsub'>School {i}</p><label>School and level<input data-k='of{i}_school'></label>"
            f"<label>What's offered (roster spot, athletic aid, academic aid, need-based aid)<textarea data-k='of{i}_what'></textarea></label>"
            f"<label>In writing yet? How many years?<input data-k='of{i}_written'></label>"
            f"<label>Decision deadline<input data-k='of{i}_deadline'></label>")
    return o

def netcost():
    o="<p>Use each school's aid letter. Grants and scholarships only; loans are not a discount.</p><div class='tbl'><table><thead><tr><th></th><th>School 1</th><th>School 2</th><th>School 3</th></tr></thead><tbody>"
    for k,n in [("coa","Cost of attendance per year"),("ath","Athletic aid"),("mer","Merit or academic aid"),("need","Need-based grants"),("out","Outside scholarships"),("net","Net cost per year"),("four","Net cost over four years")]:
        o+=f"<tr><td><b>{E(n)}</b></td>"+"".join(f"<td><input data-k='nc_{k}{i}' inputmode='decimal' aria-label='{E(n)}, school {i}'></td>" for i in (1,2,3))+"</tr>"
    return o+"</tbody></table></div><p class='meta'>Comparing net cost for every offer ticks milestone S12-M2. The Decision Lab does this math for up to four finalists.</p>"

def factors():
    return "<p>Put your five most important factors in order. Only you can rank them.</p>"+"".join(f"<label>#{i}<input data-k='fac{i}'></label>" for i in range(1,6))+"<p class='meta'>Ideas: academics and my major, the coaching staff, my role and playing time, team culture, campus life outside my sport, career outcomes, net cost, distance from home.</p>"

SORT=[("Comparing schools on net cost, not sticker price","H"),("Committing on the drive home from a great visit","X"),("Asking how long the athletic aid lasts, in writing","H"),("Choosing the biggest name, whatever the fit","X"),("Rereading your Step 3 purpose before deciding","H"),("Not telling the coaches you turned down","X"),("Counting a student loan as part of the scholarship","X"),("Filing the FAFSA as soon as it opens","H")]
WHY={"H":"It keeps the decision about fit, cost and purpose.","X":"It lets hype, pressure or a wrong number make the decision."}
def sort():
    o="<p>Is each move a <b>smart decision</b> or a <b>trap</b>?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("H","Smart decision"),("X","Trap")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“A verbal offer is a done deal.”","A verbal offer is a promise, not a contract. Either side can change its mind until something is signed.","What's in writing from each school?"),
("“The biggest scholarship is the best deal.”","A smaller scholarship at a cheaper school can cost less. Compare net cost.","What's your net cost at each school?"),
("“Division III means no money.”","Division III has no athletic scholarships, but many students get merit or need-based aid.","Have you asked each aid office what you qualify for?"),
("“Athletes don't need the FAFSA.”","Most schools use it to build every aid offer, athletes included.","When will your family file it?"),
("“Loans are part of my scholarship.”","Loans are borrowed money you pay back. They don't lower your cost.","How much of each offer is loans?"),
("“I don't owe the other coaches anything.”","They invested time in you. A short thank-you is respectful and remembered.","Which coaches will you thank?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>What's on the table <em>Offers · 15 min</em></summary><div class='tb'>
<p>List each school that's offered you a spot, and exactly what's offered. Up to three here; the Decision Lab holds four.</p>{offers()}</div></details>
<details class='tool'><summary><span>2</span>Net cost worksheet <em>Run the numbers · 20 min</em></summary><div class='tb'>{netcost()}</div></details>
<details class='tool'><summary><span>3</span>Before you sign <em>Ask every school</em></summary><div class='tb'>
{ck('bs',["How much aid, and for how many years?","Is it renewed one year at a time?","What happens if I'm injured?","What happens if the coach leaves?","What do I have to do to keep it?","Will outside scholarships reduce the school's aid?","Do I have every offer in writing?"])}
<label>Answers I still need, and from whom<textarea data-k='bs_open'></textarea></label></div></details>
<details class='tool'><summary><span>4</span>My top five factors <em>Rank · 10 min</em></summary><div class='tb'>{factors()}</div></details>
<details class='tool'><summary><span>5</span>Smart decision or trap? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>6</span>Final checks <em>Injury test · Purpose · Gut</em></summary><div class='tb'>
<label>If I never played a game there, would I still want to be a student at my top choice? Why?<textarea data-k='fc_injury'></textarea></label>
<label>My purpose from Step 3, in a sentence<textarea data-k='fc_purpose'></textarea></label>
<label>Which option fits that purpose best?<input data-k='fc_fit'></label>
<label>What my gut says, and whether it matches my scores<textarea data-k='fc_gut'></textarea></label>
<p class='meta'><a href='{STEP3}' target='_blank' rel='noopener noreferrer'>Revisit Lesson 3 · Define Your Purpose ↗</a></p></div></details>
<details class='tool'><summary><span>7</span>FAFSA plan <em>Senior fall</em></summary><div class='tb'>
{ck('fa',["Created our StudentAid.gov accounts (student and a parent)","Gathered what we need, like the tax return from two years before","Filed the FAFSA","Checked whether any of my schools need the CSS Profile","Watched for each school's aid offer"])}
<label>Date filed<input type='date' data-k='fa_date'></label>
<p class='meta'>Completing the FAFSA ticks milestone S12-M1. The 2027–28 form opened in late September 2026; it's filed again every year of college.</p></div></details>
<details class='tool'><summary><span>8</span>Commit with class <em>Say yes, say no, well</em></summary><div class='tb'>
<label>My decision<input data-k='cm_school'></label>
{ck('cm',["Signed any written athletics aid agreement","Accepted admission and paid the deposit by the deadline","Thanked the coach who recruited me there","Told every other coach myself, kindly and soon","Sent my final transcript and finished my eligibility steps"])}
<label>Coaches I've thanked<textarea data-k='cm_thanked'></textarea></label>
<p class='meta'>Making your decision and thanking every coach ticks milestone S12-M3. The Communication Lab has a message type for this.</p></div></details>
<details class='tool'><summary><span>9</span>Decision myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>10</span>Family conversation guide <em>Take-home · 20 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 12 your student-athlete compares their options and makes their college decision, by fit, cost and purpose.</p>
<p>The most important idea: <b>compare net cost, not sticker price or scholarship size.</b> Grants and scholarships lower the cost; loans don't.</p>
<p class='tsub'>Do this together</p><ol><li>File the FAFSA as soon as it opens in the fall, and every year after.</li><li>Lay out every offer side by side, in writing, with net cost per year and over four years.</li><li>Ask your student to rank their top five factors before you share yours.</li><li>Agree on a budget early, so no one falls in love with a school your family can't afford.</li></ol>
<p><b>Your role this step:</b> own the money conversation, and let your student own the choice.</p></div></details>
<details class='tool'><summary><span>11</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Choose the school you'd still choose if you never played a game there.”</li><li>“Compare net cost, and get every offer in writing before you sign.”</li><li>“Thank every coach who recruited you, including the ones you say no to.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“A coach says the offer expires Friday. What do I do?”</td><td>Ask for the offer in writing and for a little more time to talk with family. A good fit is worth one honest conversation.</td></tr>
<tr><td>“Is a verbal commitment binding?”</td><td>No. In Divisions I and II, signing a written athletics aid agreement is the commitment.</td></tr>
<tr><td>“How do I tell a coach no?”</td><td>Call or email them yourself, soon. Thank them, tell them your decision, and wish them well.</td></tr></tbody></table></div>
<p class='tsub'>Step 12 checklist</p>{ck('chk',["Filed the FAFSA","Listed every offer, in writing","Compared net cost per year and over four years","Ranked my top five factors","Took the injury test and checked my Step 3 purpose","Reviewed offers with my family and counselor","Made my decision and thanked every coach","Retook the Wheel at the end of Level VI"])}
<p class='meta'>Step 12 is done when its three milestones tick on your dashboard's Roadmap: FAFSA completed, net cost compared, and your decision made with every coach thanked.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Weigh Your Options &amp; Select Best Fit</h2>
<p class="lead">A short video lesson on comparing offers, running the net cost and deciding with a framework.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 12 video is coming soon"><b>Video coming soon</b><span>The Lesson 12 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 12 · Weigh Your Options & Select Best Fit · College Recruiting Readiness",KICKER="LESSON 12 · LEVEL VI · ALIGN & COMMIT · STEP 12",TITLE="Weigh Your Options &amp; Select Best Fit",
 SUB="Choose by fit, cost and purpose. Get every offer in writing, compare net cost, decide with a framework and commit with class.",
 FACTS="<li><b>When</b> Grade 11 spring – Grade 12</li><li><b>SMART focus</b> Targeted</li><li><b>Tools</b> Decision Lab · Wheel of Recruiting Success (end of Level VI)</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit with your family. Bring every offer, in writing.",
 GOALS="<li>Explain what an offer can include at each level</li><li>Say why a written agreement matters</li><li>Calculate net cost per year</li><li>Rank your top five decision factors</li><li>Commit and decline with class</li>",
 DONE_HEAD="STEP 12 IS DONE WHEN YOU",DONE="<li>Complete the FAFSA</li><li>Compare the net cost of every offer</li><li>Make your decision and thank every coach</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 8 MINUTES · DRAFT",ARTICLE_TITLE="Weigh Your Options: Choose by Fit, Cost and Purpose",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 12",POD_LEAD="A Recruit Ready Radio episode on making the college decision: reading offers, running the net cost and committing with class.",
 SLIDES_TITLE="Lesson 12 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 12 · Weigh Your Options & Select Best Fit",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Decision Making Toolkit",TK_COUNT=11,TK_LEAD="An offer inventory, a net cost worksheet, questions to ask before you sign, a factor ranking and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="TOOLS FOR STEP 12",TOOLS_LEAD="Compare your finalists and make your decision in the Decision Lab, then retake the Wheel to close Level VI.",
 TOOLCARDS=common.toolcard("MILESTONES · S12-M1, M2, M3","Decision Lab","Enter every offer, compare net cost for up to four finalists, rank your factors, take the injury test and build a summary to share with your family.",DECISION,"Open the Decision Lab")+common.toolcard("END OF LEVEL VI","Wheel of Recruiting Success","Your fourth take, in purple. Compare it with your Baseline and your Level II and IV takes.",WHEEL,"Retake the Wheel")+common.toolcard("YOUR TRACKER","CRR Dashboard","See Step 12 and your Level VI Wheel retake tick on the Roadmap.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Level VII, Making the Transition. Step 13, Prepare for the Transition — finish strong and arrive ready.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 12 of 13 · Weigh Your Options & Select Best Fit",KEY="crs:lesson12:v1",lines=[])
import os; os.makedirs("lesson12",exist_ok=True)
print(common.render(cfg,"lesson12/index.html"))
