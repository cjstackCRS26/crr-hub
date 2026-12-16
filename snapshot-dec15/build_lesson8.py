import html, common
E=html.escape
DASH=common.DASH
OWNID="https://claude.ai/artifact/5YFC7gweoAHDQPE5jUw7iN"
WHEEL="https://claude.ai/artifact/JwwnAujYtWwCjyXDUen4qE"

ARTICLE = """
<p class="draftnote">Draft for Coach Stack's review. New content written for Lesson 8, built on the framework's Step 8 actions and O.W.N. ID.</p>
<h3>Coaches meet you before they meet you</h3>
<p>Long before a college coach watches you play in person, they'll meet you through a screen: your recruiting profile, your highlight video, your email, maybe your social media. In those first few minutes, they're deciding whether you're worth a closer look.</p>
<p>That's your brand. Not a logo or a slogan, but <strong>your story, told the same way everywhere</strong>. And the good news is that you've already done most of the hard work.</p>
<h3>Start with who you are</h3>
<p>Your brand starts with the self-knowledge you built in Level II: your strengths, your why and your identity statement. In O.W.N. ID you'll pull it together in four strands:</p>
<div class="tbl"><table><thead><tr><th>Strand</th><th>The question</th></tr></thead><tbody>
<tr><td><b>Who I am</b></td><td>Three words that describe you, your identity statement and your why</td></tr>
<tr><td><b>What I value</b></td><td>The three to five things that matter most to you</td></tr>
<tr><td><b>What I bring</b></td><td>Your strengths, including your Sport Wheel from Step 7</td></tr>
<tr><td><b>What I'm looking for</b></td><td>The kind of college, team and coach you want</td></tr>
</tbody></table></div>
<p>Pick your three words carefully. If a coach met you, watched you play and talked to your teammates, would they use the same three words? That's the test of an honest brand.</p>
<h3>Build your five assets</h3>
<p>Your brand shows up in five places. Build each one so it tells the same story:</p>
<ol>
<li><strong>Your recruiting profile.</strong> A short bio, your grad year and position, your academics and your schedule.</li>
<li><strong>Your intro letter.</strong> A short email in your own words that introduces you to a coach. You'll start sending these in Step 9.</li>
<li><strong>Your highlight video.</strong> Your best clips first, with you easy to spot. Ask your coach which clips to use, and what college coaches in your sport like to see, since some also want full-game film.</li>
<li><strong>Your social media.</strong> Coaches look. Make sure what they find matches who you are.</li>
<li><strong>Your 30-second pitch.</strong> What you say when a coach asks, “Tell me about yourself.”</li>
</ol>
<h3>Same story everywhere</h3>
<p>If your profile says you're a 2029 center back and your video says 2028 midfielder, a coach notices. Use the same photo, the same name, grad year and position, the same bio, a current video link and the same numbers on every profile. Consistency says you're organized, and organized players are easier to recruit.</p>
<h3>Audit your social media</h3>
<p>Many college coaches check recruits' social media, and what they find can end the conversation before it starts. Go through every account with fresh eyes. Your photo, your handle, every post, photos you're tagged in, what you like and repost. If you wouldn't want a coach, a teacher or your grandmother to see it, take it down. Then ask someone you trust to look too.</p>
<p>Social media can also help you: a public account that shows your training, your team and your character is part of your brand. Redo the audit every season.</p>
<h3>Practice your 30-second pitch</h3>
<p>At a camp, a showcase or on the phone, a coach will eventually say, “Tell me about yourself.” Have an answer ready: who you are, what you bring, what you're working on and what you're looking for. Practice it out loud at least three times, with a parent, a coach and a friend, until it sounds like you talking, not a script.</p>
<h3>Close out Level IV: retake the Wheel</h3>
<p>Step 8 ends Level IV, so it's time for your third Wheel of Recruiting Success. Retake it and compare the new shape with your Baseline and your Level II take. You'll see how far you've come since freshman year.</p>
<h3>Your moves for Step 8</h3>
<ol>
<li>Write three words that describe who you are.</li>
<li>Make your recruiting profiles match your brand.</li>
<li>Draft your intro letter in your own words.</li>
<li>Film your highlight video with your coach's input.</li>
<li>Audit your social media and practice your pitch.</li>
</ol>
<blockquote>“Be the same person on paper, on screen and on the field.”<cite>Coach Stack</cite></blockquote>
"""

S=[
 dict(k="LEVEL IV · IDENTITY & PRESENCE · STEP 8",t="Build Your Brand",b="<p class='big'>Your brand is your story, told the same way everywhere.</p><p class='meta'>Lesson 8 · Student SMART focus: Authentic · Grade 10 spring – summer before Grade 11 · 15 minutes</p>",n="Step 8 turns the self-knowledge from Level II and the coach's-eye view from Step 7 into what coaches actually see first.",cover=True),
 dict(k="THE HOOK",t="Google yourself",b="<p class='big'>If a college coach searched your name tonight, what would they find?</p>",n="HOOK (0–2 min). Don't have students search in class. Just ask them to picture it, then ask for a show of hands: who's sure it would all be good?"),
 dict(k="LEARNING OBJECTIVES",t="By the end of today, you can…",b="<ol class='num'><li>Explain what a brand is (and isn't)</li><li>Choose three honest words that describe you</li><li>Name the five assets coaches see</li><li>Audit your social media</li><li>Give a 30-second pitch</li></ol>",n="These match the Step 8 milestones: profile, intro letter and video (M1), social media audit (M2), and pitch practice (M3)."),
 dict(k="WHY IT MATTERS",t="Coaches meet you before they meet you.",b="<p class='big'>Your profile, video, email and social media make the first impression, long before you shake a coach's hand.</p>",n="Ask students how they decide whether to follow someone or watch a video. Coaches make the same quick decisions.",cover=True),
 dict(k="YOUR BRAND",t="Not a logo. A story.",b="<ul class='q'><li><b>Not:</b> a slogan, a logo or a persona</li><li><b>Is:</b> who you really are, told the same way everywhere</li></ul>",n="Authentic is this Step's SMART focus. A brand that doesn't match the real person falls apart the first time a coach watches them play."),
 dict(k="WHO YOU ARE",t="Three words",b="<p class='big'>Pick three words that describe you.</p><p>Test: would a coach who watched you play and talked to your teammates use the same three?</p>",n="Have students write three words, then swap with a partner and ask whether they'd agree. O.W.N. ID's 'Who I am' strand starts here."),
 dict(k="FIVE ASSETS",t="Where your brand shows up",b="<ul class='smart wide'><li><b>1</b> Recruiting profile <span>bio, grad year, position, academics, schedule</span></li><li><b>2</b> Intro letter <span>a short email in your own words</span></li><li><b>3</b> Highlight video <span>best clips first, with your coach's input</span></li><li><b>4</b> Social media <span>what coaches find when they look</span></li><li><b>5</b> 30-second pitch <span>“Tell me about yourself.”</span></li></ul>",n="Profiles that match, an intro letter and a finished video together tick milestone S08-M1 in O.W.N. ID."),
 dict(k="FIVE ASSETS",t="Same story everywhere",b="<div class='g3' style='grid-template-columns:repeat(3,1fr)'><div><b>Same photo</b><p>clear and current</p></div><div><b>Same facts</b><p>name, grad year, position, numbers</p></div><div><b>Same bio</b><p>and a current video link</p></div></div>",n="Consistency signals organization. Show an example of mismatched details (grad year, position) and ask what a coach would think."),
 dict(k="SOCIAL MEDIA",t="Coaches look.",b="<ul class='q'><li>Your photo and handle</li><li>Every post, and every photo you're tagged in</li><li>What you like, follow and repost</li></ul><p>If you wouldn't want a coach to see it, take it down.</p>",n="O.W.N. ID's 10-point audit ticks milestone S08-M2 when every box is checked. Remind students to redo it every season."),
 dict(k="SOCIAL MEDIA",t="It can help you, too",b="<p class='big'>A public account that shows your training, your team and your character is part of your brand.</p>",n="Keep this balanced: the goal isn't to disappear online, it's to make what coaches find match who you are."),
 dict(k="YOUR PITCH",t="“Tell me about yourself.”",b="<ul class='smart wide'><li><b>WHO</b> Name, grad year, position, school <span>10 seconds</span></li><li><b>BRING</b> Your strengths, on and off the field <span>10 seconds</span></li><li><b>NEXT</b> What you're working on and looking for <span>10 seconds</span></li></ul>",n="Pair students up and have each give their pitch twice. Three practices in O.W.N. ID tick milestone S08-M3."),
 dict(k="CLOSE OUT LEVEL IV",t="Retake the Wheel",b="<p class='big'>Step 8 ends Level IV. Take your third Wheel and compare it with your Baseline and your Level II take.</p>",n="This is the green take on the Wheel. It ticks the Level IV Wheel retake on the dashboard Roadmap."),
 dict(k="YOUR ACTION",t="Your moves for Step 8",b="<ol class='num'><li>Write three words that describe who you are.</li><li>Make your recruiting profiles match your brand.</li><li>Draft your intro letter in your own words.</li><li>Film your highlight video with your coach's input.</li><li>Audit your social media and practice your pitch.</li></ol>",n="Close with the reflection: What do you want coaches to know about you?"),
]

def ck(prefix,items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> {it}</label>" for i,it in enumerate(items))

AUDIT=["Profile photo is one I'd show a coach","Handle and display name are appropriate","Every post is one I'd be fine with a coach reading","No content about alcohol, drugs, weapons or fights","No language or jokes that would embarrass my family or team","Photos I'm tagged in are reviewed","Accounts I follow and like are reviewed","Reposts and comments are reviewed","My bio matches my O.W.N. ID","Someone I trust looked at it with fresh eyes"]

SORT=[("Posting a clip of your extra training session","B"),("A joke about skipping class","X"),("The same grad year and position on every profile","B"),("A highlight video with your best clip at the very end","X"),("Retweeting a teammate's big game","B"),("An old profile photo from middle school","X"),("Thanking a coach after a camp","B"),("Arguing with fans in the comments","X")]
WHY={"B":"It shows who you are, consistently and positively.","X":"It sends a message you don't want a coach to remember."}
def sort():
    o="<p>Does each one <b>build</b> your brand or <b>break</b> it?</p>"
    for i,(c,a) in enumerate(SORT):
        o+=f"<div class='sortc' data-a='{a}'><p class='sq'>{i+1}. {E(c)}</p><div class='sopts'>"+"".join(f"<button type='button' data-k='sort{i}' data-v='{k}'>{v}</button>" for k,v in (("B","Builds it"),("X","Breaks it")))+f"</div><p class='sfb' hidden><b></b> {E(WHY[a])}</p></div>"
    return o

MYTHS=[("“A brand means pretending to be someone cool.”","An honest brand is just who you are, told the same way everywhere.","Would your teammates agree with your three words?"),
("“Coaches don't look at social media.”","Many coaches check recruits' social media, and what they find can end a conversation.","What would a coach find on your accounts tonight?"),
("“The longer the highlight video, the better.”","Coaches watch the start first. Put your best clips first and keep it tight.","Which clip should open your video?"),
("“I should go private and disappear online.”","A public account that shows your training and character can help you.","What would you post that shows who you are?"),
("“My parent can write my intro letter.”","Coaches want to hear from you, in your own words.","What's one sentence only you could write?"),
("“I'll figure out what to say when a coach asks.”","A practiced 30-second pitch makes you sound confident when it counts.","Can you say who you are in 30 seconds right now?")]
def myths():
    return "<p>Read the myth, guess the fact, then tap to flip.</p><div class='myths'>"+"".join(f"<button type='button' class='myth' aria-expanded='false'><span class='mf'><b>MYTH</b>{E(m)}</span><span class='mb' hidden><b>FACT</b>{E(f)}<i>Ask: {E(q)}</i></span></button>" for m,f,q in MYTHS)+"</div>"

TOOLKIT=f"""
<details class='tool' open><summary><span>1</span>My three words <em>Reflect · 10 min</em></summary><div class='tb'>
<label>Word 1<input data-k='w1'></label><label>Word 2<input data-k='w2'></label><label>Word 3<input data-k='w3'></label>
<label>A moment that proves each word<textarea data-k='w_proof'></textarea></label>
<label>Would a teammate agree? Ask one and write what they said:<textarea data-k='w_mate'></textarea></label>
<p><a class='btn' href='{OWNID}' target='_blank' rel='noopener noreferrer'>Build your O.W.N. ID →</a></p></div></details>
<details class='tool'><summary><span>2</span>Builds it or breaks it? <em>Sort · 5 min</em></summary><div class='tb'>{sort()}</div></details>
<details class='tool'><summary><span>3</span>My five assets <em>Plan · 10 min</em></summary><div class='tb'>
{ck('as',["Recruiting profile: bio, grad year, position, academics, schedule","Intro letter drafted in my own words","Highlight video: clips picked with my coach","Social media: audited (Tool 6)","30-second pitch: practiced three times (Tool 7)"])}
<p class='meta'>O.W.N. ID ticks milestone S08-M1 when your profiles match, your intro letter is written and your video is finished.</p></div></details>
<details class='tool'><summary><span>4</span>Same story everywhere <em>Check · 10 min</em></summary><div class='tb'>
<p>Check every place a coach might find you: recruiting profile sites, your school or club team page, your video page and your social accounts.</p>
{ck('cs',["Same clear, current photo everywhere","Same name, grad year and position everywhere","Same bio (from your O.W.N. ID)","Video link is current everywhere","Numbers match (stats, times, measurements)"])}
<label>Where I found something to fix<textarea data-k='cs_fix'></textarea></label></div></details>
<details class='tool'><summary><span>5</span>Highlight video planner <em>With your coach</em></summary><div class='tb'>
<label>My position or event<input data-k='v_pos'></label>
<label>What college coaches in my sport want to see (ask your coach)<textarea data-k='v_want'></textarea></label>
<label>My best clip (it goes first)<input data-k='v_first'></label>
<label>Clips that show each of my strengths<textarea data-k='v_clips'></textarea></label>
<label>How I'll make myself easy to spot (jersey number, a marker at the start of each clip)<input data-k='v_spot'></label>
{ck('v',["I picked clips that show each of my strengths","My coach gave input on my clips","My video is finished and linked on my profiles"])}
<p class='meta'>Some coaches also want full-game film. Ask your coach what's normal in your sport.</p></div></details>
<details class='tool'><summary><span>6</span>Social media audit <em>Check · 20 min</em></summary><div class='tb'>
<p>Go through every account with fresh eyes. Tick each one when it's true.</p>{ck('au',AUDIT)}
<label>Date of this audit<input data-k='au_date' type='date'></label>
<p class='meta'>Complete the same audit in O.W.N. ID to tick milestone S08-M2. Redo it every season.</p></div></details>
<details class='tool'><summary><span>7</span>My 30-second pitch <em>Write and practice</em></summary><div class='tb'>
<label><b>Who:</b> name, grad year, position, school<input data-k='p_who'></label>
<label><b>What I bring:</b> my strengths on and off the field<input data-k='p_bring'></label>
<label><b>What's next:</b> what I'm working on and what I'm looking for<input data-k='p_next'></label>
<p class='tsub'>Practice log</p>
<label>Practice 1: who I practiced with<input data-k='p_1'></label><label>Practice 2<input data-k='p_2'></label><label>Practice 3<input data-k='p_3'></label>
<p class='meta'>Log three practices in O.W.N. ID to tick milestone S08-M3.</p></div></details>
<details class='tool'><summary><span>8</span>Intro letter: first draft <em>Write · 15 min</em></summary><div class='tb'>
<p>You'll send intro letters in Step 9. Draft yours now so it's ready.</p>
<label>Opening: who I am (name, grad year, position, high school and club)<textarea data-k='l_who'></textarea></label>
<label>Why this kind of school or program interests me (be specific)<textarea data-k='l_why'></textarea></label>
<label>My academics (GPA, courses, interests)<textarea data-k='l_acad'></textarea></label>
<label>My video link and upcoming schedule<textarea data-k='l_sched'></textarea></label>
<label>My coach's name and contact (with their permission)<input data-k='l_coach'></label>
<p class='meta'>O.W.N. ID can generate a first draft from your strands. Rewrite it so it sounds like you.</p></div></details>
<details class='tool'><summary><span>9</span>Brand myth-busters <em>Warm-up or review · 5 min</em></summary><div class='tb'>{myths()}</div></details>
<details class='tool'><summary><span>10</span>Family conversation guide <em>Take-home · 15 min</em></summary><div class='tb'>
<p><b>Dear family,</b> in Step 8 your student-athlete builds their brand: their story, told the same way everywhere a coach might find them. They'll build five assets (a recruiting profile, an intro letter, a highlight video, a clean social media presence and a 30-second pitch) and retake the Wheel to close out Level IV.</p>
<p>The most important idea: <b>a brand isn't a persona.</b> It's who your student really is, told consistently.</p>
<p class='tsub'>Do this together</p><ol><li>Be one of the three people your student practices their 30-second pitch with.</li><li>Look through their social media together, with fresh eyes, and without judgment.</li><li>Help with the highlight video: filming, a ride to games, or asking the coach for footage.</li></ol>
<p><b>Your role this step:</b> let your student write their own intro letter and bio. Coaches can tell when a parent wrote it. Review it for spelling, not for voice.</p>
<p><b>Check your own accounts too:</b> coaches sometimes notice what parents post about the team.</p></div></details>
<details class='tool'><summary><span>11</span>Coach talking points <em>For head coaches · 5 min read</em></summary><div class='tb'>
<p class='tsub'>Say these three things</p><ol><li>“Your brand is your story, told the same way everywhere a coach might find you.”</li><li>“College coaches look at social media. Make sure what they find matches who you are.”</li><li>“Come to me for your highlight clips. I'll help you pick the ones that show what coaches want to see.”</li></ol>
<p class='tsub'>Questions you'll get</p>
<div class='tbl'><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>“Coach, which clips should I use?”</td><td>Pick clips that show their strengths at their position, best one first, and say if college coaches in your sport also want full-game film.</td></tr>
<tr><td>“Can you listen to my pitch?”</td><td>Yes. That's one of their three practices. Give one thing that worked and one to sharpen.</td></tr>
<tr><td>“Can I put you down as a contact?”</td><td>Agree on how college coaches should reach you, and what you'll say.</td></tr>
<tr><td>“Should I delete my account?”</td><td>Usually no. Clean it up so it shows who they are.</td></tr></tbody></table></div></div></details>
<details class='tool'><summary><span>12</span>Step 8 checklist <em>Close out Level IV</em></summary><div class='tb'>
{ck('chk',["Chose three words and built my O.W.N. ID","Made my recruiting profiles match","Drafted my intro letter in my own words","Finished my highlight video with my coach's input","Completed my social media audit","Practiced my 30-second pitch three times","Retook the Wheel to close out Level IV"])}
<p class='meta'>Step 8 is done when its three milestones tick on your dashboard's Roadmap. The Wheel retake ticks separately at the end of Level IV.</p>
<p><a class='btn gh' href='{WHEEL}' target='_blank' rel='noopener noreferrer'>Retake the Wheel →</a></p></div></details>
"""

VIDEO="""<section class="part" id="watch">
<p class="eyebrow">WATCH · COMING SOON</p>
<h2>Build Your Brand</h2>
<p class="lead">A short video lesson on telling your story the same way everywhere a coach might find you.</p>
<div class="vid ph" role="img" aria-label="Video placeholder: the Lesson 8 video is coming soon"><b>Video coming soon</b><span>The Lesson 8 video will play here.</span></div>
</section>"""

cfg=dict(VIDEO=VIDEO,VIDEO_NAV='<a href="#watch">Watch</a>',POD_EYEBROW="LISTEN · COMING SOON",
 AUDIO='<div id="mp3" class="aph" hidden data-prefer="file" data-placeholder="1" data-credit="Recruit Ready Radio · College Recruiting Standard">Episode coming soon</div>',
 PAGETITLE="Lesson 8 · Build Your Brand · College Recruiting Readiness",KICKER="LESSON 8 · LEVEL IV · IDENTITY & PRESENCE · STEP 8",TITLE="Build Your Brand",
 SUB="Your brand is your story, told the same way everywhere. Start with who you are, then build five assets that show it.",
 FACTS="<li><b>When</b> Grade 10 spring – summer before Grade 11</li><li><b>SMART focus</b> Authentic</li><li><b>Tools</b> O.W.N. ID · Wheel retake</li>",
 OVERVIEW_LEAD="Read the article, watch the video or listen to the episode, page through the slides, then work through the toolkit. Finish your O.W.N. ID and retake the Wheel to close out Level IV.",
 GOALS="<li>Explain what a brand is, and isn't</li><li>Choose three honest words that describe you</li><li>Name the five assets coaches see</li><li>Audit your social media</li><li>Give a 30-second pitch</li>",
 DONE_HEAD="STEP 8 IS DONE WHEN YOU",DONE="<li>Complete your O.W.N. ID Profile, intro letter and video</li><li>Audit your social media</li><li>Practice your 30-second pitch</li>",
 ARTICLE_EYEBROW="ARTICLE · ABOUT 7 MINUTES · DRAFT",ARTICLE_TITLE="Build Your Brand: Your Story, Told the Same Way Everywhere",ARTICLE=ARTICLE,
 POD_TITLE="Recruit Ready Radio, Episode 8",POD_LEAD="A Recruit Ready Radio episode on building an honest brand: your profile, video, social media and 30-second pitch.",
 SLIDES_TITLE="Lesson 8 slides",SLIDE_FOOT="College Recruiting Standard · Lesson 8 · Build Your Brand",NSLIDES=len(S),slides=S,slides_src=S,
 TK_TITLE="Brand Builder Toolkit",TK_COUNT=12,TK_LEAD="Worksheets, a social media audit, a pitch builder and a take-home for families. What you type and tick saves in this browser only; nothing is sent anywhere.",TOOLKIT=TOOLKIT,
 TOOLS_EYEBROW="DIGITAL TOOLS FOR STEP 8",TOOLS_LEAD="O.W.N. ID ticks all three Step 8 milestones. The Wheel retake closes out Level IV.",
 TOOLCARDS=common.toolcard("MILESTONES · S08-M1, M2, M3","O.W.N. ID","Build your four strands, generate your bio, pitch and intro letter, check your profiles match, audit your social media and log pitch practice.",OWNID,"Open O.W.N. ID")+common.toolcard("END OF LEVEL IV","Wheel of Recruiting Success","Your third take, in green. Compare it with your Baseline and your Level II take.",WHEEL,"Retake the Wheel")+common.toolcard("YOUR TRACKER","CRR Dashboard","See Step 8 and your Level IV Wheel retake tick on the Roadmap.",DASH,"Open my dashboard"),
 NEXT="<b>Next up:</b> Level V, Exposure &amp; Engagement. Step 9, Share Your Story — start communicating with college coaches.",
 FOOTER="College Recruiting Standard · College Recruiting Readiness · Lesson 8 of 13 · Build Your Brand",KEY="crs:lesson8:v1",lines=[])
import os; os.makedirs("lesson8",exist_ok=True)
print(common.render(cfg,"lesson8/index.html"))
