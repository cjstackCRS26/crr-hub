import React, { useState } from "react";

/* ================= REMINDERS =================
   Puts hub dates on the student's own phone calendar: a calendar file (.ics) for Apple, Outlook and most
   phones, or a Google Calendar link. Nothing is stored or sent anywhere; the file is made on this device.
   Each date keeps the same ID every time, and the dashboard remembers what was already added (d.icsAdded),
   so "Add new dates" only adds what's new. */

const pad = (n) => String(n).padStart(2, "0");
const ymd = (iso) => iso.replace(/-/g, "");
const nextDay = (iso) => { const t = new Date(iso + "T12:00:00"); t.setDate(t.getDate() + 1); return `${t.getFullYear()}${pad(t.getMonth() + 1)}${pad(t.getDate())}`; };
const todayISO = () => { const t = new Date(); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; };
const stamp = () => new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
const esc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const fold = (line) => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = " " + s.slice(74); } out.push(s); return out.join("\r\n"); };
const fD = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/* one hub date → calendar event. alarms: minutes relative to midnight at the start of the day */
const ALARMS = { dayBefore: -15 * 60, morning: 8 * 60 };
function vevent(e) {
  const L = ["BEGIN:VEVENT", `UID:${e.uid}@crr-hub`, `DTSTAMP:${stamp()}`];
  if (e.weekly) {
    L.push(`DTSTART:${e.weekly.start}`, `DURATION:PT${e.weekly.minutes}M`, `RRULE:FREQ=WEEKLY;BYDAY=${e.weekly.byday}`);
  } else {
    L.push(`DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${nextDay(e.date)}`, "TRANSP:TRANSPARENT");
  }
  L.push(`SUMMARY:${esc(e.title)}`);
  if (e.desc) L.push(`DESCRIPTION:${esc(e.desc)}`);
  if (e.location) L.push(`LOCATION:${esc(e.location)}`);
  (e.weekly ? [0] : e.alarms || [ALARMS.morning]).forEach((m) => {
    const trig = m === 0 ? "PT0M" : m < 0 ? `-PT${Math.abs(m)}M` : `PT${m}M`;
    L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, `TRIGGER;RELATED=START:${trig}`, "END:VALARM");
  });
  L.push("END:VEVENT");
  return L;
}
export function icsText(events) {
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//College Recruiting Standard//CRR Hub//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  events.forEach((e) => L.push(...vevent(e)));
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}
export function downloadICS(events, name) {
  const blob = new Blob([icsText(events)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name.replace(/[^a-z0-9-]+/gi, "-").replace(/-+/g, "-").toLowerCase() + ".ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
export function googleLink(e) {
  const p = new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${ymd(e.date)}/${nextDay(e.date)}`, details: (e.desc || "") + "\n\nFrom your College Recruiting Readiness dashboard." });
  if (e.location) p.set("location", e.location);
  return "https://calendar.google.com/calendar/render?" + p.toString();
}

/* every upcoming date the hub knows about */
export function upcoming(d) {
  const t = todayISO(), out = [];
  (d.calendar || []).forEach((e) => {
    if (!e.date || e.done || e.date < t) return;
    out.push({ uid: `cal-${e.id}`, date: e.date, kind: e.kind || "Date", title: [e.what || "Recruiting date", e.school].filter(Boolean).join(" · "),
      desc: [e.kind, e.notes].filter(Boolean).join("\n"), location: e.location || "", alarms: [ALARMS.dayBefore, ALARMS.morning] });
  });
  (d.log || []).forEach((x) => {
    if (!x.followBy || x.followed || x.followBy < t) return;
    out.push({ uid: `follow-${x.id}`, date: x.followBy, kind: "Follow-up", title: `Follow up: ${[x.coach, x.school].filter(Boolean).join(", ") || "college coach"}`,
      desc: `Follow up on your ${(x.type || "contact").toLowerCase()} from ${x.date ? fD(x.date) : "earlier"}. Send something new: updated video, schedule or grades. Then log it in your Communication Log.`, alarms: [ALARMS.morning] });
  });
  try {
    const sc = JSON.parse(window.localStorage.getItem("crs:scholar:v1") || "null");
    ((sc && sc.list) || []).forEach((s) => {
      if (!s.deadline || s.deadline < t || !(s.status === "Interested" || s.status === "Working on it")) return;
      out.push({ uid: `scholar-${s.id}`, date: s.deadline, kind: "Scholarship", title: `Scholarship deadline: ${s.name || "scholarship"}`,
        desc: [s.sponsor && `From ${s.sponsor}`, s.reqs && s.reqs.length && `Needs: ${s.reqs.join(", ")}`, s.link].filter(Boolean).join("\n"), alarms: [-7 * 24 * 60 - 15 * 60 + 24 * 60 * 0, ALARMS.dayBefore] });
    });
  } catch (e) {}
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/* buttons for a single date */
export function AddOne({ ev, d, set, label }) {
  if (!ev) return null;
  const done = !!((d.icsAdded || {})[ev.uid]);
  const mark = () => set((x) => { x.icsAdded = { ...(x.icsAdded || {}), [ev.uid]: true }; return x; });
  return <div className="calbtns">
    <button type="button" className="btn gh sm" onClick={() => { downloadICS([ev], ev.title); mark(); }}>{done ? "Added ✓ · add again" : label || "Add to my calendar"}</button>
    <a className="btn gh sm" href={googleLink(ev)} target="_blank" rel="noopener noreferrer" onClick={mark}>Google Calendar</a>
  </div>;
}

const DAYS = [["MO", "Monday"], ["TU", "Tuesday"], ["WE", "Wednesday"], ["TH", "Thursday"], ["FR", "Friday"], ["SA", "Saturday"], ["SU", "Sunday"]];

/* the panel on the Calendar tab and Home */
export function ReminderPanel({ d, set, repsText, compact }) {
  const all = upcoming(d);
  const added = d.icsAdded || {};
  const fresh = all.filter((e) => !added[e.uid]);
  const [pickAll, setPickAll] = useState(false);
  const [day, setDay] = useState((d.weeklyRem || {}).day || "SU");
  const [time, setTime] = useState((d.weeklyRem || {}).time || "19:00");
  const take = pickAll ? all : fresh;
  const addMany = () => {
    if (!take.length) return;
    downloadICS(take, `CRR recruiting dates ${todayISO()}`);
    set((x) => { const m = { ...(x.icsAdded || {}) }; take.forEach((e) => { m[e.uid] = true; }); x.icsAdded = m; return x; });
  };
  const addWeekly = () => {
    const idx = DAYS.findIndex(([k]) => k === day);
    const t = new Date(); const want = (idx + 1) % 7; let diff = (want - t.getDay() + 7) % 7; t.setDate(t.getDate() + diff);
    const [hh, mm] = time.split(":");
    const start = `${t.getFullYear()}${pad(t.getMonth() + 1)}${pad(t.getDate())}T${hh}${mm}00`;
    downloadICS([{ uid: "weekly-reps", weekly: { start, minutes: 30, byday: day }, title: "Weekly Reps · recruiting check-in",
      desc: `Open your College Recruiting Readiness dashboard: log your Weekly Reps${repsText ? ` (target ${repsText})` : ""}, do your Three Habits check-in, and look at what's coming up.\n\nA target, not a requirement.` }], "CRR weekly check-in");
    set((x) => { x.weeklyRem = { day, time, added: todayISO() }; return x; });
  };
  const counts = all.reduce((m, e) => { m[e.kind] = (m[e.kind] || 0) + 1; return m; }, {});
  return (
    <div className="card" id="reminders">
      <p className="eyebrow" style={{ marginBottom: 2 }}>Reminders</p>
      <h2>Get reminders on your phone</h2>
      <p className="n">Put your hub dates on the calendar you already check. You'll get a reminder the day before and the morning of. Nothing is sent anywhere: your device makes a calendar file and your phone adds it.</p>
      {all.length ? <>
        <p className="n" style={{ marginBottom: 8 }}><b>{all.length} upcoming date{all.length === 1 ? "" : "s"}</b>: {Object.entries(counts).map(([k, n]) => `${n} ${k.toLowerCase()}${n === 1 ? "" : "s"}`).join(", ")}.{fresh.length < all.length ? ` ${all.length - fresh.length} already added.` : ""}</p>
        {!compact && <div className="remlist">{all.slice(0, 8).map((e) => <div className="up" key={e.uid}><span>{fD(e.date)}</span><span>{e.title}{added[e.uid] ? <small style={{ color: "#1F7A4D" }}> · added</small> : ""}</span></div>)}
          {all.length > 8 && <p className="n" style={{ fontSize: 12.5, margin: "4px 0 0" }}>and {all.length - 8} more</p>}</div>}
        <div className="calbtns" style={{ marginTop: 10 }}>
          <button type="button" className="btn sm" disabled={!take.length} onClick={addMany}>{take.length ? `Add ${take.length} ${pickAll ? "" : fresh.length < all.length ? "new " : ""}date${take.length === 1 ? "" : "s"} to my calendar` : "All your dates are added"}</button>
        </div>
        {fresh.length < all.length && <label className="inl" style={{ marginTop: 8 }}><input type="checkbox" checked={pickAll} onChange={(e) => setPickAll(e.target.checked)} /> Include dates I already added (if I deleted them or changed phones)</label>}
      </> : <p className="n">No upcoming dates yet. Add camps, visits and deadlines on the Calendar, set follow-up dates in the Communication Log, or track scholarships in the Scholarship Finder, and they'll show up here.</p>}

      <p className="sec">A weekly check-in</p>
      <p className="n" style={{ marginBottom: 8 }}>A repeating reminder to open the hub, log your Weekly Reps and do your habit check-in.{(d.weeklyRem || {}).added ? ` You added one on ${fD(d.weeklyRem.added)}.` : ""}</p>
      <div className="calbtns">
        <select aria-label="Day of the week" value={day} onChange={(e) => setDay(e.target.value)}>{DAYS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <input aria-label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value || "19:00")} />
        <button type="button" className="btn gh sm" onClick={addWeekly}>{(d.weeklyRem || {}).added ? "Add it again" : "Add my weekly check-in"}</button>
      </div>
      <p className="n" style={{ fontSize: 12.5, marginTop: 10, marginBottom: 0 }}>On iPhone, tap the file and choose Add All. On Android or a computer, open the downloaded file with your calendar app. Use Google Calendar? Use the Google Calendar button on each date. If you change a date in the hub, add it again and delete the old one.</p>
    </div>
  );
}
