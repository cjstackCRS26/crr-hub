import html, common
E=html.escape
DASH=common.DASH

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 11, built on the framework's Step 11 actions and the dashboard's Campus Visit Scorecard. Visit dates were checked in November 2026; confirm your sport's dates each year.</p>
<h3>A visit shows you what a website can't</h3>
<p>You've researched colleges, scored them through four lenses and started talking with coaches. Now it's time to test your fit in person. A campus visit is where you find out whether a school that looks right on paper <strong>feels</strong> right: the people, the pace, the place you'd live for four years.</p>
<h3>Two kinds of visits</h3>
<div class="tbl"><table><thead><tr><th>Visit</th><th>Who pays</th><th>When</th></tr></thead><tbody>
<tr><td><b>Unofficial</b></td><td>Your family</td><td>Any time. You can tour a campus at any age, though Division I coaches may be limited in what they can discuss before your sport's contact date.</td></tr>
<tr><td><b>Official</b></td><td>The college pays some costs</td><td>Has a start date by level: most Division I sports August 1 before junior year, Division II June 15 before junior year, Division III January 1 of junior year. The NAIA has no NCAA-style visit calendar.</td></tr>
</tbody></table></div>
<p>Most students make several unofficial visits before they're ever offered an official one. Both count. Treat every visit like a chance to learn.</p>
<h3>Before you go: prepare your questions</h3>
<p>The best visits start at home. Research the program, the roster and your intended major, then write your questions. Plan to talk with four kinds of people:</p>
<ul>
<li><strong>Coaches:</strong> how they see you fitting in, what a typical week looks like, how they support academics</li>
<li><strong>Admissions and financial aid:</strong> what it takes to get in, and what aid is available</li>
<li><strong>Professors:</strong> what your major is like, and whether athletes can manage its labs and schedule</li>
<li><strong>Current students and players:</strong> what they love, what's hard, and what they wish they'd known</li>
</ul>
<p>Email the coach to confirm your visit. Ask whether you can sit in on a class, watch a practice and eat a meal on campus.</p>
<h3>On campus: see a normal day</h3>
<p>Game days and tour days are polished. You want to see the ordinary days. Attend a class, watch a practice, eat in the dining hall, walk through a dorm. Notice how players talk to each other and to their coaches. Ask yourself the question from Step 6: <strong>if I got injured tomorrow and never played here, would I still want to be at this school?</strong></p>
<h3>Score it the same day</h3>
<p>Every campus starts to blur together after a few visits. Score each one the same day, while it's fresh, using the same six areas every time:</p>
<div class="tbl"><table><thead><tr><th>Area</th><th>What you're judging</th></tr></thead><tbody>
<tr><td><b>Academic</b></td><td>Your major, the classes you saw, academic support for athletes</td></tr>
<tr><td><b>Personal / Social</b></td><td>Could you picture yourself here, outside your sport?</td></tr>
<tr><td><b>Athletic</b></td><td>The level, the practice, how players are developed</td></tr>
<tr><td><b>Financial</b></td><td>What you learned about cost and aid</td></tr>
<tr><td><b>Facilities</b></td><td>Training, study spaces, dorms, dining</td></tr>
<tr><td><b>Coach &amp; program</b></td><td>The coaches, the culture, how the team treats each other</td></tr>
</tbody></table></div>
<p>The Campus Visit Scorecard on your dashboard keeps every visit in one place, so when it's time to decide in Step 12, you can compare schools fairly instead of by whichever visit happened last.</p>
<h3>After: thank the coach within two days</h3>
<p>Send a short thank-you email within two days. Mention something specific you saw or learned, and one reason the visit mattered to you. It's courteous, it keeps the conversation going, and many athletes forget to do it.</p>
<h3>Your moves for Step 11</h3>
<ol>
<li>Research the program and write your questions.</li>
<li>Confirm your visit with the coach by email.</li>
<li>Attend a class, a practice and a meal if you can.</li>
<li>Score your visit the same day.</li>
<li>Thank the coach by email within two days.</li>
</ol>
<blockquote>“Don't visit the campus they show you. Visit the campus you'd live on.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL V · EXPOSURE & ENGAGEMENT · STEP 11",t="Visit Campus",b="<p class='big'>Test your fit in person. Prepare, ask good questions and picture yourself there.</p><p class='meta'>Lesson 11 · Student SMART focus: Authentic · Grade 11 – Grade 12 fall · 15 minutes</p>",n="Step 11 closes Level V. It's where the four fit lenses from Step 6 meet a real campus.",cover=True),
 dict(k="THE HOOK",t="Brochure vs. Tuesday",b="<p class='big'>What does a college show you on a tour? What would you see on a normal Tuesday?</p>",n="HOOK (0–2 min). Make two quick lists on the board. The gap between them is why students should visit on purpose."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Explain official and unofficial visits</li><li>Prepare questions for four kinds of people</li><li>Plan to see a normal day on campus</li><li>Score a visit on six areas, the same day</li><li>Write a thank-you within two days</li></ol>",n="These match the Step 11 milestones: questions prepared (M1), every visit scored the same day (M2), and a thank-you within two days (M3)."),
 dict(k="WHY IT MATTERS",t="A visit shows what a website can't.",b="<p class='big'>The people, the pace, the place you'd live for four years.</p>",n="Ask students who has visited a college campus, for any reason. What surprised them?",cover=True),
 dict(k="TWO KINDS",t="Official and unofficial",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Unofficial</b><p>Your family pays. Any time.</p></div><div><b>Official</b><p>The college pays some costs. Start dates by level.</p></div></div>",n="Official visit start dates (Nov 2026): most DI sports Aug 1 before junior year; DII June 15 before junior year; DIII Jan 1 of junior year. Confirm each year."),
 dict(k="BEFORE",t="Four kinds of people to ask",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Coaches</b><p>fit, a typical week, academic support</p></div><div><b>Admissions &amp; aid</b><p>getting in, paying for it</p></div><div><b>Professors</b><p>your major, labs and schedule</p></div><div><b>Current students</b><p>what's great, what's hard</p></div></div>",n="Preparing questions for the visit ticks milestone S11-M1. The College Visit Card Deck will hold question cards for all four groups."),
 dict(k="BEFORE",t="Confirm and ask",b="<p class='big'>Email the coach to confirm. Ask to sit in on a class, watch a practice and eat a meal.</p>",n="Students rarely ask for these, and coaches usually say yes."),
 dict(k="ON CAMPUS",t="See a normal day",b="<ul class='q'><li>Attend a class</li><li>Watch a practice</li><li>Eat in the dining hall</li><li>Walk through a dorm</li><li>Watch how players talk to each other and their coaches</li></ul>",n="Remind students: game days and tour days are polished. Ordinary days tell the truth."),
 dict(k="ON CAMPUS",t="The injury question, again",b="<p class='big'>If you got injured tomorrow and never played here, would you still want to be at this school?</p>",n="Same question as Step 6's personal lens. Now they can answer it with real experience."),
 dict(k="SCORE IT",t="Six areas, same day",b="<div class='g3'><div><b>Academic</b></div><div><b>Personal / Social</b></div><div><b>Athletic</b></div><div><b>Financial</b></div><div><b>Facilities</b></div><div><b>Coach &amp; program</b></div></div><p>Score every visit the same day, the same way.</p>",n="These are the six areas on the dashboard's Campus Visit Scorecard. Scoring every visit the same day ticks milestone S11-M2."),
 dict(k="AFTER",t="Thank the coach within two days",b="<ul class='q'><li>Something specific you saw or learned</li><li>One reason the visit mattered to you</li><li>Short, and in your own words</li></ul>",n="A thank-you within two days ticks milestone S11-M3. Many athletes forget it, which is why it stands out."),
 dict(k="BIGGER PICTURE",t="Compare fairly",b="<p class='big'>Scored the same way, your visits let you compare schools fairly in Step 12, not by whichever visit happened last.</p>",n="Preview Step 12, Weigh Your Options & Select Best Fit."),
 dict(k="YOUR ACTION",t="Your moves for Step 11",b="<ol class='num'><li>Research the program and write your questions.</li><li>Confirm your visit with the coach by email.</li><li>Attend a class, a practice and a meal if you can.</li><li>Score your visit the same day.</li><li>Thank the coach by email within two days.</li></ol>",n="Close with the reflection: Could you see yourself on this campus? Why?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

GROUPS=[("co","Coaches",["How do you see me fitting into your program?","What does a typical week look like in season and out?","How do your players balance academics?"]),
("ad","Admissions and financial aid",["What does a strong applicant from my school look like?","What merit or need-based aid could I qualify for?","When are the application and aid deadlines?"]),
("pr","Professors",["What is my intended major like here?","Can athletes in my sport manage its labs and schedule?","How large are the classes?"]),
("st","Current students and players",["What do you love about this school?","What's hardest about being an athlete here?","What do you wish you'd known before you came?"])]
def questions():
    o=""
    for k,n,qs in GROUPS:
        o+=f"<p class='tsub'>{E(n)}</p><p class='meta'>Starters: {' · '.join(E(q) for q in qs)}</p><label>My questions<textarea data-k='q_{k}'></textarea></label>"
    return o

AREAS=[("ac","Academic"),("so","Personal / Social"),("at","Athletic"),("fi","Financial"),("fa","Facilities"),("cp","Coach & program")]
def scorecard():
    return "<label>School<input data-k='sc_school'></label><label>Visit date<input type='date' data-k='sc_date'></label><label>Official or unofficial?<input data-k='sc_type'></label><p>Rate each area 1–5 (5 = excellent).</p>"+"".join(f"<label>{E(n)} (1–5)<input data-k='sc_{k}' inputmode='numeric'></label>" for k,n in AREAS)+"<label>Would I still want to go here if I never played? Why?<textarea data-k='sc_injury'></textarea></label><label>One thing I'll remember<input data-k='sc_remember'></label>"

SORT=[("Asking a current player what's hardest about the team","H"),("Only seeing campus on a big game day","X"),("Scoring the visit a week later","X"),("Sitting in on a class in your intended major","H"),("Letting your parent ask all the questions","X"),("Emailing the coach a thank-you the next day","H"),("Eating a meal in the dining hall","H"),("Judging the school only on its training facility","X")]
WHY={"H":"It shows you what a normal day would really be like.","X":"It gives you a polished or partial picture, not the real one."}
def sort():
    o="<p>Does each choice make your visit <b>more useful</b> or <b>less useful</b>?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("H","More useful"),("X","Less useful")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“Only official visits matter.”","Unofficial visits count too, and most students make several before any official visit.","Which campus could you visit unofficially this year?"),
("“The tour tells me everything.”","Tours show the best parts. A class, a practice and a meal show a normal day.","What will you ask to see beyond the tour?"),
("“I'll remember how I felt about each school.”","Visits blur together fast. Score each one the same day.","Where will you score your next visit?"),
("“My parent should do the talking.”","Coaches want to hear from you. Parents can ask their own questions too.","What's one question only you can ask?"),
("“The nicest facilities mean the best fit.”","Facilities are one of six areas. People and culture matter more day to day.","Which area matters most to you?"),
("“A thank-you email is old-fashioned.”","It keeps the conversation going, and many athletes forget it.","What will you mention in your thank-you?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>My visit questions <em>Prepare · 20 min</em></summary><div class='tb'>
<p>Write questions for four kinds of people. Start from the starters, then make them yours.</p>{questions()}
<p class='meta'>Preparing your questions ticks milestone S11-M1 on your dashboard's Roadmap. The College Visit Card Deck will add question cards for all four groups.</p></div></details>
<details class='tool'><summary><span>2</span>More useful or less useful? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>Visit planner <em>Before you go</em></summary><div class='tb'>
<label>School<input data-k='vp_school'></label>
<label>Date and time<input data-k='vp_when'></label>
<label>Coach I confirmed with, and when<input data-k='vp_coach'></label>
{ck('vp',["Researched the program, roster and my major","Asked to sit in on a class","Asked to watch a practice","Planned a meal on campus","Planned to see a dorm","Brought my questions"])}</div></details>
<details class='tool'><summary><span>4</span>Same-day scorecard <em>Score it tonight</em></summary><div class='tb'>{scorecard()}
<p class='meta'>Enter the same scores in the Campus Visit Scorecard on your dashboard (Recruiting → Visits). Scoring every visit the same day ticks milestone S11-M2.</p></div></details>
<details class='tool'><summary><span>5</span>Thank-you email <em>Within two days</em></summary><div class='tb'>
<label>Coach and school<input data-k='ty_coach'></label>
<label>Something specific I saw or learned<textarea data-k='ty_specific'></textarea></label>
<label>One reason the visit mattered to me<textarea data-k='ty_why'></textarea></label>
<label>Date sent<input type='date' data-k='ty_date'></label>
<p class='meta'>A thank-you within two days ticks milestone S11-M3.</p></div></details>
<details class='tool'><summary><span>6</span>Official or unofficial? <em>Know the rules</em></summary><div class='tb'>
<ul><li><b>Unofficial:</b> your family pays; any time.</li><li><b>Official, most Division I sports:</b> from August 1 before junior year</li><li><b>Official, Division II:</b> from June 15 before junior year</li><li><b>Official, Division III:</b> from January 1 of junior year</li><li><b>NAIA:</b> no NCAA-style visit calendar</li></ul>
<label>My sport's official visit date, and where I checked<input data-k='ov_date'></label>
<p class='meta'>Dates as of November 2026. Check the NCAA website or ask your counselor each year.</p></div></details>
<details class='tool'><summary><span>7</span>Compare my visits <em>After two or more</em></summary><div class='tb'>
<label>Schools I've visited<textarea data-k='cmp_schools'></textarea></label>
<label>Which scored highest overall?<input data-k='cmp_top'></label>
<label>Which felt best, and does that match the scores?<textarea data-k='cmp_feel'></textarea></label>
<label>What I want to see on my next visit<input data-k='cmp_next'></label></div></details>
<details class='tool'><summary><span>8</span>Visit myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>9</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 11 your student-athlete visits campuses: preparing questions, seeing a normal day, scoring each visit the same day and thanking the coach within two days.</p>
<p>The most important idea: <b>visit the campus they'd live on, not just the one on the tour.</b> A class, a practice and a meal tell you more than a brochure.</p>
<p class='tsub'>Do this together</p><ol><li>Plan visits around the schools on your student's list, including at least one unofficial visit nearby.</li><li>Prepare your own questions for admissions and financial aid.</li><li>On the drive home, ask your student to score the visit before you share your opinion.</li></ol>
<p><b>Your role this step:</b> let your student lead with coaches and current players. Save your questions for admissions and financial aid, where they matter most.</p></div></details>
<details class='tool'><summary><span>10</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Visit the campus you'd live on, not just the tour. Ask to see a class, a practice and a meal.”</li><li>“Score every visit the same day, the same way, so you can compare fairly.”</li><li>“Thank the coach within two days. It keeps the conversation going.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Should I visit if they haven't contacted me?”</td><td>Yes. Unofficial visits are open to anyone, and showing up shows interest.</td></tr>
<tr><td>“What should I ask the coach?”</td><td>How they see you fitting in, what a typical week looks like, and how players handle academics.</td></tr>
<tr><td>“Can you call ahead for me?”</td><td>Offer to let the college coach know they're visiting and to share your read on the player.</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>11</span>Step 11 checklist <em>Every visit</em></summary><div class='tb'>
{ck('chk',["Wrote questions for coaches, admissions, professors and current students","Confirmed the visit with the coach by email","Attended a class, a practice or a meal","Scored the visit the same day","Entered it in the Campus Visit Scorecard","Thanked the coach within two days","Compared it with my other visits"])}
<p class='meta'>Step 11 is done when its three milestones tick on your dashboard's Roadmap: questions prepared, every visit scored the same day, and thank-yous sent within two days.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Visit Campus</h2>
<p class="lead">A short video lesson on preparing for a campus visit, seeing a normal day and scoring every visit the same way.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 11 video is coming soon"><b>Video coming soon</b><span>The Lesson 11 video will play here.</span></div>
</section>"""

DECK_PH="<div class='card' style='border:2px dashed #C9A54E'><span class='tag'>MILESTONE · S11-M1 · COMING SOON</span><b>College Visit Card Deck</b><p>Question cards for coaches, admissions, professors and current students, to bring on every visit.</p><span class='btn gh' aria-disabled='true' style='opacity:.6;cursor:default'>Coming soon</span></div>"

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 11 · Visit Campus · College Recruiting Readiness",KICKER="LESSON 11 · LEVEL V · EXPOSURE & ENGAGEMENT · STEP 11",TITLE="Visit Campus",
 SUB="Test your fit in person. Prepare, ask good questions, picture yourself there, and score every visit the same way.",
 FACTS="<li><b>When</b> Grade 11 – Grade 12 fall</li><li><b>SMART focus</b> Authentic</li><li><b>Tools</b> College Visit Card Deck (coming soon) · Campus Visit Scorecard</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Bring your questions on every visit and score it the same day.",
 GOALS="<li>Explain official and unofficial visits</li><li>Prepare questions for four kinds of people</li><li>Plan to see a normal day on campus</li><li>Score a visit on six areas, the same day</li><li>Write a thank-you within two days</li>",
 DONE_HEAD="STEP 11 IS DONE WHEN YOU",DONE="<li>Prepare your questions</li><li>Score every visit the same day</li><li>Send a thank-you within two days</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Visit Campus: See the Campus You'd Live On",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 11",POD_LEAD="A Recruit Ready Radio episode on making the most of a campus visit: the questions to ask, what to see and how to score it.",
 SLIDES_TITLE="Lesson 11 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 11 · Visit Campus",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Campus Visit Toolkit",TK_COUNT=11,TK_LEAD="Question planners, a same-day scorecard, a thank-you template and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="TOOLS FOR STEP 11",TOOLS_LEAD="Step 11's milestones are ticked by hand on your Roadmap. The College Visit Card Deck is coming soon; the Campus Visit Scorecard is on your dashboard now.",
 TOOLCARDS=DECK_PH+common.toolcard("MILESTONE · S11-M2","Campus Visit Scorecard","Score every visit on the same six areas, the same day, under Recruiting → Visits on your dashboard.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Level VI, Align &amp; Commit. Step 12, Weigh Your Options &amp; Select Best Fit — compare net cost, decide with a framework and commit.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 11 of 13 · Visit Campus",KEY="crs:lesson11:v1",lines=[])
import os; os.makedirs("lesson11",exist_ok=True)
print(common.render(cfg,"lesson11/index.html"))
