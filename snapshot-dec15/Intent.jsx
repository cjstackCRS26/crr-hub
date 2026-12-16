import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level I · Launch · Step 1 Own the Process
   Intent to Play: the student's commitment to pursue college athletics.

   Two jobs, kept apart:
     1. Commit   · every student declares, signs and keeps it (milestone CRR-L1-S01-M1).
     2. Share    · optional; who receives it depends on the setting
                   (family, school, club). This tool never sends or collects anything.

   Platform contract (for the future CRR platform):
     · Saves on this device under crs:intent:v1.
     · Shares the student basics with other CRR tools under crs:profile:v1
       (same key every tool reads, so a platform on one domain fills them once).
     · "Save a copy" exports a crr.record/v1 JSON envelope that a platform
       or another device can import.
     · A school or club configures it by link, not by account:
         ?org=Catoctin%20High%20School&type=school&form=https://forms.gle/...
       The tool shows a "Submit to <org>" step that opens the org's own form.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82", GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const STORE = "crs:intent:v1", PROFILE = "crs:profile:v1";
const TOOL = { id: "intent-to-play", name: "Intent to Play", version: "1.0.0" };
const FRAME = { level: 1, levelName: "Launch", step: 1, stepName: "Own the Process", code: "CRR-L1-S01", milestone: "CRR-L1-S01-M1", resource: "CRR-L1-S01-R3" };

const ls = {
  get(k) { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, o) { try { window.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } },
};
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmt = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" }) : "";
const sheetDate = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${+m}/${+d}/${y}`; };
const clean = (s) => String(s || "").replace(/[\t\n\r]+/g, " ").trim();
let SEQ = 0; const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);

/* ---------- options ---------- */
const SPORTS = ["Archery", "Badminton", "Baseball", "Basketball", "Beach Volleyball", "Bowling", "Cross Country", "Diving", "Equestrian", "Fencing", "Field Hockey", "Flag Football", "Football", "Golf", "Gymnastics", "Ice Hockey", "Lacrosse", "Rifle", "Rodeo", "Rowing", "Sailing", "Skiing", "Soccer", "Softball", "Squash", "Swimming", "Swimming and Diving", "Table Tennis", "Tennis", "Track and Field", "Track and Field and Cross Country", "Volleyball", "Water Polo", "Wrestling", "Other"];
const TEAMS = ["Women's / Girls'", "Men's / Boys'", "Co-ed"];
const LEVELS = [["d1", "NCAA Division I"], ["d2", "NCAA Division II"], ["d3", "NCAA Division III"], ["naia", "NAIA"], ["jc", "Junior college (NJCAA, CCCAA)"], ["open", "Not sure yet. I'm open."]];
const MATTERS = ["Academics and my major", "Playing time", "Level of competition", "Cost and aid", "Location", "Coach and team culture", "Campus life", "Size of school"];
const STARTS = [["new", "I'm just getting started."], ["some", "I've done some research."], ["contact", "I've already been in touch with college coaches."]];
const ROLES = ["Parent or guardian", "High school coach", "Club coach", "School counselor", "Athletic director", "Trainer or mentor", "Other"];
const OWN = [
  ["O", "Own the decisions", "This is my journey.", "I will make my own choices, say what I want, even “not sure yet,” and do my own forms and emails."],
  ["W", "Work the process", "Small things, every week.", "I will check my grades, finish my lesson actions and keep my Tracker up to date, every week."],
  ["N", "Navigate with your team", "I lead. They help.", "I will lead my process and ask my team for help and honest feedback."],
];
const SHARE_HOW = [["hand", "Handed a printed copy"], ["email", "Emailed the PDF"], ["form", "Submitted my school or club form"], ["talk", "Talked it through in person"]];

const blank = () => ({
  ctx: "", first: "", last: "", grad: "", school: "", sport: "", team: "", position: "", sport2: "",
  levels: [], matters: [], start: "", why: "", own: [false, false, false],
  team_: [{ id: uid("t"), role: "Parent or guardian", name: "" }],
  sSig: "", sDate: "", pSig: "", pRel: "Parent or guardian", pDate: "", signedOn: "",
  shared: [], history: [],
});

/* ---------- org link (school / club) ---------- */
const readOrg = () => {
  try {
    const q = new URLSearchParams(window.location.search);
    const org = clean(q.get("org")).slice(0, 80), type = q.get("type") === "club" ? "club" : (q.get("org") ? "school" : "");
    let form = (q.get("form") || "").trim();
    if (!/^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/|forms\.office\.com\/|forms\.microsoft\.com\/)/.test(form)) form = "";
    return org ? { org, type, form } : null;
  } catch (e) { return null; }
};

export default function App() {
  const ORG = useMemo(readOrg, []);
  const [d, setD] = useState(() => {
    const saved = ls.get(STORE); const prof = ls.get(PROFILE) || {};
    const base = saved ? { ...blank(), ...saved } : { ...blank(), first: prof.first || "", last: prof.last || "", grad: prof.grad || "", school: prof.school || "", sport: prof.sport || "", team: prof.team || "", position: prof.position || "" };
    if (ORG && !base.ctx) base.ctx = ORG.type;
    if (ORG && ORG.type === "school" && !base.school) base.school = ORG.org;
    return base;
  });
  const [tab, setTab] = useState(() => (ls.get(STORE)?.signedOn ? "share" : "intent"));
  const [msg, setMsg] = useState("");
  const [shareDraft, setShareDraft] = useState({ who: "", how: "hand", date: todayISO() });
  const [importText, setImportText] = useState("");

  useEffect(() => {
    if (!ls.set(STORE, d)) setMsg("This browser is blocking saving. Use “Save a copy” so you don’t lose your work.");
    const prof = ls.get(PROFILE) || {};
    ls.set(PROFILE, { ...prof, first: d.first, last: d.last, grad: d.grad, school: d.school, sport: d.sport, team: d.team, position: d.position, updated: todayISO() });
  }, [d]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 4000); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  const up = (patch) => setD((p) => ({ ...p, ...patch }));
  const toggle = (key, v, max) => setD((p) => {
    const has = p[key].includes(v);
    if (v === "open" && !has) return { ...p, [key]: ["open"] };
    let next = has ? p[key].filter((x) => x !== v) : [...p[key].filter((x) => x !== "open"), v];
    if (max && next.length > max) return p;
    return { ...p, [key]: next };
  });

  /* ---------- readiness ---------- */
  const name = [d.first, d.last].filter(Boolean).join(" ");
  const teamNamed = d.team_.filter((t) => clean(t.name));
  const parts = [
    ["About you", !!(d.first && d.grad && d.sport)],
    ["Your intent", d.levels.length > 0 && !!d.start],
    ["Your why", clean(d.why).length >= 12],
    ["O.W.N. it", d.own.every(Boolean)],
    ["Your team", teamNamed.length > 0],
  ];
  const ready = parts.every((x) => x[1]);
  const signed = !!d.signedOn;
  const sigOK = ready && clean(d.sSig).length >= 3;

  const sign = () => {
    if (!sigOK) return;
    const on = todayISO();
    setD((p) => ({ ...p, signedOn: on, sDate: on, pDate: clean(p.pSig) ? on : "", history: [...p.history, { on, levels: p.levels, sport: p.sport, grad: p.grad }] }));
    setTab("share"); setMsg("Signed. Step 1’s first milestone is complete.");
  };
  const reopen = () => { up({ signedOn: "" }); setTab("intent"); setMsg("Make your changes, then sign again."); };

  const copyText = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); setMsg(ok); return true; }
    catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); return false; }
  };
  const levelText = d.levels.map((v) => LEVELS.find((x) => x[0] === v)?.[1]).filter(Boolean).join(", ");
  const sportText = [d.team && d.team !== "Co-ed" ? d.team : "", d.sport].filter(Boolean).join(" ") + (d.position ? ` (${d.position})` : "");

  /* ---------- outputs ---------- */
  const record = () => ({
    schema: "crr.record/v1", tool: TOOL, framework: FRAME, exportedAt: new Date().toISOString(),
    student: { first: d.first, last: d.last, grad: d.grad, school: d.school, sport: d.sport, team: d.team, position: d.position },
    status: { complete: signed, signedOn: d.signedOn || null, parentSigned: !!clean(d.pSig), shared: d.shared.map(({ who, how, date }) => ({ who, how, date })) },
    data: { context: d.ctx, org: ORG ? ORG.org : null, sport2: d.sport2, levels: d.levels, matters: d.matters, start: d.start, why: d.why, own: d.own, team: teamNamed.map(({ role, name }) => ({ role, name })), studentSignature: d.sSig, parentSignature: d.pSig, parentRelationship: d.pRel, history: d.history },
  });
  const dashRow = () => [FRAME.milestone, "Intent to Play", signed ? "Complete" : "In progress", sheetDate(d.signedOn), d.shared.length ? "Shared with " + d.shared.map((s) => s.who).join(", ") : "Not shared yet"].map(clean).join("\t");
  const answersText = () => [
    `Intent to Play · ${name}`, `Graduation year: ${d.grad}`, d.school ? `School: ${d.school}` : "", `Sport: ${sportText}`, d.sport2 ? `Second sport: ${d.sport2}` : "",
    `Levels I'm open to: ${levelText}`, d.matters.length ? `What matters most: ${d.matters.join(", ")}` : "", `Where I am now: ${STARTS.find((x) => x[0] === d.start)?.[1] || ""}`,
    `Why I want to play in college: ${clean(d.why)}`, `My team: ${teamNamed.map((t) => `${t.name} (${t.role})`).join("; ")}`,
    `Signed: ${d.sSig} on ${fmt(d.signedOn)}${clean(d.pSig) ? `; ${d.pSig}, ${d.pRel.toLowerCase()}` : ""}`,
  ].filter(Boolean).join("\n");
  const download = () => {
    try {
      const blob = new Blob([JSON.stringify(record(), null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `intent-to-play-${(d.first || "student").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${todayISO()}.json`;
      document.body.appendChild(a); a.click(); a.remove(); setMsg("Saved a copy to your downloads.");
    } catch (e) { setMsg("Downloads are blocked here. Use “Copy record” instead."); }
  };
  const doImport = () => {
    try {
      const r = JSON.parse(importText);
      if (r.schema !== "crr.record/v1" || r.tool?.id !== TOOL.id) throw new Error("x");
      const s = r.student || {}, x = r.data || {}, st = r.status || {};
      setD({ ...blank(), ctx: x.context || "", first: s.first || "", last: s.last || "", grad: s.grad || "", school: s.school || "", sport: s.sport || "", team: s.team || "", position: s.position || "", sport2: x.sport2 || "",
        levels: x.levels || [], matters: x.matters || [], start: x.start || "", why: x.why || "", own: Array.isArray(x.own) && x.own.length === 3 ? x.own : [false, false, false],
        team_: (x.team || []).map((t) => ({ id: uid("t"), role: t.role, name: t.name })), sSig: x.studentSignature || "", pSig: x.parentSignature || "", pRel: x.parentRelationship || "Parent or guardian",
        signedOn: st.signedOn || "", sDate: st.signedOn || "", shared: (st.shared || []).map((y) => ({ ...y, id: uid("s") })), history: x.history || [] });
      setImportText(""); setTab(st.signedOn ? "share" : "intent"); setMsg("Your Intent to Play is loaded on this device.");
    } catch (e) { setMsg("That isn’t an Intent to Play record. Paste the whole file’s text."); }
  };
  const addShare = () => {
    if (!clean(shareDraft.who)) return;
    setD((p) => ({ ...p, shared: [...p.shared, { id: uid("s"), who: clean(shareDraft.who), how: shareDraft.how, date: shareDraft.date || todayISO() }] }));
    setShareDraft({ who: "", how: "hand", date: todayISO() }); setMsg("Added. Copy your dashboard row again to update it.");
  };

  const ctxLabel = { family: "On my own, with my family", school: "Through my school", club: "Through my club" };

  /* ============================================================ */
  return (
    <div className="ip">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .ip{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .ip *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:25px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;line-height:1.25;font-weight:600;margin:0 0 6px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 12px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:16px;margin-bottom:12px;}
        .card.done{border-left:3px solid ${GREEN};}
        .ch{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;}
        .cn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};text-transform:uppercase;}
        .ok{font-size:11px;font-weight:700;color:${GREEN};}
        .fd{margin-bottom:12px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .inp,.sel{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:84px;resize:vertical;line-height:1.5;}
        .sig{font-family:'IBM Plex Serif',Georgia,serif;font-style:italic;font-size:18px;}
        .row2{display:flex;gap:8px;} .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;text-decoration:none;display:inline-block;text-align:center;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn.gold{background:${GOLD};color:${NAVY};}
        .btn:focus-visible,.mini:focus-visible,.chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};margin:22px 0 8px;text-transform:uppercase;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
        .chip{font-family:inherit;font-size:13px;padding:9px 12px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;text-align:left;}
        .chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
        .opt{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #EDF0F5;cursor:pointer;font-size:14px;}
        .opt:last-child{border-bottom:none;}
        .opt input{width:19px;height:19px;margin:1px 0 0;accent-color:${NAVY};flex:0 0 auto;}
        .own{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #EDF0F5;cursor:pointer;}
        .own:last-child{border-bottom:none;}
        .own input{width:20px;height:20px;margin:6px 0 0;accent-color:${NAVY};flex:0 0 auto;}
        .L{font-family:'IBM Plex Serif',Georgia,serif;font-size:32px;font-weight:700;line-height:1;width:28px;text-align:center;color:${NAVY};flex:0 0 auto;}
        .prog{display:flex;gap:4px;margin:0 0 16px;}
        .prog div{flex:1;height:6px;border-radius:3px;background:#DCE1EA;}
        .ctx{display:block;width:100%;text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:13px 14px;margin-bottom:8px;cursor:pointer;color:${INK};font-size:14.5px;}
        .ctx.on{border-color:${NAVY};box-shadow:inset 3px 0 0 ${GOLD};font-weight:600;}
        .orgb{background:${NAVY};color:#fff;border-radius:4px;padding:16px;margin-bottom:14px;}
        .orgb b{color:${GOLD_LT};}
        .srow{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #EDF0F5;font-size:13.5px;}
        .srow:last-child{border-bottom:none;}
        .warn{font-size:12px;color:${FLAG};font-weight:600;margin:4px 0 8px;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.6;min-height:120px;}
        details summary{cursor:pointer;font-size:12.5px;font-weight:600;color:${NAVY2};}
        /* printable document */
        .doc{background:#fff;border:1px solid ${LINE};padding:34px 34px 28px;margin-bottom:14px;}
        .doc .dh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid ${NAVY};padding-bottom:10px;margin-bottom:6px;}
        .doc .dk{font-size:10px;font-weight:700;letter-spacing:.12em;color:${GOLD};}
        .doc h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;margin:4px 0 0;}
        .doc .gl{height:3px;background:${GOLD};margin-bottom:18px;}
        .doc .st{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;margin:0 0 16px;}
        .doc table{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;}
        .doc td{padding:7px 0;border-bottom:1px solid #E7EAF0;vertical-align:top;}
        .doc td:first-child{width:34%;color:${MUTE};font-weight:600;font-size:11.5px;letter-spacing:.03em;text-transform:uppercase;padding-right:10px;}
        .doc .dl{display:flex;gap:12px;margin:6px 0;font-size:13.5px;}
        .doc .dl b{font-family:'IBM Plex Serif',Georgia,serif;font-size:20px;width:20px;}
        .doc .sigs{display:flex;gap:28px;margin-top:22px;}
        .doc .sigs>div{flex:1;}
        .doc .sl{border-bottom:1px solid ${INK};min-height:30px;font-family:'IBM Plex Serif',Georgia,serif;font-style:italic;font-size:18px;padding:4px 0;}
        .doc .sc{font-size:10.5px;color:${MUTE};margin-top:4px;}
        .doc .df{margin-top:20px;font-size:9.5px;color:${MUTE};display:flex;justify-content:space-between;}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;gap:0;} .doc{padding:20px 16px;} .doc .sigs{flex-direction:column;gap:14px;}}
        @media print{
          @page{size:letter;margin:0.6in;}
          .ip{background:#fff;padding:0;min-height:0;} .bar,.noprint,.toast{display:none!important;}
          .w{max-width:none;padding:0;} .doc{border:none;padding:0;margin:0;}
          .doc,.doc *{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
        }
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level I · Step 1 Own the Process<br />Intent to Play</span>
        </div>
        <div className="tabs">
          {[["intent", signed ? "My intent ✓" : "My intent"], ["share", "Sign & share"], ["record", "Record"]].map(([v, t]) => (
            <button key={v} type="button" className="tb" onClick={() => setTab(v)}
              style={{ color: tab === v ? "#fff" : "#8FA3BF", borderBottomColor: tab === v ? GOLD : "transparent", fontWeight: tab === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">
        {/* ======================= MY INTENT ======================= */}
        {tab === "intent" && <>
          <h1 className="t">Intent to Play</h1>
          <p className="lead">This is where your recruiting journey officially starts. You'll say what you want, why you want it, and who's on your team. Then you'll sign it.</p>
          <p className="n">It takes about ten minutes. Everything saves on this device as you go.</p>

          {ORG && <div className="orgb">You're using Intent to Play with <b>{ORG.org}</b>. When you're done, you'll find a step to submit it to them.</div>}

          <div className="prog" aria-label={`${parts.filter((x) => x[1]).length} of ${parts.length} parts done`}>
            {parts.map(([t, ok]) => <div key={t} title={t} style={{ background: ok ? GOLD : "#DCE1EA" }} />)}
          </div>

          {signed && <div className="card" style={{ borderLeft: `3px solid ${GREEN}` }}>
            <p className="n" style={{ margin: 0 }}>You signed this on {fmt(d.signedOn)}. To change anything, <button type="button" className="mini" onClick={reopen}>reopen it</button>, then sign again.</p>
          </div>}

          <fieldset disabled={signed} style={{ border: "none", padding: 0, margin: 0 }}>
            {!ORG && <div className="card">
              <div className="ch"><span className="cn">How are you using this?</span></div>
              {[["family", ctxLabel.family], ["school", ctxLabel.school], ["club", ctxLabel.club]].map(([v, t]) => (
                <button key={v} type="button" className={"ctx" + (d.ctx === v ? " on" : "")} onClick={() => up({ ctx: v })}>{t}</button>
              ))}
              <p className="hint">This only changes the sharing tips at the end. Nothing is sent anywhere.</p>
            </div>}

            <div className={"card" + (parts[0][1] ? " done" : "")}>
              <div className="ch"><span className="cn">1 · About you</span>{parts[0][1] && <span className="ok">Done</span>}</div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="f1">First name</label><input id="f1" className="inp" value={d.first} onChange={(e) => up({ first: e.target.value })} autoComplete="given-name" /></div>
                <div className="fd"><label className="lb" htmlFor="f2">Last name</label><input id="f2" className="inp" value={d.last} onChange={(e) => up({ last: e.target.value })} autoComplete="family-name" /></div>
              </div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="f3">Graduation year</label>
                  <select id="f3" className="sel" value={d.grad} onChange={(e) => up({ grad: e.target.value })}>
                    <option value="">Choose</option>{Array.from({ length: 7 }, (_, i) => new Date().getFullYear() + i).map((y) => <option key={y}>{y}</option>)}
                  </select></div>
                <div className="fd"><label className="lb" htmlFor="f4">High school <span className="hint">(optional)</span></label><input id="f4" className="inp" value={d.school} onChange={(e) => up({ school: e.target.value })} /></div>
              </div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="f5">Sport</label>
                  <select id="f5" className="sel" value={d.sport} onChange={(e) => up({ sport: e.target.value })}>
                    <option value="">Choose</option>{SPORTS.map((s) => <option key={s}>{s}</option>)}
                  </select></div>
                <div className="fd"><label className="lb" htmlFor="f6">Team</label>
                  <select id="f6" className="sel" value={d.team} onChange={(e) => up({ team: e.target.value })}>
                    <option value="">Choose</option>{TEAMS.map((s) => <option key={s}>{s}</option>)}
                  </select></div>
              </div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="f7">Position or event <span className="hint">(optional)</span></label><input id="f7" className="inp" value={d.position} onChange={(e) => up({ position: e.target.value })} /></div>
                <div className="fd"><label className="lb" htmlFor="f8">Second sport <span className="hint">(optional)</span></label><input id="f8" className="inp" value={d.sport2} onChange={(e) => up({ sport2: e.target.value })} /></div>
              </div>
              <p className="hint">That's all we ask. No birthday, address or phone number.</p>
            </div>

            <div className={"card" + (parts[1][1] ? " done" : "")}>
              <div className="ch"><span className="cn">2 · Your intent</span>{parts[1][1] && <span className="ok">Done</span>}</div>
              <p className="lb">I intend to compete in college. The levels I'm open to:</p>
              <div className="chips">{LEVELS.map(([v, t]) => <button key={v} type="button" className={"chip" + (d.levels.includes(v) ? " on" : "")} aria-pressed={d.levels.includes(v)} onClick={() => toggle("levels", v)}>{t}</button>)}</div>
              <p className="hint">Most college athletes play outside Division I. Keeping more levels open gives you more options.</p>
              <p className="lb" style={{ marginTop: 14 }}>What matters most to you? <span className="hint">Pick up to three.</span></p>
              <div className="chips">{MATTERS.map((t) => <button key={t} type="button" className={"chip" + (d.matters.includes(t) ? " on" : "")} aria-pressed={d.matters.includes(t)} onClick={() => toggle("matters", t, 3)}>{t}</button>)}</div>
              <p className="lb" style={{ marginTop: 14 }}>Where are you right now?</p>
              {STARTS.map(([v, t]) => <label key={v} className="opt"><input type="radio" name="start" checked={d.start === v} onChange={() => up({ start: v })} />{t}</label>)}
            </div>

            <div className={"card" + (parts[2][1] ? " done" : "")}>
              <div className="ch"><span className="cn">3 · Your why</span>{parts[2][1] && <span className="ok">Done</span>}</div>
              <label className="lb" htmlFor="why">Finish this sentence: I want to play in college because…</label>
              <textarea id="why" className="inp ta" maxLength={400} value={d.why} onChange={(e) => up({ why: e.target.value })} placeholder="Say it in your own words. One or two sentences is plenty." />
              <p className="hint">This is the same "why" you'll build on in the Discover Assessment.</p>
            </div>

            <div className={"card" + (parts[3][1] ? " done" : "")}>
              <div className="ch"><span className="cn">4 · O.W.N. it</span>{parts[3][1] && <span className="ok">Done</span>}</div>
              <p className="n">The O.W.N. Model is how you'll run your process. Check each one you'll commit to.</p>
              {OWN.map(([L, nm, q, pledge], i) => (
                <label key={L} className="own">
                  <input type="checkbox" checked={d.own[i]} onChange={() => up({ own: d.own.map((x, j) => (j === i ? !x : x)) })} />
                  <span className="L">{L}</span>
                  <span><b style={{ fontSize: 15 }}>{nm}</b> <i style={{ color: MUTE, fontSize: 13.5 }}>"{q}"</i><br /><span style={{ fontSize: 13.5, lineHeight: 1.5, color: "#33455F" }}>{pledge}</span></span>
                </label>
              ))}
            </div>

            <div className={"card" + (parts[4][1] ? " done" : "")}>
              <div className="ch"><span className="cn">5 · Your team</span>{parts[4][1] && <span className="ok">Done</span>}</div>
              <p className="n">You lead. These are the people who help. Names only, no contact details.</p>
              {d.team_.map((t) => (
                <div key={t.id} className="row2" style={{ alignItems: "flex-end" }}>
                  <div className="fd"><select className="sel" aria-label="Role" value={t.role} onChange={(e) => up({ team_: d.team_.map((x) => x.id === t.id ? { ...x, role: e.target.value } : x) })}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></div>
                  <div className="fd" style={{ display: "flex", gap: 6 }}>
                    <input className="inp" aria-label="Name" placeholder="Name" value={t.name} onChange={(e) => up({ team_: d.team_.map((x) => x.id === t.id ? { ...x, name: e.target.value } : x) })} />
                    {d.team_.length > 1 && <button type="button" className="mini" aria-label="Remove" onClick={() => up({ team_: d.team_.filter((x) => x.id !== t.id) })}>✕</button>}
                  </div>
                </div>
              ))}
              {d.team_.length < 8 && <button type="button" className="mini" onClick={() => up({ team_: [...d.team_, { id: uid("t"), role: d.team_.length === 1 ? "High school coach" : "School counselor", name: "" }] })}>+ Add someone</button>}
            </div>
          </fieldset>

          {!signed && <div className="noprint" style={{ margin: "18px 0" }}>
            <button type="button" className="btn" disabled={!ready} onClick={() => setTab("share")}>Review and sign</button>
            {!ready && <p className="hint" style={{ marginTop: 8 }}>Still to do: {parts.filter((x) => !x[1]).map((x) => x[0]).join(", ")}.</p>}
          </div>}
        </>}

        {/* ======================= SIGN & SHARE ======================= */}
        {tab === "share" && <>
          {!ready && <div className="card"><h2 className="t">Finish your intent first</h2><p className="n">Still to do: {parts.filter((x) => !x[1]).map((x) => x[0]).join(", ")}.</p><button type="button" className="btn" onClick={() => setTab("intent")}>Go to My intent</button></div>}

          {ready && <>
            {!signed && <div className="card noprint">
              <h2 className="t">Sign your Intent to Play</h2>
              <p className="n">Type your full name to sign. A parent or guardian can sign too. It's a good way to start the conversation at home.</p>
              <div className="fd"><label className="lb" htmlFor="ss">Student signature</label><input id="ss" className="inp sig" value={d.sSig} onChange={(e) => up({ sSig: e.target.value })} placeholder={name || "Your full name"} /></div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="ps">Parent or guardian signature <span className="hint">(optional)</span></label><input id="ps" className="inp sig" value={d.pSig} onChange={(e) => up({ pSig: e.target.value })} /></div>
                <div className="fd"><label className="lb" htmlFor="pr">Relationship</label><select id="pr" className="sel" value={d.pRel} onChange={(e) => up({ pRel: e.target.value })}>{["Parent or guardian", "Parent", "Guardian", "Grandparent", "Other family member"].map((r) => <option key={r}>{r}</option>)}</select></div>
              </div>
              <button type="button" className="btn" disabled={!sigOK} onClick={sign}>Sign my Intent to Play</button>
            </div>}

            {signed && <div className="card noprint" style={{ borderLeft: `3px solid ${GREEN}` }}>
              <h2 className="t">You own it.</h2>
              <p className="n" style={{ marginBottom: 6 }}>Signed {fmt(d.signedOn)}. Your first Step 1 milestone is complete.</p>
              <p className="n" style={{ margin: 0 }}>Next, share it with your team. Print it, save it as a PDF, or submit it the way your school or club asks.</p>
            </div>}

            {/* the document */}
            <div className="doc" id="doc">
              <div className="dh"><div><div className="dk">COLLEGE RECRUITING STANDARD · LEVEL I · STEP 1</div><h1>Intent to Play</h1></div><div style={{ textAlign: "right", fontSize: 12, color: MUTE }}>{d.grad ? `Class of ${d.grad}` : ""}</div></div>
              <div className="gl" />
              <p className="st">I, <b>{name || "________"}</b>, intend to compete in college athletics in <b>{sportText || "________"}</b>. I am taking ownership of my recruiting process, starting today.</p>
              <table><tbody>
                {d.school && <tr><td>School</td><td>{d.school}</td></tr>}
                <tr><td>Levels I'm open to</td><td>{levelText}</td></tr>
                {d.sport2 && <tr><td>Second sport</td><td>{d.sport2}</td></tr>}
                {d.matters.length > 0 && <tr><td>What matters most</td><td>{d.matters.join(", ")}</td></tr>}
                <tr><td>Where I am now</td><td>{STARTS.find((x) => x[0] === d.start)?.[1]}</td></tr>
                <tr><td>Why I want to play</td><td style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontStyle: "italic" }}>{clean(d.why)}</td></tr>
                <tr><td>My team</td><td>{teamNamed.map((t) => `${t.name} (${t.role.toLowerCase()})`).join(" · ")}</td></tr>
              </tbody></table>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: GOLD, marginBottom: 4 }}>I WILL O.W.N. MY PROCESS</div>
              {OWN.map(([L, nm, q]) => <div key={L} className="dl"><b>{L}</b><span><strong>{nm}.</strong> <i>"{q}"</i></span></div>)}
              <div className="sigs">
                <div><div className="sl">{signed ? d.sSig : ""}</div><div className="sc">Student{signed ? ` · ${fmt(d.signedOn)}` : " · Date"}</div></div>
                <div><div className="sl">{signed ? d.pSig : ""}</div><div className="sc">{d.pRel}{signed && clean(d.pSig) ? ` · ${fmt(d.signedOn)}` : " · Date"}</div></div>
              </div>
              <div className="df"><span>College Recruiting Readiness · Milestone {FRAME.milestone}</span><span>Kept by the student. Shared by choice.</span></div>
            </div>

            {signed && <div className="noprint">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                <button type="button" className="btn" onClick={() => window.print()}>Print or save as PDF</button>
                <button type="button" className="btn gh" onClick={reopen}>Make a change</button>
              </div>
              <p className="hint">On a phone: Print, then Share or Save to Files to keep a PDF.</p>

              <p className="secn">Share it with your team</p>
              {ORG && ORG.form && <div className="orgb">
                <p style={{ margin: "0 0 10px", fontSize: 14 }}><b>{ORG.org}</b> collects Intent to Play on its own form. Copy your answers, then open the form and paste them in.</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button type="button" className="btn gold" onClick={() => copyText(answersText(), "Your answers are copied. Paste them into the form.")}>1 · Copy my answers</button>
                  <a className="btn gold" href={ORG.form} target="_blank" rel="noopener noreferrer">2 · Open the {ORG.type} form</a>
                </div>
                <p style={{ fontSize: 11.5, color: "#C9D2DE", margin: "10px 0 0" }}>Your {ORG.type} owns what you submit there. This tool doesn't send anything.</p>
              </div>}
              {(!ORG || !ORG.form) && <div className="card">
                {(d.ctx === "family" || !d.ctx) && <p className="n" style={{ margin: 0 }}>Print it and sign it together at home. Then give a copy to your high school or club coach so they know you're serious. That's the conversation that matters.</p>}
                {d.ctx === "school" && <p className="n" style={{ margin: 0 }}>Ask your school counselor or athletic director how they collect Intent to Play. Some use a form, and some just want the printed page. If your coach doesn't know about it yet, hand them a copy.</p>}
                {d.ctx === "club" && <p className="n" style={{ margin: 0 }}>Give a copy to your club director or coach. Many clubs help plan college exposure once they know a player's intent.</p>}
              </div>}

              <div className="card">
                <div className="ch"><span className="cn">Who you've shared it with</span>{d.shared.length > 0 && <span className="ok">{d.shared.length} shared</span>}</div>
                {d.shared.length === 0 && <p className="n">Nobody yet. Add each person when you share it.</p>}
                {d.shared.map((s) => (
                  <div key={s.id} className="srow"><span><b>{s.who}</b><br /><span className="hint">{SHARE_HOW.find((x) => x[0] === s.how)?.[1]} · {fmt(s.date)}</span></span>
                    <button type="button" className="mini" aria-label={`Remove ${s.who}`} onClick={() => up({ shared: d.shared.filter((x) => x.id !== s.id) })}>✕</button></div>
                ))}
                <div style={{ marginTop: 12 }}>
                  <div className="fd"><label className="lb" htmlFor="sw">Shared with</label>
                    <input id="sw" className="inp" list="teamlist" value={shareDraft.who} onChange={(e) => setShareDraft({ ...shareDraft, who: e.target.value })} placeholder={ORG ? ORG.org : "e.g. Coach Rivera"} />
                    <datalist id="teamlist">{[ORG?.org, ...teamNamed.map((t) => t.name)].filter(Boolean).map((x) => <option key={x} value={x} />)}</datalist></div>
                  <div className="row2">
                    <div className="fd"><label className="lb" htmlFor="sh">How</label><select id="sh" className="sel" value={shareDraft.how} onChange={(e) => setShareDraft({ ...shareDraft, how: e.target.value })}>{SHARE_HOW.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>
                    <div className="fd"><label className="lb" htmlFor="sd">Date</label><input id="sd" type="date" className="inp" value={shareDraft.date} onChange={(e) => setShareDraft({ ...shareDraft, date: e.target.value })} /></div>
                  </div>
                  <button type="button" className="btn" disabled={!clean(shareDraft.who)} onClick={addShare}>Add</button>
                </div>
              </div>
            </div>}
          </>}
        </>}

        {/* ======================= RECORD ======================= */}
        {tab === "record" && <>
          <h1 className="t">Your record</h1>
          <p className="lead">Your Intent to Play lives on this device. Send it to your dashboard, or save a copy to move it somewhere else.</p>

          <div className="card">
            <div className="ch"><span className="cn">Status</span></div>
            <div className="srow"><span>Milestone {FRAME.milestone} · Intent to Play</span><b style={{ color: signed ? GREEN : MUTE }}>{signed ? "Complete" : "In progress"}</b></div>
            <div className="srow"><span>Signed</span><span>{signed ? fmt(d.signedOn) : "Not yet"}</span></div>
            <div className="srow"><span>Parent or guardian signed</span><span>{clean(d.pSig) && signed ? "Yes" : "No"}</span></div>
            <div className="srow"><span>Shared with</span><span style={{ textAlign: "right" }}>{d.shared.length ? d.shared.map((s) => s.who).join(", ") : "Nobody yet"}</span></div>
          </div>

          <p className="secn">Send to your dashboard</p>
          <div className="card">
            <p className="n">Copy this row, then paste it into the first empty row of the Level I milestone log in your College Recruiting Readiness dashboard.</p>
            <button type="button" className="btn" disabled={!signed} onClick={() => copyText(dashRow(), "Dashboard row copied.")}>Copy dashboard row</button>
            {!signed && <p className="hint" style={{ marginTop: 8 }}>Sign your Intent to Play first.</p>}
          </div>

          <p className="secn">Save or move your record</p>
          <div className="card">
            <p className="n">Save a copy before you switch phones or browsers. The same file will load into the CRR platform when it's ready.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="btn" onClick={download}>Save a copy</button>
              <button type="button" className="btn gh" onClick={() => copyText(JSON.stringify(record()), "Record copied.")}>Copy record</button>
            </div>
            <details style={{ marginTop: 14 }}>
              <summary>Load a saved copy</summary>
              <p className="hint" style={{ marginTop: 8 }}>Paste the text of a saved Intent to Play file. It replaces what's on this device.</p>
              <textarea className="inp mono" aria-label="Saved record" value={importText} onChange={(e) => setImportText(e.target.value)} />
              <button type="button" className="btn" style={{ marginTop: 8 }} disabled={!importText.trim()} onClick={doImport}>Load it</button>
            </details>
          </div>

          {d.history.length > 1 && <>
            <p className="secn">Each time you signed</p>
            <div className="card">{d.history.map((h, i) => <div key={i} className="srow"><span>{fmt(h.on)}</span><span className="hint">{h.sport} · {h.levels.map((v) => LEVELS.find((x) => x[0] === v)?.[1]).join(", ")}</span></div>)}</div>
          </>}

          <details style={{ margin: "20px 0" }}>
            <summary>Start over</summary>
            <p className="n" style={{ marginTop: 8 }}>This erases your Intent to Play from this device. Save a copy first if you want it.</p>
            <button type="button" className="btn gh" style={{ color: FLAG, borderColor: FLAG }} onClick={() => { setD(blank()); setTab("intent"); setMsg("Cleared. You can start fresh."); }}>Erase from this device</button>
          </details>
          <p className="hint">Saves on this device only. Nothing is sent to College Recruiting Standard or anyone else.</p>
        </>}
      </div>

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
