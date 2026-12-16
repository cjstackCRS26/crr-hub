import React, { useState, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level 2: Discover — Student-Athlete Discovery Assessment
   Reference implementation for CCR platform integration
   ============================================================ */

const NAVY = "#0F2440";
const NAVY_MID = "#1B3B6F";
const GOLD = "#C08A2E";
const GOLD_LT = "#E6C46A";
const PAPER = "#EEF1F6";
const LINE = "#D3DAE5";
const INK = "#0F2440";
const MUTE = "#5C6B82";

const DIM = {
  personal: { label: "Personal", color: NAVY_MID, q: "Who am I as a person?" },
  academic: { label: "Academic", color: "#2E6E7E", q: "Who am I as a student?" },
  athletic: { label: "Athletic", color: GOLD, q: "Who am I as an athlete?" },
  environment: { label: "Environment", color: "#5B4B7A", q: "What is around me?" },
};

/* ---------- Shared mental attributes (cross-sport) ---------- */
const MENTAL = [
  "Competitiveness",
  "Confidence under pressure",
  "Composure after mistakes",
  "Focus for a full contest",
  "Coachability in the moment",
];

/* ---------- Sport competency library ---------- */
const SPORTS = {
  soccer: {
    name: "Soccer",
    positions: ["Goalkeeper", "Center back", "Outside back", "Defensive mid", "Attacking mid", "Winger", "Forward"],
    technical: ["First touch", "Passing range", "Ball control under pressure", "Finishing", "1v1 attacking", "Defending 1v1"],
    tactical: ["Decision-making with the ball", "Positional awareness", "Reading the game", "Understanding systems", "Off-ball movement"],
    physical: ["Speed", "Endurance", "Change of direction", "Strength in duels", "Recovery between efforts"],
  },
  basketball: {
    name: "Basketball",
    positions: ["Point guard", "Shooting guard", "Wing", "Forward", "Post"],
    technical: ["Shooting form", "Ball handling", "Finishing at the rim", "Passing accuracy", "Rebounding technique", "On-ball defense"],
    tactical: ["Reading defenses", "Spacing and timing", "Help-side rotation", "Running an offense", "Shot selection"],
    physical: ["First step", "Vertical", "Lateral quickness", "Conditioning", "Strength through contact"],
  },
  football: {
    name: "Football",
    positions: ["Quarterback", "Running back", "Wide receiver", "Tight end", "Offensive line", "Defensive line", "Linebacker", "Defensive back", "Specialist"],
    technical: ["Position technique", "Hand placement", "Footwork", "Ball skills", "Tackling or blocking form", "Special teams skill"],
    tactical: ["Playbook mastery", "Pre-snap recognition", "Assignment discipline", "Film study habits", "Adjusting mid-game"],
    physical: ["Explosiveness", "Play speed", "Functional strength", "Flexibility", "Conditioning"],
  },
  baseball: {
    name: "Baseball",
    positions: ["Pitcher", "Catcher", "Infield", "Corner infield", "Outfield", "Utility"],
    technical: ["Hitting mechanics", "Plate discipline", "Fielding technique", "Arm accuracy", "Baserunning", "Pitching command"],
    tactical: ["Situational hitting", "Reading pitchers or hitters", "Defensive positioning", "Count management", "Base awareness"],
    physical: ["Bat or arm speed", "Home-to-first speed", "Rotational strength", "Arm durability", "Mobility"],
  },
  softball: {
    name: "Softball",
    positions: ["Pitcher", "Catcher", "Infield", "Corner infield", "Outfield", "Utility"],
    technical: ["Hitting mechanics", "Slapping or bunting", "Fielding technique", "Throwing accuracy", "Baserunning", "Pitch movement"],
    tactical: ["Situational hitting", "Reading pitchers or hitters", "Defensive positioning", "Count management", "Base awareness"],
    physical: ["Bat or arm speed", "Home-to-first speed", "Rotational strength", "Arm durability", "Mobility"],
  },
  volleyball: {
    name: "Volleyball",
    positions: ["Setter", "Outside hitter", "Opposite", "Middle blocker", "Libero", "Defensive specialist"],
    technical: ["Passing platform", "Setting accuracy", "Attacking approach", "Serving", "Blocking technique", "Digging"],
    tactical: ["Reading the hitter", "Court awareness", "Shot selection", "Serve targeting", "System understanding"],
    physical: ["Vertical", "Lateral movement", "Arm speed", "Core strength", "Endurance across sets"],
  },
  track: {
    name: "Track & Field",
    positions: ["Sprints", "Mid-distance", "Distance", "Hurdles", "Jumps", "Throws", "Multi-event"],
    technical: ["Start or approach mechanics", "Stride or throw efficiency", "Event-specific technique", "Block or takeoff work", "Finish execution"],
    tactical: ["Race or attempt strategy", "Pacing", "Reading competitors", "Meet-day routine", "Training discipline"],
    physical: ["Top speed", "Power output", "Endurance", "Mobility", "Injury resilience"],
  },
  crosscountry: {
    name: "Cross Country",
    positions: ["Front runner", "Pack runner", "Closer", "Developing"],
    technical: ["Running form", "Hill technique", "Terrain adaptation", "Breathing control", "Finishing kick"],
    tactical: ["Pacing strategy", "Race positioning", "Reading the field", "Course preparation", "Team scoring awareness"],
    physical: ["Aerobic base", "Leg strength", "Speed endurance", "Recovery rate", "Durability across a season"],
  },
  lacrosse: {
    name: "Lacrosse",
    positions: ["Attack", "Midfield", "Defense", "Faceoff", "Goalie", "LSM"],
    technical: ["Stick handling", "Shooting accuracy", "Passing under pressure", "Dodging", "Ground balls", "Checking or saves"],
    tactical: ["Off-ball movement", "Slide packages", "Clearing and riding", "Field vision", "Understanding sets"],
    physical: ["Speed with the ball", "Endurance", "Strength in contact", "Agility", "Hand speed"],
  },
  wrestling: {
    name: "Wrestling",
    positions: ["Lightweight", "Middleweight", "Upper weight", "Heavyweight"],
    technical: ["Takedowns", "Escapes and reversals", "Top control", "Defense and sprawl", "Pinning combinations"],
    tactical: ["Match strategy", "Scouting opponents", "Position over points", "Managing the clock", "Weight management planning"],
    physical: ["Explosiveness", "Grip strength", "Conditioning", "Flexibility", "Balance"],
  },
  swimming: {
    name: "Swimming & Diving",
    positions: ["Sprint free", "Distance free", "Backstroke", "Breaststroke", "Butterfly", "IM", "Diving"],
    technical: ["Stroke efficiency", "Starts", "Turns", "Underwater work", "Finish technique"],
    tactical: ["Race splitting", "Event selection", "Meet preparation", "Training consistency", "Taper discipline"],
    physical: ["Power off the wall", "Aerobic capacity", "Core strength", "Shoulder mobility", "Recovery between events"],
  },
  tennis: {
    name: "Tennis",
    positions: ["Singles", "Doubles", "Both"],
    technical: ["Forehand", "Backhand", "Serve", "Volley", "Return of serve", "Slice and spin variety"],
    tactical: ["Point construction", "Reading opponents", "Court positioning", "Adjusting mid-match", "Doubles communication"],
    physical: ["Court speed", "Endurance across sets", "Explosive first step", "Core rotation", "Recovery"],
  },
  golf: {
    name: "Golf",
    positions: ["Varsity", "Junior varsity", "Developing"],
    technical: ["Driving", "Iron play", "Short game", "Bunker play", "Putting"],
    tactical: ["Course management", "Club selection", "Risk assessment", "Reading greens", "Pre-shot routine"],
    physical: ["Rotational speed", "Balance", "Flexibility", "Walking endurance", "Consistency of tempo"],
  },
  fieldhockey: {
    name: "Field Hockey",
    positions: ["Goalkeeper", "Defender", "Midfielder", "Forward"],
    technical: ["Stick skills", "Receiving", "Passing accuracy", "Shooting", "Tackling", "Set-piece execution"],
    tactical: ["Positional discipline", "Pressing decisions", "Field vision", "Transition play", "System understanding"],
    physical: ["Speed", "Endurance", "Low-position strength", "Agility", "Recovery runs"],
  },
  other: {
    name: "Another sport",
    positions: ["Varsity", "Junior varsity", "Club", "Developing"],
    technical: ["Core skill execution", "Skill under pressure", "Consistency", "Technique in competition", "Skill range"],
    tactical: ["Understanding strategy", "In-competition decisions", "Preparation habits", "Reading opponents", "Adjusting to plans"],
    physical: ["Speed", "Strength", "Endurance", "Agility", "Durability"],
  },
};

/* ---------- Item banks ---------- */
const PERSONAL_ITEMS = [
  "I show up on time and prepared",
  "I take feedback without getting defensive",
  "I keep working when something is hard",
  "I own my mistakes without excuses",
  "I speak up when I have something to say",
  "I manage my time across school and sport",
  "I follow through on what I commit to",
  "I help teammates who are struggling",
];

const TRAITS = [
  "Competitive", "Steady", "Curious", "Loyal", "Disciplined", "Encouraging",
  "Focused", "Adaptable", "Honest", "Driven", "Patient", "Vocal",
  "Observant", "Fearless", "Dependable", "Creative",
];

const ACADEMIC_ITEMS = [
  "I keep track of assignments and due dates",
  "I study before the night before",
  "I ask a teacher for help when I am lost",
  "I stay focused during class",
  "I read carefully and take notes",
  "I check my work before turning it in",
  "I plan around games and travel",
  "I know what my GPA is right now",
];

const SUBJECTS = [
  "English", "Math", "Biology", "Chemistry", "Physics", "History",
  "Government", "Computer science", "Business", "Art", "Music",
  "World language", "Engineering", "Health science", "Agriculture", "Psychology",
];

const LEARNING = [
  "Seeing it demonstrated", "Talking it through", "Reading it myself",
  "Hands-on practice", "Working in a group", "Working alone",
  "Step-by-step instructions", "Figuring it out first",
];

const SUPPORTS = [
  "A parent or guardian", "Another family member", "My high school coach",
  "A club or travel coach", "A teacher", "My school counselor",
  "An athletic director", "A former athlete I know", "A trainer or physical therapist",
  "A teammate", "A faith or community leader", "A mentor outside school",
];

const RESOURCES = [
  "Weight room or strength program",
  "Athletic trainer",
  "Film or video of my play",
  "Club or travel team",
  "Camps, clinics, or showcases",
  "Position-specific coaching",
  "Tutoring or academic support",
  "Honors or AP courses",
  "Dual enrollment",
  "Career and technical courses",
  "Job shadowing or internships",
  "Student leadership roles",
  "Community service opportunities",
  "College visits or campus tours",
  "Test prep support",
  "A counselor meeting about college",
];

const BARRIERS = [
  "Not enough time in the week",
  "My grades right now",
  "Cost of camps, club, or travel",
  "I do not know how recruiting works",
  "Confidence in myself",
  "Fear of failing or being cut",
  "A current or past injury",
  "Not enough exposure to college coaches",
  "The level of competition I face",
  "Getting to practices or events",
  "Responsibilities at home",
  "No one around me has been through this",
  "Balancing sport with a job",
  "Not sure who to ask for help",
];

const SELF_ADJ = [
  "coachable", "relentless", "steady", "competitive", "curious",
  "dependable", "hard-working", "resilient", "focused", "team-first",
];

const SCALE_SELF = ["Not yet", "Sometimes", "Usually", "Consistently"];
const SCALE_SPORT = ["Developing", "Solid", "Strong", "Standout"];

const STAGES = [
  { key: "welcome", label: "Start" },
  { key: "setup", label: "Setup" },
  { key: "personal", label: "Personal" },
  { key: "academic", label: "Academic" },
  { key: "athletic", label: "Athletic" },
  { key: "environment", label: "Support" },
  { key: "resources", label: "Access" },
  { key: "barriers", label: "Barriers" },
  { key: "synthesis", label: "Synthesis" },
  { key: "statement", label: "Statement" },
  { key: "profile", label: "Profile" },
];

/* ============================================================
   Small components
   ============================================================ */

function Scale({ labels, value, onChange, accent }) {
  return (
    <div className="crs-scale">
      {labels.map((l, i) => {
        const on = value === i;
        return (
          <button
            key={l}
            type="button"
            className="crs-scale-btn"
            aria-pressed={on}
            onClick={() => onChange(on ? null : i)}
            style={{
              background: on ? accent : "#fff",
              color: on ? "#fff" : MUTE,
              borderColor: on ? accent : LINE,
              fontWeight: on ? 600 : 400,
            }}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

function RatedList({ items, values, onChange, labels, accent }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item} className="crs-rated">
          <p className="crs-rated-q">{item}</p>
          <Scale
            labels={labels}
            value={values[item] ?? null}
            onChange={(v) => onChange(item, v)}
            accent={accent}
          />
        </div>
      ))}
    </div>
  );
}

function Chips({ options, selected, onToggle, max, accent }) {
  const full = max && selected.length >= max;
  return (
    <div className="crs-chips">
      {options.map((o) => {
        const on = selected.includes(o);
        const dim = full && !on;
        return (
          <button
            key={o}
            type="button"
            className="crs-chip"
            aria-pressed={on}
            disabled={dim}
            onClick={() => onToggle(o)}
            style={{
              background: on ? accent : "#fff",
              color: on ? "#fff" : dim ? "#A8B3C4" : INK,
              borderColor: on ? accent : LINE,
              opacity: dim ? 0.55 : 1,
              cursor: dim ? "not-allowed" : "pointer",
            }}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Counter({ n, max, word }) {
  const done = n === max;
  return (
    <p className="crs-counter" style={{ color: done ? "#1F7A4D" : MUTE }}>
      {n} of {max} {word} selected{done ? " — ready" : ""}
    </p>
  );
}

function Section({ dim, kicker, title, children }) {
  const d = DIM[dim];
  return (
    <div>
      <div className="crs-sec-head">
        {d && <span className="crs-dot" style={{ background: d.color }} />}
        <span className="crs-kicker">{kicker}</span>
      </div>
      <h2 className="crs-h2">{title}</h2>
      {children}
    </div>
  );
}

/* ============================================================
   Main
   ============================================================ */

export default function DiscoverAssessment() {
  const [stage, setStage] = useState(0);
  const [showText, setShowText] = useState(false);

  const [profile, setProfile] = useState({ name: "", grade: "", sport: "", positions: [] });
  const [personal, setPersonal] = useState({});
  const [traits, setTraits] = useState([]);
  const [academic, setAcademic] = useState({});
  const [subjects, setSubjects] = useState([]);
  const [learning, setLearning] = useState([]);
  const [athletic, setAthletic] = useState({});
  const [signature, setSignature] = useState([]);
  const [develop, setDevelop] = useState([]);
  const [coachCheck, setCoachCheck] = useState([]);
  const [supports, setSupports] = useState([]);
  const [resources, setResources] = useState({});
  const [barriers, setBarriers] = useState([]);
  const [control, setControl] = useState({});
  const [topStrengths, setTopStrengths] = useState([]);
  const [growth, setGrowth] = useState([]);
  const [stmt, setStmt] = useState({ adj: "", strong: "", known: "", improve: "", matters: "" });

  const sport = SPORTS[profile.sport] || null;

  const sportItems = useMemo(() => {
    if (!sport) return [];
    return [
      ...sport.technical.map((s) => ({ s, cat: "Technical" })),
      ...sport.tactical.map((s) => ({ s, cat: "Tactical" })),
      ...sport.physical.map((s) => ({ s, cat: "Physical" })),
      ...MENTAL.map((s) => ({ s, cat: "Mental" })),
    ];
  }, [sport]);

  /* --- derived: candidate strengths from ratings --- */
  const strengthPool = useMemo(() => {
    const p = Object.entries(personal).filter(([, v]) => v >= 2).map(([k]) => k);
    const a = Object.entries(academic).filter(([, v]) => v >= 2).map(([k]) => k);
    return [...traits, ...p.map(shorten), ...a.map(shorten)];
  }, [personal, academic, traits]);

  const growthPool = useMemo(() => {
    const p = Object.entries(personal).filter(([, v]) => v !== null && v <= 1).map(([k]) => shorten(k));
    const a = Object.entries(academic).filter(([, v]) => v !== null && v <= 1).map(([k]) => shorten(k));
    return [...p, ...a, ...develop];
  }, [personal, academic, develop]);

  const opportunities = useMemo(
    () => Object.entries(resources).filter(([, v]) => v === "could").map(([k]) => k),
    [resources]
  );
  const inUse = useMemo(
    () => Object.entries(resources).filter(([, v]) => v === "doing").map(([k]) => k),
    [resources]
  );

  const toggle = (list, setList, val, max) => {
    if (list.includes(val)) setList(list.filter((x) => x !== val));
    else if (!max || list.length < max) setList([...list, val]);
  };

  const go = (n) => {
    setStage(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const key = STAGES[stage].key;

  /* --- gate logic --- */
  const canAdvance = () => {
    switch (key) {
      case "setup": return profile.name.trim() && profile.grade && profile.sport;
      case "personal": return Object.keys(personal).length >= 6 && traits.length === 5;
      case "academic": return Object.keys(academic).length >= 6 && subjects.length >= 1;
      case "athletic": return signature.length === 3 && develop.length === 2;
      case "environment": return supports.length >= 1;
      case "resources": return Object.keys(resources).length >= 6;
      case "barriers": return barriers.length >= 1 && barriers.every((b) => control[b]);
      case "synthesis": return topStrengths.length === 3 && growth.length === 2;
      case "statement": return stmt.adj && stmt.known && stmt.strong;
      default: return true;
    }
  };

  const gateMsg = () => {
    switch (key) {
      case "setup": return "Add your name, grade, and primary sport to continue.";
      case "personal": return "Rate at least six statements and choose exactly five words.";
      case "academic": return "Rate at least six statements and pick at least one strong subject.";
      case "athletic": return "Choose exactly three signature skills and two development priorities.";
      case "environment": return "Name at least one person in your corner.";
      case "resources": return "Sort at least six resources.";
      case "barriers": return "Pick your barriers, then sort each one.";
      case "synthesis": return "Choose three strengths and two growth priorities.";
      case "statement": return "Fill the first three blanks to finish your statement.";
      default: return "";
    }
  };

  /* ============================================================ */

  return (
    <div className="crs-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400&display=swap');

        .crs-root {
          font-family: 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif;
          background: ${PAPER};
          color: ${INK};
          min-height: 100vh;
          padding: 0 0 96px;
          -webkit-font-smoothing: antialiased;
        }
        .crs-root * { box-sizing: border-box; }

        .crs-bar {
          background: ${NAVY};
          color: #fff;
          padding: 14px 20px 12px;
          position: sticky; top: 0; z-index: 20;
        }
        .crs-bar-top {
          display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
        }
        .crs-mark {
          font-size: 12px; letter-spacing: 0.06em; font-weight: 600; color: ${GOLD_LT};
        }
        .crs-level { font-size: 12px; color: #A9B8CE; }
        .crs-rail { display: flex; gap: 3px; margin-top: 11px; }

        .crs-wrap { max-width: 720px; margin: 0 auto; padding: 26px 20px 0; }

        .crs-sec-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
        .crs-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
        .crs-kicker { font-size: 13px; color: ${MUTE}; font-weight: 500; }

        .crs-h1 {
          font-family: 'IBM Plex Serif', Georgia, serif;
          font-size: 30px; line-height: 1.2; font-weight: 600;
          margin: 0 0 14px; letter-spacing: -0.01em;
        }
        .crs-h2 {
          font-family: 'IBM Plex Serif', Georgia, serif;
          font-size: 23px; line-height: 1.25; font-weight: 600;
          margin: 0 0 8px; letter-spacing: -0.01em;
        }
        .crs-h3 {
          font-size: 15px; font-weight: 600; margin: 26px 0 10px; color: ${NAVY};
        }
        .crs-lead {
          font-family: 'IBM Plex Serif', Georgia, serif;
          font-size: 16px; line-height: 1.6; color: #33455F; margin: 0 0 18px;
          max-width: 62ch;
        }
        .crs-note { font-size: 13.5px; line-height: 1.55; color: ${MUTE}; margin: 0 0 14px; max-width: 62ch; }

        .crs-rated {
          background: #fff; border: 1px solid ${LINE}; border-radius: 3px;
          padding: 13px 14px 11px; margin-bottom: 8px;
        }
        .crs-rated-q { font-size: 14.5px; line-height: 1.4; margin: 0 0 10px; font-weight: 500; }

        .crs-scale { display: flex; gap: 5px; flex-wrap: wrap; }
        .crs-scale-btn {
          flex: 1 1 0; min-width: 74px;
          font-family: inherit; font-size: 12.5px;
          padding: 8px 4px; border: 1px solid ${LINE}; border-radius: 2px;
          cursor: pointer; transition: background .12s, color .12s, border-color .12s;
        }
        .crs-scale-btn:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 2px; }

        .crs-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 4px; }
        .crs-chip {
          font-family: inherit; font-size: 13.5px; padding: 8px 13px;
          border: 1px solid ${LINE}; border-radius: 20px; background: #fff;
          cursor: pointer; transition: background .12s, color .12s, border-color .12s;
        }
        .crs-chip:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 2px; }

        .crs-counter { font-size: 13px; margin: 10px 0 0; font-weight: 500; }

        .crs-field { margin-bottom: 16px; }
        .crs-label { display: block; font-size: 13.5px; font-weight: 600; margin-bottom: 6px; }
        .crs-input, .crs-select, .crs-text {
          width: 100%; font-family: inherit; font-size: 15px;
          padding: 10px 12px; border: 1px solid ${LINE}; border-radius: 3px;
          background: #fff; color: ${INK};
        }
        .crs-input:focus, .crs-select:focus, .crs-text:focus {
          outline: 2px solid ${GOLD}; outline-offset: 0; border-color: ${GOLD};
        }
        .crs-text { min-height: 84px; resize: vertical; line-height: 1.5; }

        .crs-cat {
          font-size: 12px; font-weight: 600; color: ${GOLD};
          margin: 22px 0 8px; padding-bottom: 5px; border-bottom: 1px solid ${LINE};
        }

        .crs-tri { display: flex; gap: 5px; }
        .crs-tri-btn {
          flex: 1; font-family: inherit; font-size: 12px; padding: 7px 3px;
          border: 1px solid ${LINE}; border-radius: 2px; background: #fff;
          color: ${MUTE}; cursor: pointer;
        }
        .crs-tri-btn:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 2px; }

        .crs-foot {
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 30;
          background: rgba(255,255,255,.96);
          border-top: 1px solid ${LINE};
          padding: 11px 20px calc(11px + env(safe-area-inset-bottom));
          backdrop-filter: blur(6px);
        }
        .crs-foot-in { max-width: 720px; margin: 0 auto; display: flex; align-items: center; gap: 10px; }
        .crs-btn {
          font-family: inherit; font-size: 15px; font-weight: 600;
          padding: 12px 22px; border-radius: 3px; border: none; cursor: pointer;
          background: ${NAVY}; color: #fff; flex: 1;
        }
        .crs-btn:disabled { background: #B8C2D2; cursor: not-allowed; }
        .crs-btn:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 2px; }
        .crs-btn-ghost {
          background: transparent; color: ${MUTE}; border: 1px solid ${LINE};
          flex: 0 0 auto; padding: 12px 16px; font-weight: 500;
        }
        .crs-gate { font-size: 12.5px; color: ${MUTE}; text-align: center; margin: 0 0 8px; }

        .crs-panel {
          background: #fff; border: 1px solid ${LINE}; border-radius: 3px;
          padding: 18px 18px 16px; margin-bottom: 12px;
        }
        .crs-panel-title {
          font-family: 'IBM Plex Serif', Georgia, serif;
          font-size: 17px; font-weight: 600; margin: 0 0 3px;
        }
        .crs-panel-sub { font-size: 12.5px; color: ${MUTE}; margin: 0 0 13px; }
        .crs-li { font-size: 14.5px; line-height: 1.5; margin: 0 0 7px; padding-left: 15px; position: relative; }
        .crs-li:before {
          content: ""; position: absolute; left: 0; top: 8px;
          width: 5px; height: 5px; border-radius: 50%; background: ${GOLD};
        }

        .crs-stmt {
          font-family: 'IBM Plex Serif', Georgia, serif;
          font-size: 18px; line-height: 2.0; color: ${INK};
        }
        .crs-blank {
          font-family: 'IBM Plex Sans', sans-serif; font-size: 15px; font-weight: 600;
          color: ${NAVY}; background: #FFF6E0; border: none;
          border-bottom: 2px solid ${GOLD}; padding: 2px 7px; border-radius: 2px 2px 0 0;
        }
        .crs-blank-empty { color: #9AA7BA; background: #F1F4F8; border-bottom: 2px dashed ${LINE}; }

        .crs-flow { display: flex; align-items: flex-start; gap: 10px; padding: 9px 0; border-bottom: 1px solid #E8ECF3; }
        .crs-flow:last-child { border-bottom: none; }
        .crs-flow-a { font-size: 13px; font-weight: 600; flex: 0 0 40%; }
        .crs-flow-b { font-size: 13px; color: ${MUTE}; flex: 1; }

        .crs-pre {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 12px; line-height: 1.6; white-space: pre-wrap;
          background: #fff; border: 1px solid ${LINE}; padding: 16px; border-radius: 3px;
          color: ${INK}; user-select: text;
        }

        @media (prefers-reduced-motion: reduce) {
          .crs-root *, .crs-root *:before { transition: none !important; animation: none !important; }
        }
        @media (max-width: 430px) {
          .crs-h1 { font-size: 25px; }
          .crs-h2 { font-size: 20px; }
          .crs-scale-btn { min-width: 0; font-size: 11.5px; padding: 8px 2px; }
          .crs-flow { flex-direction: column; gap: 2px; }
          .crs-flow-a { flex: none; }
        }
      `}</style>

      {/* Header rail */}
      <div className="crs-bar">
        <div className="crs-bar-top">
          <span className="crs-mark">College Recruiting Standard</span>
          <span className="crs-level">Level 2 · Discover</span>
        </div>
        <div className="crs-rail">
          {STAGES.map((s, i) => (
            <div
              key={s.key}
              title={s.label}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: i < stage ? GOLD : i === stage ? GOLD_LT : "#2B4568",
              }}
            />
          ))}
        </div>
      </div>

      <div className="crs-wrap">
        {/* ---------------- WELCOME ---------------- */}
        {key === "welcome" && (
          <div>
            <p className="crs-kicker" style={{ marginBottom: 8 }}>Before you explore colleges, careers, or recruiting</p>
            <h1 className="crs-h1">Find out who you already are.</h1>
            <p className="crs-lead">
              You are going to be asked to make big decisions over the next few years. Where to
              apply. What to study. Which coaches to contact. Those decisions get a lot easier
              once you can describe yourself clearly.
            </p>
            <p className="crs-lead">
              This is not a test and there is no score. You will rate yourself honestly across
              four areas, sort the resources around you, name what is standing in your way, and
              finish with a statement about yourself that you will use again and again.
            </p>
            <div className="crs-panel" style={{ marginTop: 22 }}>
              <p className="crs-panel-sub" style={{ marginBottom: 11 }}>You will move through four areas</p>
              {Object.entries(DIM).map(([k, d]) => (
                <div key={k} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0" }}>
                  <span className="crs-dot" style={{ background: d.color, flex: "0 0 auto" }} />
                  <span style={{ fontSize: 14, fontWeight: 600, flex: "0 0 96px" }}>{d.label}</span>
                  <span style={{ fontSize: 13.5, color: MUTE }}>{d.q}</span>
                </div>
              ))}
            </div>
            <p className="crs-note">About 15 minutes. Answer for how you actually are right now, not how you wish you were — a strength you do not have yet is more useful to find now than in your senior year.</p>
          </div>
        )}

        {/* ---------------- SETUP ---------------- */}
        {key === "setup" && (
          <Section kicker="First, a few basics" title="Tell us who is taking this">
            <p className="crs-note">Your sport determines which skills you will rate later.</p>
            <div className="crs-field">
              <label className="crs-label" htmlFor="nm">Your name</label>
              <input
                id="nm" className="crs-input" value={profile.name}
                placeholder="First and last"
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="crs-field">
              <label className="crs-label" htmlFor="gr">Current grade</label>
              <select id="gr" className="crs-select" value={profile.grade}
                onChange={(e) => setProfile({ ...profile, grade: e.target.value })}>
                <option value="">Choose a grade</option>
                {["9th grade", "10th grade", "11th grade", "12th grade"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div className="crs-field">
              <label className="crs-label" htmlFor="sp">Primary sport</label>
              <select id="sp" className="crs-select" value={profile.sport}
                onChange={(e) => {
                  setProfile({ ...profile, sport: e.target.value, positions: [] });
                  setAthletic({}); setSignature([]); setDevelop([]); setCoachCheck([]);
                }}>
                <option value="">Choose your sport</option>
                {Object.entries(SPORTS).map(([k, v]) => (
                  <option key={k} value={k}>{v.name}</option>
                ))}
              </select>
            </div>
            {sport && (
              <div className="crs-field">
                <label className="crs-label">Position or event</label>
                <p className="crs-note" style={{ marginBottom: 8 }}>
                  Choose every position or event you play. Most athletes play more than one, and
                  college coaches recruit versatility.
                </p>
                <Chips
                  options={sport.positions}
                  selected={profile.positions}
                  onToggle={(o) => setProfile({
                    ...profile,
                    positions: profile.positions.includes(o)
                      ? profile.positions.filter((x) => x !== o)
                      : [...profile.positions, o],
                  })}
                  accent={GOLD}
                />
                {profile.positions.length > 1 && (
                  <p className="crs-counter" style={{ color: MUTE }}>
                    Primary listed first: {profile.positions.join(", ")}
                  </p>
                )}
              </div>
            )}
          </Section>
        )}

        {/* ---------------- PERSONAL ---------------- */}
        {key === "personal" && (
          <Section dim="personal" kicker="Personal" title="Who am I as a person?">
            <p className="crs-note">
              These are the habits college coaches ask your high school coach about. Rate what is
              true most of the time.
            </p>
            <RatedList
              items={PERSONAL_ITEMS} values={personal} labels={SCALE_SELF}
              accent={DIM.personal.color}
              onChange={(k2, v) => setPersonal({ ...personal, [k2]: v })}
            />
            <h3 className="crs-h3">Now choose five words that describe you</h3>
            <p className="crs-note">Exactly five. The limit is the point — it forces you to decide what is actually most true.</p>
            <Chips options={TRAITS} selected={traits} max={5} accent={DIM.personal.color}
              onToggle={(o) => toggle(traits, setTraits, o, 5)} />
            <Counter n={traits.length} max={5} word="words" />
          </Section>
        )}

        {/* ---------------- ACADEMIC ---------------- */}
        {key === "academic" && (
          <Section dim="academic" kicker="Academic" title="Who am I as a student?">
            <p className="crs-note">
              Academic habits decide more recruiting outcomes than most athletes expect. Be honest here.
            </p>
            <RatedList
              items={ACADEMIC_ITEMS} values={academic} labels={SCALE_SELF}
              accent={DIM.academic.color}
              onChange={(k2, v) => setAcademic({ ...academic, [k2]: v })}
            />
            <h3 className="crs-h3">Subjects you are strongest in</h3>
            <p className="crs-note">Pick up to four.</p>
            <Chips options={SUBJECTS} selected={subjects} max={4} accent={DIM.academic.color}
              onToggle={(o) => toggle(subjects, setSubjects, o, 4)} />
            <h3 className="crs-h3">You learn best by</h3>
            <p className="crs-note">Pick up to three.</p>
            <Chips options={LEARNING} selected={learning} max={3} accent={DIM.academic.color}
              onToggle={(o) => toggle(learning, setLearning, o, 3)} />
          </Section>
        )}

        {/* ---------------- ATHLETIC ---------------- */}
        {key === "athletic" && sport && (
          <Section dim="athletic" kicker={`Athletic · ${sport.name}${profile.positions.length ? " · " + profile.positions.join(" / ") : ""}`}
            title="Who am I as an athlete?">
            <p className="crs-note">
              Rate each skill against others at your level and position — not against the best
              player you have ever seen.
            </p>
            {["Technical", "Tactical", "Physical", "Mental"].map((cat) => (
              <div key={cat}>
                <p className="crs-cat">{cat}</p>
                <RatedList
                  items={sportItems.filter((x) => x.cat === cat).map((x) => x.s)}
                  values={athletic} labels={SCALE_SPORT} accent={GOLD}
                  onChange={(k2, v) => setAthletic({ ...athletic, [k2]: v })}
                />
              </div>
            ))}

            <h3 className="crs-h3">Your three signature skills</h3>
            <p className="crs-note">
              If a college coach watched one game, what would they walk away remembering? Choose three.
            </p>
            <Chips options={sportItems.map((x) => x.s)} selected={signature} max={3} accent={GOLD}
              onToggle={(o) => toggle(signature, setSignature, o, 3)} />
            <Counter n={signature.length} max={3} word="skills" />

            <h3 className="crs-h3">Your two development priorities</h3>
            <p className="crs-note">The two you will work on first. Choose two.</p>
            <Chips options={sportItems.map((x) => x.s)} selected={develop} max={2} accent={DIM.environment.color}
              onToggle={(o) => toggle(develop, setDevelop, o, 2)} />
            <Counter n={develop.length} max={2} word="priorities" />

            <h3 className="crs-h3">Ask a coach to confirm</h3>
            <p className="crs-note">
              Flag any skill where you are not sure your rating matches what your coach sees. Flagged
              skills go to your coach for a second rating.
            </p>
            <Chips options={[...signature, ...develop]} selected={coachCheck} accent={NAVY_MID}
              onToggle={(o) => toggle(coachCheck, setCoachCheck, o)} />
            {signature.length === 0 && develop.length === 0 && (
              <p className="crs-note" style={{ marginTop: 6 }}>Choose your signature and development skills above first.</p>
            )}
          </Section>
        )}

        {/* ---------------- ENVIRONMENT ---------------- */}
        {key === "environment" && (
          <Section dim="environment" kicker="Environment" title="Who is in your corner?">
            <p className="crs-note">
              Recruiting is not something anyone does alone. Select every person who would help you
              if you asked them.
            </p>
            <Chips options={SUPPORTS} selected={supports} accent={DIM.environment.color}
              onToggle={(o) => toggle(supports, setSupports, o)} />
            <p className="crs-counter" style={{ color: MUTE }}>{supports.length} selected</p>
            <p className="crs-note" style={{ marginTop: 18 }}>
              If this list is short, that is worth knowing. Building your support team is a real
              step in this framework, not a failure.
            </p>
          </Section>
        )}

        {/* ---------------- RESOURCES ---------------- */}
        {key === "resources" && (
          <Section dim="environment" kicker="Environment" title="What do you actually have access to?">
            <p className="crs-note">
              Sort each one. Anything you mark <strong>Could use</strong> becomes an opportunity on
              your profile.
            </p>
            {RESOURCES.map((r) => {
              const v = resources[r];
              const opts = [
                { k: "none", t: "Not available" },
                { k: "doing", t: "Already using" },
                { k: "could", t: "Could use" },
              ];
              return (
                <div key={r} className="crs-rated">
                  <p className="crs-rated-q">{r}</p>
                  <div className="crs-tri">
                    {opts.map((o) => {
                      const on = v === o.k;
                      const bg = o.k === "could" ? GOLD : o.k === "doing" ? "#1F7A4D" : "#8A96A8";
                      return (
                        <button key={o.k} type="button" className="crs-tri-btn"
                          aria-pressed={on}
                          onClick={() => {
                            const next = { ...resources };
                            if (on) delete next[r]; else next[r] = o.k;
                            setResources(next);
                          }}
                          style={{
                            background: on ? bg : "#fff",
                            color: on ? "#fff" : MUTE,
                            borderColor: on ? bg : LINE,
                            fontWeight: on ? 600 : 400,
                          }}>
                          {o.t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </Section>
        )}

        {/* ---------------- BARRIERS ---------------- */}
        {key === "barriers" && (
          <Section kicker="Potential barriers" title="What could get in your way?">
            <p className="crs-note">
              Naming a barrier is not admitting defeat. It is the only way anyone can help you plan
              around it. Select everything that applies.
            </p>
            <Chips options={BARRIERS} selected={barriers} accent="#8C3A3A"
              onToggle={(o) => {
                toggle(barriers, setBarriers, o);
                if (barriers.includes(o)) {
                  const c = { ...control }; delete c[o]; setControl(c);
                }
              }} />

            {barriers.length > 0 && (
              <>
                <h3 className="crs-h3">Now sort each one</h3>
                <p className="crs-note">
                  This is the most important step on this screen. It separates what you can start
                  fixing tomorrow from what you need to ask an adult for.
                </p>
                {barriers.map((b) => {
                  const v = control[b];
                  const opts = [
                    { k: "own", t: "I control this", c: "#1F7A4D" },
                    { k: "influence", t: "I can influence it", c: GOLD },
                    { k: "support", t: "I need support", c: NAVY_MID },
                  ];
                  return (
                    <div key={b} className="crs-rated">
                      <p className="crs-rated-q">{b}</p>
                      <div className="crs-tri">
                        {opts.map((o) => {
                          const on = v === o.k;
                          return (
                            <button key={o.k} type="button" className="crs-tri-btn"
                              aria-pressed={on}
                              onClick={() => setControl({ ...control, [b]: o.k })}
                              style={{
                                background: on ? o.c : "#fff",
                                color: on ? "#fff" : MUTE,
                                borderColor: on ? o.c : LINE,
                                fontWeight: on ? 600 : 400,
                              }}>
                              {o.t}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </Section>
        )}

        {/* ---------------- SYNTHESIS ---------------- */}
        {key === "synthesis" && (
          <Section kicker="Synthesis" title="Narrow it down">
            <p className="crs-note">
              Everything below came from your own answers. Now choose what matters most — this is
              what carries forward into your profile, your goals, and eventually your coach emails.
            </p>

            <h3 className="crs-h3">Your three defining strengths</h3>
            {strengthPool.length === 0
              ? <p className="crs-note">Go back and rate a few statements to see candidates here.</p>
              : <Chips options={dedupe(strengthPool)} selected={topStrengths} max={3} accent={NAVY_MID}
                  onToggle={(o) => toggle(topStrengths, setTopStrengths, o, 3)} />}
            <Counter n={topStrengths.length} max={3} word="strengths" />

            <h3 className="crs-h3">Your two growth priorities</h3>
            <p className="crs-note">Where the next twelve months of effort should go.</p>
            {growthPool.length === 0
              ? <p className="crs-note">
                  You rated everything at the top of the scale. Go back and find two things that are
                  honestly still developing — everyone has them, and coaches trust athletes who can
                  name theirs.
                </p>
              : <Chips options={dedupe(growthPool)} selected={growth} max={2} accent={DIM.environment.color}
                  onToggle={(o) => toggle(growth, setGrowth, o, 2)} />}
            <Counter n={growth.length} max={2} word="priorities" />
          </Section>
        )}

        {/* ---------------- STATEMENT ---------------- */}
        {key === "statement" && (
          <Section kicker="Your identity statement" title="Put it into words">
            <p className="crs-note">
              Tap a blank to choose from your own answers. You will reuse this in your profile,
              your introduction emails, and your interviews.
            </p>

            <div className="crs-panel" style={{ padding: "22px 20px" }}>
              <p className="crs-stmt">
                I am a{" "}
                <Blank v={stmt.adj} placeholder="a word" />
                {" "}student-athlete who brings{" "}
                <Blank v={topStrengths.join(", ")} placeholder="three strengths" />
                {" "}to my team. Academically I am strongest in{" "}
                <Blank v={stmt.strong} placeholder="a subject" />
                . On the field I am known for{" "}
                <Blank v={stmt.known} placeholder="a skill" />
                . Right now I am working to improve{" "}
                <Blank v={stmt.improve || growth.join(" and ")} placeholder="a growth area" />
                . The opportunity I want most is{" "}
                <Blank v={stmt.matters} placeholder="an opportunity" />
                .
              </p>
            </div>

            <h3 className="crs-h3">A word that describes you</h3>
            <Chips options={SELF_ADJ} selected={stmt.adj ? [stmt.adj] : []} accent={NAVY_MID}
              onToggle={(o) => setStmt({ ...stmt, adj: stmt.adj === o ? "" : o })} />

            <h3 className="crs-h3">Strongest subject</h3>
            {subjects.length === 0
              ? <p className="crs-note">Go back to the Academic screen to pick your subjects.</p>
              : <Chips options={subjects} selected={stmt.strong ? [stmt.strong] : []} accent={DIM.academic.color}
                  onToggle={(o) => setStmt({ ...stmt, strong: stmt.strong === o ? "" : o })} />}

            <h3 className="crs-h3">Known for</h3>
            {signature.length === 0
              ? <p className="crs-note">Go back to the Athletic screen to pick your signature skills.</p>
              : <Chips options={signature} selected={stmt.known ? [stmt.known] : []} accent={GOLD}
                  onToggle={(o) => setStmt({ ...stmt, known: stmt.known === o ? "" : o })} />}

            <h3 className="crs-h3">Working to improve</h3>
            <Chips options={dedupe([...growth, ...develop])} selected={stmt.improve ? [stmt.improve] : []}
              accent={DIM.environment.color}
              onToggle={(o) => setStmt({ ...stmt, improve: stmt.improve === o ? "" : o })} />

            <h3 className="crs-h3">The opportunity you want most</h3>
            {opportunities.length === 0
              ? <p className="crs-note">You did not mark any resource as “Could use.” Go back to the Access screen if something is available you are not taking advantage of.</p>
              : <Chips options={opportunities} selected={stmt.matters ? [stmt.matters] : []} accent={GOLD}
                  onToggle={(o) => setStmt({ ...stmt, matters: stmt.matters === o ? "" : o })} />}
          </Section>
        )}

        {/* ---------------- PROFILE ---------------- */}
        {key === "profile" && (
          <div>
            <p className="crs-kicker" style={{ marginBottom: 8 }}>
              {profile.grade} · {sport ? sport.name : ""}{profile.positions.length ? " · " + profile.positions.join(" / ") : ""}
            </p>
            <h1 className="crs-h1">{profile.name || "Your"} Discovery Profile</h1>

            <div className="crs-panel" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <p className="crs-panel-sub">Identity statement</p>
              <p className="crs-stmt" style={{ fontSize: 17, lineHeight: 1.75 }}>
                I am a <strong>{stmt.adj || "—"}</strong> student-athlete who brings{" "}
                <strong>{topStrengths.join(", ") || "—"}</strong> to my team. Academically I am
                strongest in <strong>{stmt.strong || "—"}</strong>. On the field I am known for{" "}
                <strong>{stmt.known || "—"}</strong>. Right now I am working to improve{" "}
                <strong>{stmt.improve || growth.join(" and ") || "—"}</strong>. The opportunity I want
                most is <strong>{stmt.matters || "—"}</strong>.
              </p>
            </div>

            <Panel title="My strengths" sub="What I bring right now">
              <SubList label="Defining" items={topStrengths} />
              <SubList label="Athletic signature" items={signature} />
              <SubList label="Academic" items={subjects} />
              <SubList label="Words I chose" items={traits} />
            </Panel>

            <Panel title="My growth areas" sub="Where the next year of effort goes">
              <SubList label="Priorities" items={growth} />
              <SubList label="Skill development" items={develop} />
              {coachCheck.length > 0 && (
                <SubList label="Awaiting coach confirmation" items={coachCheck} />
              )}
            </Panel>

            <Panel title="My opportunities" sub="Available to me and not yet used">
              {opportunities.length === 0
                ? <p className="crs-note" style={{ margin: 0 }}>Nothing flagged yet.</p>
                : opportunities.map((o) => <p key={o} className="crs-li">{o}</p>)}
              {inUse.length > 0 && <SubList label="Already using" items={inUse} />}
            </Panel>

            <Panel title="My potential barriers" sub="Sorted by what I can act on">
              {["own", "influence", "support"].map((k2) => {
                const list = barriers.filter((b) => control[b] === k2);
                if (!list.length) return null;
                const t = { own: "I control this", influence: "I can influence this", support: "I need support with this" }[k2];
                return <SubList key={k2} label={t} items={list} />;
              })}
              {barriers.length === 0 && <p className="crs-note" style={{ margin: 0 }}>None identified.</p>}
            </Panel>

            <Panel title="My support team" sub="People I can go to">
              {supports.length === 0
                ? <p className="crs-note" style={{ margin: 0 }}>No one named yet — this is your first action step.</p>
                : supports.map((s) => <p key={s} className="crs-li">{s}</p>)}
            </Panel>

            <div className="crs-panel" style={{ background: NAVY, borderColor: NAVY }}>
              <p className="crs-panel-title" style={{ color: "#fff" }}>Where this data goes next</p>
              <p className="crs-panel-sub" style={{ color: "#A9B8CE" }}>
                Discover is not a standalone activity. Each result routes into another area of your
                CCR platform.
              </p>
              {[
                ["Defining strengths", "Career exploration and interest matching"],
                ["Academic strengths", "College and program exploration, course planning"],
                ["Athletic signature skills", "Recruiting profile and coach communication"],
                ["Growth priorities", "Goal setting and action plans"],
                ["Opportunities", "Experience planning and activity enrollment"],
                ["Barriers needing support", "Counselor caseload flags and intervention"],
                ["Support team", "Family and staff engagement records"],
              ].map(([a, b]) => (
                <div key={a} className="crs-flow" style={{ borderBottomColor: "#2B4568" }}>
                  <span className="crs-flow-a" style={{ color: GOLD_LT }}>{a}</span>
                  <span className="crs-flow-b" style={{ color: "#C3CFDF" }}>{b}</span>
                </div>
              ))}
            </div>

            <button type="button" className="crs-chip" style={{ marginTop: 4 }}
              onClick={() => setShowText(!showText)}>
              {showText ? "Hide plain text" : "View as plain text to copy"}
            </button>
            {showText && (
              <pre className="crs-pre" style={{ marginTop: 12 }}>
{buildText({ profile, sport, stmt, topStrengths, signature, subjects, traits, growth, develop, coachCheck, opportunities, inUse, barriers, control, supports })}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="crs-foot">
        {!canAdvance() && key !== "welcome" && key !== "profile" && (
          <p className="crs-gate">{gateMsg()}</p>
        )}
        <div className="crs-foot-in">
          {stage > 0 && (
            <button type="button" className="crs-btn crs-btn-ghost" onClick={() => go(stage - 1)}>
              Back
            </button>
          )}
          {stage < STAGES.length - 1 ? (
            <button type="button" className="crs-btn" disabled={!canAdvance()} onClick={() => go(stage + 1)}>
              {key === "welcome" ? "Start the assessment" : key === "statement" ? "See my profile" : "Continue"}
            </button>
          ) : (
            <button type="button" className="crs-btn" onClick={() => go(0)}>
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Helpers
   ============================================================ */

function Blank({ v, placeholder }) {
  const empty = !v;
  return (
    <span className={"crs-blank" + (empty ? " crs-blank-empty" : "")}>
      {empty ? placeholder : v}
    </span>
  );
}

function Panel({ title, sub, children }) {
  return (
    <div className="crs-panel">
      <p className="crs-panel-title">{title}</p>
      <p className="crs-panel-sub">{sub}</p>
      {children}
    </div>
  );
}

function SubList({ label, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div style={{ marginBottom: 12 }}>
      <p style={{ fontSize: 12, fontWeight: 600, color: MUTE, margin: "0 0 5px" }}>{label}</p>
      {items.map((i) => <p key={i} className="crs-li">{i}</p>)}
    </div>
  );
}

function dedupe(arr) {
  return Array.from(new Set(arr.filter(Boolean)));
}

/* Turn a full self-statement into a short strength label */
function shorten(s) {
  const map = {
    "I show up on time and prepared": "Preparation",
    "I take feedback without getting defensive": "Coachability",
    "I keep working when something is hard": "Persistence",
    "I own my mistakes without excuses": "Accountability",
    "I speak up when I have something to say": "Communication",
    "I manage my time across school and sport": "Time management",
    "I follow through on what I commit to": "Follow-through",
    "I help teammates who are struggling": "Leadership",
    "I keep track of assignments and due dates": "Organization",
    "I study before the night before": "Study habits",
    "I ask a teacher for help when I am lost": "Asking for help",
    "I stay focused during class": "Focus in class",
    "I read carefully and take notes": "Note-taking",
    "I check my work before turning it in": "Attention to detail",
    "I plan around games and travel": "Planning ahead",
    "I know what my GPA is right now": "Tracking my grades",
  };
  return map[s] || s;
}

function buildText(d) {
  const L = [];
  L.push("STUDENT-ATHLETE DISCOVERY PROFILE");
  L.push("College Recruiting Standard — Level 2: Discover");
  L.push("");
  L.push(`Name: ${d.profile.name || "—"}`);
  L.push(`Grade: ${d.profile.grade || "—"}`);
  L.push(`Sport: ${d.sport ? d.sport.name : "—"}`);
  L.push(`Position or event: ${d.profile.positions.length ? d.profile.positions.join(", ") : "—"}`);
  L.push("");
  L.push("IDENTITY STATEMENT");
  L.push(
    `I am a ${d.stmt.adj || "—"} student-athlete who brings ${d.topStrengths.join(", ") || "—"} to my team. ` +
    `Academically I am strongest in ${d.stmt.strong || "—"}. On the field I am known for ${d.stmt.known || "—"}. ` +
    `Right now I am working to improve ${d.stmt.improve || d.growth.join(" and ") || "—"}. ` +
    `The opportunity I want most is ${d.stmt.matters || "—"}.`
  );
  const blk = (t, items) => {
    if (!items || !items.length) return;
    L.push(""); L.push(t.toUpperCase());
    items.forEach((i) => L.push("  - " + i));
  };
  blk("Defining strengths", d.topStrengths);
  blk("Athletic signature skills", d.signature);
  blk("Strong subjects", d.subjects);
  blk("Self-selected traits", d.traits);
  blk("Growth priorities", d.growth);
  blk("Skill development priorities", d.develop);
  blk("Flagged for coach confirmation", d.coachCheck);
  blk("Opportunities not yet used", d.opportunities);
  blk("Resources already in use", d.inUse);
  blk("Barriers I control", d.barriers.filter((b) => d.control[b] === "own"));
  blk("Barriers I can influence", d.barriers.filter((b) => d.control[b] === "influence"));
  blk("Barriers needing support", d.barriers.filter((b) => d.control[b] === "support"));
  blk("Support team", d.supports);
  return L.join("\n");
}
