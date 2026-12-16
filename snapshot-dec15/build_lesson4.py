import html, common
E=html.escape
DASH=common.DASH
WHEEL="https://claude.ai/artifact/JwwnAujYtWwCjyXDUen4qE"
GS="https://claude.ai/artifact/K75E9vsBwsdcNc8vFZQtMU"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 4, built on the framework's Step 4 actions, the Wheel of Recruiting Success and the Goal Stack Planner.</p>
<h3>Motivation gets you started. Habits keep you going.</h3>
<p>In Step 3 you found your why, built your goal pyramid and wrote your identity statement. That's the top of the pyramid. Step 4 is about the base: <strong>the small things you do every week that make the big goal real.</strong></p>
<p>Here's the honest truth about motivation: it comes and goes. You'll feel fired up after a great game or a good talk with a coach. You'll feel flat after a loss, a bad test or a long week. If your progress depends on how you feel, it will stall. Habits don't care how you feel. That's why they work.</p>
<h3>Start with an honest check: retake the Wheel</h3>
<p>Back in Step 1 you took the Wheel of Recruiting Success as your Baseline. It rated eight areas of your life as a student-athlete, from athletic development and academics to time management, your support system and mental toughness.</p>
<p>Now retake it and put the two side by side. Where did you grow? Where did you slip? Which area is lowest right now? <strong>Your lowest area is usually where a new habit will help the most.</strong></p>
<h3>One habit for each commitment</h3>
<p>Your goal pyramid covers four commitments. In Step 4, you choose one habit for each:</p>
<div class="tbl"><table><thead><tr><th>Commitment</th><th>What it covers</th><th>A habit might look like</th></tr></thead><tbody>
<tr><td><b>Your sport</b></td><td>Skills, strength, film, recovery</td><td>20 minutes of position work on my own, three days a week</td></tr>
<tr><td><b>Your academics</b></td><td>Grades, study habits, staying eligible</td><td>Check my grades in the portal every Sunday night</td></tr>
<tr><td><b>Your recruiting</b></td><td>Research, organization, later outreach</td><td>Research one college program in depth each week</td></tr>
<tr><td><b>Yourself</b></td><td>Sleep, balance, the people who matter</td><td>Eight hours of sleep on school nights</td></tr>
</tbody></table></div>
<p>One habit per commitment. Not five. You can add more later, once these four are automatic.</p>
<h3>Make it small, specific and scheduled</h3>
<p>“Work harder in school” isn't a habit. It's a wish. A real habit answers three questions: <strong>what exactly, when, and for how long?</strong></p>
<ul>
<li><b>Too vague:</b> “Get better at soccer.”</li>
<li><b>Ready to go:</b> “Twenty minutes of first-touch work in the backyard, Monday, Wednesday and Friday after dinner.”</li>
</ul>
<p>Then block the time in your weekly schedule, the same way practice is on the calendar. If it doesn't have a time, it doesn't happen.</p>
<h3>Track it for four weeks</h3>
<p>Check off your habits every day for four weeks in the Goal Stack Planner. Four weeks is long enough to hit a busy stretch, a tough game week or a big test, and that's the point. Anyone can keep a habit when life is easy.</p>
<p>You will miss a day. Everyone does. The rule is simple: <strong>miss once, get back on track the next day.</strong> One missed day is a slip. Two in a row starts a new pattern.</p>
<h3>Plan for the busy weeks</h3>
<p>Your season, your schoolwork and later your recruiting will all get busy at the same time. Decide now what you'll do when that happens. An “if, then” plan helps: <em>“If I have a game on a school night, then I'll do ten minutes of review on the bus instead of thirty at home.”</em> A smaller version of the habit still counts.</p>
<h3>Commitment is a mindset</h3>
<p>Grit isn't about never struggling. It's about coming back after you struggle. When a habit slips, don't decide you're “bad at this.” Look at what got in the way, adjust the plan, and start again tomorrow. That's what committing to the process means.</p>
<p>These routines also start the <strong>Three Habits</strong> you'll use at every level of this journey: <b>Be Informed &amp; Organized</b>, <b>Be Realistic &amp; Resilient</b> and <b>Prioritize Health &amp; Wellness</b>.</p>
<h3>Your moves for Step 4</h3>
<ol>
<li>Retake the Wheel of Recruiting Success and compare it with your Baseline.</li>
<li>Choose one habit for each commitment.</li>
<li>Block time for each habit in your weekly schedule.</li>
<li>Check off your habits every day for four weeks.</li>
<li>Review your progress with a coach or counselor.</li>
</ol>
<blockquote>“Your goals tell you where you're going. Your habits decide whether you get there.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL II · DISCOVER · STEP 4",t="Commit to the Process",b="<p class='big'>Motivation gets you started. Habits keep you going.</p><p class='meta'>Lesson 4 · Student SMART focus: Motivated · Grade 9 spring – summer before Grade 10 · 15 minutes</p>",n="Step 3 built the top of the goal pyramid. Step 4 builds the base: the weekly habits that make the goal real.",cover=True),
 dict(k="THE HOOK",t="Rate your week",b="<p class='big'>On a scale of 1 to 10, how consistent were you last week, in school, in your sport and with sleep?</p><p>Hold up fingers. No judgment.</p>",n="HOOK (0–2 min). Have students show a number with their fingers. Ask a few: what got in the way? You'll hear 'I was busy' and 'I didn't feel like it.' Both are what this lesson solves."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Compare your Wheel retake with your Baseline</li><li>Choose one habit for each of the four commitments</li><li>Write a habit that is small, specific and scheduled</li><li>Make an if-then plan for busy weeks</li><li>Explain how you'll track your habits for four weeks</li></ol>",n="Objectives 1, 2 and 5 match the three Step 4 milestones on the dashboard."),
 dict(k="WHY IT MATTERS",t="Motivation comes and goes.",b="<p class='big'>If your progress depends on how you feel, it will stall. Habits don't care how you feel.</p>",n="Ask: when do you feel most motivated? Least? Point out that both happen to everyone, including college athletes. The ones who last have routines that don't depend on mood."),
 dict(k="STEP ONE",t="Retake the Wheel",b="<ul class='q'><li>Where did you <b>grow</b> since your Baseline?</li><li>Where did you <b>slip</b>?</li><li>Which area is <b>lowest</b> right now?</li></ul><p>Your lowest area is usually where a new habit helps most.</p>",n="Give students 10 minutes with the Wheel if they haven't retaken it. Retaking it ticks milestone S04-M1. Tool 1 in the toolkit is a side-by-side comparison."),
 dict(k="THE FOUR COMMITMENTS",t="One habit for each",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Your sport</b><p>Skills, strength, film, recovery</p></div><div><b>Your academics</b><p>Grades, study habits, eligibility</p></div><div><b>Your recruiting</b><p>Research and organization</p></div><div><b>Yourself</b><p>Sleep, balance, people who matter</p></div></div>",n="Same four commitments as the goal pyramid in Step 3. One habit each, not five. Students can add more once these are automatic."),
 dict(k="MAKE IT REAL",t="Small. Specific. Scheduled.",b="<ul class='smart wide'><li><b>WHAT</b> Exactly what you'll do <span>“First-touch work,” not “get better”</span></li><li><b>WHEN</b> The days and the time <span>Mon, Wed, Fri after dinner</span></li><li><b>HOW LONG</b> Minutes, not hours <span>Twenty minutes</span></li></ul>",n="Write a vague habit on the board ('study more') and have the class rebuild it together using the three questions."),
 dict(k="MAKE IT REAL",t="Too vague or ready to go?",b="<ul class='q'><li><b>Too vague:</b> “Get better at soccer.”</li><li><b>Ready to go:</b> “Twenty minutes of first-touch work in the backyard, Monday, Wednesday and Friday after dinner.”</li></ul>",n="Tool 3 is a sort activity on this idea. Run it as a quick whole-class poll if you're short on time."),
 dict(k="MAKE IT REAL",t="If it doesn't have a time, it doesn't happen.",b="<p class='big'>Block your habits in your weekly schedule, the same way practice is on the calendar.</p>",n="Have students open their phone calendar or a paper planner and block one habit right now.",cover=True),
 dict(k="TRACK IT",t="Four weeks",b="<div class='g3'><div><b class='L'>4</b><b>weeks of tracking</b><p>long enough to hit a busy stretch</p></div><div><b class='L'>1</b><b>missed day</b><p>is a slip. Get back on track.</p></div><div><b class='L'>2</b><b>in a row</b><p>starts a new pattern. Don't let it.</p></div></div>",n="Students track in the Goal Stack Planner. Four tracked weeks ticks milestone S04-M3. Normalize missing a day; the skill is getting back on track."),
 dict(k="BUSY WEEKS",t="Make an if-then plan",b="<p class='big'>“If I have a game on a school night, then I'll do ten minutes of review on the bus.”</p><p>A smaller version of the habit still counts.</p>",n="Have each student write one if-then plan for their busiest night of the week. Tool 6 has space for three."),
 dict(k="MINDSET",t="Grit is coming back.",b="<p class='big'>Grit isn't never struggling. It's coming back after you struggle.</p><p>When a habit slips: look at what got in the way, adjust the plan, start again tomorrow.</p>",n="Share a time you had to restart a habit. Students need to hear that adults slip too."),
 dict(k="BIGGER PICTURE",t="The Three Habits start here",b="<div class='g3'><div><b>Be Informed &amp; Organized</b><p>Know the rules, track every detail</p></div><div><b>Be Realistic &amp; Resilient</b><p>Honest feedback, bounce back</p></div><div><b>Prioritize Health &amp; Wellness</b><p>Body, mind and life beyond sport</p></div></div>",n="The Three Habits run through every level of the framework. The routines students build in Step 4 are their first practice of all three."),
 dict(k="YOUR ACTION",t="Your moves for Step 4",b="<ol class='num'><li>Retake the Wheel and compare it with your Baseline.</li><li>Choose one habit for each commitment.</li><li>Block time for each habit in your weekly schedule.</li><li>Check off your habits every day for four weeks.</li><li>Review your progress with a coach or counselor.</li></ol>",n="The Wheel retake ticks S04-M1; the Goal Stack Planner ticks S04-M2 (a habit for each commitment) and S04-M3 (four weeks tracked). Close with the reflection: Which commitment needs the most work right now?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

WHEEL_AREAS=["Athletic Development","Recruitment & Exposure","Mental Toughness & Focus","Character & Leadership","Time Management & Balance","Support System","Academic Achievement","College Fit & Decision-Making"]
def wheel_table():
    rows="".join(f"<tr><td><b>{E(a)}</b></td><td><input data-k='wb{i}' inputmode='numeric' aria-label='{E(a)} Baseline score'></td><td><input data-k='wn{i}' inputmode='numeric' aria-label='{E(a)} score now'></td></tr>" for i,a in enumerate(WHEEL_AREAS))
    return f"<div class='tbl'><table><thead><tr><th>Area</th><th>Baseline</th><th>Now</th></tr></thead><tbody>{rows}</tbody></table></div>"

COMMITS=[("sp","Your sport"),("ac","Your academics"),("rc","Your recruiting"),("me","Yourself")]
def habit_table():
    rows="".join(f"<tr><td><b>{n}</b></td><td><input data-k='h_{k}_what' aria-label='{n}: what'></td><td><input data-k='h_{k}_when' aria-label='{n}: when'></td><td><input data-k='h_{k}_min' aria-label='{n}: how long'></td></tr>" for k,n in COMMITS)
    return f"<div class='tbl'><table><thead><tr><th>Commitment</th><th>What exactly</th><th>When</th><th>How long</th></tr></thead><tbody>{rows}</tbody></table></div>"

def tracker():
    rows="".join(f"<tr><td><b>{n}</b></td>"+"".join(f"<td style='text-align:center'><input type='checkbox' data-k='t_{k}_{w}' aria-label='{n}, week {w}: hit my target'></td>" for w in range(1,5))+"</tr>" for k,n in COMMITS)
    return f"<div class='tbl'><table><thead><tr><th>Hit my target this week?</th><th>Wk 1</th><th>Wk 2</th><th>Wk 3</th><th>Wk 4</th></tr></thead><tbody>{rows}</tbody></table></div>"

DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
def week():
    return "<div class='tbl'><table><thead><tr><th>Day</th><th>What's already on it</th><th>Habit and time</th></tr></thead><tbody>"+"".join(f"<tr><td><b>{d}</b></td><td><input data-k='wk_on_{i}' aria-label='{d}: what is already scheduled'></td><td><input data-k='wk_h_{i}' aria-label='{d}: habit and time'></td></tr>" for i,d in enumerate(DAYS))+"</tbody></table></div>"

SORT=[("“Study more.”","V","No what, no when, no how long."),
("“Review my notes for 20 minutes before bed on Monday, Tuesday and Thursday.”","R","Specific, scheduled and small enough to do."),
("“Get stronger.”","V","Which exercises, which days, how long?"),
("“Three 30-minute lifts a week: Tuesday, Thursday and Saturday mornings.”","R","It says exactly what and when."),
("“Be better about recruiting.”","V","What would you actually do this week?"),
("“Research one college program in depth every Sunday afternoon.”","R","One clear action, one set time."),
("“Sleep more.”","V","How much, and what has to change to get it?"),
("“Phone on the charger in the kitchen by 10:15 on school nights.”","R","A specific action that makes eight hours possible.")]
def sort():
    o="<p>Is each habit <b>Ready to go</b> (what, when and how long are clear) or <b>Too vague</b>?</p>"
    for i,(c,a,why) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("R","Ready to go"),("V","Too vague")))+f"</div><p class='sfb' hidden><b></b> {E(why)}</p></div>"
    o+="<label>Rewrite one vague habit so it's ready to go:<textarea data-k='rewrite'></textarea></label>"
    return o

MYTHS=[("“I just need more motivation.”","Motivation comes and goes. A habit with a set time gets done on the days you don't feel like it.","What's one thing you do every day without thinking about it?"),
("“Bigger goals need bigger habits.”","Small habits you keep beat big plans you drop. Twenty minutes, three times a week, adds up.","What's the smallest version of your habit that still counts?"),
("“If I miss a day, I've failed.”","Everyone misses. Miss once, get back on track the next day.","What will you do the day after you miss?"),
("“I'll start when the season's over.”","There's always a reason to wait. Busy weeks are exactly when habits matter.","What could you start this week, even small?"),
("“Recruiting habits can wait until junior year.”","Research and organization habits now make junior year far less stressful.","What's one recruiting task you could do weekly now?"),
("“Sleep is the first thing to cut when I'm busy.”","Sleep supports your training, your focus in class and your mood. Protect it.","What time do you need to be in bed for eight hours?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>Wheel retake: then and now <em>Compare · 10 min</em></summary><div class='tb'>
<p>Retake the Wheel of Recruiting Success, then copy your scores here next to your Baseline from Step 1.</p>{wheel_table()}
<label>Where did you grow the most?<input data-k='w_grow'></label>
<label>Where did you slip?<input data-k='w_slip'></label>
<label>Your lowest area right now:<input data-k='w_low'></label>
<p><a class='btn' href='{WHEEL}' target='_blank' rel='noopener noreferrer'>Open the Wheel →</a></p>
<p class='meta'>Retaking the Wheel ticks milestone S04-M1.</p></div></details>
<details class='tool'><summary><span>2</span>My four habits <em>Plan · 10 min</em></summary><div class='tb'>
<p>One habit per commitment. Answer what exactly, when and for how long.</p>{habit_table()}
<p class='meta'>Tip: put a habit for your lowest Wheel area first. Then build these four in the Goal Stack Planner, which ticks milestone S04-M2.</p>
<p><a class='btn' href='{GS}' target='_blank' rel='noopener noreferrer'>Open the Goal Stack Planner →</a></p></div></details>
<details class='tool'><summary><span>3</span>Too vague or ready to go? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>4</span>My week <em>Schedule · 10 min</em></summary><div class='tb'>
<p>Write what's already on each day (practice, games, work, family), then find a time for each habit.</p>{week()}
<p class='meta'>Now copy the habit times into your phone calendar or planner.</p></div></details>
<details class='tool'><summary><span>5</span>Four-week check <em>Track · weekly</em></summary><div class='tb'>
<p>Track your habits day by day in the Goal Stack Planner. At the end of each week, tick the commitments where you hit your target.</p>{tracker()}
<label>What got in the way this month?<textarea data-k='t_way'></textarea></label>
<label>What will you change for next month?<textarea data-k='t_change'></textarea></label>
<p class='meta'>Four weeks tracked in the Goal Stack Planner ticks milestone S04-M3.</p></div></details>
<details class='tool'><summary><span>6</span>If-then plans for busy weeks <em>Plan · 5 min</em></summary><div class='tb'>
<p>Decide now what you'll do when life gets busy. A smaller version of the habit still counts.</p>
<label>If …<input data-k='if1' placeholder='I have a game on a school night'></label><label>then I'll …<input data-k='then1' placeholder='do ten minutes of review on the bus'></label>
<label>If …<input data-k='if2'></label><label>then I'll …<input data-k='then2'></label>
<label>If …<input data-k='if3'></label><label>then I'll …<input data-k='then3'></label></div></details>
<details class='tool'><summary><span>7</span>Commitment myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>8</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> this week your student-athlete is turning the goals they set in Step 3 into weekly habits: one each for their sport, their academics, their recruiting and themselves. They'll track those habits for four weeks.</p>
<p>The most important idea: <b>motivation comes and goes, habits keep you going.</b> Small, specific, scheduled habits hold up during busy seasons.</p>
<p class='tsub'>Questions to ask your student</p><ol><li>What are your four habits? When in the week will you do each one?</li><li>Which Wheel area was your lowest? What habit will help it?</li><li>What's the busiest night of your week, and what's your plan for it?</li><li>How can we help? (A quiet study spot, a ride, a phone-free hour?)</li></ol>
<p><b>Your role this step:</b> support the schedule, not the scoreboard. Ask about the habit, not the result. If a week goes badly, help your student figure out what got in the way rather than adding pressure.</p>
<p><b>Protect sleep:</b> it's one of the habits that helps everything else.</p></div></details>
<details class='tool'><summary><span>9</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Motivation gets you started. Habits keep you going. Pick one habit for your sport, your schoolwork, your recruiting and yourself.”</li><li>“Make it small, specific and scheduled. If it doesn't have a time, it doesn't happen.”</li><li>“You'll miss a day. Miss once, then get back on track.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Coach, what should my sport habit be?”</td><td>Name one specific skill to work on, with a time and a number of minutes.</td></tr>
<tr><td>“I don't have time during the season.”</td><td>“Then make it smaller. Ten minutes still counts. Let's find the spot in your week.”</td></tr>
<tr><td>“Does sleep really count as a habit?”</td><td>“Yes. It affects your training, your recovery and your focus in class.”</td></tr>
<tr><td>“Can you check my habits with me?”</td><td>Yes: that's the fifth Step 4 action. A five-minute check-in at the end of the month is enough.</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>10</span>Step 4 checklist <em>Next four weeks</em></summary><div class='tb'>
{ck('chk',["Retook the Wheel and compared it with my Baseline","Chose one habit for each commitment","Built my four habits in the Goal Stack Planner","Blocked time for each habit in my weekly schedule","Made at least one if-then plan","Tracked my habits for four weeks","Reviewed my progress with a coach or counselor"])}
<p class='meta'>Step 4 is done when its three milestones tick on your dashboard's Roadmap: the Wheel retake, a habit for each commitment, and four weeks tracked.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Commit to the Process</h2>
<p class="lead">A short video lesson on turning your goals into habits that hold up through a busy season.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 4 video is coming soon"><b>Video coming soon</b><span>The Lesson 4 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 4 · Commit to the Process · College Recruiting Readiness",KICKER="LESSON 4 · LEVEL II · DISCOVER · STEP 4",TITLE="Commit to the Process",
 SUB="Motivation gets you started. Habits keep you going. Turn your goals into one weekly habit for your sport, your academics, your recruiting and yourself.",
 FACTS="<li><b>When</b> Grade 9 spring – summer before Grade 10</li><li><b>SMART focus</b> Motivated</li><li><b>Tools</b> Wheel of Recruiting Success · Goal Stack Planner</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish with the Wheel retake and the Goal Stack Planner.",
 GOALS="<li>Compare your Wheel retake with your Baseline</li><li>Choose one habit for each of the four commitments</li><li>Write habits that are small, specific and scheduled</li><li>Make an if-then plan for busy weeks</li><li>Track your habits for four weeks</li>",
 DONE_HEAD="STEP 4 IS DONE WHEN YOU",DONE="<li>Retake the Wheel and compare it with your Baseline</li><li>Set one habit for each of the four commitments</li><li>Track your habits for four weeks</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Commit to the Process: Habits That Hold Up",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 4",POD_LEAD="A Recruit Ready Radio episode on turning goals into weekly habits, and keeping them when your season, schoolwork and recruiting all get busy.",
 SLIDES_TITLE="Lesson 4 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 4 · Commit to the Process",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Commitment Toolkit",TK_COUNT=10,TK_LEAD="Worksheets, a four-week tracker and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 4",TOOLS_LEAD="The Wheel retake and the Goal Stack Planner tick all three Step 4 milestones. Paste each tool's Copy for dashboard line under Step 4 on your Roadmap if it doesn't tick on its own.",
 TOOLCARDS=common.toolcard("MILESTONE · S04-M1","Wheel of Recruiting Success","Retake the Wheel and compare all eight areas with your Baseline from Step 1.",WHEEL,"Open the Wheel")+common.toolcard("MILESTONES · S04-M2, M3","Goal Stack Planner","Add one habit for each commitment, then check them off each day for four weeks.",GS,"Open the Goal Stack Planner")+common.toolcard("YOUR TRACKER","CRR Dashboard","Check the Habits tab each week, and see your Step 4 milestones tick on the Roadmap.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 5, Understand the Power of Academics — Level III, Pathways. Learn how grades and courses keep every college door open.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 4 of 13 · Commit to the Process",KEY="crs:lesson4:v1",lines=[])
import os; os.makedirs("lesson4",exist_ok=True)
print(common.render(cfg,"lesson4/index.html"))
