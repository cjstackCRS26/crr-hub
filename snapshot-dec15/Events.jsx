import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level V · Exposure & Engagement · Step 10 Be Seen
   ID Event Tracker: one event record, three stages.
     Before  · Is this event worth it, and am I ready?
     Day of  · Execute the plan and log who watched.
     After   · Follow up within 48 hours and see what it returned.
   The tool owns the experience; the dashboard's Calendar and
   Coach Communication Log own the record. Saves on this device only.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#9A6B00", FLAG = "#8C3A3A";
const STORE = "crs:idevents:v1";

const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); return true; } catch (e) { return false; } },
};

/* ---------- dates ---------- */
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmt = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) : "";
const sheetDate = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${+m}/${+d}/${y}`; };
let SEQ = 0;
const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);
const clean = (s) => String(s || "").replace(/[\t\n\r]+/g, " ").trim();

/* ---------- options ---------- */
const TYPES = [
  { v: "id1", label: "ID camp at one college", kind: "Camp" },
  { v: "idm", label: "Multi-school ID camp", kind: "Camp" },
  { v: "show", label: "Showcase", kind: "Showcase" },
  { v: "tour", label: "Tournament", kind: "Tournament" },
  { v: "comb", label: "Combine or testing day", kind: "Other" },
  { v: "clinic", label: "Clinic", kind: "Camp" },
];
const RUNBY = [["coaches", "College coaches run the sessions"], ["mix", "A mix of college coaches and event staff"], ["staff", "Mostly event or club staff"], ["", "Not sure yet"]];
const SIZE = [["small", "Under 100 athletes"], ["mid", "100 to 300 athletes"], ["big", "More than 300 athletes"], ["", "Not sure yet"]];
const FORMAT = [["games", "Mostly games or scrimmages"], ["mixed", "Drills and games"], ["drills", "Mostly drills or testing"], ["", "Not sure yet"]];
const ATTEND = [["confirmed", "Coach told me they'll be there"], ["listed", "Listed by the event"], ["unsure", "Not sure"]];
const SESSIONS = ["Warm-up", "Drills", "Small-sided", "Game or scrimmage", "Testing", "Talked with me"];
const REPLY = [["", "No reply yet"], ["replied", "Coach replied"], ["next", "Coach offered a next step"]];

const blankEvent = () => ({
  id: uid("e"), name: "", type: "id1", host: "", start: "", end: "", location: "", reg: "", travel: "",
  runBy: "", size: "", format: "", registered: false, profileSent: false, jerseyColor: "", jerseyNum: "",
  jerseyShared: false, travelPlanned: false, goals: ["", "", ""], goalsDone: [false, false, false],
  schools: [], sightings: [], again: "", learned: "", calCopied: false, created: todayISO(),
});
const blankSchool = (name = "") => ({
  id: uid("s"), name, coach: "", email: "", onList: true, attending: "listed", contacted: false, replied: false,
  draft: "", sent: "", reply: "", copiedSent: false,
});
const blankProfile = { name: "", gradYear: "", sport: "", position: "", school: "", club: "", email: "", phone: "", film: "" };

/* ---------- stage ---------- */
function stageOf(ev, today = todayISO()) {
  if (!ev.start) return "before";
  const end = ev.end && ev.end >= ev.start ? ev.end : ev.start;
  if (today < ev.start) return "before";
  if (today <= end) return "day";
  return "after";
}
const endOf = (ev) => (ev.end && ev.end >= ev.start ? ev.end : ev.start);
function deadline(ev) {
  if (!ev.start) return null;
  const d = new Date(addDays(endOf(ev), 2) + "T23:59:00");
  return d;
}

/* ---------- projected return (before the event) ---------- */
function projected(ev) {
  const fits = ev.schools.filter((s) => s.onList && s.name.trim());
  const there = fits.filter((s) => s.attending !== "unsure");
  const parts = [];
  // 1. Schools that fit you (25)
  const fitPts = Math.min(25, fits.reduce((a, s) => a + (s.attending === "confirmed" ? 10 : s.attending === "listed" ? 6 : 2), 0));
  parts.push({ k: "fit", label: "Schools on your list will be there", pts: fitPts, max: 25,
    raise: fits.length === 0 ? "Add the schools from your college list that will be there." : fits.some((s) => s.attending !== "confirmed") ? "Ask those coaches whether they'll be there." : "" });
  // 2. Contact before the event (25)
  const c = fits.length ? fits.filter((s) => s.contacted).length / fits.length : 0;
  const conPts = Math.round(c * 20) + (fits.some((s) => s.replied) ? 5 : 0);
  parts.push({ k: "contact", label: "You contacted those coaches first", pts: conPts, max: 25,
    raise: fits.length && c < 1 ? "Email every coach on your list who will be there, before the event." : fits.length && !fits.some((s) => s.replied) ? "A reply or invitation from a coach adds the last points." : "" });
  // 3. Cost per real opportunity (15)
  const cost = (+ev.reg || 0) + (+ev.travel || 0);
  const per = there.length ? cost / there.length : cost ? Infinity : 0;
  const costPts = !cost ? 15 : per <= 75 ? 15 : per <= 150 ? 11 : per <= 300 ? 7 : per <= 500 ? 3 : 0;
  parts.push({ k: "cost", label: "Cost for each school that will see you", pts: costPts, max: 15,
    raise: costPts < 11 ? (there.length ? "The cost is high for the number of schools on your list who will be there." : "No school on your list is confirmed yet, so the cost buys little.") : "", per });
  // 4. Event quality (15)
  const q = ({ coaches: 8, mix: 5, staff: 2 }[ev.runBy] || 0) + ({ small: 4, mid: 2 }[ev.size] || 0) + ({ games: 3, mixed: 3, drills: 1 }[ev.format] || 0);
  parts.push({ k: "quality", label: "How the event is run", pts: q, max: 15,
    raise: !ev.runBy || !ev.size || !ev.format ? "Find out who runs the sessions, how many athletes attend and how play is set up." : "" });
  // 5. Your readiness (20)
  const goalsSet = ev.goals.filter((g) => g.trim()).length >= 2;
  const ready = [ev.registered, ev.profileSent, goalsSet, ev.jerseyShared, ev.travelPlanned];
  parts.push({ k: "ready", label: "You are ready", pts: ready.filter(Boolean).length * 4, max: 20,
    raise: !ev.registered ? "Lock in your spot." : !ev.profileSent ? "Send your profile and film to the coaches you emailed." : !goalsSet ? "Set two or three goals for the day." : !ev.jerseyShared ? "Tell coaches your jersey color and number." : !ev.travelPlanned ? "Plan travel, gear and food." : "" });
  const score = parts.reduce((a, p) => a + p.pts, 0);
  const band = score >= 75 ? { t: "Strong opportunity", c: GREEN } : score >= 50 ? { t: "Worth it if you prepare", c: AMBER } : { t: "Think twice", c: FLAG };
  const raise = parts.filter((p) => p.raise).sort((a, b) => (b.max - b.pts) - (a.max - a.pts)).slice(0, 3);
  return { score, band, parts, raise, cost, fits: fits.length, there: there.length };
}

/* ---------- realized return (after the event) ---------- */
function realized(ev) {
  const named = ev.schools.filter((s) => s.name.trim());
  const watched = new Set(ev.sightings.map((x) => x.schoolId));
  const fitsWatched = named.filter((s) => s.onList && watched.has(s.id)).length;
  const anyWatched = named.filter((s) => watched.has(s.id)).length;
  const toFollow = named.filter((s) => s.onList || watched.has(s.id));
  const dl = deadline(ev);
  const onTime = toFollow.filter((s) => s.sent && dl && new Date(s.sent + "T12:00:00") <= dl).length;
  const sent = toFollow.filter((s) => s.sent).length;
  const replies = named.filter((s) => s.reply).length;
  const next = named.filter((s) => s.reply === "next").length;
  const seenPts = Math.min(30, fitsWatched * 12 + (anyWatched - fitsWatched) * 5);
  const followPts = toFollow.length ? Math.round((onTime / toFollow.length) * 25 + ((sent - onTime) / toFollow.length) * 10) : 0;
  const replyPts = Math.min(25, replies * 12);
  const nextPts = Math.min(20, next * 10);
  const score = Math.min(100, seenPts + followPts + replyPts + nextPts);
  const band = score >= 60 ? { t: "High return", c: GREEN } : score >= 30 ? { t: "Neutral return", c: AMBER } : { t: "Low return", c: FLAG };
  return { score, band, fitsWatched, anyWatched, toFollow, sent, onTime, replies, next,
    parts: [["Coaches from your schools watched you", seenPts, 30], ["Follow-ups sent within 48 hours", followPts, 25], ["Coaches replied", replyPts, 25], ["Coaches offered a next step", nextPts, 20]] };
}

/* ---------- follow-up draft: structure and facts, the student's own sentences ---------- */
function subjectFor(ev, p) {
  const who = [p.name || "[Your name]", [p.gradYear, p.position].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  return `Thank you · ${who} · ${ev.name || "[Event]"}`;
}
function draftFor(ev, s, p) {
  const seen = ev.sightings.filter((x) => x.schoolId === s.id);
  const sessions = [...new Set(seen.map((x) => x.session).filter((x) => x && x !== "Talked with me"))];
  const talked = seen.some((x) => x.talked || x.session === "Talked with me");
  const when = fmt(ev.start).replace(/^\w+,\s*/, "");
  let open;
  if (talked) open = `Thank you for taking the time to talk with me at ${ev.name || "[Event]"} on ${when}.`;
  else if (sessions.length) open = `Thank you for watching the ${sessions.join(" and ").toLowerCase()} at ${ev.name || "[Event]"} on ${when}.`;
  else open = `Thank you for working ${ev.name || "[Event]"} on ${when}.`;
  const jersey = ev.jerseyNum ? `I wore #${ev.jerseyNum}${ev.jerseyColor ? " in " + ev.jerseyColor.toLowerCase() : ""}. ` : "";
  const film = p.film ? `My updated film is here: ${p.film}` : "[Link to your film]";
  const sig = [p.name || "[Your name]", [p.gradYear && "Class of " + p.gradYear, p.position].filter(Boolean).join(" · "),
    [p.school, p.club].filter(Boolean).join(" · "), p.email, p.phone].filter(Boolean).join("\n");
  return `Coach ${s.coach || "[Last name]"},\n\n${open} [Write one sentence of your own: feedback you got, a moment you remember, or what you took away from the session.]\n\n${jersey}${film}\n\n[Ask one question: what to work on next, which event they'll be at next, or whether you can visit campus.]\n\nThank you,\n${sig}`;
}
const brackets = (t) => (String(t).match(/\[[^\]]+\]/g) || []);

/* ============================================================ */
export default function App() {
  const saved = useMemo(() => store.get(), []);
  const [profile, setProfile] = useState(saved?.profile || blankProfile);
  const [events, setEvents] = useState(saved?.events || []);
  const [tab, setTab] = useState("events");
  const [openId, setOpenId] = useState(null);
  const [view, setView] = useState(null); // stage override while an event is open
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState("");
  const [log, setLog] = useState({ school: "", session: "", note: "", talked: false, other: "" });
  const today = todayISO();

  useEffect(() => { if (!store.set({ profile, events })) setMsg("This browser is blocking saving. Your work will be lost when you close it."); }, [profile, events]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3800); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab, openId]);

  const ev = events.find((e) => e.id === openId) || null;
  const auto = ev ? stageOf(ev, today) : "before";
  const stage = view || auto;
  const up = (patch) => setEvents((p) => p.map((e) => e.id === openId ? { ...e, ...patch } : e));
  const upSchool = (sid, patch) => setEvents((p) => p.map((e) => e.id === openId ? { ...e, schools: e.schools.map((s) => s.id === sid ? { ...s, ...patch } : s) } : e));

  const copyText = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); setMsg(ok); return true; }
    catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); return false; }
  };

  /* ---------- summary across events ---------- */
  const summary = useMemo(() => {
    let ready = 0, prep = 0, due = 0;
    events.forEach((e) => {
      const st = stageOf(e, today);
      if (st === "before" && e.start) { projected(e).score >= 75 && e.registered ? ready++ : prep++; }
      if (st === "after") { const dl = deadline(e); if (dl && new Date() <= new Date(dl.getTime() + 5 * 864e5)) due += realized(e).toFollow.filter((s) => !s.sent).length; }
    });
    return { ready, prep, due };
  }, [events, today]);

  /* ---------- dashboard rows ---------- */
  const logRows = (e) => {
    const rows = [];
    e.sightings.forEach((x) => {
      if (x.copied) return;
      const s = e.schools.find((y) => y.id === x.schoolId);
      rows.push({ kind: "sight", id: x.id, cells: [sheetDate(x.date), s?.name || "", s?.coach ? "Coach " + s.coach : "", "In person", `Watched me at ${e.name}`, "Received", "Other", "", "", [x.session, x.note].filter(Boolean).join(": ")] });
    });
    e.schools.forEach((s) => {
      if (!s.sent || s.copiedSent) return;
      rows.push({ kind: "sent", id: s.id, cells: [sheetDate(s.sent), s.name, s.coach ? "Coach " + s.coach : "", "Email", subjectFor(e, profile), "Sent", "Email", sheetDate(addDays(s.sent, 14)), "", `Follow-up after ${e.name}`] });
    });
    return rows;
  };
  const copyLog = async (e) => {
    const rows = logRows(e);
    if (!rows.length) return;
    const ok = await copyText(rows.map((r) => r.cells.map(clean).join("\t")).join("\n"),
      `${rows.length} row${rows.length === 1 ? "" : "s"} copied. In the Coach Log, click column B of the next empty row and paste.`);
    if (ok) setEvents((p) => p.map((x) => x.id !== e.id ? x : {
      ...x,
      sightings: x.sightings.map((y) => rows.find((r) => r.kind === "sight" && r.id === y.id) ? { ...y, copied: true } : y),
      schools: x.schools.map((y) => rows.find((r) => r.kind === "sent" && r.id === y.id) ? { ...y, copiedSent: true } : y),
    }));
  };
  const copyCal = async (e) => {
    const t = TYPES.find((x) => x.v === e.type);
    const pr = projected(e);
    const names = e.schools.filter((s) => s.name.trim()).map((s) => s.name.trim()).join(", ");
    const cells = [sheetDate(e.start), e.name, t?.kind || "Other", e.type === "id1" ? e.host : "", e.location,
      `Event score ${pr.score}/100${names ? " · Schools: " + names : ""}`];
    const ok = await copyText(cells.map(clean).join("\t"), "Event copied. In the Calendar, click column B (Date) of the next empty row and paste.");
    if (ok) setEvents((p) => p.map((x) => x.id === e.id ? { ...x, calCopied: true } : x));
  };

  /* ---------- sideline log ---------- */
  const saveSighting = () => {
    if (!ev) return;
    let sid = log.school;
    let schools = ev.schools;
    if (sid === "__other") {
      const nm = log.other.trim(); if (!nm) return;
      const ex = schools.find((s) => s.name.trim().toLowerCase() === nm.toLowerCase());
      if (ex) sid = ex.id; else { const ns = { ...blankSchool(nm), onList: false, attending: "confirmed" }; schools = [...schools, ns]; sid = ns.id; }
    }
    if (!sid || (!log.session && !log.note.trim())) return;
    const x = { id: uid("x"), schoolId: sid, session: log.session, note: log.note.trim(), talked: log.talked || log.session === "Talked with me",
      date: today, time: new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }), copied: false };
    up({ schools, sightings: [x, ...ev.sightings] });
    setLog({ school: "", session: "", note: "", talked: false, other: "" });
    setMsg("Logged. It will be in your follow-up draft after the event.");
  };

  const addEvent = () => { const e = blankEvent(); setEvents((p) => [e, ...p]); setOpenId(e.id); setView(null); };
  const del = (id) => {
    if (confirm !== "del" + id) { setConfirm("del" + id); setTimeout(() => setConfirm(""), 4000); return; }
    setEvents((p) => p.filter((e) => e.id !== id)); setOpenId(null); setConfirm(""); setMsg("Event deleted.");
  };

  const profDone = ["name", "gradYear", "sport", "position", "email", "film"].filter((k) => profile[k].trim()).length;
  const sorted = [...events].sort((a, b) => {
    const r = { day: 0, after: 1, before: 2 };
    const sa = stageOf(a, today), sb = stageOf(b, today);
    if (r[sa] !== r[sb]) return r[sa] - r[sb];
    return sa === "after" ? (b.start || "").localeCompare(a.start || "") : (a.start || "9").localeCompare(b.start || "9");
  });

  const Opt = ({ list, value, onChange, label }) => (
    <select className="sel" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {list.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
  const Tick = ({ on, set, children, sub }) => (
    <label className="tick">
      <input type="checkbox" checked={!!on} onChange={(e) => set(e.target.checked)} />
      <span><span className="tickl">{children}</span>{sub && <span className="hint" style={{ display: "block", margin: "2px 0 0" }}>{sub}</span>}</span>
    </label>
  );
  const Bar = ({ v, max = 100, c = NAVY }) => (
    <div className="track"><div style={{ width: `${Math.max(0, Math.min(100, (v / max) * 100))}%`, background: c }} /></div>
  );
  const StagePill = ({ st }) => {
    const m = { before: ["Before", NAVY2, "#E6ECF5"], day: ["Event day", "#fff", GOLD], after: ["After", GREEN, "#E3F1EA"] }[st];
    return <span className="pill" style={{ color: m[1], background: m[2] }}>{m[0]}</span>;
  };

  /* ============================================================ */
  return (
    <div className="ce">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .ce{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .ce *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:760px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:25px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;line-height:1.25;font-weight:600;margin:0 0 6px;}
        h3.t{font-size:14px;font-weight:600;margin:22px 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:12px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .inp{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:80px;resize:vertical;line-height:1.5;}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.65;min-height:300px;}
        .row2{display:flex;gap:8px;} .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible,.mini:focus-visible,.chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};margin:22px 0 6px;text-transform:uppercase;}
        .pill{font-size:10px;font-weight:700;letter-spacing:.04em;padding:2px 8px;border-radius:10px;white-space:nowrap;}
        .ecard{display:block;width:100%;text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:13px 14px;margin-bottom:8px;cursor:pointer;color:${INK};}
        .ecard:hover{border-color:${GOLD};}
        .sel{width:100%;font-family:inherit;font-size:14px;padding:9px 10px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .tick{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #EDF0F5;cursor:pointer;}
        .tick:last-child{border-bottom:none;}
        .tick input{width:19px;height:19px;margin:1px 0 0;accent-color:${NAVY};flex:0 0 auto;}
        .tickl{font-size:13.5px;font-weight:500;}
        .track{height:8px;background:#E4E8EF;border-radius:4px;overflow:hidden;} .track>div{height:100%;border-radius:4px;transition:width .3s;}
        .score{display:flex;gap:14px;align-items:center;}
        .big{font-family:'IBM Plex Serif',Georgia,serif;font-size:40px;font-weight:700;line-height:1;min-width:76px;}
        .seg{display:flex;border:1px solid ${LINE};border-radius:3px;overflow:hidden;margin:0 0 16px;background:#fff;}
        .seg button{flex:1;font-family:inherit;font-size:12.5px;padding:9px 4px;border:none;background:#fff;color:${MUTE};cursor:pointer;border-right:1px solid ${LINE};}
        .seg button:last-child{border-right:none;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
        .chip{font-family:inherit;font-size:13px;padding:9px 12px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;}
        .chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
        .jersey{background:${NAVY};color:#fff;border-radius:4px;padding:16px;margin-bottom:12px;display:flex;gap:14px;align-items:center;}
        .jnum{font-family:'IBM Plex Serif',Georgia,serif;font-size:44px;font-weight:700;color:${GOLD_LT};line-height:1;}
        .count{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:13px 14px;margin-bottom:12px;}
        .sum{display:flex;gap:8px;margin:0 0 16px;}
        .sum>div{flex:1;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:11px 12px;}
        .sumn{font-family:'IBM Plex Serif',Georgia,serif;font-size:24px;font-weight:700;line-height:1.1;}
        .suml{font-size:11.5px;color:${MUTE};}
        .warn{font-size:12px;color:${FLAG};font-weight:600;margin:4px 0 8px;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        a.lk{color:${NAVY2};}
        details summary{cursor:pointer;font-size:12.5px;font-weight:600;color:${NAVY2};}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;gap:0;} .big{font-size:34px;min-width:62px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level V · Step 10 Be Seen<br />ID Event Tracker</span>
        </div>
        <div className="tabs">
          {[["events", "Events"], ["profile", `My profile${profDone < 6 ? " " + profDone + "/6" : ""}`]].map(([v, t]) => (
            <button key={v} type="button" className="tb" onClick={() => { setTab(v); setOpenId(null); }}
              style={{ color: tab === v ? "#fff" : "#8FA3BF", borderBottomColor: tab === v ? GOLD : "transparent", fontWeight: tab === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ================= EVENT LIST ================= */}
        {tab === "events" && !ev && (
          <div>
            <h1 className="t">Make every camp and showcase count</h1>
            <p className="lead">Add an event once. Before it, the tracker scores whether it's worth your money and what would make you ready. On the day, it keeps your goals and a quick log of which coaches watched. Afterward, it builds your follow-ups and shows what the event returned.</p>
            {events.length > 0 && (
              <div className="sum">
                <div><div className="sumn" style={{ color: GREEN }}>{summary.ready}</div><div className="suml">upcoming and ready</div></div>
                <div><div className="sumn" style={{ color: AMBER }}>{summary.prep}</div><div className="suml">upcoming, need prep</div></div>
                <div><div className="sumn" style={{ color: summary.due ? FLAG : INK }}>{summary.due}</div><div className="suml">follow-ups due</div></div>
              </div>
            )}
            {profDone < 4 && (
              <div className="count">
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 4px" }}>Fill in My profile first</p>
                <p className="hint" style={{ margin: "0 0 8px" }}>Your follow-up emails use it, so you won't type your details again.</p>
                <button type="button" className="mini" onClick={() => setTab("profile")}>Open My profile</button>
              </div>
            )}
            <button type="button" className="btn" style={{ width: "100%", marginBottom: 14 }} onClick={addEvent}>Add an event</button>
            {sorted.map((e) => {
              const st = stageOf(e, today); const pr = projected(e); const re = st === "after" ? realized(e) : null;
              const pend = re ? re.toFollow.filter((s) => !s.sent).length : 0;
              return (
                <button key={e.id} type="button" className="ecard" onClick={() => { setOpenId(e.id); setView(null); }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: "0 0 3px", fontSize: 14.5, fontWeight: 600 }}>{e.name || "Untitled event"}</p>
                      <p className="hint" style={{ margin: 0 }}>{e.start ? fmt(e.start) : "No date yet"}{e.location ? " · " + e.location : ""}</p>
                    </div>
                    <StagePill st={st} />
                  </div>
                  <div style={{ display: "flex", gap: 14, marginTop: 9, fontSize: 12, color: MUTE, flexWrap: "wrap" }}>
                    <span>Event score <b style={{ color: pr.band.c }}>{pr.score}</b></span>
                    {re && <span>Return <b style={{ color: re.band.c }}>{re.band.t}</b></span>}
                    {st === "day" && <span style={{ color: GOLD, fontWeight: 600 }}>Today: open sideline mode</span>}
                    {pend > 0 && <span style={{ color: FLAG, fontWeight: 600 }}>{pend} follow-up{pend === 1 ? "" : "s"} to send</span>}
                  </div>
                </button>
              );
            })}
            {!events.length && <p className="n">No events yet. Start with the next camp, showcase or tournament you're considering, even if you haven't decided to go.</p>}
            <p className="hint" style={{ marginTop: 18 }}>Everything saves on this device only. Nothing is sent anywhere.</p>
          </div>
        )}

        {/* ================= EVENT ================= */}
        {tab === "events" && ev && (() => {
          const pr = projected(ev);
          const typeLabel = TYPES.find((t) => t.v === ev.type)?.label;
          return (
            <div>
              <button type="button" className="mini" style={{ marginBottom: 14 }} onClick={() => setOpenId(null)}>← All events</button>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <h1 className="t" style={{ marginBottom: 4 }}>{ev.name || "New event"}</h1>
                <StagePill st={auto} />
              </div>
              <p className="hint" style={{ margin: "0 0 14px" }}>{[typeLabel, ev.start && fmt(ev.start) + (ev.end && ev.end > ev.start ? " to " + fmt(ev.end) : ""), ev.location].filter(Boolean).join(" · ")}</p>

              <div className="seg" role="tablist">
                {[["before", "Before"], ["day", "Event day"], ["after", "After"]].map(([v, t]) => (
                  <button key={v} type="button" role="tab" aria-selected={stage === v} onClick={() => setView(v === auto ? null : v)}
                    style={stage === v ? { background: NAVY, color: "#fff", fontWeight: 600 } : null}>{t}{v === auto ? " · now" : ""}</button>
                ))}
              </div>
              {view && view !== auto && <p className="hint" style={{ margin: "-8px 0 14px" }}>You're previewing this stage. The tracker switches by itself on the event date. <button type="button" className="mini" onClick={() => setView(null)}>Back to now</button></p>}

              {/* ---------- BEFORE ---------- */}
              {stage === "before" && (
                <div>
                  <div className="card">
                    <div className="score">
                      <div className="big" style={{ color: pr.band.c }}>{pr.score}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 700, color: pr.band.c }}>{pr.band.t}</p>
                        <p className="hint" style={{ margin: "0 0 7px" }}>Event score out of 100. It rises as you prepare.</p>
                        <Bar v={pr.score} c={pr.band.c} />
                      </div>
                    </div>
                    {pr.raise.length > 0 && (
                      <div style={{ marginTop: 12 }}>
                        <p style={{ fontSize: 12.5, fontWeight: 600, margin: "0 0 4px" }}>What would raise it</p>
                        {pr.raise.map((r) => <p key={r.k} className="hint" style={{ margin: "0 0 3px" }}>· {r.raise} <span style={{ color: INK }}>(+{r.max - r.pts} possible)</span></p>)}
                      </div>
                    )}
                    <details style={{ marginTop: 10 }}>
                      <summary>How the score works</summary>
                      {pr.parts.map((p) => (
                        <div key={p.k} style={{ margin: "9px 0" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}><span>{p.label}</span><b>{p.pts}/{p.max}</b></div>
                          <Bar v={p.pts} max={p.max} c={NAVY2} />
                        </div>
                      ))}
                      <p className="hint" style={{ marginTop: 8 }}>The best events have coaches from schools on your list who know you're coming, and the cost is spread across several of those schools. An expensive showcase with no coach expecting you is mostly a weekend of play. The score is a guide, not a verdict: talk it through with your family and your coach.</p>
                    </details>
                  </div>

                  <p className="secn">The event</p>
                  <div className="card">
                    <div className="fd"><label className="lb" htmlFor="en">Event name</label><input id="en" className="inp" value={ev.name} onChange={(e) => up({ name: e.target.value })} placeholder="e.g. Mount St. Mary's Winter ID Camp" /></div>
                    <div className="fd"><label className="lb" htmlFor="et">Type</label>
                      <select id="et" className="sel" value={ev.type} onChange={(e) => up({ type: e.target.value })}>{TYPES.map((t) => <option key={t.v} value={t.v}>{t.label}</option>)}</select></div>
                    {ev.type === "id1" && <div className="fd"><label className="lb" htmlFor="eh">Host college</label><input id="eh" className="inp" value={ev.host} onChange={(e) => up({ host: e.target.value })} /><p className="hint" style={{ marginTop: 4 }}>Add the host to "Schools that will be there" below too.</p></div>}
                    <div className="row2">
                      <div className="fd"><label className="lb" htmlFor="es">Start date</label><input id="es" type="date" className="inp" value={ev.start} onChange={(e) => up({ start: e.target.value })} /></div>
                      <div className="fd"><label className="lb" htmlFor="ee">End date <span className="hint">(if more than one day)</span></label><input id="ee" type="date" className="inp" value={ev.end} min={ev.start} onChange={(e) => up({ end: e.target.value })} /></div>
                    </div>
                    <div className="fd"><label className="lb" htmlFor="el">Location</label><input id="el" className="inp" value={ev.location} onChange={(e) => up({ location: e.target.value })} /></div>
                    <div className="row2">
                      <div className="fd"><label className="lb" htmlFor="er">Registration cost ($)</label><input id="er" className="inp" inputMode="decimal" value={ev.reg} onChange={(e) => up({ reg: e.target.value.replace(/[^\d.]/g, "") })} /></div>
                      <div className="fd"><label className="lb" htmlFor="ev">Travel, hotel and food ($)</label><input id="ev" className="inp" inputMode="decimal" value={ev.travel} onChange={(e) => up({ travel: e.target.value.replace(/[^\d.]/g, "") })} /></div>
                    </div>
                    {pr.cost > 0 && <p className="hint" style={{ margin: 0 }}>Total ${Math.round(pr.cost).toLocaleString()}{pr.there ? ` · about $${Math.round(pr.cost / pr.there).toLocaleString()} for each school on your list that will be there` : " · no school on your list is confirmed yet"}.</p>}
                  </div>

                  <p className="secn">Schools that will be there</p>
                  <p className="n">List the colleges whose coaches will attend or work the event. Check the event's coach list, or ask the coaches you're in touch with.</p>
                  {ev.schools.map((s) => (
                    <div key={s.id} className="card">
                      <div className="fd"><label className="lb">School</label><input className="inp" value={s.name} onChange={(e) => upSchool(s.id, { name: e.target.value })} placeholder="Use the same name as on your college list" /></div>
                      <div className="row2">
                        <div className="fd"><label className="lb">Coach last name</label><input className="inp" value={s.coach} onChange={(e) => upSchool(s.id, { coach: e.target.value })} /></div>
                        <div className="fd"><label className="lb">Coach email</label><input className="inp" type="email" value={s.email} onChange={(e) => upSchool(s.id, { email: e.target.value })} /></div>
                      </div>
                      <div className="fd"><label className="lb">Will their coaches be there?</label><Opt label="Attending" list={ATTEND} value={s.attending} onChange={(v) => upSchool(s.id, { attending: v })} /></div>
                      <Tick on={s.onList} set={(v) => upSchool(s.id, { onList: v })}>This school is on my college list</Tick>
                      <Tick on={s.contacted} set={(v) => upSchool(s.id, { contacted: v })}>I emailed this coach before the event</Tick>
                      <Tick on={s.replied} set={(v) => upSchool(s.id, { replied: v })}>The coach replied or invited me</Tick>
                      <div style={{ textAlign: "right", marginTop: 8 }}>
                        <button type="button" className="mini" onClick={() => {
                          if (confirm !== "s" + s.id) { setConfirm("s" + s.id); setTimeout(() => setConfirm(""), 4000); return; }
                          up({ schools: ev.schools.filter((x) => x.id !== s.id), sightings: ev.sightings.filter((x) => x.schoolId !== s.id) }); setConfirm("");
                        }}>{confirm === "s" + s.id ? "Tap again to remove" : "Remove school"}</button>
                      </div>
                    </div>
                  ))}
                  <button type="button" className="btn gh" style={{ width: "100%" }} onClick={() => up({ schools: [...ev.schools, blankSchool(ev.type === "id1" && !ev.schools.length ? ev.host : "")] })}>Add a school</button>

                  <p className="secn">How the event is run</p>
                  <div className="card">
                    <div className="fd"><label className="lb">Who runs the sessions?</label><Opt label="Run by" list={RUNBY} value={ev.runBy} onChange={(v) => up({ runBy: v })} /></div>
                    <div className="fd"><label className="lb">How many athletes?</label><Opt label="Size" list={SIZE} value={ev.size} onChange={(v) => up({ size: v })} /></div>
                    <div className="fd" style={{ marginBottom: 0 }}><label className="lb">How is play set up?</label><Opt label="Format" list={FORMAT} value={ev.format} onChange={(v) => up({ format: v })} /></div>
                  </div>

                  <p className="secn">Get ready</p>
                  <div className="card">
                    <Tick on={ev.registered} set={(v) => up({ registered: v })} sub="Registered and paid, or a spot held for you.">Lock in your spot</Tick>
                    <Tick on={ev.profileSent} set={(v) => up({ profileSent: v })} sub="Profile, schedule and film link to the coaches you emailed.">I sent my profile and film</Tick>
                    <Tick on={ev.travelPlanned} set={(v) => up({ travelPlanned: v })} sub="Travel, check-in time, gear, water and food.">Travel and gear planned</Tick>
                    <div className="row2" style={{ marginTop: 10 }}>
                      <div className="fd"><label className="lb" htmlFor="jc">Jersey color</label><input id="jc" className="inp" value={ev.jerseyColor} onChange={(e) => up({ jerseyColor: e.target.value })} placeholder="e.g. Navy" /></div>
                      <div className="fd"><label className="lb" htmlFor="jn">Number</label><input id="jn" className="inp" value={ev.jerseyNum} onChange={(e) => up({ jerseyNum: e.target.value.slice(0, 4) })} placeholder="e.g. 14" /></div>
                    </div>
                    <Tick on={ev.jerseyShared} set={(v) => up({ jerseyShared: v })} sub="Coaches find you by number. Put it in your pre-event email.">I told coaches my jersey color and number</Tick>
                  </div>
                  <p className="secn">Your goals for the day</p>
                  <p className="n">Two or three things you control, such as: win my first three individual battles, talk to two coaches, be first in every drill line.</p>
                  {ev.goals.map((g, i) => (
                    <div key={i} className="fd"><input className="inp" aria-label={`Goal ${i + 1}`} value={g} placeholder={`Goal ${i + 1}${i === 2 ? " (optional)" : ""}`}
                      onChange={(e) => { const goals = [...ev.goals]; goals[i] = e.target.value; up({ goals }); }} /></div>
                  ))}
                  <button type="button" className="btn gh" style={{ width: "100%", marginTop: 6 }} disabled={!ev.start || !ev.name.trim()} onClick={() => copyCal(ev)}>
                    {ev.calCopied ? "Copied · copy the Calendar row again" : "Copy the Calendar row for my dashboard"}</button>
                  {(!ev.start || !ev.name.trim()) && <p className="hint" style={{ marginTop: 6 }}>Add a name and a date to copy it to your Calendar.</p>}
                </div>
              )}

              {/* ---------- EVENT DAY ---------- */}
              {stage === "day" && (
                <div>
                  {(ev.jerseyNum || ev.jerseyColor) ? (
                    <div className="jersey">
                      <div className="jnum">#{ev.jerseyNum || "?"}</div>
                      <div><p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{ev.jerseyColor || "Jersey color not set"}</p>
                        <p style={{ margin: "2px 0 0", fontSize: 12, color: "#A9B8CE" }}>This is what you told coaches to look for.</p></div>
                    </div>
                  ) : <p className="warn">You didn't save a jersey color and number. Tell coaches at check-in.</p>}

                  <p className="secn" style={{ marginTop: 6 }}>Your goals</p>
                  <div className="card">
                    {ev.goals.filter((g) => g.trim()).length === 0 && <p className="hint" style={{ margin: 0 }}>No goals set. Pick two right now: effort, communication and one skill.</p>}
                    {ev.goals.map((g, i) => g.trim() && (
                      <Tick key={i} on={ev.goalsDone[i]} set={(v) => { const goalsDone = [...ev.goalsDone]; goalsDone[i] = v; up({ goalsDone }); }}>{g}</Tick>
                    ))}
                  </div>

                  <p className="secn">Log a coach who watched</p>
                  <div className="card">
                    <p className="lb">Which school?</p>
                    <div className="chips">
                      {ev.schools.filter((s) => s.name.trim()).map((s) => (
                        <button key={s.id} type="button" className={"chip" + (log.school === s.id ? " on" : "")} onClick={() => setLog({ ...log, school: s.id })}>{s.name}</button>
                      ))}
                      <button type="button" className={"chip" + (log.school === "__other" ? " on" : "")} onClick={() => setLog({ ...log, school: "__other" })}>Another school</button>
                    </div>
                    {log.school === "__other" && <div className="fd"><input className="inp" aria-label="School name" placeholder="School name" value={log.other} onChange={(e) => setLog({ ...log, other: e.target.value })} /></div>}
                    <p className="lb">When?</p>
                    <div className="chips">
                      {SESSIONS.map((x) => <button key={x} type="button" className={"chip" + (log.session === x ? " on" : "")} onClick={() => setLog({ ...log, session: log.session === x ? "" : x })}>{x}</button>)}
                    </div>
                    <div className="fd"><input className="inp" aria-label="Quick note" placeholder="One line: e.g. watched our 11v11, liked my distribution" value={log.note} onChange={(e) => setLog({ ...log, note: e.target.value })} />
                      <p className="hint" style={{ marginTop: 4 }}>Tap the microphone on your keyboard to say it instead of typing.</p></div>
                    <button type="button" className="btn" style={{ width: "100%" }} disabled={!log.school || (log.school === "__other" && !log.other.trim()) || (!log.session && !log.note.trim())} onClick={saveSighting}>Save</button>
                  </div>
                  {ev.sightings.length > 0 && (
                    <div className="card">
                      {ev.sightings.map((x) => {
                        const s = ev.schools.find((y) => y.id === x.schoolId);
                        return (
                          <div key={x.id} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid #EDF0F5" }}>
                            <div style={{ flex: 1, fontSize: 13 }}><b>{s?.name}</b> · {x.session || "Note"} <span className="hint">{x.time}</span>{x.note && <div className="hint" style={{ margin: "2px 0 0" }}>{x.note}</div>}</div>
                            <button type="button" className="mini" onClick={() => up({ sightings: ev.sightings.filter((y) => y.id !== x.id) })}>Delete</button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <p className="hint">Depending on your grade and sport, a coach may not be allowed to talk with you yet. Watching you is still evaluating you. Your rules are on My Sport Landscape in your dashboard.</p>
                </div>
              )}

              {/* ---------- AFTER ---------- */}
              {stage === "after" && (() => {
                const re = realized(ev); const dl = deadline(ev);
                const hrs = dl ? Math.round((dl.getTime() - Date.now()) / 36e5) : null;
                const list = ev.schools.filter((s) => s.name.trim() && (s.onList || ev.sightings.some((x) => x.schoolId === s.id)));
                const rest = ev.schools.filter((s) => s.name.trim() && !list.includes(s));
                const pending = logRows(ev).length;
                return (
                  <div>
                    {auto !== "after" ? <p className="hint">This stage opens after {fmt(endOf(ev)) || "the event"}. You can draft now, but send after the event.</p> : (
                      <div className="count">
                        {hrs !== null && hrs > 0 ? (
                          <><p style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 700 }}>{hrs} hour{hrs === 1 ? "" : "s"} left for on-time follow-ups</p>
                            <p className="hint" style={{ margin: 0 }}>Send by {dl.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}. Coaches remember the athletes who write while the event is fresh.</p></>
                        ) : (
                          <><p style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 700 }}>The 48-hour window has passed</p>
                            <p className="hint" style={{ margin: 0 }}>Still send any follow-up you haven't. Late is far better than never.</p></>
                        )}
                      </div>
                    )}

                    <p className="secn">Follow-ups</p>
                    {list.length === 0 && <p className="n">No schools to follow up with yet. Add schools on the Before stage, or log coaches who watched.</p>}
                    {list.map((s) => {
                      const seen = ev.sightings.filter((x) => x.schoolId === s.id);
                      const text = s.draft || draftFor(ev, s, profile);
                      const left = brackets(text);
                      const subj = subjectFor(ev, profile);
                      return (
                        <div key={s.id} className="card">
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
                            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{s.name}{s.coach ? " · Coach " + s.coach : ""}</p>
                            {s.sent ? <span className="pill" style={{ color: GREEN, background: "#E3F1EA" }}>Sent {fmt(s.sent).replace(/^\w+,\s*/, "")}</span> : <span className="pill" style={{ color: FLAG, background: "#F6E7E7" }}>To send</span>}
                          </div>
                          <p className="hint" style={{ margin: "4px 0 8px" }}>{seen.length ? "Your notes: " + seen.map((x) => [x.session, x.note].filter(Boolean).join(", ")).join(" · ") : "You didn't log this school watching you. Thank them for working the event."}</p>
                          <p className="lb">Subject</p>
                          <p style={{ fontSize: 13, margin: "0 0 9px", wordBreak: "break-word" }}>{subj}</p>
                          <textarea className="inp ta mono" aria-label={`Follow-up to ${s.name}`} value={text} onChange={(e) => upSchool(s.id, { draft: e.target.value })} />
                          {left.length > 0 ? <p className="warn">Replace {left.length} bracketed part{left.length === 1 ? "" : "s"} with your own words before sending.</p>
                            : <p className="hint" style={{ color: GREEN, fontWeight: 600, margin: "4px 0 8px" }}>Ready to send.</p>}
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                            <button type="button" className="mini" disabled={left.length > 0} onClick={() => copyText(`${subj}\n\n${text}`, "Subject and email copied. Paste into your email.")}>Copy email</button>
                            {s.email && left.length === 0 && <a className="mini" style={{ textDecoration: "none" }} href={`mailto:${s.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text)}`}>Open in my email</a>}
                            <button type="button" className="mini" onClick={() => upSchool(s.id, { draft: "" })}>Rebuild draft</button>
                          </div>
                          <Tick on={!!s.sent} set={(v) => upSchool(s.id, { sent: v ? today : "", copiedSent: false })}>I sent it</Tick>
                          {s.sent && <div className="fd" style={{ marginTop: 8, marginBottom: 0 }}><label className="lb">Did the coach respond?</label><Opt label="Reply" list={REPLY} value={s.reply} onChange={(v) => upSchool(s.id, { reply: v })} /></div>}
                        </div>
                      );
                    })}
                    {rest.length > 0 && <p className="hint">Not in your follow-ups: {rest.map((s) => s.name).join(", ")}. They aren't on your college list and you didn't log them watching. Check the box on the Before stage if you want to write to them.</p>}

                    <p className="secn">What this event returned</p>
                    <div className="card">
                      <div className="row2" style={{ alignItems: "stretch" }}>
                        <div style={{ marginBottom: 8 }}>
                          <p className="hint" style={{ margin: "0 0 2px" }}>Before: event score</p>
                          <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: pr.band.c }}>{pr.score} <span style={{ fontSize: 12.5 }}>{pr.band.t}</span></p>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <p className="hint" style={{ margin: "0 0 2px" }}>After: what it returned</p>
                          <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: re.band.c }}>{re.score} <span style={{ fontSize: 12.5 }}>{re.band.t}</span></p>
                        </div>
                      </div>
                      {re.parts.map(([l, v, m]) => (
                        <div key={l} style={{ margin: "8px 0" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}><span>{l}</span><b>{v}/{m}</b></div>
                          <Bar v={v} max={m} c={NAVY2} />
                        </div>
                      ))}
                      <p className="hint" style={{ marginTop: 10 }}>{pr.score >= 75 && re.score < 30 ? "You prepared well and it didn't return much yet. Replies can take a couple of weeks. If it stays low, note what was missing so you choose differently next time."
                        : pr.score < 50 && re.score >= 60 ? "It returned more than the score expected. Note what made it work."
                          : "Compare the two scores across your events: the ones you prepared for and followed up on are usually the ones that pay off."}</p>
                    </div>

                    <p className="secn">Look back</p>
                    <div className="card">
                      <div className="fd"><label className="lb">Would you go to this event again?</label>
                        <div className="chips">{["Yes", "Maybe", "No"].map((x) => <button key={x} type="button" className={"chip" + (ev.again === x ? " on" : "")} onClick={() => up({ again: ev.again === x ? "" : x })}>{x}</button>)}</div></div>
                      <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="lr">What did you learn, about your game or about events like this?</label>
                        <textarea id="lr" className="inp ta" value={ev.learned} onChange={(e) => up({ learned: e.target.value })} /></div>
                    </div>

                    <p className="secn">Your dashboard</p>
                    <div className="card">
                      <p className="hint" style={{ margin: "0 0 8px" }}>Copy the coaches who watched you and the follow-ups you sent into your Coach Communication Log. That also ticks the email and reply steps on your Recruiting Checklist.</p>
                      <button type="button" className="btn" style={{ width: "100%" }} disabled={!pending} onClick={() => copyLog(ev)}>{pending ? `Copy ${pending} new row${pending === 1 ? "" : "s"} for the Coach Log` : "Nothing new to copy"}</button>
                      <p className="hint" style={{ margin: "8px 0 0" }}>In the Coach Log, click column B (Date) of the next empty row, then paste. The school name has to match your College List exactly.</p>
                    </div>
                  </div>
                );
              })()}

              <div style={{ textAlign: "center", marginTop: 26 }}>
                <button type="button" className="mini" onClick={() => del(ev.id)}>{confirm === "del" + ev.id ? "Tap again to delete this event" : "Delete event"}</button>
              </div>
            </div>
          );
        })()}

        {/* ================= PROFILE ================= */}
        {tab === "profile" && (
          <div>
            <h1 className="t">My profile</h1>
            <p className="lead">Your follow-up emails use these details. Fill them in once.</p>
            <div className="card">
              {[["name", "Name"], ["gradYear", "Graduation year"], ["sport", "Sport"], ["position", "Position or event"], ["school", "High school"], ["club", "Club or travel team"], ["email", "Email"], ["phone", "Phone"], ["film", "Film link"]].map(([k, l]) => (
                <div key={k} className="fd"><label className="lb" htmlFor={"p" + k}>{l}</label>
                  <input id={"p" + k} className="inp" value={profile[k]} type={k === "email" ? "email" : k === "phone" ? "tel" : k === "film" ? "url" : "text"}
                    onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} /></div>
              ))}
            </div>
            <p className="hint">Saved on this device only.</p>
            <button type="button" className="mini" style={{ marginTop: 14 }} onClick={() => {
              if (confirm !== "reset") { setConfirm("reset"); setTimeout(() => setConfirm(""), 4000); return; }
              setProfile(blankProfile); setEvents([]); setConfirm(""); setMsg("Everything cleared.");
            }}>{confirm === "reset" ? "Tap again to clear all events and your profile" : "Clear everything"}</button>
          </div>
        )}
      </div>

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}

export { projected, realized, stageOf, draftFor, subjectFor, deadline };
