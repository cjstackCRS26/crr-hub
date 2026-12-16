"""Paying for College: a toolkit-only guide that goes with Step 12 (Coach Stack's Financial Aid Tool Kit, reviewed Dec 2026).
Uses the lesson template, with the lesson-only sections hidden, so saving, printing and styling match the lessons."""
import html, json, re, common
E = html.escape
DASH = common.DASH
DECISION = "https://claude.ai/artifact/Enbwo2xDVketPbinD7Bhic"
SCHOLAR = "https://claude.ai/artifact/36RswEhBFv4fagzXxmLhZu"
L12 = "https://claude.ai/artifact/8hCeKDKn2q4Z19NDWhLkyA"
CARD = "border:1px solid #D5DBE5;border-radius:6px;padding:10px 12px;margin:0 0 10px;background:#fff"

def ck(prefix, items): return "".join(f"<label class='ck'><input type='checkbox' data-k='{prefix}{i}'> <span style='font-weight:400'>{E(t)}</span></label>" for i, t in enumerate(items))
def card(title, items, sub=""):
    return f"<div style='{CARD}'><b>{E(title)}</b>" + (f"<p style='margin:4px 0 6px;color:#5C6B82'>{E(sub)}</p>" if sub else "") + "<ul style='margin:6px 0 0;padding-left:20px'>" + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>"

# 1 Start here
def start():
    return ("<p>The cost of college is one of the biggest factors in your decision. This guide walks you and your family through the kinds of aid, the FAFSA and CSS Profile, a year-by-year checklist, scholarship essays and a first-year budget.</p>"
      "<ul><li><b>Start early.</b> The earlier you begin, the more options you have.</li><li><b>Get organized.</b> Track deadlines, documents and steps.</li><li><b>Apply widely.</b> Small scholarships add up.</li><li><b>Ask questions.</b> Financial aid offices and scholarship sponsors expect them.</li></ul>"
      f"<p>Compare offers in Lesson 12's net cost worksheet and the <a href='{DECISION}' target='_blank' rel='noopener noreferrer'>Decision Lab</a>. Track scholarships in the <a href='{SCHOLAR}' target='_blank' rel='noopener noreferrer'>Scholarship Finder</a>.</p>"
      "<p class='meta'>Rules and dates were checked in December 2026. Financial aid changes often: confirm with each school and StudentAid.gov every year. Nothing here is sent anywhere; your answers save in this browser only.</p>")

# 2 Types of aid
def types():
    o = "<p>Free money first (grants and scholarships), earned money next (work-study), borrowed money last (loans).</p>"
    o += card("1. Need-based aid", ["<b>Federal Pell Grant:</b> for undergraduates with significant financial need. The maximum is $7,395 for 2026–27. You don't pay it back.",
        "<b>FSEOG and Federal Work-Study:</b> for students with the most need, given by each college while funds last. Both are under budget pressure, so don't count on them every year.",
        "<b>TEACH Grant:</b> for students planning to teach in high-need fields, with a service requirement.",
        "<b>State grants:</b> most states have grants for residents, especially at in-state colleges.",
        "<b>College need-based aid:</b> grants and tuition discounts from the college itself, based on the FAFSA or CSS Profile."],
        "Based on your family's finances, from the FAFSA and sometimes the CSS Profile.")
    o += card("2. Merit-based aid", ["<b>Academic scholarships:</b> for grades, courses and achievement, from colleges, states and organizations.",
        "<b>Athletic aid:</b> from NCAA Division I and II, NAIA and junior college programs, full or partial. Division III gives no athletic aid. Many Division I schools now use roster limits, which changes how aid is spread.",
        "<b>Talent and special-interest scholarships:</b> art, music, STEM, service and more. Some need a portfolio or audition."],
        "Based on what you've achieved, not on need.")
    o += card("3. Private scholarships", ["<b>Community and local:</b> foundations, businesses, service clubs, booster clubs. Your best odds.",
        "<b>Corporate and national:</b> from companies and national foundations.",
        "<b>Background-based:</b> for first-generation students, military families, students with disabilities and other groups."],
        "From organizations outside the college. Start in the Scholarship Finder.")
    o += card("4. Student loans (must be repaid)", ["<b>Direct Subsidized:</b> the government pays the interest while you're in school (for students with need).",
        "<b>Direct Unsubsidized:</b> interest starts right away.",
        "<b>Parent PLUS:</b> loans to parents of dependent students. New Parent PLUS loans are now capped at $20,000 a year and $65,000 in total per student.",
        "<b>Private loans:</b> from banks and lenders, usually need a credit check or co-signer, and often cost more.",
        "<b>Tip:</b> use federal aid before any private loan, and borrow only what you need."])
    o += card("5. Work-study and jobs", ["<b>Federal Work-Study:</b> part-time campus jobs for students with need (you say you're interested on the FAFSA).",
        "<b>Part-time jobs:</b> plan around practice and travel. Ask your coach what's realistic in season."])
    o += "<p class='tsub'>Which could fit my family?</p>" + ck("ty", ["Need-based grants (file the FAFSA to find out)", "Academic merit scholarships", "Athletic aid at the level I'm targeting", "Local and private scholarships", "Work-study or a part-time job", "Loans, as a last step"])
    return o

# 3 FAFSA
def fafsa():
    o = ("<p>The <b>FAFSA</b> (Free Application for Federal Student Aid) unlocks federal grants, loans and work-study, and most states and colleges use it for their own aid, athletes included. It's free, and you file it again every year of college.</p>"
      "<p class='tsub'>When</p><ul><li><b>Opens:</b> by October 1 each year, by law. The 2027–28 form opened in late September 2026, the earliest ever.</li><li><b>Deadlines:</b> each state and college sets its own, often early, and some aid is first come, first served. File as soon as you can.</li><li><b>Federal deadline:</b> June 30 at the end of the school year, but don't wait for it.</li></ul>"
      "<p class='tsub'>What you'll need</p><ul><li>A StudentAid.gov account for the student and for each parent who has to provide information (the FAFSA calls them “contributors”)</li><li>Social Security numbers</li><li>Your family's federal tax return from two years before (the FAFSA can pull most of it straight from the IRS, with your consent)</li><li>Bank balances and investments (not retirement accounts)</li><li>The list of colleges to send it to</li></ul>"
      "<p class='tsub'>Step by step</p>")
    o += ck("fa", ["Student and each contributor created a StudentAid.gov account", "Started the FAFSA and invited contributors", "Each contributor entered their information and gave consent to pull tax data", "Listed every college I'm considering", "Signed and submitted", "Checked my FAFSA Submission Summary for mistakes, and fixed any", "Watched for each college's aid offer"])
    o += "<label>Date filed<input type='date' data-k='fa_date'></label><label>My state's and colleges' FAFSA deadlines<textarea data-k='fa_deadlines'></textarea></label>"
    o += f"<p class='meta'>Lesson 12's FAFSA plan has the same steps and ticks milestone S12-M1. <a href='https://studentaid.gov/h/apply-for-aid/fafsa' target='_blank' rel='noopener noreferrer'>Open the FAFSA at StudentAid.gov →</a></p>"
    return o

# 4 CSS Profile
def css():
    o = ("<p>The <b>CSS Profile</b> is a second aid application from the College Board, used by about 250 colleges, mostly private, to award their own grants. It asks for more detail than the FAFSA (for example, home equity and business income). Only file it for colleges that ask for it.</p>"
      "<ul><li><b>Opens:</b> October 1 each year.</li><li><b>Deadlines:</b> set by each college, often near its admission deadline.</li><li><b>Cost:</b> $25 for the first college and $16 for each one after. Fee waivers are automatic for many families who qualify.</li><li><b>Account:</b> the same College Board account used for the SAT.</li></ul>")
    o += ck("cs", ["Checked which of my colleges require the CSS Profile", "Gathered tax returns, bank and investment records, and home or business information if it applies", "Created my account at cssprofile.collegeboard.org and listed the colleges", "Submitted, and checked each college for extra documents"])
    o += "<label>Colleges on my list that need it, and their deadlines<textarea data-k='cs_list'></textarea></label>"
    o += "<p class='meta'><a href='https://cssprofile.collegeboard.org/' target='_blank' rel='noopener noreferrer'>Open the CSS Profile →</a></p>"
    return o

# 5 Checklist
STEPS = [("Understand your college costs", ["Look up tuition, fees, housing and meals at each school", "Run each college's net price calculator", "Add books, travel and personal costs"]),
 ("Complete the FAFSA", ["File as soon as it opens in the fall of senior year (Tool 3)"]),
 ("Complete the CSS Profile, if a college asks", ["Tool 4"]),
 ("Research and apply for scholarships", ["Get your counselor's local list", "Use the Scholarship Finder and start with local sources", "Track every deadline and requirement"]),
 ("Explore state and college aid", ["Check your state's higher education agency (in Maryland, MHEC) and its deadlines", "Ask each college about its own scholarships and grants"]),
 ("Compare your aid offers", ["Compare grants, scholarships, work-study and loans side by side", "Focus on net cost: what you'd pay after grants and scholarships", "Call financial aid offices with questions"]),
 ("Consider work-study and jobs", ["See whether Federal Work-Study is offered", "Find work that fits around your sport"]),
 ("Understand student loans", ["Compare federal and private loans, rates and repayment", "Borrow only what you need"]),
 ("Accept and finalize your aid", ["Accept or decline each part of your aid in the college's portal", "If you take federal loans, complete entrance counseling and sign the Master Promissory Note", "Plan how loans will be repaid after college"]),
 ("Keep applying every year", ["File the FAFSA again each year", "Check which scholarships renew and which you must reapply for", "Keep looking for new scholarships through college"])]
def checklist():
    o = "<p>Coach Stack's ten steps, from your first cost estimate to your last year of college.</p>"; n = 0
    for i, (t, items) in enumerate(STEPS, 1):
        o += f"<p style='margin:12px 0 4px;font-weight:700'>{i}. {E(t)}</p>"
        for it in items:
            o += f"<label class='ck'><input type='checkbox' data-k='cl{n}'> <span style='font-weight:400'>{E(it)}</span></label>"; n += 1
    return o

# 6 Essays
PROMPTS = [("Personal background and identity", ["Tell us about yourself. What makes you unique?", "Describe your background and how it has shaped you."], "Share a real story that shows your values, experiences and goals."),
 ("Career goals and education", ["What are your academic and career goals, and how will this scholarship help?", "Where do you see yourself in 5–10 years?"], "Be specific. Connect your goals to what you care about."),
 ("Leadership and activities", ["Describe a leadership role and how it changed you.", "How have you made an impact in your school or community?"], "Use real examples of initiative, problem-solving and teamwork."),
 ("Overcoming a challenge", ["Describe a challenge you faced and how you handled it.", "What did a hard time teach you?"], "Focus on resilience and growth. Share only what you're comfortable sharing."),
 ("Community service", ["What does service mean to you?", "Describe a service experience that stayed with you."], "Show the skills and values you gained."),
 ("Why you deserve it", ["What sets you apart from other applicants?", "How will you use this scholarship to make a difference?"], "Avoid generic answers. Show your achievements and dedication."),
 ("Role models and inspiration", ["Who inspires you most, and why?", "What book, person or experience has shaped you most?"], "Pick something that really matters to you, and explain its impact."),
 ("Creative prompts", ["If you could have dinner with anyone, who would it be and why?", "If you could solve one world problem, which would it be?"], "Be creative, but tie it back to your values and goals.")]
def essays():
    o = "<p>Prompts change, but the themes repeat. Draft a short answer for each theme now, and you'll have a head start on almost any application. Your identity statement (Step 3) and your ID360 story (Step 8) are good starting points.</p>"
    for i, (t, qs, tip) in enumerate(PROMPTS):
        o += f"<p class='tsub'>{i+1}. {E(t)}</p><p class='meta'>{' · '.join(E(q) for q in qs)}</p><label>My draft or notes<textarea data-k='es{i}'></textarea></label><p class='meta'>Tip: {E(tip)}</p>"
    o += "<p class='tsub'>Writing tips</p><ul><li><b>Answer the prompt.</b> Read it twice, and answer every part.</li><li><b>Tell a story</b> instead of listing achievements.</li><li><b>Show, don't just tell:</b> specific moments beat general statements.</li><li><b>Be yourself.</b> Write in your own voice.</li><li><b>Stay within the word limit.</b></li><li><b>Proofread</b>, and ask someone you trust to read it.</li></ul>"
    return o

# 7 Budget
INC = [("in_fam", "Family support"), ("in_job", "Job or work-study"), ("in_refund", "Aid left over after tuition and housing, per month"), ("in_other", "Other")]
EXP = [("ex_phone", "Phone"), ("ex_food", "Food beyond the meal plan"), ("ex_travel", "Travel home"), ("ex_personal", "Personal items and laundry"), ("ex_books", "Books and supplies (spread over the month)"), ("ex_fun", "Fun and going out"), ("ex_subs", "Subscriptions"), ("ex_other", "Other")]
def budget():
    o = "<p>A simple monthly plan for your first year, after tuition, housing and the meal plan are covered. Fill it in with your family before you leave.</p>"
    o += "<p class='tsub'>Money coming in each month</p>" + "".join(f"<label>{E(n)}<input data-k='{k}' inputmode='decimal'></label>" for k, n in INC)
    o += "<p class='tsub'>Money going out each month</p>" + "".join(f"<label>{E(n)}<input data-k='{k}' inputmode='decimal'></label>" for k, n in EXP)
    o += "<p style='margin:10px 0;font-weight:700' id='bud_out'></p>"
    o += "<ul><li>Most athletes have little time for a job in season: plan around that.</li><li>Ask whether your team provides gear, travel meals or extra food, so you don't budget for what's covered.</li><li>Check your balance every week, and adjust after the first month.</li></ul>"
    o += ("<script>(function(){const k=" + json.dumps([k for k, _ in INC]) + ",x=" + json.dumps([k for k, _ in EXP]) + ";const v=(id)=>{const e=document.querySelector(`[data-k=\"${id}\"]`);const n=parseFloat(String(e&&e.value||'').replace(/[^0-9.]/g,''));return isNaN(n)?0:n;};"
          "const f=()=>{const a=k.reduce((s,i)=>s+v(i),0),b=x.reduce((s,i)=>s+v(i),0),d=a-b;const o=document.getElementById('bud_out');if(!a&&!b){o.textContent='';return;}o.textContent=`In: $${a.toLocaleString()} · Out: $${b.toLocaleString()} · ${d>=0?'Left over':'Short'}: $${Math.abs(d).toLocaleString()} a month`;o.style.color=d>=0?'#1F7A4D':'#8C3A3A';};"
          "document.querySelectorAll([...k,...x].map((i)=>`[data-k=\"${i}\"]`).join(',')).forEach((e)=>e.addEventListener('input',f));setTimeout(f,50);})();</script>")
    return o

def blk(n, t, em, inner, open_=False):
    return f"<details class='tool'{' open' if open_ else ''}><summary><span>{n}</span>{t} <em>{em}</em></summary><div class='tb'>{inner}</div></details>"

TOOLS = [("Start here", "Read · 3 min", start()), ("Types of financial aid", "Read · 10 min", types()), ("The FAFSA, step by step", "Senior fall · 30 min", fafsa()),
 ("The CSS Profile", "If a college asks", css()), ("Financial aid checklist", "Junior year through college", checklist()), ("Scholarship essay prompts", "Draft · 15 min a theme", essays()), ("First-year budget", "Summer before college · 20 min", budget())]
TOOLKIT = "\n".join(blk(i, t, em, inner, i == 1) for i, (t, em, inner) in enumerate(TOOLS, 1))

def build():
    page = open('/home/claude/lessons/lesson_template.html').read()
    cfg = dict(PAGETITLE="Paying for College · Financial Aid Guide · College Recruiting Readiness", KICKER="FINANCIAL AID GUIDE · GOES WITH STEP 12", TITLE="Paying for College",
      SUB="Know your options. Fund your future. Aid types, the FAFSA and CSS Profile, a checklist, scholarship essays and a first-year budget.",
      FACTS="<li><b>When</b> Junior year through college</li><li><b>Goes with</b> Step 12 · Weigh Your Options</li><li><b>Tools</b> Scholarship Finder · Decision Lab</li>",
      OVERVIEW_LEAD="", GOALS="", DONE_HEAD="", DONE="", ARTICLE_EYEBROW="", ARTICLE_TITLE="", ARTICLE="", VIDEO="", VIDEO_NAV="", AUDIO="", POD_EYEBROW="", POD_TITLE="", POD_LEAD="",
      SLIDES_TITLE="", NSLIDES="1", SLIDES=common.slides_html([dict(k="", t="", b="", n="")], ""), NOTES=json.dumps([""]), TRANSCRIPT="", LINES="[]",
      TK_TITLE="Financial Aid Toolkit", TK_COUNT=str(len(TOOLS)), TK_LEAD="Coach Stack's guide to paying for college, for students and families. What you type and tick saves in this browser only; nothing is sent anywhere.",
      TOOLKIT=TOOLKIT, TKPDF="CRR_Paying_for_College_Financial_Aid_Toolkit.pdf",
      TOOLS_EYEBROW="DIGITAL TOOLS", TOOLS_LEAD="Use these with this guide.",
      TOOLCARDS=common.toolcard("SCHOLARSHIPS", "Scholarship Finder", "Local, state, college and national sources, a tracker and a scam check.", SCHOLAR, "Open the Scholarship Finder")
        + common.toolcard("COMPARE OFFERS", "Decision Lab", "Net cost and a weighted comparison for up to five finalists.", DECISION, "Open the Decision Lab")
        + common.toolcard("STEP 12", "Lesson 12 · Weigh Your Options", "The lesson this guide goes with: offers, net cost, commitments and the decision.", L12, "Open Lesson 12"),
      NEXT="<b>Back to:</b> Step 12, Weigh Your Options &amp; Select Best Fit.", FOOTER="College Recruiting Standard · College Recruiting Readiness · Financial Aid Guide", KEY="crs:finaid:v1")
    for k, v in cfg.items(): page = page.replace("{{" + k + "}}", str(v))
    left = re.findall(r"\{\{[A-Z_]+\}\}", page)
    for k in left: page = page.replace(k, "")
    # hide the lesson-only parts and trim the section nav
    for sid in ("overview", "read", "listen", "slides"):
        page = page.replace(f'<section class="part" id="{sid}">', f'<section class="part" id="{sid}" hidden>', 1)
    page = re.sub(r'(<nav class="jump" aria-label="Lesson sections"><div class="wrap">\n)(.*?)(\n)', lambda m: m.group(1) + '<a href="#toolkit">Toolkit</a><a href="#tools">Digital tools</a>' + m.group(3), page, count=1, flags=re.S)
    import os; os.makedirs('/home/claude/lessons/finaid', exist_ok=True)
    open('/home/claude/lessons/finaid/index.html', 'w').write(page); print(len(page), "left:", left)

build()
