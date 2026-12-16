import React, { useState, useEffect, useMemo, useRef } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level V · Exposure & Engagement · Step 9 Sharing Your Story
   Communication Lab — built from Stack's Coach Introduction Composer.

   Deliberately does not write messages for the student. It supplies
   structure, prompts and checks; every sentence is the student's.
   The tool owns the writing; the dashboard's Coach Communication Log
   owns the record. Saves on this device only.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#9A6B00", FLAG = "#8C3A3A";
const STORE = "crs:commlab:v1";

const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); return true; } catch (e) { return false; } },
};

/* ---------- language checks ---------- */
const GENERIC = [
  "great program", "amazing program", "top program", "storied program",
  "great tradition", "rich tradition", "beautiful campus", "dream school",
  "always been a dream", "big fan", "huge fan", "one of the best",
  "prestigious", "would love to play", "your school seems", "i love your school",
  "world class", "second to none",
];
const PARENT_VOICE = ["my son", "my daughter", "my child", "our son", "our daughter"];
const NAGGING = ["just checking", "did you get my", "did you receive my", "haven't heard back", "have not heard back", "just following up"];
const BURN = ["better offer", "better program", "not good enough", "waste of", "never responded", "you didn't", "you did not"];
const STOP_WORDS = new Set(["university", "college", "state", "of", "the", "at", "and", "institute", "community", "school"]);

const words = (t) => String(t || "").trim().split(/\s+/).filter(Boolean);
const wc = (t) => words(t).length;
const tokens = (t) => new Set(words(String(t || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ")).filter((w) => w.length > 2));
function similarity(a, b) {
  const A = tokens(a), B = tokens(b);
  if (A.size < 6 || B.size < 6) return 0;
  let i = 0; A.forEach((x) => { if (B.has(x)) i++; });
  return i / (A.size + B.size - i);
}

const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmt = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "";
const sheetDate = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${+m}/${+d}/${y}`; };
let SEQ = 0;
const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);

/* ---------- message types ---------- */
const T = {
  intro: {
    label: "Introduction", when: "First contact with a program", range: [90, 220], target: "120 to 200",
    sections: [
      { title: "Introduction and purpose", goal: "Say who you are, why you are writing, and why this program.",
        fields: [
          { k: "howFound", label: "How you learned about their program", area: true,
            note: "A game you watched, a camp, someone who plays there. It tells a coach whether you were paying attention or working off a list." },
          { k: "why", label: "Why their program interests you", area: true,
            note: "The test: could this sentence go to the next school on your list without changing a word? If yes, it is not an answer yet." },
        ] },
      { title: "Value and fit", goal: "Answer the question the coach is actually asking: why should I recruit you?",
        fields: [
          { k: "align", label: "How you align with their values or style of play", area: true,
            note: "Connect something specific about how they play to something specific about how you play." },
        ] },
      { title: "Close and next step", goal: "Thank them and give them one thing to answer.",
        fields: [
          { k: "ask", label: "Your question or next step", area: true,
            note: "One line a coach can answer. What they are recruiting at your position for your class. Whether they will be at an event you are attending." },
        ] },
    ],
    subject: (f, c) => [c.gradYear, c.position || c.sport, c.name, c.school].filter(Boolean).join(" | ") + (c.film ? " | Film" : ""),
    body: (f, c) => {
      const P = [];
      const s1 = [`My name is ${c.name || "[your name]"}.`,
        `I am a ${c.gradYear || "[year]"} ${c.position || c.sport || "[position]"} at ${c.school || "[high school]"}${c.city ? " in " + c.city : ""}${c.club ? `, and I play club for ${c.club}` : ""}.`];
      if (f.howFound) s1.push(f.howFound.trim());
      if (f.why) s1.push(f.why.trim());
      P.push(s1.join(" "));
      const s2 = [];
      if (c.athAchieve) s2.push(c.athAchieve.trim());
      if (c.measurables) s2.push(c.measurables.trim());
      const acad = [];
      if (c.gpa) acad.push(`I carry a ${c.gpa.trim()} GPA`);
      if (c.tests) acad.push(c.tests.trim());
      if (c.major) acad.push(`and I am interested in studying ${c.major.trim()}`);
      if (acad.length) s2.push(acad.join(" ") + ".");
      if (c.qualities) s2.push(c.qualities.trim());
      if (s2.length) P.push(s2.join(" "));
      if (f.align) P.push(f.align.trim());
      P.push("Thank you for your time and consideration.");
      const links = [];
      if (c.film) links.push(`Film: ${c.film.trim()}`);
      if (c.profile) links.push(`Profile: ${c.profile.trim()}`);
      if (links.length) P.push(links.join("\n"));
      if (f.ask) P.push(f.ask.trim());
      if (c.hsCoach) P.push(`My high school coach, ${c.hsCoach.trim()}, can speak to my work${c.hsCoachContact ? ` and can be reached at ${c.hsCoachContact.trim()}` : ""}.`);
      return P;
    },
    checks: (f, c, add) => {
      if (!c.film) add("stop", "No film link", "An introduction without film is a message a coach cannot act on. Add it on My profile.", "profile");
      if (!f.howFound) add("warn", "You never say how you found them", "It tells a coach whether you were paying attention or working off a list.", "howFound");
      if (!f.why) add("stop", "No reason for this program", "This is the sentence that proves it is not a mass email.", "why");
      else if (wc(f.why) < 12) add("warn", "The reason is thin", "One short sentence rarely proves you actually looked at this program.", "why");
      if (!f.align) add("warn", "The fit is missing", "How you match their values or style of play is the part a coach reads twice.", "align");
      if (!f.ask) add("warn", "No clear ask", "\"Let me know what you think\" gives a coach nothing to reply to.", "ask");
    },
    copyFields: ["why", "align", "howFound"],
  },
  followup: {
    label: "Follow-up", when: "No reply after two weeks or more", range: [50, 150], target: "60 to 140",
    sections: [
      { title: "What is new", goal: "A follow-up with nothing new is a reminder, and coaches skip reminders. Lead with what changed.",
        fields: [
          { k: "firstDate", label: "When you first wrote", date: true, note: "So the coach can find your first email." },
          { k: "newInfo", label: "What is new since then", area: true,
            note: "Updated film, a result, a time or stat that improved, a grade, a new event on your schedule. One or two sentences." },
        ] },
      { title: "Close", goal: "Make the next step easy.",
        fields: [
          { k: "ask", label: "Your question or next step", area: true, note: "One line a coach can answer." },
        ] },
    ],
    subject: (f, c) => [c.gradYear, c.position || c.sport, c.name].filter(Boolean).join(" ") + " | Update" + (c.film ? " + film" : ""),
    body: (f, c) => {
      const P = [];
      P.push(`I wrote to you${f.firstDate ? " on " + new Date(f.firstDate + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric" }) : ""} about your program. I am a ${c.gradYear || "[year]"} ${c.position || c.sport || "[position]"} at ${c.school || "[high school]"}.`);
      if (f.newInfo) P.push(f.newInfo.trim());
      if (c.film) P.push(`Film: ${c.film.trim()}`);
      if (f.ask) P.push(f.ask.trim());
      P.push("Thank you for your time.");
      return P;
    },
    checks: (f, c, add) => {
      if (!f.newInfo) add("stop", "Nothing new", "Give the coach a reason to open this one: new film, a result, an event.", "newInfo");
      const low = (f.newInfo + " " + f.ask).toLowerCase();
      const n = NAGGING.find((p) => low.includes(p));
      if (n) add("warn", "Reads like a reminder", `"${n}" puts the coach on the spot. Lead with what is new instead.`, "newInfo");
      if (!f.firstDate) add("warn", "No date for your first email", "It helps the coach find your first message.", "firstDate");
    },
    copyFields: ["newInfo"],
  },
  event: {
    label: "Event schedule", when: "You will be at a camp, showcase or tournament", range: [50, 160], target: "60 to 150",
    sections: [
      { title: "Where they can see you", goal: "Coaches plan their event schedules ahead. Make it easy to find you.",
        fields: [
          { k: "eventName", label: "Event", note: "The name the event uses." },
          { k: "eventStart", label: "First day", date: true },
          { k: "location", label: "Where", note: "City, and the complex or venue if you know it." },
          { k: "schedule", label: "Your games or heats", area: true, note: "Days, times and field or court numbers. Add them when the schedule comes out." },
          { k: "jersey", label: "Team and number", note: "Coaches scan by number. Team name, jersey number and colors." },
        ] },
      { title: "Close", goal: "Ask one thing.",
        fields: [
          { k: "ask", label: "Your question", area: true, note: "Will they be at the event? Is there a game they would like to see?" },
        ] },
    ],
    subject: (f, c) => [c.gradYear, c.position || c.sport, c.name].filter(Boolean).join(" ") + (f.eventName ? ` | ${f.eventName}` : "") + (f.eventStart ? ` ${fmt(f.eventStart)}` : "") + (f.jersey ? ` | ${f.jersey}` : ""),
    body: (f, c) => {
      const P = [];
      P.push(`I am a ${c.gradYear || "[year]"} ${c.position || c.sport || "[position]"} at ${c.school || "[high school]"}, and I will be competing at ${f.eventName || "[event]"}${f.location ? " in " + f.location.trim() : ""}${f.eventStart ? ", starting " + new Date(f.eventStart + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }) : ""}.`);
      if (f.jersey) P.push(`I will be wearing ${f.jersey.trim()}.`);
      if (f.schedule) P.push(`My schedule:\n${f.schedule.trim()}`);
      if (c.film) P.push(`Film: ${c.film.trim()}`);
      if (f.ask) P.push(f.ask.trim());
      P.push("Thank you, and I hope to see you there.");
      return P;
    },
    checks: (f, c, add) => {
      if (!f.eventName) add("stop", "No event named", "Name the event the way the event names itself.", "eventName");
      if (!f.eventStart) add("stop", "No date", "Coaches plan by date.", "eventStart");
      else {
        const days = Math.round((new Date(f.eventStart + "T12:00:00") - new Date(todayISO() + "T12:00:00")) / 86400000);
        if (days < 0) add("warn", "This event has passed", "Check the date.", "eventStart");
        else if (days < 5) add("warn", "Close to the event", `${days} day${days === 1 ? "" : "s"} out. Most coaches set their event plans a week or more ahead. Send it anyway, and send the next one earlier.`, "eventStart");
      }
      if (!f.jersey) add("warn", "No number", "Coaches scan rosters by jersey number.", "jersey");
      if (!f.schedule) add("warn", "No game times", "Add days, times and fields when the schedule comes out, then send an update.", "schedule");
    },
    copyFields: [],
  },
  reply: {
    label: "Reply to a coach", when: "A coach wrote to you", range: [30, 200], target: "40 to 180",
    sections: [
      { title: "What they asked", goal: "Answer everything they asked, in the order they asked it.",
        fields: [
          { k: "theirSubject", label: "Their subject line", note: "Reply in the same thread so they keep the history." },
          { k: "theirAsk", label: "What the coach asked or said", area: true, note: "Your notes, in your words. It keeps your answer on track." },
        ] },
      { title: "Your answer", goal: "Answer first, then keep the conversation going.",
        fields: [
          { k: "answer", label: "Your answer", area: true, minH: 110 },
          { k: "questionBack", label: "One question back", area: true, note: "About their program, their timeline or a next step. It shows interest and keeps the thread alive." },
        ] },
    ],
    subject: (f) => f.theirSubject ? (/^re:/i.test(f.theirSubject.trim()) ? f.theirSubject.trim() : "Re: " + f.theirSubject.trim()) : "Re: ",
    body: (f, c) => {
      const P = ["Thank you for reaching out."];
      if (f.answer) P.push(f.answer.trim());
      if (f.questionBack) P.push(f.questionBack.trim());
      P.push("Thank you again, and I look forward to hearing from you.");
      return P;
    },
    checks: (f, c, add) => {
      if (!f.answer) add("stop", "No answer yet", "Answer what the coach asked before anything else.", "answer");
      if (!f.theirAsk) add("warn", "Note what they asked", "Writing it down first is how you make sure you answer every part.", "theirAsk");
      if (!f.questionBack) add("warn", "No question back", "One question keeps the conversation going.", "questionBack");
      if (!f.theirSubject) add("warn", "No subject", "Reply in their thread so the coach keeps the history.", "theirSubject");
    },
    copyFields: [],
  },
  thanks: {
    label: "Thank-you", when: "After a call, visit or camp", range: [40, 140], target: "50 to 130",
    sections: [
      { title: "What happened", goal: "Send it within a day or two. Name one specific thing.",
        fields: [
          { k: "what", label: "What you are thanking them for", note: "The call on Tuesday, the unofficial visit, the camp." },
          { k: "specific", label: "One specific thing you learned or valued", area: true,
            note: "Something only that conversation or visit could give you. This is what separates a thank-you from a form letter." },
          { k: "next", label: "What you will do next", area: true, note: "Send updated film, apply, plan a visit, keep them posted on your season." },
        ] },
    ],
    subject: (f, c) => `Thank you${f.what ? " for " + f.what.trim().replace(/^for\s+/i, "") : ""} | ${c.name || "[your name]"}`,
    body: (f, c) => {
      const P = [`Thank you for ${f.what ? f.what.trim().replace(/^for\s+/i, "") : "[what you are thanking them for]"}.`];
      if (f.specific) P.push(f.specific.trim());
      if (f.next) P.push(f.next.trim());
      P.push("Thank you again for your time.");
      return P;
    },
    checks: (f, c, add) => {
      if (!f.specific) add("stop", "Nothing specific", "A thank-you with nothing specific reads like a form letter.", "specific");
      if (!f.what) add("warn", "Say what for", "Name the call, visit or camp.", "what");
      if (!f.next) add("warn", "No next step", "Tell them what you will do next.", "next");
    },
    copyFields: ["specific"],
  },
  decline: {
    label: "Polite decline", when: "You are choosing another path", range: [40, 140], target: "50 to 130",
    sections: [
      { title: "Your decision", goal: "Tell them early and kindly. Coaches remember who told them, and they move between schools.",
        fields: [
          { k: "decision", label: "Your decision", area: true, note: "Committed elsewhere, chose a different level, or no longer pursuing this program. A reason is optional." },
          { k: "thanks", label: "What you appreciated about their recruiting", area: true, note: "Something real. It is the last thing they will read from you." },
        ] },
    ],
    subject: (f, c) => `${c.name || "[your name]"} | An update on my decision`,
    body: (f, c) => {
      const P = ["I wanted you to hear this from me directly."];
      if (f.decision) P.push(f.decision.trim());
      if (f.thanks) P.push(f.thanks.trim());
      P.push("Thank you for your time and for considering me. I wish you and your team the best this season.");
      return P;
    },
    checks: (f, c, add) => {
      if (!f.decision) add("stop", "No decision stated", "Say it clearly in the first lines.", "decision");
      if (!f.thanks) add("warn", "No thanks", "Name something you appreciated.", "thanks");
      const low = (f.decision + " " + f.thanks).toLowerCase();
      const b = BURN.find((p) => low.includes(p));
      if (b) add("stop", "Could burn a bridge", `"${b}" can read as a complaint. Keep it to your decision and your thanks.`, "decision");
    },
    copyFields: [],
  },
};
const TYPE_ORDER = ["intro", "followup", "event", "reply", "thanks", "decline"];

const CORE_KEYS = ["name", "gradYear", "sport", "position", "school", "city", "club", "gpa", "major", "tests",
  "athAchieve", "qualities", "measurables", "film", "profile", "phone", "email", "hsCoach", "hsCoachContact"];
const EMPTY_CORE = Object.fromEntries(CORE_KEYS.map((k) => [k, ""]));

/* ---------- analysis for one draft ---------- */
function analyse(d, core, drafts) {
  const type = T[d.type];
  const f = d.f || {};
  const out = [];
  const add = (lvl, t, msg, field) => out.push({ lvl, t, d: msg, field });
  if (!d.program.trim()) add("stop", "No program", "Which school is this for?", "program");
  if (!d.coachLast.trim()) add("stop", "No coach name", "\"Dear Coach\" tells a coach this went to fifty programs. Their name is on the staff directory.", "coachLast");
  type.checks(f, core, add);

  const studentText = Object.values(f).join(" ").toLowerCase();
  if (["intro", "followup", "event"].includes(d.type)) {
    const hit = GENERIC.find((g) => studentText.includes(g));
    if (hit) add("stop", "Generic language", `"${hit}" appears in almost every email a coach deletes. Say something that is only true of this program.`, null);
  }
  const subject = (d.subjectOverride || type.subject(f, core)).trim();
  const body = assemble(d, core);
  const low = body.toLowerCase();
  if (PARENT_VOICE.find((g) => low.includes(g))) add("stop", "This reads like a parent wrote it", "Coaches want to hear from the athlete. Rewrite it in your own voice.", null);
  if ((body.match(/!/g) || []).length > 2) add("warn", "Too many exclamation points", "Enthusiasm reads better in what you say than in punctuation.", null);
  if (d.type === "intro" && d.program.trim()) {
    const key = words(d.program.toLowerCase().replace(/[^a-z0-9\s]/g, " ")).filter((w) => !STOP_WORDS.has(w));
    const named = key.length ? key.some((w) => low.includes(w)) : low.includes(d.program.toLowerCase());
    if (!named) add("warn", "The school is never named", "Naming the program in your own sentences is the simplest proof this was not a mass email.", "why");
  }
  if (core.email && /hotmail|aol\.com/i.test(core.email)) add("warn", "Check your email address", "Use an address you check every day.", "profile");
  if (subject.length > 60) add("warn", "Long subject", "Phones cut subjects at about 40 characters. Put the important part first.", "subject");

  /* copied from another school's draft */
  type.copyFields.forEach((k) => {
    if (!f[k] || wc(f[k]) < 8) return;
    drafts.forEach((o) => {
      if (o.id === d.id || o.program.trim().toLowerCase() === d.program.trim().toLowerCase()) return;
      const s = similarity(f[k], (o.f || {})[k]);
      if (s >= 0.6) add("stop", "Copied from another school", `This is nearly the same as what you wrote to ${o.program || "another school"}. Each school gets its own reason.`, k);
    });
  });

  const n = wc(body);
  const [lo, hi] = type.range;
  if (n > hi) add("warn", "Long", `${n} words. Coaches read these on a phone between meetings. Aim for ${type.target}.`, null);
  if (n < lo && core.name) add("warn", "Short", `${n} words. Aim for ${type.target}.`, null);

  const dedup = []; const seen = new Set();
  out.forEach((x) => { const k = x.t + "|" + x.field; if (!seen.has(k)) { seen.add(k); dedup.push(x); } });
  return { checks: dedup, subject, body, words: n };
}

function assemble(d, core) {
  const type = T[d.type];
  const P = type.body(d.f || {}, core).filter(Boolean);
  const sign = [core.name || "[your name]"];
  const line2 = [core.gradYear && `Class of ${core.gradYear}`, core.position || core.sport, core.school].filter(Boolean).join(" · ");
  if (line2) sign.push(line2);
  const foot = [core.phone, core.email].filter((x) => x && x.trim()).join(" · ");
  if (foot) sign.push(foot);
  return `Coach ${d.coachLast || "[last name]"},\n\n` + P.join("\n\n") + "\n\n" + sign.join("\n");
}

/* ============================================================ */

function Tag({ per }) {
  return <span className="tag" style={{ background: per ? "#FDF3E0" : "#EEF1F6", color: per ? "#7A5512" : MUTE, borderColor: per ? "#E8CE99" : LINE }}>{per ? "This school" : "Write once"}</span>;
}

function Note({ items }) {
  if (!items || !items.length) return null;
  return (
    <div style={{ marginTop: 6 }}>
      {items.map((c, i) => (
        <p key={i} className="inl" style={{ color: c.lvl === "stop" ? FLAG : AMBER }}>
          <span className="inldot" style={{ background: c.lvl === "stop" ? FLAG : AMBER }} />{c.t}. <span style={{ color: MUTE }}>{c.d}</span>
        </p>
      ))}
    </div>
  );
}

function Input({ label, value, onChange, note, per, area, minH, date, issues, placeholder }) {
  return (
    <div className="fd">
      <div className="lbrow"><label className="lb">{label}</label>{per !== undefined && <Tag per={per} />}</div>
      {note && <p className="hint">{note}</p>}
      {area
        ? <textarea className="inp ta" value={value || ""} placeholder={placeholder} style={minH ? { minHeight: minH } : undefined} onChange={(e) => onChange(e.target.value)} />
        : <input className="inp" type={date ? "date" : "text"} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />}
      {area && value ? <p className="wcount">{wc(value)} words</p> : null}
      <Note items={issues} />
    </div>
  );
}

function PhonePreview({ name, subject, body }) {
  const first = body.split("\n\n").slice(1).join(" ").replace(/\s+/g, " ").slice(0, 95);
  const cut = subject.length > 40 ? subject.slice(0, 40).trimEnd() + "…" : subject;
  return (
    <div className="phone">
      <p className="phone-cap">How it lands in a coach's inbox on a phone</p>
      <div className="phone-row">
        <div className="phone-av">{(name || "?").trim().charAt(0).toUpperCase()}</div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span className="phone-from">{name || "Your name"}</span><span className="phone-time">now</span>
          </div>
          <p className="phone-subj">{cut || "(no subject)"}</p>
          <p className="phone-snip">{first}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */

export default function CommunicationLab() {
  const saved = useRef(store.get()).current || {};
  const [tab, setTab] = useState("studio");
  const [core, setCore] = useState({ ...EMPTY_CORE, ...(saved.core || {}) });
  const [drafts, setDrafts] = useState(saved.drafts || []);
  const [log, setLog] = useState(saved.log || []);
  const [openId, setOpenId] = useState(saved.openId || null);
  const [picking, setPicking] = useState(false);
  const [msg, setMsg] = useState("");
  const [storeOk, setStoreOk] = useState(true);
  const [logForm, setLogForm] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  useEffect(() => { setStoreOk(store.set({ core, drafts, log, openId })); }, [core, drafts, log, openId]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3500); return () => clearTimeout(t); }, [msg]);

  const go = (t) => { setTab(t); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} };
  const setC = (k, v) => setCore((p) => ({ ...p, [k]: v }));
  const open = drafts.find((d) => d.id === openId) || null;
  const upd = (patch) => setDrafts((p) => p.map((d) => d.id === openId ? { ...d, ...patch, updated: todayISO() } : d));
  const updF = (k, v) => setDrafts((p) => p.map((d) => d.id === openId ? { ...d, f: { ...d.f, [k]: v }, updated: todayISO() } : d));

  const newDraft = (type, seed = {}) => {
    const d = { id: uid("d"), type, program: "", coachLast: "", coachEmail: "", f: {}, subjectOverride: "", status: "draft", updated: todayISO(), ...seed };
    setDrafts((p) => [d, ...p]); setOpenId(d.id); setPicking(false); go("studio");
  };

  const A = useMemo(() => open ? analyse(open, core, drafts) : null, [open, core, drafts]);
  const issuesFor = (k) => A ? A.checks.filter((c) => c.field === k) : [];
  const stops = A ? A.checks.filter((c) => c.lvl === "stop") : [];

  const copyText = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); setMsg(ok); return true; }
    catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); return false; }
  };

  /* ---------- log ---------- */
  const dueList = log.filter((x) => x.dir === "Sent" && x.followBy && !x.done && x.followBy <= todayISO());
  const markSent = () => {
    if (!open || stops.length) return;
    const gap = open.type === "event" ? 7 : 14;
    const entry = { id: uid("l"), date: todayISO(), school: open.program.trim(), coach: open.coachLast.trim(),
      type: "Email", subject: A.subject, dir: "Sent", platform: "Email",
      followBy: open.type === "decline" || open.type === "thanks" ? "" : addDays(todayISO(), gap),
      notes: T[open.type].label, done: false, copied: false, draftId: open.id };
    setLog((p) => [entry, ...p]);
    setDrafts((p) => p.map((d) => d.id === open.id ? { ...d, status: "sent", sentOn: todayISO() } : d));
    setMsg("Logged. Copy the row into your Coach Log on the Log tab.");
    go("log");
  };
  const rowText = (x) => [sheetDate(x.date), x.school, x.coach ? "Coach " + x.coach : "", x.type, x.subject, x.dir, x.platform,
    sheetDate(x.followBy), "", x.notes || ""].map((v) => String(v).replace(/[\t\n]+/g, " ")).join("\t");
  const copyRows = async (rows) => {
    if (!rows.length) return;
    const ok = await copyText(rows.map(rowText).join("\n"),
      `${rows.length} row${rows.length === 1 ? "" : "s"} copied. In the Coach Log, click column B of the next empty row and paste.`);
    if (ok) setLog((p) => p.map((x) => rows.find((r) => r.id === x.id) ? { ...x, copied: true } : x));
  };
  const saveLogForm = () => {
    if (!logForm.school.trim()) return;
    setLog((p) => [{ ...logForm, id: uid("l"), school: logForm.school.trim(), copied: false, done: false }, ...p]);
    setLogForm(null);
  };

  const coreDone = ["name", "gradYear", "sport", "school", "film", "email"].filter((k) => core[k].trim()).length;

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
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;line-height:1.25;font-weight:600;margin:0 0 6px;}
        h3.t{font-size:14px;font-weight:600;margin:22px 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:14px;}
        .lb{display:block;font-size:12.5px;font-weight:600;}
        .lbrow{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:5px;}
        .tag{font-size:9.5px;font-weight:700;letter-spacing:.03em;padding:2px 7px;border-radius:10px;border:1px solid;white-space:nowrap;}
        .inp{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:80px;resize:vertical;line-height:1.5;}
        .wcount{font-size:10.5px;color:${MUTE};margin:3px 0 0;text-align:right;}
        .inl{font-size:12px;line-height:1.45;margin:3px 0 0;display:flex;gap:6px;align-items:flex-start;font-weight:600;}
        .inldot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;margin-top:5px;}
        .row2{display:flex;gap:8px;} .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible,.mini:focus-visible,.pick:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .sec{margin:20px 0 10px;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};margin:0 0 3px;text-transform:uppercase;}
        .goal{font-size:13px;line-height:1.55;color:#33455F;margin:0 0 10px;max-width:62ch;}
        .pick{display:block;width:100%;text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 14px;margin-bottom:7px;cursor:pointer;}
        .pick:hover{border-color:${GOLD};}
        .dcard{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 14px;margin-bottom:7px;display:flex;gap:10px;align-items:center;}
        .pill{font-size:10px;font-weight:700;letter-spacing:.04em;padding:2px 8px;border-radius:10px;white-space:nowrap;}
        .mail{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:16px;margin-bottom:9px;}
        .subjv{font-size:13.5px;font-weight:600;margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid ${LINE};word-break:break-word;}
        .bodytx{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.7;white-space:pre-wrap;margin:0;user-select:text;word-break:break-word;}
        .wcb{display:flex;justify-content:space-between;font-size:11.5px;color:${MUTE};margin-top:12px;padding-top:10px;border-top:1px solid ${LINE};}
        .chk{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:10px 12px;margin-bottom:6px;}
        .phone{background:#fff;border:1px solid ${LINE};border-radius:14px;padding:12px 14px;margin-bottom:12px;max-width:380px;}
        .phone-cap{font-size:10.5px;color:${MUTE};margin:0 0 9px;font-weight:600;letter-spacing:.03em;}
        .phone-row{display:flex;gap:10px;}
        .phone-av{width:34px;height:34px;border-radius:50%;background:${NAVY2};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex:0 0 auto;}
        .phone-from{font-size:13.5px;font-weight:700;} .phone-time{font-size:11px;color:${MUTE};}
        .phone-subj{font-size:13px;font-weight:600;margin:1px 0 1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        .phone-snip{font-size:12px;color:${MUTE};margin:0;line-height:1.4;max-height:34px;overflow:hidden;}
        .lrow{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #EDF0F5;}
        .lrow:last-child{border-bottom:none;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:13px 14px;margin-bottom:9px;}
        .sel{width:100%;font-family:inherit;font-size:14px;padding:9px 10px;border:1px solid ${LINE};border-radius:3px;background:#fff;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:76px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:760px;margin:0 auto;display:flex;gap:8px;}
        a.lk{color:${NAVY2};}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;gap:0;} .tb{font-size:11.5px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level V · Step 9<br />Communication Lab</span>
        </div>
        <div className="tabs">
          {[["studio", "Messages"], ["profile", `My profile${coreDone < 6 ? " · " + coreDone + "/6" : ""}`], ["log", `Log${dueList.length ? " · " + dueList.length + " due" : ""}`]].map(([v, t]) => (
            <button key={v} type="button" className="tb" onClick={() => { if (v === "studio") { setOpenId(null); setPicking(false); } go(v); }}
              style={{ color: tab === v ? "#fff" : "#8FA3BF", borderBottomColor: tab === v ? GOLD : "transparent", fontWeight: tab === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ================= MESSAGES: list ================= */}
        {tab === "studio" && !open && !picking && (
          <div>
            <h1 className="t">Your messages to coaches</h1>
            <p className="lead">Every message here is yours. The lab gives you the structure and tells you what a coach will notice, but it never writes a sentence for you.</p>

            {dueList.length > 0 && (
              <div className="fl" style={{ borderLeftColor: FLAG }}>
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 6px" }}>{dueList.length} follow-up{dueList.length === 1 ? "" : "s"} due</p>
                {dueList.slice(0, 4).map((x) => (
                  <div key={x.id} style={{ display: "flex", gap: 8, alignItems: "center", margin: "6px 0" }}>
                    <span style={{ flex: 1, fontSize: 13 }}>{x.school} · sent {fmt(x.date)}</span>
                    <button type="button" className="mini" onClick={() => newDraft("followup", { program: x.school, coachLast: x.coach, f: { firstDate: x.date } })}>Write the follow-up</button>
                  </div>
                ))}
              </div>
            )}

            {coreDone < 6 && (
              <div className="fl">
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 4px" }}>Start with My profile</p>
                <p className="hint" style={{ margin: "0 0 8px" }}>Your name, class, sport, school, film and email go into every message. Write them once.</p>
                <button type="button" className="mini" onClick={() => go("profile")}>Open My profile</button>
              </div>
            )}

            <button type="button" className="btn" style={{ width: "100%", margin: "6px 0 16px" }} onClick={() => setPicking(true)}>Start a new message</button>

            {drafts.length === 0 ? (
              <p className="n">No messages yet.</p>
            ) : drafts.map((d) => {
              const a = analyse(d, core, drafts);
              const st = a.checks.filter((c) => c.lvl === "stop").length;
              return (
                <div key={d.id} className="dcard">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{d.program || "No school yet"}</p>
                    <p className="hint" style={{ margin: "2px 0 0" }}>{T[d.type].label}{d.coachLast ? " · Coach " + d.coachLast : ""} · {d.status === "sent" ? "sent " + fmt(d.sentOn) : "edited " + fmt(d.updated)}</p>
                  </div>
                  <span className="pill" style={d.status === "sent" ? { background: "#E6F2EC", color: GREEN } : st ? { background: "#F6E9E9", color: FLAG } : { background: "#FDF3E0", color: "#7A5512" }}>
                    {d.status === "sent" ? "Sent" : st ? `${st} to fix` : "Ready"}</span>
                  <button type="button" className="mini" onClick={() => { setOpenId(d.id); go("studio"); }}>Open</button>
                  <button type="button" className="mini" style={{ color: confirmDel === d.id ? FLAG : MUTE }}
                    onBlur={() => setConfirmDel(null)}
                    onClick={() => { if (confirmDel !== d.id) { setConfirmDel(d.id); return; } setDrafts((p) => p.filter((x) => x.id !== d.id)); setConfirmDel(null); }}>
                    {confirmDel === d.id ? "Delete?" : "×"}</button>
                </div>
              );
            })}
          </div>
        )}

        {/* ================= MESSAGES: pick a type ================= */}
        {tab === "studio" && picking && (
          <div>
            <h1 className="t">What are you writing?</h1>
            {TYPE_ORDER.map((k) => (
              <button key={k} type="button" className="pick" onClick={() => newDraft(k)}>
                <span style={{ display: "block", fontSize: 14.5, fontWeight: 600 }}>{T[k].label}</span>
                <span style={{ display: "block", fontSize: 12, color: MUTE, marginTop: 2 }}>{T[k].when} · {T[k].target} words</span>
              </button>
            ))}
            <p className="n" style={{ marginTop: 12 }}>Writing to a second school? Start a new introduction. Each school gets its own reasons, and the lab will flag text copied from another school's draft.</p>
          </div>
        )}

        {/* ================= MESSAGES: editor ================= */}
        {tab === "studio" && open && A && (
          <div>
            <p className="secn" style={{ margin: "0 0 4px" }}>{T[open.type].label}</p>
            <h1 className="t">{open.program || "New message"}</h1>
            {open.status === "sent" && <p className="hint" style={{ color: GREEN, fontWeight: 600 }}>Sent {fmt(open.sentOn)}. Changes here will not change what the coach received.</p>}

            <div className="card">
              <div className="row2">
                <Input per label="Program" value={open.program} onChange={(v) => upd({ program: v })}
                  note="Exactly as it appears on your College List, so the dashboard matches it." issues={issuesFor("program")} />
                <Input per label="Coach's last name" value={open.coachLast} onChange={(v) => upd({ coachLast: v })}
                  note="From the staff directory." issues={issuesFor("coachLast")} />
              </div>
              <Input per label="Coach's email" value={open.coachEmail} onChange={(v) => upd({ coachEmail: v })} />
            </div>

            {T[open.type].sections.map((s, i) => (
              <div key={s.title}>
                <div className="sec">
                  <p className="secn">Section {i + 1}</p>
                  <h2 className="t">{s.title}</h2>
                  <p className="goal">{s.goal}</p>
                </div>
                <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                  {s.fields.map((fd) => (
                    <Input key={fd.k} per label={fd.label} note={fd.note} area={fd.area} date={fd.date} minH={fd.minH}
                      value={open.f[fd.k]} onChange={(v) => updF(fd.k, v)} issues={issuesFor(fd.k)} />
                  ))}
                </div>
              </div>
            ))}

            {issuesFor("profile").length > 0 && (
              <div className="card"><Note items={issuesFor("profile")} />
                <button type="button" className="mini" style={{ marginTop: 8 }} onClick={() => go("profile")}>Open My profile</button></div>
            )}

            <div className="sec">
              <p className="secn">Read it as a coach would</p>
              <h2 className="t">Preview</h2>
            </div>
            <PhonePreview name={core.name} subject={A.subject} body={A.body} />

            {A.checks.filter((c) => !c.field || c.field === "subject").map((c, i) => (
              <div key={i} className="chk" style={{ borderLeft: `3px solid ${c.lvl === "stop" ? FLAG : AMBER}` }}>
                <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 3px", color: c.lvl === "stop" ? FLAG : AMBER }}>{c.t}</p>
                <p className="hint" style={{ margin: 0 }}>{c.d}</p>
              </div>
            ))}

            <div className="mail">
              <Input label="Subject" value={open.subjectOverride || A.subject} onChange={(v) => upd({ subjectOverride: v === A.subject ? "" : v })}
                note="Built from your profile. Edit it if you like." />
              <pre className="bodytx">{A.body}</pre>
              <div className="wcb">
                <span>{A.words} words · aim for {T[open.type].target}</span>
                <span style={{ fontWeight: 600, color: stops.length ? FLAG : A.checks.length ? AMBER : GREEN }}>
                  {stops.length ? `${stops.length} to fix` : A.checks.length ? `${A.checks.length} to consider` : "Nothing flagged"}</span>
              </div>
            </div>

            <div className="card">
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                <button type="button" className="btn" style={{ flex: "1 1 140px", background: GOLD }}
                  onClick={() => copyText(`Subject: ${A.subject}\n\n${A.body}`, "Copied. Paste it into your own email and send it from there.")}>Copy email</button>
                {open.coachEmail && (
                  <a className="mini" style={{ padding: "12px 14px", textDecoration: "none" }}
                    href={`mailto:${encodeURIComponent(open.coachEmail.trim())}?subject=${encodeURIComponent(A.subject)}&body=${encodeURIComponent(A.body)}`}>Open in my email app</a>
                )}
              </div>
              <p className="hint" style={{ margin: "10px 0 0" }}>Send it from your own email account. A coach replying needs to reach you.</p>
            </div>

            {open.status !== "sent" && (
              <div className="card">
                <p className="hint" style={{ margin: "0 0 9px" }}>Once you have actually sent it, log it. That starts your follow-up clock and gives you the row for your Coach Log.</p>
                <button type="button" className="btn" style={{ width: "100%" }} disabled={stops.length > 0} onClick={markSent}>
                  {stops.length ? "Fix what is flagged in red first" : `I sent this to ${open.program}`}</button>
              </div>
            )}

            <div className="fl">
              <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px" }}>No reply does not mean no interest</p>
              <p className="hint" style={{ margin: 0 }}>
                Rules govern when a college coach may contact you. They differ by division, sport and date, and a coach can often receive your email long before they may answer it. Check the{" "}
                <a className="lk" href="https://www.ncaa.org/sports/2014/9/9/recruiting-calendars.aspx" target="_blank" rel="noopener noreferrer">NCAA recruiting calendars</a> for your sport.
              </p>
            </div>
          </div>
        )}

        {/* ================= PROFILE ================= */}
        {tab === "profile" && (
          <div>
            <h1 className="t">My profile</h1>
            <p className="n">Write these once. They carry into every message. Keep them current: a coach who checks one number and finds it out of date stops trusting the rest.</p>
            <h3 className="t">Who you are</h3>
            <div className="card">
              <div className="row2">
                <Input per={false} label="Full name" value={core.name} onChange={(v) => setC("name", v)} />
                <Input per={false} label="Graduation year" value={core.gradYear} onChange={(v) => setC("gradYear", v)} />
              </div>
              <div className="row2">
                <Input per={false} label="Sport" value={core.sport} onChange={(v) => setC("sport", v)} />
                <Input per={false} label="Position or event" value={core.position} onChange={(v) => setC("position", v)} />
              </div>
              <Input per={false} label="High school" value={core.school} onChange={(v) => setC("school", v)} />
              <div className="row2">
                <Input per={false} label="City and state" value={core.city} onChange={(v) => setC("city", v)} />
                <Input per={false} label="Club or travel team" value={core.club} onChange={(v) => setC("club", v)} />
              </div>
            </div>
            <h3 className="t">What you bring</h3>
            <div className="card">
              <Input per={false} area label="Athletic achievements" value={core.athAchieve} onChange={(v) => setC("athAchieve", v)}
                note="Stats, awards, results, written as a sentence rather than a list of abbreviations." />
              <Input per={false} label="Key measurables" value={core.measurables} onChange={(v) => setC("measurables", v)} note="Only numbers that are current and true." />
              <div className="row2">
                <Input per={false} label="GPA" value={core.gpa} onChange={(v) => setC("gpa", v)} />
                <Input per={false} label="Academic interest" value={core.major} onChange={(v) => setC("major", v)} />
              </div>
              <Input per={false} label="Test scores" value={core.tests} onChange={(v) => setC("tests", v)}
                note="Optional. SAT and ACT are no longer part of NCAA initial eligibility, though colleges may still use them for admission and merit aid." />
              <Input per={false} area label="Your unique qualities, work ethic and dedication" value={core.qualities} onChange={(v) => setC("qualities", v)}
                note="Not adjectives. Something you can point to that a teammate would confirm. Your identity statement from Step 3 is a good start." />
            </div>
            <h3 className="t">Links and contact</h3>
            <div className="card">
              <Input per={false} label="Film link" value={core.film} onChange={(v) => setC("film", v)} note="Required for introductions." />
              <Input per={false} label="Recruiting profile link" value={core.profile} onChange={(v) => setC("profile", v)} note="Optional." />
              <div className="row2">
                <Input per={false} label="Email" value={core.email} onChange={(v) => setC("email", v)} note="One you check every day." />
                <Input per={false} label="Phone" value={core.phone} onChange={(v) => setC("phone", v)} />
              </div>
            </div>
            <h3 className="t">Your coach</h3>
            <div className="card">
              <p className="hint">College coaches call high school coaches. Naming yours, with permission, is one of the strongest things in a first email.</p>
              <div className="row2">
                <Input per={false} label="High school coach" value={core.hsCoach} onChange={(v) => setC("hsCoach", v)} />
                <Input per={false} label="Their email or phone" value={core.hsCoachContact} onChange={(v) => setC("hsCoachContact", v)} note="Ask them first. Every time." />
              </div>
            </div>
            {!storeOk && <p className="n" style={{ color: FLAG }}>Saving is unavailable here, so this will only last the session.</p>}
          </div>
        )}

        {/* ================= LOG ================= */}
        {tab === "log" && (
          <div>
            <h1 className="t">Log</h1>
            <p className="lead">The lab keeps your drafts. Your dashboard keeps the record. Copy each row into the Coach Communication Log, and the Recruiting Checklist ticks itself.</p>

            <div className="card">
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                <button type="button" className="btn" style={{ flex: "1 1 160px" }} disabled={!log.some((x) => !x.copied)}
                  onClick={() => copyRows(log.filter((x) => !x.copied).slice().reverse())}>
                  Copy {log.filter((x) => !x.copied).length || ""} new row{log.filter((x) => !x.copied).length === 1 ? "" : "s"}</button>
                <button type="button" className="btn gh" onClick={() => setLogForm({ date: todayISO(), school: "", coach: "", type: "Phone Call", subject: "", dir: "Received", platform: "Other", followBy: "", notes: "" })}>
                  Log a call, DM or reply</button>
              </div>
              <p className="hint" style={{ margin: "10px 0 0" }}>In the Coach Log, click column B (Date) of the next empty row, then paste. The school name has to match your College List exactly for the dashboard to connect them.</p>
            </div>

            {logForm && (
              <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                <div className="row2">
                  <Input label="Date" date value={logForm.date} onChange={(v) => setLogForm({ ...logForm, date: v })} />
                  <Input label="School" value={logForm.school} onChange={(v) => setLogForm({ ...logForm, school: v })} />
                </div>
                <div className="row2">
                  <Input label="Coach's last name" value={logForm.coach} onChange={(v) => setLogForm({ ...logForm, coach: v })} />
                  <Input label="Subject or topic" value={logForm.subject} onChange={(v) => setLogForm({ ...logForm, subject: v })} />
                </div>
                <div className="row2">
                  {[["type", "Type", ["Email", "DM", "Phone Call", "Visit"]], ["dir", "Sent or received", ["Sent", "Received"]],
                    ["platform", "Platform", ["Email", "FieldLevel", "SportsRecruits", "X", "Instagram", "LinkedIn", "Facebook", "Other"]]].map(([k, l, opts]) => (
                    <div key={k} className="fd"><label className="lb" style={{ marginBottom: 5 }}>{l}</label>
                      <select className="sel" value={logForm[k]} onChange={(e) => setLogForm({ ...logForm, [k]: e.target.value })}>
                        {opts.map((o) => <option key={o}>{o}</option>)}</select></div>
                  ))}
                </div>
                <div className="row2">
                  <Input label="Follow up by" date value={logForm.followBy} onChange={(v) => setLogForm({ ...logForm, followBy: v })} />
                  <Input label="Notes" value={logForm.notes} onChange={(v) => setLogForm({ ...logForm, notes: v })} />
                </div>
                <div style={{ display: "flex", gap: 7 }}>
                  <button type="button" className="btn" style={{ flex: 1 }} disabled={!logForm.school.trim()} onClick={saveLogForm}>Add to log</button>
                  <button type="button" className="btn gh" onClick={() => setLogForm(null)}>Cancel</button>
                </div>
              </div>
            )}

            {log.length === 0 ? <p className="n">Nothing logged yet. Send a message, then tap “I sent this”.</p> : (
              <div className="card">
                {log.map((x) => {
                  const due = x.dir === "Sent" && x.followBy && !x.done && x.followBy <= todayISO();
                  return (
                    <div key={x.id} className="lrow">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>{x.school}{x.coach ? " · Coach " + x.coach : ""}</p>
                        <p className="hint" style={{ margin: "2px 0 0" }}>{fmt(x.date)} · {x.type} {x.dir.toLowerCase()} · {x.platform}{x.notes ? " · " + x.notes : ""}</p>
                        {x.followBy && !x.done && <p className="hint" style={{ margin: "2px 0 0", color: due ? FLAG : MUTE, fontWeight: due ? 600 : 400 }}>{due ? "Follow-up due" : "Follow up " + fmt(x.followBy)}</p>}
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 7 }}>
                          {due && <button type="button" className="mini" onClick={() => newDraft("followup", { program: x.school, coachLast: x.coach, f: { firstDate: x.date } })}>Write the follow-up</button>}
                          {x.dir === "Received" && <button type="button" className="mini" onClick={() => newDraft("reply", { program: x.school, coachLast: x.coach, f: { theirSubject: x.subject } })}>Write a reply</button>}
                          {x.type === "Phone Call" && <button type="button" className="mini" onClick={() => newDraft("thanks", { program: x.school, coachLast: x.coach, f: { what: "the call" } })}>Write a thank-you</button>}
                          {x.followBy && !x.done && <button type="button" className="mini" onClick={() => setLog((p) => p.map((y) => y.id === x.id ? { ...y, done: true } : y))}>Followed up or replied</button>}
                          <button type="button" className="mini" onClick={() => copyRows([x])}>{x.copied ? "Copied · copy again" : "Copy row"}</button>
                          <button type="button" className="mini" style={{ color: confirmDel === x.id ? FLAG : MUTE }} onBlur={() => setConfirmDel(null)}
                            onClick={() => { if (confirmDel !== x.id) { setConfirmDel(x.id); return; } setLog((p) => p.filter((y) => y.id !== x.id)); setConfirmDel(null); }}>
                            {confirmDel === x.id ? "Remove?" : "Remove"}</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {log.length > 0 && (
              <div className="fl">
                <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px" }}>Your numbers so far</p>
                <p className="hint" style={{ margin: 0 }}>
                  {log.filter((x) => x.dir === "Sent").length} sent · {log.filter((x) => x.dir === "Received").length} received · {new Set(log.map((x) => x.school.toLowerCase())).size} school{new Set(log.map((x) => x.school.toLowerCase())).size === 1 ? "" : "s"}. A low reply rate early is normal and is not a verdict on you.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {msg && <div className="toast" role="status">{msg}</div>}

      <div className="ft">
        <div className="fi">
          {tab === "studio" && open && (
            <>
              <button type="button" className="btn gh" onClick={() => setOpenId(null)}>All messages</button>
              <button type="button" className="btn" style={{ flex: 1, background: GOLD }}
                onClick={() => copyText(`Subject: ${A.subject}\n\n${A.body}`, "Copied. Paste it into your own email and send it from there.")}>Copy email</button>
            </>
          )}
          {tab === "studio" && picking && <button type="button" className="btn gh" style={{ flex: 1 }} onClick={() => setPicking(false)}>Back</button>}
          {tab === "studio" && !open && !picking && <button type="button" className="btn" style={{ flex: 1 }} onClick={() => setPicking(true)}>Start a new message</button>}
          {tab === "profile" && <button type="button" className="btn" style={{ flex: 1 }} onClick={() => go("studio")}>Back to messages</button>}
          {tab === "log" && <button type="button" className="btn" style={{ flex: 1 }} onClick={() => { setOpenId(null); go("studio"); }}>Back to messages</button>}
        </div>
      </div>
    </div>
  );
}
