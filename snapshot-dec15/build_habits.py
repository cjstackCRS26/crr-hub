"""The Three Habits: one toolkit-only page per habit (reviewed Dec 2026).
- Prioritize Health & Wellness: from Coach Stack's Health & Wellness Tool Kit (items 1-5)
- Be Informed & Organized: from The Informed & Organized Recruit Tool Kit (items 6-7)
- Be Realistic & Resilient: no original tool kit; assembled from Steps 2, 4, 6, 7 and 10, plus new pieces
Built like Paying for College: the lesson template with the lesson-only sections hidden."""
import html, json, re, os, common
E = html.escape
A = "https://claude.ai/artifact/"
DASH = common.DASH
L = {2: A+"RYDqtiMrotFRXVYWDLhVNx", 4: A+"5MPv8Tt61sga383o4exfSr", 6: A+"PS1RoHhTAVoFoDzB1nfv1M", 7: A+"CHQ9bozQp1GHEyxFD27FJu",
     9: A+"CiUYEhRHRyqrzCYJvchyAd", 10: A+"Xm8sVdWejTdFpExGh1vn4h", 11: A+"4bGEUgdxPU12NCeH94yzNf", 12: A+"8hCeKDKn2q4Z19NDWhLkyA"}
SL = A+"JR87ELK6e6tvaJjbqumKYH"; FIT = A+"QX1oXX82gXJdRgFUXtUJzo"; WHEEL = A+"JwwnAujYtWwCjyXDUen4qE"; OWNID = A+"5YFC7gweoAHDQPE5jUw7iN"
LAB = A+"J5zfRGugn88PsUWZegEuTv"; EVENTS = A+"XwfepiYKwZff2vF6F447CH"; FINAID = A+"1HGkfDZRtYy8V4C9ynF9zQ"
CARD = "border:1px solid #D5DBE5;border-radius:6px;padding:10px 12px;margin:0 0 10px;background:#fff"
NOTE = "border-left:4px solid #10243E;background:#F4F6FA;padding:10px 12px;margin:10px 0;border-radius:4px"

def a(url, t): return f"<a href='{url}' target='_blank' rel='noopener noreferrer'>{t}</a>"
def ck(prefix, items, start=0): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> <span style='font-weight:400'>{E(t)}</span></label>" for i, t in enumerate(items, start))
def card(title, items, sub=""):
    return f"<div style='{CARD}'><b>{E(title)}</b>" + (f"<p style='margin:4px 0 6px;color:#5C6B82'>{E(sub)}</p>" if sub else "") + "<ul style='margin:6px 0 0;padding-left:20px'>" + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>"
def ta(k, label): return f"<label>{E(label)}<textarea data-k='{k}'></textarea></label>"
def inp(k, label, ph=""): return f"<label>{E(label)}<input data-k='{k}'" + (f" placeholder='{E(ph)}'" if ph else "") + "></label>"
def quote(q): return f"<div style='{NOTE}'><p class='tsub' style='margin-top:0'>Stacked for Success</p><p style='margin:0;font-style:italic'>“{E(q)}”</p></div>"
def blk(n, t, em, inner, open_=False):
    return f"<details class='tool'{' open' if open_ else ''}><summary><span>{n}</span>{t} <em>{em}</em></summary><div class='tb'>{inner}</div></details>"
HELP = (f"<div style='{NOTE}'><b>When to get help</b><ul style='margin:6px 0 0;padding-left:20px'>"
        "<li>Talk to a <b>trusted adult</b>: a parent, coach, teacher or mentor.</li><li>See your <b>school counselor</b>. That's what they're there for.</li>"
        "<li>Call or text <b>988</b>, the Suicide &amp; Crisis Lifeline, any time, day or night, if you're struggling or worried about someone.</li>"
        "<li>In an emergency, call <b>911</b>.</li></ul><p style='margin:8px 0 0'>Asking for help is a sign of strength, not weakness.</p></div>")

# ---------------------------------------------------------------- HEALTH & WELLNESS
HW_GROUPS = [
 ("Self-awareness and emotional well-being", ["I regularly check in with myself about how I'm feeling mentally and emotionally.", "I can recognize when I'm feeling overwhelmed, anxious or stressed.", "I let myself express emotions in a healthy way.", "I understand that my identity is more than being an athlete.", "I have interests outside my sport that bring me joy and balance."]),
 ("Stress and pressure", ["I have ways to handle pressure in competition (breathing, visualization, routines).", "I know how to manage the stress of balancing school, sport and personal life.", "I can spot the signs of burnout and know when to take a break.", "I avoid perfectionism and negative self-talk that hurt my confidence.", "I remind myself that setbacks and failures are chances to learn."]),
 ("Support and communication", ["I have a support system of family, friends, coaches and mentors.", "I feel comfortable talking to someone when I need help.", "I know how to ask for help if I'm struggling with my mental health.", "I talk openly with my coaches about my well-being when I need to.", "I surround myself with people who lift me up."]),
 ("Rest and recovery", ["I aim for 8–10 hours of sleep a night.", "I rest my body and mind between training and competition.", "I take time away from my sport to recharge.", "I use ways to relax, like deep breathing, mindfulness or stretching.", "I have hobbies or creative outlets that help me unwind."]),
 ("Confidence and mindset", ["I focus on my strengths and achievements, not only my weaknesses.", "I set goals based on my growth, not only results or rankings.", "I don't compare my journey to others'. Everyone's path is different.", "I keep a positive self-image and remember why I love my sport.", "I believe I can work through challenges and setbacks."]),
 ("The recruiting process", ["I remind myself that my value isn't decided by a scholarship offer.", "I stay focused on what I can control in recruiting.", "I manage my time to reduce stress and avoid putting things off.", "I balance sport, school and friends so I don't feel overwhelmed.", "I make decisions based on what's best for me, not only what others expect."]),
 ("Getting help when I need it", ["I understand that mental health matters as much as physical health.", "I know that talking to a counselor, therapist or sport psychologist is a sign of strength.", "I know where to find mental health support at school, online or in my community.", "I notice when I need a break, and I don't ignore warning signs of anxiety, depression or burnout.", "I make time for my mental well-being, just as I do for training."]),
]
def hw_start():
    return ("<p>Performing at your best isn't only about skill and talent. It's about taking care of your body and your mind, so you can keep performing when it counts. College coaches want athletes who are talented <i>and</i> disciplined about their health, recovery and mental toughness.</p>"
      "<ul><li><b>Commit to your body:</b> train smart, recover well and listen to what your body needs.</li><li><b>Commit to your mind:</b> stay mentally strong, build resilience and take care of your mental health as much as your physical health.</li><li><b>Commit to the process:</b> wellness is a daily habit. The best athletes take care of themselves on and off the field.</li></ul>"
      "<p>Ask yourself every week, in the dashboard's Habits check-in: <b>Am I sleeping well and feeling okay?</b></p>"
      "<p class='meta'>This page is a guide and a private self-check, not a test or a diagnosis. It doesn't ask for or keep any health details. What you tick or type saves in this browser only; nothing is sent anywhere.</p>")
def hw_check():
    o = "<p>Tick each statement that's true for you right now. It's private, and there are no wrong answers. It shows where you're strong and where to put some attention.</p>"; n = 0
    for i, (t, items) in enumerate(HW_GROUPS, 1):
        o += f"<p style='margin:12px 0 4px;font-weight:700'>{i}. {E(t)}</p>" + ck("hc", items, n); n += len(items)
    o += ("<p class='tsub'>Final self-check</p><ul><li><b>If you ticked most boxes:</b> you're building a strong foundation. Keep it up.</li>"
          "<li><b>If you left several unticked:</b> pick one or two areas to work on, and talk them over with someone you trust.</li>"
          "<li><b>If you're feeling overwhelmed or struggling:</b> reach out now. You are not alone.</li></ul>") + HELP
    o += ta("hc_contacts", "My school's support contacts (counselor, athletic trainer, others)")
    return o
def hw_resets():
    o = ("<p>Quick tools for nerves before a game, a coach call or a campus visit, and for staying steady through the ups and downs of recruiting.</p>"
      "<p class='tsub'>5-5-5 breathing</p><p>Calms your nervous system and brings your focus back to the moment.</p><ol><li>Breathe in for 5 seconds.</li><li>Hold for 5 seconds.</li><li>Breathe out slowly for 5 seconds.</li><li>Repeat 3–5 times.</li></ol>"
      "<p class='tsub'>Pre-game and pre-call visualization</p><p>Picture yourself succeeding before it happens: the first touch, the coach's first question, walking onto campus. See it, feel it, walk through it.</p>"
      "<ul><li>Builds confidence and calms nerves</li><li>Prepares you for success, and for the unexpected</li><li>Strengthens the connection between your mind and body</li></ul>")
    o += inp("rs_vis", "Something I'll visualize this week", "e.g., my call with a coach on Thursday")
    o += ("<p class='tsub'>How am I doing today?</p><p>A quick way to name how you feel. Just notice it; you don't need to write it down.</p><ul>"
          "<li><b>Great:</b> confident, energetic, motivated.</li><li><b>Good:</b> generally positive or calm, maybe a little tired.</li><li><b>Okay:</b> neutral. Not bad, not great.</li>"
          "<li><b>Struggling:</b> off, anxious, frustrated or overwhelmed. Time for a reset.</li><li><b>Down:</b> sad, defeated or disconnected. Talk to someone you trust.</li></ul>")
    o += "<p class='tsub'>Gratitude and affirmation</p>" + inp("rs_grat", "One thing I'm grateful for") + inp("rs_aff", "My affirmation", "I am…")
    o += "<p class='tsub'>Weekly reflection</p>" + ta("rs_w1", "What challenges did I face this week, and how did I respond?") + ta("rs_w2", "What am I proud of this week?") + ta("rs_w3", "What's one thing I can improve mentally or emotionally?")
    o += "<p class='tsub'>Signs it's time for more than a reset</p><ul><li>You feel exhausted, or dread your sport, for weeks at a time</li><li>Worry or sadness won't let up, or gets in the way of school, sleep or friends</li><li>You've pulled away from people or things you used to enjoy</li></ul><p>If any of these sound like you, talk to a trusted adult or your school counselor. The help list is in Tool 2.</p>"
    return o
def hw_sleep():
    o = ("<p>Sleep isn't just rest. It's recovery, and one of the most powerful performance boosters you have.</p>"
      + card("Sleep sharpens your mind", ["Focus and memory, for test day and game day", "Decision-making under pressure", "Mood: less sleep means more frustration and mood swings"], "Well-rested athletes are more coachable, more alert and more confident.")
      + card("Sleep repairs your body", ["Repairs muscles and tissue", "Restores your energy", "Reduces soreness and inflammation"], "If you want to bounce back stronger after a hard practice or game, sleep is where it happens.")
      + card("Sleep protects you", ["Balances the hormones that control stress, appetite and muscle repair", "Too little sleep means slower reactions and a higher risk of injury"]))
    o += "<p class='tsub'>Sleep goals for student-athletes</p>" + ck("sl", ["Aim for 8–10 hours a night", "Keep a consistent bedtime and wake-up time, even on weekends", "Have a calming routine before bed (stretching, reading, journaling)", "No screens for 30 minutes before bed", "Go easy on late-night snacks, caffeine and sugar"])
    o += inp("sl_bed", "My target bedtime on school nights") + inp("sl_routine", "My wind-down routine")
    o += ("<p class='tsub'>Recovery around games and hard practices</p><ul><li><b>Before:</b> a good night's sleep two nights out matters as much as the night before.</li><li><b>After:</b> cool down, stretch, drink water and eat within an hour or so.</li>"
          "<li><b>Travel and tournaments:</b> protect sleep on the road, and catch up with rest, not just naps.</li></ul>"
          "<p class='tsub'>Your weekly question</p><p>Instead of logging every night, ask yourself once a week: <b>How many nights did I hit my sleep target?</b> If the answer keeps coming up short, change one thing in your routine next week.</p>")
    return o
def hw_food():
    o = "<p>Your body is your engine, and what you put into it decides how it performs: in practice, in recovery and in class.</p>"
    o += card("Food is fuel", ["<b>Carbohydrates</b> are your main fuel for training, games and your day.", "<b>Protein</b> is your repair crew, rebuilding and strengthening muscle.", "<b>Healthy fats</b> keep you running: long-lasting energy and brain function.", "<b>Vitamins and minerals</b> fine-tune everything: immunity, bones and muscles."])
    o += card("What good fueling does", ["Gives you energy for training and long tournament days", "Helps you bounce back from fatigue", "Rebuilds muscle after workouts (muscles grow after training, with food and rest)", "Keeps you focused in class and on the field; skipping meals brings brain fog and slower reactions", "Keeps your immune system strong and helps prevent injury"])
    o += card("Timing matters", ["<b>Before:</b> eat 1–3 hours before activity, with carbs and some protein.", "<b>After:</b> within about an hour, have protein and carbs.", "<b>Hydrate all day:</b> drink throughout the day, not just at practice, and more in heat and on training days.", "<b>Late at night:</b> skip heavy meals so your body can rest."])
    o += card("Build an athlete's plate", ["Lean protein: chicken, turkey, eggs, fish, Greek yogurt, beans, tofu", "Healthy carbs: whole grains, fruit, starchy vegetables", "Healthy fats: avocado, olive oil, nuts, seeds", "Colorful fruits and vegetables", "Water"])
    o += "<p class='meta'>This is general education, not a meal plan. For questions about your own eating, weight or a medical condition, talk to your doctor, your athletic trainer or a registered dietitian.</p>"
    return o
def hw_reflect():
    return (ta("hr1", "How do my current health and wellness habits affect my performance and my daily life?") + ta("hr2", "What can I do to better balance training, mental health and recovery?")
      + ta("hr3", "How does taking care of my health show college coaches I'm committed?")
      + quote("Your body is your biggest asset. Take care of it by focusing on nutrition, rest, and fitness. A healthy athlete is a successful athlete."))

# ---------------------------------------------------------------- INFORMED & ORGANIZED
Q = {
 "Athletics (for coaches)": ["What's your coaching philosophy and style of play?", "Where do you see me fitting in your program (position, event or race)?", "How many athletes are you recruiting in my class? How many at my position?", "What's the weekly time commitment, in season and out?", "How does the team travel to away competitions?", "How are student-athletes viewed on campus?", "How do professors work with student-athletes?", "What academic support is there for student-athletes?", "How much class does a typical athlete miss in season, and how is missed work handled?", "What does the off-season look like?", "Do you offer athletic aid? Full or partial? (Division III gives none.)", "Can athletic aid be combined with merit or need-based aid?", "What are the conditions for keeping athletic aid?", "What happens to my aid if I'm injured?", "Is equipment and gear provided, or do athletes pay for some?", "Do student-athletes get priority registration?", "How important is academic success to your program?"],
 "Academics": ["What's the four-year graduation rate? The five-year rate?", "What percentage of first-year students return for sophomore year?", "Which majors or departments are strongest or most popular?", "What's the student-to-faculty ratio in my intended major?", "How big are typical classes, especially intro classes?", "Are classes mostly lecture or discussion?", "Are any classes especially hands-on or project-based?", "How many classes are taught by professors, and how many by teaching assistants?", "Are professors available outside class? How often do they hold office hours?", "What are midterms and finals like? More exams, or projects and papers?", "Which classes have smaller sections, and what are they like?", "Are there especially popular classes or must-have professors?", "How much freedom do first-year students have in choosing courses?", "Do students usually get their first-choice courses?", "How are first-year advisors assigned?", "How easy is it to change majors?", "What's the first-year experience like: advising, required classes?", "Can undergraduates do research with professors?", "Is there an honors college or honors program? What's it like?", "How many hours of class, and of homework, do students have each week?", "Where are the best places to study? Are there quiet spaces?", "What are the library's hours, including during exams?", "Do any majors require a senior thesis or project?"],
 "Research, internships and study abroad": ["What research opportunities are there for undergraduates? How many take part?", "What internships are available, and how many students get one?", "Where have students interned?", "Are any departments known for research?", "Do any majors prepare students for graduate school?", "What percentage of students study abroad? Through the school or outside programs?", "Is it harder for some majors (or athletes) to study abroad?", "Are there internships abroad, or summer internships and research through the school?"],
 "Academic and personal support": ["Is there free tutoring or academic support?", "How involved are academic advisors?", "Is there a learning community or first-year program?", "What support is there for students with learning differences?", "Is there a writing center? How do I use it?", "Do librarians help with research?", "Do students form study groups?", "Are there computer labs and tech help?", "How accessible are student health services?", "What mental health counseling and stress support is available?", "What orientation programs are there for first-year students?", "Is there career counseling? How long do recent graduates take to find jobs in their field?", "Are there career fairs and networking events?", "How involved are alumni?"],
 "Professors and advisors": ["What do you expect from students in your class?", "How can students succeed in your class?", "What are the typical requirements: exams, papers, presentations?", "What skills or knowledge should I have coming in?", "Are there research opportunities for students?", "What outside-the-classroom opportunities support learning in your field?", "How often do you meet with or mentor students?", "What are the strengths of your program and department?", "What's the community of students in this major like?", "How could I prepare for graduate study?", "Would I write a thesis or do a capstone project?", "How much flexibility would I have to shape my major?"],
 "Activities and campus life": ["What activities and clubs are most popular, and why?", "What community service opportunities are there?", "How big a role do sports play on campus?", "Are there intramurals, a gym for all students and fitness classes? How late is the gym open?", "Are art or music spaces open to non-majors?", "What are the residence halls like: lounges, laundry, kitchens, bathrooms?", "Are residence halls clustered or spread out? Are there themed halls?", "How are residence halls secured? Are there late-night shuttles or safety programs?", "Do most students live on campus? What about after sophomore year, and what does off-campus housing cost?", "How reliable is the Wi-Fi?", "Do most students go home on weekends?", "Are any students placed in triples?", "What do resident advisors do for first-year students?", "Do most students get along with their roommates? What if there's a conflict?", "What's the dining hall food like, honestly? Can it handle dietary needs?", "How big a presence is Greek life?"],
 "Campus culture and the area": ["Where do students hang out on and off campus?", "Are there good places nearby to study, eat or see a show?", "How diverse is the student body? How many international students are there?", "What's the social scene like? (Ask current students, away from the tour group.)", "What are the big campus events, like homecoming?", "Is it easy to get around, or off campus, without a car?", "Is the area safe to walk at night? What safety measures are in place?", "Do many students have jobs? How easy is it to find one?"],
 "Current students and tour guides": ["Why did you choose this college?", "What are your favorite and least favorite things about it?", "What's your favorite class, and why?", "What's it like to study in your major?", "How helpful was your first-year advisor?", "What do you wish you'd known going into your first year?", "What do you wish you'd asked on your tour?", "What's a typical weekday like for you?", "What surprised you about campus life?", "Is there anything you'd do differently?", "What would you change about the school?", "What's your best advice for first-year students?", "How hard do you have to work for good grades?", "What's your favorite spot on campus?"],
 "Admissions": ["What's unique about this college?", "What leads most students to choose it?", "What qualities and experiences do you look for in applicants?", "How are applications evaluated?", "How much do test scores matter? Are you test-optional?", "Can AP, IB or dual-enrollment credits count toward my degree?", "Is admission need-blind or need-aware?", "How many students are admitted early? How does early admission work for recruited athletes?", "Is legacy considered?", "Do you have advice for applicants, early or regular?", "What are the college's most important values?", "What kind of student does well here? Who might not be happy here?", "Where do graduates go: jobs, graduate school?", "How do you help students prepare for life after college? How active is the alumni network?"],
 "Financial aid": ["What's your average financial aid package?", "Does aid usually change after the first year?", "What's the usual mix of grants and loans?", "What need-based aid do you offer? Do you meet 100% of demonstrated need?", "What do you require besides the FAFSA (for example, the CSS Profile)?", "How many students get merit scholarships? What's the average award?", "Are there other scholarships to apply for when I apply?", "How much do students typically owe when they graduate?", "Is there work-study? How easy is it to get a job?"],
}
SELF = ["How did I really feel on campus?", "How did staff treat students? Friendly, or distant?", "Could I see myself in class with these students, or living with them?", "Did the students make me feel welcome and answer my questions?", "Did the campus feel like a good size for me?", "How did the residence halls feel: too quiet, too loud, too crowded?", "Is there enough to do around campus?", "Did I feel comfortable and safe?", "Could I see myself here, going to class and having a great college experience, even if I weren't playing?"]
GROUPS = [("Questions for coaches", "Calls, visits and camps", ["Athletics (for coaches)"]),
          ("Academics and support", "Admissions visits and professors", ["Academics", "Research, internships and study abroad", "Academic and personal support", "Professors and advisors"]),
          ("Campus life", "Tours and current students", ["Activities and campus life", "Campus culture and the area", "Current students and tour guides"]),
          ("Admissions and financial aid", "Admissions and aid offices", ["Admissions", "Financial aid"])]
QCOUNT = sum(len(v) for v in Q.values()) + len(SELF)
def io_start():
    return (f"<p>Knowledge is one of the most powerful tools you have as a recruit. It comes from asking the right questions at the right time, and keeping track of the answers so they lead to smart decisions.</p>"
      "<ul><li><b>Be prepared:</b> pick your questions before every call, email or visit.</li><li><b>Stay organized:</b> write down answers, impressions and deadlines right away.</li><li><b>Ask smart questions:</b> they show coaches and staff you're serious.</li><li><b>Follow up:</b> it's fine to ask again to clarify.</li></ul>"
      f"<p>This toolkit has {QCOUNT} questions in four groups, plus your after-visit reflection and a system for staying organized.</p>"
      f"<div style='{NOTE}'><b>Don't ask everything.</b> Pick 3–5 questions for each conversation. Look up what's on the college's website first (graduation rates, class sizes, costs), and save your questions for what only a person can tell you. Lesson 11's must-ask lists are a good place to start.</div>"
      "<p>Ask yourself every week, in the dashboard's Habits check-in: <b>Is my Tracker up to date?</b></p>"
      "<p class='meta'>Tick the questions you want to ask. Your ticks and notes save in this browser only; nothing is sent anywhere.</p>")
def io_group(cats, key):
    o = "<p>Tick the ones you want to ask. Then copy them into your call plan or visit notes.</p>"
    for ci, c in enumerate(cats):
        idx = list(Q).index(c)
        o += f"<p class='tsub'>{E(c)}</p>" + "".join(f"<label class='ck'><input type='checkbox' data-k='q{idx}_{i}'> <span style='font-weight:400'>{E(t)}</span></label>" for i, t in enumerate(Q[c]))
    o += ta(f"{key}_own", "My own questions")
    return o
def io_after():
    o = "<p>Right after a visit, while it's fresh, answer these for yourself. Your gut feeling matters.</p>"
    o += "".join(f"<label class='ck'><input type='checkbox' data-k='sr{i}'> <span style='font-weight:400'>{E(t)}</span></label>" for i, t in enumerate(SELF))
    o += ta("sr_notes", "My honest impressions") + "<p class='meta'>Tick the ones you've thought through. Record each visit in your school's page on the dashboard (Visit notes), so you can compare schools side by side.</p>"
    return o
def io_org():
    o = ("<p>Every detail in one place: schools, coaches, conversations, deadlines and documents. The dashboard does the tracking for you.</p>"
      + card("Where things live", [f"<b>My Tracker and school pages:</b> each school's status, contacts, visit notes and next step, on {a(DASH, 'My Dashboard')}.", f"<b>Communication Log:</b> every email, call and message, in the {a(LAB, 'Communication Lab')}.", f"<b>Events:</b> camps, showcases and tournaments in the {a(EVENTS, 'Exposure Planner')}.", "<b>Deadlines:</b> applications, aid forms and eligibility, in your calendar with reminders."]))
    o += "<p class='tsub'>My key documents, ready to share</p>" + ck("kd", ["Unofficial transcript (updated each semester)", "Test scores, if I have them", "Athletic resume and recruiting profiles, up to date", "Highlight video link", "Season schedule", "NCAA Eligibility Center or NAIA Eligibility Center ID, once I have one", "References: my coach and one other adult who knows me well"])
    o += "<p class='tsub'>My weekly routine</p>" + ck("wr", ["One set time each week for recruiting tasks", "Log every coach contact the same day", "Check my email, including spam, a few times a week", "Update my Tracker after every call, visit or event", "Look two weeks ahead for deadlines"])
    o += ta("or1", "What system do I use now to track coaches, deadlines and progress? How can I improve it?") + ta("or2", "How do I manage my recruiting tasks each week? What will help me stay consistent?") + ta("or3", "Are my key documents easy to find and up to date? If not, what do I need to do?")
    o += quote("Keep track of everything—your academic records, recruitment emails, deadlines, and goals. An organized athlete is a successful athlete.")
    return o

# ---------------------------------------------------------------- REALISTIC & RESILIENT
def rr_start():
    return ("<p>Recruiting has ups and downs for everyone: emails that go unanswered, a coach who says no, a camp that didn't go your way. The athletes who end up in the right place aren't the ones who never hear no. They know where they stand, take honest feedback and keep moving.</p>"
      "<ul><li><b>Realistic</b> isn't settling. It's aiming at schools where you can play, grow and be happy.</li><li><b>Resilient</b> isn't pretending it doesn't hurt. It's bouncing back with a plan.</li></ul>"
      "<p>Ask yourself every week, in the dashboard's Habits check-in: <b>How did I handle my last setback?</b></p>"
      "<p class='meta'>This page pulls together ideas from Steps 2, 4, 6, 7 and 10, plus a few new tools. What you tick or type saves in this browser only; nothing is sent anywhere.</p>")
def rr_odds():
    o = ("<p>About 8.3 million high school students play a sport. About 700,000 compete in college, roughly 8.5%, and about 2.5% compete in NCAA Division I. About 2% receive an athletic scholarship, and most are partial.</p>"
      "<p>That isn't bad news. It means there are many more places to play than most people think: Division II, Division III, the NAIA and junior colleges. Your odds of playing <i>somewhere</i> are much better than your odds of playing at the schools you see on TV.</p>"
      f"<p>See your own sport's levels and odds in {a(SL, 'My Sport Landscape')}, and review {a(L[2], 'Lesson 2')}.</p>")
    o += inp("od_levels", "Levels that could fit me right now", "e.g., Division II, Division III, NAIA") + inp("od_sport", "My sport's odds of competing in college (from My Sport Landscape)")
    return o
def rr_funnel():
    st = [("Identified", "the coach knows your name: a questionnaire, an email, a list"), ("Evaluated", "the coach watches you play"), ("Recruited", "the coach pursues you: personal emails, calls, invitations"), ("Offered", "a roster spot, maybe aid"), ("Committed", "you choose each other")]
    o = "<p>Many athletes are identified but never recruited. A camp invitation or a questionnaire link is usually identification, not recruitment. A coach knowing your name is a start, not a finish.</p><ol>" + "".join(f"<li><b>{E(t)}:</b> {E(d)}</li>" for t, d in st) + "</ol>"
    o += card("Signs of real interest", ["A personal message that mentions your play, not a group email", "A coach calls you, or asks for a call", "Specific next steps: watch you at an event, an unofficial or official visit", "Questions about your academics, admissions or finances"])
    o += ta("fn_where", "Where are my top schools in the funnel, honestly?") + f"<p class='meta'>More in {a(L[10], 'Lesson 10')}.</p>"
    return o
def rr_read():
    o = ("<p>The most useful thing you can hear is an honest read on your level, and it's often not what you hoped. That's still a gift: it saves you from chasing schools that were never realistic, and from overlooking ones that are.</p>"
      f"<div style='{NOTE}'><b>Ask your coach:</b> “Based on what you've seen, what level could I play at right now, and what would move me up?”</div>"
      "<ul><li>Listen without arguing. Take notes.</li><li>Thank them. Honest feedback is hard to give.</li><li>Ask one follow-up: what's the one thing to work on first?</li><li>Ask a second coach if you want another view.</li></ul>")
    o += inp("hr_level", "What level my coach thinks fits me now") + ta("hr_gap", "What would move me up (the gap)") + inp("hr_first", "The first thing I'll work on")
    o += f"<p class='meta'>Record the read in the {a(FIT, 'College Fit Tool')} ({a(L[6], 'Step 6')}). Measure the gap across all four areas with the {a(WHEEL, 'Wheel of Recruiting Success')} and {a(OWNID, 'O.W.N. ID360')}, and build your plan in {a(L[7], 'Lesson 7')}'s Personal Improvement Plan.</p>"
    return o
def rr_list():
    o = ("<p>A realistic list has a mix of schools, the way an admissions list has reach, match and safety schools. Think about two kinds of fit at once:</p>"
      + card("Athletic fit", ["<b>Reach:</b> you'd need to improve, or things would need to go your way.", "<b>Match:</b> your coach's read says you could compete for playing time.", "<b>Safety:</b> you'd likely play early and often."])
      + card("Academic and money fit", ["<b>Admission:</b> your grades and courses fit what the college looks for.", "<b>Cost:</b> the net price calculator says your family can afford it."]))
    o += "<p class='tsub'>My list check</p>" + ck("ls", ["My list includes at least two levels", "Most of my schools are athletic matches, with a few reaches and a few safeties", "I'd be happy at every school, even if I couldn't play", "My grades fit what each college looks for", "I've run the net price calculator for each school", "My list is based on my coach's read, not just on names I know"])
    o += ta("ls_reach", "My reach schools") + ta("ls_match", "My match schools") + ta("ls_safe", "My safety schools") + ta("ls_change", "What I'll change about my list")
    o += f"<p class='meta'>Score schools in the {a(FIT, 'College Fit Tool')} and keep your list on {a(DASH, 'My Dashboard')}.</p>"
    return o
def rr_no():
    o = ("<p>Every recruit hears no, and every recruit gets ignored. It's part of the process, not a verdict on you.</p>"
      + card("When a coach doesn't reply", ["Wait about two weeks, then follow up once with something new: an updated video, schedule or result.", "Check you sent it to the right coach, with a clear subject line and your video link.", "Still nothing after a second follow-up? Mark the school inactive and put your energy where there's interest. You can always reach out again after a big result.", "Silence often means a full roster at your position or a different timeline, not a judgment on you."])
      + card("When a coach says no", ["Reply within a day or two, and thank them.", "Ask one question: what would you need to see from me to compete at your level?", "Ask whether they know programs where they think you'd fit. Coaches talk to each other.", "Update your Tracker and your list. Then move on to the schools that want you."]))
    o += "<p class='tsub'>A sample reply to a no</p><p style='" + CARD + "'>Coach [Name], thank you for letting me know and for taking the time to look at my video. I appreciate your honesty. If you have a minute, I'd value any feedback on what I should work on to compete at your level. And if you know of programs where you think I'd be a good fit, I'd be grateful for the suggestion. Best of luck this season. [Your name]</p>"
    o += ta("no_draft", "My reply (edit the sample to make it yours)") + f"<p class='meta'>The {a(LAB, 'Communication Lab')} can help you write it, and {a(L[9], 'Lesson 9')} has more on follow-ups.</p>"
    return o
def rr_reset():
    steps = [("Feel it", "It's okay to be disappointed. Give yourself a day."), ("Name it", "What happened? What was in my control, and what wasn't?"), ("Learn it", "What's one lesson I'll take from this?"), ("Plan it", "What's one next step I'll take this week?"), ("Move", "Do the next step. Momentum beats worry.")]
    o = "<p>A five-step reset for any setback: a bad game, an injury, a no from a coach, a test that didn't go well.</p><ol>" + "".join(f"<li><b>{E(t)}:</b> {E(d)}</li>" for t, d in steps) + "</ol>"
    o += "<p class='tsub'>My latest setback</p>" + inp("rs_what", "What happened") + ta("rs_ctrl", "What was in my control, and what wasn't") + inp("rs_lesson", "My one lesson") + inp("rs_next", "My next step this week")
    o += (f"<p class='tsub'>Your inner opponent</p><p>The voice that says “you're not good enough” or “why bother” gets loudest after a setback. In {a(L[4], 'Lesson 4')} you named it and wrote your comeback. Read your comeback again now.</p>")
    o += inp("rs_comeback", "My comeback to my inner opponent")
    o += f"<p class='meta'>Your bounce-back plan in Lesson 7's Personal Improvement Plan is the longer version of this reset. If a setback is still weighing on you after a couple of weeks, talk to a trusted adult or your school counselor.</p>"
    return o
def rr_reflect():
    return (ta("rr1", "When have I bounced back from a setback before? What helped?") + ta("rr2", "Where do I need a more honest look at my level or my list?") + ta("rr3", "How does handling setbacks well show college coaches I'm ready?")
      + quote("Know where you stand. Keep moving forward. A realistic, resilient athlete is a successful athlete."))

PAGES = {
 "health": dict(KEY="crs:hw:v1", PAGETITLE="Prioritize Health & Wellness · Habit Toolkit · College Recruiting Readiness", KICKER="HABIT TOOLKIT · PRACTICED AT EVERY LEVEL", TITLE="Prioritize Health & Wellness",
   SUB="Perform your best. Feel your best. A private self-check, quick resets, sleep and recovery, and why nutrition matters.", WHEN="Every grade", Q="Am I sleeping well and feeling okay?",
   TKPDF="CRR_Health_and_Wellness_Habit_Toolkit.pdf", TK_TITLE="Health & Wellness Toolkit",
   TOOLS=[("Start here", "Read · 3 min", hw_start), ("Health & Wellness checklist", "Self-check · 10 min", hw_check), ("Quick resets", "Anytime · 2 min", hw_resets), ("Sleep and recovery", "Read · 5 min", hw_sleep), ("Why nutrition matters", "Read · 5 min", hw_food), ("Reflection", "Write · 10 min", hw_reflect)],
   CARDS=[("STEP 7", "Lesson 7 · Be Recruitable", "Your Personal Improvement Plan, including your mental game and bounce-back plan.", L[7], "Open Lesson 7")]),
 "organized": dict(KEY="crs:io:v1", PAGETITLE="Be Informed & Organized · Habit Toolkit · College Recruiting Readiness", KICKER="HABIT TOOLKIT · PRACTICED AT EVERY LEVEL", TITLE="Be Informed & Organized",
   SUB=f"Plan smarter. Ask better. A bank of {QCOUNT} questions for coaches, colleges and current students, and a system for staying organized.", WHEN="Every grade", Q="Is my Tracker up to date?",
   TKPDF="CRR_Informed_and_Organized_Habit_Toolkit.pdf", TK_TITLE="Informed & Organized Toolkit",
   TOOLS=[("Start here", "Read · 3 min", io_start)] + [(t, em, (lambda c=c, i=i: io_group(c, f"g{i}"))) for i, (t, em, c) in enumerate(GROUPS)] + [("After a visit: questions for yourself", "Right after a visit", io_after), ("Staying organized", "Set up once · check weekly", io_org)],
   CARDS=[("COMMUNICATION", "Communication Lab", "Emails, call prep and your Communication Log.", LAB, "Open the Communication Lab"), ("STEP 11", "Lesson 11 · Visit Campus", "Must-ask lists and the visit planner.", L[11], "Open Lesson 11")]),
 "resilient": dict(KEY="crs:rr:v1", PAGETITLE="Be Realistic & Resilient · Habit Toolkit · College Recruiting Readiness", KICKER="HABIT TOOLKIT · PRACTICED AT EVERY LEVEL", TITLE="Be Realistic & Resilient",
   SUB="Know where you stand. Bounce back. The real odds, honest feedback, a realistic list, handling a no, and a setback reset.", WHEN="Every grade", Q="How did I handle my last setback?",
   TKPDF="CRR_Realistic_and_Resilient_Habit_Toolkit.pdf", TK_TITLE="Realistic & Resilient Toolkit",
   TOOLS=[("Start here", "Read · 3 min", rr_start), ("Know the real picture", "Read · 5 min", rr_odds), ("Identified isn't recruited", "Read · 5 min", rr_funnel), ("Get an honest read", "Ask your coach", rr_read),
          ("Is my list realistic?", "Check · 15 min", rr_list), ("When a coach says no, or doesn't reply", "Read · 5 min", rr_no), ("Setback reset", "Anytime · 10 min", rr_reset), ("Reflection", "Write · 10 min", rr_reflect)],
   CARDS=[("STEP 6", "College Fit Tool", "Score colleges and record your coach's honest read.", FIT, "Open the College Fit Tool"), ("ALL FOUR AREAS", "Wheel of Recruiting Success", "See where you stand in academics, athletics, character and fit.", WHEEL, "Open the Wheel"), ("STEP 2", "My Sport Landscape", "Your sport's levels, real odds and rosters.", SL, "Open My Sport Landscape")]),
}

def build(name, p):
    tools = p["TOOLS"]
    toolkit = "\n".join(blk(i, t, em, f(), i == 1) for i, (t, em, f) in enumerate(tools, 1))
    page = open('/home/claude/lessons/lesson_template.html').read()
    cards = "".join(common.toolcard(*c) for c in p["CARDS"]) + common.toolcard("ALL THREE HABITS", "My Dashboard · Habits", "The weekly check-in and your yearly habit ratings.", DASH, "Open My Dashboard")
    cfg = dict(PAGETITLE=p["PAGETITLE"], KICKER=p["KICKER"], TITLE=p["TITLE"], SUB=p["SUB"],
      FACTS=f"<li><b>When</b> {p['WHEN']}</li><li><b>Weekly question</b> {E(p['Q'])}</li><li><b>One of</b> The Three Habits</li>",
      OVERVIEW_LEAD="", GOALS="", DONE_HEAD="", DONE="", ARTICLE_EYEBROW="", ARTICLE_TITLE="", ARTICLE="", VIDEO="", VIDEO_NAV="", AUDIO="", POD_EYEBROW="", POD_TITLE="", POD_LEAD="",
      SLIDES_TITLE="", NSLIDES="1", SLIDES=common.slides_html([dict(k="", t="", b="", n="")], ""), NOTES=json.dumps([""]), TRANSCRIPT="", LINES="[]",
      TK_TITLE=p["TK_TITLE"], TK_COUNT=str(len(tools)), TK_LEAD="Coach Stack's habit toolkit. What you type and tick saves in this browser only; nothing is sent anywhere.",
      TOOLKIT=toolkit, TKPDF=p["TKPDF"], TOOLS_EYEBROW="DIGITAL TOOLS", TOOLS_LEAD="Use these with this toolkit.", TOOLCARDS=cards,
      NEXT="<b>The Three Habits</b> are practiced at every level, alongside all 13 Steps.", FOOTER=f"College Recruiting Standard · College Recruiting Readiness · {p['TITLE']}", KEY=p["KEY"])
    for k, v in cfg.items(): page = page.replace("{{" + k + "}}", str(v))
    for k in re.findall(r"\{\{[A-Z_]+\}\}", page): page = page.replace(k, "")
    for sid in ("overview", "read", "listen", "slides"):
        page = page.replace(f'<section class="part" id="{sid}">', f'<section class="part" id="{sid}" hidden>', 1)
    page = re.sub(r'(<nav class="jump" aria-label="Lesson sections"><div class="wrap">\n)(.*?)(\n)', lambda m: m.group(1) + '<a href="#toolkit">Toolkit</a><a href="#tools">Digital tools</a>' + m.group(3), page, count=1, flags=re.S)
    os.makedirs(f'/home/claude/lessons/{name}', exist_ok=True)
    open(f'/home/claude/lessons/{name}/index.html', 'w').write(page)
    keys = re.findall(r"data-k='([^']+)'", page); assert len(keys) == len(set(keys)), "duplicate keys"
    print(name, len(page), "tools", len(tools), "keys", len(keys))

for n, p in PAGES.items(): build(n, p)
print("questions", QCOUNT)
