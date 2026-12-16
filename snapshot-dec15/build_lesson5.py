import html, common
E=html.escape
DASH=common.DASH
ACAD="https://claude.ai/artifact/VRV8SkKvKeyCFQ2W6CFuJ2"
NCAA_EC="https://www.ncaa.org/sports/2021/2/8/about-eligibility-center.aspx"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 5, built on the framework's Step 5 actions and the Academic Edge Planner. Eligibility rules were checked against the NCAA and NAIA in November 2026; confirm them each year.</p>
<h3>The part of recruiting you control most</h3>
<p>You can't control how tall you grow, which coach shows up to your game, or how many players a college needs at your position. You <em>can</em> control your grades. That's why Step 5 opens Level III, Pathways: <strong>academics are the engine behind every pathway</strong>, in sport and beyond it.</p>
<p>There's a reason it's called student-athlete, with “student” first. Every college coach has to ask three questions about you, and two of them are about the classroom.</p>
<h3>Three doors your grades open</h3>
<div class="tbl"><table><thead><tr><th>Door</th><th>The question</th><th>What decides it</th></tr></thead><tbody>
<tr><td><b>Eligibility</b></td><td>Can you compete?</td><td>NCAA Division I and II, and the NAIA, set academic minimums</td></tr>
<tr><td><b>Admission</b></td><td>Can you get in?</td><td>Each college's own admission standards</td></tr>
<tr><td><b>Money</b></td><td>Can your family afford it?</td><td>Academic merit aid, which can stack with athletic aid (and at Division III, it's the main aid there is)</td></tr>
</tbody></table></div>
<p>A coach who loves your game still can't sign you if you're not eligible or can't be admitted. Strong grades mean a coach never has to wonder.</p>
<h3>Not every class counts: core courses</h3>
<p>For NCAA Divisions I and II, only <strong>core courses</strong> count toward eligibility. These are academic courses in English, math, natural or physical science, social science and a few others, like world languages. Your school has its own list of NCAA-approved core courses on the NCAA Eligibility Center website. Your counselor can show you where to find it.</p>
<p>Your <strong>core-course GPA</strong> uses only those courses. It's often different from your regular GPA, so you need to know both.</p>
<h3>What each level asks for</h3>
<div class="tbl"><table><thead><tr><th>Level</th><th>Academic rule (as of 2026)</th></tr></thead><tbody>
<tr><td><b>NCAA Division I</b></td><td>16 core courses and a 2.3 core-course GPA. Ten of them, seven in English, math or science, must be done before your senior year starts (the 10/7 rule).</td></tr>
<tr><td><b>NCAA Division II</b></td><td>16 core courses and a 2.2 core-course GPA.</td></tr>
<tr><td><b>NCAA Division III</b></td><td>No NCAA academic minimum. Each college sets its own admission standards, and many are selective.</td></tr>
<tr><td><b>NAIA</b></td><td>Graduate high school with a 2.30 GPA, or meet two of three: a 2.0 GPA, a minimum test score, or a top-half class rank.</td></tr>
<tr><td><b>Junior college (NJCAA)</b></td><td>Graduate high school or earn an equivalency diploma.</td></tr>
</tbody></table></div>
<p>The NCAA no longer requires SAT or ACT scores for eligibility, but some colleges still use them for admission or scholarships. Ask each school on your list.</p>
<h3>Why ninth through eleventh grade matter most</h3>
<p>Under the Division I 10/7 rule, the ten core courses you finish before senior year <strong>lock in</strong> when senior year starts. You can't go back and retake them to raise your GPA for eligibility. So the grades you earn now aren't practice. They count.</p>
<p>The minimum is just the floor. Coaches and admission offices look for students who are well above it.</p>
<h3>Plan all four years</h3>
<p>Sit down with your counselor and map your courses for all four years. Make sure you'll finish 16 core courses in the right subjects, on time. Then look past eligibility: <strong>which courses move you toward the career you're curious about?</strong> If you're thinking about nursing, engineering or business, the right math and science classes matter now.</p>
<p>The Academic Edge Planner does the math for you: it calculates your core-course GPA, checks your four-year plan against Division I and II rules, and saves your semester goal.</p>
<h3>Set one goal for this semester</h3>
<p>Pick one academic goal you can measure: raise a grade, finish a project early, meet with a teacher every week. Write it in your Tracker and check it at the end of the semester. Small academic habits, like the ones you built in Step 4, add up across four years.</p>
<h3>Your moves for Step 5</h3>
<ol>
<li>Find your school's approved core course list.</li>
<li>Calculate your core-course GPA with your counselor.</li>
<li>Compare your courses with each level's rules.</li>
<li>Map your courses to your future goals.</li>
<li>Set one academic goal in your Tracker.</li>
</ol>
<blockquote>“Your transcript is the one recruiting tool that never has a bad game.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL III · PATHWAYS · STEP 5",t="Understand the Power of Academics",b="<p class='big'>Grades decide where you can go, whether you can compete and what aid you can earn.</p><p class='meta'>Lesson 5 · Student SMART focus: Strategic · Grade 10 fall · 15 minutes</p>",n="Level III, Pathways, connects who students are (Level II) to the pathways open to them. Academics come first because they power every pathway.",cover=True),
 dict(k="THE HOOK",t="What can you control?",b="<ul class='q'><li>Your height?</li><li>Which coach watches your game?</li><li>How many players a college needs?</li><li><b>Your grades?</b></li></ul>",n="HOOK (0–2 min). Read each one and have students answer 'yes' or 'no' out loud. Land on grades: the part of recruiting they control most."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Name the three doors academics open</li><li>Explain what a core course and a core-course GPA are</li><li>Compare the academic rules at each level</li><li>Explain why grades 9–11 lock in for Division I</li><li>Set one academic goal for this semester</li></ol>",n="Objectives tie to the Step 5 milestones: core GPA (M1), four-year plan (M2), semester goal (M3)."),
 dict(k="WHY IT MATTERS",t="Three doors",b="<div class='g3'><div><b>Eligibility</b><p>Can you compete?</p></div><div><b>Admission</b><p>Can you get in?</p></div><div><b>Money</b><p>Can your family afford it?</p></div></div>",n="A coach who loves a player still can't sign one who isn't eligible or can't be admitted. And at Division III, academic merit aid is the main aid available."),
 dict(k="CORE COURSES",t="Not every class counts",b="<p class='big'>For NCAA Divisions I and II, only NCAA-approved core courses count toward eligibility.</p><p>English · math · natural or physical science · social science · a few others, like world languages</p>",n="Show students how to find your school's approved course list on the NCAA Eligibility Center site. Point out a course they might assume counts but doesn't."),
 dict(k="CORE COURSES",t="Two GPAs",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Regular GPA</b><p>Every class on your transcript</p></div><div><b>Core-course GPA</b><p>Only NCAA-approved core courses</p></div></div><p>They're often different. Know both.</p>",n="The Academic Edge Planner calculates the core-course GPA. Calculating it ticks milestone S05-M1."),
 dict(k="THE RULES",t="What each level asks for",b="<ul class='q'><li><b>Division I:</b> 16 core courses · 2.3 core GPA · 10/7 rule</li><li><b>Division II:</b> 16 core courses · 2.2 core GPA</li><li><b>Division III:</b> each college's own admission standards</li><li><b>NAIA:</b> 2.30 GPA, or two of three other measures</li><li><b>Junior college:</b> high school diploma or equivalent</li></ul>",n="Rules as of November 2026; check the NCAA and NAIA sites each year. Remind students that these are minimums, not targets."),
 dict(k="THE RULES",t="The 10/7 rule",b="<div class='g3'><div><b class='L'>10</b><b>core courses</b><p>done before senior year</p></div><div><b class='L'>7</b><b>of them</b><p>in English, math or science</p></div><div><b class='L'>🔒</b><b>locked</b><p>when senior year starts</p></div></div>",n="Division I only. The ten courses can't be retaken to raise the GPA once senior year starts. That's why ninth- and tenth-grade grades matter."),
 dict(k="THE RULES",t="No test scores required",b="<p class='big'>The NCAA no longer requires SAT or ACT scores for eligibility.</p><p>Some colleges still use them for admission or scholarships. Ask each school on your list.</p>",n="Students hear mixed messages about tests. The NCAA dropped the test requirement for Divisions I and II; individual colleges set their own policies."),
 dict(k="THE MINIMUM",t="The minimum is the floor, not the goal.",b="<p class='big'>Coaches and admission offices look for students well above the minimum.</p>",n="Ask: if two players are equally good, and one has a 2.3 and the other a 3.4, who does the coach call first?",cover=True),
 dict(k="PLAN IT",t="Map all four years",b="<ul class='smart wide'><li><b>CHECK</b> 16 core courses, the right subjects <span>on time for each level you're considering</span></li><li><b>LOOK AHEAD</b> Courses toward your future <span>nursing, engineering, business…</span></li><li><b>SAVE</b> Your plan on file <span>with your counselor and in the Academic Edge Planner</span></li></ul>",n="A full four-year plan in the Academic Edge Planner ticks milestone S05-M2. Encourage students to book a counselor meeting this month."),
 dict(k="THIS SEMESTER",t="One academic goal",b="<p class='big'>Pick one goal you can measure, write it down and check it at the end of the semester.</p><p>Raise one grade · meet with a teacher weekly · finish projects a day early</p>",n="A written semester goal in the Academic Edge Planner ticks milestone S05-M3. Connect it to the academic habit from Step 4."),
 dict(k="YOUR ACTION",t="Your moves for Step 5",b="<ol class='num'><li>Find your school's approved core course list.</li><li>Calculate your core-course GPA with your counselor.</li><li>Compare your courses with each level's rules.</li><li>Map your courses to your future goals.</li><li>Set one academic goal in your Tracker.</li></ol>",n="Close with the reflection: Which course will move you toward your future?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

def courses():
    rows="".join(f"<tr><td><input data-k='c{i}_name' aria-label='Course {i+1} name'></td><td><input data-k='c{i}_grade' aria-label='Course {i+1} grade'></td><td style='text-align:center'><input type='checkbox' data-k='c{i}_core' aria-label='Course {i+1} is on the NCAA core list'></td></tr>" for i in range(7))
    return f"<div class='tbl'><table><thead><tr><th>Course</th><th>Grade now</th><th>On the core list?</th></tr></thead><tbody>{rows}</tbody></table></div>"

LEVELS=[("d1","NCAA Division I","16 core courses · 2.3 core GPA · 10/7 rule"),("d2","NCAA Division II","16 core courses · 2.2 core GPA"),("d3","NCAA Division III","Each college's own admission standards"),("naia","NAIA","2.30 GPA, or two of three: 2.0 GPA, minimum test score, top-half class rank"),("juco","Junior college","High school diploma or equivalent")]
def levels():
    o="<div class='tbl'><table><thead><tr><th>Considering?</th><th>Level</th><th>Academic rule (2026)</th></tr></thead><tbody>"
    o+="".join(f"<tr><td style='text-align:center'><input type='checkbox' data-k='lv_{k}' aria-label='Considering {n}'></td><td><b>{n}</b></td><td>{r}</td></tr>" for k,n,r in LEVELS)
    return o+"</tbody></table></div>"

def plan():
    cats=[("en","English"),("ma","Math"),("sc","Science"),("ss","Social science"),("ot","Other core (world language, extra English, math or science)")]
    return "".join(f"<p class='tsub'>Grade {g}</p>"+"".join(f"<label>{n}<input data-k='p{g}_{k}'></label>" for k,n in cats) for g in (9,10,11,12))

SORT=[("Taking a third year of math instead of a free period","O","Math is one of the 10/7 subjects, and colleges like to see it."),
("Waiting until senior year to raise my grades","C","For Division I, ten core courses lock when senior year starts."),
("Asking my counselor for the school's NCAA core course list","O","You can't plan around a list you haven't seen."),
("Assuming every class on my schedule counts as core","C","Only approved core courses count toward NCAA eligibility."),
("Taking a world language for two years","O","It can count as core and helps with admission at many colleges."),
("Aiming for exactly a 2.3 core GPA","C","That's the floor. Coaches and admission offices look for students well above it."),
("Picking courses that connect to a career I'm curious about","O","It keeps doors open beyond your sport."),
("Skipping a test because the NCAA doesn't require scores","C","Some colleges still use test scores for admission or scholarships. Check first.")]
def sort():
    o="<p>Does each choice <b>open doors</b> or <b>close doors</b>?</p>"
    for i,(c,a,why) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("O","Opens doors"),("C","Closes doors")))+f"</div><p class='sfb' hidden><b></b> {E(why)}</p></div>"
    return o

MYTHS=[("“If I'm good enough, grades won't matter.”","Coaches can't sign a player who isn't eligible or can't be admitted.","Which level's rules would your grades meet today?"),
("“My GPA is my GPA.”","Your NCAA core-course GPA uses only approved core courses, and it's often different from your regular GPA.","Do you know your core-course GPA?"),
("“I'll fix my grades senior year.”","For Division I, ten core courses lock in when senior year starts.","Which class could you raise this semester?"),
("“Division III is easy to get into.”","Division III colleges set their own admission standards, and many are highly selective.","Have you looked up the admission profile of a Division III school you like?"),
("“Academic money is only for straight-A students.”","Many colleges offer merit aid at a range of GPAs, and it can stack with athletic aid.","Which colleges on your list offer merit aid?"),
("“I need an SAT score to be eligible.”","The NCAA no longer requires test scores, but some colleges still use them for admission.","Do the schools on your list require a test?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>Is it a core course? <em>Check · 10 min</em></summary><div class='tb'>
<p>List your classes this year. Then find your school's NCAA-approved core course list (your counselor can show you) and tick each class that's on it.</p>{courses()}
<p><a class='btn gh' href='{NCAA_EC}' target='_blank' rel='noopener noreferrer'>About the NCAA Eligibility Center →</a></p>
<p class='meta'>Your school's list is on the Eligibility Center site. Search by your high school's name.</p></div></details>
<details class='tool'><summary><span>2</span>The rules at each level <em>Reference · 5 min</em></summary><div class='tb'>
<p>Tick every level you're considering. You should meet the rules for all of them.</p>{levels()}
<p class='meta'>Rules as of November 2026. Check the NCAA and NAIA websites each year; they change.</p></div></details>
<details class='tool'><summary><span>3</span>Opens doors or closes doors? <em>Sort · 10 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>4</span>My four-year plan: a first sketch <em>Plan · 15 min</em></summary><div class='tb'>
<p>Sketch your core courses for all four years, then build the real plan in the Academic Edge Planner with your counselor. Division I and II both need 16 core courses.</p>{plan()}
<label>A career or major I'm curious about:<input data-k='p_career'></label>
<label>Courses that move me toward it:<input data-k='p_courses'></label>
<p><a class='btn' href='{ACAD}' target='_blank' rel='noopener noreferrer'>Open the Academic Edge Planner →</a></p></div></details>
<details class='tool'><summary><span>5</span>My semester goal <em>Goal · 5 min</em></summary><div class='tb'>
<label>My academic goal this semester:<input data-k='g_goal' placeholder='Raise my chemistry grade from a C+ to a B'></label>
<label>Why it matters to me:<input data-k='g_why'></label>
<label>What I'll do each week:<input data-k='g_week' placeholder='Go to Tuesday help sessions'></label>
<label>How I'll know I hit it:<input data-k='g_measure'></label>
<label>Check-in date:<input data-k='g_date' type='date'></label>
<p class='meta'>Save the final version in the Academic Edge Planner. It ticks milestone S05-M3.</p></div></details>
<details class='tool'><summary><span>6</span>Academic myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>7</span>Counselor meeting prep <em>Before you go · 10 min</em></summary><div class='tb'>
<p>Book a meeting with your counselor. Bring these questions:</p>
<ol><li>Where is our school's NCAA-approved core course list?</li><li>What is my core-course GPA right now?</li><li>Am I on track for 16 core courses, and for the 10/7 rule if I'm considering Division I?</li><li>Which courses fit the career or major I'm curious about?</li><li>Have I registered with the NCAA Eligibility Center (the free Profile Page is fine for now)?</li></ol>
<label>Meeting date:<input data-k='m_date' type='date'></label>
<label>What I learned:<textarea data-k='m_notes'></textarea></label>
<label>What I need to change:<textarea data-k='m_change'></textarea></label></div></details>
<details class='tool'><summary><span>8</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> your student-athlete has started Level III, Pathways. Step 5 is about the part of recruiting they control most: academics.</p>
<p>The most important idea: <b>grades open three doors</b>: eligibility to compete, admission, and academic money. For NCAA Division I, the core courses finished before senior year lock in when senior year starts, so ninth- through eleventh-grade grades matter a great deal.</p>
<p class='tsub'>Questions to ask your student</p><ol><li>What's the difference between your regular GPA and your core-course GPA?</li><li>Which levels are you considering, and what do they require academically?</li><li>What's your academic goal this semester? How can we help?</li><li>When are you meeting with your counselor about your four-year plan?</li></ol>
<p><b>Your role this step:</b> help your student meet with their counselor, and ask about the plan, not just the report card. If a class is a struggle, help them find support early (a teacher's help sessions, a tutor or a study group).</p>
<p><b>Money note:</b> academic merit aid can stack with athletic aid, and at Division III it's the main aid available. Strong grades can lower your family's cost at many colleges.</p></div></details>
<details class='tool'><summary><span>9</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Your grades are the part of recruiting you control most. They decide whether you can compete, get in and get money.”</li><li>“Only core courses count for NCAA eligibility, and for Division I, the grades you earn before senior year lock in.”</li><li>“The minimum is the floor. I want to be able to tell a college coach you're well above it.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Coach, do college coaches really check grades?”</td><td>“Yes. One of the first things they ask about is your transcript.”</td></tr>
<tr><td>“What GPA do I need?”</td><td>“The minimum depends on the level, but aim well above it. Let's look at the rules together.”</td></tr>
<tr><td>“Do I need the SAT?”</td><td>“The NCAA doesn't require it for eligibility, but some colleges do for admission. Check each school.”</td></tr>
<tr><td>“I'm struggling in a class. What should I do?”</td><td>“Talk to that teacher this week, and tell me if practice is getting in the way of help sessions.”</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>10</span>Step 5 checklist <em>This month</em></summary><div class='tb'>
{ck('chk',["Found my school's NCAA-approved core course list","Calculated my core-course GPA in the Academic Edge Planner","Compared my courses with the rules for each level I'm considering","Built my four-year plan in the Academic Edge Planner","Met with my counselor about my plan","Wrote one academic goal for this semester","Talked with my family using the conversation guide"])}
<p class='meta'>Step 5 is done when its three milestones tick on your dashboard's Roadmap: core GPA calculated, four-year plan on file, and a semester goal set.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Understand the Power of Academics</h2>
<p class="lead">A short video lesson on core courses, eligibility rules at each level and why your grades open doors.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 5 video is coming soon"><b>Video coming soon</b><span>The Lesson 5 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 5 · Understand the Power of Academics · College Recruiting Readiness",KICKER="LESSON 5 · LEVEL III · PATHWAYS · STEP 5",TITLE="Understand the Power of Academics",
 SUB="Grades decide where you can go, whether you can compete and what aid you can earn. They're the part of recruiting you control most.",
 FACTS="<li><b>When</b> Grade 10 fall</li><li><b>SMART focus</b> Strategic</li><li><b>Tool</b> Academic Edge Planner</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish with the Academic Edge Planner and a counselor meeting.",
 GOALS="<li>Name the three doors academics open</li><li>Explain core courses and the core-course GPA</li><li>Compare the academic rules at each level</li><li>Explain why grades lock in for Division I</li><li>Set one academic goal for this semester</li>",
 DONE_HEAD="STEP 5 IS DONE WHEN YOU",DONE="<li>Calculate your core-course GPA</li><li>Put a four-year plan on file</li><li>Set an academic goal for this semester</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Understand the Power of Academics: The Part You Control",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 5",POD_LEAD="A Recruit Ready Radio episode on core courses, the rules at every level and how your grades open doors in recruiting and beyond.",
 SLIDES_TITLE="Lesson 5 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 5 · Understand the Power of Academics",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Academic Edge Toolkit",TK_COUNT=10,TK_LEAD="Worksheets, a counselor-meeting guide and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 5",TOOLS_LEAD="The Academic Edge Planner ticks all three Step 5 milestones. Paste its Copy for dashboard line under Step 5 on your Roadmap if it doesn't tick on its own.",
 TOOLCARDS=common.toolcard("MILESTONES · S05-M1, M2, M3","Academic Edge Planner","Calculate your NCAA core-course GPA, map 16 core courses across four years and save your semester goal.",ACAD,"Open the Academic Edge Planner")+common.toolcard("OFFICIAL SOURCE","NCAA Eligibility Center","Find your school's approved core course list and create your free Profile Page.",NCAA_EC,"Visit the Eligibility Center")+common.toolcard("YOUR TRACKER","CRR Dashboard","See your Step 5 milestones tick on the Roadmap, and keep your academic goal where you'll see it.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 6, Find Your Best Fit — score colleges through academic, personal, athletic and financial fit, and build a list across levels.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 5 of 13 · Understand the Power of Academics",KEY="crs:lesson5:v1",lines=[])
import os; os.makedirs("lesson5",exist_ok=True)
print(common.render(cfg,"lesson5/index.html"))
