import React, { useState, useMemo, useEffect } from "react";
import { SCALE, KINDS, SPORTS, catsFor, sportKeyFor } from "./devwheel_data.js";

/* ============================================================
   O.W.N. ID · Athlete Development Wheel
   Two perspectives on one wheel: the athlete's self-assessment and the
   coach's assessment, eight categories (Attitude, Coachability + six
   sport-specific), 1–5 scale. Leads to insights, a 90-day plan and
   progress over time.
   Privacy: everything stays on this device. A coach link carries only
   the athlete's first name, sport and position, never the athlete's
   ratings. The coach sends their ratings back themselves, by text or
   email, as a link or code. The tool sends nothing anywhere.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", MUTE = "#5C6B82", LINE = "#D5DBE5", GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fmt = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "");
const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
const uid = () => "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const sign = (n) => (n > 0 ? "+" + n : String(n));

/* ---------- link codes (base64url JSON) ---------- */
export const enc = (o) => { const s = btoa(unescape(encodeURIComponent(JSON.stringify(o)))); return s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
export const dec = (s) => { try { const t = String(s).trim().replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(decodeURIComponent(escape(atob(t + "===".slice((t.length + 3) % 4))))); } catch (e) { return null; } };
const baseURL = () => { try { return window.location.href.split("#")[0]; } catch (e) { return ""; } };
const onClaude = () => { try { return /claude\.ai|claudeusercontent|claude\.site/.test(window.location.hostname); } catch (e) { return false; } };
const codeFrom = (text, tag) => { const t = clean(text); const i = t.indexOf(tag + "="); return i >= 0 ? t.slice(i + tag.length + 1) : t; };
async function copy(text, onMsg, ok) {
  try { await navigator.clipboard.writeText(text); onMsg(ok); }
  catch (e) { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); onMsg(ok); } catch (e2) { onMsg("Copy didn't work here. Select the text and copy it."); } ta.remove(); }
}

export const blankDW = () => ({ step: "setup", list: [], cur: null });
const blankA = (sport, position) => ({ id: uid(), date: todayISO(), sport, position: position || "", self: {}, coach: {}, coachName: "", coachOn: "", coachVia: "", comments: {}, plan: { strength: "", differ: "", opportunity: "", priority: "", why: "", goals: [] }, invited: "" });

/* ---------- analysis ---------- */
export function analyze(a) {
  const cats = catsFor(a?.sport);
  const done = (r) => cats.length === 8 && cats.every((c) => r && r[c.key]);
  const selfDone = done(a?.self), coachDone = done(a?.coach);
  const rows = cats.map((c) => { const s = a?.self?.[c.key] || 0, k = a?.coach?.[c.key] || 0; return { ...c, s, k, d: coachDone ? s - k : null, avg: coachDone ? (s + k) / 2 : s }; });
  const out = { cats, rows, selfDone, coachDone };
  out.aligned = coachDone ? rows.filter((r) => r.d === 0) : [];
  out.higherSelf = coachDone ? rows.filter((r) => r.d > 0).sort((x, y) => y.d - x.d) : [];
  out.higherCoach = coachDone ? rows.filter((r) => r.d < 0).sort((x, y) => x.d - y.d) : [];
  out.bigGaps = coachDone ? rows.filter((r) => Math.abs(r.d) >= 2) : [];
  out.strengths = rows.filter((r) => r.s >= 4 || r.k >= 4).sort((x, y) => Math.max(y.s, y.k) - Math.max(x.s, x.k) || y.avg - x.avg);
  out.shared = coachDone ? rows.filter((r) => r.s <= 2 && r.k <= 2) : rows.filter((r) => r.s && r.s <= 2);
  const pri = [...out.shared].sort((x, y) => x.avg - y.avg);
  if (coachDone) [...out.higherSelf].sort((x, y) => x.k - y.k).forEach((r) => { if (!pri.includes(r) && r.k <= 3) pri.push(r); });
  [...rows].sort((x, y) => x.avg - y.avg).forEach((r) => { if (!pri.includes(r)) pri.push(r); });
  out.priorities = pri.slice(0, 2);
  out.best = [...rows].sort((x, y) => y.avg - x.avg)[0];
  return out;
}
export function latestSummary(dw) {
  const list = (dw?.list || []).filter((a) => analyze(a).selfDone);
  if (!list.length) return null;
  const a = list[list.length - 1], an = analyze(a), name = (k) => an.cats.find((c) => c.key === k)?.name || "";
  return { a, an, sportName: SPORTS[a.sport]?.name || "", strengths: an.strengths.slice(0, 3).map((r) => r.name), focus: name(a.plan.priority), focusWhy: clean(a.plan.why), goals: (a.plan.goals || []).filter((g) => clean(g.goal)) };
}

/* ---------- the wheel ---------- */
export function Wheel5({ cats, self, coach, prev, size = 320, onPick, picked }) {
  const c = size / 2, R0 = size * 0.30, n = cats.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = (R0 * v) / 5; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  const poly = (vals) => cats.map((_, i) => pt(i, vals[i] || 0).map((x) => x.toFixed(1)).join(",")).join(" ");
  const sv = cats.map((k) => self?.[k.key] || 0), cv = cats.map((k) => coach?.[k.key] || 0), pv = prev ? cats.map((k) => prev[k.key] || 0) : null;
  return (
    <svg viewBox={`-62 -8 ${size + 124} ${size + 16}`} width="100%" style={{ maxWidth: size + 124, display: "block", margin: "0 auto" }} role="img" aria-label="Athlete development wheel">
      {[1, 2, 3, 4, 5].map((lv) => <polygon key={lv} points={poly(cats.map(() => lv))} fill="none" stroke="#D5DBE5" strokeWidth={lv === 5 ? 1.4 : 0.8} />)}
      {cats.map((_, i) => { const [x, y] = pt(i, 5); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#D5DBE5" strokeWidth="0.8" />; })}
      {pv && pv.some(Boolean) && <polygon points={poly(pv)} fill="none" stroke="#9AA6B8" strokeWidth="1.5" strokeDasharray="2 3" />}
      {cv.some(Boolean) && <polygon points={poly(cv)} fill="rgba(214,158,46,.18)" stroke={GOLD} strokeWidth="2.2" strokeDasharray="6 3" />}
      {sv.some(Boolean) && <polygon points={poly(sv)} fill="rgba(27,53,96,.20)" stroke={NAVY2} strokeWidth="2.2" />}
      {sv.map((v, i) => v ? <circle key={"s" + i} cx={pt(i, v)[0]} cy={pt(i, v)[1]} r="3.2" fill={NAVY2} /> : null)}
      {cv.map((v, i) => v ? <circle key={"c" + i} cx={pt(i, v)[0]} cy={pt(i, v)[1]} r="3.2" fill={GOLD} /> : null)}
      {cats.map((k, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = R0 + 14; const x = c + r * Math.cos(a), y = c + r * Math.sin(a);
        const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        const ws = k.name.split(" "); const lines = []; let cur = "";
        ws.forEach((w) => { if ((cur + " " + w).trim().length > 15) { if (cur) lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); if (cur) lines.push(cur);
        const y0 = y - ((lines.length - 1) * 10) / 2 + (Math.sin(a) > 0.5 ? 6 : Math.sin(a) < -0.5 ? -4 : 3);
        const on = picked === k.key;
        return <text key={k.key} x={x} y={y0} fontSize="9.5" fontWeight={on ? 700 : 500} fill={on ? GOLD : NAVY} textAnchor={anchor} fontFamily="IBM Plex Sans, Arial, sans-serif"
          style={onPick ? { cursor: "pointer" } : null} onClick={onPick ? () => onPick(k.key) : undefined}>{lines.map((l, j) => <tspan key={j} x={x} dy={j ? 10 : 0}>{l}</tspan>)}</text>;
      })}
    </svg>
  );
}

const CSS = `
.dw-steps{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 14px;}
.dw-steps button{font-family:inherit;font-size:12.5px;font-weight:600;padding:7px 11px;border-radius:999px;border:1px solid ${LINE};background:#fff;color:${NAVY};cursor:pointer;}
.dw-steps button.on{background:${NAVY};color:#fff;border-color:${NAVY};}
.dw-steps button.done:not(.on){border-color:${GREEN};color:${GREEN};}
.dw-cat{border-top:1px solid #EDF0F5;padding:12px 0;}
.dw-cat:first-of-type{border-top:none;padding-top:2px;}
.dw-cat h4{margin:0;font-size:14.5px;}
.dw-kind{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${MUTE};margin-left:6px;}
.dw-desc{font-size:12.5px;color:${MUTE};margin:3px 0 6px;line-height:1.45;}
.dw-ind{margin:0 0 8px;padding-left:18px;font-size:12.5px;line-height:1.5;color:#33455F;}
.dw-pos{font-size:12.5px;background:#FBF4E2;border-left:3px solid ${GOLD};padding:6px 9px;margin:0 0 8px;line-height:1.45;}
.dw-rate{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;}
.dw-rate button{font-family:inherit;border:1px solid ${LINE};background:#fff;border-radius:4px;padding:6px 2px;cursor:pointer;color:${NAVY};font-size:11px;line-height:1.2;}
.dw-rate button b{display:block;font-size:15px;}
.dw-rate button.on{background:${NAVY2};color:#fff;border-color:${NAVY2};}
.dw-rate.co button.on{background:${GOLD};color:${NAVY};border-color:${GOLD};}
.dw-rate button:focus-visible,.dw-steps button:focus-visible,.dw-row:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
.dw-row{display:grid;grid-template-columns:1fr 38px 38px 46px;gap:6px;align-items:center;width:100%;text-align:left;font-family:inherit;background:none;border:0;border-top:1px solid #EDF0F5;padding:9px 2px;cursor:pointer;font-size:13.5px;color:${NAVY};}
.dw-row.on{background:#F7F2E4;}
.dw-row .n1{font-weight:700;text-align:center;}
.dw-dif{font-weight:700;text-align:center;border-radius:4px;padding:2px 0;font-size:12.5px;}
.dw-head{display:grid;grid-template-columns:1fr 38px 38px 46px;gap:6px;font-size:10.5px;font-weight:700;letter-spacing:.06em;color:${MUTE};text-transform:uppercase;padding:0 2px 6px;}
.dw-detail{background:#FAFBFD;border:1px solid #E6EAF1;border-radius:4px;padding:10px 12px;margin:4px 0 8px;font-size:13px;}
.dw-ins{border-left:3px solid ${NAVY2};padding:2px 0 2px 10px;margin:0 0 12px;}
.dw-ins b{display:block;font-size:13.5px;margin-bottom:2px;}
.dw-ins span{font-size:13px;color:#33455F;line-height:1.5;}
.dw-chip{display:inline-block;font-size:12px;background:#EEF1F6;border-radius:999px;padding:3px 9px;margin:2px 4px 2px 0;}
.dw-link{word-break:break-all;font-size:12px;background:#F3F5F9;border:1px solid ${LINE};border-radius:4px;padding:8px;margin:6px 0;font-family:ui-monospace,Menlo,monospace;}
.dw-tbl{width:100%;border-collapse:collapse;font-size:12.5px;}
.dw-tbl th,.dw-tbl td{border-bottom:1px solid #EDF0F5;padding:6px 5px;text-align:center;}
.dw-tbl th:first-child,.dw-tbl td:first-child{text-align:left;}
.dw-up{color:${GREEN};font-weight:700;} .dw-dn{color:${FLAG};font-weight:700;}
.dw-scale{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;font-size:11px;color:${MUTE};margin:6px 0 2px;line-height:1.3;}
.dw-scale div b{display:block;color:${NAVY};font-size:12px;}
`;

/* ---------- one category, rated ---------- */
function RateCat({ cat, sport, position, val, onRate, coachStyle, comment, onComment, showComment }) {
  const note = SPORTS[sport]?.pos?.[position]?.[cat.key];
  return (
    <div className="dw-cat">
      <h4>{cat.name}<span className="dw-kind">{KINDS[cat.kind]}</span></h4>
      <p className="dw-desc">{cat.desc}</p>
      <ul className="dw-ind">{cat.ind.map((x) => <li key={x}>{x}</li>)}</ul>
      {note && <p className="dw-pos"><b>{position}:</b> {note}</p>}
      <div className={"dw-rate" + (coachStyle ? " co" : "")} role="group" aria-label={`Rating for ${cat.name}`}>
        {SCALE.map(([v, l]) => <button key={v} type="button" aria-pressed={val === v} className={val === v ? "on" : ""} title={SCALE[v - 1][2]} onClick={() => onRate(v)}><b>{v}</b>{l}</button>)}
      </div>
      {showComment && <textarea className="inp ta" style={{ marginTop: 8, minHeight: 54 }} maxLength={400} placeholder="Comment (optional)" aria-label={`Comment on ${cat.name}`} value={comment || ""} onChange={(e) => onComment(e.target.value)} />}
    </div>
  );
}

/* ---------- coach form (used by coach link and "coach is here") ---------- */
export function CoachForm({ athlete, sport, position, initial, onDone, onCancel, submitLabel }) {
  const cats = catsFor(sport);
  const [r, setR] = useState(initial?.r || {});
  const [cm, setCm] = useState(initial?.c || {});
  const [name, setName] = useState(initial?.n || "");
  const all = cats.length === 8 && cats.every((c) => r[c.key]);
  useEffect(() => { if (initial?.onChange) initial.onChange({ r, c: cm, n: name }); }, [r, cm, name]);
  return (
    <div>
      <style>{CSS}</style>
      <div className="card">
        <p className="n" style={{ marginTop: 0 }}>Rate <b>{athlete || "this athlete"}</b>{SPORTS[sport] ? ` in ${SPORTS[sport].name.toLowerCase()}` : ""}{position ? ` (${position.toLowerCase()})` : ""} on the eight areas below. Rate what you see <b>right now</b>, not their potential, recruiting level or a college division. Their own ratings stay hidden until you're done.</p>
        <div className="dw-scale">{SCALE.map(([v, l, m]) => <div key={v}><b>{v} · {l}</b>{m}</div>)}</div>
      </div>
      <div className="card">
        <label className="lb" htmlFor="cn">Your name</label>
        <input id="cn" className="inp" maxLength={60} placeholder="e.g. Coach Rivera" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="card">
        {cats.map((c) => <RateCat key={c.key} cat={c} sport={sport} position={position} val={r[c.key]} coachStyle onRate={(v) => setR((p) => ({ ...p, [c.key]: v }))} showComment comment={cm[c.key]} onComment={(v) => setCm((p) => ({ ...p, [c.key]: v.slice(0, 400) }))} />)}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" className="btn" disabled={!all} onClick={() => onDone({ r, c: Object.fromEntries(Object.entries(cm).filter(([, v]) => clean(v))), n: clean(name) })}>{submitLabel || "Finish"}</button>
        {onCancel && <button type="button" className="btn sm gh" onClick={onCancel}>Cancel</button>}
      </div>
      {!all && <p className="hint">Rate all eight areas to finish. {cats.filter((c) => !r[c.key]).length} left.</p>}
    </div>
  );
}

/* ---------- coach mode, opened from a coach link ---------- */
export function CoachMode({ payload }) {
  const DRAFT = "crs:ownid-coach:" + (payload?.id || "x");
  const draft = useMemo(() => { try { return JSON.parse(localStorage.getItem(DRAFT) || "null"); } catch (e) { return null; } }, []);
  const [res, setRes] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3000); return () => clearTimeout(t); }, [msg]);
  if (!payload || !SPORTS[payload.s]) return <div className="card"><p className="n" style={{ margin: 0 }}>This coach link isn't complete. Ask the athlete to send it again.</p></div>;
  const code = res ? enc({ v: 1, id: payload.id, s: payload.s, n: res.n, r: res.r, c: res.c, d: todayISO() }) : "";
  const link = res ? baseURL() + "#ownid-return=" + code : "";
  const first = clean(payload.f) || "the athlete";
  const body = `Here's my O.W.N. ID rating for you. Open this link on the device where you use O.W.N. ID:\n${link}`;
  return (
    <>
      <p className="kick">O.W.N. ID · Coach assessment</p>
      <h1 className="t">Rate {first}</h1>
      {!res ? <CoachForm athlete={first} sport={payload.s} position={payload.p} initial={{ ...(draft || {}), onChange: (v) => { try { localStorage.setItem(DRAFT, JSON.stringify(v)); } catch (e) {} } }} submitLabel="Finish and get the return link" onDone={(v) => setRes(v)} /> : <>
        <style>{CSS}</style>
        <div className="card">
          <p className="n" style={{ marginTop: 0 }}>Thank you. Send this link back to {first}. When they open it, your ratings join theirs on one wheel. Nothing has been sent anywhere; you send it yourself.</p>
          <div className="dw-link">{link}</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="btn sm" onClick={() => copy(link, setMsg, "Link copied.")}>Copy link</button>
            <a className="btn sm gold" style={{ textDecoration: "none" }} href={`sms:?&body=${encodeURIComponent(body)}`}>Text it</a>
            <a className="btn sm gh" style={{ textDecoration: "none" }} href={`mailto:?subject=${encodeURIComponent("My O.W.N. ID rating for you")}&body=${encodeURIComponent(body)}`}>Email it</a>
          </div>
          <p className="hint" style={{ marginBottom: 0 }}>If the link won't open, they can paste this code into O.W.N. ID instead: <span className="dw-link" style={{ display: "block" }}>{code}</span></p>
        </div>
        <button type="button" className="btn sm gh" onClick={() => setRes(null)}>Change my ratings</button>
      </>}
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  );
}

/* ============================================================
   The Development Wheel tab
   ============================================================ */
export default function DevWheel({ dw, setDW, prof, onMsg }) {
  const list = dw.list || [];
  const a = list.find((x) => x.id === dw.cur) || list[list.length - 1] || null;
  const an = useMemo(() => analyze(a), [a]);
  const prevA = a ? list.slice(0, list.indexOf(a)).reverse().find((x) => x.sport === a.sport && analyze(x).selfDone) : null;
  const [pick, setPick] = useState(null);
  const [here, setHere] = useState(false);
  const [paste, setPaste] = useState("");
  const [showPrev, setShowPrev] = useState(false);
  const step = dw.step || "setup";
  const go = (s) => { setDW((p) => ({ ...p, step: s })); window.scrollTo(0, 0); };
  const upA = (fn) => setDW((p) => ({ ...p, list: p.list.map((x) => (x.id === (a && a.id) ? fn(x) : x)) }));
  const upPlan = (patch) => upA((x) => ({ ...x, plan: { ...x.plan, ...patch } }));
  const first = clean(prof.first);
  const profSport = sportKeyFor(prof.sport);

  const start = (sport, position) => { const n = blankA(sport, position); setDW((p) => ({ ...p, list: [...(p.list || []), n], cur: n.id, step: "self" })); };
  const SN = (k) => an.cats.find((c) => c.key === k)?.name || "";
  const planDone = a && a.plan.priority && clean(a.plan.strength) !== "" && a.plan.goals.some((g) => clean(g.goal));
  const STEPS = [["setup", "1 · Sport"], ["self", "2 · My ratings"], ["coach", "3 · Coach"], ["compare", "4 · Compare"], ["plan", "5 · My plan"], ["progress", "6 · Progress"]];
  const doneMap = { setup: !!a, self: an.selfDone, coach: an.coachDone, compare: an.coachDone && an.bigGaps.every((r) => clean(a.comments[r.key]?.athlete)), plan: !!planDone, progress: list.length > 1 };

  const coachLink = a ? baseURL() + "#ownid-coach=" + enc({ v: 1, id: a.id, f: first, s: a.sport, p: a.position, d: a.date }) : "";
  const importReturn = (text) => {
    const o = dec(codeFrom(text, "ownid-return"));
    if (!o || !o.r || !o.id) { onMsg("That code didn't work. Ask your coach to copy the whole link or code."); return; }
    const target = list.find((x) => x.id === o.id);
    if (!target) { onMsg("That rating is for an assessment that isn't on this device."); return; }
    setDW((p) => ({ ...p, cur: o.id, step: "compare", list: p.list.map((x) => (x.id === o.id ? { ...x, coach: o.r, coachName: o.n || "", coachOn: o.d || todayISO(), coachVia: "link", comments: Object.fromEntries(catsFor(x.sport).map((c) => [c.key, { ...(x.comments[c.key] || {}), coach: o.c?.[c.key] || x.comments[c.key]?.coach || "" }])) } : x)) }));
    setPaste(""); onMsg(`${o.n || "Your coach"}'s ratings were added.`);
  };
  useEffect(() => { if (dw.pendingReturn) { const t = dw.pendingReturn; setDW((p) => ({ ...p, pendingReturn: null })); importReturn(t); } }, [dw.pendingReturn]);

  const dif = (d) => d === null ? null : <span className="dw-dif" style={{ background: d === 0 ? "#E4F2EA" : Math.abs(d) >= 2 ? "#F6E3E3" : "#F3EEDD", color: d === 0 ? GREEN : Math.abs(d) >= 2 ? FLAG : "#7A5B12" }}>{d === 0 ? "0" : sign(d)}</span>;
  const chips = (rows, f) => rows.length ? rows.map((r) => <span key={r.key} className="dw-chip">{r.name}{f ? f(r) : ""}</span>) : null;

  return (
    <>
      <style>{CSS}</style>
      <p className="kick">Strand 3 · What I bring</p>
      <h1 className="t">My development wheel</h1>
      <p className="n">Two perspectives on the same athlete. You rate yourself, your coach rates you on the same eight areas, and the two shapes go on one wheel. Where they match, where they differ and where you both see room to grow becomes your plan.</p>
      <div className="dw-steps" role="tablist">{STEPS.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={step === k} className={(step === k ? "on " : "") + (doneMap[k] ? "done" : "")} disabled={k !== "setup" && !a} onClick={() => go(k)}>{l}{doneMap[k] ? " ✓" : ""}</button>)}</div>

      {/* ---------- 1 · setup ---------- */}
      {step === "setup" && <SetupStep a={a} list={list} profSport={profSport} onStart={start} onChange={(sport, position) => {
        if (!a) return start(sport, position);
        const has = Object.keys(a.self).length || Object.keys(a.coach).length;
        if (sport !== a.sport && has && !window.confirm("Changing your sport starts this assessment over. Continue?")) return;
        upA((x) => ({ ...x, sport, position, ...(sport !== x.sport ? { self: {}, coach: {}, comments: {}, coachName: "", coachOn: "" } : {}) }));
      }} go={go} />}

      {/* ---------- 2 · self ---------- */}
      {step === "self" && a && <>
        <div className="card"><p className="n" style={{ marginTop: 0 }}>Rate yourself <b>as you are right now</b>, not your potential, your recruiting level or a college division. Honest ratings make the comparison useful.</p>
          <div className="dw-scale">{SCALE.map(([v, l, m]) => <div key={v}><b>{v} · {l}</b>{m}</div>)}</div></div>
        <div className="card">{an.cats.map((c) => <RateCat key={c.key} cat={c} sport={a.sport} position={a.position} val={a.self[c.key]} onRate={(v) => upA((x) => ({ ...x, self: { ...x.self, [c.key]: v } }))} />)}</div>
        {an.selfDone ? <div className="card"><Wheel5 cats={an.cats} self={a.self} size={280} /><p className="dlg"><span className="sw1" /> My ratings</p>
          <button type="button" className="btn" style={{ marginTop: 10 }} onClick={() => go("coach")}>Next: invite your coach</button></div>
          : <p className="hint">{an.cats.filter((c) => !a.self[c.key]).length} areas left to rate.</p>}
      </>}

      {/* ---------- 3 · coach ---------- */}
      {step === "coach" && a && <>
        {!an.selfDone && <div className="fl"><p className="hint" style={{ margin: 0 }}>Finish your own ratings first, so your coach's view can't shape yours.</p></div>}
        {an.coachDone && <div className="card"><p className="n" style={{ margin: 0 }}>✓ {a.coachName || "Your coach"} rated you{a.coachOn ? ` on ${fmt(a.coachOn)}` : ""}. <button type="button" className="btn sm" style={{ marginLeft: 6 }} onClick={() => go("compare")}>See the comparison</button></p></div>}
        {here ? <>
          <div className="fl"><p className="hint" style={{ margin: 0 }}>Hand the device to your coach. Your ratings are hidden on this screen.</p></div>
          <CoachForm athlete={first || "this athlete"} sport={a.sport} position={a.position} submitLabel="Save coach ratings" onCancel={() => setHere(false)}
            onDone={(v) => { upA((x) => ({ ...x, coach: v.r, coachName: v.n, coachOn: todayISO(), coachVia: "here", comments: Object.fromEntries(an.cats.map((c) => [c.key, { ...(x.comments[c.key] || {}), coach: v.c[c.key] || "" }])) })); setHere(false); go("compare"); onMsg("Coach ratings saved."); }} />
        </> : an.selfDone && <>
          <h3 className="t">Option 1 · Send your coach a link</h3>
          <div className="card">
            <p className="n" style={{ marginTop: 0 }}>The link opens a rating page with the same eight areas. It carries only your first name, sport and position. <b>Your ratings are not in it.</b> Your coach rates you and sends a return link back to you.</p>
            {onClaude() && <p className="flag" style={{ color: FLAG, marginTop: 0 }}>Coach links work on your hub site. In this preview, use Option 2.</p>}
            {!first && <p className="hint">Tip: add your first name in your dashboard's My setup so your coach sees it.</p>}
            <div className="dw-link">{coachLink}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="btn sm" onClick={() => { copy(coachLink, onMsg, "Link copied. Send it to your coach."); upA((x) => ({ ...x, invited: x.invited || todayISO() })); }}>Copy link</button>
              <a className="btn sm gold" style={{ textDecoration: "none" }} onClick={() => upA((x) => ({ ...x, invited: x.invited || todayISO() }))} href={`sms:?&body=${encodeURIComponent(`Coach, would you rate me on my O.W.N. ID development wheel? It takes about 5 minutes: ${coachLink}`)}`}>Text it</a>
              <a className="btn sm gh" style={{ textDecoration: "none" }} onClick={() => upA((x) => ({ ...x, invited: x.invited || todayISO() }))} href={`mailto:?subject=${encodeURIComponent("Would you rate me on my development wheel?")}&body=${encodeURIComponent(`Coach,\n\nWould you rate me on my O.W.N. ID development wheel? It's eight areas on a 1–5 scale and takes about 5 minutes. When you're done, it gives you a link to send back to me.\n\n${coachLink}\n\nThank you,\n${first}`)}`}>Email it</a>
            </div>
            {a.invited && !an.coachDone && <p className="hint" style={{ marginBottom: 0 }}>Invited {fmt(a.invited)}. When your coach sends the return link, open it on this device, or paste it below.</p>}
            <label className="lb" htmlFor="pc" style={{ marginTop: 12 }}>Paste your coach's return link or code</label>
            <div style={{ display: "flex", gap: 8 }}><input id="pc" className="inp" value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="…#ownid-return=…" /><button type="button" className="btn sm" disabled={!clean(paste)} onClick={() => importReturn(paste)}>Add</button></div>
          </div>
          <h3 className="t">Option 2 · Your coach is with you</h3>
          <div className="card"><p className="n" style={{ marginTop: 0 }}>Hand your coach this device. The rating screen hides your ratings until they're done.</p>
            <button type="button" className="btn sm" onClick={() => setHere(true)}>Start the coach's ratings</button></div>
        </>}
      </>}

      {/* ---------- 4 · compare ---------- */}
      {step === "compare" && a && <>
        {!an.coachDone && <div className="fl"><p className="hint" style={{ margin: 0 }}>Your coach hasn't rated you yet. You can still look at your own wheel. <button type="button" className="btn sm gh" onClick={() => go("coach")}>Invite your coach</button></p></div>}
        <div className="card">
          <Wheel5 cats={an.cats} self={a.self} coach={a.coach} prev={showPrev && prevA ? prevA.self : null} onPick={(k) => setPick(pick === k ? null : k)} picked={pick} />
          <p className="dlg"><span className="sw1" /> Me{an.coachDone ? <><span className="sw2" /> {a.coachName || "Coach"}</> : null}{showPrev && prevA ? <> <span style={{ display: "inline-block", width: 14, borderTop: "2px dotted #9AA6B8", margin: "0 4px 3px 8px" }} /> Me, {fmt(prevA.date)}</> : null}</p>
          {prevA && <label className="tick" style={{ borderBottom: 0, justifyContent: "center" }}><input type="checkbox" checked={showPrev} onChange={() => setShowPrev(!showPrev)} />Show my previous take</label>}
        </div>
        <div className="card">
          <div className="dw-head"><span>Area · tap for detail</span><span style={{ textAlign: "center" }}>Me</span><span style={{ textAlign: "center" }}>Coach</span><span style={{ textAlign: "center" }}>Diff</span></div>
          {an.rows.map((r) => <React.Fragment key={r.key}>
            <button type="button" className={"dw-row" + (pick === r.key ? " on" : "")} aria-expanded={pick === r.key} onClick={() => setPick(pick === r.key ? null : r.key)}>
              <span>{r.name}{r.d !== null && Math.abs(r.d) >= 2 && !clean(a.comments[r.key]?.athlete) ? <span style={{ color: FLAG }}> ●</span> : null}</span><span className="n1">{r.s || "–"}</span><span className="n1" style={{ color: "#9A6E0E" }}>{r.k || "–"}</span>{dif(r.d) || <span />}
            </button>
            {pick === r.key && <div className="dw-detail">
              <p style={{ margin: "0 0 4px" }}>{r.desc}</p>
              {SPORTS[a.sport]?.pos?.[a.position]?.[r.key] && <p className="dw-pos" style={{ margin: "6px 0" }}><b>{a.position}:</b> {SPORTS[a.sport].pos[a.position][r.key]}</p>}
              <p style={{ margin: "4px 0" }}>Me: <b>{r.s ? `${r.s} · ${SCALE[r.s - 1][1]}` : "–"}</b>{an.coachDone ? <> · Coach: <b>{`${r.k} · ${SCALE[r.k - 1][1]}`}</b></> : null}</p>
              {r.d !== null && <p className="hint" style={{ margin: "2px 0 6px" }}>{r.d === 0 ? "You see this the same way." : r.d > 0 ? `You rated yourself ${r.d} higher than your coach did.` : `Your coach rated you ${-r.d} higher than you rated yourself.`} A difference isn't good or bad; it's something to talk about.</p>}
              {clean(a.comments[r.key]?.coach) && <p style={{ margin: "4px 0" }}><b>{a.coachName || "Coach"}:</b> {a.comments[r.key].coach}</p>}
              {an.coachDone && <><label className="lb" htmlFor={"ac" + r.key} style={{ marginTop: 6 }}>{Math.abs(r.d) >= 2 ? "Add context: why might you see this differently?" : "My notes (optional)"}</label>
                <textarea id={"ac" + r.key} className="inp ta" style={{ minHeight: 54 }} maxLength={400} value={a.comments[r.key]?.athlete || ""} onChange={(e) => upA((x) => ({ ...x, comments: { ...x.comments, [r.key]: { ...(x.comments[r.key] || {}), athlete: e.target.value.slice(0, 400) } } }))} /></>}
            </div>}
          </React.Fragment>)}
          {an.coachDone && <p className="hint" style={{ marginBottom: 0 }}>Diff = your rating minus your coach's. A plus means you rated yourself higher; a minus means your coach did. {an.bigGaps.length ? "A red dot marks a gap of 2 or more that still needs your comment." : ""}</p>}
        </div>

        <h3 className="t">What the wheel says</h3>
        <div className="card">
          {an.coachDone ? <>
            <div className="dw-ins"><b>Areas of alignment</b><span>{chips(an.aligned) || "None exactly the same. Look for the smallest differences."}</span></div>
            <div className="dw-ins" style={{ borderColor: GOLD }}><b>Perception gaps</b><span>{an.higherSelf.length ? <>You rated yourself higher: {chips(an.higherSelf, (r) => ` ${sign(r.d)}`)}<br /></> : null}{an.higherCoach.length ? <>Your coach sees more than you do: {chips(an.higherCoach, (r) => ` ${sign(r.d)}`)}</> : null}{!an.higherSelf.length && !an.higherCoach.length ? "No gaps." : null}</span></div>
            <div className="dw-ins" style={{ borderColor: GREEN }}><b>Recognized strengths</b><span>{chips(an.strengths, (r) => r.s >= 4 && r.k >= 4 ? " · both" : r.k >= 4 ? " · coach" : " · you") || "No area rated Strong yet by either of you."}</span></div>
            <div className="dw-ins" style={{ borderColor: FLAG }}><b>Shared development opportunities</b><span>{chips(an.shared) || "Neither of you rated any area below Competent. Your lowest averages are your next level."}</span></div>
          </> : <>
            <div className="dw-ins" style={{ borderColor: GREEN }}><b>What I see as strengths</b><span>{chips(an.strengths) || "Nothing rated Strong yet."}</span></div>
            <div className="dw-ins" style={{ borderColor: FLAG }}><b>Where I see room to grow</b><span>{chips(an.shared) || "Nothing rated below Competent."}</span></div>
          </>}
          <div className="dw-ins"><b>Suggested priorities</b><span>{chips(an.priorities)} <br />A starting point, not a verdict. Neither view is automatically right.</span></div>
          <button type="button" className="btn" style={{ marginTop: 4 }} onClick={() => go("plan")}>Next: build my plan</button>
        </div>
      </>}

      {/* ---------- 5 · plan ---------- */}
      {step === "plan" && a && <PlanStep a={a} an={an} SN={SN} upPlan={upPlan} go={go} />}

      {/* ---------- 6 · progress ---------- */}
      {step === "progress" && <ProgressStep list={list} cur={a} setCur={(id) => setDW((p) => ({ ...p, cur: id, step: "compare" }))} onNew={() => { start(a.sport, a.position); onMsg("New assessment started. Your earlier ones are saved."); }} />}
    </>
  );
}

function SetupStep({ a, list, profSport, onStart, onChange, go }) {
  const [sport, setSport] = useState(a?.sport || profSport || "");
  const [pos, setPos] = useState(a?.position || "");
  const S = SPORTS[sport];
  return <>
    <div className="card">
      <label className="lb" htmlFor="dws">My sport</label>
      <select id="dws" className="sel" value={sport} onChange={(e) => { setSport(e.target.value); setPos(""); }}>
        <option value="">Choose your sport</option>{Object.entries(SPORTS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
      </select>
      {!a && profSport && sport === profSport && <p className="hint" style={{ marginTop: 6, marginBottom: 0 }}>Filled in from your profile.</p>}
      {S && <><label className="lb" htmlFor="dwp" style={{ marginTop: 12 }}>{S.posLabel} (optional)</label>
        <select id="dwp" className="sel" value={pos} onChange={(e) => setPos(e.target.value)}><option value="">Choose one</option>{S.positions.map((p) => <option key={p}>{p}</option>)}</select>
        <p className="hint" style={{ marginBottom: 0 }}>Your {S.posLabel.toLowerCase()} adds specific guidance to some areas. The eight areas stay the same.</p></>}
    </div>
    {S && <div className="card">
      <p className="lb">Your eight areas</p>
      {catsFor(sport).map((c) => <div key={c.key} className="row"><span>{c.name}</span><span className="hint" style={{ margin: 0 }}>{KINDS[c.kind]}</span></div>)}
    </div>}
    <button type="button" className="btn" disabled={!S} onClick={() => { if (a && list.length) onChange(sport, pos); else onStart(sport, pos); go("self"); }}>{a ? "Save and continue" : "Start my assessment"}</button>
  </>;
}

function PlanStep({ a, an, SN, upPlan, go }) {
  const p = a.plan;
  const opts = (sel, on, ph) => <select className="sel" value={sel} onChange={(e) => on(e.target.value)}><option value="">{ph}</option>{an.cats.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}</select>;
  const sug = { strength: an.strengths[0]?.key || an.best?.key || "", differ: an.coachDone ? ([...an.higherSelf, ...an.higherCoach].sort((x, y) => Math.abs(y.d) - Math.abs(x.d))[0]?.key || "") : "", opportunity: an.priorities[0]?.key || "", priority: an.priorities[0]?.key || "" };
  useEffect(() => { const patch = {}; Object.entries(sug).forEach(([k, v]) => { if (!p[k] && v) patch[k] = v; }); if (Object.keys(patch).length) upPlan(patch); }, []);
  const goals = p.goals.length ? p.goals : [{ cat: p.priority || "", goal: "", how: "", by: addDays(a.date, 90) }];
  const setGoal = (i, patch) => upPlan({ goals: goals.map((g, j) => (j === i ? { ...g, ...patch } : g)) });
  return <>
    <div className="card">
      <p className="n" style={{ marginTop: 0 }}>Turn the wheel into action. Suggestions are filled in from your ratings; change any of them.</p>
      <label className="lb">My biggest strength</label>{opts(p.strength, (v) => upPlan({ strength: v }), "Choose an area")}
      <label className="lb" style={{ marginTop: 12 }}>An area where my coach and I see things differently</label>{opts(p.differ, (v) => upPlan({ differ: v }), an.coachDone ? "Choose an area" : "After your coach rates you")}
      <label className="lb" style={{ marginTop: 12 }}>My biggest opportunity for improvement</label>{opts(p.opportunity, (v) => upPlan({ opportunity: v }), "Choose an area")}
      <label className="lb" style={{ marginTop: 12 }}>The one area I'll prioritize for the next 90 days</label>{opts(p.priority, (v) => upPlan({ priority: v }), "Choose an area")}
      <label className="lb" style={{ marginTop: 12 }} htmlFor="pw">Why this one?</label>
      <textarea id="pw" className="inp ta" style={{ minHeight: 60 }} maxLength={300} value={p.why} onChange={(e) => upPlan({ why: e.target.value.slice(0, 300) })} />
    </div>
    <h3 className="t">My development goals</h3>
    <div className="card">
      {goals.map((g, i) => <div key={i} className="dw-cat">
        <label className="lb">Goal {i + 1} · area</label>{opts(g.cat, (v) => setGoal(i, { cat: v }), "Choose an area")}
        <label className="lb" style={{ marginTop: 8 }}>The goal</label><input className="inp" maxLength={160} placeholder="e.g. Win more of my 50/50 races by the end of the season" value={g.goal} onChange={(e) => setGoal(i, { goal: e.target.value })} />
        <label className="lb" style={{ marginTop: 8 }}>How I'll work on it</label><textarea className="inp ta" style={{ minHeight: 54 }} maxLength={300} placeholder="e.g. Sprint work twice a week; ask my coach for one piece of feedback each week" value={g.how} onChange={(e) => setGoal(i, { how: e.target.value })} />
        <label className="lb" style={{ marginTop: 8 }}>Check in by</label><input className="inp" type="date" value={g.by} onChange={(e) => setGoal(i, { by: e.target.value })} />
        {goals.length > 1 && <button type="button" className="btn sm gh" style={{ marginTop: 6 }} onClick={() => upPlan({ goals: goals.filter((_, j) => j !== i) })}>Remove goal</button>}
      </div>)}
      {goals.length < 3 && <button type="button" className="btn sm gh" onClick={() => upPlan({ goals: [...goals, { cat: "", goal: "", how: "", by: addDays(a.date, 90) }] })}>+ Add a goal</button>}
    </div>
    <div className="card"><p className="n" style={{ margin: 0 }}>Retake your wheel around <b>{fmt(addDays(a.date, 90))}</b>, and ask your coach to rate you again, to see what's changed.</p></div>
    <button type="button" className="btn" onClick={() => go("progress")}>See my progress</button>
  </>;
}

function ProgressStep({ list, cur, setCur, onNew }) {
  const takes = list.filter((x) => x.sport === cur?.sport && analyze(x).selfDone);
  const cats = catsFor(cur?.sport);
  const arrow = (n, p) => (p == null || !n ? "" : n > p ? <span className="dw-up"> ↑</span> : n < p ? <span className="dw-dn"> ↓</span> : "");
  return <>
    <div className="card">
      <p className="n" style={{ marginTop: 0 }}>Every assessment is saved on this device. Start a new one every few months, or when your coach changes, to see how your view and your coach's view change over time.</p>
      {list.map((x) => { const z = analyze(x); return <div key={x.id} className="row"><span><b>{fmt(x.date)}</b> · {SPORTS[x.sport]?.name}{x.position ? ` · ${x.position}` : ""}<br /><span className="hint" style={{ margin: 0 }}>{z.selfDone ? "My ratings ✓" : "My ratings not finished"} · {z.coachDone ? `${x.coachName || "Coach"} ✓` : "No coach ratings yet"}</span></span>
        <button type="button" className="btn sm gh" onClick={() => setCur(x.id)}>{x.id === cur?.id ? "Current" : "Open"}</button></div>; })}
      <button type="button" className="btn sm" style={{ marginTop: 10 }} onClick={onNew}>Start a new assessment</button>
    </div>
    {takes.length > 1 && <><h3 className="t">How my wheel has changed</h3>
      <div className="card" style={{ overflowX: "auto" }}>
        <table className="dw-tbl"><thead><tr><th>Area</th>{takes.map((t) => <th key={t.id} colSpan={2}>{fmt(t.date)}</th>)}</tr><tr><th></th>{takes.map((t) => <React.Fragment key={t.id}><th>Me</th><th>Coach</th></React.Fragment>)}</tr></thead>
          <tbody>{cats.map((c) => <tr key={c.key}><td>{c.name}</td>{takes.map((t, i) => { const p = takes[i - 1]; return <React.Fragment key={t.id}><td>{t.self[c.key] || "–"}{arrow(t.self[c.key], p?.self[c.key])}</td><td style={{ color: "#9A6E0E" }}>{t.coach[c.key] || "–"}{arrow(t.coach[c.key], p?.coach[c.key])}</td></React.Fragment>; })}</tr>)}</tbody></table>
      </div></>}
  </>;
}
