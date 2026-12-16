import html, common
E=html.escape
DASH=common.DASH
LAB="https://claude.ai/artifact/J5zfRGugn88PsUWZegEuTv"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 9, built on the framework's Step 9 actions and the Communication Lab. Contact rules were checked in November 2026; confirm your sport's dates each year.</p>
<h3>Coaches recruit students who reach out</h3>
<p>Welcome to Level V, Exposure &amp; Engagement. You've built your brand. Now it's time to use it. <strong>College coaches recruit students who reach out, respond and follow up.</strong> Waiting to be discovered isn't a plan. For most athletes, the first move has to be theirs.</p>
<p>How you communicate tells a coach a lot about you: whether you're organized, whether you follow through and whether you've done your homework on their program. In many cases, a coach will form an opinion of your maturity from your emails long before they see you play.</p>
<h3>Five channels for telling your story</h3>
<div class="tbl"><table><thead><tr><th>Channel</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Questionnaires</b></td><td>Most college team websites have a recruiting questionnaire. Filling it out puts you in the program's system.</td></tr>
<tr><td><b>Email</b></td><td>Your main way to introduce yourself, share your schedule and follow up.</td></tr>
<tr><td><b>Phone and video calls</b></td><td>Where a coach hears how you think and who you are.</td></tr>
<tr><td><b>Your recruiting profile</b></td><td>The page your emails point to: bio, video, academics and schedule, kept current.</td></tr>
<tr><td><b>Social media</b></td><td>A public account that shows your training and character, audited in Step 8.</td></tr>
</tbody></table></div>
<h3>Start with the questionnaires</h3>
<p>For each school on your target list, find the recruiting questionnaire on the team's page of the college athletics website and fill it out completely. It takes about ten minutes a school, and it's often how a program first starts tracking you.</p>
<h3>Write emails that only one program could receive</h3>
<p>Coaches get a lot of emails. Most look the same: “Dear Coach, I am very interested in your program.” They can tell a copy-and-paste in one line.</p>
<p>A good introduction email is short, around 120 to 200 words, and it's specific:</p>
<ol>
<li><strong>A clear subject line:</strong> your grad year, position, club or high school, and something specific, like an upcoming event.</li>
<li><strong>Who you are:</strong> name, grad year, position, school and club.</li>
<li><strong>Why this program:</strong> something true only of them: their style of play, a major they offer, something a current player said.</li>
<li><strong>What you bring:</strong> one or two strengths, with your academics.</li>
<li><strong>Your links and next step:</strong> your video, your profile, your schedule, and one question a coach can answer.</li>
</ol>
<p>Write it yourself. Coaches want to hear your voice, not a parent's. The Communication Lab walks you through each part and checks the length, but it never writes the email for you.</p>
<h3>Know when coaches can write back</h3>
<p>You can email college coaches any time. Coaches have limits on when they can reply. In most Division I and II sports, coaches can start direct recruiting communication on June 15 after your sophomore year, and a few sports use different dates. Division III, NAIA and junior college coaches have far fewer limits. If a Division I coach doesn't reply before your sport's date, they may simply be following the rules.</p>
<h3>Follow up with something new</h3>
<p>No reply after two weeks? Follow up, but don't just ask “Did you get my email?” <strong>Lead with what's new</strong>: a new video, a tournament result, your grades, an event where they can see you play. A follow-up with nothing new is a reminder, and coaches skip reminders.</p>
<h3>Practice the phone call</h3>
<p>At some point a coach will call. Be ready for the questions they almost always ask: tell me about yourself, why our program, what's your GPA, what are you working on, and do you have any questions for me? (Always say yes.) Practice a mock call with your counselor or coach, using your 30-second pitch from Step 8.</p>
<h3>Log every contact</h3>
<p>Every email you send, every reply, every call goes in your Coach Log on the dashboard: the date, the school, the coach, what was said and when to follow up. Recruiting conversations run across months and dozens of schools. The log is how you stay organized, and it's one of the Three Habits in action.</p>
<h3>Your moves for Step 9</h3>
<ol>
<li>Complete the questionnaire for each school on your list.</li>
<li>Email three coaches, each message written for that program.</li>
<li>Practice a coach phone call with your counselor or coach.</li>
<li>Update your recruiting profile and social media.</li>
<li>Log every contact and reply in your Tracker.</li>
</ol>
<blockquote>“Write every email as if it's the only one that coach will read today.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL V · EXPOSURE & ENGAGEMENT · STEP 9",t="Share Your Story",b="<p class='big'>Tell your story to college coaches, in writing and out loud, through five channels.</p><p class='meta'>Lesson 9 · Student SMART focus: Motivated · Grade 11 · 15 minutes</p>",n="Level V is where students start putting their brand in front of coaches. Step 9 is about communication; Step 10 is about being seen in person.",cover=True),
 dict(k="THE HOOK",t="Which email gets a reply?",b="<ul class='q'><li><b>A:</b> “Dear Coach, I am very interested in your program. Please check out my video.”</li><li><b>B:</b> “Coach Lee, I watched your 3–1 win over State. The way your outside backs push high is how I like to play…”</li></ul>",n="HOOK (0–2 min). Read both aloud. Ask which a coach would answer and why. B could only be sent to one program. That's the lesson."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Name the five channels for reaching coaches</li><li>Write an email only one program could receive</li><li>Explain when coaches can write back</li><li>Follow up with something new</li><li>Log every contact</li></ol>",n="These match the Step 9 milestones: questionnaires (M1), three coaches emailed (M2), every contact logged (M3)."),
 dict(k="WHY IT MATTERS",t="Waiting to be discovered isn't a plan.",b="<p class='big'>Coaches recruit students who reach out, respond and follow up.</p>",n="Most athletes are not 'found.' They make the first move. Ask: who has already emailed a college coach?",cover=True),
 dict(k="FIVE CHANNELS",t="Where your story goes",b="<ul class='smart wide'><li><b>1</b> Questionnaires <span>puts you in the program's system</span></li><li><b>2</b> Email <span>introduce, update, follow up</span></li><li><b>3</b> Phone and video calls <span>how you think, who you are</span></li><li><b>4</b> Recruiting profile <span>where your emails point</span></li><li><b>5</b> Social media <span>audited in Step 8</span></li></ul>",n="Questionnaires happen on college websites, so students tick milestone S09-M1 by hand."),
 dict(k="EMAIL",t="Five parts, 120–200 words",b="<ol class='num'><li>A clear subject line</li><li>Who you are</li><li>Why this program (only true of them)</li><li>What you bring, with academics</li><li>Your links and one question</li></ol>",n="These are the parts of the introduction email in the Communication Lab. It checks length and structure but never writes the email for the student."),
 dict(k="EMAIL",t="Specific beats polished",b="<p class='big'>If your “why this program” could be sent to any school, it isn't an answer yet.</p>",n="Have students write one 'why this program' sentence for a school on their list, then swap with a partner: could it be sent to another school?"),
 dict(k="THE RULES",t="When coaches can write back",b="<ul class='q'><li>You can email coaches <b>any time</b>.</li><li>Most Division I and II sports: coaches can reply starting <b>June 15 after sophomore year</b>. A few sports differ.</li><li>Division III, NAIA and junior college: far fewer limits.</li></ul>",n="Rules as of November 2026. Have students look up their sport's date; it's in the Recruiting Rules sheet and on the NCAA website."),
 dict(k="FOLLOW UP",t="Lead with what's new",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Reminder</b><p>“Did you get my email?”</p></div><div><b>Follow-up</b><p>“Here's my new video from the State Cup, and my updated schedule.”</p></div></div><p>No reply after two weeks? Follow up with something new.</p>",n="The Communication Lab sets a follow-up date when a student logs a sent email, and flags it when it's due."),
 dict(k="PHONE CALLS",t="Questions coaches almost always ask",b="<ul class='q'><li>Tell me about yourself.</li><li>Why our program?</li><li>What's your GPA, and what do you want to study?</li><li>What are you working on?</li><li>Do you have any questions for me? <b>(Always yes.)</b></li></ul>",n="Run a 3-minute mock call in pairs. The Communication Lab's Call Prep station has more questions and tips."),
 dict(k="LOG IT",t="Every contact, every reply",b="<div class='g3'><div><b>Date</b><p>when it happened</p></div><div><b>Who</b><p>school and coach</p></div><div><b>Next</b><p>when to follow up</p></div></div>",n="A received reply logged and every row copied to the Coach Log ticks milestone S09-M3. This is the Be Informed & Organized habit in action."),
 dict(k="YOUR VOICE",t="Write it yourself.",b="<p class='big'>Coaches want to hear you, not a parent and not a template.</p>",n="Address parents directly here if they're in the room. Parents can proofread; students write.",cover=True),
 dict(k="YOUR ACTION",t="Your moves for Step 9",b="<ol class='num'><li>Complete the questionnaire for each school on your list.</li><li>Email three coaches, each message written for that program.</li><li>Practice a coach phone call with your counselor or coach.</li><li>Update your recruiting profile and social media.</li><li>Log every contact and reply in your Tracker.</li></ol>",n="Close with the reflection: What will you say in your first message to a coach?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

def questionnaires():
    rows="".join(f"<tr><td><input data-k='q{i}_school' aria-label='School {i}'></td><td style='text-align:center'><input type='checkbox' data-k='q{i}_done' aria-label='School {i} questionnaire done'></td></tr>" for i in range(1,9))
    return f"<div class='tbl'><table><thead><tr><th style='width:75%'>School on my list</th><th>Done?</th></tr></thead><tbody>{rows}</tbody></table></div>"

SORT=[("“I am very interested in your program.”","G"),("“I saw your team's 2–1 overtime win at the conference final.”","S"),("“Your school has a great reputation.”","G"),("“Your exercise science program is the reason I'm looking at you.”","S"),("“I think I would be a great fit.”","G"),("“I'll be at the Fall Showcase, field 4, Saturday at 10 a.m., number 14.”","S"),("“Please check out my highlights.”","G"),("“My coach, Ms. Ortiz, says I read the game well. Her number is in my signature.”","S")]
WHY={"S":"Only true of this program or this moment. Coaches notice.","G":"It could go to any school, so it tells the coach nothing."}
def sort():
    o="<p>Is each line <b>specific</b> or <b>generic</b>?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("S","Specific"),("G","Generic")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

CALLQ=[("about","Tell me about yourself."),("whyus","Why are you interested in our program?"),("acad","What is your GPA, and what do you want to study?"),("work","What are your strengths, and what are you working on?"),("adv","Tell me about a time things didn't go your way.")]
def callprep():
    return "".join(f"<label><b>{E(q)}</b><textarea data-k='cp_{k}'></textarea></label>" for k,q in CALLQ)+"<label><b>My questions for the coach (have two or three ready)</b><textarea data-k='cp_mine'></textarea></label>"

def logmini():
    return "".join(f"<p class='tsub'>Contact {i}</p><label>Date<input type='date' data-k='lg{i}_date'></label><label>School and coach<input data-k='lg{i}_who'></label><label>Channel and what happened<input data-k='lg{i}_what'></label><label>Follow up by<input type='date' data-k='lg{i}_fu'></label>" for i in (1,2,3))

MYTHS=[("“If I'm good, coaches will find me.”","For most athletes, the first move has to be theirs.","Which coach could you email this week?"),
("“A longer email shows I'm serious.”","Short and specific wins: about 120 to 200 words.","Can you cut your draft to 200 words?"),
("“My parent should email for me.”","Coaches want to hear from you, in your own words.","What's one sentence only you could write?"),
("“No reply means no interest.”","Division I coaches may not be allowed to reply yet, and every coach gets busy.","When is your sport's contact date?"),
("“One email to every school saves time.”","Coaches spot a copy-and-paste in one line.","What's true only of your top school?"),
("“Following up is annoying.”","A follow-up with something new is welcome. A reminder with nothing new is what gets skipped.","What's new since your last email?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>Questionnaire tracker <em>10 min a school</em></summary><div class='tb'>
<p>Find the recruiting questionnaire on each team's page of the college athletics website. Fill it out completely, and tick it here.</p>{questionnaires()}
<p class='meta'>When every school on your list is done, tick milestone S09-M1 on your dashboard's Roadmap.</p></div></details>
<details class='tool'><summary><span>2</span>Specific or generic? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>My introduction email <em>Draft · 20 min</em></summary><div class='tb'>
<p>Plan it here, then write and check it in the Communication Lab.</p>
<label>Program and coach<input data-k='em_prog'></label>
<label>Subject line (grad year, position, club or school, something specific)<input data-k='em_subj'></label>
<label>How I learned about their program<textarea data-k='em_found'></textarea></label>
<label>Why their program, true only of them<textarea data-k='em_why'></textarea></label>
<label>What I bring, with my academics<textarea data-k='em_bring'></textarea></label>
<label>My one question or next step<input data-k='em_ask'></label>
<p><a class='btn' href='{LAB}' target='_blank' rel='noopener noreferrer'>Open the Communication Lab →</a></p>
<p class='meta'>Emails to coaches at three or more schools, logged in the Lab, tick milestone S09-M2.</p></div></details>
<details class='tool'><summary><span>4</span>My follow-up plan <em>Two weeks later</em></summary><div class='tb'>
<label>School<input data-k='fu_school'></label>
<label>When I first wrote<input type='date' data-k='fu_first'></label>
<label>What's new since then (a video, a result, grades, an event)<textarea data-k='fu_new'></textarea></label>
<label>My one question<input data-k='fu_ask'></label></div></details>
<details class='tool'><summary><span>5</span>Coach call prep <em>Practice · 20 min</em></summary><div class='tb'>
<p>Jot short answers, not scripts. Then run a mock call with your counselor or coach.</p>{callprep()}
<label>Who I practiced with, and when<input data-k='cp_who'></label></div></details>
<details class='tool'><summary><span>6</span>Profile and social refresh <em>Before you hit send</em></summary><div class='tb'>
{ck('pr',["My recruiting profile has my current video, grades and schedule","My contact email is one I check every day, with a professional address","My social media still passes the Step 8 audit","My coach knows college coaches might contact them, and agreed"])}</div></details>
<details class='tool'><summary><span>7</span>Contact log practice <em>Log it every time</em></summary><div class='tb'>
<p>Try logging here, then keep your real log in the Communication Lab and the Coach Log on your dashboard.</p>{logmini()}
<p class='meta'>A reply logged and every row copied to the Coach Log ticks milestone S09-M3.</p></div></details>
<details class='tool'><summary><span>8</span>When can coaches write back? <em>Check · 5 min</em></summary><div class='tb'>
<p>You can email any coach, any time. Coaches have limits on when they can reply:</p>
<ul><li><b>Most NCAA Division I and II sports:</b> June 15 after sophomore year</li><li><b>A few sports differ</b>, such as women's basketball, men's ice hockey and Division I lacrosse</li><li><b>Division III, NAIA and junior college:</b> far fewer limits</li></ul>
<label>My sport and its contact date<input data-k='rule_date'></label>
<label>Where I checked it<input data-k='rule_src'></label>
<p class='meta'>Rules as of November 2026. Check the NCAA website or ask your counselor each year.</p></div></details>
<details class='tool'><summary><span>9</span>Communication myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>10</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> your student-athlete has started Level V, Exposure &amp; Engagement. In Step 9 they begin communicating with college coaches: filling out questionnaires, emailing three coaches, practicing a phone call and logging every contact.</p>
<p>The most important idea: <b>coaches recruit students who reach out, respond and follow up</b>, and they want to hear from your student, in your student's own words.</p>
<p class='tsub'>Questions to ask your student</p><ol><li>Which three coaches are you emailing first? Why those?</li><li>What's specific about each email?</li><li>When can coaches in your sport write back?</li><li>Want to practice a coach phone call with me?</li></ol>
<p><b>Your role this step:</b> proofread, don't write. Make sure your student's email address is professional and checked daily. If a coach calls the house, take a message and let your student call back.</p>
<p><b>Patience:</b> no reply doesn't always mean no interest. Some coaches aren't allowed to reply yet, and all coaches are busy.</p></div></details>
<details class='tool'><summary><span>11</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Coaches recruit players who reach out. Write the first email yourself.”</li><li>“Make every email specific to that program. If it could go to any school, rewrite it.”</li><li>“Follow up with something new, and log every contact.”</li></ol>
<p class='tsub'>Your role as a reference</p>
<div class='tbl'><table><thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody>
<tr><td>Agree in advance which coaches may contact you</td><td>Being surprised by a college coach's call</td></tr>
<tr><td>Give an honest read of level, effort and character</td><td>Overselling a player to “help” them</td></tr>
<tr><td>Run a mock coach call with players who ask</td><td>Writing emails for players</td></tr>
<tr><td>Pass along college coaches' messages promptly</td><td>Holding messages until after the season</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>12</span>Step 9 checklist <em>This month</em></summary><div class='tb'>
{ck('chk',["Completed the questionnaire for each school on my list","Wrote three emails, each specific to that program","Sent them and logged them in the Communication Lab","Practiced a coach phone call","Updated my recruiting profile and checked my social media","Followed up on any email with no reply after two weeks","Copied every contact to the Coach Log on my dashboard"])}
<p class='meta'>Step 9 is done when its three milestones tick on your dashboard's Roadmap: questionnaires, three coaches emailed, and every contact logged.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Share Your Story</h2>
<p class="lead">A short video lesson on reaching college coaches through five channels, and writing emails that get read.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 9 video is coming soon"><b>Video coming soon</b><span>The Lesson 9 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 9 · Share Your Story · College Recruiting Readiness",KICKER="LESSON 9 · LEVEL V · EXPOSURE & ENGAGEMENT · STEP 9",TITLE="Share Your Story",
 SUB="Tell your story to college coaches, in writing and out loud, through five channels. Coaches recruit students who reach out, respond and follow up.",
 FACTS="<li><b>When</b> Grade 11</li><li><b>SMART focus</b> Motivated</li><li><b>Tool</b> Communication Lab · Coach Log</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish by writing and logging your first three coach emails in the Communication Lab.",
 GOALS="<li>Name the five channels for reaching coaches</li><li>Write an email only one program could receive</li><li>Explain when coaches can write back</li><li>Follow up with something new</li><li>Log every contact</li>",
 DONE_HEAD="STEP 9 IS DONE WHEN YOU",DONE="<li>Complete questionnaires for your target list</li><li>Email three coaches</li><li>Log every contact and reply</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 8 MINUTES · DRAFT",ARTICLE_TITLE="Share Your Story: Reach Out, Respond, Follow Up",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 9",POD_LEAD="A Recruit Ready Radio episode on reaching college coaches: questionnaires, specific emails, follow-ups and your first coach phone call.",
 SLIDES_TITLE="Lesson 9 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 9 · Share Your Story",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Coach Connect Toolkit",TK_COUNT=12,TK_LEAD="Trackers, an email planner, call prep and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 9",TOOLS_LEAD="The Communication Lab ticks milestones S09-M2 and S09-M3. Questionnaires happen on college websites, so you tick S09-M1 by hand.",
 TOOLCARDS=common.toolcard("MILESTONES · S09-M2, M3","Communication Lab","Plan and check introduction, follow-up and event emails, prepare for coach calls, and log every contact.",LAB,"Open the Communication Lab")+common.toolcard("YOUR TRACKER","CRR Dashboard","Copy every contact to Recruiting → Coach Log, and tick your questionnaires on the Roadmap.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 10, Be Seen — bring energy, get on the radar and shine when coaches are watching.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 9 of 13 · Share Your Story",KEY="crs:lesson9:v1",lines=[])
import os; os.makedirs("lesson9",exist_ok=True)
print(common.render(cfg,"lesson9/index.html"))
