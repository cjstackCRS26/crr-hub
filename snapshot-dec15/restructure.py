p='Brand.jsx'; s=open(p).read()
def R(a,b,cnt=1):
    global s
    assert s.count(a)>=1, a[:70]
    s=s.replace(a,b,cnt)

R("""   Brand Builder · Level IV Identity & Presence · Step 8 Build Your Brand
   Your recruiting platform holds your profile. This builds what goes in it:
   a brand a coach remembers, said the same way everywhere.""",
"""   Athlete DNA · Level IV Identity & Presence · Step 8 Build Your Brand
   Recruiting readiness, not personal branding: can a student-athlete say
   who they are, what they value, what they bring to a program, and what
   they are looking for in their college experience?
   Four strands → the Athlete DNA Profile → used everywhere (bio, pitch, email).""")
R("     · saves on this device under crs:brand:v1","     · saves on this device under crs:dna:v1 (reads an older crs:brand:v1 once)")
R('const STORE = "crs:brand:v1", PROFILE','const STORE = "crs:dna:v1", OLD_STORE = "crs:brand:v1", PROFILE')
R('const TOOL = { id: "brand-builder", name: "Brand Builder", version: "1.0.0" };','const TOOL = { id: "athlete-dna", name: "Athlete DNA", version: "1.0.0" };')
R("const PLATFORMS =", """const VALUES = ["Competing", "Family", "Faith", "Academics", "Team culture", "Growth", "Service", "Independence", "Loyalty", "Balance", "Leadership", "Career preparation", "Community", "Having fun", "Respect", "Hard work"];
const FIT = [
  { key: "academic", label: "Academic", q: "In the classroom, I'm looking for…", ideas: ["My intended major", "Small classes", "Professors who know my name", "Academic support for athletes", "Strong career services", "A challenging program"] },
  { key: "athletic", label: "Athletic", q: "In my sport, I'm looking for…", ideas: ["A chance to compete early", "A coach who develops players", "The right level of competition", "A winning culture", "A clear role for me", "Good facilities and sports medicine"] },
  { key: "personal", label: "Personal", q: "In my life on campus, I'm looking for…", ideas: ["Close to home", "Far from home", "A small campus", "A big campus", "A faith community", "A diverse campus", "A team that feels like family"] },
  { key: "financial", label: "Financial", q: "With cost, I'm looking for…", ideas: ["Affordable for my family", "Graduating with little debt", "Athletic aid", "Academic or merit aid", "Need-based aid"] },
];
const Q_BANK = {
  academic: ["How do your players balance my intended major with the season?", "What academic support do your athletes use, and how often?"],
  athletic: ["Where do you see me fitting in, and what would my first year look like?", "How do you develop players from their first year to their last?"],
  personal: ["What is the team culture like off the field?", "What do your players do on a typical day off?"],
  financial: ["What does a typical aid package look like for a player in my situation?", "How do athletic and academic aid work together here?"],
};
const valueQ = (v) => `How does your program show that it values ${String(v).toLowerCase()}?`;

const PLATFORMS =""")

R("""  tab: "start", words3: ["", "", ""],""","""  tab: "start", words3: ["", "", ""], values: [], looking: { academic: { picks: [], text: "" }, athletic: { picks: [], text: "" }, personal: { picks: [], text: "" }, financial: { picks: [], text: "" } }, questions: [], qDraft: "",""")
R("""    const saved = ls.get(STORE);
    if (saved) return { ...blank(), ...saved };""","""    const saved = ls.get(STORE) || ls.get(OLD_STORE);
    const OLD_TABS = { words: "who", story: "who", pillars: "bring" };
    if (saved) { const m = { ...blank(), ...saved }; m.tab = OLD_TABS[m.tab] || m.tab; m.looking = { ...blank().looking, ...(saved.looking || {}) }; return m; }""")

R("  const standoutCliches = clicheHits(d.standout);","""  const standoutCliches = clicheHits(d.standout);
  const values = d.values.filter((v) => clean(v.v));
  const valuesDone = values.length >= 3 && values.every((v) => words(v.why) >= 4);
  const lookArea = (k) => [...d.looking[k].picks, clean(d.looking[k].text)].filter(Boolean);
  const lookingDone = FIT.every((f) => lookArea(f.key).length > 0) && d.questions.filter((q) => clean(q)).length >= 3;
  const lookSentence = (k) => { const a = lookArea(k).map((x) => lower1(noDot(x))); return a.length ? andJoin(a) : ""; };
  const qSuggest = useMemo(() => { const out = []; values.slice(0, 2).forEach((v) => out.push(valueQ(v.v))); FIT.forEach((f) => { if (lookArea(f.key).length) out.push(...Q_BANK[f.key]); }); return [...new Set(out)]; }, [d.values, d.looking]);""")

R("""      `I'd love to know what you look for in a ${lower1(pos) || "player"} for your program.`,""","""      d.questions.filter((q) => clean(q))[0] ? `I'd love to ask you: ${clean(d.questions.filter((q) => clean(q))[0])}` : `I'd love to know what you look for in a ${lower1(pos) || "player"} for your program.`,""")
R("""      d.why ? endDot(d.why) : "",
    ].filter(Boolean).join(" ");
    let social""","""      d.why ? endDot(d.why) : "",
      lookSentence("athletic") || lookSentence("academic") ? `I'm looking for a program with ${[lookSentence("athletic"), lookSentence("academic")].filter(Boolean).join(", and ")}.` : "",
    ].filter(Boolean).join(" ");
    let social""")
R("}, [d.identity, d.why, d.standout, d.words3, d.pillars, first, name, pos, sport, grad, school]);","}, [d.identity, d.why, d.standout, d.words3, d.pillars, d.questions, d.looking, first, name, pos, sport, grad, school]);")

R("  const brandReady = w3.length === 3 && proven.length >= 3 && words(d.identity) >= 10 && words(d.why) >= 6 && words(d.standout) >= 6;",
"""  const whoDone = w3.length === 3 && words(d.identity) >= 10 && words(d.why) >= 6;
  const bringDone = proven.length >= 3 && words(d.standout) >= 6;
  const brandReady = whoDone && valuesDone && bringDone && lookingDone;""")
R("status: { complete: brandReady && status.assets && status.social && status.pitch, brandReady,","status: { complete: brandReady && status.assets && status.social && status.pitch, dnaComplete: brandReady, strands: { who: whoDone, values: valuesDone, bring: bringDone, looking: lookingDone },")
R("data: { words: d.words3, pillars: d.pillars,","data: { words: d.words3, values: d.values, looking: d.looking, questions: d.questions, pillars: d.pillars,")
R("""    `Three words: ${w3.join(", ")}`,""","""    `Athlete DNA: ${brandReady ? "all four strands complete" : "in progress"}`,
    `Three words: ${w3.join(", ")}`,
    `Values: ${values.map((v) => v.v).join(", ")}`,
    ...FIT.filter((f) => lookArea(f.key).length).map((f) => `Looking for (${f.label.toLowerCase()}): ${lookArea(f.key).join(", ")}`),""")

R('if (r.schema !== "crr.record/v1" || r.tool?.id !== TOOL.id) throw new Error("x");\n      const x = r.data || {};\n      const ed','if (r.schema !== "crr.record/v1" || !["athlete-dna", "brand-builder"].includes(r.tool?.id)) throw new Error("x");\n      const x = r.data || {};\n      const ed')
R('setD({ ...blank(), tab: "words", words3: x.words || ["", "", ""],','setD({ ...blank(), tab: "who", words3: x.words || ["", "", ""], values: x.values || [], looking: { ...blank().looking, ...(x.looking || {}) }, questions: x.questions || [],')
R("That isn’t a Brand Builder record.","That isn’t an Athlete DNA record.")
R("const filename = `brand-builder-${todayISO()}.json`","const filename = `athlete-dna-${todayISO()}.json`")

R("""  const TABS = [["start", "Start"], ["words", "Words"], ["pillars", "Pillars"], ["story", "Story"], ["use", "Use it"], ["check", "Check"], ["record", "Record"]];
  const tabDone = { words: w3.length === 3, pillars: proven.length >= 3, story: words(d.identity) >= 10 && words(d.why) >= 6 && words(d.standout) >= 6, use: status.pitch, check: status.assets && status.social };
  const nextOf = { start: "words", words: "pillars", pillars: "story", story: "use", use: "check", check: "record" };
  const nextLabel = { start: "Start building", words: "Next: pillars", pillars: "Next: your story", story: "Next: use it", use: "Next: check it", check: "See your record" };""",
"""  const TABS = [["start", "Start"], ["who", "Who I am"], ["values", "Values"], ["bring", "What I bring"], ["looking", "Looking for"], ["profile", "DNA Profile"], ["use", "Use it"], ["check", "Check"], ["record", "Record"]];
  const tabDone = { who: whoDone, values: valuesDone, bring: bringDone, looking: lookingDone, profile: brandReady, use: status.pitch, check: status.assets && status.social };
  const nextOf = { start: "who", who: "values", values: "bring", bring: "looking", looking: "profile", profile: "use", use: "check", check: "record" };
  const nextLabel = { start: "Start my Athlete DNA", who: "Next: what I value", values: "Next: what I bring", bring: "Next: what I'm looking for", looking: "See my DNA Profile", profile: "Next: use it", use: "Next: check it", check: "See your record" };
  const moveValue = (i, dir) => up((p) => { const a = [...p.values]; const j = i + dir; if (j < 0 || j >= a.length) return {}; [a[i], a[j]] = [a[j], a[i]]; return { values: a }; });
  const toggleValue = (v) => up((p) => (p.values.some((x) => x.v === v) ? { values: p.values.filter((x) => x.v !== v) } : p.values.length >= 5 ? {} : { values: [...p.values, { v, why: "" }] }));
  const setLook = (k, patch) => up((p) => ({ looking: { ...p.looking, [k]: { ...p.looking[k], ...patch } } }));
  const toggleQ = (q) => up((p) => (p.questions.includes(q) ? { questions: p.questions.filter((x) => x !== q) } : p.questions.length >= 3 ? {} : { questions: [...p.questions, q] }));
  const strandBox = (n, title, done, body) => (
    <div className="strand" style={{ borderLeftColor: done ? GOLD : LINE }}>
      <p className="sk">{n} · {title}</p>{body}
    </div>
  );""")

R("""          <h1 className="t">Your brand is what coaches say about you when you're not in the room.</h1>
          <p className="lead">FieldLevel, SportsRecruits, NCSA, Hudl: your profile already lives somewhere. This tool builds what goes in it. You'll find three words that describe you, prove three strengths, and say it all the same way everywhere a coach might look.</p>""",
"""          <h1 className="t">Athlete DNA</h1>
          <p className="lead">Recruiting ready means you can tell any coach who you are, what you value, what you bring to their program, and what you're looking for in college. Your profile on FieldLevel, SportsRecruits, NCSA or Hudl holds your stats. Your Athlete DNA is everything that makes those stats yours.</p>""")
R("""{[["1", "Words", "Three words that describe who you are."], ["2", "Pillars", "Three strengths you can prove, with the game, season or moment."], ["3", "Story", "Your identity statement, your why, and what sets you apart."], ["4", "Use it", "A platform bio, a 30-second pitch, a coach email paragraph and a social bio, written for you."], ["5", "Check", "Every profile says the same thing, your social media is clean, and your video shows your pillars."]]""",
"""{[["1", "Who I am", "Three words, your identity statement and your why."], ["2", "What I value", "The three to five things that matter most to you, in order."], ["3", "What I bring", "Three strengths you can prove, and what sets you apart."], ["4", "What I'm looking for", "What you want academically, athletically, personally and financially, and the questions you'll ask every coach."], ["→", "Your DNA Profile", "One page with all four strands. Then a bio, a 30-second pitch and a coach email, written from it."]]""")
R("Your strengths, identity statement and why will be ready to use.","Your strengths, traits, identity statement and why will be ready to use.")

a=s.index('        {/* ======================= WORDS ======================= */}')
b=s.index('        {/* ======================= USE IT ======================= */}')
old=s[a:b]
def body(tag):
    st=old.index('{d.tab === "%s" && <>'%tag); en=old.index('</>}', st)
    return old[st+len('{d.tab === "%s" && <>'%tag):en]
words_body=body("words"); pillars_body=body("pillars"); story_body=body("story")
cards=story_body.split('<div className="card">')
idcard='<div className="card">'+cards[1]; whycard='<div className="card">'+cards[2]; socard='<div className="card">'+cards[3]
words_body=words_body.replace('<h1 className="t">Three words</h1>','<p className="kick">Strand 1 of 4</p><h1 className="t">Who I am</h1>').replace(" Your pillars come next.","")
pillars_body=pillars_body.replace('<h1 className="t">Three pillars</h1>','<p className="kick">Strand 3 of 4</p><h1 className="t">What I bring</h1>')
new = open('sections.jsx').read()
new = new.replace("@@WORDS@@", words_body).replace("@@ID@@", idcard.rstrip()).replace("@@WHY@@", whycard.rstrip()).replace("@@PILLARS@@", pillars_body).replace("@@SO@@", socard.rstrip())
s=s[:a]+new+s[b:]

R("""<p>{pillars.map((p) => clean(p.label)).join("  ·  ")}</p></div>}""","""<p>{pillars.map((p) => clean(p.label)).join("  ·  ")}</p>{values.length > 0 && <p style={{ marginTop: 6, color: GOLD_LT, fontSize: 12.5 }}>Values: {values.map((v) => v.v).join(" · ")}</p>}</div>}""")
R("""Still to do: {[w3.length < 3 && "three words", proven.length < 3 && `${3 - proven.length} proven pillar${3 - proven.length === 1 ? "" : "s"}`, words(d.identity) < 10 && "identity statement", words(d.why) < 6 && "your why", words(d.standout) < 6 && "what makes you different"].filter(Boolean).join(", ")}.""",
"""Still to do: {[!whoDone && "Who I am", !valuesDone && "What I value", !bringDone && "What I bring", !lookingDone && "What I'm looking for"].filter(Boolean).join(", ")}.""")
R("These get better as you finish your words, pillars and story.","These are written from your Athlete DNA and get better as you finish it.")
R("Written from your brand. Edit any of them.","Written from your Athlete DNA. Edit any of them.")
R("you can always rebuild one from your brand.","you can always rebuild one from your DNA.")
s=s.replace("Rebuild from my brand","Rebuild from my DNA")
R("Your brand lives on this device.","Your Athlete DNA lives on this device.")
R("This erases your brand from this device.","This erases your Athlete DNA from this device.")
R("Already built your brand on another device?","Already built your Athlete DNA on another device?")
R("""<br />Brand Builder</span>""","""<br />Athlete DNA</span>""")
R("Your brand is loaded on this device.","Your Athlete DNA is loaded on this device.")
R("A brand only works if it's the same everywhere.","Your DNA only works if it says the same thing everywhere.")
R('["bio", "Bio pasted from this tool", "Bio"]','["bio", "Bio pasted from your Athlete DNA", "Bio"]')
R('"My bio matches my brand"','"My bio matches my Athlete DNA"')
R("        @media (max-width:430px){h1.t{font-size:22px;}}", open('css.txt').read())
open(p,'w').write(s)
print("ok")
