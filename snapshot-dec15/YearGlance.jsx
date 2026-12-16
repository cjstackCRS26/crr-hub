import React, { useState } from "react";
import { GLANCE } from "./glance.js";
import { STEPS } from "./framework.js";

/* Year at a Glance: what to focus on in each grade and what to keep an eye out for.
   A guide, not a checklist: the Steps are where students act, so nothing here is ticked. */

const GRADES = [9, 10, 11, 12];
export const startGrade = (grade) => (grade && grade >= 9 ? Math.min(grade, 12) : 9);

export const GLANCE_CSS = `
  .ygr{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:4px 0 14px}
  .ygr button{border:1px solid #D5DBE5;background:#fff;border-radius:999px;padding:8px 4px;line-height:1.15;font:inherit;font-size:14px;cursor:pointer;color:#14233F}
  .ygr button.on{background:#14233F;color:#fff;border-color:#14233F;font-weight:600}
  .yhero{background:#14233F;color:#fff;border-radius:6px;padding:16px 16px 14px;margin-bottom:12px}
  .yhero .k{color:#E2C766;font-size:12px;letter-spacing:.06em;font-weight:600;margin:0 0 4px;text-transform:uppercase}
  .w .yhero h2{margin:0 0 6px;font-size:22px;color:#fff}
  .yhero p{margin:0 0 8px;color:#DCE4EF;font-size:14px;line-height:1.5}
  .yhero .goal{color:#fff;font-weight:600;margin:0}
  .yf{margin:0;padding:0;list-style:none}
  .yf li{padding:9px 0;border-top:1px solid #EEF1F5;font-size:15px;line-height:1.45}
  .yf li:first-child{border-top:none;padding-top:2px}
  .yf .a{display:block;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:#8A6D12;font-weight:700;margin-bottom:2px}
  .yw li{display:grid;grid-template-columns:118px 1fr;gap:10px}
  .yw .when{font-size:13px;font-weight:700;color:#14233F}
  .ysteps{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
  .ylate{border:2px solid #C9A227;background:#FBF8F2}
  @media (max-width:420px){.yw li{grid-template-columns:1fr;gap:2px}}
`;

export default function YearGlance({ grade, d, set, goStep, onBack }) {
  const start = startGrade(grade);
  const [g, setG] = useState(d.yearGrade && GRADES.includes(d.yearGrade) ? d.yearGrade : start);
  const Y = GLANCE[g];
  const pick = (n) => { setG(n); set((x) => { x.yearGrade = n; return x; }); };

  return (
    <div className="w">
      <style>{GLANCE_CSS}</style>
      {onBack && <button type="button" className="btn gh sm" style={{ marginBottom: 12 }} onClick={onBack}>← Back to Home</button>}
      <p className="eyebrow">Year at a Glance</p>
      <h1>What to focus on this year</h1>
      <p className="n">A guide to each year of high school: what to put your energy into, and what to keep an eye out for. Your Steps are where you take action. {grade ? `You're in Grade ${grade < 9 ? "9 or earlier" : grade}.` : "Add your graduation year in My setup and this opens on your grade."}</p>

      <div className="ygr" role="tablist" aria-label="Grade">
        {GRADES.map((n) => <button key={n} type="button" role="tab" aria-selected={g === n} className={g === n ? "on" : ""} onClick={() => pick(n)}>Grade {n}{grade === n ? <small style={{ display: "block", fontSize: 11, fontWeight: 400 }}>this year</small> : null}</button>)}
      </div>

      <div className="yhero">
        <p className="k">Grade {g} · {Y.theme}</p>
        <h2>{Y.name}</h2>
        <p>{Y.purpose}</p>
        <p className="goal">{Y.goal}</p>
      </div>

      {Y.late && <div className="card ylate">
        <h2 style={{ fontSize: 17 }}>{Y.late.title}</h2>
        <p className="n" style={{ marginTop: 0 }}>{Y.late.lead}</p>
        <ul style={{ margin: 0, paddingLeft: 20 }}>{Y.late.items.map((t) => <li key={t} style={{ margin: "4px 0" }}>{t}</li>)}</ul>
      </div>}

      <div className="card">
        <h2>Focus on</h2>
        <ul className="yf">{Y.focus.map((f) => <li key={f.t}><span className="a">{f.area}</span>{f.t}</li>)}</ul>
      </div>

      <div className="card">
        <h2>Keep an eye out for</h2>
        <ul className="yf yw">{Y.watch.map((w) => <li key={w.t}><span className="when">{w.when}</span><span>{w.t}</span></li>)}</ul>
        <p className="n" style={{ margin: "10px 0 0", fontSize: 13 }}>Dates as of December 2026. Contact dates and visit rules vary by sport and division: check your sport's recruiting calendar, and ask your counselor.</p>
      </div>

      <div className="card">
        <h2>Your Steps this year</h2>
        <p className="n" style={{ marginTop: 0 }}>The typical timing for Grade {g}. Each Step has its lesson, workbook and milestones.</p>
        <div className="ysteps">{Y.steps.map((n) => <button key={n} type="button" className="btn gh sm" onClick={() => goStep(n)}>Step {n} · {STEPS[n - 1].title}</button>)}</div>
      </div>

      <div className="card" style={{ background: "#FBF8F2" }}>
        <h2>For families</h2>
        <ul style={{ margin: 0, paddingLeft: 20 }}>{Y.family.map((t) => <li key={t} style={{ margin: "6px 0" }}>{t}</li>)}</ul>
      </div>
    </div>
  );
}

/* The Home card: this year's focus in brief. */
export function GlanceCard({ grade, onOpen }) {
  const g = startGrade(grade), Y = GLANCE[g];
  return (
    <div className="card">
      <style>{GLANCE_CSS}</style>
      <p className="eyebrow" style={{ margin: "0 0 2px" }}>Year at a Glance · Grade {g}{grade ? "" : " (add your graduation year in My setup)"}</p>
      <h2 style={{ marginTop: 0 }}>{Y.name}</h2>
      <p className="n" style={{ marginTop: 0 }}>{Y.goal}</p>
      <ul className="yf">{Y.focus.slice(0, 3).map((f) => <li key={f.t}><span className="a">{f.area}</span>{f.t}</li>)}</ul>
      <p style={{ margin: "10px 0 2px", fontWeight: 600, fontSize: 14 }}>Keep an eye out for</p>
      <ul className="yf yw">{Y.watch.slice(0, 2).map((w) => <li key={w.t}><span className="when">{w.when}</span><span>{w.t}</span></li>)}</ul>
      <button type="button" className="btn gh sm" style={{ marginTop: 10 }} onClick={onOpen}>See the full year, and every grade</button>
    </div>
  );
}
