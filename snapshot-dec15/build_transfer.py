"""Transfers & the Junior College Route (reviewed Dec 12, 2026).
From Coach Stack's Transfer Portal Tool Kit (questionnaire, checklist, FAQ), rewritten to current rules,
plus a junior-college-to-four-year pathway section for high school students.
Linked from Lesson 2 (transfer portal note) and Lesson 13 (first year). Built like Paying for College."""
import html, json, re, os, common
E = html.escape
A = "https://claude.ai/artifact/"
DASH = common.DASH
L2 = A+"RYDqtiMrotFRXVYWDLhVNx"; L5 = A+"LXA9zhVVUpwL2DxUnhy6NU"; L6 = A+"PS1RoHhTAVoFoDzB1nfv1M"; L13 = A+"WYPymAgAyKfsmf8bEMYfy2"
SL = A+"JR87ELK6e6tvaJjbqumKYH"; LAB = A+"J5zfRGugn88PsUWZegEuTv"; DECISION = A+"Enbwo2xDVketPbinD7Bhic"; FINAID = A+"1HGkfDZRtYy8V4C9ynF9zQ"
CARD = "border:1px solid #D5DBE5;border-radius:6px;padding:10px 12px;margin:0 0 10px;background:#fff"
NOTE = "border-left:4px solid #10243E;background:#F4F6FA;padding:10px 12px;margin:10px 0;border-radius:4px"
def a(u, t): return f"<a href='{u}' target='_blank' rel='noopener noreferrer'>{t}</a>"
def ck(p, items, s=0): return "".join(f"<label class='ck'><input type='checkbox' data-k='{p}{i}'> <span style='font-weight:400'>{E(t)}</span></label>" for i, t in enumerate(items, s))
def card(t, items, sub=""): return f"<div style='{CARD}'><b>{E(t)}</b>" + (f"<p style='margin:4px 0 6px;color:#5C6B82'>{E(sub)}</p>" if sub else "") + "<ul style='margin:6px 0 0;padding-left:20px'>" + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>"
def ta(k, l): return f"<label>{E(l)}<textarea data-k='{k}'></textarea></label>"
def inp(k, l, ph=""): return f"<label>{E(l)}<input data-k='{k}'" + (f" placeholder='{E(ph)}'" if ph else "") + "></label>"
def radio(k, q, opts): return f"<p style='margin:10px 0 4px;font-weight:600'>{E(q)}</p>" + "".join(f"<label class='ck'><input type='radio' name='{k}' value='{i}' data-k='{k}_{i}'> <span style='font-weight:400'>{E(o)}</span></label>" for i, o in enumerate(opts))
def blk(n, t, em, inner, o=False): return f"<details class='tool'{' open' if o else ''}><summary><span>{n}</span>{t} <em>{em}</em></summary><div class='tb'>{inner}</div></details>"

def start():
    return ("<p>This guide has two parts.</p>"
      "<ul><li><b>For high school students (Tool 2):</b> the junior college route. Two years at a junior college, then a transfer to a four-year school, is a real path to playing in college, not a last resort.</li>"
      "<li><b>For college athletes (Tools 3–5):</b> thinking about transferring? Work through the questions, the checklist and the FAQ before you enter the transfer portal.</li></ul>"
      "<p class='tsub'>Coach Stack's commitments for any transfer</p><ul><li><b>Commit to the process:</b> transferring takes effort and patience. Stay proactive.</li><li><b>Commit to your goals:</b> make sure the next school fits your academic, athletic and personal goals.</li><li><b>Commit to your future:</b> wherever you land, your work ethic and mindset decide your success.</li></ul>"
      f"<div style='{NOTE}'><b>Start with the people whose job this is, and who are free:</b> the compliance office, your academic advisor and your coach. Transfer and eligibility rules change almost every year, so confirm everything with them.</div>"
      "<p class='meta'>Rules were checked in December 2026. What you tick or type saves in this browser only; nothing is sent anywhere.</p>")

def juco():
    o = ("<p>About 500 two-year colleges in the NJCAA, plus California's community colleges (the CCCAA, also called 3C2A) and the Northwest Athletic Conference (NWAC) in the Pacific Northwest, field teams in dozens of sports. Four-year coaches recruit them every year.</p>"
      + card("Why it can be the right move", ["<b>Cost:</b> two years at a community college usually costs far less than two years at a four-year school.",
            "<b>A second chance academically:</b> strong college grades can open doors that high school grades closed.",
            "<b>Playing time and development:</b> you can compete right away, get stronger and add college film.",
            "<b>A fresh look from coaches:</b> four-year coaches see you against college competition.",
            "<b>Baseball:</b> junior college players can be drafted after one year, compared with three at a four-year school."])
      + card("How the levels work", ["<b>NJCAA Division I:</b> can offer athletic scholarships, up to full.", "<b>NJCAA Division II:</b> athletic aid limited to tuition, fees, books and course supplies.",
            "<b>NJCAA Division III:</b> no athletic scholarships.", "A college can play at different levels in different sports. The CCCAA and NWAC have their own rules: ask the college."])
      + card("Moving on to a four-year school", ["<b>NCAA Division I (changed June 2026):</b> transfers from two-year colleges are now treated much like four-year transfers. Leave academically eligible, meet Division I progress-toward-degree rules at the new school, and you can play right away. The transferable GPA minimum dropped from 2.5 to 2.0. Students who weren't NCAA qualifiers out of high school still need to graduate from the two-year college, with set courses in English, math and science.",
            "<b>NCAA Division II and NAIA:</b> each has its own two-year transfer rules (credits, GPA and progress). The NAIA has no national sit-out period, though a conference may.",
            "<b>Your eligibility clock:</b> in NCAA Divisions I and II, the five-year clock starts when you first enroll full time in college, and that includes a junior college. Plan your two years with that in mind.",
            "Always check the NCAA's Guide for Two-Year Transfers (on the Eligibility Center site) and ask the four-year school's compliance office before you enroll."])
      + card("Be careful about", ["<b>Credits that don't transfer.</b> Choose classes that count toward a four-year degree. Ask about transfer agreements between the community college and the four-year schools you're aiming for.",
            "<b>Coasting.</b> Grades and progress decide whether you can move on. Four-year coaches check transcripts.",
            "<b>No guarantees.</b> Four-year coaches also recruit high school players and portal transfers. Keep your list realistic.",
            "<b>Planning late.</b> Start contacting four-year coaches in your first year, not your last semester."]))
    o += "<p class='tsub'>Is the junior college route right for me?</p>" + ck("jc", ["My grades or test scores limit my four-year options right now", "Cost is a big factor for my family", "I'd benefit from more development and playing time before a four-year program", "I'm willing to commit to two years of strong grades", "I've asked my high school coach and counselor what they think", "I've looked at junior college programs in my sport near me"])
    o += "<p class='tsub'>If I go this route</p>" + ck("jp", ["Picked a program with my sport, a coach I trust and classes that transfer", "Asked the coach where recent players transferred, and at what level", "Met an advisor to map two years of transferable classes toward my intended major", "Know the GPA and graduation requirements for the level I'm aiming for", "Plan to contact four-year coaches during my first year", "Kept my film, results and grades up to date for the next step"])
    o += inp("jc_targets", "Junior college programs I'm considering") + inp("jc_next", "Four-year schools or levels I'd aim for after")
    o += f"<p class='meta'>Lesson 2 covers every level, including the NJCAA; {a(SL, 'My Sport Landscape')} shows your sport's levels and odds. Include junior colleges on your target list in Step 6 if this route fits.</p>"
    return o

def should():
    o = "<p>Before you decide, be honest about why, what you want and what it will cost you. Answer for yourself; it's private.</p><p class='tsub'>1 · Why am I thinking about transferring?</p>"
    o += ck("mo", ["Not enough playing time", "A coaching change", "Academic reasons", "Financial reasons", "Personal or family reasons", "The team's culture or fit", "Interest in a different division or level", "A different style of play", "Closer to home", "A better campus or social fit"])
    o += inp("mo_other", "Other reasons")
    o += radio("mo_talk", "Have I talked about my concerns with my coach or academic advisor?", ["Yes", "Not yet"]) + inp("mo_why", "If not, why not?")
    o += radio("mo_term", "Is this a short-term frustration or a long-term problem?", ["Short-term: a temporary challenge that could be resolved", "Long-term: a persistent problem affecting my experience"])
    o += "<p class='tsub'>2 · Where do I stand now?</p>"
    o += radio("cs_good", "Am I in good academic standing and on track with my degree?", ["Yes", "No", "Not sure"])
    o += radio("cs_elig", "Do I know my eligibility status and my sport's transfer window?", ["Yes", "No", "Need to check with compliance"])
    o += radio("cs_major", "Do I like my academic program?", ["Yes", "No, I want other options"])
    o += inp("cs_aid", "Aid or other benefits I could lose by leaving") + radio("cs_ask", "Have I talked with teammates, mentors or family?", ["Yes", "Not yet"])
    o += "<p class='tsub'>3 · What do I want from a new school?</p>" + ck("pr", ["A stronger academic program", "Better athletic opportunities", "More financial support", "A higher level of competition", "More playing time", "Better coaching or facilities", "A different style of play"])
    o += "<p class='tsub'>What am I willing to give up?</p>" + ck("gv", ["A smaller role or less aid at first", "Losing my current scholarship", "Credits that don't transfer, or a later graduation", "Rebuilding relationships with new teammates and coaches"])
    o += "<p class='tsub'>4 · Making an informed decision</p>"
    o += radio("dc_res", "Have I researched schools and confirmed they have a roster spot at my position?", ["Yes", "Not yet"])
    o += radio("dc_real", "Do I have a realistic picture of what transferring will take?", ["Yes", "Not yet"])
    o += ta("dc_stay", "If I stay, what's my plan to make it better?") + inp("dc_goal", "My ultimate goal in transferring")
    o += ta("dc_reflect", "Final reflection: do the benefits outweigh the challenges? What are my next steps?")
    o += "<p class='meta'>Struggling personally? Your campus counseling center is free and confidential, and talking to someone is a good step whatever you decide.</p>"
    return o

GROUPS = [("Reflect on my reasons", ["Wrote down why I want to transfer", "Know what I'm hoping to gain at a new school", "Listed the pros and cons of staying and of leaving"]),
 ("Academics", ["Checked my GPA and which credits will transfer", "Ordered my official transcript", "Reviewed the academic requirements at my target schools", "Know whether transferring will delay my graduation"]),
 ("Athletic rules", ["Know my sport's transfer window (it differs by sport and changes often)", "Understand my eligibility: academic eligibility and my five-year clock", "Told my coach before entering the portal", "Asked compliance to enter me in the portal, inside my window (NCAA)"]),
 ("Explore new schools", ["Researched schools that fit academically, athletically and personally", "Contacted coaches with a clear, respectful message", "Asked about roster spots at my position and aid", "Set up visits where possible"]),
 ("Paperwork", ["Met with my current school's compliance office", "Completed admission and transfer paperwork for my new school", "Registered with the NCAA or NAIA Eligibility Center if I was never certified (for example, coming from a junior college or the NAIA)"]),
 ("Money", ["Confirmed what aid the new school is offering, in writing", "Filed or updated my FAFSA and asked about grants", "Compared the cost of living, housing and meals"]),
 ("Support", ["Talked with my advisor, family and mentors", "Asked teammates or former transfers for advice", "Know the new environment will support my growth"]),
 ("Before I leave", ["Left on good terms with coaches and teammates", "Finished the semester strong: grades still matter", "Planned for housing, classes and training at my new school"])]
def checklist():
    o = "<p>Coach Stack's transfer checklist, updated to current rules.</p>"; n = 0
    for i, (t, items) in enumerate(GROUPS, 1):
        o += f"<p style='margin:12px 0 4px;font-weight:700'>{i}. {E(t)}</p>" + ck("tc", items, n); n += len(items)
    o += f"<p class='meta'>Write to coaches in the {a(LAB, 'Communication Lab')} and compare offers in the {a(DECISION, 'Decision Lab')}. Do your homework, trust your gut, and make the move that puts you in the best position on the field and in the classroom.</p>"
    return o

FAQ = [("The process", [
  ("What is the transfer portal?", "The NCAA's database that tells other schools you want to transfer. Once you're in it, coaches at other NCAA schools can contact you."),
  ("How do I get in?", "Ask your school's compliance office. In Division I, they must enter you within two business days."),
  ("When can I enter?", "In Division I, undergraduates must enter during their sport's window. Windows differ by sport and have changed every year (football now has one window, in early January). Ask compliance for your sport's dates. Graduate students have more flexibility."),
  ("Can coaches talk to me before I'm in the portal?", "Not about transferring, in the NCAA. The NAIA has no portal: the new school must notify your current school before any transfer talks."),
  ("Should I tell my coach first?", "Yes. It's respectful and keeps relationships intact, even when it's hard."),
  ("Do I need a release from my coach?", "Not in the NCAA. Once you're in the portal, schools can contact you.")]),
 ("Academics and eligibility", [
  ("Can I play right away?", "In Division I, yes, however many times you transfer, if you leave academically eligible and in good standing, enter during your window and meet progress-toward-degree rules at the new school. Divisions II and III, the NAIA and junior colleges have their own rules."),
  ("Will I lose a year?", "In NCAA Divisions I and II, you have five years to play up to five seasons, and the clock keeps running whether or not you transfer. A semester spent figuring things out still counts."),
  ("Will all my credits transfer?", "Not necessarily. Each college evaluates transcripts differently. Confirm with admissions and an academic advisor before you commit."),
  ("Can I transfer as a graduate student?", "Yes. With a degree and eligibility left, you can enroll as a full-time graduate student at a new school and compete.")]),
 ("Money and roster spots", [
  ("What happens to my scholarship?", "Your current athletic aid ends when you leave. A new school has to offer its own; nothing carries over."),
  ("Is a spot waiting for me?", "No. Entering the portal doesn't guarantee a new team, and your current school doesn't have to hold your spot. With roster limits at many Division I schools, spots are tighter. Talk to coaches before you decide, not after."),
  ("What about NIL and revenue sharing?", "Since the House settlement, many Division I schools pay athletes directly, and offers can include NIL or revenue sharing. Get every offer in writing, and have someone you trust read any contract before you sign. Existing NIL deals may be tied to your school or area.")]),
 ("Strategy and support", [
  ("Should I hire an advisor?", "Start with the people who are free and know the rules: your compliance office, academic advisor and coach. Be careful with paid services, and never pay anyone who promises you a spot or a deal."),
  ("What goes in my email to a new coach?", "A short introduction, your athletic and academic highlights, why you're transferring (honestly and respectfully), and a link to your film."),
  ("When's the best time?", "It depends on your sport's window and academic calendar. Do the thinking before the window opens, so you're not deciding in a rush.")])]
def faq():
    o = "<p>Coach Stack's FAQ, rewritten to the rules as of December 2026. Rules change often: confirm with your compliance office.</p>"
    for g, qs in FAQ:
        o += f"<p class='tsub'>{E(g)}</p>" + "".join(f"<p style='margin:8px 0 2px;font-weight:600'>{E(q)}</p><p style='margin:0 0 8px'>{E(ans)}</p>" for q, ans in qs)
    o += "<p class='tsub'>Final thoughts</p><ul><li>The transfer process is <b>your</b> journey: do your research, ask the right questions, and surround yourself with support.</li><li>Always put academic progress and eligibility first.</li><li>Trust your gut. The right school fits you athletically, academically and personally.</li></ul>"
    return o

TOOLS = [("Start here", "Read · 3 min", start), ("The junior college route", "For high school students", juco), ("Should I transfer?", "For college athletes · 15 min", should), ("Transfer checklist", "For college athletes", checklist), ("Transfer FAQ", "Read · 10 min", faq)]

def build():
    tk = "\n".join(blk(i, t, em, f(), i == 1) for i, (t, em, f) in enumerate(TOOLS, 1))
    page = open('/home/claude/lessons/lesson_template.html').read()
    cards = (common.toolcard("STEP 2", "Lesson 2 · Know the Landscape", "Every level of college sports, including junior colleges, and what's changing.", L2, "Open Lesson 2")
      + common.toolcard("FIRST YEAR", "Lesson 13 · Prepare for the Transition", "Your eligibility clock and your first-year support team.", L13, "Open Lesson 13")
      + common.toolcard("COMMUNICATION", "Communication Lab", "Write to coaches and keep your Communication Log.", LAB, "Open the Communication Lab")
      + common.toolcard("COMPARE OFFERS", "Decision Lab", "Net cost and a weighted comparison of your options.", DECISION, "Open the Decision Lab"))
    cfg = dict(PAGETITLE="Transfers & the Junior College Route · College Recruiting Readiness", KICKER="GUIDE · GOES WITH STEPS 2 AND 13", TITLE="Transfers & the Junior College Route",
      SUB="Know your options. Make the right move. The junior college path for high school students, and a guide for college athletes thinking about transferring.",
      FACTS="<li><b>For</b> High school students and college athletes</li><li><b>Goes with</b> Step 2 · Step 13</li><li><b>Ask</b> Your compliance office</li>",
      OVERVIEW_LEAD="", GOALS="", DONE_HEAD="", DONE="", ARTICLE_EYEBROW="", ARTICLE_TITLE="", ARTICLE="", VIDEO="", VIDEO_NAV="", AUDIO="", POD_EYEBROW="", POD_TITLE="", POD_LEAD="",
      SLIDES_TITLE="", NSLIDES="1", SLIDES=common.slides_html([dict(k="", t="", b="", n="")], ""), NOTES=json.dumps([""]), TRANSCRIPT="", LINES="[]",
      TK_TITLE="Transfer Toolkit", TK_COUNT=str(len(TOOLS)), TK_LEAD="Coach Stack's transfer guide, updated to current rules, plus the junior college route. What you type and tick saves in this browser only; nothing is sent anywhere.",
      TOOLKIT=tk, TKPDF="CRR_Transfers_and_Junior_College_Toolkit.pdf", TOOLS_EYEBROW="DIGITAL TOOLS", TOOLS_LEAD="Use these with this guide.", TOOLCARDS=cards,
      NEXT="<b>Back to:</b> Step 2, Know the Landscape, or Step 13, Prepare for the Transition.", FOOTER="College Recruiting Standard · College Recruiting Readiness · Transfers & the Junior College Route", KEY="crs:transfer:v1")
    for k, v in cfg.items(): page = page.replace("{{" + k + "}}", str(v))
    for k in re.findall(r"\{\{[A-Z_]+\}\}", page): page = page.replace(k, "")
    for sid in ("overview", "read", "listen", "slides"):
        page = page.replace(f'<section class="part" id="{sid}">', f'<section class="part" id="{sid}" hidden>', 1)
    page = re.sub(r'(<nav class="jump" aria-label="Lesson sections"><div class="wrap">\n)(.*?)(\n)', lambda m: m.group(1) + '<a href="#toolkit">Toolkit</a><a href="#tools">Digital tools</a>' + m.group(3), page, count=1, flags=re.S)
    os.makedirs('/home/claude/lessons/transfer', exist_ok=True)
    open('/home/claude/lessons/transfer/index.html', 'w').write(page)
    keys = re.findall(r"data-k='([^']+)'", page); assert len(keys) == len(set(keys))
    print("transfer", len(page), "keys", len(keys))
build()
