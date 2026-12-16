import React, { useState, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Goal Stack Planner — pyramid goal setting for student-athletes
   Reference implementation for CCR platform integration
   Layer 1: Primary goal  ·  Layer 2: Milestones  ·  Layer 3: Habits
   ============================================================ */

const NAVY = "#0F2440";
const NAVY_MID = "#1B3B6F";
const GOLD = "#C08A2E";
const GOLD_LT = "#E6C46A";
const PAPER = "#EEF1F6";
const LINE = "#D3DAE5";
const INK = "#0F2440";
const MUTE = "#5C6B82";
const GREEN = "#1F7A4D";
const FLAG = "#8C3A3A";

/* ---------- The four coverage domains ---------- */
const DOMAINS = {
  athletic: { label: "Athletic development", color: GOLD, short: "Athletic" },
  academic: { label: "Academic and eligibility", color: "#2E6E7E", short: "Academic" },
  exposure: { label: "Exposure and communication", color: NAVY_MID, short: "Exposure" },
  readiness: { label: "Personal and financial readiness", color: "#5B4B7A", short: "Readiness" },
};
const DOMAIN_KEYS = Object.keys(DOMAINS);

/* ---------- Primary goal categories ---------- */
const GOAL_CATEGORIES = [
  {
    key: "compete",
    label: "Compete in college athletics",
    note: "Every level is a real outcome. This tool does not rank them.",
    options: [
      "Compete at an NCAA Division I program",
      "Compete at an NCAA Division II program",
      "Compete at an NCAA Division III program",
      "Compete at an NAIA program",
      "Compete at a junior college program",
      "Walk on at a four-year program",
      "Compete at the club or intramural level",
    ],
  },
  {
    key: "academic",
    label: "Academic and admission goals",
    note: "",
    options: [
      "Be admitted to a four-year college",
      "Earn an academic scholarship",
      "Graduate with a specific GPA",
      "Be admitted to a specific major or program",
      "Complete a certification or CTE pathway",
    ],
  },
  {
    key: "career",
    label: "Career and pathway goals",
    note: "",
    options: [
      "Enter a specific career field",
      "Complete an apprenticeship or trade pathway",
      "Enlist in a branch of military service",
      "Start postsecondary training after graduation",
    ],
  },
];

/* ---------- Milestone suggestions by domain ---------- */
const MILESTONE_BANK = {
  athletic: [
    "Earn a varsity starting role",
    "Reach a measurable performance benchmark in my event or position",
    "Complete a full off-season strength program",
    "Add a second position or event to my game",
    "Compete for a club or travel team",
    "Stay injury-free through a full season",
  ],
  academic: [
    "Raise my GPA to the level my target programs expect",
    "Complete every NCAA or NAIA core course requirement on schedule",
    "Register with the NCAA Eligibility Center",
    "Take a college entrance exam",
    "Pass every course with no credit recovery needed",
    "Enroll in an honors, AP, or dual enrollment course",
  ],
  exposure: [
    "Build a highlight video coaches can watch",
    "Write and send an introduction email to college coaches",
    "Attend a camp, clinic, or showcase",
    "Build a complete online recruiting profile",
    "Have a recruiting conversation with my high school coach",
    "Respond to every coach who contacts me within 48 hours",
  ],
  readiness: [
    "Understand what college actually costs my family",
    "Complete a financial aid conversation with my counselor",
    "Build a weekly schedule I can sustain in season",
    "Identify three adults who will advocate for me",
    "Visit a college campus",
    "Be able to describe myself to a coach without notes",
  ],
};

/* ---------- Habit suggestions by domain ---------- */
const HABIT_BANK = {
  athletic: [
    { t: "Position or skill work on my own", m: 30, x: 3 },
    { t: "Strength or conditioning session", m: 45, x: 3 },
    { t: "Watch film of myself or my position", m: 20, x: 1 },
    { t: "Mobility, stretching, or recovery work", m: 15, x: 4 },
    { t: "Log what I did in training", m: 5, x: 3 },
  ],
  academic: [
    { t: "Review notes before the night before a test", m: 30, x: 3 },
    { t: "Check my grades in the portal", m: 5, x: 1 },
    { t: "Ask one teacher a question about something I missed", m: 10, x: 1 },
    { t: "Plan my week around games and travel", m: 15, x: 1 },
    { t: "Read something outside of an assignment", m: 20, x: 3 },
  ],
  exposure: [
    { t: "Clip one piece of game footage", m: 15, x: 1 },
    { t: "Send or reply to one coach email", m: 15, x: 1 },
    { t: "Research one college program in depth", m: 20, x: 1 },
    { t: "Update my recruiting profile", m: 10, x: 1 },
  ],
  readiness: [
    { t: "Talk to a parent or guardian about the plan", m: 15, x: 1 },
    { t: "Check in with my counselor or coach", m: 10, x: 1 },
    { t: "Get eight hours of sleep on a school night", m: 0, x: 5 },
    { t: "Review my goal stack and mark what I did", m: 10, x: 1 },
  ],
};

/* ---------- Simulated Level 2 handoff ---------- */
const DISCOVER_IMPORT = {
  growthPriorities: ["Time management", "Decision-making under pressure"],
  controlledBarriers: ["Not enough time in the week", "My grades right now"],
  signature: ["First touch", "Off-ball movement", "Competitiveness"],
};

/* ---------- Horizon markers by grade ---------- */
function markersFor(grade) {
  const all = [
    { g: 9, t: "End of 9th grade" },
    { g: 9, t: "Summer before 10th grade" },
    { g: 10, t: "End of 10th grade" },
    { g: 10, t: "Summer before 11th grade" },
    { g: 11, t: "End of 11th grade" },
    { g: 11, t: "Summer before 12th grade" },
    { g: 12, t: "End of 12th grade" },
  ];
  const n = parseInt(grade, 10) || 9;
  return all.filter((m) => m.g >= n).map((m) => m.t);
}

const STEPS = [
  { key: "intro", label: "Start" },
  { key: "primary", label: "Primary goal" },
  { key: "milestones", label: "Milestones" },
  { key: "habits", label: "Habits" },
  { key: "stack", label: "My stack" },
];

/* ============================================================ */

export default function GoalStackPlanner() {
  const [step, setStep] = useState(0);
  const [grade, setGrade] = useState("");
  const [catKey, setCatKey] = useState("");
  const [primary, setPrimary] = useState("");
  const [customPrimary, setCustomPrimary] = useState("");
  const [why, setWhy] = useState("");
  const [milestones, setMilestones] = useState([]); // {id, text, domain, by}
  const [habits, setHabits] = useState([]); // {id, text, minutes, perWeek, msId}
  const [checks, setChecks] = useState({}); // `${habitId}:${week}` -> true
  const [openDomain, setOpenDomain] = useState("athletic");
  const [activeMs, setActiveMs] = useState(null);
  const [customMs, setCustomMs] = useState("");

  const cat = GOAL_CATEGORIES.find((c) => c.key === catKey);
  const goalText = customPrimary.trim() || primary;
  const markers = markersFor(grade);

  const coverage = useMemo(() => {
    const c = {};
    DOMAIN_KEYS.forEach((k) => { c[k] = milestones.filter((m) => m.domain === k).length; });
    return c;
  }, [milestones]);

  const gaps = DOMAIN_KEYS.filter((k) => coverage[k] === 0);

  const weeklyMinutes = useMemo(
    () => habits.reduce((s, h) => s + h.minutes * h.perWeek, 0),
    [habits]
  );
  const weeklyHours = (weeklyMinutes / 60).toFixed(1);

  const MAX_MS = 6;

  const addMilestone = (text, domain) => {
    const clean = String(text).trim();
    if (!clean) return;
    setMilestones((prev) => {
      if (prev.some((m) => m.text === clean)) {
        setHabits((hs) => hs.filter((h) => h.msId !== clean));
        return prev.filter((m) => m.text !== clean);
      }
      if (prev.length >= MAX_MS) return prev;
      return [...prev, { id: clean, text: clean, domain, by: markers[0] || "" }];
    });
  };

  const removeMilestone = (id) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
    setHabits((hs) => hs.filter((h) => h.msId !== id));
  };

  const setBy = (id, by) =>
    setMilestones((prev) => prev.map((m) => (m.id === id ? { ...m, by } : m)));

  const toggleHabit = (msId, h) => {
    const id = msId + "::" + h.t;
    setHabits((prev) =>
      prev.some((x) => x.id === id)
        ? prev.filter((x) => x.id !== id)
        : [...prev, { id, msId, text: h.t, minutes: h.m, perWeek: h.x }]
    );
  };

  const setPerWeek = (id, n) =>
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, perWeek: n } : h)));

  const habitsFor = (msId) => habits.filter((h) => h.msId === msId);

  const key = STEPS[step].key;

  const canAdvance = () => {
    switch (key) {
      case "primary": return grade && goalText && why.trim().length >= 10;
      case "milestones": return milestones.length >= 2 && milestones.every((m) => m.by);
      case "habits": return milestones.every((m) => habitsFor(m.id).length >= 1);
      default: return true;
    }
  };

  const gate = () => {
    switch (key) {
      case "primary": return "Choose a grade, a primary goal, and write a sentence about why it matters.";
      case "milestones": return "Choose at least two milestones and set a deadline for each.";
      case "habits": return "Every milestone needs at least one habit underneath it.";
      default: return "";
    }
  };

  const go = (n) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="gs-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600&display=swap');
        .gs-root {
          font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;
          background:${PAPER}; color:${INK}; min-height:100vh; padding:0 0 104px;
          -webkit-font-smoothing:antialiased;
        }
        .gs-root *{box-sizing:border-box;}
        .gs-bar{background:${NAVY};color:#fff;padding:14px 20px 12px;position:sticky;top:0;z-index:20;}
        .gs-bar-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;}
        .gs-mark{font-size:12px;letter-spacing:.06em;font-weight:600;color:${GOLD_LT};}
        .gs-lvl{font-size:12px;color:#A9B8CE;}
        .gs-rail{display:flex;gap:3px;margin-top:11px;}
        .gs-wrap{max-width:720px;margin:0 auto;padding:26px 20px 0;}
        .gs-kicker{font-size:13px;color:${MUTE};font-weight:500;margin:0 0 6px;}
        .gs-h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;line-height:1.2;
          font-weight:600;margin:0 0 14px;letter-spacing:-.01em;}
        .gs-h2{font-family:'IBM Plex Serif',Georgia,serif;font-size:23px;line-height:1.25;
          font-weight:600;margin:0 0 8px;letter-spacing:-.01em;}
        .gs-h3{font-size:15px;font-weight:600;margin:26px 0 9px;color:${NAVY};}
        .gs-lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;
          color:#33455F;margin:0 0 18px;max-width:62ch;}
        .gs-note{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 14px;max-width:62ch;}
        .gs-card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .gs-chips{display:flex;flex-wrap:wrap;gap:7px;}
        .gs-chip{font-family:inherit;font-size:13.5px;padding:8px 13px;border:1px solid ${LINE};
          border-radius:20px;background:#fff;cursor:pointer;text-align:left;
          transition:background .12s,color .12s,border-color .12s;}
        .gs-chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gs-opt{display:block;width:100%;font-family:inherit;font-size:14.5px;line-height:1.4;
          padding:12px 14px;border:1px solid ${LINE};border-radius:3px;background:#fff;
          margin-bottom:7px;cursor:pointer;text-align:left;}
        .gs-opt:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gs-label{display:block;font-size:13.5px;font-weight:600;margin-bottom:6px;}
        .gs-input,.gs-select,.gs-text{width:100%;font-family:inherit;font-size:15px;padding:10px 12px;
          border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .gs-text{min-height:78px;resize:vertical;line-height:1.5;}
        .gs-input:focus,.gs-select:focus,.gs-text:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .gs-field{margin-bottom:16px;}
        .gs-tabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px;}
        .gs-tab{flex:1 1 0;min-width:84px;font-family:inherit;font-size:12.5px;font-weight:500;
          padding:9px 6px;border:1px solid ${LINE};border-radius:2px;background:#fff;
          color:${MUTE};cursor:pointer;}
        .gs-tab:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gs-meter{display:flex;gap:4px;margin:12px 0 4px;}
        .gs-meter-cell{flex:1;padding:8px 6px;border-radius:2px;font-size:11.5px;text-align:center;
          border:1px solid ${LINE};line-height:1.3;}
        .gs-budget{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};
          border-radius:3px;padding:14px;margin:14px 0;}
        .gs-budget-n{font-family:'IBM Plex Serif',Georgia,serif;font-size:32px;font-weight:600;
          line-height:1;margin:0 0 4px;}
        .gs-tier{border-radius:3px;padding:15px 16px;margin-bottom:8px;}
        .gs-tier-l{font-size:11.5px;font-weight:600;letter-spacing:.05em;margin:0 0 6px;opacity:.85;}
        .gs-ms{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:13px 14px;margin-bottom:8px;}
        .gs-ms-t{font-size:14.5px;font-weight:600;line-height:1.4;margin:0 0 4px;}
        .gs-ms-by{font-size:12.5px;color:${MUTE};margin:0;}
        .gs-hab{display:flex;align-items:flex-start;gap:9px;padding:8px 0;border-top:1px solid #E8ECF3;}
        .gs-hab-t{font-size:13.5px;line-height:1.4;flex:1;}
        .gs-hab-m{font-size:11.5px;color:${MUTE};white-space:nowrap;}
        .gs-freq{display:flex;gap:3px;margin-top:6px;}
        .gs-freq-b{font-family:inherit;font-size:11px;width:26px;height:26px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .gs-freq-b:focus-visible{outline:2px solid ${GOLD};outline-offset:1px;}
        .gs-week{display:flex;gap:4px;align-items:center;}
        .gs-wk{width:30px;height:30px;border:1px solid ${LINE};border-radius:2px;background:#fff;
          cursor:pointer;font-family:inherit;font-size:11px;color:${MUTE};}
        .gs-wk:focus-visible{outline:2px solid ${GOLD};outline-offset:1px;}
        .gs-alert{border:1px solid ${LINE};border-left:3px solid ${FLAG};background:#fff;
          border-radius:3px;padding:13px 14px;margin:12px 0;}
        .gs-alert-t{font-size:13.5px;font-weight:600;margin:0 0 5px;color:${FLAG};}
        .gs-ok{border-left-color:${GREEN};}
        .gs-flow{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid #2B4568;}
        .gs-flow:last-child{border-bottom:none;}
        .gs-flow-a{font-size:13px;font-weight:600;flex:0 0 40%;color:${GOLD_LT};}
        .gs-flow-b{font-size:13px;color:#C3CFDF;flex:1;}
        .gs-foot{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:11px 20px calc(11px + env(safe-area-inset-bottom));
          backdrop-filter:blur(6px);}
        .gs-foot-in{max-width:720px;margin:0 auto;display:flex;gap:10px;}
        .gs-btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 22px;border-radius:3px;
          border:none;cursor:pointer;background:${NAVY};color:#fff;flex:1;}
        .gs-btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .gs-btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gs-ghost{background:transparent;color:${MUTE};border:1px solid ${LINE};flex:0 0 auto;
          padding:12px 16px;font-weight:500;}
        .gs-gate{font-size:12.5px;color:${MUTE};text-align:center;margin:0 0 8px;}
        @media (prefers-reduced-motion:reduce){.gs-root *{transition:none!important;}}
        @media (max-width:430px){
          .gs-h1{font-size:25px;} .gs-h2{font-size:20px;}
          .gs-tab{min-width:0;font-size:11.5px;}
          .gs-meter-cell{font-size:10.5px;padding:7px 3px;}
          .gs-flow{flex-direction:column;gap:2px;} .gs-flow-a{flex:none;}
        }
      `}</style>

      <div className="gs-bar">
        <div className="gs-bar-top">
          <span className="gs-mark">College Recruiting Standard</span>
          <span className="gs-lvl">Goal Stack Planner</span>
        </div>
        <div className="gs-rail">
          {STEPS.map((s, i) => (
            <div key={s.key} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i < step ? GOLD : i === step ? GOLD_LT : "#2B4568",
            }} />
          ))}
        </div>
      </div>

      <div className="gs-wrap">

        {/* ---------- INTRO ---------- */}
        {key === "intro" && (
          <div>
            <p className="gs-kicker">Goal setting</p>
            <h1 className="gs-h1">Big goals are not plans. Stacks are.</h1>
            <p className="gs-lead">
              Most students write down a goal once and never look at it again. This tool builds
              your goal in three layers, and only the bottom layer asks anything of you this week.
            </p>

            <div className="gs-tier" style={{ background: NAVY, color: "#fff" }}>
              <p className="gs-tier-l" style={{ color: GOLD_LT }}>Layer 1 — set once a year</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>
                Your primary goal. The outcome you are working toward.
              </p>
            </div>
            <div className="gs-tier" style={{ background: NAVY_MID, color: "#fff" }}>
              <p className="gs-tier-l" style={{ color: GOLD_LT }}>Layer 2 — checked each term</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>
                Milestones. What has to be true before the primary goal is possible.
              </p>
            </div>
            <div className="gs-tier" style={{ background: "#fff", border: `1px solid ${LINE}` }}>
              <p className="gs-tier-l" style={{ color: GOLD }}>Layer 3 — checked every week</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>
                Habits. The specific things you do on a Tuesday.
              </p>
            </div>

            <p className="gs-note" style={{ marginTop: 20 }}>
              This tool will not tell you your goal is unrealistic. It will show you whether your
              plan actually covers everything the goal requires, and how many hours a week you are
              committing to.
            </p>
          </div>
        )}

        {/* ---------- PRIMARY ---------- */}
        {key === "primary" && (
          <div>
            <p className="gs-kicker">Layer 1</p>
            <h2 className="gs-h2">What is the one thing you are working toward?</h2>
            <p className="gs-note">One primary goal. Not three. The stack only works if everything
              underneath points at the same place.</p>

            <div className="gs-field">
              <label className="gs-label" htmlFor="gr">Your current grade</label>
              <select id="gr" className="gs-select" value={grade} onChange={(e) => setGrade(e.target.value)}>
                <option value="">Choose a grade</option>
                {[9, 10, 11, 12].map((g) => <option key={g} value={g}>{g}th grade</option>)}
              </select>
              {grade && (
                <p className="gs-note" style={{ marginTop: 8, marginBottom: 0 }}>
                  Your planning horizon runs from now to the end of 12th grade — {markers.length} checkpoints.
                </p>
              )}
            </div>

            <h3 className="gs-h3">Category</h3>
            <div className="gs-chips">
              {GOAL_CATEGORIES.map((c) => {
                const on = catKey === c.key;
                return (
                  <button key={c.key} type="button" className="gs-chip"
                    onClick={() => { setCatKey(on ? "" : c.key); setPrimary(""); }}
                    style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK,
                      borderColor: on ? NAVY : LINE }}>
                    {c.label}
                  </button>
                );
              })}
            </div>

            {cat && (
              <>
                {cat.note && <p className="gs-note" style={{ marginTop: 14, marginBottom: 8 }}>{cat.note}</p>}
                <h3 className="gs-h3">Choose one</h3>
                {cat.options.map((o) => {
                  const on = primary === o;
                  return (
                    <button key={o} type="button" className="gs-opt"
                      onClick={() => { setPrimary(on ? "" : o); setCustomPrimary(""); }}
                      style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK,
                        borderColor: on ? NAVY : LINE, fontWeight: on ? 600 : 400 }}>
                      {o}
                    </button>
                  );
                })}
                <div className="gs-field" style={{ marginTop: 14 }}>
                  <label className="gs-label" htmlFor="cp">Or write your own</label>
                  <input id="cp" className="gs-input" value={customPrimary}
                    placeholder="In your own words"
                    onChange={(e) => { setCustomPrimary(e.target.value); if (e.target.value) setPrimary(""); }} />
                </div>
              </>
            )}

            {goalText && (
              <div className="gs-field" style={{ marginTop: 18 }}>
                <label className="gs-label" htmlFor="wy">Why does this matter to you?</label>
                <p className="gs-note" style={{ marginBottom: 6 }}>
                  One or two sentences. When a Tuesday in February is hard, this is the part you
                  come back and read.
                </p>
                <textarea id="wy" className="gs-text" value={why}
                  placeholder="Because..." onChange={(e) => setWhy(e.target.value)} />
              </div>
            )}
          </div>
        )}

        {/* ---------- MILESTONES ---------- */}
        {key === "milestones" && (
          <div>
            <p className="gs-kicker">Layer 2</p>
            <h2 className="gs-h2">What has to be true first?</h2>
            <p className="gs-note">
              Choose two to four milestones. Then give each one a deadline. These are the things a
              counselor or coach can verify.
            </p>

            <div className="gs-card" style={{ borderLeft: `3px solid ${NAVY_MID}` }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: MUTE, margin: "0 0 6px" }}>
                Carried over from your Discover assessment
              </p>
              <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>
                Growth priorities: {DISCOVER_IMPORT.growthPriorities.join(", ")}. Barriers you said
                you control: {DISCOVER_IMPORT.controlledBarriers.join(", ")}. Look for milestones
                that address these.
              </p>
            </div>

            <div className="gs-meter">
              {DOMAIN_KEYS.map((k) => {
                const n = coverage[k];
                return (
                  <div key={k} className="gs-meter-cell" style={{
                    background: n ? DOMAINS[k].color : "#fff",
                    color: n ? "#fff" : MUTE,
                    borderColor: n ? DOMAINS[k].color : LINE,
                  }}>
                    {DOMAINS[k].short}<br />{n === 0 ? "none" : n}
                  </div>
                );
              })}
            </div>
            <p className="gs-note" style={{ marginTop: 0 }}>Coverage across the four domains.</p>

            <div className="gs-card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: MUTE, margin: "0 0 8px" }}>
                Selected — {milestones.length} of {MAX_MS}
              </p>
              {milestones.length === 0 ? (
                <p style={{ fontSize: 13.5, color: MUTE, margin: 0, lineHeight: 1.5 }}>
                  Nothing chosen yet. Pick from any of the four domains below — your choices stay
                  here when you switch domains.
                </p>
              ) : (
                <div className="gs-chips">
                  {milestones.map((m) => (
                    <button key={m.id} type="button" className="gs-chip"
                      onClick={() => removeMilestone(m.id)}
                      style={{ background: DOMAINS[m.domain].color, color: "#fff",
                        borderColor: DOMAINS[m.domain].color, fontSize: 12.5, padding: "6px 11px" }}>
                      {m.text} ×
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="gs-tabs">
              {DOMAIN_KEYS.map((k) => {
                const on = openDomain === k;
                return (
                  <button key={k} type="button" className="gs-tab" onClick={() => setOpenDomain(k)}
                    style={{ background: on ? DOMAINS[k].color : "#fff", color: on ? "#fff" : MUTE,
                      borderColor: on ? DOMAINS[k].color : LINE, fontWeight: on ? 600 : 500 }}>
                    {DOMAINS[k].short}
                  </button>
                );
              })}
            </div>

            <p className="gs-note">
              {DOMAINS[openDomain].label}. Choose as many as apply, then switch domains — you can
              take milestones from all four.
            </p>

            {MILESTONE_BANK[openDomain].map((m) => {
              const on = milestones.some((x) => x.text === m);
              return (
                <button key={m} type="button" className="gs-opt"
                  aria-pressed={on}
                  onClick={() => addMilestone(m, openDomain)}
                  style={{
                    background: on ? DOMAINS[openDomain].color : "#fff",
                    color: on ? "#fff" : INK,
                    borderColor: on ? DOMAINS[openDomain].color : LINE,
                    fontWeight: on ? 600 : 400,
                  }}>
                  {on ? "✓  " : ""}{m}
                </button>
              );
            })}

            {milestones.length >= MAX_MS && (
              <p className="gs-note" style={{ color: FLAG, marginTop: 10 }}>
                You have {MAX_MS} milestones, which is the limit. Remove one above to swap it out.
              </p>
            )}

            <div className="gs-field" style={{ marginTop: 14 }}>
              <label className="gs-label" htmlFor="cms">Or write your own {DOMAINS[openDomain].short.toLowerCase()} milestone</label>
              <div style={{ display: "flex", gap: 7 }}>
                <input id="cms" className="gs-input" value={customMs}
                  placeholder="Something specific and checkable"
                  onChange={(e) => setCustomMs(e.target.value)} />
                <button type="button" className="gs-chip"
                  disabled={!customMs.trim() || milestones.length >= MAX_MS}
                  onClick={() => { addMilestone(customMs, openDomain); setCustomMs(""); }}
                  style={{ flex: "0 0 auto", fontWeight: 600,
                    opacity: (!customMs.trim() || milestones.length >= MAX_MS) ? .5 : 1 }}>
                  Add
                </button>
              </div>
            </div>

            {milestones.length > 0 && (
              <>
                <h3 className="gs-h3">Set a deadline for each</h3>
                <p className="gs-note">All {milestones.length} of your milestones, across every domain.</p>
                {milestones.map((m) => (
                  <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
                    <p className="gs-ms-t">{m.text}</p>
                    <select className="gs-select" value={m.by} style={{ marginTop: 8, fontSize: 14 }}
                      onChange={(e) => setBy(m.id, e.target.value)}>
                      {markers.map((mk) => <option key={mk} value={mk}>By {mk.toLowerCase()}</option>)}
                    </select>
                  </div>
                ))}
              </>
            )}

            {milestones.length >= 2 && gaps.length > 0 && (
              <div className="gs-alert">
                <p className="gs-alert-t">Your plan has a gap</p>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>
                  Nothing in your stack addresses {gaps.map((g) => DOMAINS[g].label.toLowerCase()).join(", or ")}.
                  That is allowed. But most students who fall short of a goal like yours fall short
                  in a domain they never planned for.
                </p>
              </div>
            )}
            {milestones.length >= 2 && gaps.length === 0 && (
              <div className="gs-alert gs-ok">
                <p className="gs-alert-t" style={{ color: GREEN }}>All four domains covered</p>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>
                  Your milestones touch athletics, academics, exposure, and readiness.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ---------- HABITS ---------- */}
        {key === "habits" && (
          <div>
            <p className="gs-kicker">Layer 3</p>
            <h2 className="gs-h2">What do you do on a Tuesday?</h2>
            <p className="gs-note">
              Attach at least one weekly habit to each milestone. Adjust how many times a week you
              will actually do it — the number at the bottom is the real commitment.
            </p>

            <div className="gs-budget">
              <p className="gs-budget-n" style={{ color: weeklyMinutes > 600 ? FLAG : NAVY }}>
                {weeklyHours}
              </p>
              <p style={{ fontSize: 13.5, color: MUTE, margin: 0, lineHeight: 1.5 }}>
                hours a week, on top of practice, games, homework, and everything else.
                {weeklyMinutes > 600 && " That is a lot. Consider cutting something before you commit to it."}
                {weeklyMinutes > 0 && weeklyMinutes <= 90 &&
                  " That is a light plan. Look at whether it actually moves your milestones."}
              </p>
            </div>

            {milestones.map((m) => {
              const open = activeMs === m.id;
              const mine = habitsFor(m.id);
              return (
                <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
                  <p className="gs-ms-t">{m.text}</p>
                  <p className="gs-ms-by">By {m.by.toLowerCase()} · {mine.length} habit{mine.length === 1 ? "" : "s"}</p>

                  {mine.map((h) => (
                    <div key={h.id} className="gs-hab">
                      <div style={{ flex: 1 }}>
                        <p className="gs-hab-t" style={{ margin: 0 }}>{h.text}</p>
                        <div className="gs-freq">
                          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                            <button key={n} type="button" className="gs-freq-b"
                              onClick={() => setPerWeek(h.id, n)}
                              style={{ background: h.perWeek === n ? DOMAINS[m.domain].color : "#fff",
                                color: h.perWeek === n ? "#fff" : MUTE,
                                borderColor: h.perWeek === n ? DOMAINS[m.domain].color : LINE }}>
                              {n}
                            </button>
                          ))}
                          <span className="gs-hab-m" style={{ alignSelf: "center", marginLeft: 6 }}>
                            × per week
                          </span>
                        </div>
                      </div>
                      <button type="button" className="gs-chip" style={{ padding: "4px 10px", fontSize: 12 }}
                        onClick={() => toggleHabit(m.id, { t: h.text, m: h.minutes, x: h.perWeek })}>
                        Remove
                      </button>
                    </div>
                  ))}

                  <button type="button" className="gs-chip" style={{ marginTop: 10 }}
                    onClick={() => setActiveMs(open ? null : m.id)}>
                    {open ? "Close" : "Add a habit"}
                  </button>

                  {open && (
                    <div style={{ marginTop: 10 }}>
                      {HABIT_BANK[m.domain].map((h) => {
                        const on = habits.some((x) => x.id === m.id + "::" + h.t);
                        return (
                          <button key={h.t} type="button" className="gs-opt"
                            onClick={() => toggleHabit(m.id, h)}
                            style={{ background: on ? DOMAINS[m.domain].color : "#fff",
                              color: on ? "#fff" : INK,
                              borderColor: on ? DOMAINS[m.domain].color : LINE,
                              fontSize: 13.5, padding: "10px 12px" }}>
                            {h.t}
                            <span style={{ display: "block", fontSize: 11.5, opacity: .75, marginTop: 2 }}>
                              about {h.m} min each
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ---------- STACK ---------- */}
        {key === "stack" && (
          <div>
            <p className="gs-kicker">{grade}th grade · Goal stack</p>
            <h1 className="gs-h1">My stack</h1>

            <div className="gs-tier" style={{ background: NAVY, color: "#fff" }}>
              <p className="gs-tier-l" style={{ color: GOLD_LT }}>Primary goal</p>
              <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 20,
                lineHeight: 1.35, margin: "0 0 10px", fontWeight: 600 }}>
                {goalText}
              </p>
              {why && (
                <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: 0, color: "#C3CFDF" }}>
                  {why}
                </p>
              )}
            </div>

            <h3 className="gs-h3">Milestones</h3>
            {milestones.map((m) => (
              <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
                <p className="gs-ms-t">{m.text}</p>
                <p className="gs-ms-by">
                  {DOMAINS[m.domain].label} · by {m.by.toLowerCase()}
                </p>
                {habitsFor(m.id).map((h) => (
                  <div key={h.id} className="gs-hab">
                    <span className="gs-hab-t">{h.text}</span>
                    <span className="gs-hab-m">{h.perWeek}×/wk</span>
                  </div>
                ))}
              </div>
            ))}

            <div className="gs-budget">
              <p className="gs-budget-n">{weeklyHours}</p>
              <p style={{ fontSize: 13.5, color: MUTE, margin: 0 }}>
                hours a week across {habits.length} habit{habits.length === 1 ? "" : "s"}.
              </p>
            </div>

            <h3 className="gs-h3">This month</h3>
            <p className="gs-note">
              The only thing you check regularly. Mark each week you kept the habit.
            </p>
            {habits.map((h) => (
              <div key={h.id} className="gs-card" style={{ display: "flex", gap: 12,
                alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
                <span style={{ fontSize: 13.5, flex: "1 1 160px", lineHeight: 1.4 }}>{h.text}</span>
                <div className="gs-week">
                  {[1, 2, 3, 4].map((w) => {
                    const on = checks[h.id + ":" + w];
                    return (
                      <button key={w} type="button" className="gs-wk"
                        aria-label={`Week ${w}`} aria-pressed={!!on}
                        onClick={() => setChecks({ ...checks, [h.id + ":" + w]: !on })}
                        style={{ background: on ? GREEN : "#fff", color: on ? "#fff" : MUTE,
                          borderColor: on ? GREEN : LINE, fontWeight: on ? 600 : 400 }}>
                        {w}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {gaps.length > 0 && (
              <div className="gs-alert" style={{ marginTop: 18 }}>
                <p className="gs-alert-t">Open gap</p>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>
                  Nothing in this stack addresses {gaps.map((g) => DOMAINS[g].label.toLowerCase()).join(" or ")}.
                  Bring this to your counselor or coach.
                </p>
              </div>
            )}

            <div className="gs-tier" style={{ background: NAVY, color: "#fff", marginTop: 18 }}>
              <p className="gs-tier-l" style={{ color: GOLD_LT }}>How this connects</p>
              {[
                ["Primary goal", "College and career exploration filters"],
                ["Milestones", "Counselor verification queue and transcript planning"],
                ["Milestone deadlines", "Four-year plan and course selection"],
                ["Weekly habits", "Student check-in and engagement tracking"],
                ["Uncovered domains", "Counselor caseload flag"],
                ["Time budget", "Advisory conversation about workload"],
              ].map(([a, b]) => (
                <div key={a} className="gs-flow">
                  <span className="gs-flow-a">{a}</span>
                  <span className="gs-flow-b">{b}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="gs-foot">
        {!canAdvance() && key !== "intro" && key !== "stack" && (
          <p className="gs-gate">{gate()}</p>
        )}
        <div className="gs-foot-in">
          {step > 0 && (
            <button type="button" className="gs-btn gs-ghost" onClick={() => go(step - 1)}>Back</button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" className="gs-btn" disabled={!canAdvance()} onClick={() => go(step + 1)}>
              {key === "intro" ? "Build my stack" : key === "habits" ? "See my stack" : "Continue"}
            </button>
          ) : (
            <button type="button" className="gs-btn" onClick={() => go(0)}>Start over</button>
          )}
        </div>
      </div>
    </div>
  );
}
