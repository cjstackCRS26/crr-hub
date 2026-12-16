import React, { useState, useEffect, useRef } from "react";

/* Call Prep station for the Communication Lab.
   Same rule as the rest of the lab: prompts, structure and practice,
   never a script written for the student. */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E";
const LINE = "#D5DBE5", MUTE = "#5C6B82", GREEN = "#1F7A4D", AMBER = "#9A6B00", FLAG = "#8C3A3A";

const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const secs = (t) => Math.round(wc(t) / 2.5); /* about 150 words a minute out loud */
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
let SEQ = 0;
const uid = (p) => p + Date.now().toString(36) + (SEQ++).toString(36);

export const COACH_QS = [
  { k: "about", q: "Tell me about yourself.", tip: "Thirty seconds, not three minutes. Who you are as a student, an athlete and a person. Your Step 3 identity statement is the start." },
  { k: "whyus", q: "Why are you interested in our program?", tip: "Something only true of this program. If the answer works for any school, it is not an answer yet." },
  { k: "others", q: "What other schools are you talking to?", tip: "Be honest and brief. Levels and regions are enough. Never use one school to pressure another." },
  { k: "academics", q: "What is your GPA, and what do you want to study?", tip: "Know your real numbers, including your core GPA from the Academic Edge Planner. It is fine to still be deciding on a major." },
  { k: "strengths", q: "What are your strengths, and what are you working on?", tip: "One of each, with proof. Coaches trust athletes who can name what they are improving." },
  { k: "adversity", q: "Tell me about a time things did not go your way.", tip: "A real moment: what happened, what you did, what changed. Do not blame a coach or teammate." },
  { k: "coach", q: "Who is your coach, and can I talk to them?", tip: "Have their name and contact ready, and ask them in advance that it is okay to share." },
  { k: "schedule", q: "Where can I see you play?", tip: "Your next events, dates and your number. Keep your Calendar current so this is easy." },
  { k: "visit", q: "Have you been to campus?", tip: "Yes or no, plus whether you would like to visit and when you could." },
  { k: "looking", q: "What are you looking for in a program?", tip: "Your four lenses from the College Fit Tool: academic, athletic, personal and financial." },
  { k: "fit", q: "Where do you see yourself fitting in our team?", tip: "Show you have looked at their roster and style of play. Humble and specific beats confident and vague." },
  { k: "questions", q: "Do you have any questions for me?", tip: "Always yes. Have two or three ready from your call plan." },
];

const ASK_BANK = [
  "How do you see me fitting into your program, and at what position?",
  "What does your recruiting timeline look like for my class?",
  "How many players at my position are you recruiting this year?",
  "What does a typical day look like for your players in season?",
  "How do your players balance academics, and what support is there?",
  "What would you like to see from me next?",
  "Is there a camp or event where you would evaluate me?",
  "How would your current players describe the team culture?",
];

function Timer({ target, onDone, label }) {
  const [running, setRunning] = useState(false);
  const [ms, setMs] = useState(0);
  const start = useRef(0);
  useEffect(() => {
    if (!running) return;
    start.current = Date.now() - ms;
    const t = setInterval(() => setMs(Date.now() - start.current), 100);
    return () => clearInterval(t);
  }, [running]);
  const s = ms / 1000;
  const pct = Math.min(100, (s / target) * 100);
  const over = s > target;
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <p className="hint" style={{ margin: "0 0 4px" }}>{label}</p>
      <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 44, fontWeight: 700, margin: 0, color: over ? FLAG : NAVY }}>
        {s.toFixed(1)}<span style={{ fontSize: 16, color: MUTE }}> / {target}s</span></p>
      <div style={{ height: 7, background: "#E6EAF1", borderRadius: 4, overflow: "hidden", margin: "10px 0 12px" }}>
        <div style={{ width: pct + "%", height: "100%", background: over ? FLAG : s >= target * 0.7 ? GREEN : GOLD }} />
      </div>
      <div style={{ display: "flex", gap: 7, justifyContent: "center" }}>
        {!running
          ? <button type="button" className="btn" onClick={() => { setMs(0); setRunning(true); }}>{ms ? "Again" : "Start"}</button>
          : <button type="button" className="btn" style={{ background: GOLD }} onClick={() => { setRunning(false); onDone && onDone(Math.round(s * 10) / 10); }}>Stop</button>}
      </div>
    </div>
  );
}

function Field({ label, note, value, onChange, area, minH, placeholder }) {
  return (
    <div className="fd">
      <label className="lb" style={{ marginBottom: 5 }}>{label}</label>
      {note && <p className="hint">{note}</p>}
      {area
        ? <textarea className="inp ta" value={value || ""} placeholder={placeholder} style={minH ? { minHeight: minH } : undefined} onChange={(e) => onChange(e.target.value)} />
        : <input className="inp" value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

export default function CallPrep({ core, data, setData, addLog, newDraft, copyText, goProfile }) {
  const [view, setView] = useState("plan");
  const [planId, setPlanId] = useState(null);
  const [cueMode, setCueMode] = useState(false);
  const [card, setCard] = useState(null);
  const [flip, setFlip] = useState(false);
  const [vmPractice, setVmPractice] = useState(false);

  const d = { plans: [], vm: {}, pitch: "", attempts: [], answers: {}, ratings: {}, ...data };
  const put = (patch) => setData({ ...d, ...patch });
  const plan = d.plans.find((p) => p.id === planId) || null;
  const updPlan = (patch) => put({ plans: d.plans.map((p) => p.id === planId ? { ...p, ...patch } : p) });

  const newPlan = () => {
    const p = { id: uid("p"), school: "", coach: "", research: "", opener: "", asks: [], ownAsk: "", haveReady: {}, notes: "", called: false };
    put({ plans: [p, ...d.plans] }); setPlanId(p.id);
  };

  /* voicemail assembled from the student's own fields */
  const vm = d.vm || {};
  const vmText = [
    `Hi Coach ${vm.coach || "[last name]"}, this is ${core.name || "[your name]"}, a ${core.gradYear || "[year]"} ${core.position || core.sport || "[position]"} at ${core.school || "[high school]"}.`,
    vm.reason ? vm.reason.trim() : "[why you are calling, in one sentence]",
    `You can reach me at ${vm.number || core.phone || "[your number]"}${vm.times ? ", " + vm.times.trim() : ""}.`,
    `Again, that is ${vm.number || core.phone || "[your number]"}. Thank you, Coach.`,
  ].join(" ");
  const vmSecs = secs(vmText);

  /* cue cards: the first three words of each of the student's sentences */
  const cues = String(d.pitch || "").split(/(?<=[.!?])\s+/).filter((s) => s.trim())
    .map((s) => s.trim().split(/\s+/).slice(0, 3).join(" ") + "…");
  const pitchSecs = secs(d.pitch);

  const answered = COACH_QS.filter((q) => (d.answers[q.k] || "").trim()).length;
  const drawCard = () => {
    const pool = COACH_QS.filter((q) => (d.answers[q.k] || "").trim());
    const weak = pool.filter((q) => d.ratings[q.k] !== "solid");
    const from = weak.length ? weak : pool;
    if (!from.length) return;
    let next = from[Math.floor(Math.random() * from.length)];
    if (from.length > 1 && card && next.k === card.k) next = from.find((q) => q.k !== card.k);
    setCard(next); setFlip(false);
  };

  return (
    <div>
      <h1 className="t">Call prep</h1>
      <p className="lead">A phone call is where a coach decides whether you are someone they want to keep talking to. Prepare it like an event: plan, practise out loud, then log it.</p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {[["plan", "Plan a call"], ["vm", "Voicemail"], ["pitch", "30-second pitch"], ["qs", `Coach questions · ${answered}/${COACH_QS.length}`]].map(([v, t]) => (
          <button key={v} type="button" className="mini" onClick={() => { setView(v); setPlanId(null); }}
            style={view === v ? { background: NAVY, color: "#fff", borderColor: NAVY, fontWeight: 600 } : undefined}>{t}</button>
        ))}
      </div>

      {/* ---------------- PLAN ---------------- */}
      {view === "plan" && !plan && (
        <div>
          <p className="n">One plan per call. Have it open in front of you when you dial.</p>
          <button type="button" className="btn" style={{ width: "100%", marginBottom: 12 }} onClick={newPlan}>Plan a new call</button>
          {d.plans.map((p) => (
            <div key={p.id} className="dcard">
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{p.school || "No school yet"}</p>
                <p className="hint" style={{ margin: "2px 0 0" }}>{p.coach ? "Coach " + p.coach + " · " : ""}{p.asks.length + (p.ownAsk ? 1 : 0)} questions ready{p.called ? " · called" : ""}</p>
              </div>
              <button type="button" className="mini" onClick={() => setPlanId(p.id)}>Open</button>
              <button type="button" className="mini" onClick={() => put({ plans: d.plans.filter((x) => x.id !== p.id) })}>×</button>
            </div>
          ))}
          <div className="fl" style={{ marginTop: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px" }}>If a coach says they cannot talk yet</p>
            <p className="hint" style={{ margin: 0 }}>Depending on your sport, division and the date, a coach may not be allowed to talk with you yet. That is the rules, not a no. Thank them, ask when they can, and put the date on your Calendar.</p>
          </div>
        </div>
      )}

      {view === "plan" && plan && (
        <div>
          <div className="card">
            <div className="row2">
              <Field label="School" value={plan.school} onChange={(v) => updPlan({ school: v })} note="As it appears on your College List." />
              <Field label="Coach's last name" value={plan.coach} onChange={(v) => updPlan({ coach: v })} />
            </div>
          </div>

          <h3 className="t">1 · Before you call</h3>
          <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
            <Field area label="What you know about them" value={plan.research} onChange={(v) => updPlan({ research: v })}
              note="Their last season, how they play, who on the roster plays your position and what year they are in. Three facts is enough." />
            <p className="lb" style={{ margin: "4px 0 6px" }}>Have in front of you</p>
            {[["schedule", "Your upcoming schedule and events"], ["grades", "Your GPA and core GPA"], ["film", "Your film link"], ["coach", "Your coach's contact, with permission"], ["quiet", "A quiet room and a charged phone"]].map(([k, t]) => (
              <label key={k} style={{ display: "flex", gap: 9, alignItems: "center", fontSize: 13, margin: "6px 0", cursor: "pointer" }}>
                <input type="checkbox" checked={!!plan.haveReady[k]} onChange={(e) => updPlan({ haveReady: { ...plan.haveReady, [k]: e.target.checked } })} />{t}
              </label>
            ))}
          </div>

          <h3 className="t">2 · How you open</h3>
          <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
            <Field area label="Your first two sentences" value={plan.opener} onChange={(v) => updPlan({ opener: v })}
              note="Who you are and why you are calling, in your words. Practise them until they come out the same way twice." />
            {plan.opener && <p className="hint">About {secs(plan.opener)} seconds out loud.</p>}
          </div>

          <h3 className="t">3 · What you will ask</h3>
          <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
            <p className="hint">Pick two or three, or write your own. Leave money questions for a later conversation.</p>
            {ASK_BANK.map((q) => {
              const on = plan.asks.includes(q);
              return (
                <button key={q} type="button" className="pick" style={{ padding: "9px 12px", borderColor: on ? NAVY : LINE, background: on ? "#EEF1F6" : "#fff" }}
                  onClick={() => updPlan({ asks: on ? plan.asks.filter((x) => x !== q) : [...plan.asks, q] })}>
                  <span style={{ fontSize: 13, fontWeight: on ? 600 : 400 }}>{on ? "✓ " : ""}{q}</span>
                </button>
              );
            })}
            <Field area label="Your own question" value={plan.ownAsk} onChange={(v) => updPlan({ ownAsk: v })}
              note="Something only this program can answer. The best one comes from your research above." />
            {plan.asks.length + (plan.ownAsk ? 1 : 0) > 4 && <p className="inl" style={{ color: AMBER }}><span className="inldot" style={{ background: AMBER }} />That is a lot for one call. <span style={{ color: MUTE }}>Three good questions beat six rushed ones.</span></p>}
          </div>

          <h3 className="t">4 · After the call</h3>
          <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
            <Field area label="What you learned" value={plan.notes} onChange={(v) => updPlan({ notes: v })} note="Write it down within the hour, while you still remember the details." />
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              <button type="button" className="btn" disabled={!plan.school.trim() || plan.called}
                onClick={() => { addLog({ date: todayISO(), school: plan.school.trim(), coach: plan.coach.trim(), type: "Phone Call", subject: "Phone call", dir: "Sent", platform: "Other", followBy: "", notes: plan.notes.trim().slice(0, 120) }); updPlan({ called: true }); }}>
                {plan.called ? "Logged" : "Log the call"}</button>
              <button type="button" className="btn gh" disabled={!plan.school.trim()}
                onClick={() => newDraft("thanks", { program: plan.school.trim(), coachLast: plan.coach.trim(), f: { what: "the call" } })}>Write the thank-you</button>
            </div>
            <p className="hint" style={{ margin: "9px 0 0" }}>The call goes to your Log, ready to copy into the Coach Log. Send the thank-you within a day.</p>
          </div>
          <button type="button" className="btn gh" style={{ width: "100%" }} onClick={() => setPlanId(null)}>All call plans</button>
        </div>
      )}

      {/* ---------------- VOICEMAIL ---------------- */}
      {view === "vm" && (
        <div>
          <p className="n">Most first calls go to voicemail. Twenty seconds, your number twice, and one clear reason to call you back.</p>
          <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
            <Field label="Coach's last name" value={vm.coach} onChange={(v) => put({ vm: { ...vm, coach: v } })} />
            <Field area label="Why you are calling" value={vm.reason} onChange={(v) => put({ vm: { ...vm, reason: v } })}
              note="One sentence, in your words. You emailed last week and wanted to follow up, or you will be at an event they recruit." />
            <div className="row2">
              <Field label="Number to call back" value={vm.number} onChange={(v) => put({ vm: { ...vm, number: v } })} placeholder={core.phone || ""} />
              <Field label="When you can talk" value={vm.times} onChange={(v) => put({ vm: { ...vm, times: v } })} note="For example, after 3 p.m. on weekdays." />
            </div>
          </div>
          <div className="mail">
            <p className="hint" style={{ margin: "0 0 8px" }}>Read this out loud. Change any word that does not sound like you.</p>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>{vmText}</p>
            <div className="wcb"><span>{wc(vmText)} words</span>
              <span style={{ fontWeight: 600, color: vmSecs <= 22 ? GREEN : AMBER }}>about {vmSecs} seconds{vmSecs > 22 ? " · trim it" : ""}</span></div>
          </div>
          {!core.name && <p className="hint">Add your name, class and school on <button type="button" className="mini" onClick={goProfile}>My profile</button>.</p>}
          <button type="button" className="btn gh" style={{ width: "100%", marginBottom: 10 }} onClick={() => setVmPractice(!vmPractice)}>{vmPractice ? "Hide the timer" : "Practise with a timer"}</button>
          {vmPractice && <Timer target={20} label="Leave it as if it were real. Aim for 20 seconds." />}
        </div>
      )}

      {/* ---------------- PITCH ---------------- */}
      {view === "pitch" && (
        <div>
          <p className="n">The answer to “tell me about yourself” on a call, at a camp, or when a coach walks over after a game. Write it, then practise it until you do not need the words.</p>
          {!cueMode ? (
            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <Field area minH={140} label="Your 30-second pitch" value={d.pitch} onChange={(v) => put({ pitch: v })}
                note="Who you are, what you bring, what you are looking for. About 75 words. Start from your identity statement and your why from Step 3." />
              <p className="hint" style={{ fontWeight: 600, color: !d.pitch ? MUTE : pitchSecs > 35 ? AMBER : pitchSecs < 18 ? AMBER : GREEN }}>
                {wc(d.pitch)} words · about {pitchSecs} seconds out loud{pitchSecs > 35 ? " · trim it" : pitchSecs && pitchSecs < 18 ? " · there is room for more" : ""}</p>
            </div>
          ) : (
            <div className="card" style={{ borderLeft: `3px solid ${NAVY}` }}>
              <p className="hint" style={{ margin: "0 0 8px" }}>Cue cards: the first words of each sentence. Say the rest from memory.</p>
              {cues.map((c, i) => <p key={i} style={{ fontSize: 17, fontWeight: 600, margin: "8px 0", fontFamily: "'IBM Plex Serif',Georgia,serif" }}>{i + 1}. {c}</p>)}
            </div>
          )}
          <div style={{ display: "flex", gap: 7, marginBottom: 10 }}>
            <button type="button" className="btn gh" style={{ flex: 1 }} disabled={!d.pitch} onClick={() => setCueMode(!cueMode)}>{cueMode ? "Show the full pitch" : "Practise from cue cards"}</button>
          </div>
          {d.pitch && <Timer target={30} label="Say it out loud, standing up." onDone={(s) => put({ attempts: [{ s, at: todayISO(), cue: cueMode }, ...(d.attempts || [])].slice(0, 12) })} />}
          {(d.attempts || []).length > 0 && (
            <div className="card">
              <p className="lb" style={{ marginBottom: 6 }}>Your practice runs</p>
              {(d.attempts || []).map((a, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "4px 0", borderBottom: "1px solid #EDF0F5" }}>
                  <span>{a.cue ? "From cue cards" : "Reading"}</span>
                  <span style={{ fontWeight: 600, color: a.s > 33 ? AMBER : a.s < 20 ? AMBER : GREEN }}>{a.s}s</span>
                </div>
              ))}
              <p className="hint" style={{ margin: "8px 0 0" }}>The goal is three runs in a row from cue cards between 25 and 33 seconds.</p>
            </div>
          )}
        </div>
      )}

      {/* ---------------- COACH QUESTIONS ---------------- */}
      {view === "qs" && (
        <div>
          <p className="n">Questions coaches ask on almost every call. Write your answer as notes, not a script, then practise saying it.</p>
          {answered > 0 && (
            <div className="card" style={{ textAlign: "center" }}>
              {!card ? (
                <>
                  <p className="hint" style={{ margin: "0 0 9px" }}>Practise with a random question from the ones you have answered. Ones you mark solid come up less.</p>
                  <button type="button" className="btn" onClick={drawCard}>Ask me a question</button>
                </>
              ) : (
                <>
                  <p className="secn">The coach asks</p>
                  <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 21, fontWeight: 600, margin: "4px 0 12px" }}>{card.q}</p>
                  {!flip
                    ? <button type="button" className="btn gh" onClick={() => setFlip(true)}>Answer out loud, then check your notes</button>
                    : <>
                      <p style={{ fontSize: 13.5, lineHeight: 1.6, textAlign: "left", background: "#F7F8FB", padding: 11, borderRadius: 3, whiteSpace: "pre-wrap" }}>{d.answers[card.k]}</p>
                      <div style={{ display: "flex", gap: 7, justifyContent: "center", flexWrap: "wrap" }}>
                        <button type="button" className="mini" style={{ color: GREEN }} onClick={() => { put({ ratings: { ...d.ratings, [card.k]: "solid" } }); drawCard(); }}>That was solid</button>
                        <button type="button" className="mini" style={{ color: AMBER }} onClick={() => { put({ ratings: { ...d.ratings, [card.k]: "work" } }); drawCard(); }}>Needs work</button>
                        <button type="button" className="mini" onClick={() => setCard(null)}>Done</button>
                      </div>
                    </>}
                </>
              )}
            </div>
          )}
          {COACH_QS.map((q) => (
            <div key={q.k} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
                <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px" }}>{q.q}</p>
                {d.ratings[q.k] && <span className="pill" style={d.ratings[q.k] === "solid" ? { background: "#E6F2EC", color: GREEN } : { background: "#FDF3E0", color: "#7A5512" }}>{d.ratings[q.k] === "solid" ? "Solid" : "Practising"}</span>}
              </div>
              <p className="hint">{q.tip}</p>
              <textarea className="inp ta" style={{ minHeight: 64 }} value={d.answers[q.k] || ""} placeholder="Your notes"
                onChange={(e) => put({ answers: { ...d.answers, [q.k]: e.target.value } })} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
