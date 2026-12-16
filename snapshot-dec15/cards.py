# Informed & Organized · Smart Recruit Cards — 47 cards, transcribed from the DIY deck PDF.
# Each card: (suit, subtitle, kind, body). kind: "how" | "start" | "q"
# For "start": body = (ask_these_of, coaching_cue). For "q": body = list of questions.
SUITS = {
 "how":   ("START HERE",          "PLAN SMARTER · ASK BETTER · SUCCEED BIGGER"),
 "acad":  ("ACADEMICS",           "ASK · COACHES · ADMISSIONS · ADVISORS"),
 "ath":   ("ATHLETICS",           "ASK · HEAD COACH & ASSISTANTS"),
 "life":  ("CAMPUS LIFE",         "ASK · TOUR GUIDES & STUDENTS"),
 "adm":   ("ADMISSIONS",          "ASK · ADMISSIONS COUNSELORS"),
 "aid":   ("MONEY & AID",         "ASK · AID OFFICE & COACHES"),
 "prof":  ("ASK A PROFESSOR",     "ASK · A PROFESSOR IN YOUR MAJOR"),
 "stu":   ("ASK A STUDENT",       "ASK · CURRENT STUDENTS"),
 "mirror":("LOOK IN THE MIRROR",  "ASK · YOURSELF"),
}
CARDS = [
 ("how","HOW TO USE THIS DECK","how",[
   "Pull the suit that matches who you're about to talk to.",
   "Ask 2–3 questions per conversation — don't interrogate.",
   "Jot the answer on the back, or in your tracker.",
   "After every visit, end with the LOOK IN THE MIRROR cards."]),
 ("acad","START HERE","start",("coaches, admissions, advisors, and current students",
   "Athletics gets you recruited. Academics is why you're really there. A degree outlasts a roster spot — ask like it matters.")),
 ("acad","ACADEMIC OUTCOMES & REPUTATION","q",[
   "What's your four-year and five-year graduation rate?",
   "What percentage of freshmen return for sophomore year?",
   "Which majors or departments are considered strongest?",
   "What's the student-to-faculty ratio in my intended major?"]),
 ("acad","INSIDE THE CLASSROOM","q",[
   "What's a typical class size? The average intro class?",
   "Are classes more lecture-based or discussion-based?",
   "Any especially innovative or project-based courses?",
   "How many classes are taught by professors vs. TAs?",
   "Are finals more exam-based or project/essay-based?"]),
 ("acad","PROFESSORS & ACCESS","q",[
   "Are professors accessible outside class? Office hours?",
   "How often can students interact with professors?",
   "Can undergraduates work with professors on research?",
   "Which classes have smaller section meetings?"]),
 ("acad","CHOOSING & SHAPING YOUR PATH","q",[
   "How much freedom do freshmen have choosing courses?",
   "Do students usually get their first-choice courses?",
   "How easy is it to change your major?",
   "Any must-have professors or especially popular classes?",
   "Is there an honors college, program, or capstone?"]),
 ("acad","FIRST YEAR & WORKLOAD","q",[
   "How are freshman advisors assigned?",
   "How would you describe the freshman experience?",
   "How many hours of class is typical each week?",
   "How many hours a day do students spend on homework?"]),
 ("acad","STUDY & LIBRARY RESOURCES","q",[
   "Best places to study? Are there quiet spaces?",
   "What are library hours — do they change at exams?",
   "Is there access to other library collections?",
   "Research methods or databases I should learn?",
   "Do any majors require a thesis or senior project?"]),
 ("acad","ACADEMIC SUPPORT","q",[
   "Is there free academic support or tutoring?",
   "Is there a writing center, and how do I access it?",
   "Do librarians help with research?",
   "What learning-disability resources are offered?",
   "How involved are academic advisors?"]),
 ("acad","RESEARCH OPPORTUNITIES","q",[
   "What undergrad research opportunities exist?",
   "How many students participate in research?",
   "Are any departments known for their research?",
   "How could I prepare for graduate-level research?"]),
 ("acad","INTERNSHIPS","q",[
   "What internships are available, and how many get them?",
   "Where have students interned?",
   "Summer internship or research through the school?",
   "Are there internship opportunities abroad?"]),
 ("acad","STUDY ABROAD","q",[
   "Is study abroad available, and what % of students go?",
   "Is it through the school or external programs?",
   "Do certain majors find study abroad difficult?"]),
 ("ath","START HERE","start",("the head coach and assistants — on calls, visits, and at camps",
   "You're interviewing them as much as they're evaluating you. A scholarship offer isn't the finish line — fit is.")),
 ("ath","THE COACH & THE PROGRAM","q",[
   "What's your coaching philosophy and style of play?",
   "What position/event/race do you see me in?",
   "How many are you recruiting in my class and position?",
   "How important is academics in your program's philosophy?"]),
 ("ath","TIME, TRAVEL & OFF-SEASON","q",[
   "What's the weekly time commitment?",
   "What does the off-season program look like?",
   "How does the team travel to away competitions?"]),
 ("ath","ATHLETIC SCHOLARSHIPS & AID","q",[
   "Do you offer full or partial athletic scholarships?",
   "Can athletic aid combine with merit or academic aid?",
   "What are the conditions for keeping a scholarship?",
   "What happens to my scholarship if I get injured?",
   "Is gear and equipment provided, or do athletes pay?"]),
 ("ath","ATHLETE ACADEMICS & PERKS","q",[
   "How much class does an athlete miss, and how is it handled?",
   "Do student-athletes have priority registration?",
   "What academic support exists for student-athletes?"]),
 ("ath","FIT AROUND THE TEAM","q",[
   "What's the campus attitude toward student-athletes?",
   "What are professors' attitudes toward athletes?",
   "Are there intramurals or exercise classes?",
   "Is there a gym, and how late is it open?"]),
 ("life","START HERE","start",("tour guides, current students, and your own eyes",
   "You'll spend far more hours living here than competing. Picture a regular Tuesday — not just game day.")),
 ("life","WHERE YOU'LL LIVE","q",[
   "What dorm choices are there, and what are they like?",
   "Are dorms clustered or spread out? Interest-based dorms?",
   "Do most students live on campus? After sophomore year?",
   "Are students ever placed in triples?"]),
 ("life","ROOMMATES & RES LIFE","q",[
   "How are the resident counselors — do they plan events?",
   "Do most students get along with random roommates?",
   "What's the process for a conflict or room switch?",
   "How are residence halls secured?",
   "What's the Wi-Fi like — speed and quality?"]),
 ("life","DINING & DAILY LIFE","q",[
   "What does the dining hall serve, and how is it really?",
   "Does dining accommodate dietary restrictions?",
   "Do most students go home on weekends?",
   "What off-campus living options exist, and what's the cost?"]),
 ("life","CLUBS, ACTIVITIES & SERVICE","q",[
   "What activities and clubs are most popular?",
   "What community-service opportunities exist?",
   "How do students volunteer in the surrounding community?",
   "Are art or music spaces open to non-majors?"]),
 ("life","SOCIAL SCENE","q",[
   "Where do students hang out, on and off campus?",
   "How present is Greek life, and what % join?",
   "What's the party scene like? (Ask students privately.)",
   "What are the big campus events?",
   "Are there theaters, venues, or good cafés nearby?"]),
 ("life","DIVERSITY & BELONGING","q",[
   "How ethnically diverse is the campus?",
   "How many international students, and from where?",
   "What support exists for international students?",
   "Is there a learning community or freshman experience?"]),
 ("life","GETTING AROUND & STAYING SAFE","q",[
   "Can you get around — and off — campus without a car?",
   "What transportation options are there?",
   "Is it safe to walk at night? What measures are in place?",
   "Are there late-night shuttles or safety programs?"]),
 ("life","WELLBEING & WORKING","q",[
   "How accessible are student health services?",
   "What mental-health and stress-management programs exist?",
   "Are there social orientation programs for freshmen?",
   "Do many students work part-time, and is it easy to?"]),
 ("adm","START HERE","start",("admissions counselors and reps",
   "A coach can want you and admissions can still say no. Get in on your own merit, too.")),
 ("adm","WHO GETS IN","q",[
   "What qualities and experiences do you look for?",
   "Walk me through the application evaluation process.",
   "How big a role do test scores play? AP for credit?",
   "Is admission need-blind or need-aware?"]),
 ("adm","GETTING AN EDGE","q",[
   "How many students are accepted through early admission?",
   "Is family legacy considered?",
   "Any advice — and does early vs. regular differ?",
   "What's unique here, and why do students choose it?"]),
 ("adm","WILL I THRIVE HERE","q",[
   "What are the college's most important values?",
   "What kind of student succeeds here?",
   "What kind of student might not be happy here?",
   "What percentage of students graduate in four years?"]),
 ("adm","LIFE AFTER COLLEGE","q",[
   "Can you share career placements or grad-school stats?",
   "How do you prepare students for post-grad employment?",
   "Is there an active, accessible alumni network?",
   "How fast do grads find work in their field?",
   "Are there networking or career fairs each year?"]),
 ("aid","START HERE","start",("admissions, financial aid offices, and coaches (for athletic aid)",
   "The “best” offer is the one your family can actually afford. Compare net cost, not sticker price.")),
 ("aid","THE AID PACKAGE","q",[
   "What's your average financial aid package?",
   "What's the typical breakdown of loans vs. grants?",
   "Do you meet 100% of demonstrated need?",
   "Does aid usually change after freshman year?",
   "What do you require besides the FAFSA?"]),
 ("aid","SCHOLARSHIPS & COST","q",[
   "How many get merit scholarships, and the average award?",
   "What need-based scholarships or grants, and to what %?",
   "Other scholarships to apply for at application time?",
   "How much do students typically owe at graduation?",
   "Is there work-study, and is it easy to land a job?"]),
 ("prof","START HERE","start",("a professor or advisor in your intended major",
   "These conversations reveal whether the program — not just the school — is right for you.")),
 ("prof","YOUR CLASS","q",[
   "What are your expectations for students in your class?",
   "How can students succeed here?",
   "Typical requirements — exams, papers, presentations?",
   "What materials and prerequisites do you expect?"]),
 ("prof","THE PROGRAM","q",[
   "What are the strengths of your program and department?",
   "What's the community of majors like?",
   "How often do you mentor students outside class?",
   "What outside-classroom opportunities reinforce learning?"]),
 ("prof","GROWING IN THE MAJOR","q",[
   "What research opportunities do you offer?",
   "How could I prepare for graduate-level research?",
   "Could I write a thesis or do a capstone?",
   "How much flexibility to shape my major?"]),
 ("stu","START HERE","start",("current students and tour guides — ideally away from staff",
   "Brochures sell. Students tell. This is where you get the unfiltered truth.")),
 ("stu","THEIR REAL EXPERIENCE","q",[
   "Why did you choose this college?",
   "Favorite and least favorite things about being here?",
   "What surprised you about campus life?",
   "What's a typical weekday like for you?",
   "Favorite spot you've discovered on campus?"]),
 ("stu","THE HONEST TRUTH","q",[
   "How accessible are professors, really?",
   "How hard do you work for good grades?",
   "How easy is it to get around campus?",
   "What do you honestly think of the dining hall food?",
   "Anything you'd change about the school?"]),
 ("stu","ADVICE FOR ME","q",[
   "What do you wish you'd known going into freshman year?",
   "What do you wish you'd asked on a tour?",
   "Anything you'd do differently?",
   "Your most important advice for freshmen?"]),
 ("stu","THEIR PATH","q",[
   "What's it like to study in your major?",
   "What's your favorite class, and why?",
   "How helpful was your freshman-year advisor?"]),
 ("mirror","START HERE","start",("yourself — after every visit, before you decide",
   "The numbers matter, but so does your gut. Pull these the night after a visit, while it's fresh.")),
 ("mirror","HOW IT FELT","q",[
   "How did you really feel when you were on campus?",
   "How did staff interact with students — warm or distant?",
   "Did students make you feel at home?",
   "Could you picture yourself in class — or a dorm — with them?"]),
 ("mirror","DOES IT FIT YOU","q",[
   "Did the campus feel like the right size for you?",
   "How did the dorms feel — quiet, noisy, just right?",
   "Was there enough to do beyond campus?",
   "Did you feel comfortable and safe?",
   "Can you see yourself here, going to class, and thriving?"]),
]
assert len(CARDS)==47, len(CARDS)
