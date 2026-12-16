import React, { useState } from "react";
import { YEARS } from "./myyear.js";
import { TOOLS, STEPS } from "./framework.js";

/* My Year: a grade-by-grade checklist. Items linked to a Roadmap milestone share its tick,
   so the two can never disagree. Other ticks save in the dashboard record (d.year). */

const GRADES = [9, 10, 11, 12];

export default function MyYear({ grade, d, set, msOn, msTool, toggleMs, goStep }) {
  const start = grade && grade >= 9 ? Math.min(grade, 12) : 9;
  const [g, setG] = useState(d.yearGrade && GRADES.includes(d.yearGrade) ? d.yearGrade : start);
  const [view, setView] = useState("student");
  const Y = YEARS[g];
  const ticks = d.year || {};

  const pick = (n) => { setG(n); set((x) => { x.yearGrade = n; return x; }); };
  const isOn = (it) => (it.ms ? msOn(it.ms) : !!ticks[it.id]);
  const flip = (it) => {
    if (it.ms) { if (!msTool(it.ms)) toggleMs(it.ms); return; }
    set((x) => { x.year = { ...(x.year || {}), [it.id]: !(x.year || {})[it.id] }; return x; });
  };

  const counted = [...Y.areas.flatMap((a) => a.items), ...Y.summer.items];
  const done = counted.filter(isOn).length;

  const Item = ({ it }) => {
    const on = isOn(it), tool = it.ms && msTool(it.ms);
    const T = it.tool && TOOLS[it.tool];
    return (
      <div className="todo">
        <button type="button" className={"chk" + (tool ? " tool" : on ? " on" : "")} aria-pressed={on} aria-label={(on ? "Done: " : "Mark done: ") + it.t} onClick={() => flip(it)}>{on ? "✓" : ""}</button>
        <div>
          <span>{it.t}</span>
          {it.ms && <span className="badge" title="Ticking this also ticks the milestone on your Roadmap">{tool ? "✓ from tool" : "Roadmap"}</span>}
          {(T || it.step) && <div className="yl">
            {T && T.url && <a className="tl" href={T.url} target="_blank" rel="noopener noreferrer">Open {T.name} →</a>}
            {it.step && <button type="button" className="tl lk" onClick={() => goStep(it.step)}>Step {it.step}: {STEPS[it.step - 1].title} →</button>}
          </div>}
        </div>
      </div>
    );
  };

  const Block = ({ title, sub, note, items }) => (
    <div className="card yb">
      <p className="yh"><b>{title}</b>{sub && <span> · {sub}</span>}</p>
      {items.map((it) => <Item key={it.id} it={it} />)}
      {note && <p className="yq">{note}</p>}
    </div>
  );

  return (
    <div className="w">
      <style>{`
        .ygr{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 14px}
        .ygr button{border:1px solid #D5DBE5;background:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer;color:#14233F}
        .ygr button.on{background:#14233F;color:#fff;border-color:#14233F;font-weight:600}
        .yhero{background:#14233F;color:#fff;border-radius:6px;padding:16px 16px 14px;margin-bottom:12px}
        .yhero .k{color:#E2C766;font-size:12px;letter-spacing:.06em;font-weight:600;margin:0 0 4px;text-transform:uppercase}
        .yhero h2{margin:0 0 6px;font-size:22px}
        .yhero p{margin:0 0 8px;color:#DCE4EF;font-size:14px;line-height:1.5}
        .yhero .goal{color:#fff;font-weight:600;margin:0}
        .ybar{height:6px;background:#2B4568;border-radius:3px;margin-top:10px;overflow:hidden}
        .ybar span{display:block;height:100%;background:#C9A227}
        .yb .yh{margin:0 0 6px;font-size:15px;color:#14233F}
        .yb .yh span{color:#5C6B82;font-weight:400}
        .yq{margin:8px 0 0;font-style:italic;color:#5C6B82;font-size:13.5px;border-left:3px solid #C9A227;padding-left:10px}
        .yl{display:flex;gap:12px;flex-wrap:wrap;margin-top:2px}
        .lk{background:none;border:none;padding:0;font:inherit;cursor:pointer;text-align:left}
        .ylate{border:2px solid #C9A227;background:#FBF8F2}
        .ysum{background:#FBF8F2}
      `}</style>
      <p className="eyebrow">My Year</p>
      <h1>What to focus on this year</h1>
      <p className="n">A checklist for each year of high school. {grade ? `You're in Grade ${grade < 9 ? "9 or earlier" : grade}.` : "Add your graduation year in My setup and this opens on your grade."} Items marked Roadmap tick the matching milestone on your Roadmap too.</p>

      <div className="ygr" role="tablist" aria-label="Grade">
        {GRADES.map((n) => <button key={n} type="button" role="tab" aria-selected={g === n} className={g === n ? "on" : ""} onClick={() => pick(n)}>{n}th grade{grade === n ? " · now" : ""}</button>)}
      </div>

      <div className="yhero">
        <p className="k">{g}th grade · {Y.theme}</p>
        <h2>{Y.name}</h2>
        <p>{Y.purpose}</p>
        <p className="goal">Goal: {Y.goal}</p>
        <div className="ybar" aria-hidden="true"><span style={{ width: Math.round((done / counted.length) * 100) + "%" }} /></div>
        <p style={{ margin: "6px 0 0", fontSize: 12.5 }}>{done} of {counted.length} done this year</p>
      </div>

      <div className="subnav" role="tablist" aria-label="View">
        {[["student", "For students"], ["family", "For families"]].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={view === k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{l}</button>)}
      </div>

      {view === "student" && <>
        {Y.late && <details className="card ylate">
          <summary style={{ cursor: "pointer", fontWeight: 600, color: "#14233F" }}>{Y.late.title}</summary>
          <p className="n" style={{ margin: "8px 0" }}>{Y.late.lead}</p>
          {Y.late.items.map((it) => <Item key={it.id} it={it} />)}
        </details>}
        {Y.areas.map((a) => <Block key={a.key} title={a.title} sub={a.sub} note={a.note} items={a.items} />)}
        <div className="card yb ysum">
          <p className="yh"><b>☀ {Y.summer.title}</b></p>
          {Y.summer.items.map((it) => <Item key={it.id} it={it} />)}
        </div>
        <Block title="Family & support" sub={Y.family.sub} items={Y.family.items} />
      </>}

      {view === "family" && <>
        <div className="card">
          <p className="n" style={{ margin: 0 }}>Parents and guardians: this is the year at a glance. Your athlete owns the process; your job is to support it. Share this screen at the kitchen table.</p>
        </div>
        <Block title="Family & support" sub={Y.family.sub} items={Y.family.items} />
        <div className="card yb">
          <p className="yh"><b>What your athlete is working on</b></p>
          {Y.areas.map((a) => { const n = a.items.filter(isOn).length; return (
            <div key={a.key} className="todo" style={{ alignItems: "baseline" }}>
              <span className={"pill" + (n === a.items.length ? " ok" : n ? " go" : "")} style={{ minWidth: 54, textAlign: "center" }}>{n}/{a.items.length}</span>
              <span><b>{a.title}</b> · {a.sub}{a.note ? <><br /><small style={{ color: "#5C6B82" }}>{a.note}</small></> : null}</span>
            </div>); })}
        </div>
        <div className="card yb ysum">
          <p className="yh"><b>☀ {Y.summer.title}</b></p>
          {Y.summer.items.map((it) => <p key={it.id} className="n" style={{ margin: "0 0 6px" }}>• {it.t}</p>)}
        </div>
      </>}
    </div>
  );
}
