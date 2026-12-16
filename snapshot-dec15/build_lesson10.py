import html, common
E=html.escape
DASH=common.DASH
EVENTS="https://claude.ai/artifact/XwfepiYKwZff2vF6F447CH"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 10, built on the framework's Step 10 actions and the ID Event Tracker. The five funnel stages are a draft wording of the identified-versus-recruited idea.</p>
<h3>Coaches can only recruit students they know about</h3>
<p>You can have great grades, a strong brand and well-written emails, but at some point a college coach has to <strong>see you play</strong>. Step 10 is about making that happen on purpose: choosing the right events, telling coaches you'll be there, playing your best when it counts and following up afterward.</p>
<h3>Identified is not the same as recruited</h3>
<p>Many athletes are identified but never recruited. A coach knowing your name is a start, not a finish. Think of recruiting as a funnel. Lots of athletes enter at the top, and fewer move down each stage:</p>
<div class="tbl"><table><thead><tr><th>Stage</th><th>What it looks like</th></tr></thead><tbody>
<tr><td><b>1. Identified</b></td><td>The coach knows your name: from a questionnaire, an email or a list</td></tr>
<tr><td><b>2. Evaluated</b></td><td>The coach watches you play, in person or on film</td></tr>
<tr><td><b>3. Recruited</b></td><td>The coach pursues you: calls, personal messages, an invitation to visit</td></tr>
<tr><td><b>4. Offered</b></td><td>The coach offers you a roster spot, and maybe aid</td></tr>
<tr><td><b>5. Committed</b></td><td>You choose, and they choose you</td></tr>
</tbody></table></div>
<p>Every school on your list sits somewhere in your funnel. Your job in Level V is to move the right schools further down. Getting seen is how you move from identified to evaluated, and what you do once you're seen decides whether you go further.</p>
<h3>Three elements of exposure</h3>
<p><strong>Bring energy.</strong> Coaches notice effort and attitude in the first few minutes, often before they notice skill. Warm up like it matters, communicate with teammates, and compete on every play, including the ones that don't go your way.</p>
<p><strong>Get on the radar.</strong> Coaches go where they expect to see players they're already interested in. Pick events where the schools on your list will actually be, and tell those coaches you're coming before the event.</p>
<p><strong>Shine when it counts.</strong> Prepare like it's a big game: rest, eat well, know your schedule, bring what you need. Then play your game. Don't try to do something you never do in practice just because a coach is watching.</p>
<h3>Choose events on purpose</h3>
<p>Camps, showcases, tournaments, combines and clinics can be expensive, and not every event is worth it. Before you sign up, ask:</p>
<ul>
<li>Will coaches from schools on my list actually be there?</li>
<li>Have I contacted those coaches yet?</li>
<li>What does it cost, for each school that will see me?</li>
<li>How is it run? Will I get real playing time in front of coaches?</li>
<li>Am I ready: registered, film sent, schools researched, goals set?</li>
</ul>
<p>The ID Event Tracker turns those questions into an Event Worth score out of 100, and tells you what would raise it. A camp at a single college is often the best way to be evaluated by that college's staff.</p>
<h3>Email coaches before each event</h3>
<p>A coach at a showcase may be watching dozens of fields. An email the week before, with the event, your field or court, your team, your number and your schedule, tells them exactly where to look. The Communication Lab has an event schedule email for this.</p>
<h3>Ask your coach to help</h3>
<p>Your high school or club coach can contact college programs for you, and college coaches often trust a coach's word. Ask yours to reach out to two or three schools on your list, and give them your profile and schedule to share.</p>
<h3>Follow up after every event</h3>
<p>After the event, email every coach you contacted. Thank them, mention something specific from the event, and ask a question about next steps. This is where many athletes drop off, and where you can stand out. The ID Event Tracker reminds you which follow-ups are still due.</p>
<h3>Your moves for Step 10</h3>
<ol>
<li>Choose events where your target schools recruit.</li>
<li>Email those coaches your schedule before each event.</li>
<li>Ask your coach to contact programs for you.</li>
<li>Follow up with every coach after an event.</li>
<li>Track where each school is in your funnel.</li>
</ol>
<blockquote>“Getting noticed gets you in the funnel. How you compete, and how you follow up, moves you through it.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL V · EXPOSURE & ENGAGEMENT · STEP 10",t="Be Seen",b="<p class='big'>Coaches can only recruit students they know about. Get seen, and be ready when it counts.</p><p class='meta'>Lesson 10 · Student SMART focus: Motivated · Grade 11 · 15 minutes</p>",n="Step 9 was about reaching coaches in writing. Step 10 is about being seen in person, and what happens before and after.",cover=True),
 dict(k="THE HOOK",t="First five minutes",b="<p class='big'>A college coach walks up to your field during warm-ups. What do they see?</p>",n="HOOK (0–2 min). Let students describe their usual warm-up honestly. Coaches form impressions before the first whistle."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Explain the difference between identified and recruited</li><li>Name the three elements of exposure</li><li>Judge whether an event is worth it</li><li>Email coaches before an event</li><li>Follow up after every event</li></ol>",n="These match the Step 10 milestones: choose events where target schools recruit (M1), email coaches before (M2), follow up after (M3)."),
 dict(k="WHY IT MATTERS",t="Identified isn't recruited.",b="<p class='big'>Many athletes are identified but never recruited. A coach knowing your name is a start, not a finish.</p>",n="Ask how many students have received a camp email or a questionnaire link. That's often identification, not recruitment.",cover=True),
 dict(k="THE FUNNEL",t="Five stages",b="<ul class='smart wide'><li><b>1</b> Identified <span>the coach knows your name</span></li><li><b>2</b> Evaluated <span>the coach watches you play</span></li><li><b>3</b> Recruited <span>the coach pursues you</span></li><li><b>4</b> Offered <span>a roster spot, maybe aid</span></li><li><b>5</b> Committed <span>you choose each other</span></li></ul>",n="Have students place their top three schools in the funnel. Most will be at stage 1 or 2, and that's normal in Grade 11."),
 dict(k="THREE ELEMENTS",t="Exposure",b="<div class='g3'><div><b>Bring energy</b><p>effort and attitude, from warm-ups on</p></div><div><b>Get on the radar</b><p>the right events, coaches told in advance</p></div><div><b>Shine</b><p>prepared, rested, playing your game</p></div></div>",n="These are the three elements of exposure. The rest of the lesson unpacks each one."),
 dict(k="BRING ENERGY",t="Coaches notice effort first",b="<ul class='q'><li>Warm up like it matters</li><li>Talk to your teammates</li><li>Compete on every play, including the bad ones</li><li>Your body language after a mistake</li></ul>",n="Connect to Step 7's Fit area: coaches judge attitude before they judge skill."),
 dict(k="GET ON THE RADAR",t="Is this event worth it?",b="<ul class='smart wide'><li><b>25</b> Schools on your list attending</li><li><b>25</b> You contacted those coaches first</li><li><b>15</b> Cost for each school that sees you</li><li><b>15</b> How the event is run</li><li><b>20</b> You are ready</li></ul>",n="This is the ID Event Tracker's 100-point Event Worth score: 75+ strong opportunity, 50–74 worth it if you prepare, under 50 think twice."),
 dict(k="GET ON THE RADAR",t="Tell them you're coming",b="<p class='big'>Event · field or court · team · number · schedule</p><p>An email the week before tells a coach exactly where to look.</p>",n="Emailing every listed coach before an event ticks milestone S10-M2. The Communication Lab has an event schedule email."),
 dict(k="GET ON THE RADAR",t="Ask your coach to help",b="<p class='big'>College coaches often trust a coach's word.</p><p>Ask yours to reach out to two or three schools on your list.</p>",n="Give students a simple ask: share your profile and schedule with your coach, and name the schools."),
 dict(k="SHINE",t="Play your game",b="<ul class='q'><li>Rest, eat well, know your schedule</li><li>Bring what you need</li><li>Don't try something you never do in practice</li></ul>",n="Pressure makes players force plays. Remind them coaches want to see who they really are."),
 dict(k="FOLLOW UP",t="Where most athletes drop off",b="<p class='big'>After every event, email every coach you contacted: thank them, mention something specific, ask about next steps.</p>",n="Following up with every listed school after each finished event ticks milestone S10-M3. The ID Event Tracker shows which follow-ups are due."),
 dict(k="YOUR ACTION",t="Your moves for Step 10",b="<ol class='num'><li>Choose events where your target schools recruit.</li><li>Email those coaches your schedule before each event.</li><li>Ask your coach to contact programs for you.</li><li>Follow up with every coach after an event.</li><li>Track where each school is in your funnel.</li></ol>",n="Close with the reflection: Where are your target schools in your funnel today?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

FUN=["Identified","Evaluated","Recruited","Offered","Committed"]
def funnel():
    return "<p>Where is each school on your list right now? (1 Identified · 2 Evaluated · 3 Recruited · 4 Offered · 5 Committed)</p>"+"".join(f"<p class='tsub'>School {i}</p><label>Name<input data-k='fn{i}_name'></label><label>Funnel stage (1–5)<input data-k='fn{i}_stage' inputmode='numeric'></label><label>One move to go further<input data-k='fn{i}_move'></label>" for i in range(1,6))

def worth():
    return ("<label>Event<input data-k='ew_name'></label>"
     +"<label>Schools on my list that will be there<textarea data-k='ew_schools'></textarea></label>"
     +ck('ew',["Coaches from schools on my list will be there (25)","I've contacted those coaches already (25)","The cost is reasonable for the number of schools that will see me (15)","It's well run, with real playing time in front of coaches (15)","I'm ready: registered, film sent, schools researched, goals set (20)"])
     +"<label>My rough score out of 100<input data-k='ew_score' inputmode='numeric'></label>")

SORT=[("Jogging through warm-ups because the game hasn't started","X"),("Emailing your field number to coaches the week before","H"),("Sulking after a missed shot","X"),("Talking and encouraging teammates on every play","H"),("Trying a trick move you never use in practice","X"),("Thanking a coach by email the day after the event","H"),("Arriving tired after staying up late","X"),("Researching which coaches will attend","H")]
WHY={"H":"It helps a coach see the real you at your best.","X":"Coaches notice it, and it's not the impression you want."}
def sort():
    o="<p>Does each one <b>help</b> or <b>hurt</b> you at an event?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("H","Helps"),("X","Hurts")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“More events means more exposure.”","The right events matter more: ones where schools on your list will be, with coaches you've contacted.","Which event on your calendar has your target schools?"),
("“A camp email means a coach is recruiting me.”","Many camp invitations go to large lists. It may mean you're identified, not recruited.","Has that coach watched you play?"),
("“Coaches only watch the game.”","Coaches watch warm-ups, the bench and how you react to mistakes.","What would a coach see in your warm-up?"),
("“I need to do something flashy to be noticed.”","Play your game. Coaches want to see who you really are.","What's the best part of your game?"),
("“If they liked me, they'll reach out.”","Following up after an event keeps you on a coach's mind.","Who do you need to thank this week?"),
("“My club handles exposure for me.”","Your club can help, but you own your list, your emails and your follow-ups.","Which coaches have you contacted yourself?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>My funnel <em>Map · 10 min</em></summary><div class='tb'>{funnel()}
<p class='meta'>Keep this current on your dashboard's College List and Recruiting Checklist.</p></div></details>
<details class='tool'><summary><span>2</span>Helps or hurts? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>Is this event worth it? <em>Check · 10 min an event</em></summary><div class='tb'>{worth()}
<p><a class='btn' href='{EVENTS}' target='_blank' rel='noopener noreferrer'>Score it in the ID Event Tracker →</a></p>
<p class='meta'>The tracker's Event Worth score: 75+ strong opportunity, 50–74 worth it if you prepare, under 50 think twice. Choosing an event with schools from your list ticks milestone S10-M1.</p></div></details>
<details class='tool'><summary><span>4</span>Before the event: coach email <em>The week before</em></summary><div class='tb'>
<label>Coach and school<input data-k='pre_coach'></label>
<label>Event name and dates<input data-k='pre_event'></label>
<label>Where to find me: field or court, team, number, game times<textarea data-k='pre_where'></textarea></label>
<label>One thing I'd like them to notice<input data-k='pre_notice'></label>
<p class='meta'>Write it in the Communication Lab's event schedule email. Emailing every listed coach before each event ticks milestone S10-M2.</p></div></details>
<details class='tool'><summary><span>5</span>Ask your coach to help <em>Conversation · 5 min</em></summary><div class='tb'>
<blockquote>“Coach, I'm going to the [event] and these schools on my list will be there. Would you be willing to reach out to their coaches for me? Here's my profile and schedule.”</blockquote>
<label>Schools I asked my coach to contact<input data-k='hc_schools'></label>
<label>What my coach said<textarea data-k='hc_said'></textarea></label></div></details>
<details class='tool'><summary><span>6</span>Event-day ready list <em>The night before</em></summary><div class='tb'>
{ck('rd',["Registered and confirmed","Profile and film sent to the coaches I emailed","Researched the schools attending: level, style, needs at my position","Two goals for the event, written down","Jersey number shared with coaches","Rested, fed and hydrated","Travel, gear and schedule planned"])}
<label>My two goals for this event<input data-k='rd_goals'></label></div></details>
<details class='tool'><summary><span>7</span>After the event: follow-up <em>Within a few days</em></summary><div class='tb'>
<label>Coach and school<input data-k='post_coach'></label>
<label>Something specific from the event (a moment, a drill, a conversation)<textarea data-k='post_specific'></textarea></label>
<label>My question about next steps<input data-k='post_ask'></label>
<label>Date sent<input type='date' data-k='post_date'></label>
<p class='meta'>Following up with every listed school after each finished event ticks milestone S10-M3. The ID Event Tracker shows which are still due.</p></div></details>
<details class='tool'><summary><span>8</span>Event reflection <em>After every event</em></summary><div class='tb'>
<label>What went well<textarea data-k='rf_well'></textarea></label>
<label>What I'd do differently<textarea data-k='rf_diff'></textarea></label>
<label>Which coaches talked to me, and what they said<textarea data-k='rf_coaches'></textarea></label>
<label>Was the event worth it? Would I go again?<input data-k='rf_worth'></label></div></details>
<details class='tool'><summary><span>9</span>Exposure myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>10</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 10 your student-athlete works on being seen: choosing events where the schools on their list will be, emailing coaches before, competing well and following up after.</p>
<p>The most important idea: <b>being identified isn't the same as being recruited.</b> Camp emails and questionnaires are a start. Moving a school further down the funnel takes the right events and follow-through.</p>
<p class='tsub'>Do this together</p><ol><li>Look at the event calendar and the cost together. Use the ID Event Tracker's score before paying for an event.</li><li>Ask: which schools on your list will actually be there?</li><li>Help with the logistics: registration, travel, rest the night before.</li></ol>
<p><b>Your role this step:</b> at events, be calm and supportive from the sideline. Coaches notice parents too. Let your student talk to coaches themselves.</p>
<p><b>Budget note:</b> events add up quickly. One well-chosen camp at a college on the list can be worth more than several big showcases.</p></div></details>
<details class='tool'><summary><span>11</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Getting identified isn't the same as getting recruited. Pick events where your list schools will be.”</li><li>“Tell coaches you're coming before every event, and follow up after.”</li><li>“Bring energy from warm-ups on. Coaches watch everything.”</li></ol>
<p class='tsub'>When a player asks you to reach out</p>
<div class='tbl'><table><thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody>
<tr><td>Contact two or three realistic programs from their list</td><td>Blasting every program you know</td></tr>
<tr><td>Share their profile, film and schedule</td><td>Overselling their level</td></tr>
<tr><td>Tell the player what you sent and when</td><td>Contacting coaches without the player knowing</td></tr>
<tr><td>Pass along any reply right away</td><td>Holding replies until after the season</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>12</span>Step 10 checklist <em>This season</em></summary><div class='tb'>
{ck('chk',["Mapped my schools in the funnel","Scored my events in the ID Event Tracker","Chose events where schools on my list will be","Emailed those coaches before each event","Asked my coach to contact two or three programs","Followed up with every coach after each event","Updated my College List and Coach Log"])}
<p class='meta'>Step 10 is done when its three milestones tick on your dashboard's Roadmap: the right events, coaches emailed before, and follow-ups after.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Be Seen</h2>
<p class="lead">A short video lesson on moving from identified to recruited: the right events, energy, and follow-through.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 10 video is coming soon"><b>Video coming soon</b><span>The Lesson 10 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 10 · Be Seen · College Recruiting Readiness",KICKER="LESSON 10 · LEVEL V · EXPOSURE & ENGAGEMENT · STEP 10",TITLE="Be Seen",
 SUB="Coaches can only recruit students they know about. Bring energy, get on the radar and shine when it counts.",
 FACTS="<li><b>When</b> Grade 11</li><li><b>SMART focus</b> Motivated</li><li><b>Tool</b> ID Event Tracker</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Score your next event in the ID Event Tracker.",
 GOALS="<li>Explain the difference between identified and recruited</li><li>Name the three elements of exposure</li><li>Judge whether an event is worth it</li><li>Email coaches before an event</li><li>Follow up after every event</li>",
 DONE_HEAD="STEP 10 IS DONE WHEN YOU",DONE="<li>Choose events where your target schools recruit</li><li>Email coaches before each event</li><li>Follow up after every event</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Be Seen: From Identified to Recruited",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 10",POD_LEAD="A Recruit Ready Radio episode on choosing the right events, being ready when coaches are watching and following up afterward.",
 SLIDES_TITLE="Lesson 10 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 10 · Be Seen",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Exposure Toolkit",TK_COUNT=12,TK_LEAD="A funnel map, an event worth check, before-and-after emails and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 10",TOOLS_LEAD="The ID Event Tracker ticks all three Step 10 milestones. Event dates go to the Calendar on your dashboard.",
 TOOLCARDS=common.toolcard("MILESTONES · S10-M1, M2, M3","ID Event Tracker","Score each camp, showcase or tournament out of 100, track the coaches you emailed before, and see which follow-ups are due.",EVENTS,"Open the ID Event Tracker")+common.toolcard("YOUR TRACKER","CRR Dashboard","Event dates show in your Calendar and on Home; every coach contact goes in the Coach Log.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 11, Visit Campus — ask good questions and score every visit.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 10 of 13 · Be Seen",KEY="crs:lesson10:v1",lines=[])
import os; os.makedirs("lesson10",exist_ok=True)
print(common.render(cfg,"lesson10/index.html"))
