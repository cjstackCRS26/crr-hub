import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Goal Stack Planner · goals and weekly habits
   Level II · Discover · Step 3 Define Your Purpose (goal pyramid)
                      · Step 4 Commit to the Process (habits, four weeks)
   Layer 1: Primary goal · Layer 2: Milestones · Layer 3: Habits

   Follows CRR Platform Tool Record Spec v0.1:
     · saves on this device under crs:goalstack:v1
     · reads/writes the shared profile crs:profile:v1
     · reads Discover (crs:discover:v1) and the Wheel (crs:wheel:v1) when they
       are on the same site, so the student never retypes them
     · exports a crr.record/v1 envelope
   ============================================================ */

const NAVY = "#0F2440", NAVY_MID = "#1B3B6F", GOLD = "#C08A2E", GOLD_LT = "#E6C46A";
const PAPER = "#EEF1F6", LINE = "#D3DAE5", INK = "#0F2440", MUTE = "#5C6B82", GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const STORE = "crs:goalstack:v1", PROFILE = "crs:profile:v1", DISCOVER = "crs:discover:v1", WHEEL = "crs:wheel:v1";
const TOOL = { id: "goal-stack", name: "Goal Stack Planner", version: "1.0.0" };
const FRAME = {
  level: 2, levelName: "Discover", steps: [3, 4], code: "CRR-L2-S03",
  milestones: { pyramid: "CRR-L2-S03-M2", habits: "CRR-L2-S04-M2", fourWeeks: "CRR-L2-S04-M3" },
};

const ls = {
  get(k) { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, o) { try { window.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } },
};
const iso = (dt) => new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const todayISO = () => iso(new Date());
const parse = (s) => new Date(s + "T12:00:00");
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const mondayOf = (s) => { const d = parse(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return iso(d); };
const fmt = (s, o) => (s ? parse(s).toLocaleDateString(undefined, o || { month: "short", day: "numeric" }) : "");
const sheetDate = (s) => { if (!s) return ""; const [y, m, d] = s.split("-"); return `${+m}/${+d}/${y}`; };
const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ---------- the four commitments (Step 4) ---------- */
const DOMAINS = {
  athletic: { label: "Your sport", long: "Athletic development", color: GOLD, short: "Sport" },
  academic: { label: "Your academics", long: "Grades and eligibility", color: "#2E6E7E", short: "Academics" },
  exposure: { label: "Your recruiting", long: "Exposure and communication", color: NAVY_MID, short: "Recruiting" },
  readiness: { label: "Yourself", long: "Personal and financial readiness", color: "#5B4B7A", short: "Self" },
};
const DOMAIN_KEYS = Object.keys(DOMAINS);

const GOAL_CATEGORIES = [
  { key: "compete", label: "Compete in college athletics", note: "Every level is a real outcome. This tool does not rank them.",
    options: ["Compete at an NCAA Division I program", "Compete at an NCAA Division II program", "Compete at an NCAA Division III program", "Compete at an NAIA program", "Compete at a junior college program", "Walk on at a four-year program", "Compete at the club or intramural level"] },
  { key: "academic", label: "Academic and admission goals", note: "",
    options: ["Be admitted to a four-year college", "Earn an academic scholarship", "Graduate with a specific GPA", "Be admitted to a specific major or program", "Complete a certification or CTE pathway"] },
  { key: "career", label: "Career and pathway goals", note: "",
    options: ["Enter a specific career field", "Complete an apprenticeship or trade pathway", "Enlist in a branch of military service", "Start postsecondary training after graduation"] },
];

const MILESTONE_BANK = {
  athletic: ["Earn a varsity starting role", "Reach a measurable performance benchmark in my event or position", "Complete a full off-season strength program", "Add a second position or event to my game", "Compete for a club or travel team", "Stay injury-free through a full season"],
  academic: ["Raise my GPA to the level my target programs expect", "Complete every NCAA or NAIA core course requirement on schedule", "Register with the NCAA Eligibility Center", "Take a college entrance exam", "Pass every course with no credit recovery needed", "Enroll in an honors, AP, or dual enrollment course"],
  exposure: ["Build a highlight video coaches can watch", "Write and send an introduction email to college coaches", "Attend a camp, clinic, or showcase", "Build a complete online recruiting profile", "Have a recruiting conversation with my high school coach", "Respond to every coach who contacts me within 48 hours"],
  readiness: ["Understand what college actually costs my family", "Complete a financial aid conversation with my counselor", "Build a weekly schedule I can sustain in season", "Identify three adults who will advocate for me", "Visit a college campus", "Be able to describe myself to a coach without notes"],
};

const HABIT_BANK = {
  athletic: [{ t: "Position or skill work on my own", m: 30, x: 3 }, { t: "Strength or conditioning session", m: 45, x: 3 }, { t: "Watch film of myself or my position", m: 20, x: 1 }, { t: "Mobility, stretching, or recovery work", m: 15, x: 4 }, { t: "Log what I did in training", m: 5, x: 3 }],
  academic: [{ t: "Review notes before the night before a test", m: 30, x: 3 }, { t: "Check my grades in the portal", m: 5, x: 1 }, { t: "Ask one teacher a question about something I missed", m: 10, x: 1 }, { t: "Plan my week around games and travel", m: 15, x: 1 }, { t: "Read something outside of an assignment", m: 20, x: 3 }],
  exposure: [{ t: "Clip one piece of game footage", m: 15, x: 1 }, { t: "Send or reply to one coach email", m: 15, x: 1 }, { t: "Research one college program in depth", m: 20, x: 1 }, { t: "Update my recruiting profile", m: 10, x: 1 }],
  readiness: [{ t: "Talk to a parent or guardian about the plan", m: 15, x: 1 }, { t: "Check in with my counselor or coach", m: 10, x: 1 }, { t: "Get eight hours of sleep on a school night", m: 0, x: 5 }, { t: "Review my goal stack and mark what I did", m: 10, x: 1 }],
};

/* Wheel of Recruiting Success areas → the four commitments, and its suggested actions */
const WHEEL_AREAS = { athletic: "Athletic Development", exposure: "Recruitment & Exposure", mental: "Mental Toughness & Focus", character: "Character & Leadership", time: "Time Management & Balance", support: "Support System", academic: "Academic Achievement", fit: "College Fit & Decision-Making" };
const WHEEL_TO_DOMAIN = { athletic: "athletic", exposure: "exposure", academic: "academic", mental: "readiness", character: "readiness", time: "readiness", support: "readiness", fit: "readiness" };
const WHEEL_ACTIONS = {
  athletic: ["Ask your coach for the one thing to work on this month", "Film one full game and watch it", "Write down a measurable benchmark for your position"],
  exposure: ["Cut a three-minute highlight with your best five plays first", "Send one introduction email with film attached", "Fill out one recruiting questionnaire this week"],
  mental: ["Name your reset routine after a mistake and use it in one practice", "Ask a teammate how you look after things go wrong"],
  character: ["Audit your social media as if a coach were reading it", "Volunteer for something on your team nobody wants to do"],
  time: ["Build one week's schedule in advance, including travel", "Move your bedtime thirty minutes earlier for a week"],
  support: ["Name three adults who would speak for you, and tell them your goals", "Ask one of them for honest feedback this week"],
  academic: ["Look up your GPA today", "Book a counselor meeting about your four-year plan", "Calculate your NCAA core GPA"],
  fit: ["Name five schools and one reason each", "Read the recruiting calendar for your sport", "Run one net price calculator with a parent"],
};

/* ---------- grade and deadlines ---------- */
const schoolYearEnd = (d = new Date()) => (d.getMonth() >= 6 ? d.getFullYear() + 1 : d.getFullYear());
const gradeFromGrad = (grad) => { const g = 12 - ((parseInt(grad, 10) || 0) - schoolYearEnd()); return g >= 9 && g <= 12 ? String(g) : ""; };
function markersFor(grade) {
  const n = parseInt(grade, 10) || 9, sy = schoolYearEnd();
  const out = [];
  for (let g = n; g <= 12; g++) {
    const y = sy + (g - n);
    out.push({ t: `End of ${g}th grade`, date: `${y}-06-15` });
    if (g < 12) out.push({ t: `Summer before ${g + 1}th grade`, date: `${y}-08-15` });
  }
  return out.filter((m) => m.date >= todayISO());
}

/* ---------- imports from the student's other tools ---------- */
function readImports() {
  const out = { discover: null, wheel: null };
  const ds = ls.get(DISCOVER);
  if (ds && (ds.growth?.length || ds.barriers?.length || ds.why)) {
    out.discover = {
      growth: ds.growth || [],
      owned: (ds.barriers || []).filter((b) => ds.control?.[b] === "own"),
      signature: ds.signature || [],
      why: clean(ds.why), grade: ds.profile?.grade || "",
    };
  }
  const wh = ls.get(WHEEL);
  if (wh && wh.ratings) {
    const raw = {};
    Object.entries(wh.ratings).forEach(([k, v]) => { const a = k.split("|")[0]; if (!raw[a]) raw[a] = { s: 0, n: 0 }; raw[a].s += v || 0; raw[a].n += v ? 1 : 0; });
    const scored = Object.entries(raw).filter(([, r]) => r.n === 4).map(([a, r]) => ({ a, s: r.s }));
    if (scored.length >= 4) {
      const low = scored.sort((x, y) => x.s - y.s).slice(0, 2).map((x) => x.a).filter((a) => WHEEL_AREAS[a]);
      out.wheel = { low, at: wh.at || null };
    }
  }
  return out;
}

const blank = () => ({
  step: 0, built: false, builtOn: "", grade: "", catKey: "", primary: "", customPrimary: "", why: "",
  milestones: [], habits: [], log: {}, reviews: [],
});

const STEPS = [{ key: "intro", label: "Start" }, { key: "primary", label: "Primary goal" }, { key: "milestones", label: "Milestones" }, { key: "habits", label: "Habits" }, { key: "stack", label: "My stack" }];
const MAX_MS = 6;
let SEQ = 0; const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);

/* ============================================================ */
export default function GoalStackPlanner() {
  const IMP = useMemo(readImports, []);
  const [d, setD] = useState(() => {
    const saved = ls.get(STORE);
    if (saved) return { ...blank(), ...saved };
    const prof = ls.get(PROFILE) || {};
    const b = blank();
    b.grade = gradeFromGrad(prof.grad) || (["9", "10", "11", "12"].includes(String(IMP.discover?.grade)) ? String(IMP.discover.grade) : "");
    b.why = IMP.discover?.why || "";
    return b;
  });
  const [view, setView] = useState(() => (ls.get(STORE)?.built ? "week" : "build"));
  const [openDomain, setOpenDomain] = useState("athletic");
  const [activeMs, setActiveMs] = useState(null);
  const [customMs, setCustomMs] = useState("");
  const [customHab, setCustomHab] = useState({ t: "", m: "15" });
  const [week, setWeek] = useState(mondayOf(todayISO()));
  const [msg, setMsg] = useState("");
  const [importText, setImportText] = useState("");

  useEffect(() => { if (!ls.set(STORE, d)) setMsg("This browser is blocking saving. Use “Save a copy” so you don’t lose your plan."); }, [d]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 4000); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [view, d.step]);

  const up = (patch) => setD((p) => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) }));
  const step = d.step, key = STEPS[step].key;
  const cat = GOAL_CATEGORIES.find((c) => c.key === d.catKey);
  const goalText = clean(d.customPrimary) || d.primary;
  const markers = markersFor(d.grade);
  const markerDate = (t) => markers.find((m) => m.t === t)?.date || "";

  const coverage = useMemo(() => { const c = {}; DOMAIN_KEYS.forEach((k) => { c[k] = d.milestones.filter((m) => m.domain === k).length; }); return c; }, [d.milestones]);
  const gaps = DOMAIN_KEYS.filter((k) => coverage[k] === 0);
  const habitDomain = (h) => d.milestones.find((m) => m.id === h.msId)?.domain;
  const habitCoverage = useMemo(() => { const c = {}; DOMAIN_KEYS.forEach((k) => { c[k] = d.habits.filter((h) => habitDomain(h) === k).length; }); return c; }, [d.habits, d.milestones]);
  const weeklyMinutes = d.habits.reduce((s, h) => s + h.minutes * h.perWeek, 0);
  const weeklyHours = (weeklyMinutes / 60).toFixed(1);
  const habitsFor = (msId) => d.habits.filter((h) => h.msId === msId);

  /* ---------- edits ---------- */
  const toggleMilestone = (text, domain) => {
    const t = clean(text); if (!t) return;
    up((p) => {
      const ex = p.milestones.find((m) => m.text === t);
      if (ex) return { milestones: p.milestones.filter((m) => m.id !== ex.id), habits: p.habits.filter((h) => h.msId !== ex.id) };
      if (p.milestones.length >= MAX_MS) return {};
      return { milestones: [...p.milestones, { id: uid("m"), text: t, domain, by: markers[0]?.t || "", done: false, doneOn: "", verifiedBy: "" }] };
    });
  };
  const removeMilestone = (id) => up((p) => ({ milestones: p.milestones.filter((m) => m.id !== id), habits: p.habits.filter((h) => h.msId !== id) }));
  const setMs = (id, patch) => up((p) => ({ milestones: p.milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)) }));
  const toggleHabit = (msId, h) => up((p) => {
    const ex = p.habits.find((x) => x.msId === msId && x.text === h.t);
    if (ex) return { habits: p.habits.filter((x) => x.id !== ex.id) };
    return { habits: [...p.habits, { id: uid("h"), msId, text: h.t, minutes: h.m, perWeek: h.x }] };
  });
  const setHabit = (id, patch) => up((p) => ({ habits: p.habits.map((h) => (h.id === id ? { ...h, ...patch } : h)) }));
  const addCustomHabit = (msId) => {
    const t = clean(customHab.t); if (!t) return;
    toggleHabit(msId, { t, m: Math.max(0, Math.min(240, parseInt(customHab.m, 10) || 0)), x: 3 });
    setCustomHab({ t: "", m: "15" });
  };

  /* ---------- daily log ---------- */
  const isOn = (date, hid) => (d.log[date] || []).includes(hid);
  const tick = (date, hid) => up((p) => {
    const cur = p.log[date] || [];
    const next = cur.includes(hid) ? cur.filter((x) => x !== hid) : [...cur, hid];
    const log = { ...p.log }; if (next.length) log[date] = next; else delete log[date];
    return { log };
  });
  const weekDates = (mon) => Array.from({ length: 7 }, (_, i) => addDays(mon, i));
  const doneInWeek = (mon, hid) => weekDates(mon).filter((dt) => isOn(dt, hid)).length;
  const trackedWeeks = useMemo(() => {
    const ids = new Set(d.habits.map((h) => h.id));
    const s = new Set(); Object.entries(d.log).forEach(([dt, hs]) => { if (hs.some((h) => ids.has(h))) s.add(mondayOf(dt)); });
    return [...s].sort();
  }, [d.log, d.habits]);
  const weekHit = (mon) => d.habits.length > 0 && d.habits.every((h) => doneInWeek(mon, h.id) >= h.perWeek);

  /* ---------- gates ---------- */
  const canAdvance = () => {
    switch (key) {
      case "primary": return d.grade && goalText && clean(d.why).length >= 10;
      case "milestones": return d.milestones.length >= 2 && d.milestones.every((m) => m.by);
      case "habits": return d.milestones.every((m) => habitsFor(m.id).length >= 1);
      default: return true;
    }
  };
  const gate = () => ({ primary: "Choose your grade and a primary goal, and write a sentence about why it matters.", milestones: "Choose at least two milestones and set a deadline for each.", habits: "Every milestone needs at least one habit underneath it." }[key] || "");
  const go = (n) => up({ step: n });
  const finish = () => {
    up((p) => ({ built: true, builtOn: p.builtOn || todayISO(), reviews: [...p.reviews, { on: todayISO(), goal: goalText, milestones: p.milestones.length, habits: p.habits.length }] }));
    setView("week"); setMsg("Your stack is saved. Check in here every week.");
  };

  /* ---------- status for the dashboard ---------- */
  const status = {
    pyramid: d.built && !!goalText && clean(d.why).length >= 10 && d.milestones.length >= 2 && d.habits.length >= 1,
    habits: DOMAIN_KEYS.every((k) => habitCoverage[k] > 0),
    fourWeeks: trackedWeeks.length >= 4,
  };
  const dashLines = () => [
    `${FRAME.milestones.pyramid} Write your why and build your goal pyramid: ${status.pyramid ? "done " + sheetDate(d.builtOn) : "not yet"}`,
    `${FRAME.milestones.habits} One habit for each of the four commitments: ${status.habits ? "done" : "missing " + DOMAIN_KEYS.filter((k) => !habitCoverage[k]).map((k) => DOMAINS[k].short).join(", ")}`,
    `${FRAME.milestones.fourWeeks} Track your habits for four weeks: ${status.fourWeeks ? "done" : trackedWeeks.length + " of 4 weeks"}`,
    `Primary goal: ${goalText}`,
    ...d.milestones.map((m) => `Milestone (${DOMAINS[m.domain].short}): ${m.text}, by ${m.by.toLowerCase()}${m.done ? `, done ${sheetDate(m.doneOn)}${m.verifiedBy ? ` (confirmed by ${m.verifiedBy})` : ""}` : ""}`),
  ].join("\n");
  const prof = ls.get(PROFILE) || {};
  const record = () => ({
    schema: "crr.record/v1", tool: TOOL, framework: { ...FRAME }, exportedAt: new Date().toISOString(),
    student: { first: prof.first || "", last: prof.last || "", grad: prof.grad || "", school: prof.school || "", sport: prof.sport || "", team: prof.team || "", position: prof.position || "" },
    status: { complete: status.pyramid, pyramid: status.pyramid, habitsEachCommitment: status.habits, fourWeeksTracked: status.fourWeeks, weeksTracked: trackedWeeks.length, builtOn: d.builtOn || null },
    data: { grade: d.grade, category: d.catKey, primaryGoal: goalText, why: d.why, milestones: d.milestones.map(({ id, text, domain, by, done, doneOn, verifiedBy }) => ({ id, text, domain, by, byDate: markerDate(by), done, doneOn, verifiedBy })),
      habits: d.habits.map(({ id, msId, text, minutes, perWeek }) => ({ id, milestone: msId, text, minutes, perWeek })), weeklyMinutes, log: d.log, reviews: d.reviews },
  });
  const copyText = async (text, ok) => { try { await navigator.clipboard.writeText(text); setMsg(ok); } catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); } };
  const download = async () => {
    const filename = `goal-stack-${todayISO()}.json`, data = JSON.stringify(record(), null, 2);
    let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null; } catch (e) { dl = null; }
    if (dl) { try { await dl.save({ filename, data }); setMsg("Saved a copy."); } catch (e) { setMsg(e && e.code === "declined" ? "Not saved." : "Saving isn't available here. Use “Copy record” instead."); } return; }
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setMsg("Saved a copy to your downloads."); }
    catch (e) { setMsg("Downloads are blocked here. Use “Copy record” instead."); }
  };
  const doImport = () => {
    try {
      const r = JSON.parse(importText);
      if (r.schema !== "crr.record/v1" || r.tool?.id !== TOOL.id) throw new Error("x");
      const x = r.data || {};
      const cat2 = GOAL_CATEGORIES.find((c) => c.key === x.category);
      const isOpt = cat2 && cat2.options.includes(x.primaryGoal);
      setD({ ...blank(), built: !!r.status?.builtOn, builtOn: r.status?.builtOn || "", step: 4, grade: x.grade || "", catKey: x.category || "",
        primary: isOpt ? x.primaryGoal : "", customPrimary: isOpt ? "" : (x.primaryGoal || ""), why: x.why || "",
        milestones: (x.milestones || []).map((m) => ({ id: m.id, text: m.text, domain: m.domain, by: m.by, done: !!m.done, doneOn: m.doneOn || "", verifiedBy: m.verifiedBy || "" })),
        habits: (x.habits || []).map((h) => ({ id: h.id, msId: h.milestone, text: h.text, minutes: h.minutes, perWeek: h.perWeek })), log: x.log || {}, reviews: x.reviews || [] });
      setImportText(""); setView(r.status?.builtOn ? "week" : "build"); setMsg("Your goal stack is loaded on this device.");
    } catch (e) { setMsg("That isn’t a Goal Stack record. Paste the whole file’s text."); }
  };

  const wheelSuggest = (domain) => (IMP.wheel ? IMP.wheel.low.filter((a) => WHEEL_TO_DOMAIN[a] === domain).flatMap((a) => WHEEL_ACTIONS[a].map((t) => ({ t, m: 15, x: 1, from: WHEEL_AREAS[a] }))) : []);
  const thisMon = mondayOf(todayISO());
  const T = todayISO();

  /* ============================================================ */
  const Pyramid = () => (<>
    <div className="gs-tier" style={{ background: NAVY, color: "#fff" }}>
      <p className="gs-tier-l" style={{ color: GOLD_LT }}>Primary goal</p>
      <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 20, lineHeight: 1.35, margin: "0 0 10px", fontWeight: 600 }}>{goalText}</p>
      {d.why && <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: 0, color: "#C3CFDF" }}>{d.why}</p>}
    </div>
    <h3 className="gs-h3">Milestones</h3>
    {d.milestones.map((m) => (
      <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
        <p className="gs-ms-t">{m.done ? "✓ " : ""}{m.text}</p>
        <p className="gs-ms-by">{DOMAINS[m.domain].label} · by {m.by.toLowerCase()}{m.done ? ` · done ${fmt(m.doneOn)}${m.verifiedBy ? `, confirmed by ${m.verifiedBy}` : ""}` : ""}</p>
        {habitsFor(m.id).map((h) => (<div key={h.id} className="gs-hab"><span className="gs-hab-t">{h.text}</span><span className="gs-hab-m">{h.perWeek}×/wk{h.minutes ? ` · ${h.minutes} min` : ""}</span></div>))}
      </div>
    ))}
  </>);

  return (
    <div className="gs-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600&display=swap');
        .gs-root{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 110px;-webkit-font-smoothing:antialiased;}
        .gs-root *{box-sizing:border-box;}
        .gs-bar{background:${NAVY};color:#fff;padding:14px 20px 0;position:sticky;top:0;z-index:20;}
        .gs-bar-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-bottom:11px;}
        .gs-mark{font-size:12px;letter-spacing:.06em;font-weight:600;color:${GOLD_LT};}
        .gs-lvl{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .gs-rail{display:flex;gap:3px;padding-bottom:12px;}
        .gs-tabsbar{display:flex;}
        .gs-tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .gs-tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .gs-wrap{max-width:720px;margin:0 auto;padding:26px 20px 0;}
        .gs-kicker{font-size:13px;color:${MUTE};font-weight:500;margin:0 0 6px;}
        .gs-h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;line-height:1.2;font-weight:600;margin:0 0 14px;letter-spacing:-.01em;}
        .gs-h2{font-family:'IBM Plex Serif',Georgia,serif;font-size:23px;line-height:1.25;font-weight:600;margin:0 0 8px;letter-spacing:-.01em;}
        .gs-h3{font-size:15px;font-weight:600;margin:26px 0 9px;color:${NAVY};}
        .gs-lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;color:#33455F;margin:0 0 18px;max-width:62ch;}
        .gs-note{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 14px;max-width:62ch;}
        .gs-card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .gs-chips{display:flex;flex-wrap:wrap;gap:7px;}
        .gs-chip{font-family:inherit;font-size:13.5px;padding:8px 13px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;text-align:left;transition:background .12s,color .12s,border-color .12s;}
        .gs-chip:disabled{opacity:.5;cursor:not-allowed;}
        .gs-chip:focus-visible,.gs-opt:focus-visible,.gs-tab:focus-visible,.gs-freq-b:focus-visible,.gs-day:focus-visible,.gs-btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gs-opt{display:block;width:100%;font-family:inherit;font-size:14.5px;line-height:1.4;padding:12px 14px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};margin-bottom:7px;cursor:pointer;text-align:left;}
        .gs-label{display:block;font-size:13.5px;font-weight:600;margin-bottom:6px;}
        .gs-input,.gs-select,.gs-text{width:100%;font-family:inherit;font-size:15px;padding:10px 12px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .gs-text{min-height:78px;resize:vertical;line-height:1.5;}
        .gs-input:focus,.gs-select:focus,.gs-text:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .gs-field{margin-bottom:16px;}
        .gs-tabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px;}
        .gs-tab{flex:1 1 0;min-width:84px;font-family:inherit;font-size:12.5px;font-weight:500;padding:9px 6px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .gs-meter{display:flex;gap:4px;margin:12px 0 4px;}
        .gs-meter-cell{flex:1;padding:8px 6px;border-radius:2px;font-size:11.5px;text-align:center;border:1px solid ${LINE};line-height:1.3;}
        .gs-budget{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:14px;margin:14px 0;}
        .gs-budget-n{font-family:'IBM Plex Serif',Georgia,serif;font-size:32px;font-weight:600;line-height:1;margin:0 0 4px;}
        .gs-tier{border-radius:3px;padding:15px 16px;margin-bottom:8px;}
        .gs-tier-l{font-size:11.5px;font-weight:600;letter-spacing:.05em;margin:0 0 6px;opacity:.9;}
        .gs-ms{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:13px 14px;margin-bottom:8px;}
        .gs-ms-t{font-size:14.5px;font-weight:600;line-height:1.4;margin:0 0 4px;}
        .gs-ms-by{font-size:12.5px;color:${MUTE};margin:0;}
        .gs-hab{display:flex;align-items:flex-start;gap:9px;padding:8px 0;border-top:1px solid #E8ECF3;}
        .gs-hab-t{font-size:13.5px;line-height:1.4;flex:1;}
        .gs-hab-m{font-size:11.5px;color:${MUTE};white-space:nowrap;}
        .gs-freq{display:flex;gap:3px;margin-top:6px;flex-wrap:wrap;}
        .gs-freq-b{font-family:inherit;font-size:11px;width:28px;height:28px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .gs-alert{border:1px solid ${LINE};border-left:3px solid ${FLAG};background:#fff;border-radius:3px;padding:13px 14px;margin:12px 0;}
        .gs-alert-t{font-size:13.5px;font-weight:600;margin:0 0 5px;color:${FLAG};}
        .gs-ok{border-left-color:${GREEN};}
        .gs-foot{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);border-top:1px solid ${LINE};padding:11px 20px calc(11px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .gs-foot-in{max-width:720px;margin:0 auto;display:flex;gap:10px;}
        .gs-btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 22px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;flex:1;}
        .gs-btn.inline{flex:none;}
        .gs-btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .gs-ghost{background:transparent;color:${MUTE};border:1px solid ${LINE};flex:0 0 auto;padding:12px 16px;font-weight:500;}
        .gs-gate{font-size:12.5px;color:${MUTE};text-align:center;margin:0 0 8px;}
        .gs-import{background:#fff;border:1px solid ${LINE};border-left:3px solid ${NAVY_MID};border-radius:3px;padding:12px 14px;margin-bottom:10px;}
        .gs-import p{margin:0;font-size:13.5px;line-height:1.5;color:${MUTE};}
        .gs-days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;}
        .gs-day{font-family:inherit;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${MUTE};cursor:pointer;padding:6px 0;font-size:11px;line-height:1.2;}
        .gs-day.on{background:${GREEN};border-color:${GREEN};color:#fff;font-weight:600;}
        .gs-day.today{box-shadow:inset 0 -3px 0 ${GOLD};}
        .gs-day:disabled{opacity:.35;cursor:not-allowed;}
        .gs-wknav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;}
        .gs-mini{font-family:inherit;font-size:12px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .gs-mini:disabled{opacity:.4;cursor:not-allowed;}
        .gs-hist{display:flex;gap:3px;}
        .gs-hist span{width:16px;height:16px;border-radius:2px;display:inline-block;}
        .gs-row{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #EDF0F5;font-size:13.5px;}
        .gs-row:last-child{border-bottom:none;}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.6;min-height:110px;}
        details summary{cursor:pointer;font-size:12.5px;font-weight:600;color:${NAVY_MID};}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:90px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        @media (prefers-reduced-motion:reduce){.gs-root *{transition:none!important;}}
        @media (max-width:430px){.gs-h1{font-size:25px;} .gs-h2{font-size:20px;} .gs-tab{min-width:0;font-size:11.5px;} .gs-meter-cell{font-size:10.5px;padding:7px 3px;}}
        @media print{@page{size:letter;margin:.55in;} .gs-root{background:#fff;padding:0;min-height:0;} .gs-bar,.gs-foot,.noprint,.toast{display:none!important;} .gs-wrap{max-width:none;padding:0;} .gs-root *{-webkit-print-color-adjust:exact;print-color-adjust:exact;} .gs-ms{break-inside:avoid;}}
      `}</style>

      <div className="gs-bar">
        <div className="gs-bar-top">
          <span className="gs-mark">College Recruiting Standard</span>
          <span className="gs-lvl">Level II · Steps 3–4<br />Goal Stack Planner</span>
        </div>
        {view === "build" ? (
          <div className="gs-rail">{STEPS.map((s, i) => <div key={s.key} style={{ flex: 1, height: 3, borderRadius: 2, background: i < step ? GOLD : i === step ? GOLD_LT : "#2B4568" }} />)}</div>
        ) : (
          <div className="gs-tabsbar">
            {[["week", "This week"], ["stack", "My stack"], ["record", "Record"]].map(([v, t]) => (
              <button key={v} type="button" className="gs-tb" onClick={() => setView(v)} style={{ color: view === v ? "#fff" : "#8FA3BF", borderBottomColor: view === v ? GOLD : "transparent", fontWeight: view === v ? 600 : 500 }}>{t}</button>
            ))}
          </div>
        )}
      </div>

      <div className="gs-wrap">
        {/* ======================= BUILD ======================= */}
        {view === "build" && <>
          {key === "intro" && (
            <div>
              <p className="gs-kicker">Goal setting</p>
              <h1 className="gs-h1">Big goals are not plans. Stacks are.</h1>
              <p className="gs-lead">Most students write down a goal once and never look at it again. This tool builds your goal in three layers, and only the bottom layer asks anything of you this week.</p>
              <div className="gs-tier" style={{ background: NAVY, color: "#fff" }}><p className="gs-tier-l" style={{ color: GOLD_LT }}>Layer 1 · set once a year</p><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>Your primary goal. The outcome you are working toward.</p></div>
              <div className="gs-tier" style={{ background: NAVY_MID, color: "#fff" }}><p className="gs-tier-l" style={{ color: GOLD_LT }}>Layer 2 · checked each term</p><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>Milestones. What has to be true before the primary goal is possible.</p></div>
              <div className="gs-tier" style={{ background: "#fff", border: `1px solid ${LINE}` }}><p className="gs-tier-l" style={{ color: GOLD }}>Layer 3 · checked every week</p><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>Habits. The specific things you do on a Tuesday.</p></div>
              {(IMP.discover || IMP.wheel) && <div className="gs-import" style={{ marginTop: 16 }}><p><b style={{ color: INK }}>Found on this device:</b> {[IMP.discover && "your Discover Assessment", IMP.wheel && "your Wheel of Recruiting Success"].filter(Boolean).join(" and ")}. You'll see them along the way.</p></div>}
              <p className="gs-note" style={{ marginTop: 20 }}>This tool will not tell you your goal is unrealistic. It will show you whether your plan covers everything the goal requires, and how many hours a week you are committing to.</p>
              {d.built && <p className="gs-note">You already have a stack. Changes you make here update it, and your check-ins stay.</p>}
            </div>
          )}

          {key === "primary" && (
            <div>
              <p className="gs-kicker">Layer 1</p>
              <h2 className="gs-h2">What is the one thing you are working toward?</h2>
              <p className="gs-note">One primary goal. Not three. The stack only works if everything underneath points at the same place.</p>
              <div className="gs-field">
                <label className="gs-label" htmlFor="gr">Your current grade</label>
                <select id="gr" className="gs-select" value={d.grade} onChange={(e) => up({ grade: e.target.value })}>
                  <option value="">Choose a grade</option>{[9, 10, 11, 12].map((g) => <option key={g} value={String(g)}>{g}th grade</option>)}
                </select>
                {d.grade && <p className="gs-note" style={{ marginTop: 8, marginBottom: 0 }}>Your planning horizon runs from now to the end of 12th grade: {markers.length} checkpoint{markers.length === 1 ? "" : "s"}.</p>}
              </div>
              <h3 className="gs-h3">Category</h3>
              <div className="gs-chips">
                {GOAL_CATEGORIES.map((c) => { const on = d.catKey === c.key; return (
                  <button key={c.key} type="button" className="gs-chip" aria-pressed={on} onClick={() => up({ catKey: on ? "" : c.key, primary: "" })} style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK, borderColor: on ? NAVY : LINE }}>{c.label}</button>); })}
              </div>
              {cat && <>
                {cat.note && <p className="gs-note" style={{ marginTop: 14, marginBottom: 8 }}>{cat.note}</p>}
                <h3 className="gs-h3">Choose one</h3>
                {cat.options.map((o) => { const on = d.primary === o; return (
                  <button key={o} type="button" className="gs-opt" aria-pressed={on} onClick={() => up({ primary: on ? "" : o, customPrimary: "" })} style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK, borderColor: on ? NAVY : LINE, fontWeight: on ? 600 : 400 }}>{o}</button>); })}
                <div className="gs-field" style={{ marginTop: 14 }}>
                  <label className="gs-label" htmlFor="cp">Or write your own</label>
                  <input id="cp" className="gs-input" value={d.customPrimary} placeholder="In your own words" onChange={(e) => up({ customPrimary: e.target.value, primary: e.target.value ? "" : d.primary })} />
                </div>
              </>}
              {goalText && (
                <div className="gs-field" style={{ marginTop: 18 }}>
                  <label className="gs-label" htmlFor="wy">Why does this matter to you?</label>
                  <p className="gs-note" style={{ marginBottom: 6 }}>One or two sentences. When a Tuesday in February is hard, this is the part you come back and read.{IMP.discover?.why ? " We started it with the why from your Discover Assessment. Change it if you like." : ""}</p>
                  <textarea id="wy" className="gs-text" value={d.why} placeholder="Because..." onChange={(e) => up({ why: e.target.value })} />
                </div>
              )}
            </div>
          )}

          {key === "milestones" && (
            <div>
              <p className="gs-kicker">Layer 2</p>
              <h2 className="gs-h2">What has to be true first?</h2>
              <p className="gs-note">Choose two to four milestones, one from each commitment if you can. Then give each one a deadline. These are the things a counselor or coach can confirm.</p>
              {IMP.discover && (IMP.discover.growth.length > 0 || IMP.discover.owned.length > 0) && (
                <div className="gs-import"><p style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>From your Discover Assessment</p>
                  <p>{IMP.discover.growth.length > 0 && <>Growth priorities: {IMP.discover.growth.join(", ")}. </>}{IMP.discover.owned.length > 0 && <>Barriers you said you control: {IMP.discover.owned.join(", ")}. </>}Look for milestones that address these.</p></div>
              )}
              {IMP.wheel && <div className="gs-import"><p style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>From your Wheel of Recruiting Success</p><p>Your lowest areas: {IMP.wheel.low.map((a) => WHEEL_AREAS[a]).join(" and ")}. You'll see habit ideas for them on the next screen.</p></div>}

              <div className="gs-meter">{DOMAIN_KEYS.map((k) => { const n = coverage[k]; return (
                <div key={k} className="gs-meter-cell" style={{ background: n ? DOMAINS[k].color : "#fff", color: n ? "#fff" : MUTE, borderColor: n ? DOMAINS[k].color : LINE }}>{DOMAINS[k].short}<br />{n === 0 ? "none" : n}</div>); })}</div>
              <p className="gs-note" style={{ marginTop: 0 }}>Coverage across the four commitments.</p>

              <div className="gs-card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: MUTE, margin: "0 0 8px" }}>Selected: {d.milestones.length} of {MAX_MS}</p>
                {d.milestones.length === 0 ? <p style={{ fontSize: 13.5, color: MUTE, margin: 0, lineHeight: 1.5 }}>Nothing chosen yet. Pick from any of the four commitments below. Your choices stay here when you switch.</p> : (
                  <div className="gs-chips">{d.milestones.map((m) => (
                    <button key={m.id} type="button" className="gs-chip" aria-label={`Remove ${m.text}`} onClick={() => removeMilestone(m.id)} style={{ background: DOMAINS[m.domain].color, color: "#fff", borderColor: DOMAINS[m.domain].color, fontSize: 12.5, padding: "6px 11px" }}>{m.text} ×</button>))}</div>
                )}
              </div>

              <div className="gs-tabs">{DOMAIN_KEYS.map((k) => { const on = openDomain === k; return (
                <button key={k} type="button" className="gs-tab" aria-pressed={on} onClick={() => setOpenDomain(k)} style={{ background: on ? DOMAINS[k].color : "#fff", color: on ? "#fff" : MUTE, borderColor: on ? DOMAINS[k].color : LINE, fontWeight: on ? 600 : 500 }}>{DOMAINS[k].short}</button>); })}</div>
              <p className="gs-note">{DOMAINS[openDomain].label}: {DOMAINS[openDomain].long.toLowerCase()}.</p>
              {MILESTONE_BANK[openDomain].map((m) => { const on = d.milestones.some((x) => x.text === m); return (
                <button key={m} type="button" className="gs-opt" aria-pressed={on} disabled={!on && d.milestones.length >= MAX_MS} onClick={() => toggleMilestone(m, openDomain)}
                  style={{ background: on ? DOMAINS[openDomain].color : "#fff", color: on ? "#fff" : INK, borderColor: on ? DOMAINS[openDomain].color : LINE, fontWeight: on ? 600 : 400, opacity: !on && d.milestones.length >= MAX_MS ? .5 : 1 }}>{on ? "✓  " : ""}{m}</button>); })}
              {d.milestones.length >= MAX_MS && <p className="gs-note" style={{ color: FLAG, marginTop: 10 }}>You have {MAX_MS} milestones, which is the limit. Remove one above to swap it out.</p>}
              <div className="gs-field" style={{ marginTop: 14 }}>
                <label className="gs-label" htmlFor="cms">Or write your own {DOMAINS[openDomain].short.toLowerCase()} milestone</label>
                <div style={{ display: "flex", gap: 7 }}>
                  <input id="cms" className="gs-input" value={customMs} maxLength={120} placeholder="Something specific and checkable" onChange={(e) => setCustomMs(e.target.value)} />
                  <button type="button" className="gs-chip" disabled={!clean(customMs) || d.milestones.length >= MAX_MS} onClick={() => { toggleMilestone(customMs, openDomain); setCustomMs(""); }} style={{ flex: "0 0 auto", fontWeight: 600 }}>Add</button>
                </div>
              </div>
              {d.milestones.length > 0 && <>
                <h3 className="gs-h3">Set a deadline for each</h3>
                {d.milestones.map((m) => (
                  <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
                    <p className="gs-ms-t">{m.text}</p>
                    <select className="gs-select" aria-label={`Deadline for ${m.text}`} value={m.by} style={{ marginTop: 8, fontSize: 14 }} onChange={(e) => setMs(m.id, { by: e.target.value })}>
                      {!markers.some((mk) => mk.t === m.by) && <option value={m.by}>{m.by ? `By ${m.by.toLowerCase()}` : "Choose a deadline"}</option>}
                      {markers.map((mk) => <option key={mk.t} value={mk.t}>By {mk.t.toLowerCase()} ({fmt(mk.date, { month: "short", year: "numeric" })})</option>)}
                    </select>
                  </div>
                ))}
              </>}
              {d.milestones.length >= 2 && gaps.length > 0 && <div className="gs-alert"><p className="gs-alert-t">Your plan has a gap</p><p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>Nothing in your stack addresses {gaps.map((g) => DOMAINS[g].label.toLowerCase()).join(", or ")}. That is allowed. But most students who fall short of a goal like yours fall short in an area they never planned for.</p></div>}
              {d.milestones.length >= 2 && gaps.length === 0 && <div className="gs-alert gs-ok"><p className="gs-alert-t" style={{ color: GREEN }}>All four commitments covered</p><p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>Your milestones touch your sport, your academics, your recruiting and yourself.</p></div>}
            </div>
          )}

          {key === "habits" && (
            <div>
              <p className="gs-kicker">Layer 3</p>
              <h2 className="gs-h2">What do you do on a Tuesday?</h2>
              <p className="gs-note">Attach at least one habit to each milestone, and set how many times a week you will actually do it. The number below is your real commitment.</p>
              <div className="gs-budget">
                <p className="gs-budget-n" style={{ color: weeklyMinutes > 600 ? FLAG : NAVY }}>{weeklyHours}</p>
                <p style={{ fontSize: 13.5, color: MUTE, margin: 0, lineHeight: 1.5 }}>hours a week, on top of practice, games, homework and everything else.
                  {weeklyMinutes > 600 && " That is a lot. Consider cutting something before you commit to it."}
                  {weeklyMinutes > 0 && weeklyMinutes <= 90 && " That is a light plan. Look at whether it actually moves your milestones."}</p>
              </div>
              <div className="gs-meter">{DOMAIN_KEYS.map((k) => { const n = habitCoverage[k]; return (
                <div key={k} className="gs-meter-cell" style={{ background: n ? DOMAINS[k].color : "#fff", color: n ? "#fff" : MUTE, borderColor: n ? DOMAINS[k].color : LINE }}>{DOMAINS[k].short}<br />{n === 0 ? "no habit" : n + " habit" + (n > 1 ? "s" : "")}</div>); })}</div>
              <p className="gs-note" style={{ marginTop: 0 }}>Step 4 asks for one habit in each of the four commitments.</p>

              {d.milestones.map((m) => { const open = activeMs === m.id; const mine = habitsFor(m.id); const sugg = wheelSuggest(m.domain); return (
                <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
                  <p className="gs-ms-t">{m.text}</p>
                  <p className="gs-ms-by">{DOMAINS[m.domain].label} · by {m.by.toLowerCase()} · {mine.length} habit{mine.length === 1 ? "" : "s"}</p>
                  {mine.map((h) => (
                    <div key={h.id} className="gs-hab">
                      <div style={{ flex: 1 }}>
                        <p className="gs-hab-t" style={{ margin: 0 }}>{h.text}{h.minutes ? <span className="gs-hab-m"> · about {h.minutes} min</span> : null}</p>
                        <div className="gs-freq" role="group" aria-label={`Times per week for ${h.text}`}>
                          {[1, 2, 3, 4, 5, 6, 7].map((n) => (<button key={n} type="button" className="gs-freq-b" aria-pressed={h.perWeek === n} onClick={() => setHabit(h.id, { perWeek: n })} style={{ background: h.perWeek === n ? DOMAINS[m.domain].color : "#fff", color: h.perWeek === n ? "#fff" : MUTE, borderColor: h.perWeek === n ? DOMAINS[m.domain].color : LINE }}>{n}</button>))}
                          <span className="gs-hab-m" style={{ alignSelf: "center", marginLeft: 6 }}>× per week</span>
                        </div>
                      </div>
                      <button type="button" className="gs-chip" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => up((p) => ({ habits: p.habits.filter((x) => x.id !== h.id) }))}>Remove</button>
                    </div>
                  ))}
                  <button type="button" className="gs-chip" style={{ marginTop: 10 }} aria-expanded={open} onClick={() => setActiveMs(open ? null : m.id)}>{open ? "Close" : "Add a habit"}</button>
                  {open && (
                    <div style={{ marginTop: 10 }}>
                      {sugg.length > 0 && <p style={{ fontSize: 12, fontWeight: 600, color: MUTE, margin: "4px 0 6px" }}>From your Wheel</p>}
                      {[...sugg, ...HABIT_BANK[m.domain]].map((h) => { const on = mine.some((x) => x.text === h.t); return (
                        <button key={h.t} type="button" className="gs-opt" aria-pressed={on} onClick={() => toggleHabit(m.id, h)} style={{ background: on ? DOMAINS[m.domain].color : "#fff", color: on ? "#fff" : INK, borderColor: on ? DOMAINS[m.domain].color : LINE, fontSize: 13.5, padding: "10px 12px" }}>
                          {h.t}<span style={{ display: "block", fontSize: 11.5, opacity: .75, marginTop: 2 }}>{h.from ? `Wheel: ${h.from}` : `about ${h.m} min each`}</span></button>); })}
                      <div className="gs-field" style={{ marginTop: 10 }}>
                        <label className="gs-label" htmlFor={"ch" + m.id}>Or write your own habit</label>
                        <div style={{ display: "flex", gap: 7 }}>
                          <input id={"ch" + m.id} className="gs-input" maxLength={100} value={customHab.t} placeholder="Something you can do on a Tuesday" onChange={(e) => setCustomHab({ ...customHab, t: e.target.value })} />
                          <select className="gs-select" aria-label="Minutes each time" style={{ width: 96, flex: "0 0 auto" }} value={customHab.m} onChange={(e) => setCustomHab({ ...customHab, m: e.target.value })}>{["5", "10", "15", "20", "30", "45", "60", "90"].map((x) => <option key={x} value={x}>{x} min</option>)}</select>
                          <button type="button" className="gs-chip" style={{ flex: "0 0 auto", fontWeight: 600 }} disabled={!clean(customHab.t)} onClick={() => addCustomHabit(m.id)}>Add</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>); })}
            </div>
          )}

          {key === "stack" && (
            <div>
              <p className="gs-kicker">{d.grade}th grade · Goal stack</p>
              <h1 className="gs-h1">My stack</h1>
              <Pyramid />
              <div className="gs-budget"><p className="gs-budget-n">{weeklyHours}</p><p style={{ fontSize: 13.5, color: MUTE, margin: 0 }}>hours a week across {d.habits.length} habit{d.habits.length === 1 ? "" : "s"}.</p></div>
              {gaps.length > 0 && <div className="gs-alert"><p className="gs-alert-t">Open gap</p><p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>Nothing in this stack addresses {gaps.map((g) => DOMAINS[g].label.toLowerCase()).join(" or ")}. Bring this to your counselor or coach.</p></div>}
              <p className="gs-note" style={{ marginTop: 14 }}>Save it, and you'll check in on your habits every week from the This week tab.</p>
            </div>
          )}
        </>}

        {/* ======================= THIS WEEK ======================= */}
        {view === "week" && <>
          <p className="gs-kicker">Layer 3 · weekly check-in</p>
          <h1 className="gs-h1">This week</h1>
          <div className="gs-tier" style={{ background: NAVY, color: "#fff", padding: "12px 16px" }}>
            <p className="gs-tier-l" style={{ color: GOLD_LT, margin: "0 0 3px" }}>Working toward</p>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{goalText}</p>
          </div>
          <div className="gs-wknav noprint">
            <button type="button" className="gs-mini" onClick={() => setWeek(addDays(week, -7))}>‹ Earlier</button>
            <b style={{ fontSize: 14 }}>{week === thisMon ? "This week" : `Week of ${fmt(week)}`}</b>
            <button type="button" className="gs-mini" disabled={week >= thisMon} onClick={() => setWeek(addDays(week, 7))}>Later ›</button>
          </div>
          {d.habits.map((h) => { const n = doneInWeek(week, h.id); const dom = habitDomain(h); return (
            <div key={h.id} className="gs-card" style={{ borderLeft: `3px solid ${DOMAINS[dom]?.color || LINE}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4 }}>{h.text}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: n >= h.perWeek ? GREEN : MUTE, whiteSpace: "nowrap" }}>{n} of {h.perWeek}{n >= h.perWeek ? " ✓" : ""}</span>
              </div>
              <div className="gs-days">{weekDates(week).map((dt, i) => { const on = isOn(dt, h.id); return (
                <button key={dt} type="button" className={"gs-day" + (on ? " on" : "") + (dt === T ? " today" : "")} disabled={dt > T} aria-pressed={on} aria-label={`${h.text}, ${fmt(dt, { weekday: "long", month: "short", day: "numeric" })}`} onClick={() => tick(dt, h.id)}>{DAYS[i]}<br />{parse(dt).getDate()}</button>); })}</div>
            </div>); })}

          <div className="gs-card">
            <div className="gs-row"><span>Weeks you've checked in</span><b>{trackedWeeks.length}{trackedWeeks.length < 4 ? " of 4" : ""}{trackedWeeks.length >= 4 ? " ✓" : ""}</b></div>
            <div className="gs-row"><span>Last 8 weeks</span>
              <span className="gs-hist" aria-label="Last eight weeks">{Array.from({ length: 8 }, (_, i) => addDays(thisMon, -7 * (7 - i))).map((mon) => (
                <span key={mon} title={`Week of ${fmt(mon)}`} style={{ background: weekHit(mon) ? GREEN : trackedWeeks.includes(mon) ? GOLD_LT : "#E1E6EE" }} />))}</span></div>
            <p className="gs-note" style={{ margin: "8px 0 0", fontSize: 12 }}>Green: every habit hit its number. Gold: you checked in. Step 4 is complete after four weeks of check-ins.</p>
          </div>

          <h3 className="gs-h3">Milestones</h3>
          {d.milestones.map((m) => (
            <div key={m.id} className="gs-ms" style={{ borderLeft: `3px solid ${DOMAINS[m.domain].color}` }}>
              <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
                <input type="checkbox" style={{ width: 19, height: 19, marginTop: 2, accentColor: GREEN }} checked={m.done} onChange={() => setMs(m.id, m.done ? { done: false, doneOn: "", verifiedBy: "" } : { done: true, doneOn: todayISO() })} />
                <span><span className="gs-ms-t" style={{ display: "block" }}>{m.text}</span><span className="gs-ms-by">By {m.by.toLowerCase()}{markerDate(m.by) ? ` (${fmt(markerDate(m.by), { month: "short", year: "numeric" })})` : ""}{m.done ? ` · done ${fmt(m.doneOn)}` : ""}</span></span>
              </label>
              {m.done && <input className="gs-input" style={{ marginTop: 8, fontSize: 13.5, padding: "8px 10px" }} aria-label="Confirmed by" placeholder="Confirmed by (optional): your coach, counselor or parent" value={m.verifiedBy} onChange={(e) => setMs(m.id, { verifiedBy: e.target.value })} />}
            </div>
          ))}
          <p className="gs-note noprint" style={{ marginTop: 16 }}>Need to change your plan? <button type="button" className="gs-mini" onClick={() => { setView("build"); up({ step: 1 }); }}>Edit my stack</button></p>
        </>}

        {/* ======================= MY STACK ======================= */}
        {view === "stack" && <>
          <p className="gs-kicker">{d.grade}th grade · Goal stack{d.builtOn ? ` · since ${fmt(d.builtOn, { month: "short", day: "numeric", year: "numeric" })}` : ""}</p>
          <h1 className="gs-h1">My stack</h1>
          <Pyramid />
          <div className="gs-budget"><p className="gs-budget-n">{weeklyHours}</p><p style={{ fontSize: 13.5, color: MUTE, margin: 0 }}>hours a week across {d.habits.length} habit{d.habits.length === 1 ? "" : "s"}.</p></div>
          {gaps.length > 0 && <div className="gs-alert"><p className="gs-alert-t">Open gap</p><p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0, color: MUTE }}>Nothing in this stack addresses {gaps.map((g) => DOMAINS[g].label.toLowerCase()).join(" or ")}. Bring this to your counselor or coach.</p></div>}
          <div className="noprint" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            <button type="button" className="gs-btn inline" onClick={() => window.print()}>Print or save as PDF</button>
            <button type="button" className="gs-btn inline gs-ghost" onClick={() => { setView("build"); up({ step: 1 }); }}>Edit my stack</button>
          </div>
          <p className="gs-note noprint" style={{ marginTop: 10 }}>Set your primary goal once a year. Review your milestones each term.</p>
        </>}

        {/* ======================= RECORD ======================= */}
        {view === "record" && <>
          <h1 className="gs-h1">Your record</h1>
          <p className="gs-lead">Your goal stack and check-ins live on this device. Send the status to your dashboard, or save a copy to move it.</p>
          <div className="gs-card">
            {[[FRAME.milestones.pyramid, "Write your why and build your goal pyramid", status.pyramid, d.builtOn ? fmt(d.builtOn) : ""],
              [FRAME.milestones.habits, "Set one habit for each of the four commitments", status.habits, status.habits ? "" : "Missing: " + DOMAIN_KEYS.filter((k) => !habitCoverage[k]).map((k) => DOMAINS[k].short).join(", ")],
              [FRAME.milestones.fourWeeks, "Track your habits for four weeks", status.fourWeeks, `${trackedWeeks.length} of 4 weeks`]].map(([id, t, ok, sub]) => (
              <div key={id} className="gs-row"><span>{t}<br /><span className="gs-hab-m">{id}{sub ? ` · ${sub}` : ""}</span></span><b style={{ color: ok ? GREEN : MUTE, whiteSpace: "nowrap" }}>{ok ? "Complete" : "Not yet"}</b></div>
            ))}
          </div>
          <h3 className="gs-h3">Send to your dashboard</h3>
          <div className="gs-card">
            <p className="gs-note">On the Level II tab of your College Recruiting Readiness dashboard, check off each milestone marked Complete above. If you keep notes there, copy this summary in.</p>
            <button type="button" className="gs-btn inline" onClick={() => copyText(dashLines(), "Summary copied.")}>Copy summary</button>
          </div>
          <h3 className="gs-h3">Save or move your record</h3>
          <div className="gs-card">
            <p className="gs-note">Save a copy before you switch phones or browsers. The same file will load into the CRR platform when it's ready.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="gs-btn inline" onClick={download}>Save a copy</button>
              <button type="button" className="gs-btn inline gs-ghost" onClick={() => copyText(JSON.stringify(record()), "Record copied.")}>Copy record</button>
            </div>
            <details style={{ marginTop: 14 }}>
              <summary>Load a saved copy</summary>
              <p className="gs-note" style={{ marginTop: 8 }}>Paste the text of a saved Goal Stack file. It replaces what's on this device.</p>
              <textarea className="gs-input mono" aria-label="Saved record" value={importText} onChange={(e) => setImportText(e.target.value)} />
              <button type="button" className="gs-btn inline" style={{ marginTop: 8 }} disabled={!importText.trim()} onClick={doImport}>Load it</button>
            </details>
          </div>
          <details style={{ margin: "20px 0" }}>
            <summary>Start over</summary>
            <p className="gs-note" style={{ marginTop: 8 }}>This erases your goal stack and check-ins from this device. Save a copy first if you want it.</p>
            <button type="button" className="gs-btn inline gs-ghost" style={{ color: FLAG, borderColor: FLAG }} onClick={() => { setD(blank()); setView("build"); setMsg("Cleared. You can start fresh."); }}>Erase from this device</button>
          </details>
          <p className="gs-note">Saves on this device only. Nothing is sent to College Recruiting Standard or anyone else.</p>
        </>}
      </div>

      {view === "build" && (
        <div className="gs-foot">
          {!canAdvance() && key !== "intro" && key !== "stack" && <p className="gs-gate">{gate()}</p>}
          <div className="gs-foot-in">
            {step > 0 && <button type="button" className="gs-btn gs-ghost" onClick={() => go(step - 1)}>Back</button>}
            {d.built && step === 0 && <button type="button" className="gs-btn gs-ghost" onClick={() => setView("week")}>Cancel</button>}
            {step < STEPS.length - 1 ? (
              <button type="button" className="gs-btn" disabled={!canAdvance()} onClick={() => go(step + 1)}>{key === "intro" ? (d.built ? "Edit my stack" : "Build my stack") : key === "habits" ? "See my stack" : "Continue"}</button>
            ) : (
              <button type="button" className="gs-btn" onClick={finish}>{d.built ? "Save changes" : "Save my stack"}</button>
            )}
          </div>
        </div>
      )}
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
