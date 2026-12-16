import React from "react";
import { LEVELS, STEPS, BENCHMARKS } from "./framework.js";
import { AUDIENCES } from "./sharecodec.js";

/* Read-only progress report (crr.share/v1). Used two ways:
   1) the athlete's preview inside the dashboard, 2) the share/ page the recipient opens.
   Everything shown comes from the link itself. Values are rendered as text, never as markup. */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", GOLD_INK = "#86671C", LINE = "#D5DBE5", MUTE = "#5C6B82", BODY = "#33455F", GREEN = "#1F7A4D";
const MS = Object.fromEntries(STEPS.flatMap((s) => s.ms.map(([c, t]) => [c, { t, step: s.n }])));
const fmt = (s) => { if (!s) return ""; const d = new Date(String(s).slice(0, 10) + "T12:00:00"); return isNaN(d) ? String(s) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); };
const fmtShort = (s) => { const d = new Date(String(s).slice(0, 10) + "T12:00:00"); return isNaN(d) ? String(s) : d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };

export const REPORT_CSS = `
.rp{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;color:${INK};background:#fff;-webkit-font-smoothing:antialiased;}
.rp *{box-sizing:border-box;}
.rp .rhead{background:${NAVY};color:#fff;padding:18px 20px 16px;border-bottom:4px solid ${GOLD};}
.rp .rhead .ey{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${GOLD};margin:0 0 6px;}
.rp .rhead h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.15;margin:0;color:#fff;}
.rp .rhead p{margin:6px 0 0;font-size:14px;color:#C9D3E3;line-height:1.45;}
.rp .rb{padding:4px 20px 18px;}
.rp section{padding:14px 0;border-bottom:1px solid ${LINE};}
.rp section:last-of-type{border-bottom:none;}
.rp h2{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${GOLD_INK};margin:0 0 8px;}
.rp .big{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;font-weight:700;color:${NAVY};margin:0 0 2px;line-height:1.25;}
.rp .n{font-size:14px;line-height:1.55;color:${BODY};margin:4px 0;}
.rp .m{font-size:12.5px;color:${MUTE};margin:4px 0 0;line-height:1.45;}
.rp .steps{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px;margin:10px 0 4px;}
.rp .steps i{display:block;height:10px;border-radius:2px;background:#E4E8EF;position:relative;overflow:hidden;}
.rp .steps i b{position:absolute;left:0;top:0;bottom:0;background:${GOLD};}
.rp .steps i.done b{background:${GREEN};}
.rp .steps i.now{outline:2px solid ${NAVY};outline-offset:1px;}
.rp .lvls{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px;font-size:10px;color:${MUTE};}
.rp ul{margin:6px 0 0;padding-left:18px;} .rp li{font-size:14px;line-height:1.5;margin:3px 0;color:${BODY};}
.rp .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:6px;}
.rp .tile{border:1px solid ${LINE};border-radius:6px;padding:10px;text-align:center;}
.rp .tile b{display:block;font-size:22px;color:${NAVY};font-family:'IBM Plex Serif',Georgia,serif;} .rp .tile span{font-size:12px;color:${MUTE};}
.rp .meter{height:12px;border-radius:6px;background:#E4E8EF;overflow:hidden;display:flex;margin:8px 0 4px;}
.rp .meter i{display:block;height:100%;}
.rp .ev{display:flex;gap:12px;padding:6px 0;border-top:1px solid #EEF1F5;font-size:14px;} .rp .ev:first-child{border-top:none;}
.rp .ev .d{flex:0 0 64px;font-weight:700;color:${NAVY};white-space:nowrap;} .rp .ev .w{color:${BODY};}
.rp .quote{background:#FBF8F2;border-left:4px solid ${GOLD};padding:10px 14px;font-size:15px;line-height:1.55;color:${INK};white-space:pre-wrap;border-radius:0 4px 4px 0;}
.rp .help{background:#FFF8E6;border:1px solid #F3E9C9;border-radius:6px;padding:10px 12px;margin-top:10px;font-size:14px;line-height:1.5;}
.rp .help b{color:${GOLD_INK};}
.rp .pill{display:inline-block;border:1px solid ${LINE};border-radius:14px;padding:3px 10px;font-size:12.5px;margin:4px 6px 0 0;color:${BODY};}
.rp .foot{background:#F4F6F9;padding:12px 20px;font-size:12px;line-height:1.5;color:${MUTE};border-top:1px solid ${LINE};}
@media (max-width:520px){.rp .rhead h1{font-size:22px}.rp .tiles{grid-template-columns:repeat(3,minmax(0,1fr))}.rp .tile b{font-size:18px}}
@media print{.rp .rhead{-webkit-print-color-adjust:exact;print-color-adjust:exact}.rp .steps i b,.rp .meter i{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;

export function ReportView({ p }) {
  if (!p) return null;
  const A = AUDIENCES[p.a] || AUDIENCES.director;
  const id = p.id || {};
  const name = [id.f, id.l].filter(Boolean).join(" ") || "Student-athlete";
  const line = [id.sp, id.pos, id.gr ? `Class of ${id.gr}` : "", id.sc, id.tm].filter(Boolean).join(" · ");
  const pr = p.pr, counts = pr && Array.isArray(pr.c) ? pr.c : null;
  const cur = pr && pr.st ? STEPS[pr.st - 1] : null;
  const lvl = cur ? LEVELS[cur.level - 1] : (pr ? LEVELS[6] : null);
  const doneMs = counts ? counts.reduce((a, b) => a + (+b || 0), 0) : 0;
  const totalMs = STEPS.reduce((a, s) => a + s.ms.length, 0);
  const stepsDone = counts ? STEPS.filter((s, i) => (+counts[i] || 0) >= s.ms.length).length : 0;
  const rr = BENCHMARKS[0], rrSteps = rr.levels.flatMap((l) => LEVELS[l - 1].steps);
  const rrDone = counts ? rrSteps.filter((n) => (+counts[n - 1] || 0) >= STEPS[n - 1].ms.length).length : 0;
  return (
    <div className="rp">
      <div className="rhead">
        <p className="ey">Progress report · for a {A.label.toLowerCase()}</p>
        <h1>{name}</h1>
        {line && <p>{line}</p>}
        <p>As of {fmt(p.t)} · shared by {id.f || "the athlete"}</p>
      </div>
      <div className="rb">
        {pr && (
          <section>
            <h2>Roadmap progress</h2>
            <p className="big">{cur ? `Level ${lvl.roman} · ${lvl.name} — Step ${cur.n}: ${cur.title}` : "All 13 Steps complete · College Bound Ready"}</p>
            <div className="steps" aria-label="Progress on each of the 13 Steps">
              {STEPS.map((s, i) => { const c = +(counts && counts[i]) || 0, pct = Math.round((c / s.ms.length) * 100); return <i key={s.n} className={(pct >= 100 ? "done " : "") + (cur && cur.n === s.n ? "now" : "")} title={`Step ${s.n} · ${s.title}: ${c} of ${s.ms.length}`}><b style={{ width: pct + "%" }} /></i>; })}
            </div>
            <div className="lvls">{STEPS.map((s) => <span key={s.n} style={{ textAlign: "center" }}>{s.n}</span>)}</div>
            <p className="n"><b>{doneMs} of {totalMs}</b> milestones done · <b>{stepsDone} of 13</b> Steps complete · Recruit Ready: <b>{rrDone} of {rrSteps.length}</b> Steps ({rr.when})</p>
            <p className="m">College Recruiting Readiness has 7 Levels and 13 Steps, from Grade 9 to graduation. Green = Step complete, gold = in progress, outlined = current Step.</p>
          </section>
        )}
        {p.nx && (
          <section>
            <h2>What's next</h2>
            {p.nx.m && p.nx.m.length ? <ul>{p.nx.m.map((c) => <li key={c}>{MS[c] ? MS[c].t : c}</li>)}</ul> : <p className="n">Nothing left in the current Step.</p>}
            {p.nx.h && <div className="help"><b>Where I'd like help: </b>{p.nx.h}</div>}
          </section>
        )}
        {p.in && (
          <section>
            <h2>Intent to Play</h2>
            {p.in.lv && p.in.lv.length > 0 && <div>{p.in.lv.map((x) => <span key={x} className="pill">{x}</span>)}</div>}
            {p.in.w && <p className="n" style={{ marginTop: 8 }}>"{p.in.w}"</p>}
            {p.in.sg && <p className="m">Signed with family on {fmt(p.in.sg)}</p>}
            {!(p.in.lv && p.in.lv.length) && !p.in.w && <p className="n">Not completed yet.</p>}
          </section>
        )}
        {p.co && (
          <section>
            <h2>College list</h2>
            <p className="n"><b>{p.co.n}</b> {p.co.n === 1 ? "school" : "schools"} on the list{p.co.top && p.co.top.length ? ". Top of the list:" : "."}</p>
            {p.co.top && p.co.top.length > 0 && <ul>{p.co.top.map((c, i) => <li key={i}>{c[0]}{c[1] ? ` · ${c[1]}` : ""}{c[2] ? ` · fit ${c[2]}` : ""}</li>)}</ul>}
          </section>
        )}
        {p.ac && (
          <section>
            <h2>Recruiting activity</h2>
            <div className="tiles">
              <div className="tile"><b>{p.ac.em || 0}</b><span>emails to coaches</span></div>
              <div className="tile"><b>{p.ac.rp || 0}</b><span>coach replies</span></div>
              <div className="tile"><b>{p.ac.vi || 0}</b><span>campus visits</span></div>
            </div>
          </section>
        )}
        {p.ad && (
          <section>
            <h2>Academics · NCAA core courses</h2>
            <div className="meter" aria-label="Core course credits">
              <i style={{ width: Math.min(100, (p.ad.d / p.ad.need) * 100) + "%", background: GREEN }} />
              <i style={{ width: Math.max(0, Math.min(100 - (p.ad.d / p.ad.need) * 100, (p.ad.p / p.ad.need) * 100)) + "%", background: GOLD }} />
            </div>
            <p className="n"><b>{p.ad.d}</b> core credits completed and <b>{p.ad.p}</b> planned, of the <b>{p.ad.need}</b> required{p.ad.tr ? ` for ${p.ad.tr === "d2" ? "Division II" : "Division I"}` : ""}.</p>
            <p className="m">Entered by the student in their Academic Edge planner. Not an official transcript or an NCAA Eligibility Center review.</p>
          </section>
        )}
        {p.ev && (
          <section>
            <h2>Upcoming · next 90 days</h2>
            {p.ev.length ? p.ev.map((e, i) => <div key={i} className="ev"><span className="d">{fmtShort(e[0])}</span><span className="w">{e[1]}{e[2] ? ` · ${e[2]}` : ""}</span></div>) : <p className="n">Nothing on the calendar yet.</p>}
          </section>
        )}
        {p.no && (
          <section>
            <h2>A note from {id.f || "the athlete"}</h2>
            <div className="quote">{p.no}</div>
          </section>
        )}
      </div>
      <div className="foot">
        A snapshot {id.f || "the athlete"} chose to share on {fmt(p.t)}. It does not update; ask for a new link to see later progress. It shows what they have done, not how good an athlete they are. The report lives only in this link: nothing is stored by College Recruiting Standard.
      </div>
    </div>
  );
}
