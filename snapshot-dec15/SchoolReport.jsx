import React from "react";
import { REPORT_CSS } from "./Report.jsx";

/* School report: everything the student has gathered about one college, on one printable page.
   Pulls from the school record (details, coaches, roster and major deep-dives, notes), the College Fit research
   answers, the checklist and decision steps, the communication log, visits and the calendar.
   Values render as text. Printing hides the rest of the dashboard. Saved data never leaves the device. */

const fmt = (s) => { if (!s) return ""; const d = new Date(String(s).slice(0, 10) + "T12:00:00"); return isNaN(d) ? String(s) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); };
const has = (v) => (Array.isArray(v) ? v.length > 0 : v !== "" && v != null);
const show = (v) => (Array.isArray(v) ? v.join(", ") : String(v));

const ROSTER_FIELDS = [["size", "Players on roster"], ["pos", "At my position"], ["cls", "Class breakdown"], ["srpos", "Seniors at my position graduating"], ["tin", "Transfers in last season"], ["frplay", "How often freshmen play"], ["from", "Where they recruit from"], ["who", "Who they recruit"], ["style", "Style of play"], ["fit", "Style fits my strengths"], ["similar", "Players at my position similar to me"], ["rec", "Record, last 3 years"], ["tenure", "Head coach's years here"], ["change", "Recent coaching change"], ["real", "Is this a realistic fit?"], ["next", "Next step"]];
const MAJOR_FIELDS = [["major", "Major or program"], ["type", "Type of school"], ["unique", "What's unique"], ["sup", "Support for this major"], ["intern", "Internships available"], ["place", "Job placement rate"], ["load", "Course load"], ["flex", "Flexibility in courses"], ["hands", "Hands-on or theory"], ["sched", "Fits around practice"], ["sch", "Scholarships for this major"], ["pros", "Pros"], ["cons", "Cons"], ["rate", "My rating (1–10)"], ["apply", "Would I apply"]];

const PRINT_CSS = `
.sr table{width:100%;border-collapse:collapse;font-size:13px;margin:4px 0}
.sr th{text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#5C6B82;font-weight:700;padding:6px 6px;border-bottom:1px solid #D5DBE5}
.sr td{padding:6px 6px;border-bottom:1px solid #EEF1F6;vertical-align:top;color:#33455F;line-height:1.45}
.sr td.k{width:42%;color:#5C6B82}
.sr .qa{padding:8px 0;border-bottom:1px solid #EEF1F6}
.sr .qa:last-child{border-bottom:none}
.sr .qa b{display:block;font-size:13.5px;color:#0B1420;line-height:1.4}
.sr .qa p{margin:3px 0 0;font-size:13.5px;color:#33455F;line-height:1.5;white-space:pre-wrap}
.sr .tag{display:inline-block;font-size:11px;font-weight:700;padding:2px 7px;border-radius:10px;margin-left:6px;vertical-align:1px}
.sr .ok{background:#E3F2EA;color:#1F7A4D}.sr .op{background:#FDF3DC;color:#86671C}
.sr .chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}
.sr .chips span{font-size:12.5px;padding:3px 9px;border-radius:12px;border:1px solid #D5DBE5;color:#33455F}
.sr .chips span.y{background:#14233F;color:#fff;border-color:#14233F}
.sr .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0}
.sr .grid div{border:1px solid #D5DBE5;border-radius:6px;padding:8px 10px}
.sr .grid b{display:block;font-family:'IBM Plex Serif',Georgia,serif;font-size:18px;color:#14233F}
.sr .grid span{font-size:11.5px;color:#5C6B82}
.sr section{break-inside:avoid-page}
@media (max-width:520px){.sr .grid{grid-template-columns:repeat(2,1fr)}}
@media print{
  @page{margin:14mm}
  body *{visibility:hidden !important}
  .sr,.sr *{visibility:visible !important}
  .sr{position:absolute;left:0;top:0;width:100%}
  .noprint{display:none !important}
  .sr .rhead,.sr .chips span.y,.sr .tag{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;

export default function SchoolReport({ d, c, D, CHECK, DECIDE, STAGES, VISIT_AREAS, prof, sport, onBack }) {
  const n = (c.name || "").trim().toLowerCase();
  const mine = (arr) => (arr || []).filter((x) => n && (x.school || "").trim().toLowerCase() === n);
  const log = [...mine(d.log)].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const vs = [...mine(d.visits)].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const cal = [...mine(d.calendar)].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const checks = ((d.checks || {})[c.id]) || {};
  const offer = checks.offer || {};
  const notes = ((d.research || {})[c.id]) || {};
  const research = (Array.isArray(c.research) ? c.research : []).map((i) => ({ ...i, n: notes[i.id] || {} }));
  const answered = research.filter((i) => i.n.found || has(i.n.note));
  const openQs = research.filter((i) => !i.n.found && !has(i.n.note));
  const r = ((c.dive || {}).r) || {}, m = ((c.dive || {}).m) || {};
  const cls = [["fr", "Fr"], ["so", "So"], ["jr", "Jr"], ["sr", "Sr"], ["gr", "Grad"]].filter(([k]) => has(r["c" + k])).map(([k, t]) => `${t} ${r["c" + k]}`).join(" · ");
  const rr = { ...r, cls };
  const rows = (F, v) => F.filter(([k]) => has(v[k]));
  const scores = vs.map((v) => D.visitScore(v)).filter((x) => x != null);
  const vAvg = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null;
  const pts = D.points(c);
  const who = [prof.first, prof.last].filter(Boolean).join(" ");
  const line = [c.city && `${c.city}${c.state ? ", " + c.state : ""}`, !c.city && c.state, c.division, c.conf].filter(Boolean).join(" · ");
  const Empty = ({ t }) => <p className="m">{t}</p>;

  return <div>
    <style>{REPORT_CSS + PRINT_CSS}</style>
    <div className="noprint" style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0 0 10px" }}>
      <button type="button" className="btn sm" onClick={() => { try { window.print(); } catch (e) {} }}>Print or save as PDF</button>
      {onBack && <button type="button" className="btn gh sm" onClick={onBack}>Back to Overview</button>}
    </div>
    <p className="n noprint" style={{ fontSize: 12.5, margin: "0 0 10px" }}>To save a PDF, choose <b>Save as PDF</b> as the printer. Sections you haven't started show as “not started,” so the report shows what's left to find out too.</p>

    <div className="rp sr" style={{ border: "1px solid #D5DBE5", borderRadius: 8, overflow: "hidden" }}>
      <div className="rhead">
        <p className="ey">School report · College Recruiting Readiness</p>
        <h1>{c.name}</h1>
        <p>{line || "Details not added yet"}</p>
        <p>{[who, sport, prof.grad && `Class of ${prof.grad}`].filter(Boolean).join(" · ")}{who || sport || prof.grad ? " · " : ""}Prepared {fmt(new Date().toISOString())}</p>
      </div>
      <div className="rb">
        <section>
          <h2>At a glance</h2>
          <div className="grid">
            <div><b>{c.fit ? c.fit + "%" : "—"}</b><span>College Fit score{c.weakest ? ` · weakest: ${c.weakest}` : ""}</span></div>
            <div><b>{pts}</b><span>checklist points</span></div>
            <div><b>{vAvg != null ? vAvg + "/5" : vs.length || "—"}</b><span>{vAvg != null ? "visit score" : "visits"}</span></div>
            <div><b>{log.length}</b><span>coach contacts</span></div>
            <div><b>{c.net ? "$" + Number(c.net).toLocaleString() : "—"}</b><span>est. net price per year</span></div>
            <div><b>{c.status || "—"}</b><span>recruitment status</span></div>
          </div>
          <table><tbody>
            {[["List tier", c.tier], ["Interest level", c.interest], ["Offers my major", c.major], ["Enrollment", c.enroll && Number(c.enroll).toLocaleString()], ["Roster size (Fit Tool)", c.roster], ["Website", c.web]].filter(([, v]) => has(v)).map(([k, v]) => <tr key={k}><td className="k">{k}</td><td>{v}</td></tr>)}
            {offer.type && <tr><td className="k">Offer</td><td>{offer.type}{offer.date ? ` · ${fmt(offer.date)}` : ""}{offer.note ? ` · ${offer.note}` : ""}</td></tr>}
          </tbody></table>
        </section>

        <section>
          <h2>Coaches</h2>
          {(c.coaches || []).some((k) => k.name || k.email || k.phone) ? <table><tbody>{(c.coaches || []).filter((k) => k.name || k.email || k.phone).map((k) => <tr key={k.id}><td className="k">{k.name || "Coach"}{k.role ? <><br /><small>{k.role}</small></> : null}</td><td>{[k.email, k.phone].filter(Boolean).join(" · ")}</td></tr>)}</tbody></table> : <Empty t="No coaches added yet." />}
        </section>

        <section>
          <h2>Fit research: questions and evidence</h2>
          {!research.length ? <Empty t="No research questions yet. Score this school in the College Fit Tool and bring it in to your College List." /> : <>
            <p className="m" style={{ marginTop: 0 }}>{answered.length} of {research.length} questions answered.</p>
            {answered.map((i) => <div className="qa" key={i.id}><b>{i.q}<span className={"tag " + (i.n.found ? "ok" : "op")}>{i.n.found ? "Answered" : "In progress"}</span></b>{i.area && <small style={{ color: "#5C6B82" }}>{i.area}</small>}{has(i.n.note) && <p>{i.n.note}</p>}</div>)}
            {openQs.length > 0 && <><p className="m" style={{ fontWeight: 700, marginTop: 10 }}>Still to find out</p><ul style={{ margin: "4px 0 0 18px", padding: 0, fontSize: 13.5, color: "#33455F", lineHeight: 1.5 }}>{openQs.map((i) => <li key={i.id}>{i.q}</li>)}</ul></>}
          </>}
        </section>

        <section>
          <h2>Roster deep-dive</h2>
          {rows(ROSTER_FIELDS, rr).length ? <table><tbody>{rows(ROSTER_FIELDS, rr).map(([k, t]) => <tr key={k}><td className="k">{t}</td><td style={{ whiteSpace: "pre-wrap" }}>{show(rr[k])}</td></tr>)}</tbody></table> : <Empty t="Not started yet. Open the Roster tab on this school's page." />}
        </section>

        <section>
          <h2>Major deep-dive</h2>
          {rows(MAJOR_FIELDS, m).length ? <table><tbody>{rows(MAJOR_FIELDS, m).map(([k, t]) => <tr key={k}><td className="k">{t}</td><td style={{ whiteSpace: "pre-wrap" }}>{show(m[k])}</td></tr>)}</tbody></table> : <Empty t="Not started yet. Open the Major tab on this school's page." />}
        </section>

        <section>
          <h2>Recruiting checklist</h2>
          {[1, 2, 3].map((st) => <div key={st} style={{ margin: "4px 0 8px" }}><p className="m" style={{ fontWeight: 700, margin: "0 0 4px" }}>{STAGES[st]}</p><div className="chips">{CHECK.filter((s) => s.stage === st).map((s) => { const on = D.ticked(c, s); return <span key={s.k} className={on ? "y" : ""}>{on ? "✓ " : ""}{s.t}</span>; })}</div></div>)}
          <p className="m" style={{ fontWeight: 700, margin: "6px 0 4px" }}>Decision</p>
          <div className="chips">{DECIDE.filter((s) => !(s.only && c.division && !s.only.includes(c.division))).map((s) => <span key={s.k} className={checks[s.k] ? "y" : ""}>{checks[s.k] ? "✓ " : ""}{s.t}</span>)}</div>
        </section>

        <section>
          <h2>Communication log</h2>
          {log.length ? <table><thead><tr><th>Date</th><th>Contact</th><th>Notes</th></tr></thead><tbody>{log.map((e) => <tr key={e.id}><td style={{ whiteSpace: "nowrap" }}>{fmt(e.date)}</td><td>{[e.dir, e.type || e.platform, e.coach].filter(Boolean).join(" · ")}</td><td style={{ whiteSpace: "pre-wrap" }}>{[e.subject, e.notes].filter(Boolean).join(" — ")}{e.followBy && !e.followed ? ` (follow up by ${fmt(e.followBy)})` : ""}</td></tr>)}</tbody></table> : <Empty t="No contacts logged yet." />}
        </section>

        <section>
          <h2>Visits</h2>
          {vs.length ? vs.map((v) => { const s = D.visitScore(v); return <div className="qa" key={v.id}><b>{fmt(v.date)}{v.type ? ` · ${v.type}` : ""}{s != null ? ` · ${s}/5` : ""}</b>
            {v.met && <p>Met: {v.met}</p>}
            {VISIT_AREAS.some(([k]) => (v.scores || {})[k]) && <p>{VISIT_AREAS.filter(([k]) => (v.scores || {})[k]).map(([k, t]) => `${t} ${(v.scores || {})[k]}`).join(" · ")}</p>}
            {v.notes && <p>{v.notes}</p>}</div>; }) : <Empty t="No visits yet." />}
        </section>

        {cal.length > 0 && <section>
          <h2>Dates</h2>
          <table><tbody>{cal.map((e) => <tr key={e.id}><td className="k">{fmt(e.date)}</td><td>{e.what || "Untitled"}{e.done ? " ✓" : ""}</td></tr>)}</tbody></table>
        </section>}

        <section>
          <h2>My notes</h2>
          {has(c.notes) ? <p className="n" style={{ whiteSpace: "pre-wrap" }}>{c.notes}</p> : <Empty t="No notes yet." />}
        </section>
        <p className="m" style={{ marginTop: 12 }}>Prepared with the College Recruiting Readiness dashboard · College Recruiting Standard. This report was made on this device; nothing was sent anywhere.</p>
      </div>
    </div>
  </div>;
}
