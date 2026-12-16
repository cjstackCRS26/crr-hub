import html, common
E=html.escape
DASH=common.DASH
FIT="https://claude.ai/artifact/QX1oXX82gXJdRgFUXtUJzo"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 6, built on the framework's Step 6 actions and the College Fit Tool's four lenses.</p>
<h3>The biggest name isn't the best fit</h3>
<p>Ask a room of freshmen where they want to play and you'll hear the same dozen schools, the ones on TV. But the right college for you might be one you've never heard of. <strong>Fit matters more than the name on the jersey.</strong></p>
<p>In Step 2 you learned how big the landscape is. In Step 5 you learned what each level asks of you academically. Step 6 brings it together: you start judging real colleges, one at a time, through four lenses.</p>
<h3>Four lenses, in this order</h3>
<div class="tbl"><table><thead><tr><th>Lens</th><th>The question</th><th>What you look at</th></tr></thead><tbody>
<tr><td><b>1. Academic fit</b></td><td>Can I get in, and can I study what I want here?</td><td>Admitted students' grades, your major, whether athletes in your sport can take it, academic support</td></tr>
<tr><td><b>2. Athletic fit</b></td><td>Is this my level, and do they need someone like me?</td><td>The roster, their needs in your class, their style of play, whether a coach has shown interest</td></tr>
<tr><td><b>3. Financial fit</b></td><td>What does this actually cost my family?</td><td>The net price after aid, how athletic aid works in your sport, what your family can afford</td></tr>
<tr><td><b>4. Personal fit</b></td><td>Would I be happy here as a person?</td><td>Size, setting, distance from home, social life outside your sport</td></tr>
</tbody></table></div>
<p>Why academics first? Because your degree lasts a lifetime and your playing career doesn't. And here's the question that cuts through everything: <strong>if you got injured tomorrow and never played a game there, would you still want to be at that school?</strong></p>
<h3>Score real colleges</h3>
<p>Pick three colleges and score each one through all four lenses in the College Fit Tool. Choose three different kinds of school, not three versions of your dream school. The tool shows you where each one is strong and where it's weak, so you can compare them side by side.</p>
<h3>Get an honest read on your level</h3>
<p>Athletic fit is the hardest lens to judge yourself. You'll need someone who has watched you play and will tell you the truth. Ask your high school or club coach: <strong>“Based on what you've seen, what level do you think I could play at right now, and what would move me up?”</strong></p>
<p>The answer might not be what you hoped. That's useful. An honest read now saves you from spending two years chasing schools that were never realistic, and from overlooking ones that are.</p>
<h3>Find the real price</h3>
<p>The sticker price on a college website is not what most families pay. Every college that offers federal financial aid must post a <strong>net price calculator</strong> on its website. Sit down with your family and run it for each school you score. It takes about 15 minutes and gives you an estimate of what you'd actually pay after grants and scholarships.</p>
<p>Two things to remember: most athletic aid is partial, and Division III offers none, though academic and need-based aid can be generous. Ask whether your family could afford a school with no athletic money at all.</p>
<h3>See a campus</h3>
<p>Tour at least one campus, in person or online. Walk around. Picture a normal Tuesday there, not a game day. Does it feel like a place you could live for four years?</p>
<h3>Build your first target list</h3>
<p>Now put together a first list of five or more colleges across <strong>at least two levels</strong>: Division II and Division III, for example, or Division I and the NAIA. A list that spans levels keeps doors open while you're still growing. It will change many times before you choose, and that's the point.</p>
<p>When you save a school in the College Fit Tool, it goes straight to My College List on your dashboard.</p>
<h3>Your moves for Step 6</h3>
<ol>
<li>Score three colleges in the College Fit Tool.</li>
<li>Ask your coach for an honest evaluation of your level.</li>
<li>Run the net price calculator on each college's website.</li>
<li>Tour a campus, in person or online.</li>
<li>Add your initial target list to your Tracker.</li>
</ol>
<blockquote>“Choose the school you'd love even if you never played a game there.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL III · PATHWAYS · STEP 6",t="Find Your Best Fit",b="<p class='big'>Judge every college through four lenses, in this order.</p><p class='meta'>Lesson 6 · Student SMART focus: Targeted · Grade 10 · 15 minutes</p>",n="Step 6 brings together the landscape (Step 2), self-knowledge (Steps 3–4) and academics (Step 5) to judge real colleges.",cover=True),
 dict(k="THE HOOK",t="Name a college",b="<p class='big'>Write down the first three colleges you'd want to play for.</p><p>Now: how many have you actually researched?</p>",n="HOOK (0–2 min). Most lists will be famous schools from TV. Ask how many students know the cost, the majors or the roster of the schools they wrote. That gap is this lesson."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Judge a college through four lenses</li><li>Explain why academics come first</li><li>Ask your coach for an honest read of your level</li><li>Find a college's real price with its net price calculator</li><li>Start a target list across at least two levels</li></ol>",n="These match the three Step 6 milestones: three colleges scored (M1), a coach's honest read (M2), a first target list (M3)."),
 dict(k="WHY IT MATTERS",t="Fit beats the name on the jersey.",b="<p class='big'>The right college for you might be one you've never heard of.</p>",n="Share an example of a player who thrived at a school they hadn't heard of as a freshman. Students need permission to look past the famous names.",cover=True),
 dict(k="FOUR LENSES",t="In this order",b="<ul class='smart wide'><li><b>1</b> Academic fit <span>Can I get in, and can I study what I want?</span></li><li><b>2</b> Athletic fit <span>Is this my level, and do they need me?</span></li><li><b>3</b> Financial fit <span>What does it actually cost my family?</span></li><li><b>4</b> Personal fit <span>Would I be happy here as a person?</span></li></ul>",n="These are the four lenses in the College Fit Tool. Ask students why academics might come first."),
 dict(k="FOUR LENSES",t="The injury question",b="<p class='big'>If you got injured tomorrow and never played a game there, would you still want to be at that school?</p>",n="This question is in the College Fit Tool's personal lens. Give students 30 seconds to answer it for their dream school."),
 dict(k="SCORE IT",t="Three different colleges",b="<p class='big'>Score three colleges through all four lenses in the College Fit Tool.</p><p>Choose three different kinds of school, not three versions of your dream school.</p>",n="Scoring three schools on all four lenses ticks milestone S06-M1. Suggest one big, one small and one at a different level."),
 dict(k="HONEST READ",t="Ask your coach",b="<p class='big'>“Based on what you've seen, what level could I play at right now, and what would move me up?”</p>",n="Recording the coach's read in the College Fit Tool ticks milestone S06-M2. Coach these students to listen without arguing, then thank the coach."),
 dict(k="REAL PRICE",t="Sticker price vs. net price",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Sticker price</b><p>The published cost of attendance</p></div><div><b>Net price</b><p>What you'd pay after grants and scholarships</p></div></div><p>Every college that offers federal aid has a net price calculator on its website.</p>",n="Run one net price calculator live with the class if you can. It takes about 15 minutes and needs family income information, so students should finish it at home."),
 dict(k="REAL PRICE",t="Could you go with no athletic money?",b="<ul class='q'><li>Most athletic aid is <b>partial</b>.</li><li><b>Division III</b> offers no athletic aid, though academic and need-based aid can be generous.</li><li>Ask: could your family afford it with no athletic money at all?</li></ul>",n="This is the financial lens's hardest question. It protects families from counting on money that may not come."),
 dict(k="SEE IT",t="Picture a normal Tuesday",b="<p class='big'>Tour a campus, in person or online. Picture a normal school day there, not a game day.</p>",n="Many colleges offer virtual tours. A local campus visit, even to a school a student isn't considering, helps them learn what they like."),
 dict(k="YOUR LIST",t="Five or more, two or more levels",b="<div class='g3'><div><b class='L'>5+</b><b>colleges</b><p>on your first list</p></div><div><b class='L'>2+</b><b>levels</b><p>for example, D2 and D3</p></div><div><b class='L'>∞</b><b>changes</b><p>it will change, and that's fine</p></div></div>",n="Five or more saved schools across two or more levels ticks milestone S06-M3. Saved schools flow to My College List on the dashboard."),
 dict(k="YOUR ACTION",t="Your moves for Step 6",b="<ol class='num'><li>Score three colleges in the College Fit Tool.</li><li>Ask your coach for an honest evaluation of your level.</li><li>Run the net price calculator on each college's website.</li><li>Tour a campus, in person or online.</li><li>Add your initial target list to your Tracker.</li></ol>",n="Close with the reflection: Which lens matters most to you, and why?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

LENSES=[("ac","Academic fit"),("at","Athletic fit"),("fi","Financial fit"),("pe","Personal fit")]
def priorities():
    return "".join(f"<label>{n}: my rank (1–4)<input data-k='pr_{k}' inputmode='numeric'></label>" for k,n in LENSES)+"<label>Which lens matters most to you, and why?<textarea data-k='pr_why'></textarea></label>"

def onecollege():
    qs={"ac":"Can I get in, and can I study what I want here?","at":"Is this my level, and do they need someone like me?","fi":"What does it actually cost my family?","pe":"Would I be happy here as a person?"}
    return "<label>College:<input data-k='oc_name'></label>"+"".join(f"<p class='tsub'>{n}</p><label>{qs[k]}<textarea data-k='oc_{k}'></textarea></label>" for k,n in LENSES)+"<label>If I got injured tomorrow and never played there, would I still want to go?<input data-k='oc_injury'></label>"

def netprice():
    return "".join(f"<p class='tsub'>College {i}</p><label>Name<input data-k='np{i}_name'></label><label>Sticker price (cost of attendance)<input data-k='np{i}_sticker'></label><label>Net price estimate<input data-k='np{i}_net'></label><label>Notes<input data-k='np{i}_notes'></label>" for i in (1,2,3))

def targets():
    rows="".join(f"<tr><td><input data-k='tl{i}_name' aria-label='College {i}'></td><td><input data-k='tl{i}_lvl' aria-label='College {i} level'></td></tr>" for i in range(1,9))
    return f"<div class='tbl'><table><thead><tr><th style='width:66%'>College</th><th>Level</th></tr></thead><tbody>{rows}</tbody></table></div>"

SORT=[("“Does this college offer nursing?”","A"),("“How many players at my position are graduating?”","T"),("“What did the net price calculator say?”","F"),("“Would I be happy here if I got hurt?”","P"),("“Can athletes in my sport fit lab classes around practice?”","A"),("“Has a coach answered my email?”","T"),("“Could my family afford it with no athletic aid?”","F"),("“Is it close enough for my family to see games?”","P")]
WHY={"A":"That's about getting in and studying what you want.","T":"That's about your level and the team's needs.","F":"That's about what it actually costs your family.","P":"That's about being happy there as a person."}
def sort():
    o="<p>Which lens does each question belong to?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("A","Academic"),("T","Athletic"),("F","Financial"),("P","Personal")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“The best school is the one with the biggest name.”","The best school is the one that fits you academically, athletically, financially and personally.","Which lens does your dream school score lowest on?"),
("“I'll go wherever offers the most money.”","Money matters, but a school that doesn't fit in other ways is hard to finish.","What would you give up for a bigger offer?"),
("“Sticker price is what we'll pay.”","Most families pay less than the sticker price. The net price calculator shows an estimate.","Have you run one net price calculator yet?"),
("“Division III means no help paying for college.”","Division III has no athletic aid, but academic and need-based aid can be generous.","Which Division III school could you look at?"),
("“My list should be all one level.”","A list across at least two levels keeps doors open while you're still growing.","Which second level fits you?"),
("“My coach's honest read will crush my chances.”","An honest read helps you aim at schools where you can play and grow.","What do you want to ask your coach?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>My lens priorities <em>Reflect · 5 min</em></summary><div class='tb'>
<p>All four lenses matter, but they don't matter equally to everyone. Rank them for you, 1 = matters most.</p>{priorities()}</div></details>
<details class='tool'><summary><span>2</span>Which lens is it? <em>Sort · 10 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>One college, four lenses <em>Practice · 15 min</em></summary><div class='tb'>
<p>Practice on one college before you score three in the College Fit Tool.</p>{onecollege()}
<p><a class='btn' href='{FIT}' target='_blank' rel='noopener noreferrer'>Open the College Fit Tool →</a></p>
<p class='meta'>Scoring three colleges on all four lenses in the tool ticks milestone S06-M1.</p></div></details>
<details class='tool'><summary><span>4</span>My coach's honest read <em>Conversation · this week</em></summary><div class='tb'>
<p class='tsub'>What to say</p>
<blockquote>“Coach, I'm starting to build my college list. Based on what you've seen, what level do you think I could play at right now? And what would move me up?”</blockquote>
<p>Listen without arguing. Write down exactly what they say, then thank them.</p>
<label>Coach's name<input data-k='cr_name'></label>
<label>Date<input data-k='cr_date' type='date'></label>
<label>The level(s) they see me at<input data-k='cr_level'></label>
<label>What would move me up<textarea data-k='cr_up'></textarea></label>
<label>What surprised me<textarea data-k='cr_surp'></textarea></label>
<p class='meta'>Record the coach's read in the College Fit Tool too. It ticks milestone S06-M2.</p></div></details>
<details class='tool'><summary><span>5</span>Net price log <em>With your family · 15 min a school</em></summary><div class='tb'>
<p>Find each college's net price calculator on its website (search the college's name plus “net price calculator”). Run it with a parent or guardian, since it asks about family finances.</p>{netprice()}
<p class='meta'>These are estimates, not offers. Keep the numbers private to your family.</p></div></details>
<details class='tool'><summary><span>6</span>Campus tour notes <em>In person or online</em></summary><div class='tb'>
<label>College<input data-k='ct_name'></label>
<label>In person or online?<input data-k='ct_how'></label>
<label>What I noticed about the campus<textarea data-k='ct_campus'></textarea></label>
<label>What a normal Tuesday would look like there<textarea data-k='ct_tuesday'></textarea></label>
<label>Could I picture myself here? Why or why not?<textarea data-k='ct_picture'></textarea></label></div></details>
<details class='tool'><summary><span>7</span>My first target list <em>Plan · 10 min</em></summary><div class='tb'>
<p>Five or more colleges across at least two levels (for example D1, D2, D3, NAIA or junior college).</p>{targets()}
<p class='meta'>Save schools in the College Fit Tool and they'll appear on My College List in your dashboard. Five or more across two or more levels ticks milestone S06-M3.</p></div></details>
<details class='tool'><summary><span>8</span>Fit myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>9</span>Family conversation guide <em>Take-home · 20 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 6 your student-athlete starts judging real colleges through four lenses: academic, athletic, financial and personal. They'll score three colleges, ask their coach for an honest read of their level, and build a first list of five or more schools across at least two levels.</p>
<p>The most important idea: <b>fit matters more than the name.</b> A school that fits in all four ways is one your student is more likely to finish and enjoy.</p>
<p class='tsub'>Do this together</p><ol><li>Run the net price calculator on one or two of your student's colleges. It needs family income information, so your student will need your help.</li><li>Ask: could we afford this school if there were no athletic money at all?</li><li>Talk about distance: how far is too far for you as a family?</li></ol>
<p class='tsub'>Questions to ask your student</p><ol><li>Which lens matters most to you, and why?</li><li>What did your coach say about your level? How do you feel about it?</li><li>Would you still want to go to your top school if you never played a game there?</li></ol>
<p><b>Your role this step:</b> share real numbers and real limits early. It's kinder to name a budget now than after your student falls in love with a school.</p></div></details>
<details class='tool'><summary><span>10</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Look at every college through four lenses: academic, athletic, financial and personal. Academics first.”</li><li>“Ask me for an honest read of your level. I'll tell you the truth, and what would move you up.”</li><li>“Build a list across at least two levels. It keeps doors open while you're still growing.”</li></ol>
<p class='tsub'>When a player asks for your honest read</p>
<div class='tbl'><table><thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody>
<tr><td>Name a range of levels, with one or two reasons</td><td>A single label, like “you're a D1 player”</td></tr>
<tr><td>Say what would move them up, specifically</td><td>Vague praise or vague criticism</td></tr>
<tr><td>Suggest a few programs at those levels to research</td><td>Promising anything about a college's interest</td></tr>
<tr><td>Offer to revisit it in six months</td><td>Treating it as final</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>11</span>Step 6 checklist <em>This month</em></summary><div class='tb'>
{ck('chk',["Ranked the four lenses for myself","Scored three colleges on all four lenses in the College Fit Tool","Asked my coach for an honest read of my level","Ran the net price calculator with my family for at least one college","Toured a campus, in person or online","Saved five or more colleges across at least two levels","Checked My College List on my dashboard"])}
<p class='meta'>Step 6 is done when its three milestones tick on your dashboard's Roadmap: three colleges scored, a coach's honest read, and your first target list.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Find Your Best Fit</h2>
<p class="lead">A short video lesson on judging colleges through four lenses and building a first list across levels.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 6 video is coming soon"><b>Video coming soon</b><span>The Lesson 6 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 6 · Find Your Best Fit · College Recruiting Readiness",KICKER="LESSON 6 · LEVEL III · PATHWAYS · STEP 6",TITLE="Find Your Best Fit",
 SUB="Judge every college through four lenses: academic, athletic, financial and personal. Fit matters more than the name on the jersey.",
 FACTS="<li><b>When</b> Grade 10</li><li><b>SMART focus</b> Targeted</li><li><b>Tool</b> College Fit Tool</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish by scoring three colleges in the College Fit Tool.",
 GOALS="<li>Judge a college through four lenses</li><li>Explain why academics come first</li><li>Ask your coach for an honest read of your level</li><li>Find a college's real price with its net price calculator</li><li>Start a target list across at least two levels</li>",
 DONE_HEAD="STEP 6 IS DONE WHEN YOU",DONE="<li>Score three colleges through the four lenses</li><li>Get an honest evaluation from your coach</li><li>Build your first target list</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Find Your Best Fit: Four Lenses, One Decision",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 6",POD_LEAD="A Recruit Ready Radio episode on judging colleges through four lenses, getting an honest read on your level and finding a school's real price.",
 SLIDES_TITLE="Lesson 6 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 6 · Find Your Best Fit",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="College Fit Toolkit",TK_COUNT=11,TK_LEAD="Worksheets, a coach conversation guide, a net price log and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 6",TOOLS_LEAD="The College Fit Tool ticks all three Step 6 milestones, and every school you save goes to My College List on your dashboard.",
 TOOLCARDS=common.toolcard("MILESTONES · S06-M1, M2, M3","College Fit Tool","Score colleges through the four lenses, record your coach's honest read and save your first target list.",FIT,"Open the College Fit Tool")+common.toolcard("YOUR TRACKER","CRR Dashboard","Your saved schools appear under Recruiting → My College List, ready for coach contacts and visits later.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Level IV, Identity &amp; Presence. Step 7, Be Recruitable — grow in the four areas college coaches evaluate.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 6 of 13 · Find Your Best Fit",KEY="crs:lesson6:v1",lines=[])
import os; os.makedirs("lesson6",exist_ok=True)
print(common.render(cfg,"lesson6/index.html"))
