import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level IV: Recruit Ready — Brand Builder
   Student-Athlete Profile Builder (Brand Builder Tool Kit 8-10)
   Strengths follow the Dependable Strengths approach: a strength
   is only real if you can point to when you demonstrated it.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", FLAG = "#8C3A3A";
const STORE = "crs:profile:v1";
const SANS = "Helvetica, Arial, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

const STAT_PRESETS = {
  General: ["Height", "Weight"],
  Football: ["Height", "Weight", "40 yd dash", "Bench", "Vertical"],
  "Soccer / Lacrosse / Field hockey": ["Height", "Weight", "40 yd dash", "Dominant foot"],
  Basketball: ["Height", "Weight", "Wingspan", "Vertical"],
  "Volleyball": ["Height", "Approach touch", "Block touch", "Vertical"],
  "Baseball / Softball": ["Height", "Weight", "Exit velo", "60 yd dash", "Throwing velo"],
  "Track / Cross country": ["Height", "Weight", "Best event", "Personal record"],
  "Swimming": ["Height", "Best event", "Personal record", "Second event"],
  "Wrestling": ["Height", "Weight class", "Record"],
  "Golf": ["Height", "Scoring average", "Handicap index", "Best 18-hole score", "Driving distance"],
  "Tennis": ["Height", "Dominant hand", "Backhand", "UTR rating", "Singles record"],
};

const GROUPS = [
  { key: "tech", label: "Technical Strengths",
    hint: "What you can physically do. Skills a coach would see in one game." },
  { key: "tact", label: "Tactical Strengths",
    hint: "How you think during competition. Decisions, reads, positioning." },
  { key: "char", label: "Character Strengths",
    hint: "How you show up. What your coach would tell a college coach." },
  { key: "lead", label: "Leadership Qualities",
    hint: "Your effect on the people around you." },
];

/* Defined at module scope on purpose. A component declared inside the render
   function is a new type on every keystroke, so React unmounts and remounts the
   input — which drops focus and closes the keyboard on mobile. */
function Field({ label, value, onChange, note }) {
  return (
    <div className="fd">
      <label className="lb">{label}</label>
      {note && <p className="hint">{note}</p>}
      <input className="inp" value={value}
        onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function AreaField({ label, value, onChange, note, minH }) {
  return (
    <div className="fd">
      <label className="lb">{label}</label>
      {note && <p className="hint">{note}</p>}
      <textarea className="inp ta" value={value}
        style={minH ? { minHeight: minH } : undefined}
        onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const blankStrength = () => ({ label: "", desc: "" });
const initStrengths = () =>
  Object.fromEntries(GROUPS.map((g) => [g.key, [blankStrength(), blankStrength(), blankStrength()]]));

export default function ProfileBuilder() {
  const [tab, setTab] = useState("basics");
  const [d, setD] = useState({
    name: "", gradYear: "", teams: "", position: "",
    phone: "", email: "", city: "", website: "", social: "",
    statPreset: "General",
    stats: [{ k: "Height", v: "" }, { k: "Weight", v: "" }],
    school: "", years: "", gpa: "", rank: "", tests: "", courses: "",
    mission: "", why: "", standout: "",
  });
  const [strengths, setStrengths] = useState(initStrengths());
  const [photo, setPhoto] = useState(null);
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
          if (v.d) setD((p) => ({ ...p, ...v.d }));
          if (v.strengths) setStrengths(v.strengths);
          if (v.photo) setPhoto(v.photo);
        }
      } catch { if (live) setStoreOk(false); }
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORE, JSON.stringify({ d, strengths, photo })); }
      catch { setStoreOk(false); }
    })();
  }, [d, strengths, photo, loaded]);

  const set = (k, v) => setD((p) => ({ ...p, [k]: v }));
  const setStrength = (g, i, f, v) =>
    setStrengths((p) => ({ ...p, [g]: p[g].map((s, j) => j === i ? { ...s, [f]: v } : s) }));

  const applyPreset = (name) => {
    setD((p) => ({ ...p, statPreset: name,
      stats: STAT_PRESETS[name].map((k) => ({ k, v: p.stats.find((s) => s.k === k)?.v || "" })) }));
  };
  const setStat = (i, f, v) =>
    setD((p) => ({ ...p, stats: p.stats.map((s, j) => j === i ? { ...s, [f]: v } : s) }));
  const addStat = () => setD((p) => ({ ...p, stats: [...p.stats, { k: "", v: "" }] }));
  const delStat = (i) => setD((p) => ({ ...p, stats: p.stats.filter((_, j) => j !== i) }));

  const onPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) { setMsg("That photo is over 4 MB. Try a smaller one."); return; }
    const rd = new FileReader();
    rd.onload = () => setPhoto(rd.result);
    rd.onerror = () => setMsg("That photo could not be read.");
    rd.readAsDataURL(f);
  };

  /* ---------- quality checks ---------- */
  const filledStrengths = GROUPS.flatMap((g) => strengths[g.key].filter((s) => s.label.trim()));
  const vague = GROUPS.flatMap((g) =>
    strengths[g.key].filter((s) => s.label.trim() && s.desc.trim().split(/\s+/).filter(Boolean).length < 6));
  const emptyGroups = GROUPS.filter((g) => !strengths[g.key].some((s) => s.label.trim()));

  const required = [
    ["name", d.name], ["gradYear", d.gradYear], ["teams", d.teams],
    ["email", d.email], ["gpa", d.gpa],
  ];
  const missing = required.filter(([, v]) => !String(v).trim()).length;
  const pct = useMemo(() => {
    let have = 0, total = 0;
    const bump = (ok) => { total++; if (ok) have++; };
    bump(d.name); bump(d.gradYear); bump(d.teams); bump(d.position);
    bump(d.email); bump(d.city); bump(d.gpa); bump(d.school);
    bump(d.stats.some((s) => s.v)); bump(photo);
    bump(d.mission); bump(d.why); bump(d.standout);
    GROUPS.forEach((g) => bump(strengths[g.key].some((s) => s.label.trim())));
    return Math.round((have / total) * 100);
  }, [d, strengths, photo]);

  /* ---------- SVG builder ---------- */
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const wrap = (text, maxW, size) => {
    const per = Math.max(8, Math.floor(maxW / (size * 0.5)));
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const out = []; let line = "";
    words.forEach((w) => {
      if ((line + " " + w).trim().length <= per) line = (line + " " + w).trim();
      else { if (line) out.push(line); line = w; }
    });
    if (line) out.push(line);
    return out;
  };
  const txt = (x, y, s, size, color, opts = {}) => {
    const { weight = "normal", family = SANS, anchor = "start", italic = false } = opts;
    return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}"` +
      `${italic ? ' font-style="italic"' : ""} fill="${color}" text-anchor="${anchor}">${esc(s)}</text>`;
  };
  const block = (x, y, text, maxW, size, color, opts = {}) => {
    const lines = wrap(text, maxW, size);
    const lh = size * 1.42;
    let o = "";
    lines.forEach((l, i) => { o += txt(x, y + i * lh, l, size, color, opts); });
    return { svg: o, h: lines.length * lh };
  };

  const buildSVG = () => {
    const W = 760;
    const M = 42;                       // margin
    const LW = 196;                     // left column width
    const RX = M + LW + 34;             // right column x
    const RW = W - RX - M;              // right column width
    let o = "", leftY = 0, rightY = 0;

    /* header */
    o += `<rect x="0" y="0" width="${W}" height="8" fill="${GOLD}"/>`;
    let y = 46;
    const px = M + 40;
    if (photo) {
      o += `<clipPath id="pc"><circle cx="${px}" cy="${y + 26}" r="40"/></clipPath>`;
      o += `<image href="${photo}" x="${px - 40}" y="${y - 14}" width="80" height="80" ` +
           `preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)"/>`;
      o += `<circle cx="${px}" cy="${y + 26}" r="40" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`;
    } else {
      o += `<circle cx="${px}" cy="${y + 26}" r="40" fill="#E8EDF4" stroke="${LINE}" stroke-width="1"/>`;
      o += txt(px, y + 31, "PHOTO", 10, MUTE, { anchor: "middle", weight: "bold" });
    }
    const nx = px + 58;
    const nameLine = [d.name || "Your name", d.gradYear && `Class of ${d.gradYear}`]
      .filter(Boolean).join("  ·  ");
    o += txt(nx, y + 16, nameLine, 25, INK, { family: SERIF, weight: "bold" });
    if (d.position) o += txt(nx, y + 38, d.position, 13, GOLD, { weight: "bold" });
    const tb = block(nx, y + (d.position ? 58 : 40), d.teams, W - nx - M, 12, MUTE);
    o += tb.svg;
    y += 100;

    /* mission */
    if (d.mission.trim()) {
      const mb = block(M + 16, y + 22, `"${d.mission.trim()}"`, W - 2 * M - 32, 12.5, "#33455F",
        { family: SERIF, italic: true });
      o += `<rect x="${M}" y="${y}" width="${W - 2 * M}" height="${mb.h + 30}" fill="#FBFCFD" stroke="${LINE}"/>`;
      o += `<rect x="${M}" y="${y}" width="3" height="${mb.h + 30}" fill="${GOLD}"/>`;
      o += mb.svg;
      y += mb.h + 46;
    } else y += 10;

    const topY = y;
    leftY = topY; rightY = topY;

    const heading = (x, yy, t, w) => {
      let s = txt(x, yy, t.toUpperCase(), 10.5, NAVY, { weight: "bold" });
      s += `<line x1="${x}" y1="${yy + 7}" x2="${x + w}" y2="${yy + 7}" stroke="${GOLD}" stroke-width="1.5"/>`;
      return s;
    };

    /* left column */
    o += heading(M, leftY, "Contact", LW); leftY += 22;
    [d.email, d.phone, d.city, d.website, d.social].forEach((v) => {
      if (!v || !String(v).trim()) return;
      const b = block(M, leftY, v, LW, 11, "#3C4C63");
      o += b.svg; leftY += b.h + 3;
    });
    leftY += 16;

    const shownStats = d.stats.filter((s) => s.k.trim() && s.v.trim());
    if (shownStats.length) {
      o += heading(M, leftY, "Physical", LW); leftY += 22;
      shownStats.forEach((s) => {
        o += txt(M, leftY, s.k, 11, MUTE);
        o += txt(M + LW, leftY, s.v, 11, INK, { anchor: "end", weight: "bold" });
        leftY += 17;
      });
      leftY += 16;
    }

    const acad = [
      [d.school, ""], [d.years, ""],
      [d.gpa ? `GPA ${d.gpa}` : "", ""], [d.rank ? `Rank ${d.rank}` : "", ""],
      [d.tests, ""], [d.courses, ""],
    ].filter(([v]) => v && String(v).trim());
    if (acad.length) {
      o += heading(M, leftY, "Academics", LW); leftY += 22;
      acad.forEach(([v]) => {
        const b = block(M, leftY, v, LW, 11, "#3C4C63");
        o += b.svg; leftY += b.h + 3;
      });
      leftY += 10;
    }

    /* right column — strengths */
    GROUPS.forEach((g) => {
      const list = strengths[g.key].filter((s) => s.label.trim());
      if (!list.length) return;
      o += heading(RX, rightY, g.label, RW); rightY += 22;
      list.forEach((s) => {
        o += `<circle cx="${RX + 3}" cy="${rightY - 4}" r="2.5" fill="${GOLD}"/>`;
        const lab = s.label.trim() + (s.desc.trim() ? ": " : "");
        const labW = lab.length * 6.3;
        o += txt(RX + 13, rightY, lab, 11.5, INK, { weight: "bold" });
        if (s.desc.trim()) {
          const first = wrap(s.desc.trim(), RW - 13 - labW, 11.5);
          const firstLine = first[0] || "";
          o += txt(RX + 13 + labW, rightY, firstLine, 11.5, "#3C4C63");
          const restText = s.desc.trim().slice(firstLine.length).trim();
          if (restText) {
            const b = block(RX + 13, rightY + 16, restText, RW - 13, 11.5, "#3C4C63");
            o += b.svg; rightY += b.h + 16;
          } else rightY += 16;
        } else rightY += 16;
        rightY += 6;
      });
      rightY += 12;
    });

    y = Math.max(leftY, rightY) + 14;

    /* full-width statements */
    const stmt = (title, body) => {
      if (!body || !body.trim()) return;
      o += heading(M, y, title, W - 2 * M); y += 22;
      const b = block(M, y, body.trim(), W - 2 * M, 12, "#3C4C63", { family: SERIF });
      o += b.svg; y += b.h + 20;
    };
    stmt("My Why", d.why);
    stmt("What Makes Me Stand Out", d.standout);

    const H = Math.max(1000, y + 56);
    let head = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
    head += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    let foot = `<rect x="0" y="${H - 32}" width="${W}" height="32" fill="${NAVY}"/>`;
    foot += txt(M, H - 12, "COLLEGE RECRUITING STANDARD", 9.5, GOLD_LT, { weight: "bold" });
    foot += txt(W - M, H - 12, "Student-Athlete Profile", 9.5, "#A9B8CE", { anchor: "end" });
    foot += `</svg>`;
    return { svg: head + o + foot, W, H };
  };

  /* Rebuilding this on every keystroke made typing sluggish. The preview is only
     visible on one tab, so only build it there. */
  const preview = useMemo(
    () => (tab === "preview" ? buildSVG() : { svg: "", W: 760, H: 1000 }),
    [tab, d, strengths, photo]
  );

  const fname = (ext) =>
    `${(d.name || "student-athlete").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-profile.${ext}`;

  const saveBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const downloadSVG = () => {
    try {
      saveBlob(new Blob([preview.svg], { type: "image/svg+xml" }), fname("svg"));
      setMsg("Saved as SVG — stays sharp at any size.");
    } catch { setMsg("That download did not work here. Try the image instead."); }
  };

  const downloadPNG = () => {
    try {
      const { svg, W, H } = preview;
      const img = new Image();
      img.onload = () => {
        const s = 2;
        const cv = document.createElement("canvas");
        cv.width = W * s; cv.height = H * s;
        const ctx = cv.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.drawImage(img, 0, 0, cv.width, cv.height);
        cv.toBlob((b) => {
          if (b) { saveBlob(b, fname("png")); setMsg("Saved as a PNG. Attach it to a coach email or add it to your portfolio."); }
          else setMsg("The image could not be created here. Try the SVG.");
        }, "image/png");
      };
      img.onerror = () => setMsg("The image could not be created here — often the photo. Try removing it, or use the SVG.");
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    } catch { setMsg("The image could not be created here. Try the SVG."); }
  };

  return (
    <div className="pb">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .pb{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};
          min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .pb *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:9px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;}
        .meter{height:3px;background:#2B4568;border-radius:2px;overflow:hidden;margin-bottom:9px;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;
          border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:760px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:24px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h3.t{font-size:14px;font-weight:600;margin:24px 0 8px;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:13px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .sublb{display:block;font-size:11px;font-weight:600;color:${MUTE};margin-bottom:4px;}
        .inp{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};
          border-radius:3px;background:#fff;color:${INK};}
        .inp:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:78px;resize:vertical;line-height:1.5;}
        .row2{display:flex;gap:8px;}
        .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;
          border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;
          background:#fff;color:${MUTE};cursor:pointer;}
        .mini:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;}
        .chip{font-family:inherit;font-size:11.5px;padding:7px 10px;border:1px solid ${LINE};
          border-radius:16px;background:#fff;color:${INK};cursor:pointer;}
        .chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;
          padding:12px 13px;margin-bottom:9px;}
        .prev{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:8px;overflow:hidden;}
        .prev svg{width:100%;height:auto;display:block;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:760px;margin:0 auto;display:flex;gap:8px;}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Brand Builder · {pct}%</span>
        </div>
        <div className="meter"><div style={{ width: pct + "%", height: "100%", background: GOLD }} /></div>
        <div className="tabs">
          {[["basics", "Basics"], ["strengths", "Strengths"], ["story", "Your story"], ["preview", "Preview"]]
            .map(([v, t]) => (
              <button key={v} type="button" className="tb" onClick={() => { setTab(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                style={{ color: tab === v ? "#fff" : "#8FA3BF",
                  borderBottomColor: tab === v ? GOLD : "transparent",
                  fontWeight: tab === v ? 600 : 500 }}>{t}</button>
            ))}
        </div>
      </div>

      <div className="w">

        {/* ---------- BASICS ---------- */}
        {tab === "basics" && (
          <div>
            <h1 className="t">The basics</h1>
            <p className="n">
              This is what a coach reads in the first ten seconds. Keep it accurate — everything here
              is checkable.
            </p>

            <div className="card">
              <div className="fd">
                <label className="lb">Photo</label>
                <p className="hint">A clear head-and-shoulders shot. Not an action photo — they cannot see your face.</p>
                <input type="file" accept="image/*" className="inp" onChange={onPhoto} />
                {photo && (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 9 }}>
                    <img src={photo} alt="Your profile" style={{ width: 52, height: 52, borderRadius: "50%",
                      objectFit: "cover", border: `2px solid ${GOLD}` }} />
                    <button type="button" className="mini" onClick={() => setPhoto(null)}>Remove</button>
                  </div>
                )}
              </div>
              <div className="row2">
                <Field label="Full name" value={d.name} onChange={(v) => set("name", v)} />
                <Field label="Graduation year" value={d.gradYear} onChange={(v) => set("gradYear", v)} />
              </div>
              <Field label="Teams" value={d.teams} onChange={(v) => set("teams", v)} />
              <Field label="Position or event" value={d.position} onChange={(v) => set("position", v)} />
            </div>

            <h3 className="t">Contact</h3>
            <div className="card">
              <Field label="Email" value={d.email} onChange={(v) => set("email", v)}
                note="Use an address you check. A recruiting email that sits unread for two weeks is worse than not sending it." />
              <Field label="Phone" value={d.phone} onChange={(v) => set("phone", v)} />
              <Field label="City and state" value={d.city} onChange={(v) => set("city", v)} />
              <Field label="Website or highlight link" value={d.website} onChange={(v) => set("website", v)} />
              <Field label="Social handle" value={d.social} onChange={(v) => set("social", v)} />

              <p className="hint" style={{ margin: 0 }}>
                City and state only. This profile is built to be forwarded to people you have never
                met, and a coach has never needed a street address.
              </p>
            </div>

            <h3 className="t">Physical</h3>
            <div className="card">
              <p className="hint">Pick the set that fits your sport, then edit anything.</p>
              <div className="chips">
                {Object.keys(STAT_PRESETS).map((k) => (
                  <button key={k} type="button" className="chip" onClick={() => applyPreset(k)}
                    style={{ background: d.statPreset === k ? NAVY2 : "#fff",
                      color: d.statPreset === k ? "#fff" : INK,
                      borderColor: d.statPreset === k ? NAVY2 : LINE,
                      fontWeight: d.statPreset === k ? 600 : 400 }}>{k}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 7, marginBottom: 4 }}>
                <span className="sublb" style={{ flex: "1 1 40%" }}>Measure</span>
                <span className="sublb" style={{ flex: "1 1 40%" }}>Value</span>
                <span style={{ flex: "0 0 34px" }} />
              </div>
              {d.stats.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 7, marginBottom: 7 }}>
                  <input className="inp" style={{ flex: "1 1 40%" }} value={s.k}
                    onChange={(e) => setStat(i, "k", e.target.value)} />
                  <input className="inp" style={{ flex: "1 1 40%" }} value={s.v}
                    onChange={(e) => setStat(i, "v", e.target.value)} />
                  <button type="button" className="mini" style={{ flex: "0 0 auto" }}
                    onClick={() => delStat(i)}>×</button>
                </div>
              ))}
              <button type="button" className="mini" onClick={addStat}>Add a measure</button>
              <p className="hint" style={{ marginTop: 10, marginBottom: 0 }}>
                Only fill in numbers that are real and current. A coach who checks one and finds it
                inflated stops reading the rest.
              </p>
            </div>

            <h3 className="t">Academics</h3>
            <div className="card">
              <Field label="High school" value={d.school} onChange={(v) => set("school", v)} />
              <Field label="Years" value={d.years} onChange={(v) => set("years", v)} />
              <div className="row2">
                <Field label="GPA" value={d.gpa} onChange={(v) => set("gpa", v)} />
                <Field label="Class rank" value={d.rank} onChange={(v) => set("rank", v)} />
              </div>
              <Field label="Test scores" value={d.tests} onChange={(v) => set("tests", v)}
                note="Optional. SAT and ACT are no longer part of NCAA initial eligibility, though some colleges still use them for admission and merit aid." />
              <Field label="Notable coursework" value={d.courses} onChange={(v) => set("courses", v)} />
            </div>
          </div>
        )}

        {/* ---------- STRENGTHS ---------- */}
        {tab === "strengths" && (
          <div>
            <h1 className="t">Your strengths</h1>
            <p className="n">
              A strength is not an adjective. It is something you can point to. Before you write each
              description, ask yourself: could I name the game, the season, or the moment where I did
              this? If not, it is a wish, not a strength.
            </p>

            {vague.length > 0 && (
              <div className="fl">
                <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                  {vague.length} description{vague.length === 1 ? " is" : "s are"} still vague
                </p>
                <p style={{ fontSize: 12.5, lineHeight: 1.55, margin: 0, color: MUTE }}>
                  "Works hard" tells a coach nothing. "Led the team in interceptions while playing
                  both ways" tells them everything. Specific beats impressive.
                </p>
              </div>
            )}

            {GROUPS.map((g) => (
              <div key={g.key}>
                <h3 className="t">{g.label}</h3>
                <p className="hint">{g.hint}</p>
                {strengths[g.key].map((s, i) => (
                  <div key={i} className="card">
                    <label className="sublb">Strength {i + 1}</label>
                    <input className="inp" value={s.label}
                      onChange={(e) => setStrength(g.key, i, "label", e.target.value)} />
                    <label className="sublb" style={{ marginTop: 9 }}>
                      What it looks like when you do it
                    </label>
                    <textarea className="inp ta" style={{ minHeight: 62 }}
                      value={s.desc}
                      onChange={(e) => setStrength(g.key, i, "desc", e.target.value)} />
                    {s.label.trim() && s.desc.trim() &&
                      s.desc.trim().split(/\s+/).filter(Boolean).length < 6 && (
                      <p className="hint" style={{ color: FLAG, margin: "7px 0 0" }}>
                        Too short to be convincing — add what it looks like in a game.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {emptyGroups.length > 0 && (
              <p className="n">
                {emptyGroups.length} section{emptyGroups.length === 1 ? "" : "s"} still empty:{" "}
                {emptyGroups.map((g) => g.label.toLowerCase()).join(", ")}. Empty sections are simply
                left off your profile — but character and leadership are what coaches call your coach
                about, so think twice before skipping those.
              </p>
            )}
          </div>
        )}

        {/* ---------- STORY ---------- */}
        {tab === "story" && (
          <div>
            <h1 className="t">Your story</h1>
            <p className="n">
              Three short pieces of writing. These are the only parts of your profile no other athlete
              could have written.
            </p>
            <div className="card">
              <AreaField label="Mission statement" value={d.mission} onChange={(v) => set("mission", v)}
                note="Two or three sentences, at the top of the page. Write it in your own voice — a coach can tell when an adult wrote it." />
            </div>
            <div className="card">
              <AreaField label="My why" value={d.why} onChange={(v) => set("why", v)}
                note="Not why you love the sport. Why you want to keep playing it at a level that will be harder than anything you have done." />
            </div>
            <div className="card">
              <AreaField label="What makes me stand out" value={d.standout} onChange={(v) => set("standout", v)}
                note="Avoid anything a hundred other athletes would also write. If it could go on someone else's profile unchanged, cut it." />
            </div>
          </div>
        )}

        {/* ---------- PREVIEW ---------- */}
        {tab === "preview" && (
          <div>
            <h1 className="t">Your profile</h1>
            {missing > 0 && (
              <div className="fl">
                <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px", color: FLAG }}>
                  {missing} basic field{missing === 1 ? "" : "s"} still empty
                </p>
                <p style={{ fontSize: 12.5, lineHeight: 1.55, margin: 0, color: MUTE }}>
                  Name, graduation year, teams, email, and GPA are the five a coach looks for first.
                </p>
              </div>
            )}
            <p className="n">
              This updates as you type. Empty sections are left out rather than shown blank.
            </p>

            <div className="prev" dangerouslySetInnerHTML={{ __html: preview.svg }} />

            <h3 className="t">Save it</h3>
            <div className="card">
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                <button type="button" className="btn" style={{ flex: "1 1 140px", background: GOLD }}
                  onClick={downloadPNG}>Download image</button>
                <button type="button" className="mini" style={{ padding: "12px 14px" }}
                  onClick={downloadSVG}>SVG</button>
              </div>
              {msg && <p style={{ fontSize: 12.5, lineHeight: 1.5, color: MUTE, margin: "11px 0 0" }}>{msg}</p>}
              <p className="hint" style={{ marginTop: 11, marginBottom: 0 }}>
                The image attaches to an email and uploads to a portfolio. The SVG stays sharp if you
                need to print it large.
              </p>
            </div>

            {!storeOk && <p className="n" style={{ color: FLAG }}>
              Saving is unavailable, so download before you close this.</p>}
          </div>
        )}
      </div>

      <div className="ft">
        <div className="fi">
          {tab !== "preview" ? (
            <button type="button" className="btn" style={{ flex: 1 }}
              onClick={() => { setTab(tab === "basics" ? "strengths" : tab === "strengths" ? "story" : "preview");
                window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              {tab === "basics" ? "Next: strengths" : tab === "strengths" ? "Next: your story" : "See my profile"}
            </button>
          ) : (
            <>
              <button type="button" className="btn gh" onClick={() => setTab("basics")}>Edit</button>
              <button type="button" className="btn" style={{ flex: 1, background: GOLD }}
                onClick={downloadPNG}>Download image</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
