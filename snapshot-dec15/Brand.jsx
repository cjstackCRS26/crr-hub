import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Brand Builder · Level IV Identity & Presence · Step 8 Build Your Brand
   Your recruiting platform holds your profile. This builds what goes in it:
   a brand a coach remembers, said the same way everywhere.

   The proof rule (Dependable Strengths): a strength is only real if you can
   point to when you showed it.

   Follows CRR Platform Tool Record Spec v0.1:
     · saves on this device under crs:brand:v1
     · reads the shared profile crs:profile:v1 (never overwrites it with brand data)
     · reads the Discover Assessment (crs:discover:v1) when it's on the same site
     · exports a crr.record/v1 envelope
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82", GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const STORE = "crs:brand:v1", PROFILE = "crs:profile:v1", DISCOVER = "crs:discover:v1";
const TOOL = { id: "brand-builder", name: "Brand Builder", version: "1.0.0" };
const FRAME = { level: 4, levelName: "Identity & Presence", step: 8, stepName: "Build Your Brand", code: "CRR-L4-S08",
  milestones: { assets: "CRR-L4-S08-M1", social: "CRR-L4-S08-M2", pitch: "CRR-L4-S08-M3" } };

const ls = {
  get(k) { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, o) { try { window.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } },
};
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmt = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "");
const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
const words = (s) => clean(s).split(" ").filter(Boolean).length;
const lower1 = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const endDot = (s) => { const t = clean(s); return !t ? "" : /[.!?]$/.test(t) ? t : t + "."; };
const noDot = (s) => clean(s).replace(/[.!?]+$/, "");

/* ---------- pillar types ---------- */
const TYPES = [
  { key: "tech", label: "Technical", hint: "What you can physically do. Skills a coach would see in one game." },
  { key: "tact", label: "Tactical", hint: "How you think during competition: decisions, reads, positioning." },
  { key: "char", label: "Character", hint: "How you show up. What your coach would tell a college coach." },
  { key: "lead", label: "Leadership", hint: "Your effect on the people around you." },
];
const WORD_IDEAS = ["Relentless", "Coachable", "Composed", "Competitive", "Reliable", "Curious", "Physical", "Creative", "Disciplined", "Resilient", "Vocal", "Selfless", "Fearless", "Steady", "Driven", "Positive"];
const CLICHES = ["hard worker", "hardest worker", "team player", "passionate", "dedicated", "110", "love the game", "never give up", "never quit", "coachable", "work ethic", "give it my all", "always give", "leave it all"];
const SPECIFIC = /\d|\b(game|games|season|seasons|match|meet|tournament|playoff|playoffs|final|semifinal|state|county|district|league|practice|practices|camp|showcase|vs\.?|against|junior|sophomore|freshman|senior|grade|semester|summer|fall|spring|winter|coach|captain|minutes|goals?|assists?|points?|record|personal best|pr)\b/i;
const proofCheck = (p) => {
  if (!clean(p.label)) return null;
  if (!clean(p.proof)) return { ok: false, t: "Add the proof: when and where did you show this?" };
  if (words(p.proof) < 8) return { ok: false, t: "Too short to convince a coach. Name the game, season or moment." };
  if (!SPECIFIC.test(p.proof)) return { ok: false, t: "Make it checkable: add a game, a season, a number or a moment." };
  return { ok: true, t: "Proven. A coach could check this." };
};
const clicheHits = (s) => CLICHES.filter((c) => clean(s).toLowerCase().includes(c));

const PLATFORMS = ["FieldLevel", "SportsRecruits", "NCSA", "Hudl", "Instagram", "X", "TikTok", "YouTube", "Other"];
const CONSIST = [["photo", "Same clear, current photo"], ["name", "Same name, grad year and position"], ["bio", "Bio pasted from this tool"], ["video", "Video link is current"], ["numbers", "Numbers match everywhere"]];
const AUDIT = [
  "Profile photo is one I'd show a coach",
  "Handle and display name are appropriate",
  "Every post is one I'd be fine with a coach reading",
  "No content about alcohol, drugs, weapons or fights",
  "No language or jokes that would embarrass my family or team",
  "Photos I'm tagged in are reviewed",
  "Accounts I follow and like are reviewed",
  "Reposts and comments are reviewed",
  "My bio matches my brand",
  "Someone I trust looked at it with fresh eyes",
];

const blankPillar = (type) => ({ type, label: "", proof: "", confirm: "" });
const blank = () => ({
  tab: "start", words3: ["", "", ""], pillars: [blankPillar("tech"), blankPillar("tact"), blankPillar("char")],
  identity: "", why: "", standout: "", outputs: { bio: "", pitch: "", email: "", social: "" }, edited: { bio: false, pitch: false, email: false, social: false },
  platforms: [], consist: {}, audit: {}, auditOn: "", video: { planned: false, coach: false, done: false }, emailDone: false,
  practice: [], startedOn: "",
});

function readDiscover() {
  const ds = ls.get(DISCOVER); if (!ds) return null;
  const st = ds.stmt || {};
  const identity = st.adj ? `I am a ${clean(st.adj)} student-athlete who brings ${(ds.topStrengths || []).join(", ")} to my team.${st.known ? ` On the field I am known for ${noDot(st.known)}.` : ""}${st.matters ? ` The opportunity I want most is ${noDot(st.matters)}.` : ""}` : "";
  return { top: ds.topStrengths || [], signature: ds.signature || [], traits: ds.traits || [], why: clean(ds.why), identity: clean(identity) };
}

/* ============================================================ */
export default function BrandBuilder() {
  const DS = useMemo(readDiscover, []);
  const prof = useMemo(() => ls.get(PROFILE) || {}, []);
  const [d, setD] = useState(() => {
    const saved = ls.get(STORE);
    if (saved) return { ...blank(), ...saved };
    const b = blank(); b.why = DS?.why || ""; b.identity = DS?.identity || ""; b.startedOn = todayISO(); return b;
  });
  const [msg, setMsg] = useState("");
  const [timer, setTimer] = useState(null); // seconds left while practicing
  const [importText, setImportText] = useState("");
  const [newPlat, setNewPlat] = useState("");

  useEffect(() => { if (!ls.set(STORE, d)) setMsg("This browser is blocking saving. Use “Save a copy” so you don’t lose your work."); }, [d]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 4000); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [d.tab]);
  useEffect(() => {
    if (timer === null) return;
    if (timer <= 0) { setTimer(null); setMsg("Time. Did you finish? If not, cut a sentence."); return; }
    const t = setTimeout(() => setTimer((x) => (x === null ? null : x - 1)), 1000); return () => clearTimeout(t);
  }, [timer]);

  const up = (patch) => setD((p) => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) }));
  const setPillar = (i, patch) => up((p) => ({ pillars: p.pillars.map((x, j) => (j === i ? { ...x, ...patch } : x)) }));
  const go = (tab) => up({ tab });

  /* ---------- who ---------- */
  const first = prof.first || "";
  const name = [prof.first, prof.last].filter(Boolean).join(" ");
  const pos = prof.position || "";
  const sport = prof.sport || "";
  const grad = prof.grad || "";
  const school = prof.school || "";
  const w3 = d.words3.map(clean).filter(Boolean);
  const pillars = d.pillars.filter((p) => clean(p.label));
  const proven = pillars.filter((p) => proofCheck(p)?.ok);
  const offField = pillars.some((p) => p.type === "char" || p.type === "lead");
  const standoutCliches = clicheHits(d.standout);

  /* ---------- generated outputs ---------- */
  const gen = useMemo(() => {
    const who = [grad && `Class of ${grad}`, pos || sport].filter(Boolean).join(" ");
    const pl = proven.length ? proven : pillars;
    const pillarList = pl.map((p) => lower1(noDot(p.label)));
    const listJoin = (a) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
    const bio = [
      endDot(d.identity),
      pl.length ? `What I bring: ${listJoin(pillarList)}.` : "",
      pl[0]?.proof ? endDot(pl[0].proof) : "",
      d.standout ? endDot(d.standout) : "",
      d.why ? `Why I play: ${lower1(endDot(d.why))}` : "",
    ].filter(Boolean).join(" ");
    const pitch = [
      `Hi Coach, I'm ${first || "[your name]"}${who ? `, a ${who}` : ""}${school ? ` at ${school}` : ""}.`,
      w3.length === 3 ? `In three words, I'm ${lower1(w3[0])}, ${lower1(w3[1])} and ${lower1(w3[2])}.` : "",
      pl[0] ? `${endDot(pl[0].label)} ${pl[0].proof ? endDot(pl[0].proof) : ""}` : "",
      d.why ? `I want to play in college because ${lower1(noDot(d.why).replace(/^i want to play in college because\s*/i, ""))}.` : "",
      `I'd love to know what you look for in a ${pos || "player"} for your program.`,
    ].filter(Boolean).join(" ");
    const email = [
      `My name is ${name || "[your name]"}${who ? `, a ${who}` : ""}${school ? ` at ${school}` : ""}.`,
      endDot(d.identity),
      pl.length ? `The strengths I would bring to your program: ${pl.map((p) => `${lower1(noDot(p.label))}${p.proof ? ` (${lower1(noDot(p.proof))})` : ""}`).join("; ")}.` : "",
      d.why ? `I want to compete in college because ${lower1(noDot(d.why).replace(/^i want to play in college because\s*/i, ""))}.` : "",
    ].filter(Boolean).join(" ");
    let social = [sport && (pos ? `${sport} · ${pos}` : sport), grad && `Class of ${grad}`, w3.length ? w3.join(" · ") : ""].filter(Boolean).join(" | ");
    if (social.length > 150) social = social.slice(0, 149).replace(/\s+\S*$/, "") + "…";
    return { bio, pitch, email, social };
  }, [d.identity, d.why, d.standout, d.words3, d.pillars, first, name, pos, sport, grad, school]);
  const out = (k) => (d.edited[k] ? d.outputs[k] : gen[k]);
  const setOut = (k, v) => up((p) => ({ outputs: { ...p.outputs, [k]: v }, edited: { ...p.edited, [k]: true } }));
  const resetOut = (k) => up((p) => ({ edited: { ...p.edited, [k]: false }, outputs: { ...p.outputs, [k]: "" } }));

  /* ---------- status ---------- */
  const brandReady = w3.length === 3 && proven.length >= 3 && words(d.identity) >= 10 && words(d.why) >= 6 && words(d.standout) >= 6;
  const consistDone = d.platforms.length > 0 && d.platforms.every((pl) => CONSIST.every(([k]) => d.consist[pl + "|" + k]));
  const auditDone = AUDIT.every((_, i) => d.audit[i]);
  const practiced = d.practice.length;
  const status = {
    assets: consistDone && d.emailDone && d.video.done,
    social: auditDone,
    pitch: practiced >= 3,
  };
  const pitchWords = words(out("pitch"));

  /* ---------- outputs ---------- */
  const copyText = async (text, ok) => { try { await navigator.clipboard.writeText(text); setMsg(ok); } catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); } };
  const record = () => ({
    schema: "crr.record/v1", tool: TOOL, framework: FRAME, exportedAt: new Date().toISOString(),
    student: { first: prof.first || "", last: prof.last || "", grad, school, sport, team: prof.team || "", position: pos },
    status: { complete: brandReady && status.assets && status.social && status.pitch, brandReady, assets: status.assets, socialAudit: status.social, pitchPracticed: status.pitch, practiceCount: practiced, auditOn: d.auditOn || null },
    data: { words: d.words3, pillars: d.pillars, identity: d.identity, why: d.why, standout: d.standout,
      outputs: { bio: out("bio"), pitch: out("pitch"), email: out("email"), social: out("social") }, edited: d.edited,
      platforms: d.platforms, consistency: d.consist, video: d.video, introParagraphUsed: d.emailDone, practice: d.practice },
  });
  const summary = () => [
    `${FRAME.milestones.assets} Finish your profile, intro letter and video: ${status.assets ? "done" : [!consistDone && "profiles not yet consistent", !d.emailDone && "intro letter not yet", !d.video.done && "video not yet"].filter(Boolean).join("; ")}`,
    `${FRAME.milestones.social} Audit your social media: ${status.social ? "done " + fmt(d.auditOn) : `${AUDIT.filter((_, i) => d.audit[i]).length} of ${AUDIT.length} checks`}`,
    `${FRAME.milestones.pitch} Practice your 30-second pitch: ${status.pitch ? "done" : practiced + " of 3 practices"}`,
    `Three words: ${w3.join(", ")}`,
    ...pillars.map((p) => `Pillar (${TYPES.find((t) => t.key === p.type)?.label}): ${clean(p.label)}. Proof: ${clean(p.proof)}${p.confirm ? ` (${clean(p.confirm)} can confirm)` : ""}`),
  ].join("\n");
  const download = async () => {
    const filename = `brand-builder-${todayISO()}.json`, data = JSON.stringify(record(), null, 2);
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
      const ed = x.edited || {};
      setD({ ...blank(), tab: "words", words3: x.words || ["", "", ""], pillars: (x.pillars && x.pillars.length ? x.pillars : blank().pillars),
        identity: x.identity || "", why: x.why || "", standout: x.standout || "",
        outputs: { bio: ed.bio ? x.outputs?.bio || "" : "", pitch: ed.pitch ? x.outputs?.pitch || "" : "", email: ed.email ? x.outputs?.email || "" : "", social: ed.social ? x.outputs?.social || "" : "" },
        edited: { bio: !!ed.bio, pitch: !!ed.pitch, email: !!ed.email, social: !!ed.social },
        platforms: x.platforms || [], consist: x.consistency || {}, video: x.video || blank().video, emailDone: !!x.introParagraphUsed,
        audit: r.status?.socialAudit ? Object.fromEntries(AUDIT.map((_, i) => [i, true])) : {}, auditOn: r.status?.auditOn || "", practice: x.practice || [], startedOn: todayISO() });
      setImportText(""); setMsg("Your brand is loaded on this device.");
    } catch (e) { setMsg("That isn’t a Brand Builder record. Paste the whole file’s text."); }
  };

  const TABS = [["start", "Start"], ["words", "Words"], ["pillars", "Pillars"], ["story", "Story"], ["use", "Use it"], ["check", "Check"], ["record", "Record"]];
  const tabDone = { words: w3.length === 3, pillars: proven.length >= 3, story: words(d.identity) >= 10 && words(d.why) >= 6 && words(d.standout) >= 6, use: status.pitch, check: status.assets && status.social };
  const nextOf = { start: "words", words: "pillars", pillars: "story", story: "use", use: "check", check: "record" };
  const nextLabel = { start: "Start building", words: "Next: pillars", pillars: "Next: your story", story: "Next: use it", use: "Next: check it", check: "See your record" };

  const OutBox = ({ k, title, note, rows }) => null; // (kept out of render on purpose; see renderOut)
  const renderOut = (k, title, note, rows, extra) => (
    <div className="card">
      <div className="ch"><span className="cn">{title}</span>{d.edited[k] && <button type="button" className="mini" onClick={() => resetOut(k)}>Rebuild from my brand</button>}</div>
      {note && <p className="hint">{note}</p>}
      <textarea className="inp ta" style={{ minHeight: rows }} aria-label={title} value={out(k)} onChange={(e) => setOut(k, e.target.value)} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        <span className="hint" style={{ margin: 0 }}>{extra}</span>
        <button type="button" className="btn sm" disabled={!clean(out(k))} onClick={() => copyText(out(k), "Copied.")}>Copy</button>
      </div>
    </div>
  );

  /* ============================================================ */
  return (
    <div className="bb">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .bb{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 100px;-webkit-font-smoothing:antialiased;}
        .bb *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;overflow-x:auto;scrollbar-width:none;}
        .tabs::-webkit-scrollbar{display:none;}
        .tb{flex:1 0 auto;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 9px;background:none;border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;white-space:nowrap;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h3.t{font-size:14.5px;font-weight:600;margin:24px 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 12px;max-width:62ch;}
        .hint{font-size:12px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:10px;}
        .ch{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;}
        .cn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};text-transform:uppercase;}
        .fd{margin-bottom:12px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .inp,.sel{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:80px;resize:vertical;line-height:1.5;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn.sm{font-size:13px;padding:8px 14px;}
        .btn.gold{background:${GOLD};color:${NAVY};}
        .btn:disabled{background:#B8C2D2;color:#fff;cursor:not-allowed;}
        .btn:focus-visible,.mini:focus-visible,.chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:6px 10px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
        .chip{font-family:inherit;font-size:13px;padding:8px 12px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;}
        .chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
        .chip:disabled{opacity:.45;cursor:not-allowed;}
        .seg{display:flex;border:1px solid ${LINE};border-radius:3px;overflow:hidden;margin:0 0 10px;background:#fff;}
        .seg button{flex:1;font-family:inherit;font-size:12.5px;padding:8px 4px;border:none;background:#fff;color:${MUTE};cursor:pointer;border-right:1px solid ${LINE};}
        .seg button:last-child{border-right:none;}
        .seg button.on{background:${NAVY2};color:#fff;font-weight:600;}
        .flag{font-size:12.5px;line-height:1.45;margin:8px 0 0;font-weight:600;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:12px 13px;margin-bottom:10px;}
        .imp{background:#fff;border:1px solid ${LINE};border-left:3px solid ${NAVY2};border-radius:3px;padding:12px 14px;margin-bottom:10px;font-size:13.5px;line-height:1.5;color:${MUTE};}
        .tick{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #EDF0F5;cursor:pointer;font-size:13.5px;line-height:1.45;}
        .tick:last-child{border-bottom:none;}
        .tick input{width:19px;height:19px;margin:0;accent-color:${GREEN};flex:0 0 auto;}
        .grid{width:100%;border-collapse:collapse;font-size:12.5px;}
        .grid th{font-weight:600;color:${MUTE};text-align:center;padding:6px 3px;font-size:11px;line-height:1.25;}
        .grid th:first-child{text-align:left;}
        .grid td{border-top:1px solid #EDF0F5;padding:8px 3px;text-align:center;}
        .grid td:first-child{text-align:left;font-weight:600;}
        .grid input{width:18px;height:18px;accent-color:${GREEN};}
        .row{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #EDF0F5;font-size:13.5px;}
        .row:last-child{border-bottom:none;}
        .brand{background:${NAVY};color:#fff;border-radius:4px;padding:18px;margin-bottom:12px;}
        .brand .w3{font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;font-weight:700;color:${GOLD_LT};margin:0 0 8px;}
        .brand p{margin:0;font-size:14px;line-height:1.55;color:#D7DFEA;}
        .timer{font-family:'IBM Plex Serif',Georgia,serif;font-size:44px;font-weight:700;line-height:1;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:720px;margin:0 auto;display:flex;gap:8px;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:84px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.6;min-height:110px;}
        details summary{cursor:pointer;font-size:12.5px;font-weight:600;color:${NAVY2};}
        @media (max-width:430px){h1.t{font-size:22px;}}
      `}</style>

      <div className="bar">
        <div className="bt"><span className="mk">College Recruiting Standard</span><span className="sb">Level IV · Step 8 Build Your Brand<br />Brand Builder</span></div>
        <div className="tabs">{TABS.map(([v, t]) => (
          <button key={v} type="button" className="tb" onClick={() => go(v)} style={{ color: d.tab === v ? "#fff" : "#8FA3BF", borderBottomColor: d.tab === v ? GOLD : "transparent", fontWeight: d.tab === v ? 600 : 500 }}>{t}{tabDone[v] ? " ✓" : ""}</button>))}</div>
      </div>

      <div className="w">
        {/* ======================= START ======================= */}
        {d.tab === "start" && <>
          <h1 className="t">Your brand is what coaches say about you when you're not in the room.</h1>
          <p className="lead">FieldLevel, SportsRecruits, NCSA, Hudl: your profile already lives somewhere. This tool builds what goes in it. You'll find three words that describe you, prove three strengths, and say it all the same way everywhere a coach might look.</p>
          <div className="card">
            {[["1", "Words", "Three words that describe who you are."], ["2", "Pillars", "Three strengths you can prove, with the game, season or moment."], ["3", "Story", "Your identity statement, your why, and what sets you apart."], ["4", "Use it", "A platform bio, a 30-second pitch, a coach email paragraph and a social bio, written for you."], ["5", "Check", "Every profile says the same thing, your social media is clean, and your video shows your pillars."]].map(([n, t, s]) => (
              <div key={n} className="row" style={{ justifyContent: "flex-start", gap: 14 }}><b style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 20, color: GOLD, width: 18 }}>{n}</b><span><b>{t}</b><br /><span className="hint">{s}</span></span></div>))}
          </div>
          {DS && <div className="imp"><b style={{ color: INK }}>Found your Discover Assessment on this device.</b> Your strengths, identity statement and why will be ready to use.</div>}
          {!name && <p className="hint">Tip: if you've used Intent to Play on this device, your name, grad year and sport fill in automatically.</p>}
          <p className="n">The rule for this whole tool: a strength is only real if you can point to when you showed it.</p>
          <details style={{ marginBottom: 16 }}>
            <summary>Already built your brand on another device? Load a saved copy</summary>
            <textarea className="inp mono" style={{ marginTop: 8 }} aria-label="Saved record" value={importText} onChange={(e) => setImportText(e.target.value)} />
            <button type="button" className="btn sm" style={{ marginTop: 8 }} disabled={!importText.trim()} onClick={doImport}>Load it</button>
          </details>
        </>}

        {/* ======================= WORDS ======================= */}
        {d.tab === "words" && <>
          <h1 className="t">Three words</h1>
          <p className="n">If a coach described you to another coach in three words, what would you want them to be? Pick words you can back up. Your pillars come next.</p>
          <div className="card">
            {d.words3.map((wd, i) => (
              <div key={i} className="fd"><label className="lb" htmlFor={"w" + i}>Word {i + 1}</label>
                <input id={"w" + i} className="inp" maxLength={24} value={wd} onChange={(e) => up((p) => ({ words3: p.words3.map((x, j) => (j === i ? e.target.value.replace(/\s+/g, " ") : x)) }))} /></div>))}
          </div>
          <p className="lb">Need ideas? Tap one to fill the next empty word.</p>
          <div className="chips">{[...new Set([...(DS?.traits || []), ...WORD_IDEAS])].slice(0, 22).map((t) => { const on = w3.map((x) => x.toLowerCase()).includes(String(t).toLowerCase()); return (
            <button key={t} type="button" className={"chip" + (on ? " on" : "")} disabled={!on && w3.length >= 3} onClick={() => up((p) => {
              if (on) return { words3: p.words3.map((x) => (x.toLowerCase() === String(t).toLowerCase() ? "" : x)) };
              const i = p.words3.findIndex((x) => !clean(x)); if (i < 0) return {};
              return { words3: p.words3.map((x, j) => (j === i ? String(t) : x)) };
            })}>{t}</button>); })}</div>
          {DS?.traits?.length > 0 && <p className="hint">The first ideas are traits you picked in your Discover Assessment.</p>}
          {w3.length === 3 && clicheHits(w3.join(" ")).length > 0 && <div className="fl"><p className="flag" style={{ color: FLAG, margin: 0 }}>"{clicheHits(w3.join(" "))[0]}" is a word every athlete uses. Keep it only if your pillars prove it.</p></div>}
        </>}

        {/* ======================= PILLARS ======================= */}
        {d.tab === "pillars" && <>
          <h1 className="t">Three pillars</h1>
          <p className="n">A pillar is a strength with proof. Before you write each one, ask: could I name the game, the season or the moment where I did this? If not, it's a wish, not a strength.</p>
          {DS && (DS.top.length > 0 || DS.signature.length > 0) && <div className="imp"><b style={{ color: INK }}>From your Discover Assessment:</b> {[DS.top.length && `defining strengths: ${DS.top.join(", ")}`, DS.signature.length && `signature skills: ${DS.signature.join(", ")}`].filter(Boolean).join("; ")}. Tap one below to use it as a pillar.</div>}
          {d.pillars.map((p, i) => { const chk = proofCheck(p); const type = TYPES.find((t) => t.key === p.type); return (
            <div key={i} className="card" style={{ borderLeft: `3px solid ${chk?.ok ? GREEN : LINE}` }}>
              <div className="ch"><span className="cn">Pillar {i + 1}</span>{chk?.ok && <span style={{ fontSize: 11, fontWeight: 700, color: GREEN }}>Proven</span>}</div>
              <div className="seg" role="group" aria-label={`Pillar ${i + 1} type`}>{TYPES.map((t) => <button key={t.key} type="button" className={p.type === t.key ? "on" : ""} aria-pressed={p.type === t.key} onClick={() => setPillar(i, { type: t.key })}>{t.label}</button>)}</div>
              <p className="hint">{type?.hint}</p>
              <div className="fd"><label className="lb" htmlFor={"pl" + i}>The strength</label>
                <input id={"pl" + i} className="inp" maxLength={60} value={p.label} placeholder="e.g. Reads the game a step early" onChange={(e) => setPillar(i, { label: e.target.value })} />
                {DS && !clean(p.label) && <div className="chips" style={{ marginTop: 8 }}>{[...new Set([...DS.top, ...DS.signature])].filter((s) => !d.pillars.some((x) => clean(x.label) === s)).slice(0, 6).map((s) => <button key={s} type="button" className="chip" style={{ fontSize: 12, padding: "6px 10px" }} onClick={() => setPillar(i, { label: s })}>{s}</button>)}</div>}
              </div>
              <div className="fd"><label className="lb" htmlFor={"pp" + i}>The proof: when did you show it?</label>
                <textarea id={"pp" + i} className="inp ta" style={{ minHeight: 64 }} maxLength={240} value={p.proof} placeholder="e.g. Led our back line in interceptions as a sophomore; 4 clean sheets in the county playoffs." onChange={(e) => setPillar(i, { proof: e.target.value })} /></div>
              <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor={"pc" + i}>Who could confirm it? <span className="hint">(optional)</span></label>
                <input id={"pc" + i} className="inp" maxLength={60} value={p.confirm} placeholder="e.g. Coach Rivera, my high school coach" onChange={(e) => setPillar(i, { confirm: e.target.value })} /></div>
              {chk && <p className="flag" style={{ color: chk.ok ? GREEN : FLAG }}>{chk.t}</p>}
            </div>); })}
          {pillars.length === 3 && !offField && <div className="fl"><p className="flag" style={{ color: FLAG, margin: "0 0 4px" }}>All three pillars are on-field skills.</p><p className="hint" style={{ margin: 0 }}>Character and leadership are what college coaches call your coach about. Consider making one pillar about how you show up.</p></div>}
        </>}

        {/* ======================= STORY ======================= */}
        {d.tab === "story" && <>
          <h1 className="t">Your story</h1>
          <p className="n">Three short pieces of writing. These are the parts of your brand no other athlete could have written.</p>
          <div className="card"><div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="id">Identity statement</label>
            <p className="hint">Who you are, in two or three sentences, in your own voice. A coach can tell when an adult wrote it.{DS?.identity ? " We started it from your Discover Assessment." : ""}</p>
            <textarea id="id" className="inp ta" maxLength={400} value={d.identity} onChange={(e) => up({ identity: e.target.value })} /></div></div>
          <div className="card"><div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="why">My why</label>
            <p className="hint">Not why you love the sport. Why you want to keep playing it at a level that will be harder than anything you've done.{DS?.why ? " We started it from your Discover Assessment." : ""}</p>
            <textarea id="why" className="inp ta" maxLength={400} value={d.why} onChange={(e) => up({ why: e.target.value })} /></div></div>
          <div className="card"><div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="so">What makes me different</label>
            <p className="hint">If it could go on someone else's profile unchanged, cut it.</p>
            <textarea id="so" className="inp ta" maxLength={300} value={d.standout} onChange={(e) => up({ standout: e.target.value })} />
            {standoutCliches.length > 0 && <p className="flag" style={{ color: FLAG }}>"{standoutCliches[0]}" is on a thousand profiles. What would only you write?</p>}</div></div>
        </>}

        {/* ======================= USE IT ======================= */}
        {d.tab === "use" && <>
          <h1 className="t">Use it everywhere</h1>
          <p className="n">Written from your brand. Edit any of them. Your changes stay, and you can always rebuild one from your brand.</p>
          {w3.length === 3 && <div className="brand"><p className="w3">{w3.join(" · ")}</p><p>{pillars.map((p) => clean(p.label)).join("  ·  ")}</p></div>}
          {!brandReady && <div className="fl"><p className="hint" style={{ margin: 0 }}>These get better as you finish your words, pillars and story. Still to do: {[w3.length < 3 && "three words", proven.length < 3 && `${3 - proven.length} proven pillar${3 - proven.length === 1 ? "" : "s"}`, words(d.identity) < 10 && "identity statement", words(d.why) < 6 && "your why", words(d.standout) < 6 && "what makes you different"].filter(Boolean).join(", ")}.</p></div>}
          {renderOut("bio", "Recruiting platform bio", "Paste this into the About or bio section of FieldLevel, SportsRecruits, NCSA or wherever your profile lives.", 130, `${out("bio").length} characters`)}

          <div className="card">
            <div className="ch"><span className="cn">30-second pitch</span>{d.edited.pitch && <button type="button" className="mini" onClick={() => resetOut("pitch")}>Rebuild from my brand</button>}</div>
            <p className="hint">For a phone call, a camp or the first minute of a visit. Written to be said out loud. About 75 words fits in 30 seconds.</p>
            <textarea className="inp ta" style={{ minHeight: 130 }} aria-label="30-second pitch" value={out("pitch")} onChange={(e) => setOut("pitch", e.target.value)} />
            <p className="hint" style={{ marginTop: 6, color: pitchWords > 90 ? FLAG : MUTE, fontWeight: pitchWords > 90 ? 600 : 400 }}>{pitchWords} words{pitchWords > 90 ? ". That runs long. Cut a sentence." : ""}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
              {timer === null ? <button type="button" className="btn sm gold" onClick={() => setTimer(30)}>Practice out loud · 30 sec</button>
                : <><span className="timer" aria-live="polite">{timer}</span><button type="button" className="btn sm" onClick={() => { setTimer(null); up((p) => ({ practice: [...p.practice, todayISO()] })); setMsg("Practice logged."); }}>I finished</button><button type="button" className="mini" onClick={() => setTimer(null)}>Stop</button></>}
              <button type="button" className="btn sm gh" disabled={!clean(out("pitch"))} onClick={() => copyText(out("pitch"), "Copied.")}>Copy</button>
            </div>
            <p className="hint" style={{ marginTop: 10, marginBottom: 0 }}>Practiced {practiced} time{practiced === 1 ? "" : "s"}{practiced >= 3 ? " ✓" : ". Step 8 asks for at least three, ideally one in front of someone."}</p>
          </div>

          {renderOut("email", "Coach email paragraph", "The middle of your introduction email. Add a first line written for that program, and your film link.", 150, null)}
          <label className="tick" style={{ marginTop: -4, marginBottom: 10 }}><input type="checkbox" checked={d.emailDone} onChange={() => up({ emailDone: !d.emailDone })} />I've used this in my intro letter</label>
          {renderOut("social", "Social bio", "Short enough for most social apps.", 70, `${out("social").length} of 150 characters`)}
        </>}

        {/* ======================= CHECK ======================= */}
        {d.tab === "check" && <>
          <h1 className="t">Check it</h1>
          <p className="n">A brand only works if it's the same everywhere. Coaches look you up in more than one place.</p>

          <h3 className="t">1 · Every profile says the same thing</h3>
          <div className="card">
            <p className="lb">Where can a coach find you?</p>
            <div className="chips">{PLATFORMS.filter((p) => p !== "Other").map((p) => { const on = d.platforms.includes(p); return <button key={p} type="button" className={"chip" + (on ? " on" : "")} aria-pressed={on} onClick={() => up((s) => ({ platforms: on ? s.platforms.filter((x) => x !== p) : [...s.platforms, p] }))}>{p}</button>; })}</div>
            <div style={{ display: "flex", gap: 6, marginBottom: 10 }}><input className="inp" aria-label="Another platform" placeholder="Another platform" maxLength={30} value={newPlat} onChange={(e) => setNewPlat(e.target.value)} />
              <button type="button" className="chip" disabled={!clean(newPlat) || d.platforms.includes(clean(newPlat))} onClick={() => { up((s) => ({ platforms: [...s.platforms, clean(newPlat)] })); setNewPlat(""); }}>Add</button></div>
            {d.platforms.length > 0 && <table className="grid"><thead><tr><th>Platform</th>{CONSIST.map(([k, t]) => <th key={k}>{t.split(",")[0].replace("Same clear, current photo", "Photo").replace("Same name", "Name, year, position").replace("Bio pasted from this tool", "Bio").replace("Video link is current", "Video").replace("Numbers match everywhere", "Numbers")}</th>)}</tr></thead>
              <tbody>{d.platforms.map((pl) => <tr key={pl}><td>{pl}</td>{CONSIST.map(([k, t]) => <td key={k}><input type="checkbox" aria-label={`${pl}: ${t}`} checked={!!d.consist[pl + "|" + k]} onChange={() => up((s) => ({ consist: { ...s.consist, [pl + "|" + k]: !s.consist[pl + "|" + k] } }))} /></td>)}</tr>)}</tbody></table>}
            {d.platforms.length > 0 && <p className="hint" style={{ marginTop: 8, marginBottom: 0 }}>{CONSIST.map(([, t]) => t).join(" · ")}.</p>}
          </div>

          <h3 className="t">2 · Audit your social media</h3>
          <div className="card">
            <p className="hint">Look at every account the way a college coach would, because they will.</p>
            {AUDIT.map((t, i) => <label key={i} className="tick"><input type="checkbox" checked={!!d.audit[i]} onChange={() => up((s) => { const audit = { ...s.audit, [i]: !s.audit[i] }; const all = AUDIT.every((_, j) => audit[j]); return { audit, auditOn: all ? (s.auditOn || todayISO()) : "" }; })} />{t}</label>)}
            {auditDone && <p className="flag" style={{ color: GREEN }}>Audit done {fmt(d.auditOn)}. Redo it every season.</p>}
          </div>

          <h3 className="t">3 · Your video shows your pillars</h3>
          <div className="card">
            <p className="hint">Keep it to about three minutes and put your best five plays first. Make sure a coach can see each pillar.</p>
            {pillars.map((p, i) => <div key={i} className="row"><span>Clip that shows: <b>{clean(p.label)}</b></span><span className="hint" style={{ margin: 0 }}>{i === 0 ? "Open with this one" : ""}</span></div>)}
            {[["planned", "I picked clips that show each pillar"], ["coach", "My coach gave input on my clips"], ["done", "My video is finished and linked on my profiles"]].map(([k, t]) => <label key={k} className="tick"><input type="checkbox" checked={!!d.video[k]} onChange={() => up((s) => ({ video: { ...s.video, [k]: !s.video[k] } }))} />{t}</label>)}
          </div>
        </>}

        {/* ======================= RECORD ======================= */}
        {d.tab === "record" && <>
          <h1 className="t">Your record</h1>
          <p className="lead">Your brand lives on this device. Send the status to your dashboard, or save a copy to move it.</p>
          <div className="card">
            {[[FRAME.milestones.assets, "Finish your profile, intro letter and video", status.assets, [consistDone ? "profiles consistent" : "profiles not yet consistent", d.emailDone ? "intro letter written" : "intro letter not yet", d.video.done ? "video done" : "video not yet"].join(" · ")],
              [FRAME.milestones.social, "Audit your social media", status.social, status.social ? fmt(d.auditOn) : `${AUDIT.filter((_, i) => d.audit[i]).length} of ${AUDIT.length} checks`],
              [FRAME.milestones.pitch, "Practice your 30-second pitch", status.pitch, `${practiced} of 3 practices`]].map(([id, t, ok, sub]) => (
              <div key={id} className="row"><span>{t}<br /><span className="hint">{id} · {sub}</span></span><b style={{ color: ok ? GREEN : MUTE, whiteSpace: "nowrap" }}>{ok ? "Complete" : "Not yet"}</b></div>))}
          </div>
          <h3 className="t">Send to your dashboard</h3>
          <div className="card"><p className="n">On the Level IV tab of your College Recruiting Readiness dashboard, check off each milestone marked Complete. If you keep notes there, copy this summary in.</p>
            <button type="button" className="btn sm" onClick={() => copyText(summary(), "Summary copied.")}>Copy summary</button></div>
          <h3 className="t">Save or move your record</h3>
          <div className="card"><p className="n">Save a copy before you switch phones or browsers. The same file will load into the CRR platform when it's ready.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button type="button" className="btn sm" onClick={download}>Save a copy</button><button type="button" className="btn sm gh" onClick={() => copyText(JSON.stringify(record()), "Record copied.")}>Copy record</button></div>
            <details style={{ marginTop: 14 }}><summary>Load a saved copy</summary>
              <textarea className="inp mono" style={{ marginTop: 8 }} aria-label="Saved record" value={importText} onChange={(e) => setImportText(e.target.value)} />
              <button type="button" className="btn sm" style={{ marginTop: 8 }} disabled={!importText.trim()} onClick={doImport}>Load it</button></details></div>
          <details style={{ margin: "20px 0" }}><summary>Start over</summary>
            <p className="n" style={{ marginTop: 8 }}>This erases your brand from this device. Save a copy first if you want it.</p>
            <button type="button" className="btn sm gh" style={{ color: FLAG, borderColor: FLAG }} onClick={() => { setD({ ...blank(), startedOn: todayISO() }); setMsg("Cleared. You can start fresh."); }}>Erase from this device</button></details>
          <p className="hint">Saves on this device only. Nothing is sent to College Recruiting Standard or anyone else.</p>
        </>}
      </div>

      {nextOf[d.tab] && <div className="ft"><div className="fi"><button type="button" className="btn" style={{ flex: 1 }} onClick={() => go(nextOf[d.tab])}>{nextLabel[d.tab]}</button></div></div>}
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
