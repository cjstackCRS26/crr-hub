import React, { useState } from "react";
import { STEPS, TOOLS } from "./framework.js";

/* ================= RECRUITING FAQ =================
   Quick answers for families, each pointing to the lesson or tool that goes deeper.
   Rules checked December 2026. NCAA, NAIA and junior college rules change; review every year. */

const FAQ = [
  { cat: "Getting started", items: [
    { q: "When should we start?",
      a: "Now, wherever you are. Grade 9 matters most for academics, because every core class and grade from 9th grade on counts toward NCAA eligibility. The athletic side builds in stages: learn the landscape in 9th and 10th grade, get on coaches' radar in 10th and 11th, and make decisions in 11th and 12th. Starting late is okay. Skipping steps is what hurts.",
      go: [{ lesson: 1 }, { tab: "roadmap", label: "My Roadmap" }] },
    { q: "How much time should this take each week?",
      a: "A steady rhythm beats a big push. A good target is about 30 minutes a week in 9th grade, 45 to 60 minutes in 10th, and 60 to 90 minutes in 11th and 12th. That's half as much in season. These are targets, not requirements.",
      go: [{ reps: true, label: "Weekly Reps" }, { lesson: 4 }] },
    { q: "Who should run the process, the student or the parents?",
      a: "The student owns it, and parents support it. Coaches want to hear from the athlete: the emails, the calls, the questions. Parents help with organization, money conversations, and asking the hard questions on visits.",
      go: [{ lesson: 1 }] },
    { q: "Am I good enough to play in college?",
      a: "There are college teams at many levels: NCAA Division I, II and III, NAIA, and junior college. The better question is where you fit. Ask your high school or club coach for an honest read, compare yourself with the rosters at schools you like, and go where coaches can see you play. This hub never gives a talent verdict. Coaches decide that, and so do you.",
      go: [{ lesson: 7 }, { tool: "sportlandscape" }, { tool: "wheel" }] },
  ] },
  { cat: "Eligibility and academics", items: [
    { q: "When should I register with the NCAA Eligibility Center?",
      a: "Early. The NCAA lets students register at any age, and a free Profile Page is the place to start. If a Division I or II school recruits you, switch to a certification account. That account has a fee, so ask your counselor about a fee waiver if cost is an issue. Starting with students who enroll in fall 2026, Division III athletes also need an NCAA ID, which comes from the free Profile Page.",
      go: [{ href: "https://www.ncaa.org/eligibility-center/register/", label: "NCAA Eligibility Center" }, { lesson: 5 }] },
    { q: "What about NAIA schools?",
      a: "The NAIA has its own eligibility center, separate from the NCAA. Register at PlayNAIA.org if any NAIA school is on your list. The NAIA can make an eligibility decision as early as the end of junior year.",
      go: [{ href: "https://www.playnaia.org/", label: "PlayNAIA.org" }] },
    { q: "What are core courses, and what GPA do I need?",
      a: "Core courses are the classes on your high school's NCAA-approved list: English, math, science, social science, and a few others. Division I requires 16 core courses with at least a 2.3 core-course GPA, and 10 of the 16 must be done before senior year, with 7 of those in English, math or science. Division II requires 16 core courses with at least a 2.2. Check your school's approved list with your counselor every year.",
      go: [{ lesson: 5 }, { tool: "academic" }] },
    { q: "Do I need SAT or ACT scores?",
      a: "Not for NCAA Division I or II eligibility. The NCAA no longer requires test scores. Colleges may still use them for admission and academic scholarships, and the NAIA may use them, so check each school on your list.",
      go: [{ lesson: 5 }] },
  ] },
  { cat: "Coaches and communication", items: [
    { q: "When can college coaches contact me?",
      a: "You can email coaches at any time. In most NCAA Division I sports, coaches can start recruiting conversations on June 15 after sophomore year, though a few sports use different dates. Division II has a similar start. Division III, NAIA and junior college coaches have fewer limits. Rules differ by sport and change often, so check your sport's NCAA recruiting calendar.",
      go: [{ lesson: 2 }, { href: "https://www.ncaa.org/sports/2021/2/10/recruiting-calendars.aspx", label: "NCAA recruiting calendars" }] },
    { q: "How do I email a college coach?",
      a: "Keep it short and specific. Use a subject line with your grad year, position and team. Say why this school, specifically. Add your key information (GPA, position, upcoming schedule), a link to your video, and contact information for your high school or club coach. Send it from your own email to one coach at a time, never as a mass email, and follow up in about two weeks with something new.",
      go: [{ tool: "lab" }, { lesson: 9 }, { rec: "log", label: "Communication Log" }] },
    { q: "A coach didn't reply. What now?",
      a: "That's normal. Coaches get hundreds of emails, and before the contact date for their sport, Division I coaches may not be allowed to answer. Fill out the program's recruiting questionnaire, follow up with something new (new video, an updated schedule, new grades), and ask your high school or club coach to reach out for you. Log every contact so you know when to follow up.",
      go: [{ lesson: 9 }, { rec: "log", label: "Communication Log" }] },
    { q: "Should I fill out recruiting questionnaires?",
      a: "Yes, for every school on your list. The questionnaire on the athletics website puts you into the program's recruiting system. It takes a few minutes and counts as one of your Checklist steps.",
      go: [{ rec: "check", label: "Recruiting Checklist" }] },
  ] },
  { cat: "Video and exposure", items: [
    { q: "Do I need a highlight video?",
      a: "In most sports, yes. Video is usually how a coach decides whether to come see you in person. Keep it short (two to four minutes), put your best clips first, make yourself easy to spot, and have full-game footage ready when a coach asks. A phone and a steady angle are enough. You don't need to pay anyone to make it. In timed sports, your verified results matter most.",
      go: [{ lesson: 10 }, { lesson: 8 }] },
    { q: "Are showcases and ID camps worth it?",
      a: "Only when the right coaches will be there. Choose camps at schools on your list or events where those coaches have said they'll attend. Email coaches before the event with your schedule, and after it with a thank-you and your takeaways. A camp no one on your list attends is an expensive practice.",
      go: [{ tool: "events" }, { lesson: 10 }] },
    { q: "Do we need to pay for a recruiting service?",
      a: "No. Everything a service does, you can do yourself with time and organization: build a list, research schools, email coaches and make video. If you're considering one, ask what they'll do that you can't, what it costs in total, and what happens if it doesn't work. No one can guarantee a roster spot or a scholarship.",
      go: [{ lesson: 1 }] },
  ] },
  { cat: "Visits, offers and money", items: [
    { q: "What's the difference between an official and an unofficial visit?",
      a: "On an official visit, the college pays for some or all of the trip. On an unofficial visit, your family pays. In Division I you can take one official visit per school, with no limit on the number of schools. Unofficial visits are open to anyone, so start them early: a campus tour plus a stop at the athletics office counts.",
      go: [{ lesson: 11 }, { rec: "visits", label: "Visit Scorecard" }] },
    { q: "Is a verbal offer or a verbal commitment binding?",
      a: "No. Either side can change its mind until something is signed. In Division I and II, the binding step is a written athletics aid agreement, which replaced the National Letter of Intent in 2024. Division III doesn't give athletics aid, so signing the college's financial aid agreement is how you show you plan to attend. Get every offer in writing.",
      go: [{ lesson: 12 }, { tool: "decision" }] },
    { q: "How do athletic scholarships work?",
      a: "Most are partial, not full rides. NCAA Division I and II, the NAIA, and many junior colleges offer athletics aid. Division III doesn't, but its schools often give strong academic and need-based aid. Always compare the real cost after all aid, not the scholarship amount, and file the FAFSA every year.",
      go: [{ tool: "decision" }, { tool: "scholar" }, { lesson: 12 }] },
  ] },
  { cat: "About this hub", items: [
    { q: "Where is my information saved?",
      a: "Only in this browser, on this device. Nothing is sent anywhere, so make a backup file in My setup now and then. You can also use the backup to move your work to another device.",
      go: [{ tab: "me", label: "My setup" }] },
    { q: "Who can see my progress?",
      a: "Only the people you choose to share it with. Share my progress makes a one-page report for your counselor, your high school or club coach, or your club college director, and you decide what goes on it.",
      go: [{ tab: "share", label: "Share my progress" }] },
  ] },
];

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ");

export default function FAQSection({ setTab, goR, goReps }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const words = norm(q).split(/\s+/).filter(Boolean);
  const match = (it) => !words.length || words.every((w) => norm(it.q + " " + it.a).includes(w));
  const groups = FAQ.map((g) => ({ ...g, items: g.items.filter(match) })).filter((g) => g.items.length);
  const link = (g, i) => {
    if (g.lesson) { const s = STEPS[g.lesson - 1]; return s && s.lesson ? <a key={i} className="btn gh sm" href={s.lesson} target="_blank" rel="noopener noreferrer">Lesson {g.lesson} · {s.title}</a> : null; }
    if (g.tool) { const t = TOOLS[g.tool]; return t && t.url ? <a key={i} className="btn gh sm" href={t.url} target="_blank" rel="noopener noreferrer">{t.name}</a> : null; }
    if (g.href) return <a key={i} className="btn gh sm" href={g.href} target="_blank" rel="noopener noreferrer">{g.label} ↗</a>;
    if (g.tab) return <button key={i} type="button" className="btn gh sm" onClick={() => setTab(g.tab)}>{g.label}</button>;
    if (g.rec) return <button key={i} type="button" className="btn gh sm" onClick={() => goR(g.rec)}>{g.label}</button>;
    if (g.reps) return <button key={i} type="button" className="btn gh sm" onClick={goReps}>{g.label}</button>;
    return null;
  };
  return (
    <div className="card" id="faq">
      <p className="eyebrow" style={{ marginBottom: 2 }}>Quick answers</p>
      <h2>Recruiting FAQ</h2>
      <p className="n">The questions families ask most, each with a short answer and where to go deeper.</p>
      <input className="faqs" type="search" aria-label="Search the FAQ" placeholder="Search, e.g. video, eligibility, email" value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} />
      {!groups.length && <p className="n" style={{ marginTop: 10 }}>No match. Try a different word, or ask your counselor or coach.</p>}
      {groups.map((g) => (
        <div key={g.cat}>
          <p className="sec">{g.cat}</p>
          {g.items.map((it) => { const id = it.q; const on = open === id || (words.length > 0 && groups.reduce((a, x) => a + x.items.length, 0) <= 2); return (
            <div className={"faqi" + (on ? " on" : "")} key={id}>
              <button type="button" className="faqq" aria-expanded={on} onClick={() => setOpen(open === id ? null : id)}>
                <span>{it.q}</span><span aria-hidden="true" className="faqx">{on ? "−" : "+"}</span>
              </button>
              {on && <div className="faqa">
                <p>{it.a}</p>
                {it.go && it.go.length > 0 && <div className="faql">{it.go.map(link)}</div>}
              </div>}
            </div>); })}
        </div>
      ))}
      <p className="n" style={{ marginTop: 12, marginBottom: 0, fontSize: 12.5 }}>Rules checked December 2026. NCAA, NAIA and junior college rules change often, so confirm anything important with the college's compliance office or your counselor.</p>
    </div>
  );
}
