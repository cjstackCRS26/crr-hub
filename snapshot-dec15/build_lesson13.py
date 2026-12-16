import html, common
E=html.escape
DASH=common.DASH
LAB="https://claude.ai/artifact/J5zfRGugn88PsUWZegEuTv"
WHEEL="https://claude.ai/artifact/JwwnAujYtWwCjyXDUen4qE"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 13, built on the framework's Step 13 actions. Eligibility rules were checked in November 2026 (NCAA Division I adopted its age-based model in June 2026 and Division II in August 2026); confirm them each year.</p>
<h3>You've decided. Now finish strong.</h3>
<p>Signing day feels like the finish line. It isn't. The months between your decision and your first day on campus decide how ready you arrive, and the first year of college is where many student-athletes struggle. Step 13 is about protecting everything you've built: <strong>your eligibility, your grades and your wellbeing</strong>.</p>
<h3>Senior spring still counts</h3>
<p>Your admission and your aid depend on finishing high school the way you started senior year. Colleges see your final transcript, and an offer of admission can be withdrawn if grades fall sharply. Finish your remaining courses, including any you need for NCAA eligibility, and graduate on time.</p>
<h3>Close out the paperwork</h3>
<p>Every college and every level has its own checklist. The big pieces:</p>
<div class="tbl"><table><thead><tr><th>What</th><th>When and how</th></tr></thead><tbody>
<tr><td><b>Final transcript with proof of graduation</b></td><td>After you graduate, ask your counselor to send it to your college and, for NCAA Division I or II, upload it to your Eligibility Center account. NAIA students send it to the NAIA Eligibility Center.</td></tr>
<tr><td><b>Final amateurism certification</b> (NCAA Division I and II)</td><td>Request it in your Eligibility Center account on or after April 1 before fall enrollment (October 1 for winter or spring).</td></tr>
<tr><td><b>Financial aid</b></td><td>Accept your aid offer, finish anything the aid office asks for, and remember the FAFSA is filed again every year.</td></tr>
<tr><td><b>Housing and orientation</b></td><td>Pay any housing deposit, choose an orientation date and register for classes.</td></tr>
<tr><td><b>Athletics paperwork</b></td><td>Complete every form the athletic department sends, including the preparticipation physical, before you report.</td></tr>
</tbody></table></div>
<p>Don't assume someone else has done it. Confirm your eligibility, aid and housing with each office yourself.</p>
<h3>Know your eligibility clock</h3>
<p>The rules changed in 2026. In NCAA Divisions I and II, you now have <strong>five years to play up to five seasons</strong>. Your clock starts when you first enroll full time in college or at the start of the academic year after your 19th birthday, whichever comes first, and it keeps running. Redshirt years and injury extensions are gone; the only exceptions are pregnancy, active-duty military service and official religious missions. That makes every year count, and it means a gap year can cost you a season. Division III, the NAIA and junior colleges have their own rules: ask the compliance office at your school.</p>
<h3>Use the summer</h3>
<p>Ask your new coach for the summer training plan and follow it. Arrive fit, because the first weeks of preseason are often the hardest of the year. Reach out to a few future teammates. Learn the names of the people who will support you: your academic advisor, the athletic trainer, the tutoring center, the counseling center and the career center.</p>
<h3>What's different in year one</h3>
<p>College gives you more freedom and more responsibility at the same time. No one will remind you about assignments. Practice, travel, lifts and classes fill your week, and you may play less than you did in high school, at least at first. Homesickness is normal. The students who do best plan their week, go to class every time, meet professors early and <strong>ask for help before they need it</strong>. If you're struggling in any way, academically, physically or emotionally, tell someone you trust. Every campus has support for exactly this.</p>
<h3>Look back, then pay it forward</h3>
<p>Before you leave, take time to look back at your journey: where you started, what you learned and who helped you. Thank the people on your recruiting team. Then pay it forward: the younger athletes at your school are where you were four years ago. Your story can help them start sooner.</p>
<h3>Your moves for Step 13</h3>
<ol>
<li>Request your final transcript and proof of graduation.</li>
<li>Confirm your eligibility and aid with each office.</li>
<li>Get your summer training plan from your new coach.</li>
<li>Attend orientation and register for classes.</li>
<li>Complete your exit reflection.</li>
</ol>
<blockquote>“You didn't get here by accident. Don't arrive by accident either.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL VII · MAKING THE TRANSITION · STEP 13",t="Prepare for the Transition",b="<p class='big'>Finish strong and arrive ready, in the classroom, on the team and on campus.</p><p class='meta'>Lesson 13 · Student SMART focus: Resilient · Grade 12 spring – summer · 15 minutes</p>",n="Step 13 is the final Step and the only one in Level VII, Making the Transition.",cover=True),
 dict(k="THE HOOK",t="Signing day isn't the finish line",b="<p class='big'>What could still go wrong between signing day and the first day of practice?</p>",n="HOOK (0–2 min). List answers: grades drop, paperwork missed, arriving out of shape, homesickness. Every one is preventable."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Explain why senior spring still counts</li><li>List the paperwork to close out</li><li>Describe the five-year eligibility clock</li><li>Plan your summer</li><li>Name where to get help in year one</li></ol>",n="These match the Step 13 milestones: final transcript and proof of graduation sent (M1), eligibility, aid and housing confirmed (M2), and the exit reflection done (M3)."),
 dict(k="WHY IT MATTERS",t="Year one is where many struggle",b="<p class='big'>Preparing now protects your eligibility, your grades and your wellbeing.</p>",n="Ask: what do you think is hardest about the first year of college for an athlete?",cover=True),
 dict(k="FINISH STRONG",t="Senior spring still counts",b="<ul class='q'><li>Colleges see your final transcript</li><li>An admission offer can be withdrawn</li><li>Finish your NCAA core courses and graduate on time</li></ul>",n="Remind students their aid and admission depend on finishing the way they started."),
 dict(k="PAPERWORK",t="Close it out",b="<div class='g3'><div><b>Final transcript</b><p>with proof of graduation</p></div><div><b>Final certification</b><p>NCAA DI &amp; II, from April 1</p></div><div><b>Aid</b><p>accept it, renew the FAFSA yearly</p></div><div><b>Housing</b><p>deposit and orientation</p></div><div><b>Athletics forms</b><p>including the physical</p></div><div><b>Confirm it yourself</b><p>with each office</p></div></div>",n="Sending the final transcript with proof of graduation ticks S13-M1. Confirming eligibility, aid and housing ticks S13-M2."),
 dict(k="THE CLOCK",t="Five years. It keeps running.",b="<p class='big'>NCAA Divisions I and II: five years to play up to five seasons.</p><p>The clock starts at full-time enrollment or the academic year after you turn 19, whichever comes first.</p>",n="Adopted by Division I in June 2026 (fall 2027 enrollees on) and Division II in August 2026. No redshirts or injury extensions; exceptions only for pregnancy, active-duty military service and official religious missions."),
 dict(k="THE CLOCK",t="What that means for you",b="<ul class='q'><li>Every year counts</li><li>A gap year can cost a season</li><li>DIII, NAIA and JUCO have their own rules</li></ul>",n="Students headed to DIII, NAIA or junior college should ask their school's compliance office."),
 dict(k="SUMMER",t="Arrive ready",b="<ul class='q'><li>Get the summer training plan and follow it</li><li>Reach out to future teammates</li><li>Learn who supports you on campus</li></ul>",n="Preseason is often the hardest stretch of the year. Students who follow the summer plan start ahead."),
 dict(k="YEAR ONE",t="More freedom, more responsibility",b="<ul class='q'><li>Plan your week</li><li>Go to every class</li><li>Meet professors early</li><li>Ask for help before you need it</li></ul>",n="Normalize homesickness and less playing time early on. Point to campus support: advisors, tutoring, athletic training, counseling and the career center."),
 dict(k="LOOK BACK",t="Your exit reflection",b="<p class='big'>What did this journey teach you about yourself?</p>",n="Completing the exit reflection ticks milestone S13-M3. Students can compare all four Wheel takes as part of it."),
 dict(k="PAY IT FORWARD",t="Thank your team. Help the next one.",b="<p class='big'>The younger athletes at your school are where you were four years ago.</p>",n="Invite seniors to speak to a younger group or share one piece of advice with a Grade 9 athlete."),
 dict(k="YOUR ACTION",t="Your moves for Step 13",b="<ol class='num'><li>Request your final transcript and proof of graduation.</li><li>Confirm eligibility and aid with each office.</li><li>Get your summer training plan.</li><li>Attend orientation and register for classes.</li><li>Complete your exit reflection.</li></ol>",n="Close the course with the reflection: What did this journey teach you about yourself?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

SORT=[("Coasting through senior spring after signing","X"),("Requesting final amateurism certification on or after April 1","H"),("Asking your new coach for the summer training plan","H"),("Assuming the athletic department filed your paperwork","X"),("Meeting your professors in the first two weeks","H"),("Waiting until midterms to ask for tutoring","X"),("Taking a gap year without checking your eligibility clock","X"),("Saving the counseling center's number in your phone","H")]
WHY={"H":"It protects your eligibility, grades or wellbeing.","X":"It puts something you've worked for at risk."}
def sort():
    o="<p>Does each move help you <b>arrive ready</b> or put you <b>at risk</b>?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("H","Arrive ready"),("X","At risk")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“Once I sign, my grades don't matter.”","Colleges see your final transcript, and an admission offer can be withdrawn.","What grades do you need to finish strong?"),
("“The coach handles all my paperwork.”","Many steps are yours: final certification, your transcript, aid and housing.","Which items have you confirmed yourself?"),
("“I can always redshirt if I get hurt.”","In NCAA Divisions I and II, redshirt years and injury extensions are gone. The clock keeps running.","When does your five-year clock start?"),
("“I'll get in shape at preseason.”","Preseason is often the hardest stretch. Arrive fit by following the summer plan.","Do you have your summer training plan?"),
("“Asking for help looks weak.”","The students who do best ask early. Every campus has support built for athletes.","Who will you go to first if you're struggling?"),
("“Homesickness means I chose wrong.”","It's normal in year one and usually fades. Talk to someone.","Who will you call when it hits?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>Close-out checklist <em>Senior spring · 15 min</em></summary><div class='tb'>
{ck('co',["Finished my remaining courses, including NCAA core courses","Graduated on time","Asked my counselor to send my final transcript with proof of graduation","Requested final amateurism certification (NCAA DI or II, on or after April 1)","Accepted my financial aid offer","Paid my housing deposit","Chose an orientation date","Completed every athletic department form, including the physical"])}
<p class='meta'>Sending your final transcript with proof of graduation ticks milestone S13-M1.</p></div></details>
<details class='tool'><summary><span>2</span>Confirm it yourself <em>Who I talked to</em></summary><div class='tb'>
<p>Don't assume. Confirm each item with the office that owns it, and write down who you spoke with.</p>
<label>Eligibility: office, person, date, what they confirmed<textarea data-k='cf_elig'></textarea></label>
<label>Financial aid: office, person, date, what they confirmed<textarea data-k='cf_aid'></textarea></label>
<label>Housing: office, person, date, what they confirmed<textarea data-k='cf_house'></textarea></label>
<p class='meta'>Confirming eligibility, aid and housing ticks milestone S13-M2.</p></div></details>
<details class='tool'><summary><span>3</span>My eligibility clock <em>Know the rules</em></summary><div class='tb'>
<ul><li><b>NCAA Divisions I and II:</b> five years to play up to five seasons.</li><li>The clock starts at your first full-time college enrollment or the academic year after your 19th birthday, whichever comes first.</li><li>No redshirt years or injury extensions. Exceptions: pregnancy, active-duty military service, official religious missions.</li><li><b>Division III, NAIA and junior college:</b> their own rules. Ask your school's compliance office.</li></ul>
<label>My level and when my clock starts<input data-k='ec_start'></label>
<label>Compliance contact at my college<input data-k='ec_contact'></label>
<p class='meta'>Rules as of November 2026 (Division I adopted June 2026 for fall 2027 enrollees; Division II August 2026). Check NCAA.org each year.</p></div></details>
<details class='tool'><summary><span>4</span>Summer plan <em>From your new coach</em></summary><div class='tb'>
<label>Date I received the summer training plan<input type='date' data-k='sp_date'></label>
<label>My weekly training schedule<textarea data-k='sp_week'></textarea></label>
<label>Report date for preseason<input data-k='sp_report'></label>
<label>Future teammates I've reached out to<textarea data-k='sp_mates'></textarea></label>
<p class='meta'>Need to email your coach for the plan? The Communication Lab can help you write it.</p></div></details>
<details class='tool'><summary><span>5</span>Arrive ready or at risk? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>6</span>My campus support team <em>Before you arrive</em></summary><div class='tb'>
<p>Find the name or office for each. Save them in your phone.</p>
<label>Academic advisor<input data-k='su_adv'></label>
<label>Athletic trainer<input data-k='su_at'></label>
<label>Tutoring or learning center<input data-k='su_tut'></label>
<label>Counseling center<input data-k='su_cou'></label>
<label>Career center<input data-k='su_car'></label></div></details>
<details class='tool'><summary><span>7</span>My first week <em>Plan it</em></summary><div class='tb'>
<label>When I'll do schoolwork each day<input data-k='fw_study'></label>
<label>Professors I'll introduce myself to, and when<textarea data-k='fw_prof'></textarea></label>
<label>One thing I'll do to meet people outside my team<input data-k='fw_meet'></label>
<label>Who I'll call when I'm homesick or struggling<input data-k='fw_call'></label></div></details>
<details class='tool'><summary><span>8</span>Exit reflection <em>Look back · 20 min</em></summary><div class='tb'>
<label>Where I started in Step 1<textarea data-k='xr_start'></textarea></label>
<label>The step that changed the most for me, and why<textarea data-k='xr_step'></textarea></label>
<label>What did this journey teach me about myself?<textarea data-k='xr_learn'></textarea></label>
<label>People on my recruiting team I want to thank<textarea data-k='xr_thanks'></textarea></label>
<label>One piece of advice for a Grade 9 athlete<textarea data-k='xr_advice'></textarea></label>
<p class='meta'>Completing your exit reflection ticks milestone S13-M3. Open the Wheel to see all your takes side by side.</p></div></details>
<details class='tool'><summary><span>9</span>Transition myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>10</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 13 your student-athlete finishes high school strong and gets ready for college: closing out paperwork, following a summer plan and preparing for year one.</p>
<p>The most important idea: <b>signing day isn't the finish line.</b> Grades, paperwork and preparation in these months protect everything your student has earned.</p>
<p class='tsub'>Do this together</p><ol><li>Make a shared list of every deadline: transcript, certification, aid, housing, orientation, athletics forms.</li><li>Talk honestly about what year one may feel like: less playing time, more independence, homesickness.</li><li>Agree on how you'll stay in touch, and on who your student can go to on campus.</li></ol>
<p><b>Your role this step:</b> step back. Let your student make the calls and send the emails. Be the first person they call, not the first person who calls.</p></div></details>
<details class='tool'><summary><span>11</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Signing day isn't the finish line. Finish your senior year the way you started it.”</li><li>“Get your summer plan and follow it. Arrive ready.”</li><li>“Ask for help early. It's what the best college athletes do.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Should I play my spring sport after I've signed?”</td><td>Ask your new coach. Many encourage it; some want you to focus on their training plan.</td></tr>
<tr><td>“Can I still redshirt?”</td><td>Not in NCAA Divisions I and II under the 2026 rules. You have five years to play up to five seasons, and the clock keeps running.</td></tr>
<tr><td>“How can I give back?”</td><td>Talk to younger athletes about your journey. Your story helps them start sooner.</td></tr></tbody></table></div>
<p class='tsub'>Step 13 checklist</p>{ck('chk',["Finished senior year strong","Final transcript with proof of graduation sent","Final certification requested, if NCAA DI or II","Eligibility, aid and housing confirmed with each office","Summer training plan in hand","Orientation attended and classes registered","Campus support team saved in my phone","Exit reflection completed"])}
<p class='meta'>Step 13 is done when its three milestones tick on your dashboard's Roadmap: final transcript sent, eligibility, aid and housing confirmed, and your exit reflection complete.</p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Prepare for the Transition</h2>
<p class="lead">A short video lesson on finishing senior year strong, closing out the paperwork and arriving ready for year one.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 13 video is coming soon"><b>Video coming soon</b><span>The Lesson 13 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 13 · Prepare for the Transition · College Recruiting Readiness",KICKER="LESSON 13 · LEVEL VII · MAKING THE TRANSITION · STEP 13",TITLE="Prepare for the Transition",
 SUB="Finish strong and arrive ready, in the classroom, on the team and on campus. Protect your eligibility, your grades and your wellbeing.",
 FACTS="<li><b>When</b> Grade 12 spring – summer</li><li><b>SMART focus</b> Resilient</li><li><b>Tools</b> CRR Dashboard · Communication Lab</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish with your exit reflection.",
 GOALS="<li>Explain why senior spring still counts</li><li>List the paperwork to close out</li><li>Describe the five-year eligibility clock</li><li>Plan your summer</li><li>Name where to get help in year one</li>",
 DONE_HEAD="STEP 13 IS DONE WHEN YOU",DONE="<li>Send your final transcript and proof of graduation</li><li>Confirm your eligibility, aid and housing</li><li>Complete your exit reflection</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 8 MINUTES · DRAFT",ARTICLE_TITLE="Prepare for the Transition: Finish Strong, Arrive Ready",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 13",POD_LEAD="A Recruit Ready Radio episode on the months between signing day and the first day on campus, and what to expect in year one.",
 SLIDES_TITLE="Lesson 13 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 13 · Prepare for the Transition",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Transition Toolkit",TK_COUNT=11,TK_LEAD="A close-out checklist, an eligibility clock explainer, a summer plan, a campus support list, your exit reflection and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="TOOLS FOR STEP 13",TOOLS_LEAD="Step 13's milestones are ticked by hand on your Roadmap. Use the Communication Lab for your emails to your new coach, and look back at your whole journey on the Wheel.",
 TOOLCARDS=common.toolcard("MILESTONES · S13-M1, M2, M3","CRR Dashboard","Tick your final milestones on the Roadmap and complete your exit reflection in your Tracker.",DASH,"Open my dashboard")+common.toolcard("YOUR NEW COACH","Communication Lab","Write the email asking for your summer training plan, or thank the people who helped you get here.",LAB,"Open the Communication Lab")+common.toolcard("LOOK BACK","Wheel of Recruiting Success","See all your takes side by side, from your Baseline to the end of Level VI.",WHEEL,"Open the Wheel"),
 NEXT="<b>You've finished all 13 Steps.</b> Thank your recruiting team, and share your story with the athletes coming up behind you.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 13 of 13 · Prepare for the Transition",KEY="crs:lesson13:v1",lines=[])
import os; os.makedirs("lesson13",exist_ok=True)
print(common.render(cfg,"lesson13/index.html"))
