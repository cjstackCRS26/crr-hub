import html, common
E=html.escape
DASH=common.DASH
DISC="https://claude.ai/artifact/PpocaQy8NRHRMc6teteLBr"
GS="https://claude.ai/artifact/K75E9vsBwsdcNc8vFZQtMU"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 3, built on the framework's Step 3 actions, the Student-Athlete Discover Assessment and the Goal Stack Planner.</p>
<h3>You've seen the map. Now look in the mirror.</h3>
<p>In Step 2 you learned how big college sports really is: four associations, hundreds of colleges, around 700,000 athletes. That's a lot of options. And here's the catch: <strong>more options don't help you until you know what you're looking for.</strong></p>
<p>That's what Step 3 is about. Before you pick colleges, email coaches or film a highlight video, you need to know who you are, what you're good at, and why you want this in the first place. Your purpose is the filter you'll run every later decision through.</p>
<h3>Why “why” comes first</h3>
<p>Recruiting takes years. There will be seasons when you don't get the playing time you want, coaches who don't write back, and a weekend tournament the night before a big test. When that happens, “because I'm supposed to” won't keep you going. A reason that's actually yours will.</p>
<p>Your why also protects you from chasing someone else's goal. A lot of freshmen say they want to play Division I because a parent, a teammate or a club coach said so. That goal might fit you. It might not. You won't know until you test it against what you really care about.</p>
<h3>Start with your strengths</h3>
<p>Purpose starts with honest self-knowledge. The Student-Athlete Discover Assessment walks you through four questions:</p>
<div class="tbl"><table><thead><tr><th>Dimension</th><th>The question</th><th>What you'll look at</th></tr></thead><tbody>
<tr><td><b>Personal</b></td><td>Who am I as a person?</td><td>Your character, your habits, the traits teammates would use to describe you</td></tr>
<tr><td><b>Academic</b></td><td>What kind of student am I?</td><td>Your strongest subjects, how you learn, what you might want to study</td></tr>
<tr><td><b>Athletic</b></td><td>What kind of player am I?</td><td>Your three signature skills and two development priorities</td></tr>
<tr><td><b>Environment</b></td><td>What is around me?</td><td>The people, resources and barriers that shape your path</td></tr>
</tbody></table></div>
<p>When you finish, you pick your three defining strengths and two growth priorities. Those five words become the backbone of everything else in this Step.</p>
<h3>Ask two other people</h3>
<p>You don't see yourself the way others see you. Nobody does. So this Step asks you to go to your career advisor and one other adult (a coach, a teacher, a relative, a boss) and ask a simple question: <strong>“What do you think my three biggest strengths are?”</strong></p>
<p>It can feel awkward. Do it anyway. Sometimes they'll name a strength you already listed, which tells you it's real. Sometimes they'll name one you never noticed, which is even better. Write down exactly what they say.</p>
<h3>Find your why</h3>
<p>Now the big question: <strong>what drives you to compete?</strong></p>
<p>Your first answer is usually on the surface: “I love my sport.” Good. Now ask yourself <em>why</em> again. Why do you love it? Maybe it's the team. Why does the team matter? Maybe it's because you've never felt more like yourself than when you're working hard with people who count on you. Keep asking until you reach something that feels true, even a little personal.</p>
<p>Then write it down in one or two sentences. It doesn't need to be impressive. It needs to be honest. A why that's honest will outlast one that sounds good.</p>
<h3>Stack your goals</h3>
<p>A why without goals is a wish. In the Goal Stack Planner you build a three-layer pyramid:</p>
<ol>
<li><strong>Your primary goal</strong> at the top: the one big thing you're working toward this year. You set it once a year.</li>
<li><strong>Milestones</strong> in the middle: the steps that prove you're on track. You check them each term.</li>
<li><strong>Habits</strong> at the base: what you do every week to get there. You check them every week.</li>
</ol>
<p>The pyramid covers four commitments: your sport, your academics, your recruiting and yourself. The top of the pyramid gets the attention, but the base does the work. You'll build those weekly habits for real in Step 4.</p>
<h3>Write your identity statement</h3>
<p>Last, you put it all together in an <strong>identity statement</strong>: a short paragraph that says who you are as a student-athlete, right now. The Discover Assessment gives you a template:</p>
<blockquote>“I am a [one word] student-athlete who brings [three strengths] to my team. Academically I am strongest in [subject]. On the field I am known for [skill]. Right now I am working to improve [growth area]. The opportunity I want most is [opportunity].”</blockquote>
<p>Save it in your Tracker. You'll come back to it when you build your college list, when you write to your first coach, and when you're choosing between offers. Every time a decision gets hard, ask: <strong>does this fit who I said I am?</strong></p>
<p>And it's allowed to change. You'll grow a lot between Grade 9 and Grade 12. Update it when you do.</p>
<h3>Your moves for Step 3</h3>
<ol>
<li>Complete the Student-Athlete Discover Assessment.</li>
<li>Ask your career advisor and one other adult to name your strengths.</li>
<li>Write your why in one or two sentences.</li>
<li>Build your goal pyramid in the Goal Stack Planner.</li>
<li>Save your identity statement in your Tracker.</li>
</ol>
<blockquote>“Know yourself first. Every good decision in recruiting starts there.”<cite>Coach Stack</cite></blockquote>
"""

def line(i,who,t): return {"text":t,"voice":"buttery" if who=="M" else "airy","id":f"l{i}"}
POD=[line(i,w,t) for i,(w,t) in enumerate([
("M","Welcome back to Recruit Ready Radio from the College Recruiting Standard. I'm Maya."),
("J","And I'm Jordan. Episode three, and we're into Level Two, Discover. Step 3: Define Your Purpose."),
("M","Last time we laid out the whole map of college sports. Four associations, hundreds of colleges."),
("J","Which honestly made me feel a little overwhelmed. That's a lot of options."),
("M","That's exactly the point of this Step. More options don't help you until you know what you're looking for. So now we turn the camera around and look at you."),
("J","Okay, so where do you even start with that?"),
("M","With your why. What drives you to compete. Because recruiting takes years, and there will be hard stretches. A bench season. A coach who never writes back."),
("J","And 'because I'm supposed to' doesn't get you through that."),
("M","It doesn't. A reason that's actually yours does. Your why also protects you from chasing somebody else's goal."),
("J","Like when everybody tells you you're a D1 player."),
("M","Right. That goal might fit you. It might not. You don't know until you test it against what you really care about."),
("J","So how do you figure out what you care about? Because if you asked me at fourteen, I'd have said, I like soccer. Done."),
("M","That's a great first answer. Now ask why again. Why do you like it?"),
("J","Um. Because of my team, I guess."),
("M","Why does your team matter?"),
("J","Because when we're all working hard together, I feel like I actually belong somewhere."),
("M","See, that's a real why. You got there in three questions. Keep asking until you hit something that feels true, even a little personal. Then write it in one or two sentences."),
("J","Okay, and the strengths part. That's the Discover Assessment?"),
("M","Yes. It looks at four dimensions. Personal: who am I as a person. Academic: what kind of student am I. Athletic: what kind of player am I. And Environment: what's around me, the people and resources and barriers."),
("J","And at the end you pick your three defining strengths and two growth priorities."),
("M","Right. And then here's the part people skip. You ask two other people. Your career advisor and one other adult. A coach, a teacher, a relative, a boss. 'What do you think my three biggest strengths are?'"),
("J","That sounds so awkward."),
("M","It is a little awkward. Do it anyway. Sometimes they name a strength you already listed. That tells you it's real. And sometimes they name one you never noticed."),
("J","Then the goal pyramid."),
("M","Three layers. Your primary goal at the top, set once a year. Milestones in the middle, checked each term. Habits at the base, checked every week. Across four commitments: your sport, your academics, your recruiting and yourself."),
("J","The top gets the attention, but the base does the work."),
("M","You stole my line. And then it all comes together in your identity statement. Who you are as a student-athlete, right now. The Discover Assessment gives you a template: I am a blank student-athlete who brings three strengths to my team, and so on."),
("J","And that goes in the Tracker."),
("M","It does. You'll come back to it when you build your college list, when you email your first coach, and when you're choosing between offers. Every time a decision gets hard, ask: does this fit who I said I am?"),
("J","Can it change?"),
("M","It should. You'll grow a lot between ninth and twelfth grade. Update it when you do."),
("J","So the moves this week: do the Discover Assessment, ask two adults for your strengths, write your why, build your goal pyramid in the Goal Stack Planner, and save your identity statement."),
("M","And one question to sit with. What drives you to compete? Not what should. What does."),
("J","Next episode is Step 4, Commit to the Process. Turning all this into daily habits."),
("M","Thanks for listening. Go find your why."),
])]

S=[
 dict(k="LEVEL II · DISCOVER · STEP 3",t="Define Your Purpose",b="<p class='big'>You've seen the map. Now look in the mirror.</p><p class='meta'>Lesson 3 · Student SMART focus: Authentic · Grade 9 spring – Grade 10 fall · 15 minutes</p>",n="Level II is the turn inward. Step 2 showed students every option; Step 3 gives them the filter to choose among those options.",cover=True),
 dict(k="THE HOOK",t="Why do you play?",b="<p class='big'>Take ten seconds. Write the first answer that comes to mind.</p><p>Don't overthink it. We'll come back to it.</p>",n="HOOK (0–2 min). Have students write a one-line answer on scrap paper or a phone note. Collect a few out loud. Most will be surface answers: 'I love it,' 'I'm good at it.' That's fine; you'll dig under them later."),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Name your strengths across four dimensions: personal, academic, athletic and environment</li><li>Compare how you see yourself with how others see you</li><li>Write your why in one or two sentences</li><li>Explain how a primary goal, milestones and habits stack together</li><li>Draft your identity statement</li></ol>",n="Read the verbs aloud. Each objective matches a Step 3 action, and the last three match the three Step 3 milestones on the dashboard."),
 dict(k="WHY IT MATTERS",t="More options don't help until you know what you're looking for.",b="<p class='big'>Your purpose is the filter for every later decision: which colleges, which coaches, which offer.</p>",n="Connect back to Step 2. Ask: with 700,000 college athletes and hundreds of colleges, how would you even begin to choose? The answer is: start with you."),
 dict(k="WHY IT MATTERS",t="Borrowed goals break first",b="<ul class='q'><li><b>Borrowed:</b> “I want to play D1 because everyone says I should.”</li><li><b>Owned:</b> “I want four more years of competing with a team, at a school where I can study nursing.”</li></ul><p>A borrowed goal might fit you. You won't know until you test it.</p>",n="Don't shame borrowed goals. Most freshmen have them. The point is to test the goal against what the student actually cares about. Tool 3 in the toolkit is a sort activity built on this slide."),
 dict(k="STRENGTHS",t="Four dimensions of you",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Personal</b><p>Who am I as a person?</p></div><div><b>Academic</b><p>What kind of student am I?</p></div><div><b>Athletic</b><p>What kind of player am I?</p></div><div><b>Environment</b><p>What is around me?</p></div></div>",n="These are the four sections of the Student-Athlete Discover Assessment. Stress that strengths are not only athletic. Coaches recruit people, not just players."),
 dict(k="STRENGTHS",t="Three strengths, two priorities",b="<div class='g3'><div><b class='L'>3</b><b>defining strengths</b><p>what you bring to a team right now</p></div><div><b class='L'>2</b><b>growth priorities</b><p>what you're working on next</p></div><div><b class='L'>1</b><b>honest picture</b><p>saved in your Tracker</p></div></div>",n="The Discover Assessment ends with this synthesis. Naming growth priorities is a strength too: it shows a coach you're coachable."),
 dict(k="STRENGTHS",t="Ask two other people",b="<p class='big'>“What do you think my three biggest strengths are?”</p><p>Ask your career advisor and one other adult: a coach, a teacher, a relative, a boss. Write down exactly what they say.</p>",n="Normalize the awkwardness. Model it: tell students one strength someone named in you that surprised you. Tool 2 has a script and a place to record answers."),
 dict(k="YOUR WHY",t="Ask “why?” until it feels true",b="<ul class='smart wide'><li><b>1</b> Why do you play? <span>“I love soccer.”</span></li><li><b>2</b> Why do you love it? <span>“Because of my team.”</span></li><li><b>3</b> Why does the team matter? <span>“When we work hard together, I feel like I belong.”</span></li></ul>",n="Walk through the ladder slowly. Then have students take their hook answer and ask 'why?' two or three more times. Tool 4 is the worksheet."),
 dict(k="YOUR WHY",t="Honest beats impressive.",b="<p class='big'>Write your why in one or two sentences. It doesn't need to sound good. It needs to be yours.</p>",n="Give students two minutes to write. Invite a few volunteers to share, but don't require it. Some whys are personal.",cover=True),
 dict(k="GOALS",t="Stack your goals",b="<ul class='smart wide'><li><b>TOP</b> Primary goal <span>The one big thing this year · set once a year</span></li><li><b>MIDDLE</b> Milestones <span>Steps that prove you're on track · checked each term</span></li><li><b>BASE</b> Habits <span>What you do every week · checked every week</span></li></ul>",n="This is the Goal Stack Planner's pyramid. The top gets the attention, but the base does the work. Students build their weekly habits for real in Step 4."),
 dict(k="GOALS",t="Four commitments",b="<div class='g3' style='grid-template-columns:1fr 1fr'><div><b>Your sport</b><p>Skills, fitness, film</p></div><div><b>Your academics</b><p>Grades, courses, study habits</p></div><div><b>Your recruiting</b><p>Research, organization, outreach later</p></div><div><b>Yourself</b><p>Sleep, balance, the people who matter</p></div></div>",n="Ask: which of the four do most athletes forget? Usually 'yourself.' The pyramid covers all four so one doesn't crowd out the others."),
 dict(k="IDENTITY STATEMENT",t="Who you are, right now",b="<p>“I am a <b>[one word]</b> student-athlete who brings <b>[three strengths]</b> to my team. Academically I am strongest in <b>[subject]</b>. On the field I am known for <b>[skill]</b>. Right now I am working to improve <b>[growth area]</b>. The opportunity I want most is <b>[opportunity]</b>.”</p>",n="This is the template inside the Discover Assessment. Read it aloud with a sample student. Emphasize 'right now': this is a snapshot, not a contract."),
 dict(k="IDENTITY STATEMENT",t="Does this fit who I said I am?",b="<p class='big'>Your identity statement is the question you'll ask at every hard decision.</p><p>Your college list. Your first email to a coach. Choosing between offers.</p><p class='meta'>And it's allowed to change. Update it as you grow.</p>",n="Preview where the statement comes back: Step 6 (fit), Step 9 (sharing your story) and Step 12 (choosing). It lives in the Tracker so it's always there."),
 dict(k="YOUR ACTION",t="Your moves for Step 3",b="<ol class='num'><li>Complete the Student-Athlete Discover Assessment.</li><li>Ask your career advisor and one other adult to name your strengths.</li><li>Write your why in one or two sentences.</li><li>Build your goal pyramid in the Goal Stack Planner.</li><li>Save your identity statement in your Tracker.</li></ol>",n="The Discover Assessment ticks milestones M1 and M3; the Goal Stack Planner ticks M2. Close with the reflection: What drives you to compete? Not what should. What does."),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

TRAITS=["Competitive","Steady","Curious","Loyal","Disciplined","Encouraging","Focused","Adaptable","Honest","Driven","Patient","Vocal","Observant","Fearless","Dependable","Creative"]
def traits(): return "<div class='g3' style='grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:4px'>"+"".join(f"<label class='ck'><input type='checkbox' data-k='tr{i}'> {t}</label>" for i,t in enumerate(TRAITS))+"</div>"

SORT=[("“I want to play in college because my older brother did, and everyone expects me to.”","B","It's someone else's expectation. It could become yours, but only once you test it."),
("“I love competing with a team, and I want four more years of it.”","M","It comes from your own experience of the sport."),
("“Coach says I'm a D1 player, so that's my goal.”","B","Good input, but it's the coach's read. Test it against your own strengths and what you want."),
("“I want to study nursing and keep playing, so I'm looking for schools where I can do both.”","M","It joins your own academic and athletic goals."),
("“I want a scholarship offer so I can post it.”","B","It's about how others will see you, not what you want from college."),
("“I want to be the first in my family to graduate from college, and my sport can help get me there.”","M","It's personal, specific and yours."),
("“All my friends are going to the same school, so I want to go there too.”","B","Friends matter, but the choice should fit you."),
("“I want to see how good I can get if I keep working.”","M","It's driven by your own growth.")]
def sort():
    o="<p>Read each reason. Is it <b>Mine</b> (it comes from what you value) or <b>Borrowed</b> (it comes from someone else)?</p>"
    for i,(c,a,why) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("M","Mine"),("B","Borrowed")))+f"</div><p class='sfb' hidden><b></b> {E(why)}</p></div>"
    o+="<p><b>The point to land:</b> borrowed goals aren't bad, and plenty of them turn out to fit. But a goal only holds up through hard seasons once you've tested it and made it yours.</p>"
    o+="<label>Write one goal you've been carrying that might be borrowed. Is it yours yet?<textarea data-k='borrowed'></textarea></label>"
    return o

MYTHS=[("“My why has to be about getting to Division I.”","Your why is about what drives you. The level comes later, and it should fit your why, not replace it.","What would still matter to you if you played at any level?"),
("“You're either born knowing your purpose or you're not.”","Purpose is discovered by asking questions and paying attention, and it gets clearer with time.","When have you felt most like yourself in your sport?"),
("“Strengths only means athletic skills.”","Coaches recruit people. Character, academics and the way you treat teammates are strengths too.","Which non-athletic strength would a teammate name for you?"),
("“If my parents want it, it's my goal too.”","Family support matters, but the goal has to be yours to carry you through the hard parts.","Have you ever talked with your family about what you want?"),
("“Talking about my strengths is bragging.”","Naming your strengths honestly is self-knowledge. You'll need it when you talk with coaches.","How can you name a strength without sounding cocky?"),
("“Once I write my identity statement, it's set.”","It's a snapshot of who you are right now. Update it as you grow.","What might change in your statement by Grade 11?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>My strengths: a first look <em>Warm-up · 10 min</em></summary><div class='tb'>
<p>Before you open the Discover Assessment, take a quick first look. Tick every word a teammate would honestly use to describe you.</p>{traits()}
<p class='tsub'>One strength in each dimension</p>
<label><b>Personal:</b> who am I as a person?<input data-k='s_per'></label>
<label><b>Academic:</b> what kind of student am I?<input data-k='s_aca'></label>
<label><b>Athletic:</b> what kind of player am I?<input data-k='s_ath'></label>
<label><b>Environment:</b> what or who around me helps me most?<input data-k='s_env'></label>
<p><a class='btn' href='{DISC}' target='_blank' rel='noopener noreferrer'>Open the Discover Assessment →</a></p>
<p class='meta'>The full assessment takes about 20 minutes and ends with your three defining strengths and two growth priorities.</p></div></details>
<details class='tool'><summary><span>2</span>Strengths as others see them <em>Interview two adults · this week</em></summary><div class='tb'>
<p>Ask your career advisor and one other adult who knows you well: a coach, a teacher, a relative or a boss.</p>
<p class='tsub'>What to say</p>
<blockquote>“I'm working on a project about my strengths for college and recruiting. What do you think my three biggest strengths are? They don't have to be about sports.”</blockquote>
<div class='tbl'><table><thead><tr><th></th><th>Career advisor</th><th>Second adult</th></tr></thead><tbody>
<tr><td><b>Name and role</b></td><td><input data-k='o_n1' aria-label='Career advisor name'></td><td><input data-k='o_n2' aria-label='Second adult name and role'></td></tr>
<tr><td><b>Strength 1</b></td><td><input data-k='o_a1' aria-label='Advisor strength 1'></td><td><input data-k='o_b1' aria-label='Adult strength 1'></td></tr>
<tr><td><b>Strength 2</b></td><td><input data-k='o_a2' aria-label='Advisor strength 2'></td><td><input data-k='o_b2' aria-label='Adult strength 2'></td></tr>
<tr><td><b>Strength 3</b></td><td><input data-k='o_a3' aria-label='Advisor strength 3'></td><td><input data-k='o_b3' aria-label='Adult strength 3'></td></tr></tbody></table></div>
<label>Which strength showed up on more than one list?<input data-k='o_both'></label>
<label>Which one surprised you?<textarea data-k='o_surp'></textarea></label></div></details>
<details class='tool'><summary><span>3</span>Mine or borrowed? <em>Sort · 10 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>4</span>My why <em>Worksheet · 10 min</em></summary><div class='tb'>
<p>Start with your first answer. Then ask “why?” again, and again, until you reach something that feels true.</p>
<label>Why do you play your sport?<input data-k='w1'></label>
<label>Why does that matter to you?<input data-k='w2'></label>
<label>And why does <i>that</i> matter?<input data-k='w3'></label>
<label>One more: why?<input data-k='w4'></label>
<label>When have you felt most like yourself in your sport?<textarea data-k='w_best'></textarea></label>
<p class='tsub'>Now write it</p>
<label>My why, in one or two sentences:<textarea data-k='why'></textarea></label>
<p class='meta'>Honest beats impressive. You'll add this to your identity statement in the Discover Assessment.</p></div></details>
<details class='tool'><summary><span>5</span>Purpose myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>6</span>My goal pyramid: a first draft <em>Plan · 10 min</em></summary><div class='tb'>
<p>Sketch your pyramid here, then build it in the Goal Stack Planner, which ticks milestone S03-M2 for you.</p>
<label><b>Top · my primary goal this year</b> (set once a year)<input data-k='g_top'></label>
<p class='tsub'>Middle · one milestone per commitment (checked each term)</p>
<label>My sport<input data-k='g_ms'></label>
<label>My academics<input data-k='g_ma'></label>
<label>My recruiting<input data-k='g_mr'></label>
<label>Myself<input data-k='g_my'></label>
<p class='tsub'>Base · one weekly habit to start with (checked every week)</p>
<label><input data-k='g_habit' aria-label='One weekly habit'></label>
<p><a class='btn' href='{GS}' target='_blank' rel='noopener noreferrer'>Open the Goal Stack Planner →</a></p>
<p class='meta'>You'll set a habit for all four commitments in Step 4, Commit to the Process.</p></div></details>
<details class='tool'><summary><span>7</span>My identity statement <em>Draft · 10 min</em></summary><div class='tb'>
<p>Draft it here using the same template as the Discover Assessment. Then save the final version in the assessment, which ticks milestones S03-M1 and S03-M3.</p>
<label>I am a … student-athlete (one word)<input data-k='i_adj' placeholder='coachable, relentless, steady…'></label>
<label>who brings … to my team (three strengths)<input data-k='i_str'></label>
<label>Academically I am strongest in …<input data-k='i_sub'></label>
<label>On the field I am known for …<input data-k='i_skill'></label>
<label>Right now I am working to improve …<input data-k='i_grow'></label>
<label>The opportunity I want most is …<input data-k='i_opp'></label>
<p class='tsub'>Test it</p>
{ck('it',["Would a coach who knows me recognize me in this?","Would my career advisor agree with my strengths?","Does it connect to my why?","Is the opportunity mine, not borrowed?"])}
<p><a class='btn' href='{DISC}' target='_blank' rel='noopener noreferrer'>Save it in the Discover Assessment →</a></p></div></details>
<details class='tool'><summary><span>8</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> this week your student-athlete started Level II, Discover. After learning the full landscape of college sports in Step 2, they're now turning inward: naming their strengths, finding their why, setting goals and writing an identity statement that describes who they are as a student-athlete right now.</p>
<p>The most important idea: <b>a goal has to be theirs to last.</b> Recruiting takes years, and your student's own reasons are what keep them going when it gets hard.</p>
<p class='tsub'>Questions to ask your student</p><ol><li>What do you think your three biggest strengths are? (Then share one you see in them.)</li><li>Why do you play? What do you love most about it?</li><li>What's one goal you have for this year: in your sport, in school, or for yourself?</li><li>Is there any goal you feel like you're carrying for someone else?</li></ol>
<p><b>Your role this step:</b> listen more than you talk. If your student's goal is different from what you imagined, ask questions before offering opinions. You may be one of the two adults your student asks to name their strengths; answer honestly and specifically.</p>
<p><b>What to skip this year:</b> picking a college or a division for them. That comes later, once your student's why and strengths point the way.</p></div></details>
<details class='tool'><summary><span>9</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Before you pick colleges, know who you are. Your strengths and your why are the filter for every recruiting decision.”</li><li>“Strengths aren't only athletic. College coaches recruit people: character, academics and how you treat teammates count.”</li><li>“A goal you've borrowed from someone else breaks first. Test it and make it yours.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Coach, what are my strengths?”</td><td>Answer honestly with three specific ones, at least one not about skill. You may be the second adult on their list.</td></tr>
<tr><td>“What if I don't know my why?”</td><td>“Start with why you play, then ask why again. You don't need a perfect answer. You need an honest one.”</td></tr>
<tr><td>“My dad wants me to go D1. Is that my goal?”</td><td>“It might be. Test it against your strengths and what you want. We'll look honestly at fit in Grade 10.”</td></tr>
<tr><td>“Does a coach care about my identity statement?”</td><td>“Not the paragraph itself. But knowing who you are shows up in every conversation you'll have with them.”</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>10</span>Step 3 checklist <em>This week</em></summary><div class='tb'>
{ck('chk',["Completed the Student-Athlete Discover Assessment","Asked my career advisor to name my strengths","Asked one other adult to name my strengths","Wrote my why in one or two sentences","Built my goal pyramid in the Goal Stack Planner","Saved my identity statement in my Tracker","Talked with my family using the conversation guide"])}
<p class='meta'>Step 3 is done when its three milestones tick on your dashboard's Roadmap. The Discover Assessment ticks two of them; the Goal Stack Planner ticks the third.</p></div></details>
"""

cfg=dict(PAGETITLE="Lesson 3 · Define Your Purpose · College Recruiting Readiness",KICKER="LESSON 3 · LEVEL II · DISCOVER · STEP 3",TITLE="Define Your Purpose",
 SUB="Know yourself first. Find your strengths and your why, stack your goals, and write the identity statement that guides every decision after it.",
 FACTS="<li><b>When</b> Grade 9 spring – Grade 10 fall</li><li><b>SMART focus</b> Authentic</li><li><b>Tools</b> Discover Assessment · Goal Stack Planner</li>",
 OVERVIEW_LEAD="Read the article or listen to the episode, page through the slides, then work through the toolkit. Finish with the Discover Assessment and the Goal Stack Planner.",
 GOALS="<li>Name your strengths across four dimensions: personal, academic, athletic and environment</li><li>Compare how you see yourself with how others see you</li><li>Write your why in one or two sentences</li><li>Stack a primary goal, milestones and habits into a goal pyramid</li><li>Draft and save your identity statement</li>",
 DONE_HEAD="STEP 3 IS DONE WHEN YOU",DONE="<li>Complete your strengths inventory</li><li>Write your why and build your goal pyramid</li><li>Save your identity statement</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Define Your Purpose: Know Yourself First",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 3",POD_LEAD="Maya and Jordan dig into why you compete, how to find your strengths, and how a goal pyramid and identity statement keep you on your own path. Video lesson coming soon.",
 SLIDES_TITLE="Lesson 3 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 3 · Define Your Purpose",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Mission & Mindset Toolkit",TK_COUNT=10,TK_LEAD="Worksheets, activities and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 3",TOOLS_LEAD="The Discover Assessment and the Goal Stack Planner tick all three Step 3 milestones. Paste each tool's Copy for dashboard line under Step 3 on your Roadmap.",
 TOOLCARDS=common.toolcard("MILESTONES · S03-M1, M3","Student-Athlete Discover Assessment","Four dimensions of you: personal, academic, athletic and environment. Ends with your three strengths, two growth priorities, your why and your identity statement.",DISC,"Open the Discover Assessment")+common.toolcard("MILESTONE · S03-M2","Goal Stack Planner","Build your three-layer pyramid: a primary goal, milestones each term and weekly habits across four commitments.",GS,"Open the Goal Stack Planner")+common.toolcard("YOUR TRACKER","CRR Dashboard","Paste both tools' lines under Step 3, and keep your identity statement where you'll see it.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Step 4, Commit to the Process — turn your goal pyramid into daily habits for yourself, your academics, your sport and your recruiting.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 3 of 13 · Define Your Purpose",KEY="crs:lesson3:v1",lines=POD)
import os; os.makedirs("lesson3",exist_ok=True)
print(common.render(cfg,"lesson3/index.html"))
