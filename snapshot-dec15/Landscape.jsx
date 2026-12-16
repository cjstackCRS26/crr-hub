import React, { useState, useEffect, useMemo, useCallback } from "react";
import CARDS from "./cards.json";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   O.W.N. Your Next · Landscape Edition — college sports trivia for families.
   Step 2, Know the Landscape. 90 cards: six categories × three levels.
   Question on the front, answer and "why it matters" on the back.
   Progress saves on this device only. Nothing is sent anywhere.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", CREAM = "#FBF8F2";
const PAPER = "#EEF1F6", LINE = "#D5DBE5", MUTE = "#5C6B82", GOLD_INK = "#86671C";
const STORE = "crs:landscape:v1";
const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} },
};
const CATS = {
  1: ["Levels of Play", "#14233F", "#fff", "What each level is like"],
  2: ["The Money", "#2E6B4F", "#fff", "Scholarships, aid and net cost"],
  3: ["Eligibility & Academics", "#2F5D8C", "#fff", "Core courses, registration and the eligibility clock"],
  4: ["The Recruiting Calendar", "#8C3A3A", "#fff", "Contact, evaluation, quiet and dead periods, and key dates"],
  5: ["Recruiting Talk", "#B5652B", "#fff", "The words coaches and families use"],
  6: ["Myth or Fact", GOLD, NAVY, "Call it: myth or fact?"],
};
const LEVELS = { 1: ["Rookie", "What every family should know"], 2: ["Varsity", "How the system actually works"], 3: ["All-American", "The details most people get wrong"] };
const OWN = [["O", "Own the decisions", "“This is my journey.”"], ["W", "Work the process", "“Small things, every week.”"], ["N", "Navigate with your team", "“I lead. They help.”"]];
const pad = (n) => String(n).padStart(2, "0");
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));

function Dots({ level, color }) {
  return <span className="dots">{[1, 2, 3].map((i) => <i key={i} style={{ background: i <= level ? (level === 3 ? GOLD : color) : "#D9DCE2" }} />)}</span>;
}

function Front({ c }) {
  const [name, col, txt] = CATS[c.c];
  return (
    <div className="face" style={{ background: CREAM }}>
      <div className="fh" style={{ background: col, color: txt, borderBottom: c.c === 6 ? "none" : `2px solid ${GOLD}` }}><b>{name.toUpperCase()}</b><span>Question</span></div>
      <div className="fb">
        <p className="lvl"><Dots level={c.l} color={c.c === 6 ? NAVY : col} />{LEVELS[c.l][0].toUpperCase()}</p>
        <p className="q">{c.q}</p>
        <p className="hint">Tap to flip for the answer</p>
      </div>
      <Foot c={c} />
    </div>
  );
}
function Back({ c }) {
  const [name, col, txt] = CATS[c.c];
  const cut = c.a.indexOf(". ");
  const head = cut !== -1 && cut < c.a.length - 2 ? c.a.slice(0, cut + 1) : c.a;
  const rest = head === c.a ? "" : c.a.slice(cut + 2);
  return (
    <div className="face" style={{ background: "#fff" }}>
      <div className="bh" style={{ background: col, color: txt }}><b>ANSWER</b><span>{name} · {LEVELS[c.l][0]}</span></div>
      <div className="bb">
        <p className="ans">{head}</p>
        {rest && <p className="ans2">{rest}</p>}
      </div>
      <div className="why"><b>Why it matters</b><span>{c.w}</span></div>
      {c.chg && <p className="chg">Rule can change · 2026–27 edition</p>}
      <Foot c={c} />
    </div>
  );
}
function Foot({ c }) {
  return (
    <div className="ff">
      <div className="segs">{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ background: i === c.c ? CATS[i][1] : "#E3E5E9" }} />)}</div>
      <div className="fmeta"><img src={LOGO} alt="" /><span><b>O.W.N. YOUR NEXT · LANDSCAPE EDITION</b><br />The College Recruiting Standard</span><em>{pad(c.id)} / 90</em></div>
    </div>
  );
}

export default function App() {
  const saved = useMemo(() => store.get() || {}, []);
  const [known, setKnown] = useState(saved.known || {});     // id -> true once answered right
  const [missed, setMissed] = useState(saved.missed || {});  // id -> true if last answer was wrong
  const [view, setView] = useState("home");
  const [lv, setLv] = useState(0);                            // 0 = all levels
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ got: 0, miss: 0 });
  const [race, setRace] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => { store.set({ known, missed }); }, [known, missed]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const pool = (fn) => CARDS.filter((c) => (!lv || c.l === lv) && fn(c)).map((c) => c.id);
  const start = (ids, label, opts = {}) => {
    if (!ids.length) return;
    setList(opts.order ? ids : shuffle(ids)); setName(label); setIdx(0); setFlipped(false);
    setScore({ got: 0, miss: 0 }); setRace(!!opts.race); setView("play");
  };
  const card = view === "play" ? byId[list[idx]] : null;
  const next = useCallback(() => {
    if (idx + 1 >= list.length) { setView("done"); return; }
    setIdx(idx + 1); setFlipped(false);
  }, [idx, list.length]);
  const mark = (right) => {
    if (!card) return;
    if (right) { setKnown((k) => ({ ...k, [card.id]: true })); setMissed((m) => { const n = { ...m }; delete n[card.id]; return n; }); }
    else setMissed((m) => ({ ...m, [card.id]: true }));
    const s = { got: score.got + (right ? 1 : 0), miss: score.miss + (right ? 0 : 1) };
    setScore(s);
    if (race && s.got >= 10) { setView("done"); return; }
    next();
  };

  useEffect(() => {
    if (view !== "play") return;
    const h = (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!flipped) setFlipped(true); }
      else if (flipped && (e.key === "ArrowRight" || e.key === "y")) mark(true);
      else if (flipped && (e.key === "ArrowLeft" || e.key === "n")) mark(false);
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const knownN = Object.keys(known).length;
  const missedIds = Object.keys(missed).map(Number);
  const catKnown = (k) => CARDS.filter((c) => c.c === k && known[c.id]).length;

  return (
    <div className="pd">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap');
        .pd{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 60px;-webkit-font-smoothing:antialiased;}
        .pd *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:11px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:10;}
        .bar img{width:26px;height:auto;} .bar .bt{flex:1;line-height:1.2;} .bar b{font-size:13px;letter-spacing:.03em;} .bar small{display:block;font-size:10.5px;color:#A9B8CE;letter-spacing:.04em;}
        .bar button{font-family:inherit;font-size:12px;background:none;border:1px solid #3A4D6E;color:#fff;border-radius:3px;padding:6px 10px;cursor:pointer;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;margin:0 0 8px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 16px;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 12px;}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.1em;color:${GOLD_INK};margin:24px 0 8px;text-transform:uppercase;}
        .own{background:#fff;border:1px solid #E4DCC8;border-radius:12px;padding:14px 16px 6px;margin:4px 0 16px}.ownr{display:flex;gap:14px;align-items:center;padding:6px 0;border-top:1px solid #F0EADB}.ownr:first-of-type{border-top:0}.ownL{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;color:#10243E;width:28px;text-align:center}.ownr span{display:flex;flex-direction:column}.ownr span b{font-size:15px;color:#10243E}.ownr span i{font-size:13px;color:#5B6676}
        .lvls{display:flex;gap:6px;flex-wrap:wrap;}
        .chip{font-family:inherit;font-size:13px;font-weight:600;padding:8px 12px;border-radius:20px;border:1px solid ${LINE};background:#fff;color:${INK};cursor:pointer;display:inline-flex;align-items:center;gap:7px;}
        .chip.on{background:${NAVY};color:#fff;border-color:${NAVY};}
        .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;}
        .tile{text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:4px;padding:0 0 12px;cursor:pointer;color:${INK};overflow:hidden;}
        .tile:hover{border-color:${GOLD};} .tile:focus-visible,.btn:focus-visible,.chip:focus-visible,.cardbtn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .tile .stripe{height:6px;margin-bottom:10px;} .tile b{display:block;font-size:14.5px;margin:0 13px 3px;} .tile span{display:block;font-size:12px;color:${MUTE};margin:0 13px;}
        .track{height:5px;background:#E4E8EF;border-radius:3px;overflow:hidden;margin:9px 13px 0;} .track>div{height:100%;background:${GOLD};}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn.gold{background:${GOLD};color:${INK};} .btn.gh{background:#fff;color:${INK};border:1px solid ${LINE};font-weight:500;}
        .btn.ok{background:#1F7A4D;} .btn.no{background:#fff;color:#8C3A3A;border:1px solid #D9B8B8;}
        .mini{font-family:inherit;font-size:12px;padding:7px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${MUTE};cursor:pointer;}
        .stage{display:flex;flex-direction:column;align-items:center;padding-top:6px;}
        .row{display:flex;justify-content:space-between;align-items:center;width:min(340px,86vw);margin-bottom:12px;font-size:12px;color:${MUTE};}
        .cardbtn{all:unset;cursor:pointer;display:block;width:min(340px,86vw);aspect-ratio:2.5/3.5;perspective:1400px;}
        .flip{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.2,.7,.2,1);transform-style:preserve-3d;}
        .flip.on{transform:rotateY(180deg);}
        .side{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(11,20,32,.22);}
        .side.back{transform:rotateY(180deg);}
        .face{height:100%;display:flex;flex-direction:column;}
        .fh{padding:13px 16px 11px;display:flex;flex-direction:column;} .fh b{font-size:15px;letter-spacing:.03em;} .fh span{font-size:9px;letter-spacing:.1em;text-transform:uppercase;opacity:.85;margin-top:2px;}
        .fb{flex:1;display:flex;flex-direction:column;align-items:center;padding:14px 20px 4px;text-align:center;}
        .lvl{font-size:10px;font-weight:700;letter-spacing:.12em;color:#7A8494;margin:0;display:flex;align-items:center;gap:8px;}
        .dots{display:inline-flex;gap:4px;} .dots i{width:7px;height:7px;border-radius:50%;}
        .q{flex:1;display:flex;align-items:center;font-size:clamp(17px,5.4vw,21px);line-height:1.3;font-weight:700;margin:8px 0 0;color:${INK};}
        .hint{font-size:9.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${GOLD_INK};margin:8px 0 0;}
        .bh{padding:10px 16px;display:flex;align-items:baseline;justify-content:space-between;gap:8px;} .bh b{font-size:14px;letter-spacing:.04em;} .bh span{font-size:9px;letter-spacing:.06em;text-transform:uppercase;opacity:.9;text-align:right;}
        .bb{flex:1;display:flex;flex-direction:column;justify-content:center;padding:10px 20px;text-align:center;}
        .ans{font-size:clamp(16px,5vw,20px);line-height:1.3;font-weight:700;margin:0;color:${INK};} .ans2{font-size:13.5px;line-height:1.45;color:#33455F;margin:8px 0 0;}
        .why{margin:0 16px 6px;background:#F4EFE2;border-left:3px solid ${GOLD};padding:8px 11px;} .why b{display:block;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:${GOLD_INK};} .why span{font-size:13px;font-style:italic;color:#33455F;line-height:1.4;}
        .chg{font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;color:#7A8494;text-align:center;margin:2px 0 4px;}
        .ff{padding:6px 16px 13px;} .segs{display:flex;gap:4px;margin-bottom:9px;} .segs i{flex:1;height:3px;border-radius:2px;}
        .fmeta{display:flex;align-items:center;gap:7px;font-size:8px;line-height:1.3;color:#6B7280;letter-spacing:.04em;} .fmeta img{width:16px;} .fmeta b{color:${INK};font-size:8.5px;} .fmeta span{flex:1;} .fmeta em{font-style:normal;font-weight:700;font-size:10px;color:${INK};}
        .ctl{display:flex;gap:8px;margin-top:14px;width:min(340px,86vw);} .ctl>*{flex:1;}
        .help{font-size:13px;color:${MUTE};text-align:center;margin:12px 0 0;max-width:340px;line-height:1.5;}
        .sum{display:flex;gap:8px;margin:0 0 12px;} .sum>div{flex:1;background:#fff;border:1px solid ${LINE};border-radius:4px;padding:11px 12px;} .sumn{font-family:'IBM Plex Serif',Georgia,serif;font-size:24px;font-weight:700;line-height:1.15;} .suml{font-size:11.5px;color:${MUTE};}
        @media (prefers-reduced-motion: reduce){.flip{transition:none;}}
      `}</style>

      <div className="bar">
        <img src={LOGO} alt="" />
        <div className="bt"><b>O.W.N. YOUR NEXT</b><small>Landscape Edition · College Recruiting Standard</small></div>
        {view !== "home" && <button type="button" onClick={() => setView("home")}>Deck home</button>}
      </div>

      {view === "home" && (
        <div className="w">
          <h1 className="t">O.W.N. Your Next <span style={{ color: GOLD_INK }}>· Landscape Edition</span></h1>
          <p className="n" style={{ margin: "-2px 0 10px", fontWeight: 600, color: GOLD_INK, letterSpacing: ".04em" }}>COLLEGE SPORTS TRIVIA FOR FAMILIES</p>
          <p className="lead">90 trivia cards on how college sports really work: the levels, the money, eligibility, the recruiting calendar and the words coaches use. Every answer comes with why it matters, so a wrong answer still teaches something.</p>
          <div className="own">
            <p className="secn" style={{ marginTop: 0 }}>The O.W.N. Model · You can't own a process you don't understand</p>
            {OWN.map(([L, nm, q]) => <div key={L} className="ownr"><b className="ownL">{L}</b><span><b>{nm}</b><i>{q}</i></span></div>)}
          </div>

          <div className="sum">
            <div><div className="sumn">{knownN}</div><div className="suml">of 90 cards you know</div></div>
            <div><div className="sumn">{missedIds.length}</div><div className="suml">to review</div></div>
          </div>

          <p className="secn">1 · Pick a level</p>
          <div className="lvls">
            <button type="button" className={"chip" + (lv === 0 ? " on" : "")} onClick={() => setLv(0)}>All levels</button>
            {[1, 2, 3].map((l) => <button key={l} type="button" className={"chip" + (lv === l ? " on" : "")} onClick={() => setLv(l)}><Dots level={l} color={lv === l ? "#fff" : NAVY} />{LEVELS[l][0]}</button>)}
          </div>
          <p className="n" style={{ marginTop: 8 }}>{lv ? LEVELS[lv][1] + "." : "Rookie, Varsity and All-American cards mixed together."}</p>

          <p className="secn">2 · Pick a category</p>
          <div className="grid">
            {[1, 2, 3, 4, 5, 6].map((k) => { const [nm, col, , about] = CATS[k]; const kn = catKnown(k); return (
              <button key={k} type="button" className="tile" onClick={() => start(pool((c) => c.c === k), nm + (lv ? " · " + LEVELS[lv][0] : ""), { order: true })}>
                <div className="stripe" style={{ background: col }} /><b>{nm}</b><span>{about}</span><span style={{ marginTop: 4 }}>{kn} of 15 known</span>
                <div className="track"><div style={{ width: `${(kn / 15) * 100}%`, background: col === GOLD ? GOLD : col }} /></div>
              </button>); })}
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            <button type="button" className="btn" style={{ flex: 1, minWidth: 200 }} onClick={() => start(pool(() => true), lv ? `All categories · ${LEVELS[lv][0]}` : "Whole deck, shuffled")}>Shuffle all categories</button>
            <button type="button" className="btn gold" style={{ flex: 1, minWidth: 200 }} onClick={() => start(pool(() => true), "Quick game · first to 10", { race: true })}>Quick game: first to 10</button>
          </div>
          {missedIds.length > 0 && <button type="button" className="btn gh" style={{ width: "100%", marginTop: 8 }} onClick={() => start(missedIds, "Review the ones you missed")}>Review the ones you missed ({missedIds.length})</button>}

          <p className="secn">How to play</p>
          <p className="n">Read the question aloud and answer. Tap the card to flip it, then tap <b>Got it</b> or <b>Missed it</b>. Mix the levels: athletes take Rookie cards and parents take All-American, or swap and see who really knows more. Pass the phone around, or use the printed deck.</p>
          <p className="n">Recruiting rules change. Cards marked “Rule can change” reflect NCAA and NAIA rules for the 2026–27 school year; check your sport's current rules at ncaa.org and playnaia.org. Not affiliated with or endorsed by the NCAA or NAIA. Everything saves on this device only. Nothing is sent anywhere.</p>
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <button type="button" className="mini" onClick={() => {
              if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; }
              setKnown({}); setMissed({}); setConfirm(false);
            }}>{confirm ? "Tap again to clear your progress" : "Start the deck over"}</button>
          </div>
        </div>
      )}

      {view === "play" && card && (
        <div className="w stage">
          <div className="row"><span>{name}</span><span>{race ? `${score.got} of 10 right` : `Card ${idx + 1} of ${list.length}`}</span></div>
          <button type="button" className="cardbtn" aria-label={flipped ? `Answer: ${card.a}` : `Question: ${card.q}. Tap to see the answer.`} onClick={() => setFlipped(!flipped)}>
            <div className={"flip" + (flipped ? " on" : "")}>
              <div className="side"><Front c={card} /></div>
              <div className="side back"><Back c={card} /></div>
            </div>
          </button>
          {!flipped ? (
            <div className="ctl"><button type="button" className="btn" onClick={() => setFlipped(true)}>Show the answer</button></div>
          ) : (
            <div className="ctl">
              <button type="button" className="btn no" onClick={() => mark(false)}>Missed it</button>
              <button type="button" className="btn ok" onClick={() => mark(true)}>Got it</button>
            </div>
          )}
          <p className="help">{flipped ? "Be honest. Missed cards go in your review pile." : "Answer out loud first, then flip."}</p>
        </div>
      )}

      {view === "done" && (
        <div className="w" style={{ textAlign: "center" }}>
          <h1 className="t" style={{ marginTop: 20 }}>{race && score.got >= 10 ? "First to 10. Nice work." : "Round complete"}</h1>
          <p className="lead">{score.got} right, {score.miss} missed{race ? ` in ${score.got + score.miss} cards` : ""}.</p>
          <p className="n">You know {knownN} of 90 cards. {missedIds.length ? `${missedIds.length} in your review pile.` : "Nothing to review."}</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
            {missedIds.length > 0 && <button type="button" className="btn gold" onClick={() => start(missedIds, "Review the ones you missed")}>Review the ones you missed</button>}
            <button type="button" className="btn" onClick={() => setView("home")}>Deck home</button>
          </div>
        </div>
      )}
    </div>
  );
}
