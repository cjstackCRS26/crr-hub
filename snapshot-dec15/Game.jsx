import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import TRIVIA from "./trivia.json";
import { TERMS, TCATS } from "./terms.js";
import LOGO from "./logo.png";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   O.W.N. Your Next · Game Night: a college recruiting party game.
   Tilt & Guess: phone on your forehead, your team gives clues, tilt down for correct, up to pass.
   Quick-Fire Trivia: the Landscape Edition questions against the clock.
   Every round ends with a recap that teaches what each card means.
   Saves on this device only. Nothing is sent anywhere.
   ============================================================ */

const NAVY = "#14233F", INK = "#0B1420", GOLD = "#C9A227", GOLD_LT = "#E9C964", CREAM = "#FBF8F2";
const PAPER = "#EEF1F6", LINE = "#D5DBE5", MUTE = "#5C6B82", GOLD_INK = "#86671C", GREEN = "#1F7A4D", ORANGE = "#B5652B";
const STORE = "crs:gamenight:v1";
const QCATS = {
  1: ["Levels of Play", "#14233F"], 2: ["The Money", "#2E6B4F"], 3: ["Eligibility & Academics", "#2F5D8C"],
  4: ["The Recruiting Calendar", "#8C3A3A"], 5: ["Recruiting Talk", "#B5652B"], 6: ["Myth or Fact", "#8A6A10"],
};
const LEVELS = { 1: "Rookie", 2: "Varsity", 3: "All-American" };
const TERM_LIST = TERMS.map((t, i) => ({ ...t, id: "t" + i }));
const QUIZ_LIST = TRIVIA.map((q) => ({ ...q, id: "q" + q.id }));

const load = () => { try { return JSON.parse(window.localStorage.getItem(STORE) || "null"); } catch (e) { return null; } };
const save = (o) => { try { window.localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} };
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/* ---------- sound and buzz ---------- */
let AC = null;
function tone(freqs, dur = 0.12, type = "sine", vol = 0.18) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    let t = AC.currentTime;
    freqs.forEach((f) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur); t += dur * 0.85;
    });
  } catch (e) {}
}
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const SFX = {
  good: (on) => { on && tone([660, 880, 1175], 0.11, "triangle"); buzz(60); },
  pass: (on) => { on && tone([330, 247], 0.14, "sine"); buzz([30, 40, 30]); },
  tick: (on) => { on && tone([880], 0.06, "square", 0.06); },
  go: (on) => { on && tone([523, 784], 0.12, "triangle"); },
  end: (on) => { on && tone([392, 330, 262], 0.22, "sawtooth", 0.12); buzz([200, 80, 200]); },
};

/* ---------- tilt: the z axis points out of the screen, so it works held sideways or upright ---------- */
function useTilt(active, swap, onTilt) {
  const armed = useRef(false), cb = useRef(onTilt);
  cb.current = onTilt;
  useEffect(() => {
    if (!active) return;
    armed.current = false;
    const flip = (isIOS() ? -1 : 1) * (swap ? -1 : 1);
    const h = (e) => {
      const a = e.accelerationIncludingGravity; if (!a || a.z == null) return;
      const z = a.z * flip; // + = screen toward the ceiling, - = screen toward the floor
      if (Math.abs(z) < 3.5) { armed.current = true; return; }
      if (!armed.current) return;
      if (z < -6.5) { armed.current = false; cb.current("good"); }
      else if (z > 6.5) { armed.current = false; cb.current("pass"); }
    };
    window.addEventListener("devicemotion", h);
    return () => window.removeEventListener("devicemotion", h);
  }, [active, swap]);
}
async function askMotion() {
  try {
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
      return (await DeviceMotionEvent.requestPermission()) === "granted";
    }
  } catch (e) { return false; }
  return true;
}
function useWakeLock(on) {
  useEffect(() => {
    if (!on || !("wakeLock" in navigator)) return;
    let lock = null, dead = false;
    navigator.wakeLock.request("screen").then((l) => { if (dead) l.release(); else lock = l; }).catch(() => {});
    return () => { dead = true; lock && lock.release().catch(() => {}); };
  }, [on]);
}

/* ---------- small parts ---------- */
const Chip = ({ on, onClick, children, color }) => (
  <button type="button" className={"chip" + (on ? " on" : "")} onClick={onClick} style={on && color ? { background: color, borderColor: color } : null}>{children}</button>
);
function Picker({ cats, catSet, setCats, levels, setLevels, pool }) {
  return (
    <>
      <p className="secn">Categories</p>
      <div className="chips">
        {Object.entries(cats).map(([k, [n, col]]) => <Chip key={k} color={col} on={catSet.includes(+k)} onClick={() => setCats(catSet.includes(+k) ? catSet.filter((x) => x !== +k) : [...catSet, +k])}>{n}</Chip>)}
      </div>
      <p className="secn">Levels</p>
      <div className="chips">
        {[1, 2, 3].map((l) => <Chip key={l} on={levels.includes(l)} onClick={() => setLevels(levels.includes(l) ? levels.filter((x) => x !== l) : [...levels, l])}>{"●".repeat(l)} {LEVELS[l]}</Chip>)}
      </div>
      <p className="hint">{pool} card{pool === 1 ? "" : "s"} in play.</p>
    </>
  );
}
function TurnBar({ teams, turn }) {
  if (teams.length < 2) return null;
  return <p className="turn">Up now: <b>{teams[turn % teams.length].name}</b></p>;
}

/* ============================================================ */
export default function App() {
  const saved = useMemo(load, []);
  const [screen, setScreen] = useState("home");
  const [teams, setTeams] = useState(saved?.teams || [{ name: "Team 1", score: 0 }, { name: "Team 2", score: 0 }]);
  const [turn, setTurn] = useState(saved?.turn || 0);
  const [sound, setSound] = useState(saved?.sound ?? true);
  const [swap, setSwap] = useState(!!saved?.swap);
  const [secs, setSecs] = useState(saved?.secs || 60);
  const [tCats, setTCats] = useState(saved?.tCats || [1, 2, 3, 4, 5]);
  const [tLv, setTLv] = useState(saved?.tLv || [1, 2]);
  const [qCats, setQCats] = useState(saved?.qCats || [1, 2, 3, 4, 5, 6]);
  const [qLv, setQLv] = useState(saved?.qLv || [1, 2, 3]);
  const [seen, setSeen] = useState(saved?.seen || []);
  const [round, setRound] = useState(null); // { mode, deck, i, log: [{card, r}], left }
  useEffect(() => save({ teams, turn, sound, swap, secs, tCats, tLv, qCats, qLv, seen }), [teams, turn, sound, swap, secs, tCats, tLv, qCats, qLv, seen]);
  useEffect(() => { window.scrollTo(0, 0); }, [screen]);

  const tPool = TERM_LIST.filter((t) => tCats.includes(t.c) && tLv.includes(t.l));
  const qPool = QUIZ_LIST.filter((q) => qCats.includes(q.c) && qLv.includes(q.l));

  const deckFrom = (pool) => {
    const fresh = pool.filter((x) => !seen.includes(x.id));
    if (fresh.length >= Math.min(12, pool.length)) return shuffle(fresh).concat(shuffle(pool.filter((x) => seen.includes(x.id))));
    setSeen((s) => s.filter((id) => !pool.some((x) => x.id === id)));
    return shuffle(pool);
  };
  const start = async (mode) => {
    if (mode === "tilt") await askMotion();
    tone([1], 0.01, "sine", 0.0001); // unlock audio on this tap
    setRound({ mode, deck: deckFrom(mode === "tilt" ? tPool : qPool), i: 0, log: [], left: secs, phase: mode === "tilt" ? "ready" : "play" });
    setScreen(mode === "tilt" ? "tilt" : "quiz");
  };
  const finish = (log) => {
    const pts = log.filter((x) => x.r === "good").length;
    if (teams.length) setTeams((ts) => ts.map((t, i) => i === turn % ts.length ? { ...t, score: t.score + pts } : t));
    setSeen((s) => [...new Set([...s, ...log.map((x) => x.card.id)])]);
    setRound((r) => ({ ...r, log, phase: "recap" }));
    setScreen("recap");
  };
  const nextTurn = () => { setTurn((t) => t + 1); setScreen("home"); setRound(null); };

  return (
    <div className="gn">
      <style>{CSS}</style>
      {screen === "home" && <Home {...{ teams, setTeams, turn, setTurn, setScreen, sound, setSound }} />}
      {screen === "tiltSetup" && (
        <Setup title="Tilt & Guess" back={() => setScreen("home")} onStart={() => start("tilt")} disabled={!tPool.length} teams={teams} turn={turn}
          lead="One player holds the phone on their forehead, screen facing out. Everyone else gives clues without saying the word. Tilt down when you get it, up to pass.">
          <Picker cats={TCATS} catSet={tCats} setCats={setTCats} levels={tLv} setLevels={setTLv} pool={tPool.length} />
          <p className="secn">Round length</p>
          <div className="chips">{[45, 60, 90].map((s) => <Chip key={s} on={secs === s} onClick={() => setSecs(s)}>{s} seconds</Chip>)}</div>
          <details className="card"><summary>Tilt settings</summary>
            <p className="hint" style={{ marginTop: 8 }}>If tilting down counts as a pass on your phone, flip it here. You can always tap instead: right side for correct, left side to pass.</p>
            <label className="tog"><input type="checkbox" checked={swap} onChange={(e) => setSwap(e.target.checked)} /> Swap tilt directions</label>
          </details>
        </Setup>
      )}
      {screen === "quizSetup" && (
        <Setup title="Quick-Fire Trivia" back={() => setScreen("home")} onStart={() => start("quiz")} disabled={!qPool.length} teams={teams} turn={turn}
          lead="A reader asks each question out loud. The team answering calls it, the reader flips the card and taps Got it or Missed. Answer as many as you can before time runs out.">
          <Picker cats={QCATS} catSet={qCats} setCats={setQCats} levels={qLv} setLevels={setQLv} pool={qPool.length} />
          <p className="secn">Round length</p>
          <div className="chips">{[60, 90, 120].map((s) => <Chip key={s} on={secs === s} onClick={() => setSecs(s)}>{s} seconds</Chip>)}</div>
        </Setup>
      )}
      {screen === "tilt" && round && <TiltPlay round={round} setRound={setRound} sound={sound} swap={swap} finish={finish} quit={() => { setRound(null); setScreen("tiltSetup"); }} />}
      {screen === "quiz" && round && <QuizPlay round={round} setRound={setRound} sound={sound} finish={finish} quit={() => { setRound(null); setScreen("quizSetup"); }} team={teams.length > 1 ? teams[turn % teams.length].name : ""} />}
      {screen === "recap" && round && <Recap round={round} teams={teams} turn={turn} again={() => { setRound(null); setScreen(round.mode === "tilt" ? "tiltSetup" : "quizSetup"); }} nextTurn={nextTurn} />}
      {screen === "how" && <How back={() => setScreen("home")} />}
    </div>
  );
}

/* ---------- home ---------- */
function Home({ teams, setTeams, turn, setTurn, setScreen, sound, setSound }) {
  const [edit, setEdit] = useState(false);
  const lead = teams.length > 1 ? [...teams].sort((a, b) => b.score - a.score)[0] : null;
  return (
    <div>
      <div className="hero">
        <img src={LOGO} alt="" />
        <p className="mk">O.W.N. YOUR NEXT</p>
        <h1>Game Night</h1>
        <p className="sub">The college recruiting party game</p>
      </div>
      <div className="w">
        <button type="button" className="mode" onClick={() => setScreen("tiltSetup")}>
          <span className="mi">⤵</span><span><b>Tilt &amp; Guess</b><small>Phone on your forehead. Your team gives clues. Tilt down for correct, up to pass.</small></span>
        </button>
        <button type="button" className="mode" onClick={() => setScreen("quizSetup")}>
          <span className="mi">?</span><span><b>Quick-Fire Trivia</b><small>90 questions on levels, money, eligibility, the calendar and recruiting talk. Beat the clock.</small></span>
        </button>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <p className="secn" style={{ margin: 0 }}>Scoreboard</p>
            <button type="button" className="mini" onClick={() => setEdit(!edit)}>{edit ? "Done" : "Edit teams"}</button>
          </div>
          {teams.map((t, i) => (
            <div key={i} className={"srow" + (teams.length > 1 && i === turn % teams.length ? " up" : "")}>
              {edit ? <input className="inp" aria-label={`Team ${i + 1} name`} value={t.name} onChange={(e) => setTeams(teams.map((x, j) => j === i ? { ...x, name: e.target.value.slice(0, 24) } : x))} />
                : <span>{t.name}{teams.length > 1 && i === turn % teams.length && <em> · up next</em>}</span>}
              {edit ? <button type="button" className="mini" disabled={teams.length < 2} onClick={() => { setTeams(teams.filter((_, j) => j !== i)); setTurn(0); }}>Remove</button> : <b>{t.score}</b>}
            </div>
          ))}
          {edit && <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <button type="button" className="mini" disabled={teams.length >= 6} onClick={() => setTeams([...teams, { name: `Team ${teams.length + 1}`, score: 0 }])}>Add a team</button>
            <button type="button" className="mini" onClick={() => { setTeams(teams.map((t) => ({ ...t, score: 0 }))); setTurn(0); }}>Reset scores</button>
          </div>}
          {!edit && lead && lead.score > 0 && <p className="hint" style={{ margin: "8px 0 0" }}>{teams.filter((t) => t.score === lead.score).length > 1 ? "It's tied at the top." : `${lead.name} leads.`} Each correct card is a point.</p>}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className="btn gh" style={{ flex: 1 }} onClick={() => setScreen("how")}>How to play</button>
          <button type="button" className="btn gh" style={{ flex: 1 }} onClick={() => setSound(!sound)}>{sound ? "Sound on" : "Sound off"}</button>
        </div>
        <p className="foot">Every round ends with a recap of what each card means, so the whole table learns the language of recruiting. Scores save on this device only. Nothing is sent anywhere.</p>
        <p className="foot">© College Recruiting Standard · Rules as of December 2026</p>
      </div>
    </div>
  );
}

function Setup({ title, lead, back, onStart, disabled, children, teams, turn }) {
  return (
    <div className="w" style={{ paddingTop: 18 }}>
      <button type="button" className="mini" onClick={back}>← Game Night</button>
      <h2 className="t">{title}</h2>
      <p className="lead">{lead}</p>
      {children}
      <TurnBar teams={teams} turn={turn} />
      <button type="button" className="btn big" disabled={disabled} onClick={onStart}>Start the round</button>
    </div>
  );
}

/* ---------- Tilt & Guess ---------- */
function TiltPlay({ round, setRound, sound, swap, finish, quit }) {
  const [count, setCount] = useState(3);
  const [flash, setFlash] = useState(null);
  const logRef = useRef(round.log);
  const phase = round.phase;
  const card = round.deck[round.i % round.deck.length];
  useWakeLock(true);
  useEffect(() => { try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} return () => { try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {} }; }, []);

  // ready countdown
  useEffect(() => {
    if (phase !== "ready") return;
    if (count === 0) { SFX.go(sound); setRound((r) => ({ ...r, phase: "play" })); return; }
    const t = setTimeout(() => { SFX.tick(sound); setCount((c) => c - 1); }, 1000);
    return () => clearTimeout(t);
  }, [phase, count]);
  // clock
  useEffect(() => {
    if (phase !== "play") return;
    if (round.left <= 0) { SFX.end(sound); finish(logRef.current); return; }
    const t = setTimeout(() => { if (round.left <= 6) SFX.tick(sound); setRound((r) => ({ ...r, left: r.left - 1 })); }, 1000);
    return () => clearTimeout(t);
  }, [phase, round.left]);

  const act = useCallback((r) => {
    if (phase !== "play" || flash) return;
    SFX[r](sound);
    logRef.current = [...logRef.current, { card, r }];
    setFlash(r);
    setTimeout(() => { setFlash(null); setRound((x) => ({ ...x, i: x.i + 1, log: logRef.current })); }, 650);
  }, [phase, flash, card, sound]);
  useTilt(phase === "play", swap, act);
  useEffect(() => {
    const k = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") act("good"); if (e.key === "ArrowUp" || e.key === "ArrowLeft") act("pass"); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [act]);

  const col = TCATS[card?.c]?.[1] || NAVY;
  const fs = card ? Math.max(34, Math.min(84, Math.floor(820 / Math.max(6, card.t.length)))) : 60;
  return (
    <div className="play" style={{ background: flash === "good" ? GREEN : flash === "pass" ? ORANGE : col }}>
      <div className="ptop">
        <button type="button" className="pq" onClick={quit}>✕</button>
        {phase === "play" && <span className={"clock" + (round.left <= 10 ? " low" : "")}>{round.left}</span>}
        <span className="pscore">✓ {logRef.current.filter((x) => x.r === "good").length}</span>
      </div>
      {phase === "ready" ? (
        <div className="pmid"><p className="pin">Put the phone on your forehead,<br />screen facing out</p><p className="pcount">{count || "Go!"}</p></div>
      ) : flash ? (
        <div className="pmid"><p className="pflash">{flash === "good" ? "Correct!" : "Pass"}</p></div>
      ) : (
        <div className="pmid">
          <p className="pcat">{TCATS[card.c][0].toUpperCase()} · {LEVELS[card.l].toUpperCase()}</p>
          <p className="pterm" style={{ fontSize: fs }}>{card.t}</p>
        </div>
      )}
      {phase === "play" && !flash && <>
        <button type="button" className="tz tzl" aria-label="Pass" onClick={() => act("pass")}><span>Pass</span></button>
        <button type="button" className="tz tzr" aria-label="Correct" onClick={() => act("good")}><span>Correct</span></button>
      </>}
    </div>
  );
}

/* ---------- Quick-Fire Trivia ---------- */
function QuizPlay({ round, setRound, sound, finish, quit, team }) {
  const [shown, setShown] = useState(false);
  const logRef = useRef(round.log);
  const q = round.deck[round.i % round.deck.length];
  useWakeLock(true);
  useEffect(() => {
    if (round.left <= 0) { SFX.end(sound); finish(logRef.current); return; }
    const t = setTimeout(() => { if (round.left <= 6) SFX.tick(sound); setRound((r) => ({ ...r, left: r.left - 1 })); }, 1000);
    return () => clearTimeout(t);
  }, [round.left]);
  const mark = (r) => {
    SFX[r === "good" ? "good" : "pass"](sound);
    logRef.current = [...logRef.current, { card: q, r }];
    setShown(false); setRound((x) => ({ ...x, i: x.i + 1, log: logRef.current }));
  };
  const [name, col] = QCATS[q.c];
  return (
    <div className="w" style={{ paddingTop: 14 }}>
      <div className="qtop">
        <button type="button" className="mini" onClick={quit}>End</button>
        <span className={"qclock" + (round.left <= 10 ? " low" : "")}>{round.left}s</span>
        <span className="hint" style={{ margin: 0 }}>{team ? team + " · " : ""}✓ {logRef.current.filter((x) => x.r === "good").length}</span>
      </div>
      <div className="qcard" style={{ borderTopColor: col }}>
        <p className="pcat" style={{ color: col }}>{name.toUpperCase()} · {LEVELS[q.l].toUpperCase()}</p>
        <p className="qq">{q.q}</p>
        {shown ? <div className="qa">
          <p className="qans">{q.a}</p>
          <p className="qwhy"><b>Why it matters:</b> {q.w}</p>
          {q.chg && <p className="hint">Rules on this one change often. Check the current rule for your sport.</p>}
        </div> : <button type="button" className="btn big" onClick={() => setShown(true)}>Show the answer</button>}
      </div>
      {shown && <div style={{ display: "flex", gap: 10 }}>
        <button type="button" className="btn big" style={{ flex: 1, background: ORANGE, borderColor: ORANGE }} onClick={() => mark("pass")}>Missed</button>
        <button type="button" className="btn big" style={{ flex: 1, background: GREEN, borderColor: GREEN }} onClick={() => mark("good")}>Got it</button>
      </div>}
      {!shown && <button type="button" className="mini" style={{ marginTop: 4 }} onClick={() => mark("skip")}>Skip this one</button>}
    </div>
  );
}

/* ---------- recap ---------- */
function Recap({ round, teams, turn, again, nextTurn }) {
  const got = round.log.filter((x) => x.r === "good");
  const missed = round.log.filter((x) => x.r !== "good");
  const tilt = round.mode === "tilt";
  const team = teams.length > 1 ? teams[turn % teams.length] : null;
  const nextUp = teams.length > 1 ? teams[(turn + 1) % teams.length] : null;
  const row = (x, i) => {
    const c = x.card;
    const col = (tilt ? TCATS : QCATS)[c.c][1];
    return (
      <div key={i} className="rrow" style={{ borderLeftColor: x.r === "good" ? GREEN : ORANGE }}>
        <p className="rt">{tilt ? c.t : c.q}</p>
        <p className="rd">{tilt ? c.d : <><b>{c.a}</b> {c.w}</>}</p>
        <p className="rc" style={{ color: col }}>{(tilt ? TCATS : QCATS)[c.c][0]}{x.r === "skip" ? " · skipped" : ""}</p>
      </div>
    );
  };
  return (
    <div className="w" style={{ paddingTop: 22 }}>
      <p className="mk2">{team ? team.name.toUpperCase() : "ROUND OVER"}</p>
      <h2 className="t" style={{ fontSize: 44, margin: "0 0 2px" }}>{got.length} <span style={{ fontSize: 20, color: MUTE }}>correct</span></h2>
      <p className="lead">{got.length >= 8 ? "That's a team that knows the language of recruiting." : got.length >= 4 ? "Solid round. Read the passes below so they stick." : "Every card below is worth knowing. Read them out loud together."}</p>
      {missed.length > 0 && <><p className="secn">{tilt ? "Passed: what they mean" : "Missed: the answers"}</p>{missed.map(row)}</>}
      {got.length > 0 && <><p className="secn">Got it</p>{got.map(row)}</>}
      {!round.log.length && <p className="n">No cards this round.</p>}
      {nextUp ? <button type="button" className="btn big" onClick={nextTurn}>Next up: {nextUp.name}</button> : <button type="button" className="btn big" onClick={nextTurn}>Back to Game Night</button>}
      <button type="button" className="btn gh" style={{ width: "100%", marginTop: 8 }} onClick={again}>Change cards or settings</button>
    </div>
  );
}

function How({ back }) {
  return (
    <div className="w" style={{ paddingTop: 18 }}>
      <button type="button" className="mini" onClick={back}>← Game Night</button>
      <h2 className="t">How to play</h2>
      <p className="secn">Tilt &amp; Guess</p>
      <ol className="how">
        <li>Pick categories and levels. Start with Rookie and Varsity for a family night.</li>
        <li>The guesser taps Start, then holds the phone on their forehead, screen facing out. Sideways works best.</li>
        <li>Everyone else gives clues without saying the word on the screen. Describe it, act it out, give an example.</li>
        <li><b>Tilt the screen down</b> when you guess it. <b>Tilt it up</b> to pass. Or tap the right side for correct, the left side to pass.</li>
        <li>When time's up, read the recap together: every card comes with what it means.</li>
      </ol>
      <p className="hint">On iPhone, allow motion access when asked. If tilting feels backward, flip it in Tilt settings.</p>
      <p className="secn">Quick-Fire Trivia</p>
      <ol className="how">
        <li>One person reads; the team that's up answers.</li>
        <li>Read the question out loud, take an answer, tap Show the answer.</li>
        <li>Tap Got it or Missed. Keep going until the clock runs out.</li>
      </ol>
      <p className="secn">Teams</p>
      <p className="n">Add up to six teams on the scoreboard. Each correct card is a point, and turns rotate automatically. Play solo by removing all but one team.</p>
      <p className="secn">Levels</p>
      <p className="n"><b>● Rookie:</b> what every family should know. <b>●● Varsity:</b> how the system actually works. <b>●●● All-American:</b> the details most people get wrong.</p>
      <p className="hint" style={{ marginTop: 14 }}>Recruiting rules change. Cards reflect NCAA and NAIA rules as of December 2026. Check the current rules for your sport before you act on any of them.</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@600;700&display=swap');
*{box-sizing:border-box}
html,body{margin:0;background:${PAPER};}
.gn{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;color:${INK};min-height:100vh;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;}
.w{max-width:560px;margin:0 auto;padding:0 16px 48px;}
.hero{background:radial-gradient(circle at 50% 30%,#1F355C 0,${NAVY} 70%);color:#fff;text-align:center;padding:26px 16px 30px;border-bottom:4px solid ${GOLD};margin-bottom:18px;}
.hero img{width:58px;height:auto;display:block;margin:0 auto 8px;}
.mk{font-weight:700;letter-spacing:.2em;font-size:12px;color:${GOLD_LT};margin:0;}
.hero h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:44px;line-height:1;margin:6px 0 6px;}
.sub{margin:0;color:#C9D3E2;font-size:15px;}
.mode{display:flex;gap:14px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid ${LINE};border-left:4px solid ${GOLD};border-radius:10px;padding:16px;margin:0 0 12px;cursor:pointer;font-family:inherit;color:${INK};}
.mode:active{transform:scale(.99);}
.mode b{display:block;font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;margin-bottom:3px;}
.mode small{display:block;font-size:13.5px;color:${MUTE};line-height:1.4;}
.mi{flex:0 0 52px;height:52px;border-radius:50%;background:${NAVY};color:${GOLD_LT};display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;}
.card{background:#fff;border:1px solid ${LINE};border-radius:10px;padding:14px;margin:0 0 12px;}
.card summary{cursor:pointer;font-size:13.5px;font-weight:600;color:${NAVY};}
.secn{font-size:11px;font-weight:700;letter-spacing:.1em;color:${GOLD_INK};margin:20px 0 8px;text-transform:uppercase;}
.srow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 10px;border-radius:6px;font-size:15px;}
.srow.up{background:#FBF4DF;}
.srow em{font-style:normal;color:${GOLD_INK};font-size:12.5px;}
.srow b{font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;}
.inp{flex:1;font-family:inherit;font-size:15px;padding:8px 10px;border:1px solid ${LINE};border-radius:6px;}
.btn{font-family:inherit;font-size:15px;font-weight:600;background:${NAVY};color:#fff;border:1px solid ${NAVY};border-radius:8px;padding:12px 14px;cursor:pointer;}
.btn:disabled{opacity:.45;cursor:default;}
.btn.big{width:100%;font-size:17px;padding:15px;margin-top:10px;}
.btn.gh{background:#fff;color:${NAVY};border-color:${LINE};}
.mini{font-family:inherit;font-size:13px;background:#fff;border:1px solid ${LINE};color:${NAVY};border-radius:6px;padding:7px 11px;cursor:pointer;}
.mini:disabled{opacity:.4;}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 6px;}
.chip{font-family:inherit;font-size:13.5px;padding:9px 13px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;}
.chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
.hint{font-size:12.5px;color:${MUTE};margin:6px 0;line-height:1.45;}
.n{font-size:14px;color:#33455F;line-height:1.5;margin:0 0 10px;}
.foot{font-size:12px;color:${MUTE};text-align:center;line-height:1.5;margin:16px 6px 0;}
h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;margin:14px 0 6px;}
.lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.55;color:#33455F;margin:0 0 6px;}
.tog{display:flex;gap:8px;align-items:center;font-size:14px;margin-top:6px;}
.tog input{width:20px;height:20px;accent-color:${NAVY};}
.turn{text-align:center;font-size:15px;margin:18px 0 0;}
.how{padding-left:20px;font-size:14.5px;line-height:1.55;color:#33455F;}
.how li{margin-bottom:6px;}
.mk2{font-weight:700;letter-spacing:.16em;font-size:12px;color:${GOLD_INK};margin:0;}
.rrow{background:#fff;border:1px solid ${LINE};border-left:4px solid;border-radius:8px;padding:11px 13px;margin-bottom:8px;}
.rt{font-weight:700;font-size:15.5px;margin:0 0 3px;}
.rd{font-size:13.5px;color:#33455F;margin:0 0 4px;line-height:1.45;}
.rc{font-size:11px;font-weight:700;letter-spacing:.06em;margin:0;text-transform:uppercase;}
/* play */
.play{position:fixed;inset:0;color:#fff;display:flex;flex-direction:column;transition:background .15s;user-select:none;-webkit-user-select:none;touch-action:manipulation;z-index:5;}
.ptop{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;position:relative;z-index:3;}
.pq{background:rgba(255,255,255,.15);border:none;color:#fff;font-size:18px;width:40px;height:40px;border-radius:50%;cursor:pointer;}
.clock{font-family:'IBM Plex Serif',Georgia,serif;font-size:36px;font-weight:700;}
.clock.low{color:${GOLD_LT};}
.pscore{font-weight:700;font-size:18px;min-width:40px;text-align:right;}
.pmid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 24px 40px;}
.pcat{font-size:12px;font-weight:700;letter-spacing:.14em;opacity:.85;margin:0 0 12px;}
.pterm{font-family:'IBM Plex Serif',Georgia,serif;font-weight:700;line-height:1.05;margin:0;max-width:95vw;overflow-wrap:break-word;}
.pin{font-size:20px;opacity:.9;margin:0 0 14px;line-height:1.35;}
.pcount{font-family:'IBM Plex Serif',Georgia,serif;font-size:110px;font-weight:700;margin:0;line-height:1;}
.pflash{font-family:'IBM Plex Serif',Georgia,serif;font-size:80px;font-weight:700;margin:0;}
.tz{position:absolute;top:64px;bottom:0;width:50%;background:none;border:none;cursor:pointer;z-index:2;}
.tzl{left:0;} .tzr{right:0;}
.tz span{position:absolute;bottom:14px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55);}
.tzl span{left:16px;} .tzr span{right:16px;}
.qtop{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}
.qclock{font-family:'IBM Plex Serif',Georgia,serif;font-size:30px;font-weight:700;}
.qclock.low{color:#8C3A3A;}
.qcard{background:${CREAM};border:1px solid ${LINE};border-top:6px solid;border-radius:12px;padding:18px 18px 16px;margin-bottom:12px;}
.qq{font-family:'IBM Plex Serif',Georgia,serif;font-size:23px;line-height:1.3;margin:0 0 6px;}
.qa{border-top:1px solid ${LINE};margin-top:14px;padding-top:12px;}
.qans{font-size:18px;font-weight:700;margin:0 0 8px;line-height:1.35;}
.qwhy{font-size:14px;color:#33455F;margin:0 0 4px;line-height:1.45;}
@media (orientation:landscape) and (max-height:500px){.pcount{font-size:80px}.pin{font-size:17px}}
`;
