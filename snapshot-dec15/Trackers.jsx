import React, { useState } from "react";

/* Trackers for the CRR Dashboard web app: My College List, Recruiting Checklist, Coach Communication Log,
   Campus Visit Scorecard and Calendar. Lists and wording follow the Google Sheets dashboard (_LISTS, tab notes). */

export const L = {
  interest: ["High", "Medium", "Low"],
  status: ["Researching", "In Contact", "Being Evaluated", "Being Recruited", "Verbal Offer", "Signed Offer", "No Longer Interested"],
  tier: ["Reach", "Match", "Safety"],
  yn: ["Yes", "No", "Unsure"],
  division: ["NCAA DI", "NCAA DII", "NCAA DIII", "NAIA", "NJCAA", "USCAA", "Other"],
  contactType: ["Email", "DM", "Phone Call", "Visit", "In person"],
  direction: ["Sent", "Received"],
  platform: ["Email", "FieldLevel", "SportsRecruits", "X", "Instagram", "LinkedIn", "Facebook", "Other"],
  eventKind: ["Camp", "Showcase", "Tournament", "Game or meet", "Official visit", "Unofficial visit", "Deadline", "Test date", "Call or meeting", "Other"],
  visitType: ["Unofficial visit", "Official visit", "Camp or clinic on campus", "Game or event on campus", "Virtual visit", "Other"],
};
export const VISIT_AREAS = [["academic", "Academic"], ["social", "Personal / Social"], ["athletic", "Athletic"], ["financial", "Financial"], ["facilities", "Facilities"], ["coach", "Coach & program"]];
export const CHECK = [
  { stage: 1, k: "add", t: "Add to your list", pts: 10, auto: "list" },
  { stage: 1, k: "research", t: "Research the school", pts: 25, auto: "fit" },
  { stage: 1, k: "social", t: "Follow the program on social", pts: 25 },
  { stage: 1, k: "follows", t: "Program or coach follows you", pts: 25 },
  { stage: 1, k: "questionnaire", t: "Fill out the recruiting questionnaire", pts: 25 },
  { stage: 2, k: "email", t: "Send an intro email", pts: 50, auto: "emailSent" },
  { stage: 2, k: "video", t: "Send your video", pts: 50 },
  { stage: 2, k: "reply", t: "Get a reply from a coach", pts: 50, auto: "received" },
  { stage: 2, k: "call", t: "Phone call with a coach", pts: 100, auto: "call" },
  { stage: 2, k: "evaluated", t: "Be evaluated by a coach", pts: 100 },
  { stage: 3, k: "schedule", t: "Schedule a campus visit", pts: 50 },
  { stage: 3, k: "visit", t: "Visit campus", pts: 100, auto: "visit" },
  { stage: 3, k: "meet", t: "Meet the coaching staff", pts: 100 },
  { stage: 3, k: "overnight", t: "Stay overnight on campus", pts: 100 },
  { stage: 3, k: "camp", t: "Attend an ID camp or clinic", pts: 100 },
  { stage: 3, k: "stand", t: "Ask the coach where you stand", pts: 100 },
];
export const DECIDE = [
  { k: "apply", t: "Submit an application", pts: 200 },
  { k: "verbal", t: "Verbal commitment", pts: 300 },
  { k: "aid", t: "Sign an athletics aid agreement (DI · DII)", pts: 500, only: ["NCAA DI", "NCAA DII"] },
  { k: "accepted", t: "Get accepted", pts: 1000 },
];
export const STAGES = { 1: "Get on their radar", 2: "Make contact", 3: "See it in person" };
export const GOAL = 850, MAXPTS = CHECK.reduce((a, c) => a + c.pts, 0);

const uid = () => Math.random().toString(36).slice(2, 9);
const iso = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
export const fmtD = (s) => s ? new Date(s + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
const days = (s) => Math.round((new Date(s + "T12:00:00") - new Date(iso() + "T12:00:00")) / 864e5);

/* derived facts used by Home and the Checklist */
export function derive(d) {
  const cols = d.colleges || [], log = d.log || [], visits = d.visits || [], cal = d.calendar || [];
  const byName = (n) => (n || "").trim().toLowerCase();
  const auto = (c, kind) => {
    const n = byName(c.name);
    if (kind === "list") return true;
    if (kind === "fit") return !!c.fit;
    if (kind === "emailSent") return log.some((x) => byName(x.school) === n && x.type === "Email" && x.dir === "Sent");
    if (kind === "received") return log.some((x) => byName(x.school) === n && x.dir === "Received");
    if (kind === "call") return log.some((x) => byName(x.school) === n && x.type === "Phone Call");
    if (kind === "visit") return visits.some((v) => byName(v.school) === n);
    return false;
  };
  const ticked = (c, s) => (s.auto && auto(c, s.auto)) || !!((d.checks || {})[c.id] || {})[s.k];
  const points = (c) => CHECK.reduce((a, s) => a + (ticked(c, s) ? s.pts : 0), 0);
  const visitScore = (v) => { const vals = VISIT_AREAS.map(([k]) => v.scores?.[k]).filter((x) => x); return vals.length >= 4 ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null; };
  const soon = cal.filter((e) => e.date && !e.done && days(e.date) >= 0 && days(e.date) <= 14).sort((a, b) => a.date.localeCompare(b.date));
  const overdue = cal.filter((e) => e.date && !e.done && days(e.date) < 0);
  const followDue = log.filter((x) => x.followBy && !x.followed && days(x.followBy) <= 0);
  return { ticked, points, visitScore, soon, overdue, followDue, auto };
}

/* ---------- small form helpers ---------- */
const Sel = ({ v, opts, on, label }) => <select aria-label={label} value={v || ""} onChange={(e) => on(e.target.value)}><option value="">{label}…</option>{opts.map((o) => <option key={o}>{o}</option>)}</select>;
const Txt = ({ v, on, label, type = "text", ...p }) => <input aria-label={label} placeholder={label} type={type} value={v || ""} onChange={(e) => on(e.target.value)} {...p} />;
function Confirm({ onYes, label = "Delete" }) {
  const [c, setC] = useState(false);
  return <button type="button" className="btn gh sm" onClick={() => { if (!c) { setC(true); setTimeout(() => setC(false), 3500); return; } onYes(); }}>{c ? "Tap again to delete" : label}</button>;
}

/* ================= MY COLLEGE LIST ================= */
export function CollegeList({ d, set, D, fitUrl }) {
  const cols = d.colleges || [];
  const [open, setOpen] = useState(null);
  const upd = (id, k, v) => set((x) => { x.colleges = x.colleges.map((c) => (c.id === id ? { ...c, [k]: v } : c)); return x; });
  const add = () => { const id = uid(); set((x) => { x.colleges = [...(x.colleges || []), { id, name: "", added: iso() }]; return x; }); setOpen(id); };
  const del = (id) => set((x) => { x.colleges = x.colleges.filter((c) => c.id !== id); return x; });
  const t = (tier) => cols.filter((c) => c.tier === tier).length;
  return <>
    <p className="n">Every school you're considering. Score them in the College Fit Tool, then track them here. Aim for 20 to 30 schools across Reach, Match and Safety.</p>
    <div className="sum3"><div><b>{cols.length}</b><span>schools on my list</span></div><div><b>{cols.filter((c) => c.fit).length}</b><span>scored for fit</span></div><div><b>{t("Reach")}·{t("Match")}·{t("Safety")}</b><span>reach · match · safety</span></div></div>
    {fitUrl && <p style={{ margin: "4px 0 10px" }}><a className="btn gh sm" href={fitUrl} target="_blank" rel="noopener noreferrer">Open the College Fit Tool →</a></p>}
    {cols.map((c, i) => { const isOpen = open === c.id; return (
      <div className="row" key={c.id}>
        <button type="button" className="rowh" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.id)}>
          <span className="rnum">{i + 1}</span>
          <span className="rt"><b>{c.name || "New school"}</b><small>{[c.division, c.state, c.tier, c.status].filter(Boolean).join(" · ") || "Tap to add details"}</small></span>
          {c.fit && <span className="pill go">Fit {c.fit}%</span>}
        </button>
        {isOpen && <div className="rowb form2">
          <Txt label="College name" v={c.name} on={(v) => upd(c.id, "name", v)} autoFocus={!c.name} />
          <div className="g2">
            <Sel label="Association / division" v={c.division} opts={L.division} on={(v) => upd(c.id, "division", v)} />
            <Txt label="State" v={c.state} on={(v) => upd(c.id, "state", v.toUpperCase().slice(0, 2))} />
            <Sel label="Interest level" v={c.interest} opts={L.interest} on={(v) => upd(c.id, "interest", v)} />
            <Sel label="Recruitment status" v={c.status} opts={L.status} on={(v) => upd(c.id, "status", v)} />
            <Sel label="List tier" v={c.tier} opts={L.tier} on={(v) => upd(c.id, "tier", v)} />
            <Sel label="Offers my major" v={c.major} opts={L.yn} on={(v) => upd(c.id, "major", v)} />
            <Txt label="Est. net price per year ($)" v={c.net} inputMode="numeric" on={(v) => upd(c.id, "net", v.replace(/[^\d]/g, ""))} />
            <Txt label="Fit % from the College Fit Tool" v={c.fit} inputMode="numeric" on={(v) => upd(c.id, "fit", v.replace(/[^\d]/g, "").slice(0, 3))} />
            <Txt label="Website" v={c.web} on={(v) => upd(c.id, "web", v)} />
          </div>
          <textarea aria-label="Notes" placeholder="Notes" value={c.notes || ""} onChange={(e) => upd(c.id, "notes", e.target.value)} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button type="button" className="btn sm" onClick={() => setOpen(null)}>Done</button><Confirm onYes={() => del(c.id)} label="Remove school" /></div>
        </div>}
      </div>); })}
    <button type="button" className="btn" style={{ marginTop: 10 }} onClick={add}>+ Add a school</button>
  </>;
}

/* ================= RECRUITING CHECKLIST ================= */
export function Checklist({ d, set, D }) {
  const cols = (d.colleges || []).filter((c) => c.name);
  const [open, setOpen] = useState(null);
  const tick = (cid, k) => set((x) => { const cur = { ...((x.checks || {})[cid] || {}) }; cur[k] = !cur[k]; x.checks = { ...(x.checks || {}), [cid]: cur }; return x; });
  const atGoal = cols.filter((c) => D.points(c) >= GOAL).length;
  if (!cols.length) return <p className="n">Add schools to My College List first. Each one shows up here with every recruiting step to tick off.</p>;
  return <>
    <p className="n">Every recruiting step with every school. Gold boxes tick themselves from your College List, Coach Log and Visits.</p>
    <div className="sum3"><div><b>{cols.length}</b><span>schools on the checklist</span></div><div><b>{atGoal}</b><span>at goal ({GOAL} of {MAXPTS.toLocaleString()})</span></div></div>
    {cols.sort((a, b) => D.points(b) - D.points(a)).map((c) => { const p = D.points(c); const isOpen = open === c.id; const next = CHECK.find((s) => !D.ticked(c, s)); return (
      <div className="row" key={c.id}>
        <button type="button" className="rowh" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.id)}>
          <span className="rt"><b>{c.name}</b><small>{p} pts · {Math.min(100, Math.round((p / GOAL) * 100))}% toward goal{next ? ` · Next: ${next.t}` : ""}</small></span>
          <span className={"pill" + (p >= GOAL ? " ok" : "")}>{p >= GOAL ? "At goal" : `${p}`}</span>
        </button>
        <div className="track" style={{ margin: "0 14px 10px" }}><div style={{ width: `${Math.min(100, (p / GOAL) * 100)}%`, background: p >= GOAL ? "#1F7A4D" : "#C9A227" }} /></div>
        {isOpen && <div className="rowb">
          {[1, 2, 3].map((st) => <div key={st}><p className="sec">{st} · {STAGES[st]}</p>
            {CHECK.filter((s) => s.stage === st).map((s) => { const a = s.auto && D.auto(c, s.auto); const on = D.ticked(c, s); return (
              <div className="todo" key={s.k}><button type="button" className={"chk" + (a ? " tool" : on ? " on" : "")} aria-pressed={on} aria-label={s.t} onClick={() => !a && tick(c.id, s.k)}>{on ? "✓" : ""}</button><span>{s.t} <small style={{ color: "#5C6B82" }}>· {s.pts} pts{a ? " · from your trackers" : ""}</small></span></div>); })}
          </div>)}
          <p className="sec">Decision · tracked on its own, not part of the goal</p>
          {DECIDE.map((s) => { const na = s.only && c.division && !s.only.includes(c.division); const on = !!((d.checks || {})[c.id] || {})[s.k]; return (
            <div className="todo" key={s.k} style={{ opacity: na ? 0.45 : 1 }}><button type="button" className={"chk" + (on ? " on" : "")} disabled={na} aria-pressed={on} aria-label={s.t} onClick={() => tick(c.id, s.k)}>{on ? "✓" : ""}</button><span>{s.t}{na ? " · not used at this level" : ""}</span></div>); })}
        </div>}
      </div>); })}
    <p className="n" style={{ marginTop: 12 }}>The points measure the relationship you're building, not your talent. Decision steps don't count toward the goal, because the college decides most of them. The National Letter of Intent ended in 2024; Division I and II athletes now sign a written athletics aid agreement.</p>
  </>;
}

/* ================= COACH COMMUNICATION LOG ================= */
export function CoachLog({ d, set, D }) {
  const log = d.log || [];
  const names = (d.colleges || []).map((c) => c.name).filter(Boolean);
  const [open, setOpen] = useState(null);
  const upd = (id, k, v) => set((x) => { x.log = x.log.map((e) => (e.id === id ? { ...e, [k]: v } : e)); return x; });
  const add = () => { const id = uid(); set((x) => { x.log = [{ id, date: iso(), dir: "Sent", type: "Email" }, ...(x.log || [])]; return x; }); setOpen(id); };
  const contacted = new Set(log.map((e) => (e.school || "").trim().toLowerCase()).filter(Boolean));
  const listContacted = names.filter((n) => contacted.has(n.toLowerCase())).length;
  return <>
    <p className="n">Every message, call and visit with every coach, in one place. Log it the day it happens.</p>
    <div className="sum3"><div><b>{log.length}</b><span>contacts logged</span></div><div><b>{D.followDue.length}</b><span>follow-ups due</span></div><div><b>{listContacted} of {names.length}</b><span>list schools contacted</span></div></div>
    <button type="button" className="btn" onClick={add}>+ Log a contact</button>
    <datalist id="schools">{names.map((n) => <option key={n} value={n} />)}</datalist>
    {log.map((e) => { const isOpen = open === e.id; const due = e.followBy && !e.followed && new Date(e.followBy) <= new Date(); return (
      <div className="row" key={e.id}>
        <button type="button" className="rowh" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)}>
          <span className="rt"><b>{e.school || "New contact"}{e.coach ? ` · ${e.coach}` : ""}</b><small>{fmtD(e.date)} · {e.type} · {e.dir}{e.subject ? ` · ${e.subject}` : ""}</small></span>
          {due && <span className="pill go">Follow up</span>}
        </button>
        {isOpen && <div className="rowb form2"><div className="g2">
          <Txt label="Date" type="date" v={e.date} on={(v) => upd(e.id, "date", v)} />
          <Txt label="School" v={e.school} list="schools" on={(v) => upd(e.id, "school", v)} />
          <Txt label="Coach name" v={e.coach} on={(v) => upd(e.id, "coach", v)} />
          <Sel label="Type" v={e.type} opts={L.contactType} on={(v) => upd(e.id, "type", v)} />
          <Sel label="Sent or received" v={e.dir} opts={L.direction} on={(v) => upd(e.id, "dir", v)} />
          <Sel label="Platform" v={e.platform} opts={L.platform} on={(v) => upd(e.id, "platform", v)} />
          <Txt label="Subject or topic" v={e.subject} on={(v) => upd(e.id, "subject", v)} />
          <label className="inl">Follow up by <input type="date" value={e.followBy || ""} onChange={(ev) => upd(e.id, "followBy", ev.target.value)} /></label>
        </div>
          <label className="inl" style={{ marginTop: 6 }}><input type="checkbox" checked={!!e.followed} onChange={(ev) => upd(e.id, "followed", ev.target.checked)} /> Followed up</label>
          <textarea aria-label="Notes" placeholder="Notes" value={e.notes || ""} onChange={(ev) => upd(e.id, "notes", ev.target.value)} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button type="button" className="btn sm" onClick={() => setOpen(null)}>Done</button><Confirm onYes={() => set((x) => { x.log = x.log.filter((y) => y.id !== e.id); return x; })} /></div>
        </div>}
      </div>); })}
  </>;
}

/* ================= CAMPUS VISIT SCORECARD ================= */
export function Visits({ d, set, D }) {
  const vs = d.visits || [];
  const names = (d.colleges || []).map((c) => c.name).filter(Boolean);
  const [open, setOpen] = useState(null);
  const upd = (id, k, v) => set((x) => { x.visits = x.visits.map((e) => (e.id === id ? { ...e, [k]: v } : e)); return x; });
  const score = (id, k, n) => set((x) => { x.visits = x.visits.map((e) => (e.id === id ? { ...e, scores: { ...(e.scores || {}), [k]: e.scores?.[k] === n ? undefined : n } } : e)); return x; });
  const add = () => { const id = uid(); set((x) => { x.visits = [{ id, date: iso(), scores: {} }, ...(x.visits || [])]; return x; }); setOpen(id); };
  const scored = vs.filter((v) => D.visitScore(v) != null);
  const best = scored.sort((a, b) => D.visitScore(b) - D.visitScore(a))[0];
  return <>
    <p className="n">Score every visit while it's fresh, the same day. What you see in person moves your list more than anything you read about a school.</p>
    <div className="sum3"><div><b>{scored.length}</b><span>visits scored</span></div><div><b>{new Set(vs.map((v) => v.school).filter(Boolean)).size}</b><span>schools visited</span></div><div><b>{best ? D.visitScore(best) : "—"}</b><span>{best ? `top score · ${best.school}` : "top score shows after four areas"}</span></div></div>
    <button type="button" className="btn" onClick={add}>+ Score a visit</button>
    <datalist id="vschools">{names.map((n) => <option key={n} value={n} />)}</datalist>
    {vs.map((v) => { const isOpen = open === v.id; const s = D.visitScore(v); return (
      <div className="row" key={v.id}>
        <button type="button" className="rowh" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : v.id)}>
          <span className="rt"><b>{v.school || "New visit"}</b><small>{fmtD(v.date)}{v.type ? ` · ${v.type}` : ""}</small></span>
          <span className={"pill" + (s ? " go" : "")}>{s ? `${s} / 5` : "Not scored"}</span>
        </button>
        {isOpen && <div className="rowb form2"><div className="g2">
          <Txt label="Date" type="date" v={v.date} on={(x) => upd(v.id, "date", x)} />
          <Txt label="School" v={v.school} list="vschools" on={(x) => upd(v.id, "school", x)} />
          <Sel label="Visit type" v={v.type} opts={L.visitType} on={(x) => upd(v.id, "type", x)} />
          <Txt label="Who I met" v={v.met} on={(x) => upd(v.id, "met", x)} />
        </div>
          <p className="sec">What I saw · 1 low to 5 high</p>
          {VISIT_AREAS.map(([k, lab]) => <div className="score" key={k}><span>{lab}</span><div>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={"sc" + (v.scores?.[k] === n ? " on" : "")} aria-label={`${lab} ${n}`} aria-pressed={v.scores?.[k] === n} onClick={() => score(v.id, k, n)}>{n}</button>)}</div></div>)}
          <p className="n" style={{ marginTop: 6 }}>Leave an area blank if you didn't see it. The visit score averages the areas you rated, once you've rated at least four.</p>
          <textarea aria-label="Notes" placeholder="What stood out? Could you see yourself here?" value={v.notes || ""} onChange={(ev) => upd(v.id, "notes", ev.target.value)} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button type="button" className="btn sm" onClick={() => setOpen(null)}>Done</button><Confirm onYes={() => set((x) => { x.visits = x.visits.filter((y) => y.id !== v.id); return x; })} /></div>
        </div>}
      </div>); })}
    <p className="n" style={{ marginTop: 12 }}>Score what you actually saw, not what you hoped to see. A low score is as useful as a high one. Academic, Personal / Social, Athletic and Financial are the same four fit areas you used to build your list; Facilities and Coach & program are the two a visit answers that desk research can't.</p>
  </>;
}

/* ================= CALENDAR ================= */
export function Calendar({ d, set, D }) {
  const cal = [...(d.calendar || [])].sort((a, b) => (a.date || "9").localeCompare(b.date || "9"));
  const names = (d.colleges || []).map((c) => c.name).filter(Boolean);
  const [open, setOpen] = useState(null);
  const [showDone, setShowDone] = useState(false);
  const upd = (id, k, v) => set((x) => { x.calendar = x.calendar.map((e) => (e.id === id ? { ...e, [k]: v } : e)); return x; });
  const add = () => { const id = uid(); set((x) => { x.calendar = [...(x.calendar || []), { id, date: iso() }]; return x; }); setOpen(id); };
  const list = cal.filter((e) => showDone || !e.done);
  return <>
    <p className="n">Camps, showcases, visits, deadlines and test dates. Home shows what's coming in the next 14 days.</p>
    <div className="sum3"><div><b>{D.soon.length}</b><span>in the next 14 days</span></div><div><b>{D.overdue.length}</b><span>overdue</span></div></div>
    <button type="button" className="btn" onClick={add}>+ Add a date</button>
    <datalist id="cschools">{names.map((n) => <option key={n} value={n} />)}</datalist>
    {list.map((e) => { const isOpen = open === e.id; const late = e.date && !e.done && days(e.date) < 0; return (
      <div className="row" key={e.id} style={{ opacity: e.done ? 0.6 : 1 }}>
        <button type="button" className="rowh" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)}>
          <span className="dbox"><b>{e.date ? new Date(e.date + "T12:00:00").toLocaleDateString("en-US", { month: "short" }) : "—"}</b>{e.date ? new Date(e.date + "T12:00:00").getDate() : ""}</span>
          <span className="rt"><b>{e.what || "New date"}</b><small>{[e.kind, e.school, e.location].filter(Boolean).join(" · ")}</small></span>
          {e.done ? <span className="pill ok">Done</span> : late ? <span className="pill go">Overdue</span> : null}
        </button>
        {isOpen && <div className="rowb form2"><div className="g2">
          <Txt label="Date" type="date" v={e.date} on={(v) => upd(e.id, "date", v)} />
          <Txt label="What" v={e.what} on={(v) => upd(e.id, "what", v)} autoFocus={!e.what} />
          <Sel label="Kind" v={e.kind} opts={L.eventKind} on={(v) => upd(e.id, "kind", v)} />
          <Txt label="School" v={e.school} list="cschools" on={(v) => upd(e.id, "school", v)} />
          <Txt label="Location" v={e.location} on={(v) => upd(e.id, "location", v)} />
        </div>
          <label className="inl" style={{ marginTop: 6 }}><input type="checkbox" checked={!!e.done} onChange={(ev) => upd(e.id, "done", ev.target.checked)} /> Done</label>
          <textarea aria-label="Notes" placeholder="Notes" value={e.notes || ""} onChange={(ev) => upd(e.id, "notes", ev.target.value)} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button type="button" className="btn sm" onClick={() => setOpen(null)}>Done</button><Confirm onYes={() => set((x) => { x.calendar = x.calendar.filter((y) => y.id !== e.id); return x; })} /></div>
        </div>}
      </div>); })}
    {cal.some((e) => e.done) && <button type="button" className="btn gh sm" style={{ marginTop: 10 }} onClick={() => setShowDone(!showDone)}>{showDone ? "Hide finished dates" : "Show finished dates"}</button>}
  </>;
}
