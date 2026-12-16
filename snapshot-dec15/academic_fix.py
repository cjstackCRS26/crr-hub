p = '/home/claude/academic/Academic.jsx'
s = open(p).read()


def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a))
    s = s.replace(a, b)


# header comment
r('''   Academic Edge — Four-Year Planner & NCAA Core Course GPA
   Rules current as of the January 2023 test-optional legislation.''',
  '''   Academic Edge — Four-Year Planner & NCAA Core Course GPA
   Level III · Pathways · Step 5 (CRR-L3-S05-R3)
   Rules checked November 2026 against NCAA Eligibility Center guidance.
   Saves on this device only.''')

# storage shim
r('''let SEQ = 0;''', '''/* Saves on this device only. Nothing a student enters leaves their browser. */
const store = {
  async get(k) {
    const v = window.localStorage.getItem(k);
    return v === null ? null : { value: v };
  },
  async set(k, v) { window.localStorage.setItem(k, v); },
  async del(k) { window.localStorage.removeItem(k); },
};

/* Fill each requirement with the student's best grades first, the way the
   Eligibility Center does: required English, math, science and social science
   from their own category; additional English/math/science from any leftover
   English, math or science; additional academic from any leftover core course.
   Courses past the requirement are left out, so they only count if they help. */
const BUCKETS = [
  { key: "eng", from: ["eng"] },
  { key: "math", from: ["math"] },
  { key: "sci", from: ["sci"] },
  { key: "soc", from: ["soc"] },
  { key: "add", from: ["eng", "math", "sci", "add"] },
  { key: "aca", from: ["eng", "math", "sci", "add", "soc", "aca"] },
];
function allocate(list, R, byGrade) {
  const pool = list.map((c) => ({ cat: c.cat, left: c.credit,
    pts: GRADES.find((g) => g.g === c.grade)?.p ?? 0 }));
  if (byGrade) pool.sort((a, b) => b.pts - a.pts);
  const filled = {}; let qp = 0, cr = 0;
  BUCKETS.forEach((b) => {
    let need = R[b.key]; filled[b.key] = 0;
    pool.forEach((c) => {
      if (need <= 0 || c.left <= 0 || !b.from.includes(c.cat)) return;
      const take = Math.min(need, c.left);
      c.left -= take; need -= take; filled[b.key] += take; qp += take * c.pts; cr += take;
    });
  });
  return { filled, qp, cr, total: Object.values(filled).reduce((a, v) => a + v, 0) };
}

let SEQ = 0;''')

r('const r = await window.storage.get(STORE);', 'const r = await store.get(STORE);')
r('try { await window.storage.set(STORE, JSON.stringify({ courses, track })); }',
  'try { await store.set(STORE, JSON.stringify({ courses, track })); }')

# grades: add Pass (lowest passing grade, D)
r('''  { g: "A", p: 4 }, { g: "B", p: 3 }, { g: "C", p: 2 }, { g: "D", p: 1 }, { g: "F", p: 0 },''',
  '''  { g: "A", p: 4 }, { g: "B", p: 3 }, { g: "C", p: 2 }, { g: "D", p: 1 }, { g: "F", p: 0 },
  { g: "P", p: 1 },''')

# replace GPA/units computation
start = s.index('  const coreGpa = useMemo(() => {')
end = s.index('  /* 10/7 rule')
s = s[:start] + '''  /* best-grades GPA: only the courses that fill the 16 count */
  const best = useMemo(() => allocate(graded, R, true), [graded, R]);
  const coreGpa = best.cr ? best.qp / best.cr : null;
  const usedCredits = best.cr;
  const gradedCredits = graded.reduce((a, c) => a + c.credit, 0);

  const allGpa = useMemo(() => {
    const g = courses.filter((c) => c.grade);
    const cr = g.reduce((a, c) => a + c.credit, 0);
    if (!cr) return null;
    const qp = g.reduce((a, c) => a + c.credit * (GRADES.find((x) => x.g === c.grade)?.p ?? 0), 0);
    return qp / cr;
  }, [courses]);

  /* units by requirement — taken and planned courses both count toward the 16 */
  const plan = useMemo(() => allocate(core, R, true), [core, R]);
  const effective = plan.filled;
  const totalCoreUnits = plan.total;

''' + s[end:]

# grade display in GPA summary label
r('''NCAA core GPA across {graded.reduce((a, c) => a + c.credit, 0)} graded core units''',
  '''NCAA core GPA from your best {usedCredits} graded core unit{usedCredits === 1 ? "" : "s"}
                {gradedCredits > usedCredits ? ` (${gradedCredits - usedCredits} more graded unit${gradedCredits - usedCredits === 1 ? "" : "s"} left out because they would lower it)` : ""}''')

r('''              Extra English, math, or science beyond the requirement rolls into the additional
              English/math/science category automatically, the way the Eligibility Center does it.''',
  '''              Extra courses roll into the additional categories automatically, the way the
              Eligibility Center does it: extra English, math or science fills additional
              English/math/science, and any extra core course fills additional academic. Only your
              best grades in the 16 count toward the GPA.''')

# rules text: weighting and pass/fail
r('''                Plus and minus grades do not change the value, and your school's weighted honors or AP
                bump does not carry over. That is the main reason a core GPA usually lands below the
                GPA on a report card.''',
  '''                Plus and minus grades do not change the value. Only your best grades in the
                required 16 count; extra core courses are used only if they raise the GPA. A Pass
                counts as your school's lowest passing grade, usually a D. Honors or AP weighting
                counts only if your high school has told the Eligibility Center it weights those
                courses. Ask your counselor. This planner does not add weighting, so for most
                students the real number is the same or a little higher.''')

# footer: copy + clear on gpa view; clear on plan
r('''          {view === "plan" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("gpa")}>
              See my core GPA
            </button>
          )}''',
  '''          {view === "plan" && (
            <>
              {courses.length > 0 && (
                <button type="button" className="btn gh"
                  style={confirmClear ? { color: FLAG, borderColor: FLAG } : undefined}
                  onBlur={() => setConfirmClear(false)}
                  onClick={() => {
                    if (!confirmClear) { setConfirmClear(true); return; }
                    setCourses([]); setConfirmClear(false); store.del(STORE).catch(() => {});
                  }}>{confirmClear ? "Tap again to clear" : "Clear plan"}</button>
              )}
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("gpa")}>
                See my core GPA
              </button>
            </>
          )}''')
r('''              <button type="button" className="btn gh" onClick={() => nav("rules")}>The rules</button>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("plan")}>
                Back to my plan
              </button>''',
  '''              <button type="button" className="btn gh" onClick={() => nav("rules")}>The rules</button>
              <button type="button" className="btn gh" onClick={copySummary}>
                {copied ? "Copied" : "Copy summary"}</button>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("plan")}>
                Back to my plan
              </button>''')

# state for confirm/copy + summary builder
r('''  const [storeOk, setStoreOk] = useState(true);''',
  '''  const [storeOk, setStoreOk] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showText, setShowText] = useState(false);''')

r('''  const nav = (v) =>''', '''  const summaryText = () => {
    const L = [];
    L.push("ACADEMIC EDGE · FOUR-YEAR PLAN AND NCAA CORE GPA");
    L.push("College Recruiting Readiness · Level III Pathways · Step 5");
    L.push("Planning worksheet only. The NCAA Eligibility Center certifies.");
    L.push("");
    L.push(`Planning for: ${track === "d1" ? "Division I" : "Division II"}`);
    L.push(`Core GPA (best grades): ${coreGpa === null ? "not enough graded courses yet" : coreGpa.toFixed(3)}`);
    L.push(`Status: ${status.label}`);
    L.push(`Core units counted (taken and planned): ${totalCoreUnits} of ${R.total}`);
    CATS.filter((c) => c.core).forEach((c) => L.push(`  ${c.short}: ${effective[c.key]} of ${R[c.key]}`));
    if (R.tenSeven) L.push(`10/7 so far: ${tenSeven.count} of 10 core, ${tenSeven.ems} of 7 in English, math or science`);
    L.push("");
    SEMS.forEach((sm) => {
      const list = semCourses(sm.i);
      if (!list.length) return;
      L.push(`${sm.yr} · ${sm.term}`);
      list.forEach((c) => L.push(`  ${c.title} · ${CAT[c.cat].short} · ${c.credit} · ${c.grade || "planned"}`));
    });
    return L.join("\\n");
  };
  const copySummary = () => {
    const t = summaryText();
    try {
      navigator.clipboard.writeText(t).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); },
        () => setShowText(true));
    } catch (e) { setShowText(true); }
  };

  const nav = (v) =>''')

# show plain text block at end of GPA view (fallback when clipboard blocked)
r('''            <div className="warn" style={{ marginTop: 16 }}>
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>This is a planning worksheet</p>''',
  '''            <p className="n" style={{ marginTop: 14 }}>
              Copy the summary into your dashboard notes or send it to your counselor. Then tick
              “Calculate your core-course GPA” and “Put a four-year plan on file” on Level III.
              {" "}<button type="button" className="mini" onClick={() => setShowText(!showText)}>
                {showText ? "Hide text" : "Show as text"}</button>
            </p>
            {showText && (
              <pre style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.5, lineHeight: 1.55,
                whiteSpace: "pre-wrap", background: "#fff", border: `1px solid ${LINE}`, borderRadius: 3,
                padding: 13, userSelect: "text" }}>{summaryText()}</pre>
            )}

            <div className="warn" style={{ marginTop: 16 }}>
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>This is a planning worksheet</p>''')

# header label
r('''          <span className="sb">Academic Edge</span>''',
  '''          <span className="sb">Level III · Step 5 · Academic Edge</span>''')

open(p, 'w').write(s)
print('ok')
