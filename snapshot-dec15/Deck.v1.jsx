import React, { useState, useEffect, useMemo } from "react";
import DATA from "./visitcards.json";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   O.W.N. Your Next · Campus Visit Edition (formerly the Informed & Organized
   question deck). Same engine look as the Parent, Athlete and College Fit
   editions. Card text is Stack's, unchanged. 47 cards in 8 suits, one suit for
   each person you'll talk to on a visit. Students build a question list per
   school, log answers, and close each visit with the Look in the Mirror cards.
   Everything is kept on this device only.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", TEAL = "#1C8A78", CREAM = "#FBF8F2";
const PAPER = "#EEF1F6", LINE = "#D5DBE5", MUTE = "#5C6B82";
const STORE = "crs:visitdeck:v1";
const DASH = "https://claude.ai/artifact/FaV7nHEjoS2vDmgnTZFrQp";
const LESSON = "https://claude.ai/artifact/4bGEUgdxPU12NCeH94yzNf";
const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} },
};
const { suits: SUITS, cards: CARDS } = DATA;
const ORDER = ["acad", "ath", "life", "adm", "aid", "prof", "stu"];
const nice = (s) => s.split(" ").map((w) => (w === "&" || w === "A" && false ? w : w[0] + w.slice(1).toLowerCase())).join(" ").replace(" A ", " a ");
const who = (k) => SUITS[k][1].replace("ASK · ", "").toLowerCase().replace("& ", "and ");
const pad = (n) => String(n).padStart(2, "0");
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const qid = (n, i) => `${n}.${i + 1}`;
const qOf = (id) => { const [n, i] = id.split(".").map(Number); const c = CARDS[n - 1]; return c && c.qs ? { c, t: c.qs[i - 1] } : null; };
const OWN = [["O", "Own the decisions", "“This is my journey.”"], ["W", "Work the process", "“Small things, every week.”"], ["N", "Navigate with your team", "“I lead. They help.”"]];
const style = (c) => c.k === "how" ? { bg: GOLD, fg: INK, label: "HOW TO USE" } : c.k === "start" ? { bg: TEAL, fg: "#fff", label: "START HERE" } : c.s === "mirror" ? { bg: GOLD, fg: INK, label: "REFLECT" } : { bg: NAVY, fg: "#fff", label: "ASK" };
const NQ = CARDS.reduce((a, c) => a + (c.k === "q" ? c.qs.length : 0), 0);

/* ---------- the card ---------- */
function Face({ c, picks }) {
  const st = style(c), su = SUITS[c.s];
  const segs = ["acad", "ath", "life", "adm", "aid", "prof", "stu", "mirror"];
  return (
    <div className="face" style={{ background: CREAM }}>
      <div className="fh" style={{ background: st.bg, color: st.fg }}>
        <b>{su[0]}</b><span>{su[1]}</span>
      </div>
      <div className="fb">
        <p className="part">{c.k === "start" ? "Start here" : c.k === "how" ? "Plan smarter · Ask better · Succeed bigger" : c.s === "mirror" ? "After the visit · On your own" : "Pick 2–3 · Don't interrogate"}</p>
        <span className="dir" style={{ background: c.k === "start" ? TEAL : NAVY, color: "#fff" }}>{c.sub}</span>
        {c.k === "start" ? (
          <div className="sh">
            <p className="lbl">Ask these of</p><p className="whoq">{c.who}</p>
            <p className="lbl">Coaching cue</p><p className="cue">{c.cue}</p>
          </div>
        ) : (
          <ul className="qs">{c.qs.map((q, i) => <li key={i} className={picks && picks.includes(qid(c.n, i)) ? "on" : ""}>{q}</li>)}</ul>
        )}
        <p className="smart">Builds: Authentic · Targeted</p>
      </div>
      <div className="ff">
        <div className="segs">{segs.map((k) => <i key={k} style={{ background: k === c.s ? st.bg : c.s === "how" ? "#E3E5E9" : segs.indexOf(k) < segs.indexOf(c.s) ? "#BFC4CC" : "#E3E5E9" }} />)}</div>
        <div className="fmeta">
          <img src={LOGO} alt="" />
          <span><b>O.W.N. YOUR NEXT · CAMPUS VISIT EDITION</b><br />The College Recruiting Standard</span>
          <em>{pad(c.n)} / 47</em>
        </div>
      </div>
    </div>
  );
}
function Back() {
  return (
    <div className="back"><div className="bin"><div className="bpanel">
      <img src={LOGO} alt="" />
      <p className="b1">College Recruiting Standard</p>
      <p className="b2">O.W.N. Your Next</p>
      <p className="b3">Questions to ask on every campus visit</p>
      <p className="b4">CAMPUS VISIT EDITION</p>
    </div></div></div>
  );
}

/* ============================================================ */
export default function App() {
  const [S, setS] = useState(() => { const v = store.get(); return v && Array.isArray(v.schools) ? v : { schools: [], cur: null }; });
  const [view, setView] = useState("home");
  const [deck, setDeck] = useState([]);
  const [deckName, setDeckName] = useState("");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [msg, setMsg] = useState("");
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [confirm, setConfirm] = useState(false);

  useEffect(() => { store.set(S); }, [S]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 2600); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const cur = S.schools.find((s) => s.id === S.cur) || null;
  const upd = (fn) => setS((all) => ({ ...all, schools: all.schools.map((s) => (s.id === all.cur ? fn(s) : s)) }));
  const addSchool = () => {
    const n = newName.trim().slice(0, 80); if (!n) return;
    const s = { id: "s" + Date.now().toString(36), name: n, date: "", picks: [], ans: {}, asked: {}, mirror: {}, gut: null };
    setS((all) => ({ schools: [...all.schools, s], cur: s.id })); setNewName(""); setAdding(false); setMsg(`Visit added: ${n}`);
  };
  const togglePick = (id) => {
    if (!cur) { setAdding(true); setMsg("Add the school you're visiting first."); return; }
    upd((s) => ({ ...s, picks: s.picks.includes(id) ? s.picks.filter((x) => x !== id) : [...s.picks, id] }));
  };
  const start = (nums, name, mix = false) => { setDeck(mix ? shuffle(nums) : nums); setDeckName(name); setIdx(0); setFlipped(false); setView("play"); };
  const suitNums = (k) => CARDS.filter((c) => c.s === k).map((c) => c.n);
  const card = view === "play" ? CARDS[deck[idx] - 1] : null;
  const go = (d) => { const j = idx + d; if (j < 0) return; if (j >= deck.length) { setView("home"); setMsg("End of the stack."); return; } setIdx(j); setFlipped(false); };

  useEffect(() => {
    if (view !== "play") return;
    const h = (e) => { if (/TEXTAREA|INPUT/.test(e.target.tagName)) return; if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); else if (e.key === " " || e.key === "Enter") { if (e.target.tagName === "BUTTON" && e.target.className !== "cardbtn") return; e.preventDefault(); setFlipped((f) => !f); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const picks = cur ? cur.picks : [];
  const askedN = cur ? picks.filter((id) => cur.asked[id]).length : 0;
  const mirrorCards = CARDS.filter((c) => c.s === "mirror" && c.k === "q");

  const SchoolBox = () => (
    <div className="card2 noprint">
      <p className="lb2">Which visit are you getting ready for?</p>
      {S.schools.length > 0 && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <select className="dinp" aria-label="School" value={S.cur || ""} onChange={(e) => setS((a) => ({ ...a, cur: e.target.value }))}>
            {S.schools.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <label className="n" style={{ margin: 0 }}>Visit date <input type="date" className="dinp" value={cur?.date || ""} onChange={(e) => upd((s) => ({ ...s, date: e.target.value }))} /></label>
          {!adding && <button type="button" className="mini" onClick={() => setAdding(true)}>+ Another school</button>}
        </div>
      )}
      {(adding || !S.schools.length) && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: S.schools.length ? 8 : 0 }}>
          <input className="dinp" style={{ flex: 1, minWidth: 180 }} placeholder="School name" aria-label="School name" value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addSchool(); }} />
          <button type="button" className="btn" onClick={addSchool}>Add visit</button>
        </div>
      )}
      {cur && <p className="n" style={{ margin: "8px 0 0" }}>{picks.length} questions on your list for {cur.name}{picks.length ? ` · ${askedN} asked` : ""}.</p>}
    </div>
  );

  return (
    <div className="pd">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap');
        .own{background:#fff;border:1px solid #E4DCC8;border-radius:12px;padding:14px 16px 6px;margin:4px 0 16px}.ownr{display:flex;gap:14px;align-items:center;padding:6px 0;border-top:1px solid #F0EADB}.ownr:first-of-type{border-top:0}.ownL{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;color:#10243E;width:28px;text-align:center}.ownr span{display:flex;flex-direction:column}.ownr span b{font-size:15px;color:#10243E}.ownr span i{font-size:13px;color:#5B6676}
        .pd{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 70px;-webkit-font-smoothing:antialiased;}
        .pd *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:11px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:10;}
        .bar img{width:26px;height:auto;} .bar .bt{flex:1;line-height:1.2;} .bar b{font-size:13px;letter-spacing:.03em;} .bar small{display:block;font-size:10.5px;color:#A9B8CE;letter-spacing:.04em;}
        .bar button{font-family:inherit;font-size:12px;background:none;border:1px solid #3A4D6E;color:#fff;border-radius:3px;padding:6px 10px;cursor:pointer;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 8px;}
        h2.t2{font-family:'IBM Plex Serif',Georgia,serif;font-size:21px;margin:0 0 6px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 16px;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 12px;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.1em;color:#86671C;margin:24px 0 8px;text-transform:uppercase;}
        .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;}
        .tile{text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:4px;padding:13px 14px;cursor:pointer;color:${INK};}
        .tile:hover{border-color:${GOLD};} .tile:focus-visible,.btn:focus-visible,.mini:focus-visible,.cardbtn:focus-visible,.pick:focus-within{outline:2px solid ${GOLD};outline-offset:2px;}
        .tile b{display:block;font-size:14.5px;margin-bottom:3px;} .tile span{font-size:12px;color:${MUTE};}
        .track{height:5px;background:#E4E8EF;border-radius:3px;overflow:hidden;margin-top:9px;} .track>div{height:100%;background:${GOLD};}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;text-decoration:none;display:inline-block;text-align:center;}
        .btn.gold{background:${GOLD};color:${INK};} .btn.gh{background:#fff;color:${INK};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:12px;padding:7px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${MUTE};cursor:pointer;}
        .stage{display:flex;flex-direction:column;align-items:center;padding-top:6px;}
        .cardbtn{all:unset;cursor:pointer;display:block;width:min(340px,86vw);aspect-ratio:2.5/3.5;perspective:1400px;}
        .flip{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.2,.7,.2,1);transform-style:preserve-3d;}
        .flip.on{transform:rotateY(180deg);}
        .side{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(11,20,32,.22);}
        .side.front{transform:rotateY(180deg);}
        .face{height:100%;display:flex;flex-direction:column;}
        .fh{padding:12px 16px;display:flex;flex-direction:column;gap:2px;} .fh b{font-size:17px;letter-spacing:.04em;} .fh span{font-size:9px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;}
        .fb{flex:1;display:flex;flex-direction:column;align-items:center;padding:12px 16px 6px;text-align:center;min-height:0;}
        .part{font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#6B7280;margin:0 0 7px;}
        .dir{font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:4px 11px;border-radius:12px;}
        .qs{flex:1;list-style:none;margin:10px 0 0;padding:0;text-align:left;display:flex;flex-direction:column;justify-content:center;gap:6px;width:100%;}
        .qs li{border-left:3px solid ${GOLD};padding:2px 0 2px 9px;font-size:clamp(12.5px,3.7vw,14px);line-height:1.32;font-weight:600;color:${INK};}
        .qs li.on{background:#F3E9C9;}
        .sh{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:left;width:100%;}
        .lbl{font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${TEAL};margin:10px 0 2px;}
        .whoq{font-size:15px;font-weight:700;line-height:1.35;margin:0;} .cue{font-family:'IBM Plex Serif',Georgia,serif;font-style:italic;font-size:14.5px;line-height:1.45;color:#33455F;margin:0;}
        .smart{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86671C;margin:8px 0 0;}
        .ff{padding:0 16px 13px;} .segs{display:flex;gap:4px;margin-bottom:9px;} .segs i{flex:1;height:3px;border-radius:2px;}
        .fmeta{display:flex;align-items:center;gap:7px;font-size:8px;line-height:1.3;color:#6B7280;letter-spacing:.04em;} .fmeta img{width:16px;} .fmeta b{color:${INK};font-size:8.5px;} .fmeta span{flex:1;} .fmeta em{font-style:normal;font-weight:700;font-size:10px;color:${INK};}
        .back{height:100%;background:${NAVY};padding:16px;display:flex;} .bin{flex:1;border:3px solid ${GOLD};border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:inset 0 0 0 5px ${NAVY},inset 0 0 0 6px ${GOLD};}
        .bpanel{background:#fff;border-radius:10px;width:72%;padding:16px 10px 14px;display:flex;flex-direction:column;align-items:center;}
        .bpanel img{width:34%;margin-bottom:8px;} .bin p{margin:0;} .b1{color:${NAVY};font-size:11.5px;font-weight:700;} .b2{font-family:'IBM Plex Serif',Georgia,serif;color:${NAVY};font-size:24px;font-weight:700;line-height:1.1;margin-top:6px!important;} .b3{color:#7A8494;font-size:9.5px;font-style:italic;margin-top:2px!important;} .b4{color:#86671C;font-size:10.5px;font-weight:700;letter-spacing:.14em;margin-top:7px!important;}
        .help{font-size:13px;color:${MUTE};text-align:center;margin:14px 0 4px;max-width:360px;line-height:1.5;}
        .ctl{display:flex;gap:8px;margin-top:10px;width:min(340px,86vw);} .ctl>*{flex:1;}
        .row{display:flex;justify-content:space-between;align-items:center;width:min(340px,86vw);margin-bottom:12px;font-size:12px;color:${MUTE};}
        .picks{width:min(340px,86vw);background:#fff;border:1px solid ${LINE};border-radius:4px;padding:10px 12px;margin-top:12px;}
        .pick{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.4;padding:6px 0;border-top:1px solid #EEF0F4;cursor:pointer;} .pick:first-of-type{border-top:0;}
        .pick input{width:18px;height:18px;margin-top:1px;accent-color:${NAVY};flex:none;}
        .ta{width:100%;font-family:inherit;font-size:14px;line-height:1.5;padding:9px 10px;border:1px solid ${LINE};border-radius:3px;min-height:58px;resize:vertical;margin-top:8px;background:#fff;}
        .ta:focus,.dinp:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:22px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;}
        .tile.deck{display:block;width:100%;padding:0 0 14px;overflow:hidden;} .tile.deck>*:not(.dstrip){margin-left:14px;margin-right:14px;}
        .dstrip{display:flex;height:6px;margin-bottom:12px;} .dstrip i{flex:1;}
        .after{display:block;text-decoration:none;background:${NAVY};color:#fff;border-radius:4px;padding:13px 15px;margin-top:14px;} .after b{display:block;font-size:14.5px;color:${GOLD};} .after span{font-size:12.5px;color:#C9D3E3;}
        .card2{background:#fff;border:1px solid ${LINE};border-radius:4px;padding:14px;margin-bottom:12px;} .lb2{font-size:14px;font-weight:700;margin:0 0 8px;}
        .dinp{font-family:inherit;font-size:14px;padding:9px 10px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .item{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:10px 12px;margin-bottom:8px;}
        .item .r{display:flex;gap:10px;align-items:flex-start;} .item .q{flex:1;font-size:14.5px;font-weight:600;line-height:1.4;}
        .item.done .q{color:${MUTE};} .ck{display:flex;gap:5px;align-items:center;font-size:12px;color:${MUTE};white-space:nowrap;} .ck input{width:17px;height:17px;accent-color:${TEAL};}
        .x{background:none;border:0;color:${MUTE};cursor:pointer;font-size:15px;}
        .gut{display:flex;gap:5px;flex-wrap:wrap;} .gut button{font-family:inherit;width:38px;height:38px;border-radius:4px;border:1px solid ${LINE};background:#fff;font-weight:700;cursor:pointer;color:${INK};}
        .gut button[aria-pressed=true]{background:${NAVY};color:${GOLD};border-color:${NAVY};}
        .printonly{display:none;}
        @media print{.bar,.noprint,.crr-hub-back,.toast{display:none!important}.pd{background:#fff}.printonly{display:block}.item{break-inside:avoid}.ta{border:0;border-bottom:1px solid #999;border-radius:0}}
        @media (prefers-reduced-motion: reduce){.flip{transition:none;}}
      `}</style>

      <div className="bar">
        <img src={LOGO} alt="" />
        <div className="bt"><b>O.W.N. YOUR NEXT</b><small>Campus Visit Edition · College Recruiting Standard</small></div>
        {view !== "home" && <button type="button" onClick={() => setView("home")}>Deck home</button>}
      </div>

      {/* ================= HOME ================= */}
      {view === "home" && (
        <div className="w">
          <h1 className="t">O.W.N. Your Next <span style={{ color: "#86671C" }}>· Campus Visit Edition</span></h1>
          <p className="n" style={{ margin: "-2px 0 10px", fontWeight: 600, color: "#86671C", letterSpacing: ".04em" }}>{`47 CARDS · ${NQ} QUESTIONS TO ASK WHILE EXPLORING COLLEGES`}</p>
          <p className="lead">Every visit is an interview, and you're doing half the interviewing. These cards give you the right questions for each person you'll meet: coaches, admissions, the aid office, a professor in your major and current students. Then you end every visit by looking in the mirror.</p>
          <div className="own">
            <p className="secn" style={{ marginTop: 0 }}>The O.W.N. Model · Lesson 1 of College Recruiting Readiness</p>
            {OWN.map(([L, name, q]) => <div key={L} className="ownr"><b className="ownL">{L}</b><span><b>{name}</b><i>{q}</i></span></div>)}
          </div>

          <SchoolBox />

          <p className="secn">Before you go · How to use this deck</p>
          <button type="button" className="tile" style={{ width: "100%", borderColor: GOLD, background: "#FBF6E6" }} onClick={() => start([1], "How to use this deck")}>
            <b>Start here · How to use this deck</b><span>Pull the suit that matches who you're about to talk to. Ask 2–3 questions per conversation. Flip a card and tick the questions you want on your list.</span>
          </button>

          <p className="secn">Pull the suit for who you're about to talk to</p>
          <div className="grid">
            {ORDER.map((k) => {
              const ns = suitNums(k), qs = CARDS.filter((c) => c.s === k && c.k === "q").reduce((a, c) => a + c.qs.length, 0);
              const mine = picks.filter((id) => qOf(id)?.c.s === k).length;
              return (
                <button key={k} type="button" className="tile" onClick={() => start(ns, nice(SUITS[k][0]))}>
                  <b>{nice(SUITS[k][0])}</b><span>Ask {who(k)} · {ns.length} cards · {qs} questions{mine ? ` · ${mine} on your list` : ""}</span>
                  <div className="track"><div style={{ width: `${Math.min(100, (mine / 3) * 100)}%` }} /></div>
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
            <button type="button" className="btn" style={{ flex: 1, minWidth: 200 }} onClick={() => start(CARDS.filter((c) => c.k === "q" && c.s !== "mirror").map((c) => c.n), "Shuffled question cards", true)}>Shuffle the question cards</button>
            <button type="button" className="btn gh" style={{ flex: 1, minWidth: 200 }} onClick={() => setView("list")}>My question list{cur ? ` · ${cur.name}` : ""} ({picks.length})</button>
          </div>

          <p className="secn">After the visit</p>
          <button type="button" className="tile deck" onClick={() => setView("mirror")}>
            <div className="dstrip"><i style={{ background: GOLD }} /><i style={{ background: NAVY }} /><i style={{ background: GOLD }} /></div>
            <b style={{ fontSize: 17 }}>Look in the Mirror</b>
            <span style={{ display: "block" }}>Pull these the night after a visit, while it's fresh. Nine questions for you alone, plus a 1–10 gut check.</span>
          </button>
          <a className="after" href={DASH} target="_blank" rel="noopener noreferrer"><b>Score it in the Campus Visit Scorecard →</b><span>Same day, same six areas, on your dashboard under Recruiting → Visits. Then compare every school fairly in Step 12.</span></a>

          <p className="secn">How to play</p>
          <p className="n">Tap a card to flip it. Under each question card, tick the questions you want to ask; they go on your list for the school you picked above. On the visit, open your list, tick each question once it's asked and jot the answer down. Use arrow keys to move between cards.</p>
          <p className="n">Everything saves on this device only. Nothing is sent anywhere.</p>
          <p className="n"><a href={LESSON} target="_blank" rel="noopener noreferrer" style={{ color: NAVY, fontWeight: 600 }}>Lesson 11 · Visit Campus ↗</a></p>

          {cur && <div style={{ marginTop: 20, textAlign: "center" }}>
            <button type="button" className="mini" onClick={() => {
              if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; }
              setS((a) => { const rest = a.schools.filter((s) => s.id !== a.cur); return { schools: rest, cur: rest[0]?.id || null }; }); setConfirm(false); setMsg("Visit removed from this device.");
            }}>{confirm ? `Tap again to remove ${cur.name} and its answers` : `Remove ${cur.name} from this device`}</button>
          </div>}
        </div>
      )}

      {/* ================= PLAY ================= */}
      {view === "play" && card && (
        <div className="w stage">
          <div className="row"><span>{deckName} · {idx + 1} of {deck.length}</span>{cur && <span>{cur.name} · {picks.length} on list</span>}</div>
          <button type="button" className="cardbtn" aria-label={flipped ? `${SUITS[card.s][0]}: ${card.sub}` : "Flip the card"} onClick={() => setFlipped((f) => !f)}>
            <div className={"flip" + (flipped ? " on" : "")}>
              <div className="side"><Back /></div>
              <div className="side front"><Face c={card} picks={picks} /></div>
            </div>
          </button>
          <p className="help">{!flipped ? "Tap the card to flip it." : card.k === "start" ? "Read the coaching cue, then move on to the questions." : card.s === "mirror" ? "Answer these in Look in the Mirror after your visit." : card.k === "how" ? "Then pull the suit for who you're about to talk to." : "Tick the ones you want to ask. Two or three is plenty."}</p>
          {flipped && card.k === "q" && card.s !== "mirror" && (
            <div className="picks" role="group" aria-label="Add to my list">
              <p className="lbl" style={{ margin: "0 0 4px" }}>{cur ? `Add to my list for ${cur.name}` : "Add to my list"}</p>
              {card.qs.map((q, i) => { const id = qid(card.n, i); return (
                <label key={id} className="pick"><input type="checkbox" checked={picks.includes(id)} onChange={() => togglePick(id)} /><span>{q}</span></label>); })}
              {!cur && adding && <div style={{ display: "flex", gap: 6, marginTop: 8 }}><input className="dinp" style={{ flex: 1 }} placeholder="School name" aria-label="School name" value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addSchool(); }} /><button type="button" className="btn" style={{ padding: "8px 12px", fontSize: 13 }} onClick={addSchool}>Add</button></div>}
            </div>
          )}
          {flipped && card.s === "mirror" && <div className="ctl"><button type="button" className="btn gold" onClick={() => setView("mirror")}>Open Look in the Mirror</button></div>}
          <div className="ctl">
            <button type="button" className="btn gh" disabled={idx === 0} style={idx === 0 ? { opacity: .45 } : null} onClick={() => go(-1)}>← Back</button>
            <button type="button" className="btn" onClick={() => go(1)}>{idx + 1 === deck.length ? "Done" : "Next card →"}</button>
          </div>
        </div>
      )}

      {/* ================= MY LIST ================= */}
      {view === "list" && (
        <div className="w">
          <div className="printonly"><p className="b4" style={{ margin: 0 }}>O.W.N. YOUR NEXT · CAMPUS VISIT EDITION</p></div>
          <h2 className="t2">My question list{cur ? `: ${cur.name}` : ""}</h2>
          {cur?.date && <p className="n" style={{ marginTop: -2 }}>Visit date: {new Date(cur.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</p>}
          <SchoolBox />
          {!cur ? <p className="n">Add the school you're visiting, then pull a suit and tick the questions you want to ask.</p>
            : !picks.length ? <p className="n">No questions yet. Go back to the deck, pull the suit for who you'll talk to, flip a card and tick 2–3 questions.</p>
            : <>
              <div className="track noprint" style={{ marginTop: 0 }}><div style={{ width: `${(askedN / picks.length) * 100}%`, background: TEAL }} /></div>
              <p className="n noprint" style={{ marginTop: 6 }}>{askedN} of {picks.length} asked. Ask 2–3 per conversation, then jot the answer while it's fresh.</p>
              {ORDER.map((k) => { const ids = picks.filter((id) => qOf(id)?.c.s === k); if (!ids.length) return null; return (
                <div key={k}>
                  <p className="secn">{nice(SUITS[k][0])} · ask {who(k)}</p>
                  {ids.map((id) => { const { t } = qOf(id), a = !!cur.asked[id]; return (
                    <div key={id} className={"item" + (a ? " done" : "")}>
                      <div className="r">
                        <label className="ck"><input type="checkbox" checked={a} onChange={(e) => upd((s) => ({ ...s, asked: { ...s.asked, [id]: e.target.checked } }))} />Asked</label>
                        <div className="q">{t}</div>
                        <button type="button" className="x noprint" aria-label="Remove from list" onClick={() => upd((s) => { const ans = { ...s.ans }, asked = { ...s.asked }; delete ans[id]; delete asked[id]; return { ...s, picks: s.picks.filter((x) => x !== id), ans, asked }; })}>✕</button>
                      </div>
                      <textarea className="ta" aria-label={`Answer: ${t}`} placeholder="What did they say?" value={cur.ans[id] || ""} onChange={(e) => { const v = e.target.value.slice(0, 2000); upd((s) => ({ ...s, ans: { ...s.ans, [id]: v } })); }} />
                    </div>); })}
                </div>); })}
              <div className="noprint" style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                <button type="button" className="btn gh" style={{ flex: 1 }} onClick={() => window.print()}>Print my list</button>
                <button type="button" className="btn" style={{ flex: 1 }} onClick={() => setView("mirror")}>After the visit: Look in the Mirror →</button>
              </div>
            </>}
        </div>
      )}

      {/* ================= MIRROR ================= */}
      {view === "mirror" && (
        <div className="w">
          <h2 className="t2">Look in the Mirror{cur ? `: ${cur.name}` : ""}</h2>
          <p className="lead" style={{ fontSize: 14.5 }}>The numbers matter, but so does your gut. Pull these the night after a visit, while it's fresh. These answers are for you alone.</p>
          {!cur ? <SchoolBox /> : <>
            {mirrorCards.map((c) => (
              <div key={c.n}>
                <p className="secn">{c.sub}</p>
                {c.qs.map((q, i) => { const id = qid(c.n, i); return (
                  <div key={id} className="item"><div className="q" style={{ fontSize: 14.5, fontWeight: 600 }}>{q}</div>
                    <textarea className="ta" aria-label={q} value={cur.mirror[id] || ""} onChange={(e) => { const v = e.target.value.slice(0, 2000); upd((s) => ({ ...s, mirror: { ...s.mirror, [id]: v } })); }} /></div>); })}
              </div>))}
            <p className="secn">Gut check</p>
            <div className="card2">
              <p className="lb2">Right now, how strong a fit does {cur.name} feel?</p>
              <p className="n" style={{ margin: "-4px 0 8px" }}>1 = not for me · 10 = I could thrive here</p>
              <div className="gut" role="group" aria-label="Gut check, 1 to 10">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => <button key={g} type="button" aria-pressed={cur.gut === g} onClick={() => upd((s) => ({ ...s, gut: g }))}>{g}</button>)}</div>
            </div>
            <a className="after" href={DASH} target="_blank" rel="noopener noreferrer"><b>Now score it in the Campus Visit Scorecard →</b><span>Same day, same six areas, on your dashboard under Recruiting → Visits.</span></a>
          </>}
        </div>
      )}

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
