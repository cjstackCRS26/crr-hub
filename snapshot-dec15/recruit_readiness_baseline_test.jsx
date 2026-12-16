import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Recruit Readiness Baseline Test
   Level 1 Launch · Step 1 Own the Process · Kit 01
   Digital build of the printed baseline instrument
   ============================================================ */

const NAVY = "#0E1F3D";
const NAVY_2 = "#1B3560";
const GOLD = "#D69E2E";
const GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6";
const LINE = "#D5DBE5";
const INK = "#0E1F3D";
const MUTE = "#5C6B82";
const GREEN = "#1F7A4D";
const FLAG = "#8C3A3A";

const SCALE = [
  { v: 5, t: "Excellent" },
  { v: 4, t: "Above average" },
  { v: 3, t: "Average" },
  { v: 2, t: "Below average" },
  { v: 1, t: "Needs work" },
];

const GPA_BANDS = [
  { v: 5, t: "3.5 or higher" },
  { v: 4, t: "3.0 – 3.49" },
  { v: 3, t: "2.50 – 2.99" },
  { v: 2, t: "2.0 – 2.49" },
  { v: 1, t: "Under 2.0" },
];

const CATEGORIES = [
  {
    key: "athletic",
    name: "Athletic Readiness",
    max: 30,
    color: NAVY,
    items: [
      ["Skill Level", "I am competitive for my level in my sport."],
      ["Tactics and Knowledge", "I understand and apply key skills and strategies effectively."],
      ["Game Performance", "I consistently perform well under pressure in games."],
      ["Work Ethic and Training", "I put in extra effort beyond team practices."],
      ["Physical Fitness", "My conditioning — strength, endurance, speed, agility — meets sport demands."],
      ["Coachable", "I respond positively to constructive feedback from coaches."],
    ],
  },
  {
    key: "academic",
    name: "Academic Readiness",
    max: 20,
    color: GOLD,
    items: [
      ["Current Unweighted GPA", "__GPA__"],
      ["NCAA / NAIA Eligibility", "I understand the Eligibility Center requirements and how they apply to me."],
      ["Academic Planning", "I have met with my counselor and mapped out my high school course plan."],
      ["Academic and Athletic Balance", "I am confident I can manage school and sports at the next level."],
    ],
  },
  {
    key: "recruiting",
    name: "Recruiting Process Ready",
    max: 20,
    color: NAVY_2,
    items: [
      ["List of Colleges", "I have a college list that matches my academic and athletic goals."],
      ["Recruiting Rules and Timelines", "I understand the recruiting rules and key dates for my sport."],
      ["Marketing and Brand", "I have a recruiting profile, highlight video, and exposure plan."],
      ["Coach Communication", "I have sent or received communication to or from a college coach."],
    ],
  },
  {
    key: "attitude",
    name: "Attitude and Character",
    max: 30,
    color: GOLD,
    items: [
      ["Mental Toughness", "I handle setbacks, mistakes, and challenges well in competition and practice."],
      ["Leadership", "I take an active leadership role on my team."],
      ["Work Ethic and Discipline", "I give my best effort every day and follow team rules consistently."],
      ["Accountability", "I take full ownership of my mistakes without making excuses."],
      ["Teamwork and Collaboration", "I contribute positively to team culture and work well with teammates."],
      ["Coachability", "I am open to new techniques and adjust based on coaching feedback."],
    ],
  },
];

const BANDS = [
  {
    min: 80, max: 100, label: "College Athlete Mindset",
    copy: "Strong foundation. Keep refining, stay consistent, keep taking action.",
  },
  {
    min: 60, max: 79, label: "Developing Prospect",
    copy: "Solid base. Find your weakest category and make it this season's priority.",
  },
  {
    min: 0, max: 59, label: "New to the Process",
    copy: "You're at the start — and that's okay. Focus on building strong foundations in academics, development, and learning the process.",
  },
];

const CHECKPOINTS = [
  "Level 1 Launch — baseline",
  "End of Level 1 Launch",
  "End of Level 2 Discover",
  "End of Level 3 Pathways",
  "End of Level 4 Recruit Ready",
  "End of Level 5 Exposure",
  "End of Level 6 Align",
  "End of Level 7 Transition",
];

const STORE_KEY = "crs:baseline:attempts";

const STEPS = [
  { key: "intro" },
  { key: "setup" },
  { key: "athletic" },
  { key: "academic" },
  { key: "recruiting" },
  { key: "attitude" },
  { key: "results" },
];

/* ============================================================ */

export default function BaselineTest() {
  const [step, setStep] = useState(0);
  const [who, setWho] = useState({ name: "", sport: "", grade: "", checkpoint: CHECKPOINTS[0] });
  const [scores, setScores] = useState({});
  const [reflect, setReflect] = useState({ strong: "", action: "" });
  const [history, setHistory] = useState([]);
  const [storeOk, setStoreOk] = useState(true);
  const [saved, setSaved] = useState(false);

  /* ---- load prior attempts ---- */
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const r = await window.storage.get(STORE_KEY);
        if (live && r && r.value) setHistory(JSON.parse(r.value));
      } catch {
        if (live) setHistory([]);
      }
    })();
    return () => { live = false; };
  }, []);

  const catTotal = (k) => {
    const c = CATEGORIES.find((x) => x.key === k);
    return c.items.reduce((s, [n]) => s + (scores[k + "|" + n] || 0), 0);
  };

  const totals = useMemo(() => {
    const t = {};
    CATEGORIES.forEach((c) => { t[c.key] = catTotal(c.key); });
    t.total = CATEGORIES.reduce((s, c) => s + t[c.key], 0);
    return t;
  }, [scores]);

  const band = BANDS.find((b) => totals.total >= b.min && totals.total <= b.max) || BANDS[2];

  const pct = (k) => {
    const c = CATEGORIES.find((x) => x.key === k);
    return Math.round((totals[k] / c.max) * 100);
  };

  const weakest = useMemo(() => {
    let w = null;
    CATEGORIES.forEach((c) => {
      const p = pct(c.key);
      if (!w || p < w.p) w = { key: c.key, name: c.name, p };
    });
    return w;
  }, [totals]);

  const strongest = useMemo(() => {
    let s = null;
    CATEGORIES.forEach((c) => {
      const p = pct(c.key);
      if (!s || p > s.p) s = { key: c.key, name: c.name, p };
    });
    return s;
  }, [totals]);

  const prior = history.length ? history[history.length - 1] : null;

  const allAnswered = (k) => {
    const c = CATEGORIES.find((x) => x.key === k);
    return c.items.every(([n]) => scores[k + "|" + n]);
  };

  const setScore = (k, item, v) =>
    setScores((prev) => ({ ...prev, [k + "|" + item]: v }));

  const save = async () => {
    const rec = {
      at: new Date().toISOString(),
      checkpoint: who.checkpoint,
      grade: who.grade,
      total: totals.total,
      cats: CATEGORIES.reduce((o, c) => ({ ...o, [c.key]: totals[c.key] }), {}),
    };
    const next = [...history, rec];
    setHistory(next);
    try {
      await window.storage.set(STORE_KEY, JSON.stringify(next));
      setSaved(true);
    } catch {
      setStoreOk(false);
      setSaved(true);
    }
  };

  const key = STEPS[step].key;
  const cat = CATEGORIES.find((c) => c.key === key);

  const canAdvance = () => {
    if (key === "setup") return who.name.trim() && who.sport.trim() && who.grade;
    if (cat) return allAnswered(cat.key);
    return true;
  };

  const go = (n) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setScores({}); setReflect({ strong: "", action: "" }); setSaved(false); go(0);
  };

  return (
    <div className="bt-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .bt-root{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};
          color:${INK};min-height:100vh;padding:0 0 108px;-webkit-font-smoothing:antialiased;}
        .bt-root *{box-sizing:border-box;}
        .bt-bar{background:${NAVY};color:#fff;padding:13px 20px 11px;position:sticky;top:0;z-index:20;}
        .bt-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;}
        .bt-mark{font-size:12px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .bt-kit{font-size:11.5px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .bt-rail{display:flex;gap:3px;margin-top:10px;}
        .bt-wrap{max-width:720px;margin:0 auto;padding:24px 20px 0;}
        .bt-h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:29px;line-height:1.18;
          font-weight:700;margin:0 0 12px;letter-spacing:-.01em;}
        .bt-h2{font-family:'IBM Plex Serif',Georgia,serif;font-size:23px;line-height:1.25;
          font-weight:600;margin:0 0 8px;}
        .bt-h3{font-size:15px;font-weight:600;margin:26px 0 9px;}
        .bt-kicker{font-size:12.5px;color:${MUTE};font-weight:500;margin:0 0 6px;}
        .bt-lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;
          color:#33455F;margin:0 0 16px;max-width:62ch;}
        .bt-note{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 14px;max-width:62ch;}
        .bt-cathead{color:#fff;padding:12px 15px;border-radius:3px 3px 0 0;
          display:flex;justify-content:space-between;align-items:baseline;gap:10px;}
        .bt-catname{font-size:16px;font-weight:700;margin:0;}
        .bt-catpts{font-size:12.5px;opacity:.9;white-space:nowrap;}
        .bt-item{background:#fff;border:1px solid ${LINE};border-top:none;padding:14px 15px 12px;}
        .bt-item:last-of-type{border-radius:0 0 3px 3px;}
        .bt-iname{font-size:14.5px;font-weight:700;margin:0 0 3px;}
        .bt-istem{font-size:13.5px;line-height:1.45;color:#3C4C63;margin:0 0 11px;}
        .bt-scale{display:flex;gap:4px;}
        .bt-sc{flex:1;font-family:inherit;padding:9px 2px 7px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;cursor:pointer;line-height:1.2;}
        .bt-sc:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .bt-sc-n{display:block;font-size:16px;font-weight:700;}
        .bt-sc-t{display:block;font-size:9.5px;margin-top:2px;}
        .bt-legend{background:${NAVY};color:#fff;border-radius:3px;padding:10px 14px;
          font-size:12px;line-height:1.6;margin-bottom:16px;}
        .bt-legend b{color:${GOLD_LT};}
        .bt-field{margin-bottom:15px;}
        .bt-label{display:block;font-size:13.5px;font-weight:600;margin-bottom:6px;}
        .bt-input,.bt-select,.bt-text{width:100%;font-family:inherit;font-size:15px;padding:10px 12px;
          border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .bt-text{min-height:76px;resize:vertical;line-height:1.5;}
        .bt-input:focus,.bt-select:focus,.bt-text:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .bt-run{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:11px 14px;
          margin-top:12px;display:flex;justify-content:space-between;align-items:center;}
        .bt-run-t{font-size:13px;color:${MUTE};}
        .bt-run-n{font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;font-weight:700;}
        .bt-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;}
        .bt-cc{border:1px solid ${LINE};border-radius:3px;overflow:hidden;background:#fff;}
        .bt-cc-h{padding:9px 11px;color:#fff;font-size:12px;font-weight:700;line-height:1.3;}
        .bt-cc-b{padding:12px 11px 11px;}
        .bt-cc-n{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;font-weight:700;
          line-height:1;margin:0;}
        .bt-cc-p{font-size:11.5px;color:${MUTE};margin:5px 0 0;}
        .bt-meter{height:5px;background:#E4E9F0;border-radius:3px;margin-top:8px;overflow:hidden;}
        .bt-meter-f{height:100%;border-radius:3px;}
        .bt-total{background:${NAVY};color:#fff;border-radius:3px;padding:22px 20px;
          text-align:center;margin-bottom:12px;}
        .bt-total-n{font-family:'IBM Plex Serif',Georgia,serif;font-size:58px;font-weight:700;
          line-height:1;margin:0;color:${GOLD_LT};}
        .bt-total-d{font-size:14px;color:#A9B8CE;margin:6px 0 14px;}
        .bt-total-b{font-size:18px;font-weight:700;margin:0 0 5px;}
        .bt-total-c{font-size:13.5px;line-height:1.5;color:#C3CFDF;margin:0;max-width:46ch;
          margin-left:auto;margin-right:auto;}
        .bt-call{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:15px;
          margin-bottom:10px;}
        .bt-call-l{font-size:11.5px;font-weight:700;letter-spacing:.04em;color:${MUTE};margin:0 0 5px;}
        .bt-call-t{font-family:'IBM Plex Serif',Georgia,serif;font-size:18px;font-weight:600;margin:0 0 4px;}
        .bt-call-s{font-size:13.5px;line-height:1.5;color:${MUTE};margin:0;}
        .bt-delta{display:flex;justify-content:space-between;padding:9px 0;
          border-bottom:1px solid #E8ECF3;font-size:13.5px;}
        .bt-delta:last-child{border-bottom:none;}
        .bt-foot{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:11px 20px calc(11px + env(safe-area-inset-bottom));
          backdrop-filter:blur(6px);}
        .bt-foot-in{max-width:720px;margin:0 auto;display:flex;gap:9px;}
        .bt-btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 20px;border-radius:3px;
          border:none;cursor:pointer;background:${NAVY};color:#fff;flex:1;}
        .bt-btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .bt-btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .bt-ghost{background:transparent;color:${MUTE};border:1px solid ${LINE};flex:0 0 auto;
          padding:12px 15px;font-weight:500;}
        .bt-gate{font-size:12.5px;color:${MUTE};text-align:center;margin:0 0 8px;}
        @media (prefers-reduced-motion:reduce){.bt-root *{transition:none!important;}}
        @media (max-width:430px){
          .bt-h1{font-size:24px;} .bt-h2{font-size:20px;}
          .bt-sc-t{font-size:8.5px;} .bt-sc-n{font-size:14px;}
          .bt-total-n{font-size:48px;}
        }
      `}</style>

      <div className="bt-bar">
        <div className="bt-top">
          <span className="bt-mark">College Recruiting Standard</span>
          <span className="bt-kit">Level 1 Launch · Step 1<br />Own the Process · Kit 01</span>
        </div>
        <div className="bt-rail">
          {STEPS.map((s, i) => (
            <div key={s.key} style={{ flex: 1, height: 3, borderRadius: 2,
              background: i < step ? GOLD : i === step ? GOLD_LT : "#2B4568" }} />
          ))}
        </div>
      </div>

      <div className="bt-wrap">

        {/* ---------- INTRO ---------- */}
        {key === "intro" && (
          <div>
            <h1 className="bt-h1">Recruit Readiness Baseline Test</h1>
            <p className="bt-lead">Know where you stand today — that's the whole point of Step 1.</p>
            <p className="bt-note">
              Rate yourself 1 to 5 on each statement. Be honest — this is a baseline, not a grade.
              No one else scores it, and you'll take it again at the end of every Level to see how
              far you've moved. If you're a freshman, expect a low number. That's the correct
              result, not a bad one.
            </p>

            <div className="bt-legend">
              <b>5</b> Excellent · <b>4</b> Above average · <b>3</b> Average ·
              {" "}<b>2</b> Below average · <b>1</b> Needs work
            </div>

            <div className="bt-grid">
              {CATEGORIES.map((c) => (
                <div key={c.key} className="bt-cc">
                  <div className="bt-cc-h" style={{ background: c.color }}>{c.name}</div>
                  <div className="bt-cc-b">
                    <p className="bt-cc-p" style={{ margin: 0 }}>
                      {c.items.length} statements · {c.max} points
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {history.length > 0 && (
              <div className="bt-call" style={{ borderLeft: `3px solid ${GOLD}` }}>
                <p className="bt-call-l">Your history</p>
                <p className="bt-call-s">
                  {history.length} previous attempt{history.length === 1 ? "" : "s"} saved. Most
                  recent: {history[history.length - 1].total}/100 at{" "}
                  {history[history.length - 1].checkpoint.toLowerCase()}.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ---------- SETUP ---------- */}
        {key === "setup" && (
          <div>
            <p className="bt-kicker">Before you start</p>
            <h2 className="bt-h2">Who is taking this, and when</h2>
            <p className="bt-note">
              The checkpoint matters. It is how your score gets compared to the last time you took
              this.
            </p>
            <div className="bt-field">
              <label className="bt-label" htmlFor="nm">Name</label>
              <input id="nm" className="bt-input" value={who.name}
                onChange={(e) => setWho({ ...who, name: e.target.value })} />
            </div>
            <div className="bt-field">
              <label className="bt-label" htmlFor="sp">Sport</label>
              <input id="sp" className="bt-input" value={who.sport}
                onChange={(e) => setWho({ ...who, sport: e.target.value })} />
            </div>
            <div className="bt-field">
              <label className="bt-label" htmlFor="gd">Grade</label>
              <select id="gd" className="bt-select" value={who.grade}
                onChange={(e) => setWho({ ...who, grade: e.target.value })}>
                <option value="">Choose a grade</option>
                {[9, 10, 11, 12].map((g) => <option key={g} value={g}>{g}th grade</option>)}
              </select>
            </div>
            <div className="bt-field">
              <label className="bt-label" htmlFor="cp">Checkpoint</label>
              <select id="cp" className="bt-select" value={who.checkpoint}
                onChange={(e) => setWho({ ...who, checkpoint: e.target.value })}>
                {CHECKPOINTS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <p className="bt-note">Date taken: {new Date().toLocaleDateString()}</p>
          </div>
        )}

        {/* ---------- CATEGORY SCREENS ---------- */}
        {cat && (
          <div>
            <div className="bt-legend">
              <b>5</b> Excellent · <b>4</b> Above average · <b>3</b> Average ·
              {" "}<b>2</b> Below average · <b>1</b> Needs work
            </div>

            <div className="bt-cathead" style={{ background: cat.color }}>
              <p className="bt-catname">{cat.name}</p>
              <span className="bt-catpts">{cat.max} pts</span>
            </div>

            {cat.items.map(([name, stem]) => {
              const id = cat.key + "|" + name;
              const val = scores[id];
              const isGpa = stem === "__GPA__";
              const opts = isGpa ? GPA_BANDS : SCALE;
              return (
                <div key={name} className="bt-item">
                  <p className="bt-iname">{name}</p>
                  <p className="bt-istem">
                    {isGpa
                      ? "Select the range your unweighted GPA falls into. This is the one item on this test that is not an opinion."
                      : stem}
                  </p>
                  <div className="bt-scale">
                    {opts.map((o) => {
                      const on = val === o.v;
                      return (
                        <button key={o.v} type="button" className="bt-sc"
                          aria-pressed={on}
                          onClick={() => setScore(cat.key, name, on ? undefined : o.v)}
                          style={{
                            background: on ? cat.color : "#fff",
                            color: on ? "#fff" : MUTE,
                            borderColor: on ? cat.color : LINE,
                          }}>
                          <span className="bt-sc-n">{o.v}</span>
                          <span className="bt-sc-t">{o.t}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="bt-run">
              <span className="bt-run-t">{cat.name} score</span>
              <span className="bt-run-n" style={{ color: cat.color }}>
                {totals[cat.key]}<span style={{ fontSize: 14, color: MUTE }}> / {cat.max}</span>
              </span>
            </div>
          </div>
        )}

        {/* ---------- RESULTS ---------- */}
        {key === "results" && (
          <div>
            <p className="bt-kicker">
              {who.name} · {who.sport} · {who.grade}th grade · {who.checkpoint}
            </p>
            <h1 className="bt-h1">Your readiness profile</h1>
            <p className="bt-note">The total is one number. These four are where the work actually is.</p>

            <div className="bt-total">
              <p className="bt-total-n">{totals.total}</p>
              <p className="bt-total-d">out of 100</p>
              <p className="bt-total-b">{band.label}</p>
              <p className="bt-total-c">{band.copy}</p>
            </div>

            <div className="bt-grid">
              {CATEGORIES.map((c) => (
                <div key={c.key} className="bt-cc">
                  <div className="bt-cc-h" style={{ background: c.color }}>
                    {c.name}<br />
                    <span style={{ fontWeight: 400, opacity: .85 }}>0–{c.max}</span>
                  </div>
                  <div className="bt-cc-b">
                    <p className="bt-cc-n" style={{ color: c.color }}>
                      {totals[c.key]}<span style={{ fontSize: 14, color: MUTE }}> / {c.max}</span>
                    </p>
                    <p className="bt-cc-p">{pct(c.key)}% of possible</p>
                    <div className="bt-meter">
                      <div className="bt-meter-f"
                        style={{ width: pct(c.key) + "%", background: c.color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bt-call" style={{ borderLeft: `3px solid ${FLAG}` }}>
              <p className="bt-call-l">Priority growth area</p>
              <p className="bt-call-t">{weakest.name}</p>
              <p className="bt-call-s">
                At {weakest.p}% of possible, this is your lowest category once the different point
                totals are accounted for. Raw scores are not comparable — Athletic and Attitude are
                worth 30, Academic and Recruiting are worth 20.
              </p>
            </div>

            <div className="bt-call" style={{ borderLeft: `3px solid ${GREEN}` }}>
              <p className="bt-call-l">Strongest category</p>
              <p className="bt-call-t">{strongest.name}</p>
              <p className="bt-call-s">{strongest.p}% of possible.</p>
            </div>

            {prior && (
              <>
                <h3 className="bt-h3">Movement since {prior.checkpoint.toLowerCase()}</h3>
                <div className="bt-call">
                  {CATEGORIES.map((c) => {
                    const d = totals[c.key] - (prior.cats[c.key] ?? 0);
                    return (
                      <div key={c.key} className="bt-delta">
                        <span>{c.name}</span>
                        <span style={{ fontWeight: 700,
                          color: d > 0 ? GREEN : d < 0 ? FLAG : MUTE }}>
                          {d > 0 ? "+" : ""}{d}
                        </span>
                      </div>
                    );
                  })}
                  <div className="bt-delta" style={{ borderTop: `1px solid ${LINE}`, marginTop: 4, paddingTop: 11 }}>
                    <span style={{ fontWeight: 700 }}>Total</span>
                    <span style={{ fontWeight: 700,
                      color: totals.total - prior.total > 0 ? GREEN
                        : totals.total - prior.total < 0 ? FLAG : MUTE }}>
                      {totals.total - prior.total > 0 ? "+" : ""}{totals.total - prior.total}
                    </span>
                  </div>
                </div>
              </>
            )}

            <h3 className="bt-h3">Before you close this sheet</h3>
            <div className="bt-field">
              <label className="bt-label" htmlFor="r1">
                My strongest category — and one thing that made it strong
              </label>
              <textarea id="r1" className="bt-text" value={reflect.strong}
                placeholder={strongest.name + " is my strongest because..."}
                onChange={(e) => setReflect({ ...reflect, strong: e.target.value })} />
            </div>
            <div className="bt-field">
              <label className="bt-label" htmlFor="r2">
                My priority growth area — and one action I'll take this week
              </label>
              <textarea id="r2" className="bt-text" value={reflect.action}
                placeholder={"This week, to improve " + weakest.name.toLowerCase() + ", I will..."}
                onChange={(e) => setReflect({ ...reflect, action: e.target.value })} />
            </div>

            {!saved ? (
              <button type="button" className="bt-btn" onClick={save}
                disabled={!reflect.action.trim()}
                style={{ width: "100%", background: reflect.action.trim() ? GOLD : "#B8C2D2" }}>
                Save this attempt
              </button>
            ) : (
              <div className="bt-call" style={{ borderLeft: `3px solid ${GREEN}` }}>
                <p className="bt-call-l">Saved</p>
                <p className="bt-call-s">
                  {storeOk
                    ? "This attempt is stored. Next time you take the baseline, you'll see how far you moved."
                    : "Saved for this session only — storage was not available, so write your scores down before you close this."}
                </p>
              </div>
            )}
            {!reflect.action.trim() && !saved && (
              <p className="bt-note" style={{ textAlign: "center", marginTop: 8 }}>
                Write your one action before saving. A score with no action is just a number.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="bt-foot">
        {!canAdvance() && cat && (
          <p className="bt-gate">Answer all {cat.items.length} statements to continue.</p>
        )}
        <div className="bt-foot-in">
          {step > 0 && (
            <button type="button" className="bt-btn bt-ghost" onClick={() => go(step - 1)}>Back</button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" className="bt-btn" disabled={!canAdvance()} onClick={() => go(step + 1)}>
              {key === "intro" ? "Start the baseline" : key === "attitude" ? "See my score" : "Continue"}
            </button>
          ) : (
            <button type="button" className="bt-btn" onClick={reset}>Take it again</button>
          )}
        </div>
      </div>
    </div>
  );
}
