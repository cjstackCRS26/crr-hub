import React, { useState, useEffect, useMemo } from "react";
import { LEVELS, STEPS, BENCHMARKS, TOOLS, HABITS, SCALE, SPORTS } from "./framework.js";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD · College Recruiting Readiness Dashboard (web app) v0.1
   Family edition. Device-only: everything saves in this browser. Nothing is sent anywhere.
   Home · Roadmap · Three Habits · My setup. Tools tick milestones through "Copy for dashboard"
   lines or crr.record/v1 records pasted into a Step's Tool record box, per the CRR Tool Record Spec.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", GOLD_INK = "#86671C", PAPER = "#EEF1F6", CREAM = "#FBF8F2";
const LINE = "#D5DBE5", MUTE = "#5C6B82", BODY = "#33455F", GREEN = "#1F7A4D";
const KEY = "crs:dashboard:v1", PROFILE = "crs:profile:v1";
const load = (k) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const save = (k, o) => { try { window.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } };
const iso = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmtD = (s) => s ? new Date(s + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
const schoolYear = () => { const d = new Date(); const y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return `${y}–${String(y + 1).slice(2)}`; };
const weekKey = () => { const d = new Date(); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const gradeFrom = (grad) => { const g = parseInt(grad, 10); if (!g) return null; const d = new Date(); const sy = d.getMonth() >= 7 ? d.getFullYear() + 1 : d.getFullYear(); const gr = 12 - (g - sy); return gr >= 6 && gr <= 12 ? gr : null; };
const EMPTY = { ms: {}, acts: {}, reflect: {}, records: {}, habits: { ratings: {}, checkins: [] }, start: iso() };

/* read done codes from pasted text: "CRR done: A, B | Tool | date" lines and crr.record/v1 JSON */
function parseDone(text) {
  const out = new Set(); if (!text) return out;
  const t = text.trim();
  if (t.startsWith("{")) { try { const r = JSON.parse(t); if (r.schema === "crr.record/v1" && Array.isArray(r.done)) r.done.forEach((c) => out.add(c)); } catch (e) {} }
  t.split(/\n+/).forEach((ln) => { const m = ln.match(/CRR done:\s*([^|]+)/i); if (m) m[1].split(",").map((s) => s.trim()).filter((s) => /^CRR-/.test(s)).forEach((c) => out.add(c)); });
  return out;
}

export default function App() {
  const [d, setD] = useState(() => ({ ...EMPTY, ...(load(KEY) || {}) }));
  const [prof, setProf] = useState(() => load(PROFILE) || {});
  const [tab, setTab] = useState("home");
  const [openStep, setOpenStep] = useState(null);
  const [details, setDetails] = useState({});
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [restore, setRestore] = useState("");

  useEffect(() => { save(KEY, d); }, [d]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 2800); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);
  const set = (fn) => setD((x) => fn({ ...x }));
  const saveProf = (p) => { const np = { ...prof, ...p, updated: iso() }; setProf(np); save(PROFILE, np); };

  /* milestones finished by tools: pasted records + tools on this same site */
  const fromTool = useMemo(() => {
    const s = new Set();
    Object.values(d.records || {}).forEach((txt) => parseDone(txt).forEach((c) => s.add(c)));
    const sl = load("crs:sportlandscape:v1"); if (sl && sl.passedOn) ["CRR-L1-S02-M1", "CRR-L1-S02-M2", "CRR-L1-S02-M4"].forEach((c) => s.add(c));
    return s;
  }, [d.records, tab]);
  const isDone = (code) => !!(d.ms[code] && d.ms[code].done) || fromTool.has(code);
  const stepDone = (s) => s.ms.every(([c]) => isDone(c));
  const stepCount = (s) => s.ms.filter(([c]) => isDone(c)).length;
  const levelPct = (L) => { const ms = L.steps.flatMap((n) => STEPS[n - 1].ms); return Math.round((ms.filter(([c]) => isDone(c)).length / ms.length) * 100); };
  const cur = STEPS.find((s) => !stepDone(s)) || null;
  const curLevel = cur ? LEVELS[cur.level - 1] : LEVELS[6];
  const bench = (B) => { const steps = B.levels.flatMap((l) => LEVELS[l - 1].steps); return [steps.filter((n) => stepDone(STEPS[n - 1])).length, steps.length]; };
  const totalMs = STEPS.reduce((a, s) => a + s.ms.length, 0), doneMs = STEPS.reduce((a, s) => a + stepCount(s), 0);
  const thisYear = schoolYear(), rated = d.habits.ratings[thisYear] || {};
  const checkedIn = (d.habits.checkins || []).includes(weekKey());
  const grade = gradeFrom(prof.grad);

  const toggleMs = (code) => set((x) => { const m = { ...(x.ms[code] || {}) }; m.done = !m.done; m.date = m.done ? (m.date || iso()) : ""; x.ms = { ...x.ms, [code]: m }; return x; });
  const setMsField = (code, k, v) => set((x) => { x.ms = { ...x.ms, [code]: { ...(x.ms[code] || {}), [k]: v } }; return x; });
  const toggleAct = (n, i) => set((x) => { const a = { ...(x.acts[n] || {}) }; a[i] = !a[i]; x.acts = { ...x.acts, [n]: a }; return x; });
  const goStep = (n) => { setOpenStep(n); setTab("roadmap"); setTimeout(() => { const el = document.getElementById("step-" + n); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); };
  const backup = () => JSON.stringify({ schema: "crr.dashboard/v1", exportedAt: new Date().toISOString(), profile: prof, dashboard: d }, null, 2);
  const copy = (txt, note) => { try { navigator.clipboard.writeText(txt).then(() => setMsg(note), () => setMsg("Select the text and copy it.")); } catch (e) { setMsg("Select the text and copy it."); } };
  const download = () => { try { const b = new Blob([backup()], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `CRR-Dashboard-backup-${iso()}.json`; document.body.appendChild(a); a.click(); a.remove(); setMsg("Backup saved."); } catch (e) { copy(backup(), "Backup copied. Paste it somewhere safe."); } };
  const doRestore = () => { try { const r = JSON.parse(restore); if (r.schema !== "crr.dashboard/v1") throw new Error(); setD({ ...EMPTY, ...r.dashboard }); if (r.profile) { setProf(r.profile); save(PROFILE, r.profile); } setRestore(""); setMsg("Your dashboard is restored."); } catch (e) { setMsg("That isn't a dashboard backup."); } };

  const Bar = ({ pct, color = GOLD }) => <div className="track"><div style={{ width: `${pct}%`, background: color }} /></div>;
  const Marker = ({ level }) => <div className="marker">{LEVELS.map((L) => <i key={L.n} className={L.n < level ? "past" : L.n === level ? "now" : ""} title={`Level ${L.roman}`} />)}</div>;

  return (
    <div className="db">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap');
        .db{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding-bottom:84px;-webkit-font-smoothing:antialiased;}
        .db *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:11px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:20;}
        .bar img{width:26px;} .bar .bt{flex:1;line-height:1.2;} .bar b{font-size:13px;letter-spacing:.03em;} .bar small{display:block;font-size:10.5px;color:#A9B8CE;letter-spacing:.04em;}
        .nav{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid ${LINE};display:flex;z-index:20;padding-bottom:env(safe-area-inset-bottom);}
        .nav button{flex:1;font-family:inherit;background:none;border:none;padding:10px 4px 12px;font-size:12px;font-weight:600;color:${MUTE};cursor:pointer;border-top:3px solid transparent;}
        .nav button.on{color:${NAVY};border-top-color:${GOLD};}
        @media (min-width:860px){.nav{position:sticky;top:48px;bottom:auto;border-top:none;border-bottom:1px solid ${LINE};justify-content:center;}.nav button{flex:0 0 150px;border-top:none;border-bottom:3px solid transparent;}.nav button.on{border-bottom-color:${GOLD};}.db{padding-bottom:40px;}}
        .w{max-width:780px;margin:0 auto;padding:20px 16px 0;}
        h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 4px;}
        h2{font-size:16px;margin:0 0 6px;color:${NAVY};}
        .eyebrow{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${GOLD_INK};margin:0 0 6px;}
        .n{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 8px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:6px;padding:16px;margin:12px 0;}
        .hero{background:${NAVY};color:#fff;border-radius:8px;padding:18px;margin:12px 0;border-bottom:4px solid ${GOLD};}
        .hero .eyebrow{color:${GOLD};} .hero h1{color:#fff;font-size:24px;} .hero p{color:#C9D3E3;font-size:14px;line-height:1.5;margin:6px 0 12px;}
        .marker{display:flex;gap:4px;margin:10px 0 4px;} .marker i{flex:1;height:6px;border-radius:2px;border:1px solid #7A8492;background:transparent;} .marker i.past{background:#DDE3EB;border-color:#DDE3EB;} .marker i.now{background:${GOLD};border-color:${GOLD};}
        .hero .marker i{border-color:#55657F;} .hero .marker i.past{background:#55657F;border-color:#55657F;}
        .track{height:6px;background:#E4E8EF;border-radius:3px;overflow:hidden;} .track>div{height:100%;border-radius:3px;}
        .btn{font-family:inherit;font-size:14.5px;font-weight:600;padding:11px 16px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;text-decoration:none;display:inline-block;}
        .btn.gold{background:${GOLD};color:${INK};} .btn.gh{background:#fff;color:${INK};border:1px solid ${LINE};font-weight:500;} .btn.sm{font-size:13px;padding:7px 11px;}
        .btn:focus-visible,.nav button:focus-visible,.chk:focus-visible,.rate:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .lrow{display:grid;grid-template-columns:34px 1fr 54px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #EEF1F5;font-size:14px;} .lrow:first-of-type{border-top:none;}
        .rn{font-family:'IBM Plex Serif',Georgia,serif;font-weight:700;color:${NAVY};text-align:center;} .pc{text-align:right;font-size:12.5px;color:${MUTE};}
        .bench{display:flex;gap:10px;flex-wrap:wrap;} .bench>div{flex:1;min-width:220px;border:1px solid ${LINE};border-top:4px solid ${GOLD};border-radius:6px;padding:12px 14px;background:#FFFDF6;}
        .bn{font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;font-weight:700;} .bl{font-size:12.5px;color:${MUTE};}
        .todo{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #EEF1F5;font-size:14.5px;line-height:1.4;} .todo:first-of-type{border-top:none;}
        .chk{flex:0 0 22px;width:22px;height:22px;border:2px solid #7A8492;border-radius:4px;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;color:#fff;padding:0;}
        .chk.on{background:${GREEN};border-color:${GREEN};} .chk.tool{background:${GOLD};border-color:${GOLD};color:${INK};cursor:default;}
        .lvl{margin:18px 0 6px;display:flex;align-items:baseline;gap:10px;} .lvl b{font-family:'IBM Plex Serif',Georgia,serif;font-size:20px;color:${NAVY};} .lvl span{font-size:12.5px;color:${MUTE};}
        .step{background:#fff;border:1px solid ${LINE};border-radius:6px;margin:8px 0;overflow:hidden;scroll-margin-top:110px;} .step.cur{border-color:${GOLD};box-shadow:0 0 0 1px ${GOLD};}
        .sh{display:flex;gap:12px;align-items:center;padding:12px 14px;cursor:pointer;width:100%;background:none;border:none;font-family:inherit;text-align:left;color:${INK};}
        .snum{flex:0 0 34px;height:34px;border-radius:50%;background:${NAVY};color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:14px;} .snum.ok{background:${GREEN};}
        .st{flex:1;} .st b{display:block;font-size:15.5px;} .st small{font-size:12px;color:${MUTE};}
        .pill{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:4px 8px;border-radius:10px;background:#EEF1F5;color:${MUTE};white-space:nowrap;} .pill.ok{background:#E7F4EC;color:${GREEN};} .pill.go{background:#F6EED6;color:${GOLD_INK};}
        .sb{padding:0 14px 14px;border-top:1px solid #EEF1F5;}
        .purpose{font-family:'IBM Plex Serif',Georgia,serif;font-size:15px;line-height:1.55;color:${BODY};margin:12px 0;}
        .ms{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid #EEF1F5;} .ms:first-of-type{border-top:none;}
        .mst{font-size:14.5px;line-height:1.4;} .badge{display:inline-block;font-size:10.5px;font-weight:700;color:${GOLD_INK};background:#F6EED6;border-radius:8px;padding:2px 7px;margin-left:6px;}
        .ver{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;} .ver input{font-family:inherit;font-size:12.5px;padding:5px 7px;border:1px solid ${LINE};border-radius:3px;width:110px;}
        .sec{font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${GOLD_INK};margin:14px 0 6px;}
        textarea{width:100%;font-family:inherit;font-size:13.5px;line-height:1.5;padding:9px 10px;border:1px solid ${LINE};border-radius:4px;min-height:64px;resize:vertical;} textarea:focus,input:focus,select:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .mono{font-family:ui-monospace,Menlo,monospace;font-size:12px;}
        .note{background:#F4EFE2;border-left:3px solid ${GOLD};padding:9px 12px;font-size:13.5px;color:${BODY};line-height:1.5;margin:10px 0;}
        .habit{border-top:1px solid #EEF1F5;padding:12px 0;} .habit:first-of-type{border-top:none;} .habit b{font-size:15px;color:${NAVY};} .habit p{margin:2px 0 8px;font-size:13px;color:${MUTE};}
        .rates{display:flex;gap:6px;flex-wrap:wrap;} .rate{font-family:inherit;font-size:12.5px;padding:7px 10px;border:1px solid ${LINE};border-radius:16px;background:#fff;cursor:pointer;color:${INK};} .rate.on{background:${NAVY};color:#fff;border-color:${NAVY};}
        .form label{display:block;font-size:12.5px;font-weight:600;color:${BODY};margin:10px 0 4px;} .form input,.form select{width:100%;font-family:inherit;font-size:15px;padding:9px 10px;border:1px solid ${LINE};border-radius:4px;background:#fff;}
        .grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px;} @media (max-width:520px){.grid2{grid-template-columns:1fr;}}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:90px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;}
        .habitband{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;} .habitband span{font-size:11.5px;padding:5px 9px;border-radius:12px;border:1px solid #55657F;color:#C9D3E3;}
      `}</style>

      <div className="bar">
        <img src={LOGO} alt="" />
        <div className="bt"><b>COLLEGE RECRUITING READINESS</b><small>{prof.first ? `${prof.first}${prof.sport ? " · " + prof.sport : ""}${prof.grad ? " · Class of " + prof.grad : ""}` : "My Dashboard · College Recruiting Standard"}</small></div>
      </div>
      <nav className="nav" aria-label="Dashboard sections">
        {[["home", "Home"], ["roadmap", "Roadmap"], ["habits", "Habits"], ["me", "My setup"]].map(([k, l]) => <button key={k} type="button" className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
      </nav>

      {/* ================= HOME ================= */}
      {tab === "home" && (
        <div className="w">
          {!prof.first && <div className="note">Start in <b>My setup</b>: add your name, sport and graduation year. It takes a minute, and your tools will fill them in for you. <button type="button" className="btn sm" style={{ marginLeft: 6 }} onClick={() => setTab("me")}>Set up</button></div>}
          <div className="hero">
            <p className="eyebrow">{cur ? `Where you are · Level ${curLevel.roman}: ${curLevel.name}` : "Roadmap complete"}</p>
            <h1>{cur ? `Step ${cur.n} · ${cur.title}` : "College Bound Ready"}</h1>
            <p>{cur ? cur.purpose : "Every Step is complete. Congratulations on finishing the journey."}</p>
            <Marker level={curLevel.n} />
            <div className="habitband">{HABITS.map((h) => <span key={h.id}>{h.name}</span>)}</div>
            {cur && <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="btn gold" onClick={() => goStep(cur.n)}>Open Step {cur.n}</button>
              {cur.tool && TOOLS[cur.tool].url && <a className="btn gh" href={TOOLS[cur.tool].url} target="_blank" rel="noopener noreferrer">Open {TOOLS[cur.tool].name}</a>}
            </div>}
          </div>

          {cur && <div className="card">
            <h2>What do I need to do?</h2>
            {cur.ms.filter(([c]) => !isDone(c)).map(([c, t]) => (
              <div className="todo" key={c}><button type="button" className="chk" aria-label={`Mark done: ${t}`} onClick={() => toggleMs(c)} /><span>{t}<br /><small style={{ color: MUTE }}>Milestone · Step {cur.n}</small></span></div>
            ))}
            <p className="n" style={{ marginTop: 8, marginBottom: 0 }}>{stepCount(cur)} of {cur.ms.length} milestones done in this Step · {doneMs} of {totalMs} overall{grade ? ` · Grade ${grade}, typical timing for this level: ${curLevel.timing}` : ""}</p>
          </div>}

          <div className="card">
            <h2>Readiness benchmarks</h2>
            <div className="bench">{BENCHMARKS.map((B) => { const [a, b] = bench(B); return (
              <div key={B.name}><div className="bn">{a} of {b} Steps</div><b style={{ fontSize: 14 }}>{B.name}</b><div className="bl">Levels {B.levels.map((l) => LEVELS[l - 1].roman).join("–")} · {B.when}. {B.about}</div><div style={{ marginTop: 8 }}><Bar pct={(a / b) * 100} /></div></div>); })}</div>
          </div>

          <div className="card">
            <h2>What have I completed?</h2>
            {LEVELS.map((L) => { const p = levelPct(L); return (
              <div className="lrow" key={L.n}><span className="rn">{L.roman}</span><div><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>{L.name}</span></div><Bar pct={p} color={p === 100 ? GREEN : GOLD} /></div><span className="pc">{p === 100 ? "Done" : p + "%"}</span></div>); })}
          </div>

          <div className="card">
            <h2>Three Habits · this week</h2>
            <p className="n">{checkedIn ? "✓ This week's check-in is done." : "Three quick questions, at every level. Do it together on Sunday night."}</p>
            <button type="button" className="btn gh sm" onClick={() => setTab("habits")}>{checkedIn ? "See the habits" : "Do this week's check-in"}</button>
          </div>
          <p className="n" style={{ marginTop: 14 }}>Everything saves in this browser only. Nothing is sent anywhere. Make a backup in My setup now and then.</p>
        </div>
      )}

      {/* ================= ROADMAP ================= */}
      {tab === "roadmap" && (
        <div className="w">
          <p className="eyebrow">My Recruiting Roadmap</p>
          <h1>7 Levels · 13 Steps · 3 Habits</h1>
          <p className="n">Work down the road map one Step at a time. Each tool has a <b>Copy for dashboard</b> button: paste that line into the Step's Tool record box and the milestones it finished tick themselves.</p>
          {LEVELS.map((L) => (
            <div key={L.n}>
              <div className="lvl"><b>Level {L.roman} · {L.name}</b><span>{L.timing}</span></div>
              {L.steps.map((n) => { const s = STEPS[n - 1]; const done = stepDone(s); const open = openStep === n || (openStep === null && cur && cur.n === n); const c = stepCount(s);
                return (
                  <div key={n} id={"step-" + n} className={"step" + (cur && cur.n === n ? " cur" : "")}>
                    <button type="button" className="sh" aria-expanded={open} onClick={() => setOpenStep(open ? -1 : n)}>
                      <span className={"snum" + (done ? " ok" : "")}>{done ? "✓" : n}</span>
                      <span className="st"><b>{s.title}</b><small>Builds: {s.smart} · {c} of {s.ms.length} milestones</small></span>
                      <span className={"pill" + (done ? " ok" : c ? " go" : "")}>{done ? "Complete" : c ? "In progress" : "Not started"}</span>
                    </button>
                    {open && <div className="sb">
                      <p className="purpose">{s.purpose}</p>
                      {s.tool && <p style={{ margin: "0 0 6px" }}>{TOOLS[s.tool].url ? <a className="btn sm" href={TOOLS[s.tool].url} target="_blank" rel="noopener noreferrer">Open {TOOLS[s.tool].name}</a> : <span className="n">Tool: {TOOLS[s.tool].name} · link coming</span>}</p>}
                      <p className="sec">Milestones</p>
                      {s.ms.map(([code, t]) => { const m = d.ms[code] || {}; const tool = fromTool.has(code); const on = tool || m.done; return (
                        <div className="ms" key={code}>
                          <button type="button" className={"chk" + (tool ? " tool" : on ? " on" : "")} aria-label={`${on ? "Done" : "Mark done"}: ${t}`} aria-pressed={on} onClick={() => !tool && toggleMs(code)}>{on ? "✓" : ""}</button>
                          <div><span className="mst">{t}</span>{tool && <span className="badge">✓ from tool</span>}
                            {on && <div className="ver"><input placeholder="Parent initials" value={m.by || ""} onChange={(e) => setMsField(code, "by", e.target.value)} aria-label="Parent initials" /><input type="date" value={m.date || ""} onChange={(e) => setMsField(code, "date", e.target.value)} aria-label="Date" /></div>}
                          </div>
                        </div>); })}
                      {s.tool && <>
                        <p className="sec">Tool record</p>
                        <textarea className="mono" placeholder="Paste the line from Copy for dashboard here" value={d.records[n] || ""} onChange={(e) => { const v = e.target.value; set((x) => { x.records = { ...x.records, [n]: v }; return x; }); }} aria-label={`Tool record for Step ${n}`} />
                      </>}
                      <button type="button" className="btn gh sm" style={{ marginTop: 12 }} onClick={() => setDetails((x) => ({ ...x, [n]: !x[n] }))}>{details[n] ? "Hide lessons, action steps and reflection" : "Lessons, action steps and reflection"}</button>
                      {details[n] && <>
                        <p className="sec">Why this matters</p><p className="n" style={{ color: BODY }}>{s.why}</p>
                        <p className="sec">Learn</p><p className="n">{s.learn[0]} · link coming<br />{s.learn[1]} · link coming{s.also ? <><br />Also: {s.also}</> : null}</p>
                        <p className="sec">Action steps</p>
                        {s.acts.map((a, i) => { const on = !!(d.acts[n] || {})[i]; return <div className="todo" key={i}><button type="button" className={"chk" + (on ? " on" : "")} aria-pressed={on} aria-label={a} onClick={() => toggleAct(n, i)}>{on ? "✓" : ""}</button><span>{a}</span></div>; })}
                        <p className="sec">Reflection</p><p className="n" style={{ color: BODY, fontWeight: 600 }}>{s.reflect}</p>
                        <textarea placeholder="My answer, or a link to it" value={d.reflect[n] || ""} onChange={(e) => { const v = e.target.value; set((x) => { x.reflect = { ...x.reflect, [n]: v }; return x; }); }} aria-label={`Reflection for Step ${n}`} />
                      </>}
                    </div>}
                  </div>); })}
              {L.n === 4 && (() => { const [a, b] = bench(BENCHMARKS[0]); return <div className="note"><b>★ Recruit Ready</b> · {a} of {b} Steps. Levels I–IV complete by the start of Grade 11.</div>; })()}
              {L.n === 7 && (() => { const [a, b] = bench(BENCHMARKS[1]); return <div className="note"><b>★ College Bound Ready</b> · {a} of {b} Steps. Levels VI–VII complete at graduation.</div>; })()}
            </div>
          ))}
          <p className="n" style={{ marginTop: 14 }}>A Step is complete when every milestone is checked. Every Step in a Level completes the Level.</p>
        </div>
      )}

      {/* ================= HABITS ================= */}
      {tab === "habits" && (
        <div className="w">
          <p className="eyebrow">Practiced at every level</p>
          <h1>The Three Habits</h1>
          <div className="card">
            <h2>This week's check-in</h2>
            <p className="n">Read the three questions out loud and answer them together. Nothing here is written down: the dashboard only records that you did it.</p>
            <ol style={{ margin: "6px 0 12px", paddingLeft: 20, lineHeight: 1.7, fontSize: 15 }}>{HABITS.map((h) => <li key={h.id}>{h.q}</li>)}</ol>
            {checkedIn ? <p className="n" style={{ color: GREEN, fontWeight: 600 }}>✓ Done for the week of {fmtD(weekKey())}.</p>
              : <button type="button" className="btn" onClick={() => set((x) => { x.habits = { ...x.habits, checkins: [...(x.habits.checkins || []), weekKey()] }; return x; })}>We did this week's check-in</button>}
            <p className="n" style={{ marginTop: 10, marginBottom: 0 }}>{(d.habits.checkins || []).length} weekly check-ins so far.</p>
          </div>
          <div className="card">
            <h2>Rate all three habits · {thisYear} school year</h2>
            <p className="n">Do this each fall. Be honest: it's a starting point, not a grade.</p>
            {HABITS.map((h) => (
              <div className="habit" key={h.id}><b>{h.name}</b><p>{h.about}</p>
                <div className="rates">{SCALE.map((lab, i) => <button key={lab} type="button" className={"rate" + (rated[h.id] === i + 1 ? " on" : "")} aria-pressed={rated[h.id] === i + 1} onClick={() => set((x) => { const r = { ...(x.habits.ratings[thisYear] || {}), [h.id]: i + 1 }; x.habits = { ...x.habits, ratings: { ...x.habits.ratings, [thisYear]: r } }; return x; })}>{"●".repeat(i + 1)}{"○".repeat(3 - i)} {lab}</button>)}</div>
              </div>))}
            {Object.keys(rated).length === 3 && <p className="n" style={{ color: GREEN, fontWeight: 600, marginTop: 8 }}>✓ All three rated for {thisYear}.</p>}
          </div>
        </div>
      )}

      {/* ================= MY SETUP ================= */}
      {tab === "me" && (
        <div className="w">
          <p className="eyebrow">My setup</p>
          <h1>About me</h1>
          <div className="card form">
            <p className="n">Your tools read these, so you only type them once. Only what's needed: no birth date, address or phone.</p>
            <div className="grid2">
              <div><label htmlFor="f1">First name</label><input id="f1" value={prof.first || ""} onChange={(e) => saveProf({ first: e.target.value })} /></div>
              <div><label htmlFor="f2">Last name</label><input id="f2" value={prof.last || ""} onChange={(e) => saveProf({ last: e.target.value })} /></div>
              <div><label htmlFor="f3">Graduation year</label><input id="f3" inputMode="numeric" value={prof.grad || ""} onChange={(e) => saveProf({ grad: e.target.value.replace(/\D/g, "").slice(0, 4) })} /></div>
              <div><label htmlFor="f4">High school</label><input id="f4" value={prof.school || ""} onChange={(e) => saveProf({ school: e.target.value })} /></div>
              <div><label htmlFor="f5">Sport</label><select id="f5" value={prof.sport || ""} onChange={(e) => saveProf({ sport: e.target.value })}><option value="">Choose…</option>{SPORTS.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label htmlFor="f6">Team</label><select id="f6" value={prof.team || ""} onChange={(e) => saveProf({ team: e.target.value })}><option value="">Choose…</option><option>Women's / Girls'</option><option>Men's / Boys'</option><option>Coed</option></select></div>
              <div><label htmlFor="f7">Position or event</label><input id="f7" value={prof.position || ""} onChange={(e) => saveProf({ position: e.target.value })} /></div>
            </div>
            {grade && <p className="n" style={{ marginTop: 10, marginBottom: 0 }}>You're in Grade {grade} this school year.</p>}
          </div>
          <div className="card">
            <h2>Back up your dashboard</h2>
            <p className="n">Your dashboard lives in this browser. A backup keeps it safe and moves it to a new phone or computer.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="btn" onClick={download}>Save a backup file</button>
              <button type="button" className="btn gh" onClick={() => copy(backup(), "Backup copied.")}>Copy backup</button>
            </div>
            <p className="sec">Restore</p>
            <textarea className="mono" placeholder="Paste a backup here" value={restore} onChange={(e) => setRestore(e.target.value)} aria-label="Paste a backup to restore" />
            <button type="button" className="btn gh sm" style={{ marginTop: 8 }} disabled={!restore.trim()} onClick={doRestore}>Restore this backup</button>
          </div>
          <div className="card">
            <h2>Start over</h2>
            <p className="n">Clears your Roadmap, habits and reflections on this device. Your profile stays.</p>
            <button type="button" className="btn gh sm" onClick={() => { if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; } setD({ ...EMPTY }); setConfirm(false); setMsg("Dashboard cleared."); }}>{confirm ? "Tap again to clear everything" : "Clear my dashboard"}</button>
          </div>
          <p className="n">College Recruiting Readiness Dashboard · family edition v0.1 · College Recruiting Standard. Not affiliated with the NCAA or NAIA.</p>
        </div>
      )}

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
