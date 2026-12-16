p='Brand.jsx'; s=open(p).read()
def R(a,b):
    global s
    assert a in s, a[:80]
    s=s.replace(a,b,1)

R('import React, { useState, useEffect, useMemo } from "react";','import React, { useState, useEffect, useMemo } from "react";\nimport { SPORT_WHEELS } from "./sportwheels.js";')
R('  milestones: { assets: "CRR-L4-S08-M1", social: "CRR-L4-S08-M2", pitch: "CRR-L4-S08-M3" } };',
  '  milestones: { compare: "CRR-L4-S07-M1", assets: "CRR-L4-S08-M1", social: "CRR-L4-S08-M2", pitch: "CRR-L4-S08-M3" } };')

# helpers + wheel svg at module scope
R("const PLATFORMS =", r'''const LEVELS4 = ["Developing", "Solid", "Strong", "Standout"];
const KIND = { T: "Technical", A: "Tactical", P: "Physical" };
const sportKeyFor = (name) => {
  const n = String(name || "").toLowerCase().replace(/[^a-z]/g, "");
  if (!n) return "";
  const hit = Object.entries(SPORT_WHEELS).find(([k, v]) => v.name.toLowerCase().replace(/[^a-z]/g, "") === n || k === n);
  if (hit) return hit[0];
  if (n.startsWith("trackandfield")) return "track";
  if (n.startsWith("swimming")) return "swimming";
  return "";
};
function WheelSVG({ spokes, self, coach, size = 320 }) {
  const c = size / 2, R0 = size * 0.30, n = spokes.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = (R0 * v) / 4; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  const poly = (vals) => spokes.map((_, i) => pt(i, vals[i] || 0).map((x) => x.toFixed(1)).join(",")).join(" ");
  const sv = spokes.map((sp) => self[sp] || 0), cv = spokes.map((sp) => coach[sp] || 0);
  const hasCoach = cv.some(Boolean);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: size, display: "block", margin: "0 auto" }} role="img" aria-label="Sport wheel">
      {[1, 2, 3, 4].map((lv) => <polygon key={lv} points={poly(spokes.map(() => lv))} fill="none" stroke="#D5DBE5" strokeWidth={lv === 4 ? 1.4 : 0.8} />)}
      {spokes.map((_, i) => { const [x, y] = pt(i, 4); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#D5DBE5" strokeWidth="0.8" />; })}
      {hasCoach && <polygon points={poly(cv)} fill="rgba(214,158,46,.18)" stroke="#D69E2E" strokeWidth="2" strokeDasharray="5 3" />}
      {sv.some(Boolean) && <polygon points={poly(sv)} fill="rgba(27,53,96,.22)" stroke="#1B3560" strokeWidth="2" />}
      {spokes.map((sp, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = R0 + 14; const x = c + r * Math.cos(a), y = c + r * Math.sin(a);
        const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        const words = sp.split(" "); const lines = []; let cur = "";
        words.forEach((w) => { if ((cur + " " + w).trim().length > 14) { if (cur) lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); if (cur) lines.push(cur);
        const y0 = y - ((lines.length - 1) * 10) / 2 + (Math.sin(a) > 0.5 ? 6 : Math.sin(a) < -0.5 ? -4 : 3);
        return <text key={sp} x={x} y={y0} fontSize="10" fill="#0E1F3D" textAnchor={anchor} fontFamily="IBM Plex Sans, Arial, sans-serif">{lines.map((l, j) => <tspan key={j} x={x} dy={j ? 10 : 0}>{l}</tspan>)}</text>;
      })}
    </svg>
  );
}

const PLATFORMS =''')

# state
R('questions: [], qDraft: "",','questions: [], qDraft: "", sw: { sport: "", self: {}, coach: {}, coachName: "", coachOn: "", talked: false },')
R("m.looking = { ...blank().looking, ...(saved.looking || {}) }; return m; }",
  "m.looking = { ...blank().looking, ...(saved.looking || {}) }; m.sw = { ...blank().sw, ...(saved.sw || {}) }; return m; }")

# derived values (after qSuggest)
R("  const qSuggest = useMemo(",
r'''  const swKey = d.sw.sport || sportKeyFor(prof.sport);
  const wheel = SPORT_WHEELS[swKey] || null;
  const spokes = wheel ? wheel.spokes.map((x) => x[1]) : [];
  const selfDone = spokes.length === 8 && spokes.every((sp) => d.sw.self[sp]);
  const coachDone = spokes.length === 8 && spokes.every((sp) => d.sw.coach[sp]);
  const gaps = coachDone ? spokes.map((sp) => ({ sp, diff: d.sw.self[sp] - d.sw.coach[sp] })).filter((g) => g.diff !== 0).sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff)) : [];
  const topSpokes = selfDone ? [...spokes].sort((a, b) => ((d.sw.coach[b] || d.sw.self[b]) - (d.sw.coach[a] || d.sw.self[a]))).slice(0, 3) : [];
  const setSW = (patch) => up((p) => ({ sw: { ...p.sw, ...patch } }));
  const qSuggest = useMemo(''')

# pillar suggestions include top spokes (also when no Discover)
R("{DS && !clean(p.label) && <div className=\"chips\" style={{ marginTop: 8 }}>{[...new Set([...DS.top, ...DS.signature])]",
  "{(DS || topSpokes.length > 0) && !clean(p.label) && <div className=\"chips\" style={{ marginTop: 8 }}>{[...new Set([...topSpokes, ...(DS ? [...DS.top, ...DS.signature] : [])])]")

# status
R("  const status = {\n", "  const status = {\n    compare: selfDone && coachDone && d.sw.talked,\n")
R("status: { complete: brandReady && status.assets && status.social && status.pitch, dnaComplete: brandReady,",
  "status: { complete: brandReady && status.assets && status.social && status.pitch, dnaComplete: brandReady, sportWheel: { self: selfDone, coach: coachDone, compared: status.compare },")
R("data: { words: d.words3,","data: { sportWheel: { sport: swKey, spokes, self: d.sw.self, coach: d.sw.coach, coachName: d.sw.coachName, coachOn: d.sw.coachOn, talked: d.sw.talked }, words: d.words3,")
R("    `Athlete DNA: ${brandReady",
  "    `${FRAME.milestones.compare} Rate yourself and compare with your coach: ${status.compare ? \"done\" + (d.sw.coachName ? \" with \" + clean(d.sw.coachName) : \"\") : [!selfDone && \"self-rating not done\", !coachDone && \"coach rating not done\", !d.sw.talked && \"not yet talked through\"].filter(Boolean).join(\"; \")}`,\n    `O.W.N. ID: ${brandReady")
R("setD({ ...blank(), tab: \"who\",","setD({ ...blank(), tab: \"who\", sw: { ...blank().sw, ...(x.sportWheel ? { sport: x.sportWheel.sport || \"\", self: x.sportWheel.self || {}, coach: x.sportWheel.coach || {}, coachName: x.sportWheel.coachName || \"\", coachOn: x.sportWheel.coachOn || \"\", talked: !!x.sportWheel.talked } : {}) },")

# tabs
R('["values", "Values"], ["bring", "What I bring"]','["values", "Values"], ["wheel", "Sport wheel"], ["bring", "What I bring"]')
R("values: valuesDone, bring:","values: valuesDone, wheel: selfDone && coachDone, bring:")
R('values: "bring", bring: "looking"','values: "wheel", wheel: "bring", bring: "looking"')
R('values: "Next: what I bring",','values: "Next: my sport wheel", wheel: "Next: what I bring",')

# record row
R("""            {[[FRAME.milestones.assets, "Finish your profile, intro letter and video", status.assets,""",
"""            {[[FRAME.milestones.compare, "Rate yourself and compare with your coach (Step 7)", status.compare, [selfDone ? "self-rated" : "self-rating not done", coachDone ? `coach rated${d.sw.coachName ? " (" + clean(d.sw.coachName) + ")" : ""}` : "coach rating not done", d.sw.talked ? "talked through" : "not yet talked through"].join(" · ")],
              [FRAME.milestones.assets, "Finish your profile, intro letter and video", status.assets,""")

# profile: wheel in strand 3
R("""            {strandBox("3", "What I bring", bringDone, <>""",
"""            {strandBox("3", "What I bring", bringDone, <>{selfDone && <div className="dwh"><WheelSVG spokes={spokes} self={d.sw.self} coach={d.sw.coach} size={300} /><p className="dlg"><span className="sw1" /> My rating{coachDone ? <><span className="sw2" /> {clean(d.sw.coachName) || "My coach"}'s rating</> : null} · {wheel.name}</p></div>}""")

# CSS
R("        .kick{", """        .swrow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-top:1px solid #EDF0F5;flex-wrap:wrap;}
        .swrow:first-of-type{border-top:none;}
        .swk{font-size:10px;font-weight:700;letter-spacing:.06em;color:${MUTE};text-transform:uppercase;margin-left:6px;}
        .lv{display:flex;gap:3px;}
        .lv button{font-family:inherit;font-size:11.5px;padding:6px 7px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;min-width:30px;}
        .lv button.on{background:${NAVY2};border-color:${NAVY2};color:#fff;font-weight:600;}
        .lv.co button.on{background:${GOLD};border-color:${GOLD};color:${NAVY};}
        .dwh{margin:4px 0 10px;}
        .dlg{font-size:11.5px;color:${MUTE};text-align:center;margin:2px 0 0;}
        .sw1,.sw2{display:inline-block;width:14px;height:8px;margin:0 4px 0 8px;vertical-align:middle;}
        .sw1{background:rgba(27,53,96,.35);border:2px solid #1B3560;}
        .sw2{background:rgba(214,158,46,.25);border:2px dashed #D69E2E;}
        .kick{""")

# the wheel tab section (before WHAT I BRING)
R("        {/* ======================= WHAT I BRING ======================= */}", open('wheel_section.jsx').read() + "\n        {/* ======================= WHAT I BRING ======================= */}")

# start screen list mention
R('["3", "What I bring", "Three strengths you can prove, and what sets you apart."]','["3", "What I bring", "Your sport wheel, rated by you and your coach, plus three strengths you can prove."]')
open(p,'w').write(s)
print("ok")
