"""College Recruiting Readiness · School Edition: 78 conversation cards.
13 Steps x 6 cards (2 Spark, 2 Mirror, 2 Playbook). Adapted from Coach Stack's CRS master question deck
(7-Level version, 84 prompts) to the current framework, plus new cards where a Step needed them.
Each card: step, tier, q (the prompt), ask (the facilitator's follow-up), use (settings it works best in).
Settings: one = counselor or career advisor 1-on-1; group = class, advisory or workshop; team = coach with a team.
Cards don't name the CRR digital tools (deck rule) or any commercial service (tool neutrality)."""
import json

LEVELS = [
    (1, "I", "Launch", [1, 2]), (2, "II", "Discover", [3, 4]), (3, "III", "Pathways", [5, 6]),
    (4, "IV", "Identity & Presence", [7, 8]), (5, "V", "Exposure & Engagement", [9, 10, 11]),
    (6, "VI", "Align & Commit", [12]), (7, "VII", "Making the Transition", [13]),
]
STEPS = {1: "Own the Process", 2: "Know the Landscape", 3: "Define Your Purpose", 4: "Commit to the Process",
         5: "Understand the Power of Academics", 6: "Find Your Best Fit", 7: "Be Recruitable", 8: "Build Your Brand",
         9: "Share Your Story", 10: "Be Seen", 11: "Visit Campus", 12: "Weigh Your Options & Select Best Fit",
         13: "Prepare for the Transition"}
TIERS = {"spark": ("Spark", "Icebreakers and quick energy"), "mirror": ("Mirror", "Reflection and identity"),
         "playbook": ("Playbook", "Real scenarios and strategy")}

C = []
def card(step, tier, q, ask, use):
    C.append({"step": step, "tier": tier, "q": q, "ask": ask, "use": use})

# ---- Step 1 · Own the Process
card(1, "spark", "Who is driving your recruiting right now: you, your parents, your high school coach or your club coach?",
     "If it isn't you, what's one thing you could take over this month?", ["one", "group", "team"])
card(1, "spark", "True or false: \"If I'm good enough, college coaches will find me.\" Make your case.",
     "What would a coach need to know about you that they can't find on their own?", ["group", "team"])
card(1, "mirror", "Why do you actually want to play in college? For the love of the game, the status, help paying for school, or because people expect it?",
     "Which of those would still be true if no one was watching?", ["one"])
card(1, "mirror", "On a scale of 1 to 10, how well do you understand how college recruiting works? What worries you most about it?",
     "Who could you ask about that worry this week?", ["one", "group"])
card(1, "playbook", "Scenario: Your parents keep emailing college coaches for you from their own email addresses. How do coaches see that, and what should you do?",
     "Write the first line of an email that comes from you.", ["one", "group", "team"])
card(1, "playbook", "Scenario: A teammate posts about every college that has contacted them, and you feel left behind. How do you stay in your own lane?",
     "What's one thing you control this week that has nothing to do with them?", ["group", "team"])

# ---- Step 2 · Know the Landscape
card(2, "spark", "Name as many levels of college sports as you can in 30 seconds. Go.",
     "Which ones did the group forget? (NCAA Divisions I, II and III, NAIA, junior college and more.)", ["group", "team"])
card(2, "spark", "True or false: \"Division III schools can't help you pay for college.\"",
     "D-III has no athletic scholarships, but many offer academic and need-based aid. How does that change your list?", ["group", "team"])
card(2, "mirror", "If you had never heard of Division I, which level of college sports sounds like the best fit for you, and why?",
     "What's one school at that level you could look up tonight?", ["one"])
card(2, "mirror", "How does it feel to hear that most college roster spots are outside Division I?",
     "What would change if you looked at every level, not just one?", ["one", "group"])
card(2, "playbook", "Scenario: A Division III coach sends you a personal email, but your heart is set on Division I. Do you reply, ignore it, or say you're not interested? Why?",
     "Draft a two-sentence reply that keeps the door open.", ["one", "group", "team"])
card(2, "playbook", "Scenario: A school in your dream division has no scholarship money left for your class but offers you a spot as a preferred walk-on. What does that mean, and what would you ask?",
     "List two questions you'd want answered before deciding.", ["group", "team"])

# ---- Step 3 · Define Your Purpose
card(3, "spark", "What's one thing you're great at on your team that never shows up in a stat sheet?",
     "How would a coach find out about it?", ["group", "team"])
card(3, "spark", "Pick one for college: top talent but no leadership, or average talent and leadership that makes everyone better.",
     "Which one do coaches recruit? Which one do they keep?", ["group", "team"])
card(3, "mirror", "What are three values that describe who you are off the field?",
     "Where does each one show up in your week?", ["one", "group"])
card(3, "mirror", "If your sport ended tomorrow because of an injury, what parts of who you are would feel lost, and what parts would still be you?",
     "Which of those parts do you want to grow in college?", ["one"])
card(3, "playbook", "Scenario: A coach asks, \"What's your biggest weakness as a player and a teammate?\" How do you answer honestly without hurting your chances?",
     "Practice it out loud: the weakness, then what you're doing about it.", ["one", "group", "team"])
card(3, "playbook", "Scenario: A coach asks about your purpose. Draw a quick pie chart of your life: how much is athlete, student and person? Explain it.",
     "Would you want the slices to look different in two years?", ["group"])

# ---- Step 4 · Commit to the Process
card(4, "spark", "On a scale of 1 to 10, how consistent were you last week in school, in your sport and with sleep?",
     "What got in the way?", ["group", "team"])
card(4, "spark", "True or false: \"Motivation is what keeps great athletes going.\"",
     "If motivation comes and goes, what keeps you going on a flat day?", ["group", "team"])
card(4, "mirror", "How do you handle hard feedback or getting benched? Be honest: what does your body language look like?",
     "What would you want a college coach to see instead?", ["one", "team"])
card(4, "mirror", "Pick one habit for your sport, your schoolwork, your recruiting and yourself. Which one will be hardest to keep?",
     "What's your plan for the week when it gets skipped?", ["one", "group"])
card(4, "playbook", "Scenario: It's playoff week, you have two tests and your habits fall apart. What's your if-then plan for weeks like this?",
     "Finish this sentence: \"If my week gets crazy, then I will at least…\"", ["one", "group", "team"])
card(4, "playbook", "Scenario: Your team's culture turns negative and people are gossiping. How do you keep your goals without getting pulled into the drama?",
     "Who on the team could you lean on to help change it?", ["team", "group"])

# ---- Step 5 · Understand the Power of Academics
card(5, "spark", "True or false: \"If my overall GPA is good, I'm automatically eligible to play college sports.\"",
     "What's the difference between your overall GPA and your core-course GPA?", ["group", "team"])
card(5, "spark", "If you could never play your sport again, what would you study in college?",
     "Does your current college list offer that major?", ["one", "group"])
card(5, "mirror", "How do you feel about your grades right now: proud, okay, or worried?",
     "Which class could move the most with one extra hour a week?", ["one"])
card(5, "mirror", "When you have to choose between practice and studying, which usually wins? Why?",
     "What would a college coach want you to choose?", ["one", "team"])
card(5, "playbook", "Scenario: You realize nobody has checked whether your courses count for NCAA eligibility, and you might be short a math or science course. What do you do first?",
     "Who do you talk to, and by when?", ["one", "group"])
card(5, "playbook", "Scenario: A coach says, \"We like you, but we need to see your transcript.\" Your grades dipped last semester. How do you handle it?",
     "What can you honestly say about the dip, and what's your plan to raise them?", ["one", "group", "team"])

# ---- Step 6 · Find Your Best Fit
card(6, "spark", "Big city campus or a small college town? You have three seconds. Pick.",
     "What does your answer say about where you'd be happy?", ["group", "team"])
card(6, "spark", "Would you rather be one of 40,000 students or one of 2,000?",
     "What would you gain and give up with each?", ["group", "team"])
card(6, "mirror", "Imagine an injury ends your sport in your first college practice. Would you still be happy at that school?",
     "Which schools on your list pass that test?", ["one", "group"])
card(6, "mirror", "How much does the cost of college weigh on you and your family? How open are you to options like a junior college to save money?",
     "Have you and your family talked about a budget yet?", ["one"])
card(6, "playbook", "Scenario: Your dream athletic program doesn't offer the major you want. Do you change your major or your list?",
     "What could you ask the coach or admissions office first?", ["one", "group"])
card(6, "playbook", "Scenario: You love a program, but its graduation rate for athletes is low. What does that tell you, and what would you ask the coach?",
     "Write two questions you'd ask about academic support.", ["group"])

# ---- Step 7 · Be Recruitable
card(7, "spark", "If a college coach watched you warm up today, what would they notice first, before you even touched the ball?",
     "Is that what you want them to notice?", ["team", "group"])
card(7, "spark", "True or false: \"College coaches only care about talent.\"",
     "What else do coaches ask your high school coach about?", ["group", "team"])
card(7, "mirror", "If a coach called your teachers, what would they say about how you act when nobody's watching?",
     "Is there anything you'd want to change before that call happens?", ["one", "team"])
card(7, "mirror", "Which part of your game are you working hardest on right now, and how do you know it's improving?",
     "Who gives you honest feedback on it?", ["one", "team"])
card(7, "playbook", "Scenario: A college coach asks your high school coach about your attitude and work ethic. What do you hope they say, and what are you doing to earn it?",
     "Ask your coach this week: \"What's one thing I could do better?\"", ["one", "team"])
card(7, "playbook", "Scenario: You rate yourself much higher than your coach rates you in one area. How do you handle that conversation?",
     "What would you ask your coach to help close the gap?", ["one", "team"])

# ---- Step 8 · Build Your Brand
card(8, "spark", "If a coach spent ten minutes on your social media, what's the first word they'd use to describe you?",
     "Is that the word you'd choose?", ["group", "team"])
card(8, "spark", "You have 30 seconds to introduce yourself to your dream school's coach. Turn to the person next to you. Go.",
     "What did you leave out that you wish you'd said?", ["group", "team"])
card(8, "mirror", "When your name comes up in a room full of coaches, what do you want them to think first?",
     "What do your posts, your video and your emails say right now?", ["one", "group"])
card(8, "mirror", "If a coach asks about a bad game or a bad grade, do you make excuses or own it?",
     "Practice owning one out loud.", ["one", "team"])
card(8, "playbook", "Scenario: A teammate tags you in a video where people are behaving badly in the background. What do you do right away?",
     "What's your rule for what you post and what you're tagged in?", ["group", "team"])
card(8, "playbook", "Scenario: You're editing your highlight video. Do your three best plays go first or last? Why?",
     "What else should a coach be able to see in the first 30 seconds?", ["group", "team"])

# ---- Step 9 · Share Your Story
card(9, "spark", "What does a coach do with an email that was clearly copied and pasted to 50 schools?",
     "What makes an email feel written for one program?", ["group", "team"])
card(9, "spark", "True or false: \"Coaches don't care about grammar in a text, only whether I can play.\"",
     "What does a sloppy message tell a coach about you?", ["group", "team"])
card(9, "mirror", "Does talking to a college coach make you excited or nervous? Why?",
     "What would help: a script, practice, or someone to role-play with?", ["one"])
card(9, "mirror", "When a coach doesn't reply, do you take it personally or treat it as part of the process?",
     "What's your plan for following up without giving up?", ["one", "group"])
card(9, "playbook", "Scenario: You emailed an assistant coach two weeks ago and heard nothing. Do you email again, call, or move on?",
     "Write the follow-up email's first two lines.", ["one", "group", "team"])
card(9, "playbook", "Scenario: A coach asks, \"What other schools are recruiting you?\" How do you answer honestly and still show real interest?",
     "Say your answer out loud in two sentences.", ["one", "group", "team"])

# ---- Step 10 · Be Seen
card(10, "spark", "A big camp with 300 athletes and 50 coaches, or a small one with 30 athletes and 3 coaches you're interested in?",
     "Which one gives you a better chance to be seen by the right coach?", ["group", "team"])
card(10, "spark", "Fill in the blank: The hardest part of getting a coach's attention is ________.",
     "What's one small thing that would make it easier?", ["group", "team"])
card(10, "mirror", "Would you go to an event where you might not be the best player, just to see where you stack up?",
     "What would you want to learn from it?", ["one", "team"])
card(10, "mirror", "How do you balance being persistent without being annoying with a coaching staff?",
     "Where's that line for you?", ["one", "group"])
card(10, "playbook", "Scenario: A coach says, \"We like your film, but we need to see you play live,\" and you have no events near them. How do you solve it?",
     "List three options, from cheapest to most expensive.", ["one", "group", "team"])
card(10, "playbook", "Scenario: You get a generic email inviting you to a college's summer camp. Does that mean they're recruiting you? How would you find out?",
     "What question could you ask the coach before you sign up?", ["group", "team"])

# ---- Step 11 · Visit Campus
card(11, "spark", "If you could ask a current college athlete one question without their coach in the room, what would it be?",
     "Write it down so you're ready on your next visit.", ["group", "team"])
card(11, "spark", "What's the one thing you'll look at on a campus visit that isn't on the school's website?",
     "How will you remember it afterward?", ["group", "team"])
card(11, "mirror", "Could you picture yourself living on the last campus you visited, even if you weren't playing?",
     "What made you feel that way?", ["one"])
card(11, "mirror", "On a visit, do you ask your own questions, or do your parents do most of the talking?",
     "Which questions should come from you?", ["one", "group"])
card(11, "playbook", "Scenario: At a camp or visit, the head coach comes over to talk, but your parent answers every question for you. How do you take back the conversation politely?",
     "What could you and your parent agree on before the next visit?", ["one", "group", "team"])
card(11, "playbook", "Scenario: On a visit, players invite you to a party where team rules are being broken. What do you do, and how does it change your view of the program?",
     "What did it tell you about the team's culture?", ["one", "group", "team"])

# ---- Step 12 · Weigh Your Options & Select Best Fit
card(12, "spark", "True or false: \"Once I commit, recruiting is over and I can relax.\"",
     "What still has to happen before you're on campus?", ["group", "team"])
card(12, "spark", "Would you rather join a famous program and sit for two years, or a new program where you can play right away?",
     "What does your answer say about what matters to you?", ["group", "team"])
card(12, "mirror", "How much is a school's name or logo pulling you in? Are you choosing for your friends and social media, or for the best fit?",
     "Which school would you pick if nobody ever found out?", ["one"])
card(12, "mirror", "When you make your final decision, whose opinion matters most: your parents', your coaches' or your own gut?",
     "How will you know you've made your own choice?", ["one"])
card(12, "playbook", "Scenario: School A is your dream school and offers less money. School B is your third choice and offers much more. How do you and your family compare the real cost?",
     "What does each school cost per year after all aid?", ["one", "group"])
card(12, "playbook", "Scenario: A coach says, \"Commit by Friday or we move on.\" How do you ask for more time without losing the offer?",
     "Practice the call: thank them, ask for time, give a date.", ["one", "group", "team"])

# ---- Step 13 · Prepare for the Transition
card(13, "spark", "6:00 a.m. conditioning in the cold rain. On a scale of 1 to 10, how ready is your mind for that?",
     "What will get you out of bed that morning?", ["group", "team"])
card(13, "spark", "True or false: \"I was captain in high school, so the upperclassmen will respect me right away.\"",
     "How does a freshman earn respect on a college team?", ["group", "team"])
card(13, "mirror", "In college you may go from star to the bottom of the roster. How will you keep your confidence?",
     "What will you measure yourself by in your first year?", ["one", "team"])
card(13, "mirror", "If you feel like you don't belong during your first month, who will you call?",
     "Have you told them you might call?", ["one"])
card(13, "playbook", "Scenario: Exam at 8 a.m., practice from 2 to 5, study hall at 7, and you're exhausted. Plan your day: sleep, food and energy.",
     "Which part of that plan can you start practicing now?", ["group", "team"])
card(13, "playbook", "Scenario: Your college grades start dropping and your eligibility is at risk. What campus help do you look for right away?",
     "Name three places on any campus you could go for help.", ["one", "group"])

assert len(C) == 78, len(C)
for s in range(1, 14):
    tiers = [c["tier"] for c in C if c["step"] == s]
    assert tiers.count("spark") == 2 and tiers.count("mirror") == 2 and tiers.count("playbook") == 2, s
for i, c in enumerate(C):
    c["id"] = f"S{c['step']:02d}-{c['tier'][0].upper()}{[x for x in C if x['step'] == c['step'] and x['tier'] == c['tier']].index(c) + 1}"
    c["n"] = i + 1

if __name__ == "__main__":
    out = {"levels": [{"n": n, "roman": r, "name": nm, "steps": st} for n, r, nm, st in LEVELS],
           "steps": STEPS, "tiers": TIERS, "cards": C}
    json.dump(out, open("/home/claude/schooldeck/schoolcards.json", "w"), indent=1, ensure_ascii=False)
    print(len(C), "cards written")
