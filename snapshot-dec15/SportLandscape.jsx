import React, { useState, useEffect, useMemo } from "react";
import { TEAMS, SPORT_TEAMS, SOURCES } from "./data.js";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD · My Sport Landscape
   Level I · Step 2 · Know the Landscape. A student picks a sport and gets the landscape
   for it (where the roster spots are, the odds, contact rules, money and the time
   commitment), then takes a 10-question check. Passing (8 of 10) gives a done line that
   ticks CRR-L1-S02-M1, -M2 and -M4 on the dashboard Roadmap.
   Follows the CRR Tool Record Spec: saves on this device only, shared profile, crr.record/v1.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", GOLD_INK = "#86671C", PAPER = "#EEF1F6";
const LINE = "#D5DBE5", MUTE = "#5C6B82", BODY = "#33455F";
const C1 = "#14233F", C2 = "#2F5D8C", C3 = "#C9A227";
const KEY = "crs:sportlandscape:v1", PROFILE = "crs:profile:v1";
const DONE = ["CRR-L1-S02-M1", "CRR-L1-S02-M2", "CRR-L1-S02-M4"];
const PASS = 8;
const load = (k) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const save = (k, o) => { try { window.localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} };
const fmt = (n) => n.toLocaleString("en-US");
const approx = (n) => { const r = n >= 10000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10; return fmt(r); };
const today = () => new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const iso = () => new Date().toISOString().slice(0, 10);
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const uniq = (arr) => [...new Set(arr)];
const pct = (x) => `${x}%`;

/* ---------- the 10-question check, built from the sport's own data ---------- */
function buildQuiz(T) {
  const divs = [["Division I", T.d1], ["Division II", T.d2], ["Division III", T.d3]];
  const most = divs.reduce((a, b) => (b[1] > a[1] ? b : a))[0];
  const oddsOpts = uniq([pct(T.o), pct(Math.round(T.o * 3)), pct(Math.max(0.5, Math.round((T.o / 3) * 10) / 10)), "25%"]).slice(0, 4);
  const d1Opts = uniq([pct(T.d1), pct(Math.round(T.d1 * 4)), pct(T.o === T.d1 ? T.o + 5 : T.o), "10%"]).slice(0, 4);
  const DATES = ["June 15 after sophomore year", "August 1 before junior year", "August 1 of junior year", "September 1 of junior year", "January 1 of freshman year", "June 1 after sophomore year", "September 1 of senior year"];
  const dateOpts = (right) => uniq([right, ...shuffle(DATES.filter((d) => d !== right))]).slice(0, 4);
  const rosterOpts = uniq([T.roster, Math.round(T.roster * 0.6), Math.round(T.roster * 1.5), T.roster + 10]).map(String).slice(0, 4);
  return [
    { q: `About what share of high school ${T.team.toLowerCase()} players go on to play in the NCAA, in any division?`, a: pct(T.o), opts: oddsOpts,
      why: `About ${T.o}%, or roughly ${Math.round(T.o)} out of every 100. Most college opportunities in your sport are outside Division I.` },
    { q: `Which NCAA division has the most ${T.team.toLowerCase()} roster spots?`, a: most, opts: ["Division I", "Division II", "Division III"],
      why: `${most}: ${pct(Math.max(T.d1, T.d2, T.d3))} of high school players end up there, compared with ${pct(T.d1)} in Division I.` },
    { q: `About what share of high school ${T.team.toLowerCase()} players play Division I?`, a: pct(T.d1), opts: d1Opts,
      why: `About ${T.d1}%. That's why a good target list spans more than one level.` },
    { q: `In ${T.team.toLowerCase()}, when can Division I coaches start calling and messaging you?`, a: T.rules.calls, opts: dateOpts(T.rules.calls),
      why: `${T.rules.calls}. Before that, you can still email coaches; they just can't answer with recruiting talk yet.` },
    { q: `In ${T.team.toLowerCase()}, when can you take your first Division I official visit?`, a: T.rules.visits, opts: dateOpts(T.rules.visits),
      why: `${T.rules.visits}. On an official visit, the college pays.` },
    { q: "When can you take your first Division III official visit?", a: "January 1 of junior year", opts: ["January 1 of junior year", "August 1 before junior year", "September 1 of senior year", "Any time in high school"],
      why: "January 1 of junior year. Unofficial visits, where your family pays, can happen earlier." },
    { q: "Division III schools don't give athletic scholarships. How do Division III athletes pay for college?", a: "Academic merit and need-based aid", opts: ["Academic merit and need-based aid", "They can't get any aid", "Name, image and likeness deals only", "Their high school pays"],
      why: "Academic merit and need-based aid, the same as any student. Strong grades are a DIII athlete's scholarship." },
    { q: "In season, what's the most required athletic time a Division I team can ask of you each week?", a: "20 hours", opts: ["10 hours", "20 hours", "30 hours", "40 hours"],
      why: "20 hours a week, no more than 4 a day, with one day off. A game day counts as 3 hours." },
    { q: "Which of these does NOT count toward those 20 hours?", a: "Study hall", opts: ["Practice", "Watching film with the team", "Study hall", "Required weightlifting"],
      why: "Study hall. Anything sport-related counts; academics, rehab, compliance meetings and community service don't. The real week is longer than 20 hours." },
    { q: `At Division I schools in the House settlement, what's the most players a ${T.team.toLowerCase()} roster can carry?`, a: String(T.roster), opts: rosterOpts,
      why: `${T.roster}. Those schools can offer scholarships up to the roster limit, so walk-on spots can be tighter.` },
  ].map((x) => ({ ...x, opts: shuffle(x.opts) }));
}

export default function App() {
  const saved = useMemo(() => load(KEY) || {}, []);
  const prof = useMemo(() => load(PROFILE) || {}, []);
  const guess = () => {
    if (saved.team && TEAMS[saved.team]) return saved.team;
    const list = SPORT_TEAMS[prof.sport]; if (!list) return null;
    if (list.length === 1) return list[0];
    return /women|girl/i.test(prof.team || "") ? list.find((k) => /Women/.test(TEAMS[k].team)) : list[0];
  };
  const [teamKey, setTeamKey] = useState(guess());
  const [sport, setSport] = useState(teamKey ? TEAMS[teamKey].sport : (SPORT_TEAMS[prof.sport] ? prof.sport : null));
  const [view, setView] = useState("land");
  const [quiz, setQuiz] = useState([]);
  const [qi, setQi] = useState(0);
  const [pick, setPick] = useState(null);
  const [right, setRight] = useState(0);
  const [best, setBest] = useState(saved.best || {});
  const [passedOn, setPassedOn] = useState(saved.passedOn || "");
  const [msg, setMsg] = useState("");
  const T = teamKey ? TEAMS[teamKey] : null;

  useEffect(() => { save(KEY, { team: teamKey, best, passedOn }); }, [teamKey, best, passedOn]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 2800); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const chooseSport = (s) => {
    setSport(s); const list = SPORT_TEAMS[s];
    const k = list.length === 1 ? list[0] : null; setTeamKey(k); setView("land");
    if (k) writeProfile(k);
  };
  const chooseTeam = (k) => { setTeamKey(k); setView("land"); writeProfile(k); };
  const writeProfile = (k) => {
    const t = TEAMS[k]; const p = load(PROFILE) || {};
    const team = /Women/.test(t.team) ? "Women's / Girls'" : /Men/.test(t.team) ? "Men's / Boys'" : p.team || "";
    save(PROFILE, { ...p, sport: t.sport, team, updated: iso() });
  };
  const startQuiz = () => { setQuiz(buildQuiz(T)); setQi(0); setPick(null); setRight(0); setView("quiz"); };
  const answer = (o) => { if (pick) return; setPick(o); if (o === quiz[qi].a) setRight((r) => r + 1); };
  const nextQ = () => {
    if (qi + 1 < quiz.length) { setQi(qi + 1); setPick(null); return; }
    const score = right;
    setBest((b) => ({ ...b, [teamKey]: Math.max(b[teamKey] || 0, score) }));
    if (score >= PASS && !passedOn) setPassedOn(iso());
    setView("result");
  };
  const passed = !!passedOn;
  const doneLine = `CRR done: ${DONE.join(", ")} | My Sport Landscape | ${today()}`;
  const record = () => JSON.stringify({
    schema: "crr.record/v1",
    tool: { id: "sport-landscape", name: "My Sport Landscape", version: "1.0.0" },
    framework: { level: 1, levelName: "Launch", step: 2, stepName: "Know the Landscape", code: "CRR-L1-S02", milestones: { levels: DONE[0], odds: DONE[1], rules: DONE[2] } },
    done: passed ? DONE : [],
    exportedAt: new Date().toISOString(),
    student: { first: prof.first || "", last: prof.last || "", grad: prof.grad || "", school: prof.school || "", sport: T ? T.sport : prof.sport || "", team: prof.team || "", position: prof.position || "" },
    status: { complete: passed, passedOn, best },
    data: { team: T ? T.team : "" },
  }, null, 2);
  const copy = (txt, note) => {
    try { navigator.clipboard.writeText(txt).then(() => setMsg(note), () => fallback(txt, note)); } catch (e) { fallback(txt, note); }
  };
  const fallback = (txt, note) => {
    const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); setMsg(note); } catch (e) { setMsg("Select the text and copy it."); } document.body.removeChild(ta);
  };

  const Q = view === "quiz" ? quiz[qi] : null;

  return (
    <div className="sl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap');
        .sl{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding-bottom:60px;-webkit-font-smoothing:antialiased;}
        .sl *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:11px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:10;}
        .bar img{width:26px;} .bar .bt{flex:1;line-height:1.2;} .bar b{font-size:13px;letter-spacing:.03em;} .bar small{display:block;font-size:10.5px;color:#A9B8CE;letter-spacing:.04em;}
        .bar button{font-family:inherit;font-size:12px;background:none;border:1px solid #3A4D6E;color:#fff;border-radius:3px;padding:6px 10px;cursor:pointer;}
        .w{max-width:760px;margin:0 auto;padding:22px 18px 0;}
        h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:27px;line-height:1.2;margin:0 0 6px;}
        h2{font-size:17px;margin:0 0 4px;color:${NAVY};}
        .eyebrow{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${GOLD_INK};margin:0 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:${BODY};margin:0 0 16px;}
        .n{font-size:13.5px;line-height:1.55;color:${MUTE};margin:0 0 10px;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px;}
        .chip{font-family:inherit;font-size:14px;font-weight:600;padding:9px 14px;border-radius:22px;border:1px solid ${LINE};background:#fff;color:${INK};cursor:pointer;}
        .chip.on{background:${NAVY};color:#fff;border-color:${NAVY};}
        .chip:focus-visible,.btn:focus-visible,.opt:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:6px;padding:16px 16px 12px;margin:12px 0;}
        .src{font-size:11px;color:#8A93A3;margin:10px 0 0;line-height:1.4;}
        .big{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 2px;} .big>div{flex:1;min-width:150px;background:${PAPER};border-radius:4px;padding:10px 12px;}
        .bn{font-family:'IBM Plex Serif',Georgia,serif;font-size:24px;font-weight:700;line-height:1.1;} .bl{font-size:12px;color:${MUTE};}
        .bars{margin-top:8px;} .brow{display:grid;grid-template-columns:96px 1fr 120px;align-items:center;gap:10px;margin:7px 0;font-size:13px;}
        .btrack{height:16px;background:${PAPER};border-radius:3px;overflow:hidden;} .btrack>div{height:100%;border-radius:3px;}
        .bv{font-size:12.5px;color:${BODY};text-align:right;}
        .dots{display:grid;grid-template-columns:repeat(20,1fr);gap:4px;margin:10px 0 6px;max-width:420px;} .dots i{aspect-ratio:1;border-radius:50%;background:#DDE2EA;}
        .key{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:${BODY};} .key span{display:inline-flex;align-items:center;gap:5px;} .key i{width:10px;height:10px;border-radius:50%;display:inline-block;}
        table.t{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:6px;} .t th{text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:${MUTE};padding:6px 8px;border-bottom:1px solid ${LINE};}
        .t td{padding:8px;border-bottom:1px solid #EDF0F4;vertical-align:top;line-height:1.45;} .t td:first-child{font-weight:600;white-space:nowrap;}
        .note{background:#F4EFE2;border-left:3px solid ${GOLD};padding:9px 12px;font-size:13.5px;color:${BODY};margin-top:10px;line-height:1.5;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn.gold{background:${GOLD};color:${INK};} .btn.gh{background:#fff;color:${INK};border:1px solid ${LINE};font-weight:500;}
        .opts{display:flex;flex-direction:column;gap:8px;margin-top:14px;}
        .opt{font-family:inherit;text-align:left;font-size:15px;padding:13px 14px;border:1px solid ${LINE};border-radius:4px;background:#fff;color:${INK};cursor:pointer;}
        .opt.ok{border-color:#1F7A4D;background:#E7F4EC;} .opt.no{border-color:#B44;background:#FBECEC;}
        .prog{height:5px;background:#DDE2EA;border-radius:3px;overflow:hidden;margin:6px 0 14px;} .prog>div{height:100%;background:${GOLD};}
        .doneline{font-family:ui-monospace,Menlo,monospace;font-size:12.5px;background:${PAPER};border:1px dashed #AEB7C4;padding:10px;border-radius:4px;word-break:break-word;margin:8px 0;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:22px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;}
        @media (max-width:520px){.brow{grid-template-columns:80px 1fr 92px;}}
      `}</style>

      <div className="bar">
        <img src={LOGO} alt="" />
        <div className="bt"><b>MY SPORT LANDSCAPE</b><small>Level I · Step 2 · Know the Landscape</small></div>
        {view !== "land" && <button type="button" onClick={() => setView("land")}>Back to my sport</button>}
      </div>

      {view === "land" && (
        <div className="w">
          <p className="eyebrow">College Recruiting Standard · Step 2</p>
          <h1>Know the landscape of your sport</h1>
          <p className="lead">Pick your sport to see where the college roster spots are, your real odds, when coaches can contact you, and what it takes. Then check what you learned.</p>

          <div className="card">
            <h2>Your sport</h2>
            <div className="chips">{Object.keys(SPORT_TEAMS).map((s) => <button key={s} type="button" className={"chip" + (sport === s ? " on" : "")} onClick={() => chooseSport(s)}>{s}</button>)}</div>
            {sport && SPORT_TEAMS[sport].length > 1 && <div className="chips">{SPORT_TEAMS[sport].map((k) => <button key={k} type="button" className={"chip" + (teamKey === k ? " on" : "")} onClick={() => chooseTeam(k)}>{TEAMS[k].team}</button>)}</div>}
            <p className="n" style={{ marginTop: 8, marginBottom: 0 }}>This first version covers five sports. More are coming.</p>
          </div>

          {T && <>
            <div className="card">
              <h2>{T.team} at a glance</h2>
              <div className="big">
                <div><div className="bn">{fmt(T.hs)}</div><div className="bl">high school players</div></div>
                <div><div className="bn">{fmt(T.ncaa)}</div><div className="bl">NCAA athletes</div></div>
                <div><div className="bn">{T.o}%</div><div className="bl">of high school players go on to the NCAA</div></div>
              </div>
              <p className="src">Source: {SOURCES.odds}.</p>
            </div>

            <div className="card">
              <h2>Out of 100 high school players</h2>
              <p className="n">Each dot is one high school {T.team.toLowerCase()} player. The colored dots play in the NCAA.</p>
              {(() => { const a = Math.round(T.d1), b = Math.round(T.d2), c = Math.round(T.d3); return <>
                <div className="dots" aria-label={`Out of 100 players, about ${a} play Division I, ${b} Division II and ${c} Division III.`}>
                  {Array.from({ length: 100 }, (_, i) => <i key={i} style={{ background: i < a ? C1 : i < a + b ? C2 : i < a + b + c ? C3 : undefined }} />)}
                </div>
                <div className="key"><span><i style={{ background: C1 }} />Division I: about {a}</span><span><i style={{ background: C2 }} />Division II: about {b}</span><span><i style={{ background: C3 }} />Division III: about {c}</span><span><i style={{ background: "#DDE2EA" }} />Not in the NCAA: about {100 - a - b - c}</span></div>
              </>; })()}
              <p className="n" style={{ marginTop: 10 }}>The gray dots aren't the end of the story. The NAIA, junior colleges and club teams aren't in these numbers, and an informed choice to take a different path counts as success too.</p>
            </div>

            <div className="card">
              <h2>Where the NCAA roster spots are</h2>
              <div className="bars">
                {[["Division I", T.d1, C1], ["Division II", T.d2, C2], ["Division III", T.d3, C3]].map(([nm, p, col]) => (
                  <div className="brow" key={nm}><span>{nm}</span><div className="btrack"><div style={{ width: `${(p / Math.max(T.d1, T.d2, T.d3)) * 100}%`, background: col }} /></div><span className="bv">{p}% · about {approx((p / 100) * T.hs)}</span></div>
                ))}
              </div>
              <p className="n" style={{ marginTop: 8 }}>Percent of high school players who reach each division, and about how many athletes that is. Also check the <b>NAIA</b> (playnaia.org) and <b>junior colleges</b> (njcaa.org); both have {T.sport.toLowerCase()} programs.</p>
              <p className="src">Source: {SOURCES.odds}. Athlete counts are estimates.</p>
            </div>

            <div className="card">
              <h2>When coaches can contact you</h2>
              <table className="t"><thead><tr><th>Division I · {T.team}</th><th>Starts</th></tr></thead><tbody>
                <tr><td>Calls and messages</td><td>{T.rules.calls}</td></tr>
                <tr><td>Official visits</td><td>{T.rules.visits}</td></tr>
                <tr><td>Off-campus contact</td><td>{T.rules.offcampus}</td></tr>
              </tbody></table>
              <table className="t" style={{ marginTop: 10 }}><thead><tr><th>Other levels</th><th>The basics</th></tr></thead><tbody>
                <tr><td>Division II</td><td>Calls, messages and official visits from June 15 before junior year. Materials any time.</td></tr>
                <tr><td>Division III</td><td>Off-campus contact after sophomore year. Official visits from January 1 of junior year.</td></tr>
                <tr><td>NAIA</td><td>Far fewer limits. Coaches can usually reach out earlier.</td></tr>
              </tbody></table>
              <div className="note">{T.special} You can email any coach at any time; they may just not be allowed to answer yet.</div>
              <p className="src">Source: {SOURCES.rules}. Dates can change each year: always check your sport's current NCAA recruiting calendar.</p>
            </div>

            <div className="card">
              <h2>Roster spots and money</h2>
              <table className="t"><thead><tr><th>Level</th><th>What to know</th></tr></thead><tbody>
                <tr><td>Division I</td><td>At schools in the House settlement, a {T.team.toLowerCase()} roster can carry up to <b>{T.roster}</b> players, and scholarships can go to anyone on it. Most aid is still partial.</td></tr>
                <tr><td>Division II</td><td>Athletic scholarships, usually partial, often combined with academic aid.</td></tr>
                <tr><td>Division III</td><td>No athletic scholarships. Academic merit and need-based aid, the same as any student.</td></tr>
                <tr><td>NAIA</td><td>Athletic scholarships, often combined with academic aid.</td></tr>
                <tr><td>Junior college</td><td>Some divisions offer athletic scholarships; ask each school.</td></tr>
              </tbody></table>
              <div className="note">Compare offers by <b>net cost</b>: the full cost of attendance minus grants and scholarships. A bigger athletic offer at an expensive school can still cost more.</div>
              <p className="src">Source: {SOURCES.roster}.</p>
            </div>

            <div className="card">
              <h2>The commitment</h2>
              <table className="t"><tbody>
                <tr><td>Season</td><td>{T.season}, plus off-season training</td></tr>
                <tr><td>In season</td><td>Up to <b>20 required hours a week</b> and 4 a day, with one day off. A game day counts as 3 hours.</td></tr>
                <tr><td>Out of season</td><td>Up to 8 required hours a week (Division I).</td></tr>
                <tr><td>Doesn't count</td><td>Study hall, tutoring, rehab, compliance meetings, community service, travel. So the real week is longer.</td></tr>
              </tbody></table>
              <div className="note">Division III seasons are shorter, with more room for academics and campus life. Ask every coach: "What does a real week look like here?"</div>
              <p className="src">Source: {SOURCES.cara}.</p>
            </div>

            <div className="card" style={{ borderColor: GOLD, background: "#FFFDF6" }}>
              <h2>Check what you learned</h2>
              <p className="n">Ten quick questions about {T.team.toLowerCase()}. Get {PASS} or more right to finish Step 2's landscape milestones.</p>
              {best[teamKey] != null && <p className="n">Your best for {T.team.toLowerCase()}: <b>{best[teamKey]} of 10</b>.</p>}
              <button type="button" className="btn gold" onClick={startQuiz}>Start the 10-question check</button>
              {passed && <p className="n" style={{ marginTop: 10, color: "#1F7A4D", fontWeight: 600 }}>✓ Passed on {passedOn}. <button type="button" className="btn gh" style={{ padding: "6px 10px", fontSize: 13, marginLeft: 6 }} onClick={() => setView("result")}>Show my dashboard line</button></p>}
            </div>
          </>}

          <p className="n" style={{ marginTop: 18 }}>Not affiliated with or endorsed by the NCAA or NAIA. Your choices save on this device only. Nothing is sent anywhere.</p>
        </div>
      )}

      {view === "quiz" && Q && (
        <div className="w">
          <p className="eyebrow">{T.team} · question {qi + 1} of {quiz.length}</p>
          <div className="prog"><div style={{ width: `${((qi + (pick ? 1 : 0)) / quiz.length) * 100}%` }} /></div>
          <h1 style={{ fontSize: 22 }}>{Q.q}</h1>
          <div className="opts">
            {Q.opts.map((o) => <button key={o} type="button" className={"opt" + (pick ? (o === Q.a ? " ok" : o === pick ? " no" : "") : "")} onClick={() => answer(o)} disabled={!!pick && o !== pick && o !== Q.a}>{o}</button>)}
          </div>
          {pick && <>
            <div className="note"><b>{pick === Q.a ? "Right. " : "Not quite. "}</b>{Q.why}</div>
            <button type="button" className="btn" style={{ marginTop: 14, width: "100%" }} onClick={nextQ}>{qi + 1 < quiz.length ? "Next question" : "See my score"}</button>
          </>}
        </div>
      )}

      {view === "result" && T && (
        <div className="w">
          <p className="eyebrow">{T.team} · your check</p>
          {quiz.length > 0 && <h1>{right} of {quiz.length}</h1>}
          {passed ? <>
            <p className="lead">You know your landscape. Step 2's milestones are done: the levels, the real odds, and the rules for your sport.</p>
            <div className="card">
              <h2>Copy for dashboard</h2>
              <p className="n">Paste this line into the Tool record box on your dashboard's Roadmap tab. It ticks three Step 2 milestones.</p>
              <div className="doneline">{doneLine}</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="button" className="btn" onClick={() => copy(doneLine, "Copied. Paste it into your Roadmap.")}>Copy for dashboard</button>
                <button type="button" className="btn gh" onClick={() => copy(record(), "Record copied.")}>Copy record</button>
              </div>
              <p className="src">Step 2 still has one by-hand milestone: create your free NCAA Eligibility Center Profile Page.</p>
            </div>
          </> : <>
            <p className="lead">You need {PASS} of 10 to finish. Look back over your sport's landscape, then try again. The questions come in a new order each time.</p>
          </>}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            <button type="button" className="btn gold" onClick={startQuiz}>Take the check again</button>
            <button type="button" className="btn gh" onClick={() => setView("land")}>Back to my sport</button>
          </div>
        </div>
      )}

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
