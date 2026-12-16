import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level IV: Recruit Ready — Wheel of Recruiting Success
   Digital build of Be Recruitable Tool Kit pages 7-3 through 7-5.

   Design constraint: this instrument measures what a student is
   DOING, never how good an athlete they are. No talent judgment,
   no verdict, no total "recruitability score."
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const STORE = "crs:wheel:v1";

const SCALE = ["Not yet", "Sometimes", "Usually", "Consistently"];

/* Eight areas, in wheel order starting at 12 o'clock.
   Four behavioural statements each — all things a student controls. */
const AREAS = [
  {
    key: "athletic", label: "Athletic Development", short: "Athletic", color: "#D69E2E",
    blurb: "Not how good you are. What you are doing to get better.",
    items: [
      "I train on my own beyond required team practice",
      "I have asked a coach what I need to improve, and I am working on it",
      "I track my progress with numbers, times, or film",
      "I regularly train or compete against people better than me",
    ],
  },
  {
    key: "exposure", label: "Recruitment & Exposure", short: "Exposure", color: "#C2703A",
    blurb: "Whether coaches can actually find you.",
    items: [
      "I have current film that shows what I actually do in games",
      "I have contacted college coaches myself, not through someone else",
      "I have submitted a recruiting questionnaire or built a profile",
      "I have competed somewhere college coaches could realistically see me",
    ],
  },
  {
    key: "mental", label: "Mental Toughness & Focus", short: "Mental", color: "#A8443F",
    blurb: "How you respond when things go wrong.",
    items: [
      "I recover quickly after a mistake instead of carrying it",
      "I keep working when I am not getting the outcome I want",
      "I compete the same way when no one is watching",
      "I take hard criticism without shutting down",
    ],
  },
  {
    key: "character", label: "Character & Leadership", short: "Character", color: "#8C3A6B",
    blurb: "What coaches ask your coach about.",
    items: [
      "I would be comfortable with a college coach seeing everything on my social media",
      "Teammates come to me when something is wrong",
      "I hold myself accountable without being asked",
      "I treat officials, opponents, and teammates the same way when I am losing",
    ],
  },
  {
    key: "time", label: "Time Management & Balance", short: "Time", color: "#5B4B7A",
    blurb: "Whether you could carry a college workload.",
    items: [
      "I plan my week around games, travel, and deadlines",
      "I turn work in on time during season, not just off season",
      "I get enough sleep on school nights",
      "I could add more training hours to my current schedule without something breaking",
    ],
  },
  {
    key: "support", label: "Support System", short: "Support", color: "#2E5E8C",
    blurb: "Nobody does this alone.",
    items: [
      "There is an adult I can ask recruiting questions",
      "My family knows what my goals are and what they would cost",
      "My coach would advocate for me to a college coach",
      "I have asked someone for honest feedback in the last month",
    ],
  },
  {
    key: "academic", label: "Academic Achievement", short: "Academic", color: "#2E6E7E",
    blurb: "Eligibility is not optional, and it is not the same as your report card.",
    items: [
      "I know my current GPA and how my NCAA core GPA differs from it",
      "I take the most challenging courses I can handle",
      "I ask for help before a grade becomes a problem",
      "I have mapped my four-year course plan with my counselor",
    ],
  },
  {
    key: "fit", label: "College Fit & Decision-Making", short: "Fit", color: "#3F7A5A",
    blurb: "Knowing what you are looking for, and how the process works.",
    items: [
      "I can name specific schools and say why they fit me",
      "I understand the recruiting rules and timeline for my sport",
      "I know what my family can realistically afford",
      "I could describe myself to a coach in thirty seconds without notes",
    ],
  },
];

/* Actions offered for the two lowest areas */
const ACTIONS = {
  athletic: ["Ask your coach for the one thing to work on this month", "Film one full game and watch it", "Write down a measurable benchmark for your position"],
  exposure: ["Cut a three-minute highlight with your best five plays first", "Send one introduction email with film attached", "Fill out one recruiting questionnaire this week"],
  mental: ["Name your reset routine after a mistake and use it in one practice", "Ask a teammate how you look after things go wrong"],
  character: ["Audit your social media as if a coach were reading it", "Volunteer for something on your team nobody wants to do"],
  time: ["Build one week's schedule in advance, including travel", "Move your bedtime thirty minutes earlier for a week"],
  support: ["Name three adults who would speak for you, and tell them your goals", "Ask one of them for honest feedback this week"],
  academic: ["Look up your GPA today", "Book a counselor meeting about your four-year plan", "Calculate your NCAA core GPA"],
  fit: ["Name five schools and one reason each", "Read the recruiting calendar for your sport", "Run one net price calculator with a parent"],
};

/* raw 4–16 → 1–10 wheel score */
const toTen = (raw) => Math.round((((raw - 4) / 12) * 9 + 1) * 10) / 10;

const BANDS = [
  { min: 9, t: "Excellent, ready for the next level" },
  { min: 7, t: "Strong but not elite" },
  { min: 4, t: "Average but could improve" },
  { min: 0, t: "Needs major improvement" },
];
const bandOf = (v) => BANDS.find((b) => v >= b.min).t;

export default function RecruitingWheel() {
  const [view, setView] = useState("intro");
  const [openArea, setOpenArea] = useState(0);
  const [ratings, setRatings] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [storeOk, setStoreOk] = useState(true);
  const [who, setWho] = useState({ name: "", grade: "", sport: "" });
  const [msg, setMsg] = useState("");
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const r = await window.storage.get(STORE);
        if (live && r && r.value) {
          const d = JSON.parse(r.value);
          setRatings(d.ratings || {});
          if (d.who) setWho(d.who);
        }
      } catch { if (live) setStoreOk(false); }
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORE, JSON.stringify({ ratings, who, at: Date.now() })); }
      catch { setStoreOk(false); }
    })();
  }, [ratings, who, loaded]);

  const rawOf = (a) => a.items.reduce((s, it) => s + (ratings[a.key + "|" + it] || 0), 0);
  const doneOf = (a) => a.items.filter((it) => ratings[a.key + "|" + it]).length;
  const allDone = AREAS.every((a) => doneOf(a) === 4);

  const scores = useMemo(() => {
    const o = {};
    AREAS.forEach((a) => { o[a.key] = doneOf(a) === 4 ? toTen(rawOf(a)) : null; });
    return o;
  }, [ratings]);

  const filled = AREAS.filter((a) => scores[a.key] !== null);
  const avg = filled.length ? filled.reduce((s, a) => s + scores[a.key], 0) / filled.length : null;
  const sorted = [...filled].sort((a, b) => scores[a.key] - scores[b.key]);
  const lowest = sorted.slice(0, 2);
  const highest = sorted.slice(-1)[0];
  const spread = filled.length >= 2 ? scores[sorted[sorted.length - 1].key] - scores[sorted[0].key] : 0;

  const setRating = (aKey, item, v) =>
    setRatings((p) => ({ ...p, [aKey + "|" + item]: p[aKey + "|" + item] === v ? undefined : v }));

  const nav = (v) => { setView(v); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };

  /* ---------- wheel geometry ---------- */
  const SZ = 340, C = SZ / 2, R = 118;
  const pt = (i, v) => {
    const ang = (-90 + i * 45) * Math.PI / 180;
    const r = (v / 10) * R;
    return [C + r * Math.cos(ang), C + r * Math.sin(ang)];
  };
  const axisEnd = (i, mult = 1) => {
    const ang = (-90 + i * 45) * Math.PI / 180;
    return [C + R * mult * Math.cos(ang), C + R * mult * Math.sin(ang)];
  };
  const polygon = AREAS.map((a, i) => pt(i, scores[a.key] ?? 0).join(",")).join(" ");

  /* ---------- export ----------
     Builds a standalone one-page SVG. Every style is an attribute, not a
     CSS class, so the file renders correctly outside this app and can be
     rasterised to PNG without losing formatting. */
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const FONT = "Georgia, 'Times New Roman', serif";
  const SANS = "Helvetica, Arial, sans-serif";

  const buildSheet = () => {
    const W = 700, H = 940;
    const wc = W / 2, wcy = 300, WR = 130;
    const p2 = (i, v) => {
      const ang = (-90 + i * 45) * Math.PI / 180, r = (v / 10) * WR;
      return [wc + r * Math.cos(ang), wcy + r * Math.sin(ang)];
    };
    const ax = (i, m = 1) => {
      const ang = (-90 + i * 45) * Math.PI / 180;
      return [wc + WR * m * Math.cos(ang), wcy + WR * m * Math.sin(ang)];
    };
    const poly = AREAS.map((a, i) => p2(i, scores[a.key] ?? 0).map((n) => n.toFixed(1)).join(",")).join(" ");
    const today = new Date().toLocaleDateString();

    let o = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
    o += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    o += `<rect x="0" y="0" width="${W}" height="62" fill="${NAVY}"/>`;
    o += `<text x="34" y="30" font-family="${SANS}" font-size="12" font-weight="bold" letter-spacing="1.2" fill="${GOLD_LT}">COLLEGE RECRUITING STANDARD</text>`;
    o += `<text x="34" y="48" font-family="${SANS}" font-size="11" fill="#A9B8CE">Level IV Recruit Ready · Wheel of Recruiting Success</text>`;
    o += `<text x="${W - 34}" y="48" text-anchor="end" font-family="${SANS}" font-size="11" fill="#A9B8CE">${esc(today)}</text>`;

    o += `<text x="34" y="100" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}">${esc(who.name || "My wheel")}</text>`;
    const sub = [who.grade, who.sport].filter(Boolean).join("  ·  ");
    if (sub) o += `<text x="34" y="122" font-family="${SANS}" font-size="13" fill="${MUTE}">${esc(sub)}</text>`;
    o += `<line x1="34" y1="140" x2="${W - 34}" y2="140" stroke="${LINE}" stroke-width="1"/>`;

    [2, 4, 6, 8, 10].forEach((ring) => {
      o += `<circle cx="${wc}" cy="${wcy}" r="${((ring / 10) * WR).toFixed(1)}" fill="none" stroke="${LINE}" stroke-width="1"/>`;
    });
    AREAS.forEach((a, i) => {
      const [x, y] = ax(i);
      o += `<line x1="${wc}" y1="${wcy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${LINE}" stroke-width="1"/>`;
    });
    o += `<polygon points="${poly}" fill="${GOLD}" fill-opacity="0.22" stroke="${GOLD}" stroke-width="2.5" stroke-linejoin="round"/>`;
    AREAS.forEach((a, i) => {
      if (scores[a.key] === null) return;
      const [x, y] = p2(i, scores[a.key]);
      o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${a.color}" stroke="#fff" stroke-width="2"/>`;
    });
    AREAS.forEach((a, i) => {
      const [x, y] = ax(i, 1.28);
      const anchor = Math.abs(x - wc) < 8 ? "middle" : x > wc ? "start" : "end";
      o += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-family="${SANS}" font-size="11" font-weight="bold" fill="${MUTE}">${esc(a.short)}</text>`;
      o += `<text x="${x.toFixed(1)}" y="${(y + 18).toFixed(1)}" text-anchor="${anchor}" font-family="${SANS}" font-size="12" font-weight="bold" fill="${a.color}">${scores[a.key] === null ? "—" : scores[a.key]}</text>`;
    });

    let y = 500;
    o += `<text x="34" y="${y}" font-family="${SANS}" font-size="11" font-weight="bold" letter-spacing="0.8" fill="${MUTE}">THE EIGHT AREAS</text>`;
    y += 20;
    AREAS.forEach((a) => {
      const v = scores[a.key] ?? 0;
      o += `<text x="34" y="${y + 9}" font-family="${SANS}" font-size="12" fill="${INK}">${esc(a.label)}</text>`;
      o += `<rect x="330" y="${y}" width="260" height="9" rx="4" fill="#E6EAF1"/>`;
      o += `<rect x="330" y="${y}" width="${((v / 10) * 260).toFixed(1)}" height="9" rx="4" fill="${a.color}"/>`;
      o += `<text x="${W - 34}" y="${y + 9}" text-anchor="end" font-family="${SANS}" font-size="12" font-weight="bold" fill="${a.color}">${scores[a.key] === null ? "—" : scores[a.key]}</text>`;
      y += 26;
    });

    if (allDone) {
      y += 14;
      o += `<rect x="34" y="${y}" width="${W - 68}" height="66" fill="#FBFCFD" stroke="${LINE}"/>`;
      o += `<rect x="34" y="${y}" width="3" height="66" fill="${GOLD}"/>`;
      o += `<text x="50" y="${y + 24}" font-family="${SANS}" font-size="12" font-weight="bold" fill="${INK}">Average ${avg.toFixed(1)} — ${esc(bandOf(avg).toLowerCase())}</text>`;
      o += `<text x="50" y="${y + 44}" font-family="${SANS}" font-size="11.5" fill="${MUTE}">Gap between highest and lowest: ${spread.toFixed(1)} points. A wheel rolls as well as its flattest side.</text>`;
      y += 88;
      o += `<text x="34" y="${y}" font-family="${SANS}" font-size="11" font-weight="bold" letter-spacing="0.8" fill="${MUTE}">FOCUS AREAS</text>`;
      y += 20;
      lowest.forEach((a) => {
        o += `<circle cx="39" cy="${y + 4}" r="4" fill="${a.color}"/>`;
        o += `<text x="52" y="${y + 8}" font-family="${SANS}" font-size="12.5" font-weight="bold" fill="${INK}">${esc(a.label)} — ${scores[a.key]}</text>`;
        y += 20;
        o += `<text x="52" y="${y + 8}" font-family="${SANS}" font-size="11.5" fill="${MUTE}">${esc(ACTIONS[a.key][0])}</text>`;
        y += 26;
      });
    }

    o += `<text x="34" y="${H - 24}" font-family="${SANS}" font-size="10" fill="${MUTE}">This measures recruiting habits, not athletic talent. Retake at the end of each level.</text>`;
    o += `</svg>`;
    return { svg: o, W, H };
  };

  const fileName = (ext) =>
    `recruiting-wheel-${(who.name || "student").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.${ext}`;

  const saveBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const downloadSVG = () => {
    try {
      saveBlob(new Blob([buildSheet().svg], { type: "image/svg+xml" }), fileName("svg"));
      setMsg("Saved as an SVG. It stays sharp at any size — good for printing or dropping into a document.");
    } catch { setMsg("That download did not work here. Try the text summary instead."); }
  };

  const downloadPNG = () => {
    try {
      const { svg, W, H } = buildSheet();
      const img = new Image();
      const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      img.onload = () => {
        const s = 2;
        const cv = document.createElement("canvas");
        cv.width = W * s; cv.height = H * s;
        const ctx = cv.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.drawImage(img, 0, 0, cv.width, cv.height);
        cv.toBlob((b) => {
          if (b) { saveBlob(b, fileName("png")); setMsg("Saved as a PNG. Print it, or share it with a coach or counselor."); }
          else setMsg("The image could not be created here. Try the SVG or the text summary.");
        }, "image/png");
      };
      img.onerror = () => setMsg("The image could not be created here. Try the SVG or the text summary.");
      img.src = url;
    } catch { setMsg("The image could not be created here. Try the SVG or the text summary."); }
  };

  const printSheet = () => {
    try { window.print(); }
    catch { setMsg("Printing is blocked here. Download the PNG and print that instead."); }
  };

  const textSummary = () => {
    const L = [];
    L.push("WHEEL OF RECRUITING SUCCESS");
    L.push("College Recruiting Standard · Level IV Recruit Ready");
    L.push("");
    if (who.name) L.push(`Name: ${who.name}`);
    if (who.grade) L.push(`Grade: ${who.grade}`);
    if (who.sport) L.push(`Sport: ${who.sport}`);
    L.push(`Date: ${new Date().toLocaleDateString()}`);
    L.push("");
    L.push("SCORES (out of 10)");
    AREAS.forEach((a) => L.push(`  ${a.label.padEnd(32, ".")} ${scores[a.key] === null ? "—" : scores[a.key]}`));
    if (allDone) {
      L.push("");
      L.push(`Average: ${avg.toFixed(1)} — ${bandOf(avg)}`);
      L.push(`Gap between highest and lowest: ${spread.toFixed(1)}`);
      L.push("");
      L.push("FOCUS AREAS");
      lowest.forEach((a) => {
        L.push(`  ${a.label} (${scores[a.key]})`);
        L.push(`    Next action: ${ACTIONS[a.key][0]}`);
      });
    }
    L.push("");
    L.push("This measures recruiting habits, not athletic talent.");
    return L.join("\n");
  };

  return (
    <div className="rw">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .rw{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};
          min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .rw *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;
          border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;font-weight:700;margin:0 0 11px;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:20px;line-height:1.25;font-weight:600;margin:0 0 7px;}
        h3.t{font-size:14px;font-weight:600;margin:22px 0 8px;}
        .k{font-size:12px;color:${MUTE};font-weight:500;margin:0 0 5px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;color:#33455F;margin:0 0 15px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .chips{display:flex;flex-wrap:wrap;gap:5px;}
        .chip{font-family:inherit;font-size:11.5px;padding:7px 10px;border:1px solid ${LINE};border-radius:16px;
          background:#fff;color:${INK};cursor:pointer;}
        .chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .it{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 13px 10px;margin-bottom:7px;}
        .itt{font-size:13.5px;line-height:1.45;font-weight:500;margin:0 0 9px;}
        .opts{display:flex;gap:4px;}
        .opt{flex:1;font-family:inherit;font-size:11px;line-height:1.2;padding:8px 3px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .opt:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;
          cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:6px 11px;border:1px solid ${LINE};border-radius:2px;
          background:#fff;color:${MUTE};cursor:pointer;}
        .wheelbox{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:8px 4px 12px;margin-bottom:10px;}
        .wl{font-size:9.5px;font-weight:600;fill:${MUTE};}
        .prow{display:flex;align-items:center;gap:9px;padding:8px 0;border-bottom:1px solid #EDF0F5;}
        .prow:last-child{border-bottom:none;}
        .pl{font-size:12.5px;flex:0 0 96px;line-height:1.3;}
        .pt{flex:1;height:7px;background:#E6EAF1;border-radius:4px;overflow:hidden;}
        .pv{font-size:12px;flex:0 0 30px;text-align:right;font-weight:700;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;
          padding:13px 14px;margin-bottom:9px;}
        .act{display:flex;gap:9px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #EDF0F5;}
        .act:last-child{border-bottom:none;}
        .dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;margin-top:6px;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:720px;margin:0 auto;display:flex;gap:8px;}
        .gate{font-size:12.5px;color:${MUTE};text-align:center;margin:0 0 8px;}
        .inp{font-family:inherit;font-size:14px;padding:10px 11px;border:1px solid ${LINE};
          border-radius:3px;background:#fff;color:${INK};min-width:0;}
        .inp:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .pre{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;line-height:1.6;
          white-space:pre-wrap;background:#fff;border:1px solid ${LINE};padding:14px;border-radius:3px;
          color:${INK};user-select:text;margin:0 0 10px;}
        @media print{
          .rw{background:#fff;padding:0;}
          .bar,.ft,.noprint,.tabs{display:none !important;}
          .w{max-width:100%;padding:0;}
          .card,.fl,.wheelbox{break-inside:avoid;border-color:#ccc;}
          .n,.lead{color:#333;}
        }
        @media (prefers-reduced-motion:reduce){.rw *{transition:none!important;}}
        @media (max-width:430px){h1.t{font-size:22px;} .opt{font-size:10px;} .pl{flex:0 0 80px;font-size:11.5px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level IV · Recruit Ready<br />Be Recruitable</span>
        </div>
        <div className="tabs">
          {[["intro", "Start"], ["rate", "Rate yourself"], ["wheel", "My wheel"], ["coaches", "What coaches look for"]]
            .map(([v, t]) => (
              <button key={v} type="button" className="tb" onClick={() => nav(v)}
                style={{ color: view === v ? "#fff" : "#8FA3BF",
                  borderBottomColor: view === v ? GOLD : "transparent",
                  fontWeight: view === v ? 600 : 500 }}>{t}</button>
            ))}
        </div>
      </div>

      <div className="w">

        {/* ---------- INTRO ---------- */}
        {view === "intro" && (
          <div>
            <h1 className="t">Being recruitable is a set of habits, not a verdict.</h1>
            <p className="lead">
              This wheel will not tell you whether you are good enough. No honest tool can, and the
              ones that claim to are selling something.
            </p>
            <p className="n">
              What it does measure is everything else a coach is evaluating — whether you can be
              found, whether you would survive the workload, whether your coach would vouch for you,
              whether you know what you are looking for. Eight areas, four questions each. All of
              them are things you control.
            </p>

            <div className="fl">
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>Talent is not on this wheel</p>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                The athletic area asks what you are doing to develop — training beyond practice,
                seeking feedback, tracking progress — not how good you are. Your coaches judge that.
                This measures the part that is yours.
              </p>
            </div>

            <h3 className="t">The eight areas</h3>
            <div className="card">
              {AREAS.map((a) => (
                <div key={a.key} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0" }}>
                  <span className="dot" style={{ background: a.color }} />
                  <div>
                    <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 2px" }}>{a.label}</p>
                    <p style={{ fontSize: 12, color: MUTE, margin: 0, lineHeight: 1.45 }}>{a.blurb}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="n">
              A low number in ninth grade is the correct result, not a bad one. Come back to this
              each year — the shape changing is the point.
            </p>
            {!storeOk && <p className="n" style={{ color: FLAG }}>
              Saving is unavailable, so this will only last the session.</p>}
          </div>
        )}

        {/* ---------- RATE ---------- */}
        {view === "rate" && (
          <div>
            <p className="k">Area {openArea + 1} of 8</p>
            <h2 className="t">{AREAS[openArea].label}</h2>
            <p className="n">{AREAS[openArea].blurb}</p>

            <div className="chips" style={{ marginBottom: 14 }}>
              {AREAS.map((a, i) => {
                const on = openArea === i, d = doneOf(a);
                return (
                  <button key={a.key} type="button" className="chip" onClick={() => setOpenArea(i)}
                    style={{ background: on ? a.color : d === 4 ? "#EDF3EE" : "#fff",
                      color: on ? "#fff" : INK, borderColor: on ? a.color : d === 4 ? GREEN : LINE,
                      fontWeight: on ? 600 : 400 }}>
                    {a.short} {d === 4 ? "✓" : d > 0 ? d : ""}
                  </button>
                );
              })}
            </div>

            {AREAS[openArea].items.map((it) => {
              const id = AREAS[openArea].key + "|" + it;
              const v = ratings[id];
              return (
                <div key={it} className="it">
                  <p className="itt">{it}</p>
                  <div className="opts">
                    {SCALE.map((lab, i) => {
                      const val = i + 1, on = v === val;
                      return (
                        <button key={lab} type="button" className="opt" aria-pressed={on}
                          onClick={() => setRating(AREAS[openArea].key, it, val)}
                          style={{ background: on ? AREAS[openArea].color : "#fff",
                            color: on ? "#fff" : MUTE,
                            borderColor: on ? AREAS[openArea].color : LINE,
                            fontWeight: on ? 600 : 400 }}>{lab}</button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {doneOf(AREAS[openArea]) === 4 && (
              <div className="card" style={{ display: "flex", justifyContent: "space-between",
                alignItems: "center", borderLeft: `3px solid ${AREAS[openArea].color}` }}>
                <span style={{ fontSize: 13, color: MUTE }}>{AREAS[openArea].short} score</span>
                <span style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 22,
                  fontWeight: 700, color: AREAS[openArea].color }}>
                  {scores[AREAS[openArea].key]}<span style={{ fontSize: 13, color: MUTE }}> / 10</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* ---------- WHEEL ---------- */}
        {view === "wheel" && (
          <div>
            <h1 className="t">Your wheel</h1>
            {!allDone && (
              <p className="n">
                {filled.length} of 8 areas complete. The shape fills in as you finish each one.
              </p>
            )}

            <div className="wheelbox">
              <svg viewBox={`0 0 ${SZ} ${SZ}`} width="100%" role="img"
                aria-label="Wheel of Recruiting Success radar chart">
                {[2, 4, 6, 8, 10].map((ring) => (
                  <circle key={ring} cx={C} cy={C} r={(ring / 10) * R}
                    fill="none" stroke={LINE} strokeWidth="1" />
                ))}
                {AREAS.map((a, i) => {
                  const [x, y] = axisEnd(i);
                  return <line key={a.key} x1={C} y1={C} x2={x} y2={y} stroke={LINE} strokeWidth="1" />;
                })}
                {filled.length >= 3 && (
                  <polygon points={polygon} fill={GOLD} fillOpacity="0.22"
                    stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
                )}
                {AREAS.map((a, i) => {
                  if (scores[a.key] === null) return null;
                  const [x, y] = pt(i, scores[a.key]);
                  return <circle key={a.key} cx={x} cy={y} r="4.5" fill={a.color}
                    stroke="#fff" strokeWidth="1.5" />;
                })}
                {AREAS.map((a, i) => {
                  const [x, y] = axisEnd(i, 1.30);
                  const anchor = Math.abs(x - C) < 6 ? "middle" : x > C ? "start" : "end";
                  return (
                    <text key={a.key} x={x} y={y + 3} className="wl" textAnchor={anchor}>
                      {a.short}
                    </text>
                  );
                })}
                {[2, 6, 10].map((ring) => (
                  <text key={ring} x={C + (ring / 10) * R} y={C + 12} className="wl"
                    textAnchor="middle" fillOpacity="0.6">{ring}</text>
                ))}
              </svg>
            </div>

            <div className="card">
              {AREAS.map((a) => (
                <div key={a.key} className="prow">
                  <span className="pl">{a.short}</span>
                  <span className="pt">
                    <span style={{ width: ((scores[a.key] ?? 0) / 10) * 100 + "%", height: "100%",
                      display: "block", background: a.color }} />
                  </span>
                  <span className="pv" style={{ color: scores[a.key] === null ? MUTE : a.color }}>
                    {scores[a.key] === null ? "—" : scores[a.key]}
                  </span>
                </div>
              ))}
            </div>

            {allDone && (
              <>
                <div className="fl">
                  <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>
                    Read the shape, not the size
                  </p>
                  <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                    A wheel this shape rolls as well as its flattest side. Your average is{" "}
                    {avg.toFixed(1)} — {bandOf(avg).toLowerCase()} — but the number that matters is
                    the gap between your highest and lowest, which is {spread.toFixed(1)} points.
                    {spread >= 4
                      ? " That is a lopsided wheel. The low area is holding back everything you have built in the high one."
                      : " That is a reasonably balanced wheel."}
                  </p>
                </div>

                <div className="card" style={{ borderLeft: `3px solid ${GREEN}` }}>
                  <p style={{ fontSize: 11.5, fontWeight: 700, color: MUTE, margin: "0 0 4px" }}>
                    STRONGEST
                  </p>
                  <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 17,
                    fontWeight: 600, margin: "0 0 3px" }}>{highest.label}</p>
                  <p style={{ fontSize: 13, color: MUTE, margin: 0 }}>
                    {scores[highest.key]} of 10 — {bandOf(scores[highest.key]).toLowerCase()}
                  </p>
                </div>

                <h3 className="t">Where the work is</h3>
                <p className="n">
                  Your two lowest areas. Pick one — not both — and choose a single action.
                </p>
                {lowest.map((a) => (
                  <div key={a.key} className="card" style={{ borderLeft: `3px solid ${a.color}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "baseline", marginBottom: 8 }}>
                      <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 17,
                        fontWeight: 600, margin: 0 }}>{a.label}</p>
                      <span style={{ fontSize: 15, fontWeight: 700, color: a.color }}>
                        {scores[a.key]}
                      </span>
                    </div>
                    {a.items.filter((it) => (ratings[a.key + "|" + it] || 0) <= 2).length > 0 && (
                      <>
                        <p style={{ fontSize: 11.5, fontWeight: 700, color: MUTE, margin: "0 0 5px" }}>
                          WHAT YOU RATED LOWEST
                        </p>
                        {a.items.filter((it) => (ratings[a.key + "|" + it] || 0) <= 2).map((it) => (
                          <div key={it} className="act">
                            <span className="dot" style={{ background: a.color }} />
                            <span style={{ fontSize: 13, lineHeight: 1.45 }}>{it}</span>
                          </div>
                        ))}
                      </>
                    )}
                    <p style={{ fontSize: 11.5, fontWeight: 700, color: MUTE, margin: "12px 0 5px" }}>
                      ONE THING YOU COULD DO
                    </p>
                    {ACTIONS[a.key].map((act) => (
                      <div key={act} className="act">
                        <span className="dot" style={{ background: GOLD }} />
                        <span style={{ fontSize: 13, lineHeight: 1.45 }}>{act}</span>
                      </div>
                    ))}
                  </div>
                ))}

                <p className="n" style={{ marginTop: 14 }}>
                  Take one of these into your Goal Stack as a weekly habit. Then retake this wheel at
                  the end of the level and watch the shape change.
                </p>

                <h3 className="t">Save or print your wheel</h3>
                <p className="n">
                  Add your name so the sheet is identifiable, then download a one-page version with
                  the wheel, all eight scores, and your focus areas.
                </p>
                <div className="card noprint">
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 11 }}>
                    <input className="inp" style={{ flex: "2 1 150px" }} value={who.name}
                      placeholder="Your name"
                      onChange={(e) => setWho({ ...who, name: e.target.value })} />
                    <input className="inp" style={{ flex: "1 1 80px" }} value={who.grade}
                      placeholder="Grade"
                      onChange={(e) => setWho({ ...who, grade: e.target.value })} />
                    <input className="inp" style={{ flex: "1 1 100px" }} value={who.sport}
                      placeholder="Sport"
                      onChange={(e) => setWho({ ...who, sport: e.target.value })} />
                  </div>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    <button type="button" className="btn" style={{ flex: "1 1 130px", background: GOLD }}
                      onClick={downloadPNG}>Download image</button>
                    <button type="button" className="mini" style={{ padding: "12px 14px" }}
                      onClick={downloadSVG}>SVG</button>
                    <button type="button" className="mini" style={{ padding: "12px 14px" }}
                      onClick={printSheet}>Print</button>
                    <button type="button" className="mini" style={{ padding: "12px 14px" }}
                      onClick={() => setShowText(!showText)}>
                      {showText ? "Hide text" : "Text"}
                    </button>
                  </div>
                  {msg && (
                    <p style={{ fontSize: 12.5, lineHeight: 1.5, color: MUTE, margin: "11px 0 0" }}>{msg}</p>
                  )}
                  <p style={{ fontSize: 11.5, lineHeight: 1.5, color: MUTE, margin: "11px 0 0" }}>
                    The image is the most reliable option on a phone — save it, then print or share it
                    from there.
                  </p>
                </div>

                {showText && (
                  <pre className="pre">{textSummary()}</pre>
                )}
              </>
            )}
          </div>
        )}

        {/* ---------- WHAT COACHES LOOK FOR ---------- */}
        {view === "coaches" && (
          <div>
            <h1 className="t">What coaches are really looking for</h1>
            <p className="n">
              Coaches evaluate prospects in four areas that go beyond talent. Two of them you control
              entirely.
            </p>

            {[
              { t: "Academics", q: "If you can't get accepted or stay eligible, your athletic talent doesn't matter.",
                rows: ["GPA and class rank", "Course rigor — are you challenging yourself?",
                  "NCAA Eligibility Center compliance", "Ability to manage time, travel, and academic load"] },
              { t: "Athletic ability", q: "Coaches recruit for where you're headed, not just where you are today.",
                rows: ["Technical skills — sport-specific fundamentals", "Tactical understanding — positioning, decision-making, game IQ",
                  "Physicality — speed, strength, endurance", "Work ethic, consistency, and ability to compete at the next level",
                  "Potential for growth and coachability"] },
              { t: "Attitude and character", q: "Coaches recruit attitude as much as they recruit talent.",
                rows: ["Body language and response to adversity", "Coachability — do you accept feedback and adjust?",
                  "Leadership, sportsmanship, and team-first mentality", "Accountability, discipline, and work ethic",
                  "Social media presence and off-field behavior"] },
              { t: "Fit", q: "You're not trying to get recruited by every program — just the right one.",
                rows: ["Does your playing style match their system?", "Do your goals align with the program's goals?",
                  "Do you fit the academic and cultural environment?", "Will you mesh with current team dynamics?",
                  "Can the school meet your financial needs?"] },
            ].map((sec) => (
              <div key={sec.t} className="card">
                <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 17,
                  fontWeight: 600, margin: "0 0 9px" }}>{sec.t}</p>
                {sec.rows.map((r) => (
                  <div key={r} className="act">
                    <span className="dot" style={{ background: GOLD }} />
                    <span style={{ fontSize: 13, lineHeight: 1.45 }}>{r}</span>
                  </div>
                ))}
                <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontStyle: "italic",
                  fontSize: 13.5, lineHeight: 1.5, color: NAVY2, margin: "11px 0 0",
                  paddingTop: 10, borderTop: `1px solid ${LINE}` }}>{sec.q}</p>
              </div>
            ))}

            <div className="fl">
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>
                One thing that changed
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                SAT and ACT scores are no longer part of NCAA initial eligibility for Division I or
                II — that changed permanently in January 2023, and core course GPA is now the only
                academic threshold. Test scores can still matter for admission and merit aid, which
                is a separate question.
              </p>
            </div>

            <p className="n">
              Being recruitable means being someone a coach can trust to compete, grow, and represent
              their program. Talent gets noticed. Attitude and effort seal the deal.
            </p>
          </div>
        )}
      </div>

      <div className="ft">
        {view === "rate" && doneOf(AREAS[openArea]) < 4 && (
          <p className="gate">Answer all four to score this area.</p>
        )}
        <div className="fi">
          {view === "intro" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("rate")}>
              Start the assessment
            </button>
          )}
          {view === "rate" && (
            <>
              {openArea > 0 && (
                <button type="button" className="btn gh" onClick={() => { setOpenArea(openArea - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                  Back
                </button>
              )}
              {openArea < 7 ? (
                <button type="button" className="btn" style={{ flex: 1 }}
                  disabled={doneOf(AREAS[openArea]) < 4}
                  onClick={() => { setOpenArea(openArea + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                  Next area
                </button>
              ) : (
                <button type="button" className="btn" style={{ flex: 1 }}
                  disabled={!allDone} onClick={() => nav("wheel")}>
                  {allDone ? "See my wheel" : "Finish every area first"}
                </button>
              )}
            </>
          )}
          {view === "wheel" && (
            <>
              <button type="button" className="btn gh" onClick={() => nav("coaches")}>Coaches</button>
              <button type="button" className="btn" style={{ flex: 1 }}
                onClick={() => { setOpenArea(0); nav("rate"); }}>
                {allDone ? "Retake" : "Keep rating"}
              </button>
            </>
          )}
          {view === "coaches" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("wheel")}>
              My wheel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
