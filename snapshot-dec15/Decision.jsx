import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level VI · Align & Commit · Step 12 Weigh Your Options & Select Best Fit
   Decision Lab: financial aid calculator + decision comparison.
     Offers  · enter each finalist's cost of attendance and aid offer
     Compare · true cost side by side: net price, 4-year cost, loans
     Decide  · weight what matters, rate each school, gut check
     Commit  · the steps that make the decision official
   A planning tool, not financial advice. Saves on this device only.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#9A6B00", FLAG = "#8C3A3A";
const STORE = "crs:decision:v1";
const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); return true; } catch (e) { return false; } },
};
let SEQ = 0;
const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);
const num = (v) => { const n = parseFloat(String(v ?? "").replace(/[^\d.]/g, "")); return isFinite(n) ? n : 0; };
const usd = (n) => (n < 0 ? "−" : "") + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");

/* ---------- 2026–27 federal loan facts (sources in the How it works panel) ---------- */
const RATE_STU = 6.52, RATE_PAR = 9.07;
const STU_LIMIT_Y1 = 5500;     // dependent undergraduate, first year
const PAR_YEAR = 20000, PAR_TOTAL = 65000;

const LEVELS = ["NCAA Division I", "NCAA Division II", "NCAA Division III", "NAIA", "NJCAA", "Other"];
const COA = [["tuition", "Tuition and fees"], ["housing", "Housing and meals"], ["books", "Books and supplies"], ["travel", "Travel"], ["personal", "Personal costs"]];
const GIFT = [
  ["athletic", "Athletic scholarship", "From the athletic department, in your written aid agreement."],
  ["merit", "Merit or academic scholarship", "For grades, test scores or talent."],
  ["need", "Need-based grant from the school", "Based on your FAFSA or CSS Profile."],
  ["federal", "Federal and state grants", "Pell Grant, state grants."],
  ["outside", "Outside scholarships", "From local groups, employers, foundations."],
];
const SELF = [
  ["stuLoan", "Student loans", "Federal Direct loans in your name. You repay these."],
  ["parLoan", "Parent PLUS loans", "Borrowed by a parent. Your family repays these."],
  ["work", "Work-study", "Money you earn at a campus job during the year."],
];
const CRIT = [
  ["cost", "What it costs", "Scored from your numbers: the lowest four-year net price scores highest."],
  ["academic", "Academics and my major", ""],
  ["athletic", "My role and playing time", ""],
  ["coach", "The coaching staff", "How they develop players, and whether they'll stay."],
  ["team", "Team culture and teammates", ""],
  ["campus", "Campus life outside my sport", ""],
  ["career", "Career outcomes and network", ""],
];
const DEFAULT_W = { cost: 4, academic: 5, athletic: 4, coach: 3, team: 3, campus: 3, career: 4 };
const STEPS = [
  ["family", "Talked it through with my family, and my coach or counselor"],
  ["writing", "Have every school's aid offer in writing, including how long athletic aid lasts"],
  ["agreement", "Signed the written athletics aid agreement", "NCAA Division I and II. Division III doesn't offer athletic aid, and NAIA and NJCAA schools have their own letters."],
  ["deposit", "Accepted admission and paid the enrollment deposit by the school's deadline", "Often May 1, but check."],
  ["others", "Thanked and told the other coaches", "The Communication Lab has a message type for this."],
  ["eligibility", "Finished my eligibility steps and sent my final transcript", "NCAA Eligibility Center or NAIA Eligibility Center."],
  ["fafsa", "Know that the FAFSA has to be filed again every year", ""],
];

const blankSchool = () => ({
  id: uid("s"), name: "", level: "", coa: {}, aid: {}, multiYear: "", meritKeep: "", outsideRule: "", injury: "",
  ratings: {}, brokenLeg: "", fitPct: "", visit: "", notes: "",
});

/* ---------- the math ---------- */
function pmt(principal, ratePct, years = 10) {
  if (principal <= 0) return 0;
  const r = ratePct / 100 / 12, n = years * 12;
  return r ? (principal * r) / (1 - Math.pow(1 + r, -n)) : principal / n;
}
function calc(s, opt) {
  const coa = COA.reduce((a, [k]) => a + num(s.coa[k]), 0);
  const gift = GIFT.reduce((a, [k]) => a + num(s.aid[k]), 0);
  const stu = num(s.aid.stuLoan), par = num(s.aid.parLoan), work = num(s.aid.work);
  const net = Math.max(0, coa - gift);
  const yrs = opt.years, g = opt.growth / 100;
  let net4 = 0, coa4 = 0;
  for (let y = 0; y < yrs; y++) { const c = coa * Math.pow(1 + g, y); coa4 += c; net4 += Math.max(0, c - gift); }
  const stuTotal = stu * yrs, parTotal = Math.min(par * yrs, PAR_TOTAL);
  const stuMo = pmt(stuTotal, opt.rateStu), parMo = pmt(parTotal, opt.ratePar);
  const interest = stuMo * 120 - stuTotal + (parMo * 120 - parTotal);
  const cashNow = net - stu - par - work;
  const flags = [];
  if (!coa) flags.push(["stop", "Enter the cost of attendance from the school's aid letter or website."]);
  if (num(s.coa.tuition) && !num(s.coa.housing)) flags.push(["warn", "No housing and meals cost. Some letters show tuition only. Ask for the full cost of attendance."]);
  if (s.level === "NCAA Division III" && num(s.aid.athletic)) flags.push(["stop", "Division III schools don't give athletic scholarships. Ask the aid office what this money really is."]);
  if (num(s.aid.athletic) && s.multiYear !== "multi") flags.push(["warn", "Ask whether the athletic aid is guaranteed for more than one year, and in writing."]);
  if (num(s.aid.athletic) && s.injury !== "yes") flags.push(["warn", "Ask what happens to your athletic aid if you're injured or the coach leaves."]);
  if (num(s.aid.merit) && !s.meritKeep.trim()) flags.push(["warn", "Ask what GPA or conditions you need to keep the merit scholarship."]);
  if (num(s.aid.outside) && s.outsideRule !== "no") flags.push(["warn", "Ask whether your outside scholarships will reduce the school's own aid."]);
  if (stu > STU_LIMIT_Y1) flags.push(["warn", `First-year federal student loans are usually capped at ${usd(STU_LIMIT_Y1)} for dependent students. Check this number.`]);
  if (par > PAR_YEAR || par * yrs > PAR_TOTAL) flags.push(["warn", `New Parent PLUS loans are capped at ${usd(PAR_YEAR)} a year and ${usd(PAR_TOTAL)} in total per student. Plan for the gap.`]);
  if (cashNow > 0 && opt.budget && cashNow > opt.budget) flags.push(["stop", `Your family would still owe about ${usd(cashNow - opt.budget)} a year more than your budget, even after loans and work-study.`]);
  else if (opt.budget && net > opt.budget && (stu || par)) flags.push(["warn", "The net price is over your budget, so this school only works with loans."]);
  return { coa, gift, stu, par, work, net, net4, coa4, stuTotal, parTotal, stuMo, parMo, interest, cashNow, flags };
}
function scoreAll(schools, weights, opt) {
  const cs = schools.map((s) => calc(s, opt));
  const nets = cs.filter((c) => c.coa).map((c) => c.net4);
  const min = nets.length ? Math.min(...nets) : 0;
  return schools.map((s, i) => {
    const c = cs[i];
    let tw = 0, tot = 0, rated = 0;
    CRIT.forEach(([k]) => {
      const w = weights[k] ?? 0; if (!w) return;
      let v = null;
      if (k === "cost") { if (c.coa) v = c.net4 <= 0 ? 1 : min / c.net4; }
      else if (s.ratings[k]) { v = (s.ratings[k] - 1) / 4; rated++; }
      if (v !== null) { tw += w; tot += w * v; }
    });
    return { id: s.id, score: tw ? Math.round((tot / tw) * 100) : null, rated, calc: c };
  });
}

/* ---------- small parts ---------- */
const Tick = ({ on, set, children, sub }) => (
  <label className="tick">
    <input type="checkbox" checked={!!on} onChange={(e) => set(e.target.checked)} />
    <span><span className="tickl">{children}</span>{sub && <span className="hint" style={{ display: "block", margin: "2px 0 0" }}>{sub}</span>}</span>
  </label>
);
const Chips = ({ list, value, set, label }) => (
  <div className="chips" role="group" aria-label={label}>
    {list.map(([v, t]) => <button key={v} type="button" className={"chip" + (value === v ? " on" : "")} onClick={() => set(value === v ? "" : v)}>{t}</button>)}
  </div>
);
const Money = ({ id, label, sub, value, set }) => (
  <div className="fd money">
    <label className="lb" htmlFor={id}>{label}</label>
    {sub && <p className="hint" style={{ margin: "-2px 0 5px" }}>{sub}</p>}
    <div className="mwrap"><span>$</span><input id={id} className="inp" inputMode="decimal" value={value ?? ""} placeholder="0"
      onChange={(e) => set(e.target.value.replace(/[^\d.,]/g, ""))} /><span className="per">per year</span></div>
  </div>
);
const Flag = ({ f }) => (
  <p className="flag" style={{ borderLeftColor: f[0] === "stop" ? FLAG : AMBER }}>
    <b style={{ color: f[0] === "stop" ? FLAG : AMBER }}>{f[0] === "stop" ? "Check this" : "Ask"} · </b>{f[1]}
  </p>
);

/* ============================================================ */
export default function App() {
  const saved = useMemo(() => store.get(), []);
  const [schools, setSchools] = useState((saved?.schools || []).map((s) => ({ ...blankSchool(), ...s })));
  const [weights, setWeights] = useState({ ...DEFAULT_W, ...(saved?.weights || {}) });
  const [opt, setOpt] = useState({ years: 4, growth: 3, rateStu: RATE_STU, ratePar: RATE_PAR, budget: 0, ...(saved?.opt || {}) });
  const [gut, setGut] = useState(saved?.gut || "");
  const [choice, setChoice] = useState(saved?.choice || "");
  const [why, setWhy] = useState(saved?.why || "");
  const [steps, setSteps] = useState(saved?.steps || {});
  const [tab, setTab] = useState("offers");
  const [openId, setOpenId] = useState(null);
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => { if (!store.set({ schools, weights, opt, gut, choice, why, steps })) setMsg("This browser is blocking saving. Your work will be lost when you close it."); }, [schools, weights, opt, gut, choice, why, steps]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3800); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab, openId]);

  const named = schools.filter((s) => s.name.trim());
  const scored = useMemo(() => scoreAll(named, weights, opt), [schools, weights, opt]);
  const byId = Object.fromEntries(scored.map((x) => [x.id, x]));
  const ranked = [...scored].filter((x) => x.score !== null).sort((a, b) => b.score - a.score);
  const nameOf = (id) => schools.find((s) => s.id === id)?.name || "";
  const cur = schools.find((s) => s.id === openId) || null;
  const upS = (id, patch) => setSchools((p) => p.map((s) => s.id === id ? { ...s, ...patch } : s));
  const upIn = (id, key, k, v) => setSchools((p) => p.map((s) => s.id === id ? { ...s, [key]: { ...s[key], [k]: v } } : s));

  const addSchool = () => {
    if (schools.length >= 4) { setMsg("Compare up to four finalists at a time."); return; }
    const s = blankSchool(); setSchools((p) => [...p, s]); setOpenId(s.id); setTab("offers");
  };
  const del = (id) => {
    if (confirm !== id) { setConfirm(id); setTimeout(() => setConfirm(""), 4000); return; }
    setSchools((p) => p.filter((s) => s.id !== id)); setOpenId(null); setConfirm("");
    if (choice === id) setChoice(""); if (gut === id) setGut("");
  };
  const copySummary = async () => {
    const lines = ["DECISION LAB SUMMARY", ""];
    named.forEach((s) => {
      const x = byId[s.id], c = x.calc;
      lines.push(`${s.name}${s.level ? " (" + s.level + ")" : ""}`);
      lines.push(`  Cost of attendance ${usd(c.coa)}/yr · Gift aid ${usd(c.gift)}/yr · Net price ${usd(c.net)}/yr · ${opt.years}-year net price ${usd(c.net4)}`);
      lines.push(`  Loans ${usd(c.stu + c.par)}/yr · Est. payment after college ${usd(c.stuMo + c.parMo)}/mo for 10 years`);
      if (x.score !== null) lines.push(`  Decision score ${x.score}/100`);
    });
    if (choice) lines.push("", `My choice: ${nameOf(choice)}`, why ? `Why: ${why}` : "");
    lines.push("", "Planning estimates only. Confirm every number with each school's financial aid office.");
    try { await navigator.clipboard.writeText(lines.filter((l) => l !== null).join("\n")); setMsg("Summary copied. Paste it into a note or an email to your family."); }
    catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); }
  };

  const tabs = [["offers", "Offers"], ["compare", "Compare"], ["decide", "Decide"], ["commit", "Commit"]];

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
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:12px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .inp{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:70px;resize:vertical;line-height:1.5;}
        .mwrap{display:flex;align-items:center;gap:6px;} .mwrap .inp{max-width:170px;} .mwrap span{font-size:13px;color:${MUTE};}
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
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
        .chip{font-family:inherit;font-size:13px;padding:8px 12px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;}
        .chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
        .flag{font-size:12.5px;line-height:1.5;margin:0 0 6px;padding:7px 10px;background:#fff;border:1px solid ${LINE};border-left:3px solid;border-radius:3px;}
        .tot{display:flex;justify-content:space-between;font-size:13.5px;padding:7px 0;border-top:1px solid #EDF0F5;}
        .tot b{font-variant-numeric:tabular-nums;}
        .scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -18px;padding:0 18px;}
        table.cmp{border-collapse:collapse;min-width:100%;background:#fff;border:1px solid ${LINE};font-size:13px;}
        table.cmp th,table.cmp td{padding:9px 10px;border-bottom:1px solid #EDF0F5;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;}
        table.cmp th:first-child,table.cmp td:first-child{text-align:left;white-space:normal;color:${MUTE};font-size:12px;min-width:150px;position:sticky;left:0;background:#fff;}
        table.cmp thead th{background:${NAVY};color:#fff;font-weight:600;font-size:12.5px;}
        table.cmp thead th:first-child{background:${NAVY};color:#fff;}
        table.cmp tr.key td{font-weight:700;font-size:14px;} table.cmp tr.key td:first-child{color:${INK};font-weight:600;font-size:12.5px;}
        .barrow{display:flex;align-items:center;gap:10px;margin:6px 0;font-size:12.5px;}
        .barrow .nm{flex:0 0 120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
        .barrow .tr{flex:1;height:12px;background:#E4E8EF;border-radius:6px;overflow:hidden;} .barrow .tr>div{height:100%;border-radius:6px;}
        .barrow b{flex:0 0 78px;text-align:right;font-variant-numeric:tabular-nums;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        details summary{cursor:pointer;font-size:12.5px;font-weight:600;color:${NAVY2};}
        .warnbox{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:12px 14px;margin-bottom:12px;}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;gap:0;} .barrow .nm{flex-basis:90px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level VI · Step 12<br />Decision Lab</span>
        </div>
        <div className="tabs">
          {tabs.map(([v, t]) => (
            <button key={v} type="button" className="tb" onClick={() => { setTab(v); setOpenId(null); }}
              style={{ color: tab === v ? "#fff" : "#8FA3BF", borderBottomColor: tab === v ? GOLD : "transparent", fontWeight: tab === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ================= OFFERS: list ================= */}
        {tab === "offers" && !cur && (
          <div>
            <h1 className="t">Compare your offers on what they really cost</h1>
            <p className="lead">Enter each finalist's cost of attendance and aid offer the way it appears on the aid letter. The lab separates money you keep from money you repay, shows the four-year cost, and then helps you weigh everything else that matters.</p>
            <div className="card">
              <div className="fd" style={{ marginBottom: 6 }}>
                <label className="lb" htmlFor="bud">What can your family pay each year, before any loans?</label>
                <p className="hint" style={{ margin: "-2px 0 5px" }}>Optional. Talk with your family first. It lets the lab flag schools that only work with loans.</p>
                <div className="mwrap"><span>$</span><input id="bud" className="inp" inputMode="decimal" value={opt.budget || ""} placeholder="0" onChange={(e) => setOpt({ ...opt, budget: num(e.target.value) })} /><span className="per">per year</span></div>
              </div>
            </div>
            {schools.map((s) => {
              const c = calc(s, opt); const stops = c.flags.filter((f) => f[0] === "stop").length;
              return (
                <button key={s.id} type="button" className="ecard" onClick={() => setOpenId(s.id)}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: "0 0 3px", fontSize: 14.5, fontWeight: 600 }}>{s.name || "Unnamed school"}</p>
                      <p className="hint" style={{ margin: 0 }}>{s.level || "Level not set"}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{c.coa ? usd(c.net) : "—"}</p>
                      <p className="hint" style={{ margin: 0 }}>net price a year</p>
                    </div>
                  </div>
                  {c.flags.length > 0 && <p className="hint" style={{ margin: "8px 0 0", color: stops ? FLAG : AMBER, fontWeight: 600 }}>{c.flags.length} thing{c.flags.length === 1 ? "" : "s"} to check or ask</p>}
                </button>
              );
            })}
            <button type="button" className="btn" style={{ width: "100%", marginTop: 4 }} disabled={schools.length >= 4} onClick={addSchool}>
              {schools.length >= 4 ? "Four finalists is the limit" : schools.length ? "Add another school" : "Add your first school"}</button>
            {!schools.length && <p className="n" style={{ marginTop: 12 }}>Start with your finalists: two to four schools you have an admission or aid offer from, or expect one.</p>}
            <details style={{ marginTop: 18 }}>
              <summary>How the numbers work</summary>
              <p className="hint" style={{ marginTop: 8 }}><b>Cost of attendance</b> is the school's full yearly budget for a student: tuition, housing, food, books, travel and personal costs. <b>Gift aid</b> is money you don't repay: scholarships and grants. <b>Net price</b> is cost of attendance minus gift aid. That's what college really costs your family.</p>
              <p className="hint">Loans and work-study help you pay the net price, but they don't lower it. Loans come back as payments after college, with interest.</p>
              <p className="hint">The {opt.years}-year cost assumes the cost of attendance rises {opt.growth}% a year and your gift aid stays the same, which is common. Ask each school whether its aid rises with tuition.</p>
              <p className="hint">Loan payments assume a standard 10-year plan at the 2026–27 federal rates: {opt.rateStu}% for undergraduate Direct loans and {opt.ratePar}% for Parent PLUS loans. New Parent PLUS loans are capped at {usd(PAR_YEAR)} a year and {usd(PAR_TOTAL)} per student since July 1, 2026.</p>
              <div className="row2" style={{ marginTop: 8 }}>
                <div className="fd"><label className="lb" htmlFor="gr">Yearly cost increase (%)</label><input id="gr" className="inp" inputMode="decimal" value={opt.growth} onChange={(e) => setOpt({ ...opt, growth: num(e.target.value) })} /></div>
                <div className="fd"><label className="lb" htmlFor="yr">Years in college</label><input id="yr" className="inp" inputMode="numeric" value={opt.years} onChange={(e) => setOpt({ ...opt, years: Math.max(1, Math.min(6, Math.round(num(e.target.value)) || 1)) })} /></div>
              </div>
              <p className="hint">This is a planning tool, not financial advice. Confirm every number with each school's financial aid office.</p>
            </details>
          </div>
        )}

        {/* ================= OFFERS: one school ================= */}
        {tab === "offers" && cur && (() => {
          const c = calc(cur, opt);
          return (
            <div>
              <button type="button" className="mini" style={{ marginBottom: 14 }} onClick={() => setOpenId(null)}>← All schools</button>
              <div className="card">
                <div className="fd"><label className="lb" htmlFor="sn">School</label><input id="sn" className="inp" value={cur.name} onChange={(e) => upS(cur.id, { name: e.target.value })} placeholder="Use the same name as on your college list" /></div>
                <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="sl">Level</label>
                  <select id="sl" className="sel" value={cur.level} onChange={(e) => upS(cur.id, { level: e.target.value })}><option value="">Choose</option>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></div>
              </div>

              <p className="secn">Cost of attendance</p>
              <p className="n">From the aid letter or the school's cost of attendance page. If you only have one total, put it in Tuition and fees and the lab will flag it.</p>
              <div className="card">
                {COA.map(([k, l]) => <Money key={k} id={"c" + k} label={l} value={cur.coa[k]} set={(v) => upIn(cur.id, "coa", k, v)} />)}
                <div className="tot"><span>Cost of attendance</span><b>{usd(c.coa)}</b></div>
              </div>

              <p className="secn">Money you keep</p>
              <div className="card">
                {GIFT.map(([k, l, sub]) => <Money key={k} id={"g" + k} label={l} sub={sub} value={cur.aid[k]} set={(v) => upIn(cur.id, "aid", k, v)} />)}
                <div className="tot"><span>Gift aid</span><b style={{ color: GREEN }}>{usd(c.gift)}</b></div>
                <div className="tot"><span><b style={{ color: INK }}>Net price</b> (what college really costs)</span><b style={{ fontSize: 16 }}>{usd(c.net)}</b></div>
              </div>

              <p className="secn">Money you repay or earn</p>
              <div className="card">
                {SELF.map(([k, l, sub]) => <Money key={k} id={"l" + k} label={l} sub={sub} value={cur.aid[k]} set={(v) => upIn(cur.id, "aid", k, v)} />)}
                <div className="tot"><span>Your family pays now, after loans and work-study</span><b>{usd(Math.max(0, c.cashNow))}</b></div>
                {(c.stu + c.par) > 0 && <div className="tot"><span>Estimated loan payment after college</span><b>{usd(c.stuMo + c.parMo)}/mo</b></div>}
              </div>

              <p className="secn">Questions for the aid office and coach</p>
              <div className="card">
                {num(cur.aid.athletic) > 0 && <>
                  <div className="fd"><label className="lb">How long is the athletic aid guaranteed?</label>
                    <Chips label="Athletic aid length" value={cur.multiYear} set={(v) => upS(cur.id, { multiYear: v })} list={[["multi", "More than one year, in writing"], ["one", "One year at a time"], ["", "Don't know yet"]].filter(([v]) => v)} /></div>
                  <div className="fd"><label className="lb">Do you know what happens to it if you're injured or the coach leaves?</label>
                    <Chips label="Injury" value={cur.injury} set={(v) => upS(cur.id, { injury: v })} list={[["yes", "Yes, I asked"], ["no", "Not yet"]]} /></div>
                </>}
                {num(cur.aid.merit) > 0 && <div className="fd"><label className="lb" htmlFor="mk">What keeps the merit scholarship?</label><input id="mk" className="inp" value={cur.meritKeep} onChange={(e) => upS(cur.id, { meritKeep: e.target.value })} placeholder="e.g. 3.0 GPA, full-time enrollment" /></div>}
                {num(cur.aid.outside) > 0 && <div className="fd"><label className="lb">Will outside scholarships reduce the school's aid?</label>
                  <Chips label="Outside rule" value={cur.outsideRule} set={(v) => upS(cur.id, { outsideRule: v })} list={[["no", "No, I checked"], ["yes", "Yes, partly"], ["unk", "Don't know"]]} /></div>}
                <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="nt">Notes</label><textarea id="nt" className="inp ta" value={cur.notes} onChange={(e) => upS(cur.id, { notes: e.target.value })} placeholder="Deadlines, who you talked to, what's still open" /></div>
              </div>

              {c.flags.length > 0 && <><p className="secn">Check or ask</p>{c.flags.map((f, i) => <Flag key={i} f={f} />)}</>}

              <div style={{ textAlign: "center", marginTop: 22 }}>
                <button type="button" className="mini" onClick={() => del(cur.id)}>{confirm === cur.id ? "Tap again to remove this school" : "Remove school"}</button>
              </div>
            </div>
          );
        })()}

        {/* ================= COMPARE ================= */}
        {tab === "compare" && (
          <div>
            <h1 className="t">The true cost, side by side</h1>
            {named.length < 2 ? <p className="n">Add at least two schools with a name on the Offers tab to compare them.</p> : (() => {
              const cs = named.map((s) => byId[s.id].calc);
              const max4 = Math.max(...cs.map((c) => c.net4), 1);
              const min4 = Math.min(...cs.filter((c) => c.coa).map((c) => c.net4));
              const rows = [
                ["Cost of attendance", (c) => usd(c.coa)],
                ["Gift aid (you keep)", (c) => usd(c.gift)],
                ["Net price per year", (c) => usd(c.net), true],
                [`Net price over ${opt.years} years`, (c) => usd(c.net4), true],
                ["Loans per year", (c) => usd(c.stu + c.par)],
                ["Work-study per year", (c) => usd(c.work)],
                ["Family pays now, per year", (c) => usd(Math.max(0, c.cashNow))],
                [`Loans after ${opt.years} years`, (c) => usd(c.stuTotal + c.parTotal)],
                ["Payment after college", (c) => c.stuTotal + c.parTotal ? usd(c.stuMo + c.parMo) + "/mo" : "—"],
                ["Interest over 10 years", (c) => c.stuTotal + c.parTotal ? usd(c.interest) : "—"],
              ];
              return (<>
                <p className="n">The sticker price doesn't matter much. Compare the net price, which is what's left after money you keep, and the loans, which come back with interest.</p>
                <div className="card">
                  <p className="lb" style={{ marginBottom: 8 }}>Net price over {opt.years} years</p>
                  {named.map((s, i) => (
                    <div key={s.id} className="barrow">
                      <span className="nm">{s.name}</span>
                      <div className="tr"><div style={{ width: `${(cs[i].net4 / max4) * 100}%`, background: cs[i].net4 === min4 ? GREEN : NAVY2 }} /></div>
                      <b>{usd(cs[i].net4)}</b>
                    </div>
                  ))}
                  {named.length > 1 && isFinite(min4) && <p className="hint" style={{ margin: "8px 0 0" }}>The most expensive option costs {usd(max4 - min4)} more than the least expensive over {opt.years} years.</p>}
                </div>
                <div className="scroll">
                  <table className="cmp">
                    <thead><tr><th>Per year unless noted</th>{named.map((s) => <th key={s.id}>{s.name}</th>)}</tr></thead>
                    <tbody>{rows.map(([l, f, key]) => <tr key={l} className={key ? "key" : ""}><td>{l}</td>{cs.map((c, i) => <td key={i}>{c.coa ? f(c) : "—"}</td>)}</tr>)}</tbody>
                  </table>
                </div>
                {named.some((s) => byId[s.id].calc.flags.length) && <>
                  <p className="secn">Still to check</p>
                  {named.map((s) => byId[s.id].calc.flags.length > 0 && (
                    <div key={s.id} style={{ marginBottom: 10 }}><p className="lb">{s.name}</p>{byId[s.id].calc.flags.map((f, i) => <Flag key={i} f={f} />)}</div>
                  ))}
                </>}
                <p className="hint" style={{ marginTop: 14 }}>Estimates for planning only. Confirm every number with each school's financial aid office.</p>
              </>);
            })()}
          </div>
        )}

        {/* ================= DECIDE ================= */}
        {tab === "decide" && (
          <div>
            <h1 className="t">Decide with your priorities, not just the price</h1>
            {named.length < 2 ? <p className="n">Add at least two schools on the Offers tab first.</p> : (<>
              <p className="lead">First set how much each thing matters to you. Then rate each school. Cost is scored for you from your numbers.</p>

              <p className="secn">1 · What matters to you</p>
              <div className="card">
                {CRIT.map(([k, l, sub]) => (
                  <div key={k} className="fd">
                    <p className="lb" style={{ marginBottom: 2 }}>{l}</p>
                    {sub && <p className="hint" style={{ margin: "0 0 5px" }}>{sub}</p>}
                    <div className="chips" style={{ marginBottom: 0 }}>
                      {[[0, "Not a factor"], [1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5 · Matters most"]].map(([v, t]) => (
                        <button key={v} type="button" className={"chip" + (weights[k] === v ? " on" : "")} onClick={() => setWeights({ ...weights, [k]: v })}>{t}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="secn">2 · Rate each school</p>
              <p className="n">1 is weak, 5 is excellent. Use what you saw on visits and heard from coaches and players. Your College Fit Tool results and Campus Visit Scorecard help here.</p>
              {named.map((s) => (
                <div key={s.id} className="card">
                  <p style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 600 }}>{s.name}</p>
                  {CRIT.filter(([k]) => k !== "cost" && weights[k]).map(([k, l]) => (
                    <div key={k} className="fd" style={{ marginBottom: 8 }}>
                      <p className="hint" style={{ margin: "0 0 4px", color: INK, fontWeight: 600 }}>{l}</p>
                      <div className="chips" style={{ marginBottom: 0 }}>
                        {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={"chip" + (s.ratings[k] === n ? " on" : "")} onClick={() => upIn(s.id, "ratings", k, s.ratings[k] === n ? 0 : n)}>{n}</button>)}
                      </div>
                    </div>
                  ))}
                  <div className="row2" style={{ marginTop: 6 }}>
                    <div className="fd"><label className="lb">Fit % (College Fit Tool)</label><input className="inp" inputMode="numeric" value={s.fitPct} onChange={(e) => upS(s.id, { fitPct: e.target.value.replace(/[^\d]/g, "").slice(0, 3) })} placeholder="optional" /></div>
                    <div className="fd"><label className="lb">Visit score</label><input className="inp" inputMode="numeric" value={s.visit} onChange={(e) => upS(s.id, { visit: e.target.value.replace(/[^\d.]/g, "").slice(0, 5) })} placeholder="optional" /></div>
                  </div>
                  <div className="fd" style={{ marginBottom: 0 }}><label className="lb">If an injury ended your playing career, would you still be happy here?</label>
                    <Chips label="Injury test" value={s.brokenLeg} set={(v) => upS(s.id, { brokenLeg: v })} list={[["yes", "Yes"], ["maybe", "Maybe"], ["no", "No"]]} /></div>
                </div>
              ))}

              <p className="secn">3 · Your gut</p>
              <div className="card">
                <p className="lb">If you had to sign today, which school would it be?</p>
                <Chips label="Gut choice" value={gut} set={setGut} list={named.map((s) => [s.id, s.name])} />
              </div>

              <p className="secn">Result</p>
              <div className="card">
                {ranked.length === 0 && <p className="hint" style={{ margin: 0 }}>Enter costs or ratings to see a result.</p>}
                {ranked.map((x, i) => {
                  const s = schools.find((y) => y.id === x.id);
                  const need = CRIT.filter(([k]) => k !== "cost" && weights[k]).length;
                  return (
                    <div key={x.id} style={{ padding: "8px 0", borderBottom: "1px solid #EDF0F5" }}>
                      <div className="barrow" style={{ margin: 0 }}>
                        <span className="nm" style={{ fontWeight: i === 0 ? 700 : 500 }}>{i + 1}. {s.name}</span>
                        <div className="tr"><div style={{ width: `${x.score}%`, background: i === 0 ? GOLD : NAVY2 }} /></div>
                        <b>{x.score}</b>
                      </div>
                      <p className="hint" style={{ margin: "3px 0 0" }}>
                        {x.rated < need ? `${need - x.rated} rating${need - x.rated === 1 ? "" : "s"} missing · ` : ""}
                        {s.brokenLeg === "no" ? "Fails the injury test · " : s.brokenLeg === "maybe" ? "Unsure on the injury test · " : ""}
                        {s.fitPct ? `Fit ${s.fitPct}% · ` : ""}{x.calc.coa ? `${usd(x.calc.net4)} over ${opt.years} years` : "No cost entered"}
                      </p>
                    </div>
                  );
                })}
                {ranked.length > 1 && gut && ranked[0].id !== gut && (
                  <div className="warnbox" style={{ marginTop: 12, marginBottom: 0 }}>
                    <p style={{ margin: "0 0 4px", fontSize: 13.5, fontWeight: 600 }}>Your gut picked {nameOf(gut)}. The ratings picked {nameOf(ranked[0].id)}.</p>
                    <p className="hint" style={{ margin: 0 }}>That's worth a conversation, not a coin flip. What does your gut know that your ratings don't? Maybe one thing matters more than you weighted it, or a rating needs another look.</p>
                  </div>
                )}
                {ranked.length > 1 && gut && ranked[0].id === gut && <p className="hint" style={{ marginTop: 10, color: GREEN, fontWeight: 600 }}>Your gut and your ratings agree on {nameOf(gut)}.</p>}
                {ranked.length > 1 && schools.find((s) => s.id === ranked[0].id)?.brokenLeg === "no" && <p className="hint" style={{ marginTop: 8, color: FLAG, fontWeight: 600 }}>Your top school fails the injury test. Think hard about that: most college athletes' careers end before they expect.</p>}
              </div>
              <p className="hint">The score is a guide for the conversation with your family, not the decision itself.</p>
            </>)}
          </div>
        )}

        {/* ================= COMMIT ================= */}
        {tab === "commit" && (
          <div>
            <h1 className="t">Make it official</h1>
            <div className="card">
              <p className="lb">My choice</p>
              {named.length ? <Chips label="Choice" value={choice} set={setChoice} list={named.map((s) => [s.id, s.name])} /> : <p className="hint">Add your schools on the Offers tab first.</p>}
              <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="why">Why this school? In two or three sentences.</label>
                <textarea id="why" className="inp ta" value={why} onChange={(e) => setWhy(e.target.value)} placeholder="You'll want to remember this on a hard day in season." /></div>
            </div>
            <p className="secn">Steps</p>
            <div className="card">
              {STEPS.map(([k, l, sub]) => <Tick key={k} on={steps[k]} set={(v) => setSteps({ ...steps, [k]: v })} sub={sub}>{l}</Tick>)}
            </div>
            {choice && STEPS.every(([k]) => steps[k]) && <p className="hint" style={{ color: GREEN, fontWeight: 600 }}>Done. Tick "Accepted" for {nameOf(choice)} on your Recruiting Checklist.</p>}
            <button type="button" className="btn" style={{ width: "100%", marginTop: 8 }} disabled={!named.length} onClick={copySummary}>Copy my decision summary</button>
            <p className="hint" style={{ marginTop: 8 }}>A plain-text summary of every school's numbers, your scores and your choice, to share with your family or counselor.</p>
            <button type="button" className="mini" style={{ marginTop: 18 }} onClick={() => {
              if (confirm !== "reset") { setConfirm("reset"); setTimeout(() => setConfirm(""), 4000); return; }
              setSchools([]); setWeights(DEFAULT_W); setGut(""); setChoice(""); setWhy(""); setSteps({}); setConfirm(""); setMsg("Everything cleared.");
            }}>{confirm === "reset" ? "Tap again to clear everything" : "Clear everything"}</button>
          </div>
        )}
      </div>

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
