import React, { useState, useMemo } from "react";
import qrcode from "qrcode-generator";
import { STEPS } from "./framework.js";
import { AUDIENCES, SECTIONS, BLOCKED, encode, clip } from "./sharecodec.js";
import { ReportView, REPORT_CSS } from "./Report.jsx";

/* Share My Progress: the athlete picks who it's for and what to include, previews the exact report,
   then sends a link. The report is packed into the link itself; nothing is uploaded. */

const load = (k) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const iso = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const dayDiff = (s) => Math.round((new Date(String(s).slice(0, 10) + "T12:00:00") - new Date(iso() + "T12:00:00")) / 864e5);
const CORE = { eng: 1, math: 1, sci: 1, add: 1, soc: 1, aca: 1 };

/* everything the report could show, read from the dashboard and the tools on this site */
function gather({ prof, d, isDone, cur }) {
  const counts = STEPS.map((s) => s.ms.filter(([c]) => isDone(c)).length);
  const next = cur ? cur.ms.filter(([c]) => !isDone(c)).map(([c]) => c).slice(0, 4) : [];
  const intent = load("crs:intent:v1") || {};
  const cols = (d.colleges || []).filter((c) => c && c.name);
  const top = [...cols].sort((a, b) => (parseFloat(b.fit) || -1) - (parseFloat(a.fit) || -1)).slice(0, 5)
    .map((c) => [clip(c.name, 60), clip(c.division, 24), c.fit ? clip(c.fit, 5) : ""]);
  const log = d.log || [];
  const ac = { em: log.filter((x) => x.type === "Email" && x.dir === "Sent").length, rp: log.filter((x) => x.dir === "Received").length, vi: (d.visits || []).length };
  const acad = load("crs:academic:v1");
  let ad = null;
  if (acad && Array.isArray(acad.courses) && acad.courses.length) {
    const core = acad.courses.filter((c) => CORE[c.cat]);
    const cr = (c) => (+c.credit || 0);
    ad = { d: +core.filter((c) => c.grade).reduce((a, c) => a + cr(c), 0).toFixed(1), p: +core.filter((c) => !c.grade).reduce((a, c) => a + cr(c), 0).toFixed(1), need: 16, tr: acad.track === "d2" ? "d2" : "d1" };
  }
  const ev = [];
  (d.calendar || []).forEach((e) => { if (e.date && !e.done) { const k = dayDiff(e.date); if (k >= 0 && k <= 90) ev.push([e.date, clip(e.what || e.kind || "Event", 70), clip(e.location || e.school, 50)]); } });
  const ide = load("crs:idevents:v1");
  ((ide && ide.events) || []).forEach((e) => { if (e.start) { const k = dayDiff(e.start); if (k >= 0 && k <= 90) ev.push([e.start, clip(e.name || "ID event", 70), clip(e.location || e.host, 50)]); } });
  const seen = new Set();
  const evs = ev.sort((a, b) => a[0].localeCompare(b[0])).filter((e) => { const k = e[0] + e[1].toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 6);
  return {
    id: { f: clip(prof.first || intent.first, 30), l: clip(prof.last || intent.last, 40), sp: clip(prof.sport || intent.sport, 30), pos: clip(prof.position || intent.position, 30), gr: clip(prof.grad || intent.grad, 4), sc: clip(prof.school || intent.school, 60), tm: clip(prof.team || intent.team, 60) },
    pr: { c: counts, st: cur ? cur.n : 0 },
    next,
    intent: { lv: Array.isArray(intent.levels) ? intent.levels.slice(0, 6).map((x) => clip(x, 40)) : [], w: clip(intent.why, 300), sg: intent.signedOn || "" },
    co: { n: cols.length, top },
    ac, ad, ev: evs,
  };
}

const has = {
  progress: () => true,
  next: () => true,
  intent: (g) => g.intent.lv.length > 0 || !!g.intent.w,
  colleges: (g) => g.co.n > 0,
  activity: (g) => g.ac.em + g.ac.rp + g.ac.vi > 0,
  academics: (g) => !!g.ad,
  events: (g) => g.ev.length > 0,
  note: () => true,
};
const EMPTY_HINT = { intent: "Complete Intent to Play (Step 1) to include it.", colleges: "Add schools in Recruiting → College List.", activity: "Log coach emails and visits in Recruiting.", academics: "Add your courses in the Academic Edge planner.", events: "Nothing in the next 90 days on your Calendar or in the ID Event Tracker." };

export default function Share({ prof, d, isDone, cur, say, onBack }) {
  const g = useMemo(() => gather({ prof, d, isDone, cur }), [prof, d, cur]);
  const [aud, setAud] = useState("director");
  const [on, setOn] = useState(() => new Set(AUDIENCES.director.on));
  const [initial, setInitial] = useState(false);
  const [help, setHelp] = useState("");
  const [note, setNote] = useState("");
  const [qr, setQr] = useState(false);
  const blocked = BLOCKED[aud] || [];
  const pick = (a) => { setAud(a); setOn(new Set(AUDIENCES[a].on)); setQr(false); };
  const flip = (k) => setOn((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const use = (k) => on.has(k) && !blocked.includes(k) && has[k](g);

  const payload = useMemo(() => {
    const p = { s: "crr.share/v1", a: aud, t: iso(), id: { ...g.id, l: initial && g.id.l ? g.id.l[0] + "." : g.id.l } };
    Object.keys(p.id).forEach((k) => { if (!p.id[k]) delete p.id[k]; });
    if (use("progress")) p.pr = g.pr;
    if (use("next")) p.nx = { m: g.next, ...(clip(help, 280) ? { h: clip(help, 280) } : {}) };
    if (use("intent")) p.in = g.intent;
    if (use("colleges")) p.co = g.co;
    if (use("activity")) p.ac = g.ac;
    if (use("academics")) p.ad = g.ad;
    if (use("events")) p.ev = g.ev;
    if (use("note") && clip(note, 600)) p.no = note.trim().slice(0, 600);
    return p;
  }, [aud, on, initial, help, note, g]);

  const link = useMemo(() => { try { return new URL("share/#r=" + encode(payload), window.location.href).href; } catch (e) { return "share/#r=" + encode(payload); } }, [payload]);
  const qrSvg = useMemo(() => { if (!qr) return ""; try { const q = qrcode(0, "L"); q.addData(link); q.make(); return q.createSvgTag({ cellSize: 3, margin: 2, scalable: true }); } catch (e) { return ""; } }, [qr, link]);
  const who = AUDIENCES[aud];
  const subject = `${g.id.f || "My"} recruiting progress${g.id.gr ? " · Class of " + g.id.gr : ""}`;
  const copy = () => { try { navigator.clipboard.writeText(link).then(() => say("Link copied. Paste it into a text or email."), () => say("Select the link and copy it.")); } catch (e) { say("Select the link and copy it."); } };

  return (
    <div className="w share">
      <style>{REPORT_CSS + `
        .share .aud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 4px;}
        .share .aud button{font-family:inherit;text-align:left;background:#fff;border:1.5px solid #D5DBE5;border-radius:8px;padding:12px;cursor:pointer;min-height:44px;}
        .share .aud button b{display:block;font-size:14px;color:#14233F;} .share .aud button span{font-size:12px;color:#5C6B82;line-height:1.35;display:block;margin-top:3px;}
        .share .aud button.on{border-color:#14233F;box-shadow:inset 0 0 0 1px #14233F;background:#FBF8F2;}
        .share .sec{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid #EEF1F5;}
        .share .sec input{width:20px;height:20px;margin:1px 0 0;accent-color:#14233F;flex:none;}
        .share .sec b{font-size:14px;} .share .sec span{display:block;font-size:12.5px;color:#5C6B82;line-height:1.4;}
        .share .sec.off b{color:#8A96A8;}
        .share textarea,.share .linkbox{width:100%;font-family:inherit;font-size:16px;border:1px solid #D5DBE5;border-radius:6px;padding:9px 10px;margin-top:6px;}
        .share .linkbox{font-size:12px;color:#33455F;word-break:break-all;background:#F4F6F9;max-height:72px;overflow:auto;}
        .share .prev{border:1px solid #D5DBE5;border-radius:8px;overflow:hidden;margin-top:8px;box-shadow:0 6px 18px rgba(16,36,62,.08);}
        .share .warn{background:#FFF8E6;border:1px solid #F3E9C9;border-radius:6px;padding:10px 12px;font-size:13.5px;line-height:1.5;margin:10px 0;}
        .share .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;}
        .share .qr{width:220px;max-width:100%;margin:12px auto 0;background:#fff;padding:8px;border:1px solid #D5DBE5;border-radius:8px;} .share .qr svg{width:100%;height:auto;display:block;}
        @media (max-width:600px){.share .aud{grid-template-columns:minmax(0,1fr)}}
      `}</style>
      <button type="button" className="btn gh sm" onClick={onBack}>← Back</button>
      <h1 style={{ marginTop: 12 }}>Share my progress</h1>
      <p className="n">Send a one-page report to someone helping you. You choose who it's for and what's on it, and you see it before you send it. The report is packed into the link itself, so nothing is uploaded anywhere.</p>

      <div className="card">
        <h2>1 · Who is it for?</h2>
        <div className="aud">
          {Object.entries(AUDIENCES).map(([k, a]) => <button key={k} type="button" className={aud === k ? "on" : ""} aria-pressed={aud === k} onClick={() => pick(k)}><b>{a.label}</b><span>{a.about}</span></button>)}
        </div>
      </div>

      <div className="card">
        <h2>2 · What to include</h2>
        {SECTIONS.map(([k, label, about]) => {
          const isBlocked = blocked.includes(k), empty = !has[k](g);
          return (
            <label key={k} className={"sec" + (isBlocked || empty ? " off" : "")}>
              <input type="checkbox" checked={on.has(k) && !isBlocked && !empty} disabled={isBlocked || empty} onChange={() => flip(k)} />
              <div><b>{label}</b><span>{isBlocked ? "Left off: a college coach shouldn't see your list of other schools." : empty ? EMPTY_HINT[k] || about : about}</span></div>
            </label>
          );
        })}
        <label className="sec"><input type="checkbox" checked={initial} onChange={(e) => setInitial(e.target.checked)} /><div><b>Last initial only</b><span>Show "{g.id.f || "First"} {g.id.l ? g.id.l[0] + "." : "L."}" instead of your full last name.</span></div></label>
        {use("next") && <div style={{ marginTop: 8 }}><b style={{ fontSize: 14 }}>Where would you like help? (optional)</b><textarea rows={2} maxLength={280} value={help} onChange={(e) => setHelp(e.target.value)} placeholder="For example: I'm not sure which ID camps are worth it this spring." /></div>}
        {on.has("note") && <div style={{ marginTop: 8 }}><b style={{ fontSize: 14 }}>Your note to {who.short.toLowerCase()} (optional)</b><textarea rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A sentence or two in your own words." /></div>}
        <p className="m" style={{ fontSize: 12.5, color: "#5C6B82", marginTop: 10 }}>Never included: your date of birth, address, phone, email, or anything about your health.</p>
      </div>

      <div className="card">
        <h2>3 · Preview</h2>
        <p className="n">This is exactly what {who.short.toLowerCase()} will see.</p>
        <div className="prev"><ReportView p={payload} /></div>
      </div>

      <div className="card">
        <h2>4 · Send it</h2>
        <div className="warn"><b>Anyone with this link can see this page.</b> Send it only to the person it's for. It's a snapshot of today: send a new link when you've made progress.</div>
        <div className="linkbox" aria-label="Your report link">{link}</div>
        <div className="acts">
          <button type="button" className="btn" onClick={copy}>Copy link</button>
          <a className="btn gh" href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Here is my College Recruiting Readiness progress report:\n\n${link}\n`)}`}>Email it</a>
          <a className="btn gh" href={`sms:?&body=${encodeURIComponent(`My recruiting progress report: ${link}`)}`}>Text it</a>
          <button type="button" className="btn gh" onClick={() => setQr((x) => !x)}>{qr ? "Hide QR code" : "Show QR code"}</button>
          <a className="btn gh" href={link} target="_blank" rel="noopener noreferrer">Open the report</a>
        </div>
        {qr && (qrSvg ? <div className="qr" dangerouslySetInnerHTML={{ __html: qrSvg }} /> : <p className="n">This report is too long for a QR code. Turn off a section or two, or copy the link instead.</p>)}
        {qr && qrSvg && <p className="n" style={{ textAlign: "center" }}>Let them scan this with their phone camera.</p>}
      </div>
    </div>
  );
}
