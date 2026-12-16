import html, common
E=html.escape
DASH=common.DASH
OWNID="https://claude.ai/artifact/5YFC7gweoAHDQPE5jUw7iN"
NCAA_EC="https://www.eligibilitycenter.org"
NAIA_EC="https://play.mynaia.org"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 7, built on the framework's Step 7 actions, the four areas college coaches evaluate, and the Sport Wheel in O.W.N. ID.</p>
<h3>See yourself the way a college coach does</h3>
<p>Welcome to Level IV, Identity &amp; Presence. Up to now, you've been learning about the landscape, yourself and the colleges that might fit you. Now the view flips. <strong>How does a college coach see you?</strong></p>
<p>College coaches don't just watch highlights. They're trying to answer one question: will this person make my team better for four years, on the field and off it? To answer it, they look at four areas.</p>
<h3>The four areas college coaches evaluate</h3>
<div class="tbl"><table><thead><tr><th>Area</th><th>What a coach looks at</th></tr></thead><tbody>
<tr><td><b>Academics</b></td><td>Your grades, your core courses and whether you'll be eligible and admitted (everything from Step 5)</td></tr>
<tr><td><b>Athletics</b></td><td>Your technical skills and your tactical understanding: how well you play, and how well you read the game</td></tr>
<tr><td><b>Physical &amp; Athleticism</b></td><td>Speed, strength, size for your position, endurance and how your body is developing</td></tr>
<tr><td><b>Fit</b></td><td>Character, attitude and coachability, and how you'd fit their team, their style and their culture</td></tr>
</tbody></table></div>
<p>Notice that only one of the four is about skill alone. Coaches recruit people, not just players. A slightly less talented player with great grades and a great attitude often gets the spot.</p>
<h3>Rate yourself honestly</h3>
<p>Start with your own ratings. In O.W.N. ID's Sport Wheel, you rate yourself on eight things college coaches look at in your sport: six sport-specific skills plus mental toughness and attitude and coachability, which matter in every sport. Rate yourself for the level you're playing at right now, from <b>Developing</b> to <b>Solid</b>, <b>Strong</b> or <b>Standout</b>.</p>
<p>Be honest. A wheel full of “Standout” doesn't help you. A wheel that shows where you really are gives you somewhere to go.</p>
<h3>Then ask your coach to rate you the same way</h3>
<p>Here's where it gets useful. Ask your high school or club coach to rate you on the same wheel. Then put the two side by side.</p>
<p>Where your ratings match, you see yourself clearly. <strong>Where they're different is the conversation you need to have.</strong> Maybe you rated your first touch as Strong and your coach said Solid. Ask why. Ask what Strong looks like. That one conversation can teach you more than a season of guessing.</p>
<h3>Talk about the biggest gap</h3>
<p>Pick the biggest difference between your rating and your coach's. Ask three questions:</p>
<ol>
<li>What do you see that I'm not seeing?</li>
<li>What would it look like if I were one level higher?</li>
<li>What's one thing I could work on this month?</li>
</ol>
<p>Listen. Don't argue. Thank your coach. Then write it down.</p>
<h3>Set one development goal in each area</h3>
<p>Now set one goal in each of the four areas: one academic, one athletic, one physical and one about fit, such as being the most coachable player at practice. Make them small, specific and scheduled, just like the habits you built in Step 4. You have time: most recruiting conversations really get going in junior year, and the work you do now is what coaches will see then.</p>
<h3>Register, if you need to</h3>
<p>If you're considering NCAA Division I or II, you'll need an account with the <strong>NCAA Eligibility Center</strong>. If you made a free Profile Page in Step 2, ask your counselor when to upgrade it to a Certification Account, which has a fee (waivers are available for eligible students). If you're considering the NAIA, it has its own eligibility center, called PlayNAIA, and you register there separately. Division III and junior college students don't need either.</p>
<h3>Your moves for Step 7</h3>
<ol>
<li>Rate yourself in all four areas.</li>
<li>Ask your coach to rate you the same way.</li>
<li>Discuss the biggest gap with your coach.</li>
<li>Register with the NCAA or NAIA Eligibility Center, if needed.</li>
<li>Set one development goal per area in your Tracker.</li>
</ol>
<blockquote>“The gap between how you see yourself and how your coach sees you is where your growth lives.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL IV · IDENTITY & PRESENCE · STEP 7",t="Be Recruitable",b="<p class='big'>See yourself the way college coaches do, in four areas you can improve.</p><p class='meta'>Lesson 7 · Student SMART focus: Strategic · Grade 10 spring – summer before Grade 11 · 15 minutes</p>",n="Level IV flips the view: from what students are looking for to how coaches see them.",cover=True),
 dict(k="THE HOOK",t="You're the college coach",b="<p class='big'>You have one roster spot. Two players are equally skilled. What else do you want to know?</p>",n="HOOK (0–3 min). Let students call out answers: grades, attitude, how they treat teammates, whether they're coachable. Every answer maps to one of the four areas."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Name the four areas college coaches evaluate</li><li>Rate yourself honestly in each</li><li>Compare your ratings with your coach's</li><li>Talk through your biggest gap</li><li>Set one development goal per area</li></ol>",n="These match the Step 7 milestones: rate and compare (M1), a goal per area (M2), and eligibility registration if needed (M3)."),
 dict(k="THE FOUR AREAS",t="What college coaches evaluate",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Academics</b><p>Grades, core courses, eligibility</p></div><div><b>Athletics</b><p>Technical skill and tactical understanding</p></div><div><b>Physical &amp; Athleticism</b><p>Speed, strength, size, endurance</p></div><div><b>Fit</b><p>Character, attitude, coachability, culture</p></div></div>",n="Only one of the four is about skill alone. Ask students which area they think coaches underrate in high school players. (Usually fit.)"),
 dict(k="THE FOUR AREAS",t="Coaches recruit people, not just players.",b="<p class='big'>A slightly less talented player with great grades and a great attitude often gets the spot.</p>",n="Share an example from your own coaching or recruiting experience if you have one.",cover=True),
 dict(k="RATE YOURSELF",t="Four levels",b="<div class='g3' style='grid-template-columns:repeat(4,1fr)'><div><b>Developing</b><p>Still learning it</p></div><div><b>Solid</b><p>Reliable</p></div><div><b>Strong</b><p>A real strength</p></div><div><b>Standout</b><p>Among the best you play against</p></div></div><p>Rate yourself for the level you play at right now.</p>",n="This is the scale in O.W.N. ID's Sport Wheel: eight spokes, six for the sport plus mental toughness and attitude and coachability."),
 dict(k="RATE YOURSELF",t="Honest beats impressive",b="<p class='big'>A wheel full of “Standout” doesn't help you. A wheel that shows where you really are gives you somewhere to go.</p>",n="Normalize Developing and Solid ratings. Grade 10 is supposed to have room to grow."),
 dict(k="YOUR COACH'S VIEW",t="Same wheel, two shapes",b="<ul class='q'><li>Where your ratings <b>match</b>, you see yourself clearly.</li><li>Where they're <b>different</b> is the conversation you need to have.</li></ul>",n="Students ask their high school or club coach to rate them in O.W.N. ID. Both ratings plus the conversation tick milestone S07-M1."),
 dict(k="THE CONVERSATION",t="Talk about the biggest gap",b="<ol class='num'><li>What do you see that I'm not seeing?</li><li>What would it look like if I were one level higher?</li><li>What's one thing I could work on this month?</li></ol>",n="Role-play this with a volunteer. Model listening without arguing, then thanking the coach."),
 dict(k="GROW",t="One goal per area",b="<ul class='smart wide'><li><b>ACADEMICS</b> One grade or habit <span>Raise my chemistry grade to a B</span></li><li><b>ATHLETICS</b> One skill <span>First touch under pressure</span></li><li><b>PHYSICAL</b> One quality <span>Two speed sessions a week</span></li><li><b>FIT</b> One behavior <span>First to every drill, all season</span></li></ul>",n="Writing a goal in all four areas covers milestone S07-M2 (ticked by hand on the dashboard). Tie it back to Step 4's small, specific, scheduled habits."),
 dict(k="REGISTER",t="If you need to",b="<ul class='q'><li><b>NCAA Division I or II:</b> NCAA Eligibility Center (upgrade your Profile Page when your counselor says)</li><li><b>NAIA:</b> PlayNAIA, its own eligibility center</li><li><b>Division III or junior college:</b> not needed</li></ul>",n="Milestone S07-M3 is ticked by hand. The NCAA Certification Account has a fee, with waivers for eligible students; counselors can help."),
 dict(k="TIMING",t="Why now?",b="<p class='big'>Most recruiting conversations really get going in junior year. The work you do now is what coaches will see then.</p>",n="Grade 10 spring and the summer before Grade 11 are the best growth window in the whole journey."),
 dict(k="YOUR ACTION",t="Your moves for Step 7",b="<ol class='num'><li>Rate yourself in all four areas.</li><li>Ask your coach to rate you the same way.</li><li>Discuss the biggest gap with your coach.</li><li>Register with the NCAA or NAIA Eligibility Center, if needed.</li><li>Set one development goal per area in your Tracker.</li></ol>",n="Close with the reflection: Which area will you work on first?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

AREAS=[("ac","Academics"),("at","Athletics"),("ph","Physical & Athleticism"),("fi","Fit")]
def selfcheck():
    return "<p>Rate yourself 1–4: 1 Developing · 2 Solid · 3 Strong · 4 Standout.</p>"+"".join(f"<p class='tsub'>{E(n)}</p><label>My rating (1–4)<input data-k='sr_{k}' inputmode='numeric'></label><label>Why I gave myself that<input data-k='sr_{k}_why'></label>" for k,n in AREAS)

def coachrec():
    return "".join(f"<label>{E(n)}: coach's rating (1–4)<input data-k='cr_{k}' inputmode='numeric'></label>" for k,n in AREAS)

def goals():
    ex={"ac":"Raise my chemistry grade to a B","at":"First touch under pressure, 20 minutes three times a week","ph":"Two speed sessions a week","fi":"First to every drill, all season"}
    return "".join(f"<p class='tsub'>{E(n)}</p><label>My goal<input data-k='g_{k}' placeholder='{E(ex[k])}'></label><label>By when<input data-k='g_{k}_when'></label>" for k,n in AREAS)

SORT=[("Your core-course GPA","A"),("How quickly you read a defense or a play","T"),("Your 40-yard dash or 5K time","P"),("How you react when a coach corrects you","F"),("Your first touch or footwork","T"),("Whether you'd be admitted at their school","A"),("How you treat teammates after a loss","F"),("Your strength and endurance late in a game","P")]
WHY={"A":"Coaches need to know you'll be eligible and admitted.","T":"That's your technical skill or tactical understanding.","P":"That's about your body: speed, strength, endurance.","F":"That's character, attitude and coachability."}
def sort():
    o="<p>Which of the four areas does each one belong to?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("A","Academics"),("T","Athletics"),("P","Physical"),("F","Fit")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“Coaches only care about highlights.”","Coaches look at four areas, and only one is about skill alone.","Which of the four areas is your strongest?"),
("“If I rate myself low, I'm putting myself down.”","An honest rating gives you somewhere to go. Overrating hides what to work on.","Which rating were you tempted to round up?"),
("“My coach's rating is the final word.”","It's one honest view. The gap between your view and theirs is where you learn.","Where do you think you and your coach will differ most?"),
("“Attitude can't be measured.”","Coaches watch warm-ups, the bench, body language and how you take correction.","What would a coach see if they watched your warm-up?"),
("“Physical stuff is just genetics.”","Speed, strength and endurance all improve with training.","What's one physical quality you could train this summer?"),
("“I'll register with the NCAA when a coach asks.”","Know now which levels need registration, and ask your counselor when to do it.","Which levels on your list need it?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>The four areas: my self-check <em>Reflect · 10 min</em></summary><div class='tb'>{selfcheck()}
<p><a class='btn' href='{OWNID}' target='_blank' rel='noopener noreferrer'>Rate yourself on the Sport Wheel in O.W.N. ID →</a></p>
<p class='meta'>The Sport Wheel breaks Athletics, Physical and Fit into eight sport-specific spokes. This sheet is the quick version.</p></div></details>
<details class='tool'><summary><span>2</span>Which area is it? <em>Sort · 10 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>Ask your coach to rate you <em>Conversation · this week</em></summary><div class='tb'>
<p class='tsub'>What to say</p>
<blockquote>“Coach, I'm working on what college coaches look for. Would you rate me honestly on the same wheel I used? I'd like to know where you see me right now.”</blockquote>
<p>Send your coach the O.W.N. ID Sport Wheel, or hand them this sheet. Record their ratings here:</p>
<label>Coach's name<input data-k='cr_name'></label>{coachrec()}
<p class='meta'>Both ratings in O.W.N. ID, plus your conversation, tick milestone S07-M1.</p></div></details>
<details class='tool'><summary><span>4</span>The gap conversation <em>Talk it through · 15 min</em></summary><div class='tb'>
<label>Our biggest gap (the area or skill where we differ most)<input data-k='gap_area'></label>
<label>What do you see that I'm not seeing?<textarea data-k='gap_q1'></textarea></label>
<label>What would it look like if I were one level higher?<textarea data-k='gap_q2'></textarea></label>
<label>What's one thing I could work on this month?<textarea data-k='gap_q3'></textarea></label>
<p class='meta'>Listen. Don't argue. Thank your coach. Then turn the answer to the last question into a goal in Tool 5.</p></div></details>
<details class='tool'><summary><span>5</span>One goal per area <em>Plan · 10 min</em></summary><div class='tb'>
<p>Small, specific and scheduled, like your Step 4 habits.</p>{goals()}
<p class='meta'>Add these goals to your Tracker. Setting all four completes milestone S07-M2.</p></div></details>
<details class='tool'><summary><span>6</span>Do I need to register? <em>Check · 5 min</em></summary><div class='tb'>
{ck('reg',["I'm considering NCAA Division I or II → NCAA Eligibility Center","I'm considering the NAIA → PlayNAIA (separate registration)","I'm only considering Division III or junior college → no registration needed"])}
<label>What my counselor said about timing<input data-k='reg_when'></label>
<p><a class='btn gh' href='{NCAA_EC}' target='_blank' rel='noopener noreferrer'>NCAA Eligibility Center →</a> <a class='btn gh' href='{NAIA_EC}' target='_blank' rel='noopener noreferrer'>PlayNAIA →</a></p>
<p class='meta'>The NCAA Certification Account has a fee; waivers are available for eligible students. Registering when you need to completes milestone S07-M3.</p></div></details>
<details class='tool'><summary><span>7</span>What coaches see when you think no one's watching <em>Self-audit · 5 min</em></summary><div class='tb'>
<p>College coaches judge fit long before they talk to you. Tick what's true for you right now:</p>
{ck('fit',["I'm on time and ready for every practice and warm-up","My body language stays positive after a mistake","I take correction without arguing or sulking","I encourage teammates on the bench and on the field","I shake hands and thank officials and opponents","My parents and I support my coach in public"])}
<label>The one I'll work on first<input data-k='fit_first'></label></div></details>
<details class='tool'><summary><span>8</span>Recruitability myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>9</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> your student-athlete has started Level IV, Identity &amp; Presence. In Step 7 they learn to see themselves the way college coaches do, in four areas: academics, athletics, physical and athleticism, and fit. They'll rate themselves, ask their coach to rate them the same way, and set one goal in each area.</p>
<p>The most important idea: <b>the gap between how they see themselves and how their coach sees them is where growth happens.</b></p>
<p class='tsub'>Questions to ask your student</p><ol><li>Which of the four areas is your strongest? Which needs the most work?</li><li>What did your coach's rating show that surprised you?</li><li>What's your goal in each area?</li><li>Do you need to register with the NCAA or NAIA? When?</li></ol>
<p><b>Your role this step:</b> let your student hear their coach's honest view, even if it's hard. Avoid stepping in to argue a rating. Help with the practical parts: training time, rides, and the eligibility registration fee if it applies.</p>
<p><b>Fit is family business too:</b> college coaches notice how parents behave at games. Supporting the coach in public helps your student.</p></div></details>
<details class='tool'><summary><span>10</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“College coaches look at four areas: academics, athletics, physical and fit. Only one is about skill alone.”</li><li>“Rate yourself honestly. Then I'll rate you the same way, and we'll talk about the biggest gap.”</li><li>“Set one goal in every area. You have until junior year to show growth.”</li></ol>
<p class='tsub'>Rating a player well</p>
<div class='tbl'><table><thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody>
<tr><td>Rate for the level they play at now</td><td>Rating against future potential</td></tr>
<tr><td>Give one concrete example for each gap</td><td>Labels without reasons</td></tr>
<tr><td>Describe what the next level looks like</td><td>Comparing them to a teammate</td></tr>
<tr><td>End with one thing to work on this month</td><td>A long list of everything to fix</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>11</span>Step 7 checklist <em>This month</em></summary><div class='tb'>
{ck('chk',["Rated myself on the Sport Wheel in O.W.N. ID","Asked my coach to rate me the same way","Talked through our biggest gap","Set one development goal in each of the four areas","Checked whether I need to register with the NCAA or NAIA","Registered, if I needed to","Talked with my family using the conversation guide"])}
<p class='meta'>Step 7 is done when its three milestones tick on your dashboard's Roadmap: rate and compare with your coach, a goal in each area, and eligibility registration if needed.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Be Recruitable</h2>
<p class="lead">A short video lesson on the four areas college coaches evaluate and how to close the gap between your view and your coach's.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 7 video is coming soon"><b>Video coming soon</b><span>The Lesson 7 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 7 · Be Recruitable · College Recruiting Readiness",KICKER="LESSON 7 · LEVEL IV · IDENTITY & PRESENCE · STEP 7",TITLE="Be Recruitable",
 SUB="See yourself the way college coaches do, in four areas you can improve: academics, athletics, physical and athleticism, and fit.",
 FACTS="<li><b>When</b> Grade 10 spring – summer before Grade 11</li><li><b>SMART focus</b> Strategic</li><li><b>Tool</b> O.W.N. ID · Sport Wheel</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish by rating yourself on the Sport Wheel and asking your coach to do the same.",
 GOALS="<li>Name the four areas college coaches evaluate</li><li>Rate yourself honestly in each</li><li>Compare your ratings with your coach's</li><li>Talk through your biggest gap</li><li>Set one development goal per area</li>",
 DONE_HEAD="STEP 7 IS DONE WHEN YOU",DONE="<li>Rate yourself and compare with your coach</li><li>Set a development goal in each area</li><li>Register with the NCAA or NAIA, if needed</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Be Recruitable: Through a College Coach's Eyes",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 7",POD_LEAD="A Recruit Ready Radio episode on the four areas college coaches evaluate, rating yourself honestly and learning from your coach's view.",
 SLIDES_TITLE="Lesson 7 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 7 · Be Recruitable",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Coach's Eye Toolkit",TK_COUNT=11,TK_LEAD="Worksheets, a coach conversation guide and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 7",TOOLS_LEAD="O.W.N. ID's Sport Wheel ticks milestone S07-M1 when you and your coach have both rated you and talked it through. The other two Step 7 milestones are ticked by hand on your Roadmap.",
 TOOLCARDS=common.toolcard("MILESTONE · S07-M1","O.W.N. ID · Sport Wheel","Rate yourself on eight things coaches look at in your sport, then compare with your coach's ratings on the same wheel.",OWNID,"Open O.W.N. ID")+common.toolcard("MILESTONE · S07-M3","NCAA Eligibility Center","For Division I or II. Upgrade your Profile Page to a Certification Account when your counselor says.",NCAA_EC,"Visit the Eligibility Center")+common.toolcard("MILESTONE · S07-M3","PlayNAIA","For the NAIA. Its own eligibility center, separate from the NCAA's.",NAIA_EC,"Visit PlayNAIA")+common.toolcard("YOUR TRACKER","CRR Dashboard","Tick your Step 7 goals and registration on the Roadmap.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 8, Build Your Brand — create a portfolio that tells your story the same way everywhere.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 7 of 13 · Be Recruitable",KEY="crs:lesson7:v1",lines=[])
import os; os.makedirs("lesson7",exist_ok=True)
print(common.render(cfg,"lesson7/index.html"))
