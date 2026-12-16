import React, { useState, useEffect, useMemo, useCallback } from "react";
import CARDS from "./cards.json";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   The SMART Recruit · Conversation Engine · Parent Playbook Cards
   Web edition of the 81-card printed deck. Card text is Stack's,
   unchanged. Saves progress, saved cards and private notes on
   this device only.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", TEAL = "#1C8A78", CREAM = "#FBF8F2";
const PAPER = "#EEF1F6", LINE = "#D5DBE5", MUTE = "#5C6B82";
const STORE = "crs:parentdeck:v1";
const store = {
  get() { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(o) { try { window.localStorage.setItem(STORE, JSON.stringify(o)); return true; } catch (e) { return false; } },
};

const TYPES = {
  spark: { name: "SPARK", sub: "Icebreaker · Quick energy", color: NAVY, text: "#fff", about: "Quick questions to get you talking. One of you asks, the other answers." },
  mirror: { name: "MIRROR", sub: "Deep reflection · Identity", color: GOLD, text: INK, about: "For the parent alone. Answer honestly, in your head or in a private note." },
  playbook: { name: "PLAYBOOK", sub: "Scenario · Real-world strategy", color: TEAL, text: "#fff", about: "Real situations. Talk through what you'd do. There's rarely one right answer." },
  capstone: { name: "CAPSTONE", sub: "The family huddle", color: GOLD, text: INK, about: "Gold cards. Play these last, together. Both of you answer." },
};
const PARTS = { 1: "Your role", 2: "Honest talk", 3: "The process", 4: "Money & reality", 5: "Pressure & support", 6: "The family huddle" };
const DIRS = {
  pa: ["Parent → Athlete", "The parent reads this card to the athlete."],
  ap: ["Athlete → Parent", "Hand the card over: the athlete reads this one to the parent."],
  own: ["Reflect · On your own", "Read it to yourself. No need to say it out loud."],
  call: ["Scenario · Your call", "Read it aloud and talk through what you'd do."],
  both: ["Together · Both answer", "Read it aloud. Each of you answers, one at a time."],
};
const pad = (n) => String(n).padStart(2, "0");
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const byN = Object.fromEntries(CARDS.map((c) => [c.n, c]));

/* ---------- the card ---------- */
function Face({ c }) {
  const t = TYPES[c.t];
  const seg = { spark: 0, mirror: 1, playbook: 2, capstone: 3 }[c.t];
  return (
    <div className="face" style={{ background: CREAM }}>
      <div className="fh" style={{ background: t.color, color: t.text }}>
        <b>{t.name}</b><span>{t.sub}</span>
      </div>
      <div className="fb">
        <p className="part">{c.p === 6 ? "Gold card · Play these last" : `Part ${c.p} · ${PARTS[c.p]}`}</p>
        <span className="dir" style={{ background: c.t === "capstone" ? GOLD : c.t === "playbook" ? TEAL : NAVY, color: c.t === "capstone" ? INK : "#fff" }}>{DIRS[c.d][0]}</span>
        <p className="q">{c.q}</p>
      </div>
      <div className="ff">
        <div className="segs">{[0, 1, 2, 3].map((i) => <i key={i} style={{ background: i === seg ? t.color : "#DDD8CC" }} />)}</div>
        <div className="fmeta">
          <img src={LOGO} alt="" />
          <span><b>SMART RECRUIT CARDS</b><br />The College Recruiting Standard</span>
          <em>{pad(c.n)} / 81</em>
        </div>
      </div>
    </div>
  );
}
function Back() {
  return (
    <div className="back">
      <div className="bin">
        <img src={LOGO} alt="" />
        <p className="b1">College Recruiting Standard</p>
        <p className="b2">THE SMART RECRUIT</p>
        <p className="b3">Conversation Engine</p>
        <p className="b4">PARENT PLAYBOOK CARDS</p>
      </div>
    </div>
  );
}

/* ============================================================ */
export default function App() {
  const saved = useMemo(() => store.get(), []);
  const [played, setPlayed] = useState(saved?.played || {});
  const [starred, setStarred] = useState(saved?.starred || {});
  const [notes, setNotes] = useState(saved?.notes || {});
  const [view, setView] = useState("home");
  const [deck, setDeck] = useState([]);
  const [deckName, setDeckName] = useState("");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => { store.set({ played, starred, notes }); }, [played, starred, notes]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3000); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const playedCount = Object.keys(played).length;
  const start = (nums, name, mix = false) => {
    if (!nums.length) { setMsg("No cards here yet."); return; }
    setDeck(mix ? shuffle(nums) : nums); setDeckName(name); setIdx(0); setFlipped(false); setView("play");
  };
  const partNums = (p) => CARDS.filter((c) => c.p === p).map((c) => c.n);
  const card = view === "play" ? byN[deck[idx]] : null;

  const go = useCallback((d) => {
    const j = idx + d;
    if (j < 0) return;
    if (j >= deck.length) { setView("done"); return; }
    setIdx(j); setFlipped(false);
  }, [idx, deck.length]);
  const talked = () => { if (card) setPlayed((p) => ({ ...p, [card.n]: true })); go(1); };

  useEffect(() => {
    if (view !== "play") return;
    const h = (e) => {
      if (e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!flipped) setFlipped(true); else talked(); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const noteList = Object.entries(notes).filter(([, v]) => v.trim()).map(([n, v]) => [byN[n], v]);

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
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.1em;color:#86671C;margin:24px 0 8px;text-transform:uppercase;}
        .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;}
        .tile{text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:4px;padding:13px 14px;cursor:pointer;color:${INK};}
        .tile:hover{border-color:${GOLD};} .tile:focus-visible,.btn:focus-visible,.mini:focus-visible,.cardbtn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .tile b{display:block;font-size:14.5px;margin-bottom:3px;} .tile span{font-size:12px;color:${MUTE};}
        .track{height:5px;background:#E4E8EF;border-radius:3px;overflow:hidden;margin-top:9px;} .track>div{height:100%;background:${GOLD};}
        .types{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;}
        .ty{background:#fff;border:1px solid ${LINE};border-radius:4px;overflow:hidden;text-align:left;font-family:inherit;padding:0;cursor:pointer;color:${INK};}
        .ty .h{padding:7px 11px;font-size:12px;font-weight:700;letter-spacing:.06em;} .ty p{margin:0;padding:9px 11px 11px;font-size:12px;line-height:1.45;color:${MUTE};}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn.gold{background:${GOLD};color:${INK};} .btn.gh{background:#fff;color:${INK};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:12px;padding:7px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${MUTE};cursor:pointer;}
        .stage{display:flex;flex-direction:column;align-items:center;padding-top:6px;}
        .cardbtn{all:unset;cursor:pointer;display:block;width:min(340px,86vw);aspect-ratio:2.5/3.5;perspective:1400px;}
        .flip{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.2,.7,.2,1);transform-style:preserve-3d;}
        .flip.on{transform:rotateY(180deg);}
        .side{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(11,20,32,.22);}
        .side.front{transform:rotateY(180deg);}
        .face{height:100%;display:flex;flex-direction:column;}
        .fh{padding:12px 16px;display:flex;align-items:baseline;gap:8px;} .fh b{font-size:17px;letter-spacing:.04em;} .fh span{font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;}
        .fb{flex:1;display:flex;flex-direction:column;align-items:center;padding:16px 20px 8px;text-align:center;}
        .part{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#6B7280;margin:0 0 8px;}
        .dir{font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:4px 11px;border-radius:12px;}
        .q{flex:1;display:flex;align-items:center;font-size:clamp(17px,5.2vw,21px);line-height:1.32;font-weight:700;margin:12px 0 0;color:${INK};}
        .ff{padding:0 16px 13px;} .segs{display:flex;gap:4px;margin-bottom:9px;} .segs i{flex:1;height:3px;border-radius:2px;}
        .fmeta{display:flex;align-items:center;gap:7px;font-size:8px;line-height:1.3;color:#6B7280;letter-spacing:.04em;} .fmeta img{width:16px;} .fmeta b{color:${INK};font-size:8.5px;} .fmeta span{flex:1;} .fmeta em{font-style:normal;font-weight:700;font-size:10px;color:${INK};}
        .back{height:100%;background:${NAVY};padding:16px;display:flex;} .bin{flex:1;border:1.5px solid ${GOLD};border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;}
        .bin img{width:30%;margin-bottom:12px;} .bin p{margin:0;} .b1{font-family:'IBM Plex Serif',Georgia,serif;color:#fff;font-size:17px;font-weight:700;} .b2{color:${GOLD};font-size:11px;font-weight:700;letter-spacing:.12em;margin-top:12px!important;} .b3{color:#A9B8CE;font-size:10.5px;font-style:italic;} .b4{color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.1em;margin-top:6px!important;}
        .help{font-size:13px;color:${MUTE};text-align:center;margin:14px 0 4px;max-width:360px;line-height:1.5;min-height:20px;}
        .ctl{display:flex;gap:8px;margin-top:10px;width:min(340px,86vw);} .ctl>*{flex:1;}
        .row{display:flex;justify-content:space-between;align-items:center;width:min(340px,86vw);margin-bottom:12px;font-size:12px;color:${MUTE};}
        .ta{width:min(340px,86vw);font-family:inherit;font-size:14px;line-height:1.5;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;min-height:80px;resize:vertical;margin-top:12px;}
        .ta:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .star{background:none;border:none;font-size:20px;cursor:pointer;color:${GOLD};padding:0 2px;line-height:1;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:22px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;}
        .note{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;padding:11px 13px;margin-bottom:8px;}
        @media (prefers-reduced-motion: reduce){.flip{transition:none;}}
      `}</style>

      <div className="bar">
        <img src={LOGO} alt="" />
        <div className="bt"><b>THE SMART RECRUIT</b><small>Parent Playbook Cards</small></div>
        {view !== "home" && <button type="button" onClick={() => setView("home")}>All decks</button>}
      </div>

      {/* ================= HOME ================= */}
      {view === "home" && (
        <div className="w">
          <h1 className="t">The Conversation Engine</h1>
          <p className="lead">81 cards to help parents and athletes talk about recruiting honestly: your roles, the hard truths, the process, the money and the pressure. Play a few at dinner, in the car, or on the way home from a game.</p>
          <p className="n">{playedCount} of 81 cards played{Object.keys(starred).length ? ` · ${Object.keys(starred).length} saved for later` : ""}</p>

          <p className="secn">Play by part</p>
          <div className="grid">
            {[1, 2, 3, 4, 5].map((p) => {
              const ns = partNums(p); const done = ns.filter((n) => played[n]).length;
              return (
                <button key={p} type="button" className="tile" onClick={() => start(ns, `Part ${p} · ${PARTS[p]}`)}>
                  <b>Part {p} · {PARTS[p]}</b><span>{done} of {ns.length} played</span>
                  <div className="track"><div style={{ width: `${(done / ns.length) * 100}%` }} /></div>
                </button>
              );
            })}
            <button type="button" className="tile" style={{ borderColor: GOLD, background: "#FBF6E6" }} onClick={() => start(partNums(6), "The family huddle")}>
              <b>Gold cards · The family huddle</b><span>Play these last, together. {partNums(6).filter((n) => played[n]).length} of 6 played</span>
              <div className="track"><div style={{ width: `${(partNums(6).filter((n) => played[n]).length / 6) * 100}%` }} /></div>
            </button>
          </div>

          <p className="secn">Or pick a card type</p>
          <div className="types">
            {Object.entries(TYPES).filter(([k]) => k !== "capstone").map(([k, t]) => (
              <button key={k} type="button" className="ty" onClick={() => start(CARDS.filter((c) => c.t === k).map((c) => c.n), `${t.name[0] + t.name.slice(1).toLowerCase()} cards`, true)}>
                <div className="h" style={{ background: t.color, color: t.text }}>{t.name}</div>
                <p>{t.about}</p>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
            <button type="button" className="btn" style={{ flex: 1, minWidth: 200 }} onClick={() => start(CARDS.filter((c) => c.p !== 6).map((c) => c.n), "Shuffled deck", true)}>Shuffle the whole deck</button>
            <button type="button" className="btn gh" style={{ flex: 1, minWidth: 200 }} onClick={() => start(shuffle(CARDS.filter((c) => c.p !== 6 && !played[c.n]).map((c) => c.n)).slice(0, 5), "Five you haven't played")}>Quick five: cards you haven't played</button>
          </div>
          {Object.keys(starred).length > 0 && <button type="button" className="btn gh" style={{ width: "100%", marginTop: 8 }} onClick={() => start(Object.keys(starred).map(Number).sort((a, b) => a - b), "Saved for later")}>Saved for later ({Object.keys(starred).length})</button>}

          <p className="secn">How to play</p>
          <p className="n">Tap the card to flip it. The label under the card tells you who reads it: the parent to the athlete, the athlete to the parent, a parent alone, or both of you. Listen more than you talk, and don't fix every answer. When you've talked a card through, tap "We talked about it" to move on.</p>
          <p className="n">Mirror cards are for parents alone. You can write a private note on them; notes stay on this device.</p>

          {noteList.length > 0 && <>
            <p className="secn">Your reflections</p>
            {noteList.map(([c, v]) => <div key={c.n} className="note"><p className="n" style={{ margin: "0 0 4px", color: INK, fontWeight: 600 }}>{pad(c.n)} · {c.q}</p><p className="n" style={{ margin: 0, whiteSpace: "pre-wrap" }}>{v}</p></div>)}
          </>}

          <div style={{ marginTop: 24, textAlign: "center" }}>
            <button type="button" className="mini" onClick={() => {
              if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; }
              setPlayed({}); setStarred({}); setNotes({}); setConfirm(false); setMsg("Progress, saved cards and notes cleared.");
            }}>{confirm ? "Tap again to clear progress and notes" : "Start over"}</button>
          </div>
        </div>
      )}

      {/* ================= PLAY ================= */}
      {view === "play" && card && (
        <div className="w stage">
          <div className="row">
            <span>{deckName} · {idx + 1} of {deck.length}</span>
            <button type="button" className="star" aria-label={starred[card.n] ? "Remove from saved" : "Save for later"} aria-pressed={!!starred[card.n]}
              onClick={() => setStarred((s) => { const x = { ...s }; if (x[card.n]) delete x[card.n]; else x[card.n] = true; return x; })}>{starred[card.n] ? "★" : "☆"}</button>
          </div>
          <button type="button" className="cardbtn" aria-label={flipped ? card.q : "Flip the card"} onClick={() => setFlipped((f) => !f)}>
            <div className={"flip" + (flipped ? " on" : "")}>
              <div className="side"><Back /></div>
              <div className="side front"><Face c={card} /></div>
            </div>
          </button>
          <p className="help">{flipped ? DIRS[card.d][1] : "Tap the card to flip it."}{flipped && played[card.n] ? " You've played this one before." : ""}</p>
          {flipped && card.t === "mirror" && (
            <textarea className="ta" aria-label="Private note" placeholder="Private note (optional). Saved only on this device."
              value={notes[card.n] || ""} onChange={(e) => setNotes((n) => ({ ...n, [card.n]: e.target.value }))} />
          )}
          <div className="ctl">
            {!flipped ? <button type="button" className={"btn" + (card.t === "capstone" ? " gold" : "")} onClick={() => setFlipped(true)}>Flip</button>
              : <button type="button" className={"btn" + (card.t === "capstone" ? " gold" : "")} onClick={talked}>{card.t === "mirror" ? "Done reflecting" : "We talked about it"}</button>}
          </div>
          <div className="ctl">
            <button type="button" className="btn gh" disabled={idx === 0} onClick={() => go(-1)} style={idx === 0 ? { opacity: .45 } : null}>← Back</button>
            <button type="button" className="btn gh" onClick={() => go(1)}>Skip →</button>
          </div>
        </div>
      )}

      {/* ================= DONE ================= */}
      {view === "done" && (
        <div className="w" style={{ textAlign: "center" }}>
          <img src={LOGO} alt="" style={{ width: 70, marginTop: 10 }} />
          <h1 className="t" style={{ marginTop: 12 }}>That's the end of {deckName.toLowerCase().startsWith("part") ? deckName.replace(/ · .*/, "") : "this deck"}</h1>
          <p className="lead">Pick one thing you heard that surprised you, and say it back to each other.</p>
          <p className="n">{playedCount} of 81 cards played overall.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 340, margin: "0 auto" }}>
            {(() => {
              const nextPart = [1, 2, 3, 4, 5].find((p) => partNums(p).some((n) => !played[n]));
              return nextPart ? <button type="button" className="btn" onClick={() => start(partNums(nextPart), `Part ${nextPart} · ${PARTS[nextPart]}`)}>Next: Part {nextPart} · {PARTS[nextPart]}</button>
                : <button type="button" className="btn gold" onClick={() => start(partNums(6), "The family huddle")}>Finish with the family huddle</button>;
            })()}
            <button type="button" className="btn gh" onClick={() => setView("home")}>All decks</button>
          </div>
        </div>
      )}

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
