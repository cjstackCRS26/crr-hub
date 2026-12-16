import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level V: Exposure & Engagement — Coach Introduction Composer
   Sharing Your Story · first contact with a college coach

   Deliberately does not write the email for the student. A coach
   who receives thirty machine-written emails from one high school
   stops reading all of them.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#B8860B", FLAG = "#8C3A3A";
const STORE = "crs:coachmail:v1";

/* Phrases that appear in every unread email a coach gets */
const GENERIC = [
  "great program", "amazing program", "top program", "storied program",
  "great tradition", "rich tradition", "beautiful campus", "dream school",
  "always been a dream", "big fan", "huge fan", "one of the best",
  "prestigious", "would love to play", "your school seems", "i love your school",
  "world class", "second to none",
];
const PARENT_VOICE = ["my son", "my daughter", "my child", "our son", "our daughter"];

function Tag({ per }) {
  return (
    <span className="tag" style={{ background: per ? "#FDF3E0" : "#EEF1F6",
      color: per ? "#8A6216" : "#5C6B82", borderColor: per ? "#E8CE99" : "#D5DBE5" }}>
      {per ? "This school" : "Write once"}
    </span>
  );
}

function Field({ label, value, onChange, note, per }) {
  return (
    <div className="fd">
      <div className="lbrow"><label className="lb">{label}</label><Tag per={per} /></div>
      {note && <p className="hint">{note}</p>}
      <input className="inp" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
function AreaField({ label, value, onChange, note, minH, per }) {
  return (
    <div className="fd">
      <div className="lbrow"><label className="lb">{label}</label><Tag per={per} /></div>
      {note && <p className="hint">{note}</p>}
      <textarea className="inp ta" value={value} style={minH ? { minHeight: minH } : undefined}
        onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/* The three sections, worded from Introduction Letter Framework 8-7 */
const SECTIONS = [
  { key: "s1", n: 1, title: "Introduction and Purpose",
    goal: "Introduce yourself, explain why you're reaching out, and express your interest in their program.",
    prompts: [
      "Start with a polite greeting — Dear Coach [Last Name],",
      "Include your name, graduation year, high school, and sport or position.",
      "Mention how you learned about their program and why it interests you.",
    ] },
  { key: "s2", n: 2, title: "Value — About You and Why You're a Good Fit",
    goal: "Highlight your strengths and explain why you'd be a good fit. Answer the question the coach is actually asking: why should I recruit you, and what value can you add?",
    prompts: [
      "Share your academic and athletic achievements — GPA, stats, awards.",
      "Highlight your unique qualities, work ethic, and dedication.",
      "Explain how you align with their program's values or style of play.",
    ] },
  { key: "s3", n: 3, title: "Conclusion and Follow-Up",
    goal: "End the email professionally and invite further communication.",
    prompts: [
      "Express gratitude for their time and consideration.",
      "Provide a way for them to learn more — highlight video, recruiting profile.",
      "Mention your plans for following up, or ask about next steps.",
    ] },
];

function SectionHead({ s }) {
  return (
    <div className="sechead">
      <p className="secn">SECTION {s.n}</p>
      <h1 className="t" style={{ marginBottom: 8 }}>{s.title}</h1>
      <p className="goal"><strong>Goal:</strong> {s.goal}</p>
      {s.prompts.map((p) => (
        <div key={p} className="prompt">
          <span className="pdot" />
          <span>{p}</span>
        </div>
      ))}
    </div>
  );
}

const wordCount = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (iso, n) => {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const fmt = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString() : "";

export default function CoachEmailComposer() {
  const [tab, setTab] = useState("s1");
  const [core, setCore] = useState({
    name: "", gradYear: "", sport: "", position: "", school: "", city: "",
    club: "", gpa: "", major: "", tests: "",
    athAchieve: "", qualities: "", measurables: "",
    film: "", profile: "", phone: "", email: "",
    hsCoach: "", hsCoachContact: "",
  });
  const [sc, setSc] = useState({
    program: "", coachLast: "", coachEmail: "",
    howFound: "", why: "", align: "", ask: "",
  });
  const [sent, setSent] = useState([]);
  const [msg, setMsg] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [storeOk, setStoreOk] = useState(true);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const r = await window.storage.get(STORE);
        if (live && r && r.value) {
          const v = JSON.parse(r.value);
          if (v.core) setCore((p) => ({ ...p, ...v.core }));
          if (v.sent) setSent(v.sent);
        }
      } catch { if (live) setStoreOk(false); }
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORE, JSON.stringify({ core, sent })); }
      catch { setStoreOk(false); }
    })();
  }, [core, sent, loaded]);

  const setC = (k, v) => setCore((p) => ({ ...p, [k]: v }));
  const setS = (k, v) => setSc((p) => ({ ...p, [k]: v }));

  /* ---------- assemble ---------- */
  const subject = useMemo(() => {
    const bits = [
      core.gradYear && `${core.gradYear}`,
      core.position || core.sport,
      core.name,
      core.school,
    ].filter(Boolean);
    return bits.join(" | ") + (core.film ? " | Film" : "");
  }, [core]);

  const body = useMemo(() => {
    const P = [];   /* one entry per paragraph */

    /* Section 1 — introduction and purpose */
    const s1 = [];
    s1.push(`My name is ${core.name || "[your name]"}.`);
    s1.push(`I am a ${core.gradYear || "[year]"} ${core.position || core.sport || "[position]"} at ${core.school || "[high school]"}${core.city ? " in " + core.city : ""}${core.club ? `, and I play club for ${core.club}` : ""}.`);
    if (sc.howFound.trim()) s1.push(sc.howFound.trim());
    if (sc.why.trim()) s1.push(sc.why.trim());
    P.push(s1.join(" "));

    /* Section 2 — value */
    const s2 = [];
    if (core.athAchieve.trim()) s2.push(core.athAchieve.trim());
    if (core.measurables.trim()) s2.push(core.measurables.trim());
    const acad = [];
    if (core.gpa.trim()) acad.push(`I carry a ${core.gpa.trim()} GPA`);
    if (core.tests.trim()) acad.push(core.tests.trim());
    if (core.major.trim()) acad.push(`and I am interested in studying ${core.major.trim()}`);
    if (acad.length) s2.push(acad.join(" ").replace(/\s+and I am/, " and I am") + ".");
    if (core.qualities.trim()) s2.push(core.qualities.trim());
    if (s2.length) P.push(s2.join(" "));
    if (sc.align.trim()) P.push(sc.align.trim());

    /* Section 3 — conclusion and follow-up */
    P.push("Thank you for your time and consideration.");
    const links = [];
    if (core.film.trim()) links.push(`Film: ${core.film.trim()}`);
    if (core.profile.trim()) links.push(`Profile: ${core.profile.trim()}`);
    if (links.length) P.push(links.join("\n"));
    if (sc.ask.trim()) P.push(sc.ask.trim());
    if (core.hsCoach.trim()) {
      P.push(`My high school coach, ${core.hsCoach.trim()}, can speak to my work${core.hsCoachContact.trim() ? ` and can be reached at ${core.hsCoachContact.trim()}` : ""}.`);
    }

    const sign = [core.name || "[your name]"];
    const foot = [core.phone, core.email].filter((x) => x && x.trim()).join("  ·  ");
    if (foot) sign.push(foot);

    return `Coach ${sc.coachLast || "[last name]"},\n\n` +
      P.filter(Boolean).join("\n\n") + `\n\n` + sign.join("\n");
  }, [core, sc]);

  const words = wordCount(body);

  /* ---------- checks ---------- */
  const lower = (sc.howFound + " " + sc.why + " " + sc.align + " " + sc.ask).toLowerCase();
  const bodyLower = body.toLowerCase();

  const checks = useMemo(() => {
    const out = [];
    const push = (lvl, t, d) => out.push({ lvl, t, d });

    if (!sc.coachLast.trim())
      push("stop", "No coach name", "\"Dear Coach\" tells a coach this went to fifty programs. Their name is on the staff directory.");
    if (!core.film.trim())
      push("stop", "No film link", "An introduction without film is a message a coach cannot act on. This is the one attachment that matters.");

    const hit = GENERIC.filter((g) => lower.includes(g));
    if (hit.length)
      push("stop", "Generic language", `"${hit[0]}" appears in almost every email a coach deletes. Replace it with something that is only true of this program.`);

    if (sc.why.trim() && wordCount(sc.why) < 12)
      push("warn", "Section 1 reason is thin", "One short sentence rarely proves you actually looked at this program.");
    if (!sc.align.trim())
      push("warn", "Section 2 is missing the fit", "The framework asks you to explain how you align with their values or style of play. That is the part a coach reads twice.");
    if (!sc.howFound.trim())
      push("warn", "You never say how you found them", "Section 1 asks for it, and it tells a coach whether you were paying attention or working off a list.");

    const pv = PARENT_VOICE.filter((g) => bodyLower.includes(g));
    if (pv.length)
      push("stop", "This reads like a parent wrote it", "Coaches want to hear from the athlete. Rewrite it in your own voice.");

    if (sc.program.trim() && !bodyLower.includes(sc.program.trim().toLowerCase().split(" ")[0]))
      push("warn", "The school is never named", "Naming the program in the body is the simplest proof this was not a mass email.");

    if (!sc.ask.trim())
      push("warn", "No clear ask", "End with one specific, answerable question. \"Let me know what you think\" gives a coach nothing to reply to.");

    if (core.email.trim() && /hotmail|aol\.com/i.test(core.email))
      push("warn", "Check your email address", "Use an address you actually check daily. A reply that sits unread for two weeks is worse than not writing.");

    if ((body.match(/!/g) || []).length > 2)
      push("warn", "Too many exclamation points", "Enthusiasm reads better in what you say than in punctuation.");

    if (words > 260)
      push("warn", "Long", `${words} words. Coaches read these on a phone between meetings. Aim for 120 to 200.`);
    if (words > 0 && words < 90 && core.name)
      push("warn", "Thin", `${words} words. There is probably not enough here for a coach to evaluate you.`);

    return out;
  }, [core, sc, body, words, lower, bodyLower]);

  const stops = checks.filter((c) => c.lvl === "stop");
  const ready = stops.length === 0 && core.name.trim() && sc.program.trim() && sc.why.trim() && sc.align.trim();

  const copy = async () => {
    const full = `Subject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(full);
      setMsg("Copied. Paste it into your email app — do not send from here.");
    } catch {
      setMsg("Copying is blocked here. Select the text below and copy it manually.");
    }
  };

  const download = () => {
    try {
      const blob = new Blob([`Subject: ${subject}\n\n${body}`], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `coach-email-${(sc.program || "school").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setMsg("Saved as a text file.");
    } catch { setMsg("That download did not work here. Copy the text instead."); }
  };

  const logSent = () => {
    if (!sc.program.trim()) return;
    setSent((p) => [...p, {
      id: "s" + Date.now(), program: sc.program.trim(), coach: sc.coachLast.trim(),
      date: today(), replied: false, followed: false,
    }]);
    setSc({ program: "", coachLast: "", coachEmail: "", howFound: "", why: "", align: "", ask: "" });
    setTab("followup");
    setMsg("Logged. Your next step is the follow-up date, not another email today.");
  };

  const toggleSent = (id, f) =>
    setSent((p) => p.map((x) => x.id === id ? { ...x, [f]: !x[f] } : x));
  const dropSent = (id) => setSent((p) => p.filter((x) => x.id !== id));

  const due = sent.filter((x) => !x.replied && !x.followed && addDays(x.date, 14) <= today());
  const waiting = sent.filter((x) => !x.replied && !x.followed && addDays(x.date, 14) > today());

  const coreDone = ["name", "gradYear", "sport", "school", "athAchieve", "film", "email"]
    .filter((k) => core[k].trim()).length;

  return (
    <div className="ce">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .ce{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};
          min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .ce *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12px;font-weight:500;padding:10px 3px;background:none;
          border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:25px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h3.t{font-size:14px;font-weight:600;margin:24px 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:13px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:0;}
        .lbrow{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:5px;}
        .tag{font-size:9.5px;font-weight:700;letter-spacing:.03em;padding:2px 7px;border-radius:10px;
          border:1px solid;white-space:nowrap;flex:0 0 auto;}
        .sechead{margin-bottom:18px;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};margin:0 0 4px;}
        .goal{font-size:13.5px;line-height:1.6;color:#33455F;margin:0 0 12px;max-width:62ch;}
        .prompt{display:flex;gap:9px;align-items:flex-start;font-size:12.5px;line-height:1.5;
          color:${MUTE};margin-bottom:6px;max-width:62ch;}
        .pdot{width:5px;height:5px;border-radius:50%;background:${GOLD};flex:0 0 auto;margin-top:7px;}
        .inp{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};
          border-radius:3px;background:#fff;color:${INK};}
        .inp:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:78px;resize:vertical;line-height:1.5;}
        .row2{display:flex;gap:8px;}
        .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;
          border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;
          background:#fff;color:${MUTE};cursor:pointer;}
        .mini:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .chk{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 13px;margin-bottom:8px;}
        .chk-t{font-size:13px;font-weight:600;margin:0 0 4px;}
        .chk-d{font-size:12.5px;line-height:1.55;color:${MUTE};margin:0;}
        .mail{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:16px;margin-bottom:9px;}
        .subj{font-size:12.5px;color:${MUTE};margin:0 0 3px;}
        .subjv{font-size:13.5px;font-weight:600;margin:0 0 14px;padding-bottom:12px;
          border-bottom:1px solid ${LINE};line-height:1.4;word-break:break-word;}
        .bodytx{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.7;
          white-space:pre-wrap;margin:0;color:${INK};user-select:text;word-break:break-word;}
        .wc{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;
          color:${MUTE};margin-top:12px;padding-top:10px;border-top:1px solid ${LINE};}
        .sel{width:100%;font-family:ui-monospace,monospace;font-size:12px;line-height:1.6;padding:11px;
          border:1px solid ${LINE};border-radius:3px;min-height:200px;resize:vertical;}
        .row{display:flex;gap:10px;align-items:flex-start;padding:11px 0;border-bottom:1px solid #EDF0F5;}
        .row:last-child{border-bottom:none;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;
          padding:13px 14px;margin-bottom:9px;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:720px;margin:0 auto;display:flex;gap:8px;}
        a.lk{color:${NAVY2};}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;} .tb{font-size:11px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level V · Exposure<br />Introduction Letter</span>
        </div>
        <div className="tabs">
          {[["s1", "1 · Intro"], ["s2", "2 · Value"], ["s3", "3 · Close"],
            ["preview", "Preview"], ["sent", `Sent${due.length ? " " + due.length : ""}`]].map(([v, t]) => (
            <button key={v} type="button" className="tb"
              onClick={() => { setTab(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              style={{ color: tab === v ? "#fff" : "#8FA3BF",
                borderBottomColor: tab === v ? GOLD : "transparent",
                fontWeight: tab === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ---------- SECTION 1 ---------- */}
        {tab === "s1" && (
          <div>
            <SectionHead s={SECTIONS[0]} />
            <p className="n">
              Your letter should be tailored to each coach and program you write to. Fields marked
              <em> Write once</em> carry over to every email. Fields marked <em>This school</em> have
              to be rewritten every single time.
            </p>

            <h3 className="t">Who you are writing to</h3>
            <div className="card">
              <Field per label="Program" value={sc.program} onChange={(v) => setS("program", v)}
                note="Spelled the way they spell it." />
              <Field per label="Coach's last name" value={sc.coachLast} onChange={(v) => setS("coachLast", v)}
                note="From the staff directory on their athletics site. Getting this wrong is the fastest way to be deleted." />
              <Field per label="Coach's email" value={sc.coachEmail} onChange={(v) => setS("coachEmail", v)} />
            </div>

            <h3 className="t">Who you are</h3>
            <div className="card">
              <div className="row2">
                <Field label="Full name" value={core.name} onChange={(v) => setC("name", v)} />
                <Field label="Graduation year" value={core.gradYear} onChange={(v) => setC("gradYear", v)} />
              </div>
              <div className="row2">
                <Field label="Sport" value={core.sport} onChange={(v) => setC("sport", v)} />
                <Field label="Position or event" value={core.position} onChange={(v) => setC("position", v)} />
              </div>
              <Field label="High school" value={core.school} onChange={(v) => setC("school", v)} />
              <Field label="City and state" value={core.city} onChange={(v) => setC("city", v)} />
              <Field label="Club or travel team" value={core.club} onChange={(v) => setC("club", v)} />
            </div>

            <h3 className="t">Why you are reaching out</h3>
            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <AreaField per label="How you learned about their program" value={sc.howFound}
                onChange={(v) => setS("howFound", v)} minH={70}
                note="A game you watched, a camp, someone who plays there, a coach who mentioned them. This tells a coach whether you were paying attention or working off a list." />
              <AreaField per label="Why their program interests you" value={sc.why}
                onChange={(v) => setS("why", v)} minH={86}
                note="The test: could this sentence be pasted into an email to the next school on your list without changing a word? If yes, it is not an answer yet." />
            </div>
          </div>
        )}

        {/* ---------- SECTION 2 ---------- */}
        {tab === "s2" && (
          <div>
            <SectionHead s={SECTIONS[1]} />

            <h3 className="t">Achievements</h3>
            <div className="card">
              <AreaField label="Athletic achievements" value={core.athAchieve}
                onChange={(v) => setC("athAchieve", v)} minH={78}
                note="Stats, awards, all-conference, captaincy, results. Written as a sentence, not a list of abbreviations a coach has to decode." />
              <Field label="Key measurables" value={core.measurables}
                onChange={(v) => setC("measurables", v)}
                note="Only numbers that are current and true. A coach who checks one and finds it inflated stops reading the rest." />
              <div className="row2">
                <Field label="GPA" value={core.gpa} onChange={(v) => setC("gpa", v)} />
                <Field label="Academic interest" value={core.major} onChange={(v) => setC("major", v)} />
              </div>
              <Field label="Test scores" value={core.tests} onChange={(v) => setC("tests", v)}
                note="Optional, and leave it blank if you have not tested. SAT and ACT are no longer part of NCAA initial eligibility, though colleges may still use them for admission and merit aid." />
            </div>

            <h3 className="t">What makes you you</h3>
            <div className="card">
              <AreaField label="Your unique qualities, work ethic, and dedication" value={core.qualities}
                onChange={(v) => setC("qualities", v)} minH={86}
                note="Not adjectives. Something you can point to — the thing you do that a teammate would confirm." />
            </div>

            <h3 className="t">Why you fit them</h3>
            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <AreaField per label="How you align with their values or style of play" value={sc.align}
                onChange={(v) => setS("align", v)} minH={94}
                note="This is the sentence that answers the coach's real question. Connect something specific about how they play to something specific about how you play." />
            </div>
          </div>
        )}

        {/* ---------- SECTION 3 ---------- */}
        {tab === "s3" && (
          <div>
            <SectionHead s={SECTIONS[2]} />

            <h3 className="t">How they learn more about you</h3>
            <div className="card">
              <Field label="Film link" value={core.film} onChange={(v) => setC("film", v)}
                note="Required. An introduction without film is a message a coach cannot act on." />
              <Field label="Recruiting profile link" value={core.profile}
                onChange={(v) => setC("profile", v)} note="Optional." />
            </div>

            <h3 className="t">Next steps</h3>
            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <AreaField per label="Your follow-up plan, or what you are asking about next steps"
                value={sc.ask} onChange={(v) => setS("ask", v)} minH={86}
                note="Something a coach can answer in one line, or a clear statement of what you will do next. What they are recruiting at your position for your class. Whether they will be at an event you are attending. Whether they would watch your film." />
            </div>

            <h3 className="t">How to reach you</h3>
            <div className="card">
              <Field label="Email" value={core.email} onChange={(v) => setC("email", v)}
                note="One you check every day." />
              <Field label="Phone" value={core.phone} onChange={(v) => setC("phone", v)} />
            </div>

            <h3 className="t">Your coach</h3>
            <div className="card">
              <p className="hint">
                College coaches call high school coaches. Naming yours, with permission, is one of the
                strongest things in a first email and one of the rarest.
              </p>
              <Field label="High school coach" value={core.hsCoach} onChange={(v) => setC("hsCoach", v)} />
              <Field label="Their email or phone" value={core.hsCoachContact}
                onChange={(v) => setC("hsCoachContact", v)} note="Ask them first. Every time." />
            </div>

            <div className="fl">
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>
                Before you plan a follow-up, know this
              </p>
              <p className="chk-d">
                There are rules governing when a college coach may contact you. They differ by
                division, by sport, and by date, and a coach can often receive your email long before
                they are permitted to answer it. No reply does not mean no interest. Check the{" "}
                <a className="lk" href="https://www.ncaa.org/sports/2014/9/9/recruiting-calendars.aspx"
                  target="_blank" rel="noopener noreferrer">NCAA recruiting calendars</a> for your
                sport rather than guessing.
              </p>
            </div>

            {!storeOk && <p className="n" style={{ color: FLAG }}>
              Saving is unavailable, so this will only last the session.</p>}
          </div>
        )}

        {/* ---------- PREVIEW ---------- */}
        {tab === "preview" && (
          <div>
            <h1 className="t">Read it as a coach would</h1>

            {checks.length > 0 && (
              <>
                {checks.map((c, i) => (
                  <div key={i} className="chk"
                    style={{ borderLeft: `3px solid ${c.lvl === "stop" ? FLAG : AMBER}` }}>
                    <p className="chk-t" style={{ color: c.lvl === "stop" ? FLAG : AMBER }}>{c.t}</p>
                    <p className="chk-d">{c.d}</p>
                  </div>
                ))}
              </>
            )}
            {checks.length === 0 && core.name.trim() && (
              <div className="chk" style={{ borderLeft: `3px solid ${GREEN}` }}>
                <p className="chk-t" style={{ color: GREEN }}>Nothing flagged</p>
                <p className="chk-d">
                  Read it out loud once before you send. If it does not sound like you talking, change it.
                </p>
              </div>
            )}

            <div className="mail">
              <p className="subj">Subject</p>
              <p className="subjv">{subject}</p>
              <pre className="bodytx">{body}</pre>
              <div className="wc">
                <span>{words} words</span>
                <span style={{ color: words >= 90 && words <= 220 ? GREEN : AMBER, fontWeight: 600 }}>
                  {words < 90 ? "Thin" : words <= 220 ? "Good length" : words <= 260 ? "Getting long" : "Too long"}
                </span>
              </div>
            </div>

            <div className="card">
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                <button type="button" className="btn" style={{ flex: "1 1 130px", background: GOLD }}
                  onClick={copy}>Copy email</button>
                <button type="button" className="mini" style={{ padding: "12px 14px" }}
                  onClick={download}>Save as text</button>
              </div>
              {msg && <p className="hint" style={{ margin: "11px 0 0" }}>{msg}</p>}
              <p className="hint" style={{ marginTop: 11, marginBottom: 0 }}>
                Send it from your own email account, not from here. A coach replying needs to reach you.
              </p>
            </div>

            <h3 className="t">If copying does not work</h3>
            <textarea className="sel" readOnly value={`Subject: ${subject}\n\n${body}`} />

            <div className="card" style={{ marginTop: 12 }}>
              <p className="hint" style={{ margin: "0 0 9px" }}>
                Once you have actually sent it, log it. That starts your follow-up clock.
              </p>
              <button type="button" className="btn" style={{ width: "100%" }}
                disabled={!ready} onClick={logSent}>
                {ready ? `I sent this to ${sc.program}` : "Fix what is flagged above first"}
              </button>
            </div>
          </div>
        )}

        {/* ---------- FOLLOW UP ---------- */}
        {tab === "sent" && (
          <div>
            <h1 className="t">Follow up</h1>
            <p className="lead">
              Most students send one email, hear nothing, and stop. The follow-up is where the process
              actually happens.
            </p>

            {sent.length === 0 ? (
              <div className="card" style={{ textAlign: "center", padding: "24px 16px" }}>
                <p className="n" style={{ margin: 0 }}>
                  Nothing logged yet. Write an email, send it from your own account, then log it here.
                </p>
              </div>
            ) : (
              <>
                {due.length > 0 && (
                  <>
                    <h3 className="t" style={{ marginTop: 0, color: FLAG }}>Due now</h3>
                    {due.map((x) => (
                      <div key={x.id} className="card" style={{ borderLeft: `3px solid ${FLAG}` }}>
                        <p style={{ fontSize: 14.5, fontWeight: 600, margin: "0 0 3px" }}>{x.program}</p>
                        <p className="hint" style={{ margin: "0 0 9px" }}>
                          Sent {fmt(x.date)}{x.coach ? ` to Coach ${x.coach}` : ""} · no reply after two weeks
                        </p>
                        <p className="chk-d" style={{ marginBottom: 10 }}>
                          Do not resend the same message. Send something new: updated film, a grade or
                          time that improved, or the schedule of an event you will be at.
                        </p>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button type="button" className="mini" onClick={() => toggleSent(x.id, "followed")}>
                            Followed up
                          </button>
                          <button type="button" className="mini" onClick={() => toggleSent(x.id, "replied")}>
                            They replied
                          </button>
                          <button type="button" className="mini" style={{ color: MUTE }}
                            onClick={() => dropSent(x.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {waiting.length > 0 && (
                  <>
                    <h3 className="t">Waiting</h3>
                    {waiting.map((x) => (
                      <div key={x.id} className="card">
                        <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 3px" }}>{x.program}</p>
                        <p className="hint" style={{ margin: "0 0 9px" }}>
                          Sent {fmt(x.date)} · follow up on {fmt(addDays(x.date, 14))}
                        </p>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button type="button" className="mini" onClick={() => toggleSent(x.id, "replied")}>
                            They replied
                          </button>
                          <button type="button" className="mini" style={{ color: MUTE }}
                            onClick={() => dropSent(x.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {sent.filter((x) => x.replied || x.followed).length > 0 && (
                  <>
                    <h3 className="t">Handled</h3>
                    <div className="card">
                      {sent.filter((x) => x.replied || x.followed).map((x) => (
                        <div key={x.id} className="row">
                          <span style={{ flex: 1, fontSize: 13.5 }}>{x.program}</span>
                          <span style={{ fontSize: 11.5, color: x.replied ? GREEN : MUTE, fontWeight: 600 }}>
                            {x.replied ? "Replied" : "Followed up"}
                          </span>
                          <button type="button" className="mini" style={{ padding: "3px 8px" }}
                            onClick={() => dropSent(x.id)}>×</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="fl">
                  <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px" }}>Your numbers so far</p>
                  <p className="chk-d">
                    {sent.length} sent · {sent.filter((x) => x.replied).length} replied ·{" "}
                    {sent.filter((x) => x.followed).length} followed up. A low reply rate early is
                    normal and is not a verdict on you.
                  </p>
                </div>
              </>
            )}
          </div>
        )}

      </div>

      <div className="ft">
        <div className="fi">
          {tab === "s1" && (
            <button type="button" className="btn" style={{ flex: 1 }}
              onClick={() => { setTab("s2"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              Next: Section 2 · Value
            </button>
          )}
          {tab === "s2" && (
            <>
              <button type="button" className="btn gh" onClick={() => setTab("s1")}>Back</button>
              <button type="button" className="btn" style={{ flex: 1 }}
                onClick={() => { setTab("s3"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                Next: Section 3 · Close
              </button>
            </>
          )}
          {tab === "s3" && (
            <>
              <button type="button" className="btn gh" onClick={() => setTab("s2")}>Back</button>
              <button type="button" className="btn" style={{ flex: 1 }}
                onClick={() => { setTab("preview"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                Preview the email
              </button>
            </>
          )}
          {tab === "preview" && (
            <>
              <button type="button" className="btn gh" onClick={() => setTab("s1")}>Edit</button>
              <button type="button" className="btn" style={{ flex: 1, background: GOLD }}
                onClick={copy}>Copy email</button>
            </>
          )}
          {tab === "sent" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => setTab("s1")}>
              Write another
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
