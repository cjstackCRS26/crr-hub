import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Academic Edge — Four-Year Planner & NCAA Core Course GPA
   Rules current as of the January 2023 test-optional legislation.
   Planning worksheet only. The NCAA Eligibility Center certifies.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#B8860B", FLAG = "#8C3A3A";
const STORE = "crs:academic:v1";

/* NCAA core categories. "none" = not an NCAA core course. */
const CATS = [
  { key: "eng", label: "English", short: "Eng", core: true, ems: true, color: "#2E6E7E" },
  { key: "math", label: "Mathematics (Algebra I or higher)", short: "Math", core: true, ems: true, color: "#1B3560" },
  { key: "sci", label: "Natural / Physical Science", short: "Sci", core: true, ems: true, color: "#5B4B7A" },
  { key: "add", label: "Additional English, Math, or Science", short: "Add E/M/S", core: true, ems: true, color: "#7A5C3E" },
  { key: "soc", label: "Social Science", short: "Social", core: true, ems: false, color: "#8C3A3A" },
  { key: "aca", label: "Additional academic (world language, philosophy, religion)", short: "Add academic", core: true, ems: false, color: "#D69E2E" },
  { key: "none", label: "Not an NCAA core course", short: "Non-core", core: false, ems: false, color: "#8A96A8" },
];
const CAT = Object.fromEntries(CATS.map((c) => [c.key, c]));

const REQS = {
  d1: { eng: 4, math: 3, sci: 2, add: 1, soc: 2, aca: 4, total: 16, gpaFull: 2.3, gpaRed: 2.0, tenSeven: true },
  d2: { eng: 3, math: 2, sci: 2, add: 3, soc: 2, aca: 4, total: 16, gpaFull: 2.2, gpaRed: 2.0, tenSeven: false },
};

const GRADES = [
  { g: "A", p: 4 }, { g: "B", p: 3 }, { g: "C", p: 2 }, { g: "D", p: 1 }, { g: "F", p: 0 },
];

const SEMS = [
  { i: 0, yr: "Freshman", term: "1st semester" }, { i: 1, yr: "Freshman", term: "2nd semester" },
  { i: 2, yr: "Sophomore", term: "1st semester" }, { i: 3, yr: "Sophomore", term: "2nd semester" },
  { i: 4, yr: "Junior", term: "1st semester" }, { i: 5, yr: "Junior", term: "2nd semester" },
  { i: 6, yr: "Senior", term: "1st semester" }, { i: 7, yr: "Senior", term: "2nd semester" },
];

let SEQ = 0;
const uid = () => "c" + Date.now().toString(36) + (SEQ++).toString(36);

export default function AcademicPlanner() {
  const [view, setView] = useState("plan");
  const [track, setTrack] = useState("d1");
  const [courses, setCourses] = useState([]);
  const [openSem, setOpenSem] = useState(0);
  const [draft, setDraft] = useState({ title: "", cat: "eng", credit: 1, grade: "" });
  const [loaded, setLoaded] = useState(false);
  const [storeOk, setStoreOk] = useState(true);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const r = await window.storage.get(STORE);
        if (live && r && r.value) {
          const d = JSON.parse(r.value);
          if (d.courses) setCourses(d.courses);
          if (d.track) setTrack(d.track);
        }
      } catch { if (live) setStoreOk(false); }
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORE, JSON.stringify({ courses, track })); }
      catch { setStoreOk(false); }
    })();
  }, [courses, track, loaded]);

  const R = REQS[track];

  /* ---------- computation ---------- */
  const core = courses.filter((c) => CAT[c.cat].core);
  const graded = core.filter((c) => c.grade && c.grade !== "");

  const coreGpa = useMemo(() => {
    const cr = graded.reduce((a, c) => a + c.credit, 0);
    if (!cr) return null;
    const qp = graded.reduce((a, c) => a + c.credit * (GRADES.find((g) => g.g === c.grade)?.p ?? 0), 0);
    return qp / cr;
  }, [graded]);

  const allGpa = useMemo(() => {
    const g = courses.filter((c) => c.grade);
    const cr = g.reduce((a, c) => a + c.credit, 0);
    if (!cr) return null;
    const qp = g.reduce((a, c) => a + c.credit * (GRADES.find((x) => x.g === c.grade)?.p ?? 0), 0);
    return qp / cr;
  }, [courses]);

  /* units by category — NCAA counts years, so credits sum to years */
  const units = useMemo(() => {
    const u = {};
    CATS.filter((c) => c.core).forEach((c) => { u[c.key] = 0; });
    core.forEach((c) => { u[c.cat] += c.credit; });
    return u;
  }, [core]);

  /* overflow: extra English/Math/Science credits spill into "add" */
  const effective = useMemo(() => {
    const e = { ...units };
    ["eng", "math", "sci"].forEach((k) => {
      const over = Math.max(0, e[k] - R[k]);
      if (over > 0) { e.add += over; e[k] = R[k]; }
    });
    return e;
  }, [units, R]);

  const totalCoreUnits = CATS.filter((c) => c.core)
    .reduce((a, c) => a + Math.min(effective[c.key], R[c.key]), 0);

  /* 10/7 rule — D1 only, measured through semester 6 (end of junior year) */
  const tenSeven = useMemo(() => {
    const through = core.filter((c) => c.sem <= 5 && c.grade);
    const count = through.reduce((a, c) => a + c.credit, 0);
    const ems = through.filter((c) => CAT[c.cat].ems).reduce((a, c) => a + c.credit, 0);
    return { count, ems, okCount: count >= 10, okEms: ems >= 7 };
  }, [core]);

  const status = useMemo(() => {
    if (coreGpa === null) return { key: "none", label: "Not enough graded courses yet",
      note: "Add grades for completed courses to see where you stand." };
    const enough = totalCoreUnits >= R.total;
    const ts = R.tenSeven ? (tenSeven.okCount && tenSeven.okEms) : true;
    if (enough && ts && coreGpa >= R.gpaFull)
      return { key: "full", label: "On track for Full Qualifier",
        note: `Core GPA ${coreGpa.toFixed(3)} meets the ${R.gpaFull.toFixed(3)} minimum with ${R.total} core units${R.tenSeven ? " and the 10/7 requirement" : ""}.` };
    if (enough && coreGpa >= R.gpaRed)
      return { key: "red", label: track === "d1" ? "On track for Academic Redshirt" : "On track for Partial Qualifier",
        note: track === "d1"
          ? `Core GPA ${coreGpa.toFixed(3)} is between 2.000 and 2.300. That allows aid and practice in year one, but not competition.`
          : `Core GPA ${coreGpa.toFixed(3)} is between 2.000 and 2.200. That allows aid and practice in year one, but not competition.` };
    if (!enough)
      return { key: "wip", label: "Still building the 16",
        note: `${totalCoreUnits} of ${R.total} core units counted so far. Current core GPA is ${coreGpa.toFixed(3)}.` };
    return { key: "below", label: "Below the minimum core GPA",
      note: `Core GPA ${coreGpa.toFixed(3)} is under ${R.gpaRed.toFixed(3)}. Talk to your counselor about which courses can still move this.` };
  }, [coreGpa, totalCoreUnits, tenSeven, R, track]);

  const STATUS_COLOR = { full: GREEN, red: AMBER, wip: NAVY2, below: FLAG, none: MUTE }[status.key];

  const addCourse = () => {
    if (!draft.title.trim()) return;
    setCourses((p) => [...p, { id: uid(), sem: openSem, title: draft.title.trim(),
      cat: draft.cat, credit: draft.credit, grade: draft.grade }]);
    setDraft({ title: "", cat: draft.cat, credit: draft.credit, grade: "" });
  };
  const upd = (id, patch) => setCourses((p) => p.map((c) => c.id === id ? { ...c, ...patch } : c));
  const del = (id) => setCourses((p) => p.filter((c) => c.id !== id));
  const semCourses = (i) => courses.filter((c) => c.sem === i);

  const nav = (v) => { setView(v); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="ap">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .ap{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};
          min-height:100vh;padding:0 0 92px;-webkit-font-smoothing:antialiased;}
        .ap *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;
          border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:720px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:26px;line-height:1.2;font-weight:700;margin:0 0 11px;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:20px;line-height:1.25;font-weight:600;margin:0 0 7px;}
        h3.t{font-size:14px;font-weight:600;margin:22px 0 8px;}
        .k{font-size:12px;color:${MUTE};font-weight:500;margin:0 0 5px;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;}
        .chip{font-family:inherit;font-size:12.5px;padding:7px 12px;border:1px solid ${LINE};border-radius:18px;
          background:#fff;color:${INK};cursor:pointer;}
        .chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .inp,.sel{width:100%;font-family:inherit;font-size:15px;padding:10px 11px;border:1px solid ${LINE};
          border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .fd{margin-bottom:11px;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;
          cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:5px 10px;border:1px solid ${LINE};border-radius:2px;
          background:#fff;color:${MUTE};cursor:pointer;}
        .mini:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .sem{background:#fff;border:1px solid ${LINE};border-radius:3px;margin-bottom:8px;overflow:hidden;}
        .semh{width:100%;font-family:inherit;padding:12px 14px;background:#fff;border:none;cursor:pointer;
          display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;}
        .semh:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .semt{font-size:14.5px;font-weight:600;margin:0;}
        .semm{font-size:11.5px;color:${MUTE};margin:2px 0 0;}
        .semb{padding:0 14px 13px;border-top:1px solid ${LINE};}
        .crow{display:flex;gap:9px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #EDF0F5;}
        .crow:last-of-type{border-bottom:none;}
        .ct{font-size:13.5px;font-weight:500;line-height:1.35;margin:0 0 4px;}
        .cm{font-size:11px;color:${MUTE};margin:0;}
        .gr{display:flex;gap:3px;}
        .grb{font-family:inherit;font-size:11.5px;width:27px;height:27px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .grb:focus-visible{outline:2px solid ${GOLD};outline-offset:1px;}
        .big{background:${NAVY};color:#fff;border-radius:3px;padding:20px 18px;margin-bottom:10px;text-align:center;}
        .bign{font-family:'IBM Plex Serif',Georgia,serif;font-size:52px;font-weight:700;line-height:1;
          margin:0;color:${GOLD_LT};}
        .bigl{font-size:13px;color:#A9B8CE;margin:6px 0 0;}
        .prow{display:flex;align-items:center;gap:9px;padding:8px 0;border-bottom:1px solid #EDF0F5;}
        .prow:last-child{border-bottom:none;}
        .pl{font-size:12.5px;flex:0 0 104px;line-height:1.3;}
        .pt{flex:1;height:7px;background:#E6EAF1;border-radius:4px;overflow:hidden;}
        .pv{font-size:11.5px;color:${MUTE};flex:0 0 46px;text-align:right;}
        .box{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .warn{background:#FFFBF0;border:1px solid ${LINE};border-left:3px solid ${GOLD};border-radius:3px;
          padding:13px 14px;margin-bottom:10px;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));backdrop-filter:blur(6px);}
        .fi{max-width:720px;margin:0 auto;display:flex;gap:8px;}
        @media (prefers-reduced-motion:reduce){.ap *{transition:none!important;}}
        @media (max-width:430px){h1.t{font-size:22px;} .bign{font-size:44px;} .pl{flex:0 0 88px;font-size:11.5px;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Academic Edge</span>
        </div>
        <div className="tabs">
          {[["plan", "Four-year plan"], ["gpa", "Core GPA"], ["rules", "The rules"]].map(([v, t]) => (
            <button key={v} type="button" className="tb" onClick={() => nav(v)}
              style={{ color: view === v ? "#fff" : "#8FA3BF", borderBottomColor: view === v ? GOLD : "transparent",
                fontWeight: view === v ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ---------- PLAN ---------- */}
        {view === "plan" && (
          <div>
            <h1 className="t">Your four-year plan</h1>
            <p className="n">
              Enter every course you have taken or plan to take, and tag which NCAA category it counts
              toward. Enter it once here and your core GPA calculates itself.
            </p>

            <div className="card">
              <p className="lb">Which division are you planning for?</p>
              <div className="chips">
                {[["d1", "Division I"], ["d2", "Division II"]].map(([v, t]) => (
                  <button key={v} type="button" className="chip" onClick={() => setTrack(v)}
                    style={{ background: track === v ? NAVY : "#fff", color: track === v ? "#fff" : INK,
                      borderColor: track === v ? NAVY : LINE, fontWeight: track === v ? 600 : 400 }}>{t}</button>
                ))}
              </div>
              <p style={{ fontSize: 11.5, color: MUTE, margin: "9px 0 0", lineHeight: 1.5 }}>
                Division III sets its own admission standards and has no NCAA core GPA minimum. NAIA
                has separate requirements. This planner covers D1 and D2.
              </p>
            </div>

            {SEMS.map((s) => {
              const list = semCourses(s.i);
              const open = openSem === s.i;
              const cr = list.filter((c) => CAT[c.cat].core).reduce((a, c) => a + c.credit, 0);
              return (
                <div key={s.i} className="sem">
                  <button type="button" className="semh" onClick={() => setOpenSem(open ? -1 : s.i)}>
                    <div>
                      <p className="semt">{s.yr} — {s.term}</p>
                      <p className="semm">
                        {list.length === 0 ? "No courses yet"
                          : `${list.length} course${list.length === 1 ? "" : "s"} · ${cr} core unit${cr === 1 ? "" : "s"}`}
                      </p>
                    </div>
                    <span style={{ color: MUTE, fontSize: 18, flex: "0 0 auto" }}>{open ? "−" : "+"}</span>
                  </button>

                  {open && (
                    <div className="semb">
                      {list.map((c) => (
                        <div key={c.id} className="crow">
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p className="ct">{c.title}</p>
                            <p className="cm">
                              <span style={{ color: CAT[c.cat].color, fontWeight: 600 }}>{CAT[c.cat].short}</span>
                              {" · "}{c.credit} credit{c.credit === 1 ? "" : "s"}
                            </p>
                            <div className="gr" style={{ marginTop: 6 }}>
                              {GRADES.map((g) => (
                                <button key={g.g} type="button" className="grb"
                                  onClick={() => upd(c.id, { grade: c.grade === g.g ? "" : g.g })}
                                  style={{ background: c.grade === g.g ? CAT[c.cat].color : "#fff",
                                    color: c.grade === g.g ? "#fff" : MUTE,
                                    borderColor: c.grade === g.g ? CAT[c.cat].color : LINE,
                                    fontWeight: c.grade === g.g ? 700 : 400 }}>{g.g}</button>
                              ))}
                              <span style={{ fontSize: 10.5, color: MUTE, alignSelf: "center", marginLeft: 5 }}>
                                {c.grade ? "" : "planned"}
                              </span>
                            </div>
                          </div>
                          <button type="button" className="mini" style={{ color: FLAG }}
                            onClick={() => del(c.id)}>Remove</button>
                        </div>
                      ))}

                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${LINE}` }}>
                        <div className="fd">
                          <label className="lb">Course title</label>
                          <input className="inp" value={draft.title} placeholder="e.g. English 10"
                            onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                        </div>
                        <div className="fd">
                          <label className="lb">NCAA category</label>
                          <select className="sel" value={draft.cat}
                            onChange={(e) => setDraft({ ...draft, cat: e.target.value })}>
                            {CATS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                          </select>
                        </div>
                        <div className="fd">
                          <label className="lb">Credit</label>
                          <div className="chips">
                            {[0.5, 1].map((v) => (
                              <button key={v} type="button" className="chip"
                                onClick={() => setDraft({ ...draft, credit: v })}
                                style={{ background: draft.credit === v ? NAVY2 : "#fff",
                                  color: draft.credit === v ? "#fff" : INK,
                                  borderColor: draft.credit === v ? NAVY2 : LINE,
                                  fontWeight: draft.credit === v ? 600 : 400 }}>
                                {v === 1 ? "Full year (1.0)" : "Semester (0.5)"}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button type="button" className="btn" style={{ width: "100%" }}
                          disabled={!draft.title.trim()} onClick={addCourse}>Add course</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {!storeOk && <p className="n" style={{ color: FLAG, marginTop: 12 }}>
              Saving is unavailable, so this plan will only last the session.</p>}
          </div>
        )}

        {/* ---------- GPA ---------- */}
        {view === "gpa" && (
          <div>
            <p className="k">{track === "d1" ? "Division I" : "Division II"} standards</p>
            <h1 className="t">Core course GPA</h1>

            <div className="big">
              <p className="bign">{coreGpa === null ? "—" : coreGpa.toFixed(3)}</p>
              <p className="bigl">
                NCAA core GPA across {graded.reduce((a, c) => a + c.credit, 0)} graded core units
              </p>
            </div>

            <div className="box" style={{ borderLeft: `3px solid ${STATUS_COLOR}` }}>
              <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px", color: STATUS_COLOR }}>
                {status.label}
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>{status.note}</p>
            </div>

            {coreGpa !== null && allGpa !== null && Math.abs(coreGpa - allGpa) >= 0.05 && (
              <div className="warn">
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>
                  Your core GPA and your overall GPA are not the same number
                </p>
                <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                  Across every course you entered, your average is {allGpa.toFixed(3)}. Across core
                  courses only, it is {coreGpa.toFixed(3)} — a difference of{" "}
                  {Math.abs(coreGpa - allGpa).toFixed(3)}. The NCAA only counts the core. This gap
                  surprises families every year.
                </p>
              </div>
            )}

            <h3 className="t">Core units by category</h3>
            <div className="box">
              {CATS.filter((c) => c.core).map((c) => {
                const have = Math.min(effective[c.key], R[c.key]);
                const need = R[c.key];
                const pct = Math.min(100, (have / need) * 100);
                return (
                  <div key={c.key} className="prow">
                    <span className="pl">{c.short}</span>
                    <span className="pt">
                      <span style={{ width: pct + "%", height: "100%", display: "block",
                        background: have >= need ? GREEN : c.color }} />
                    </span>
                    <span className="pv">{have}/{need}</span>
                  </div>
                );
              })}
              <div className="prow" style={{ borderTop: `1px solid ${LINE}`, marginTop: 4, paddingTop: 10 }}>
                <span className="pl" style={{ fontWeight: 700 }}>Total</span>
                <span className="pt">
                  <span style={{ width: Math.min(100, (totalCoreUnits / R.total) * 100) + "%",
                    height: "100%", display: "block",
                    background: totalCoreUnits >= R.total ? GREEN : NAVY2 }} />
                </span>
                <span className="pv" style={{ fontWeight: 700 }}>{totalCoreUnits}/{R.total}</span>
              </div>
            </div>
            <p className="n">
              Extra English, math, or science beyond the requirement rolls into the additional
              English/math/science category automatically, the way the Eligibility Center does it.
            </p>

            {R.tenSeven && (
              <>
                <h3 className="t">The 10/7 rule</h3>
                <div className="box" style={{
                  borderLeft: `3px solid ${tenSeven.okCount && tenSeven.okEms ? GREEN : GOLD}` }}>
                  <p style={{ fontSize: 13, lineHeight: 1.55, margin: "0 0 10px", color: MUTE }}>
                    Division I requires 10 core courses finished before your seventh semester, and 7
                    of those 10 in English, math, or natural/physical science. Once senior year
                    begins, those grades are locked — retaking the course will not change them.
                  </p>
                  <div className="prow">
                    <span className="pl">10 core by then</span>
                    <span className="pt">
                      <span style={{ width: Math.min(100, (tenSeven.count / 10) * 100) + "%", height: "100%",
                        display: "block", background: tenSeven.okCount ? GREEN : GOLD }} />
                    </span>
                    <span className="pv">{tenSeven.count}/10</span>
                  </div>
                  <div className="prow">
                    <span className="pl">7 in Eng/Math/Sci</span>
                    <span className="pt">
                      <span style={{ width: Math.min(100, (tenSeven.ems / 7) * 100) + "%", height: "100%",
                        display: "block", background: tenSeven.okEms ? GREEN : GOLD }} />
                    </span>
                    <span className="pv">{tenSeven.ems}/7</span>
                  </div>
                  <p style={{ fontSize: 12, color: MUTE, margin: "10px 0 0", lineHeight: 1.5 }}>
                    Counted from graded courses through the end of junior year.
                  </p>
                </div>
              </>
            )}

            <div className="warn" style={{ marginTop: 16 }}>
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>This is a planning worksheet</p>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                Only courses on your high school's NCAA-approved course list count, and the
                Eligibility Center makes the final determination after you graduate. Check your
                school's list with your counselor before relying on any number here.
              </p>
            </div>
          </div>
        )}

        {/* ---------- RULES ---------- */}
        {view === "rules" && (
          <div>
            <h1 className="t">What the rules actually say</h1>

            <div className="warn">
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 5px" }}>
                Test scores are no longer required
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                In January 2023 the NCAA permanently removed SAT and ACT scores from initial-eligibility
                requirements for Divisions I and II, and eliminated the sliding scale. Core course GPA is
                now the only academic threshold. Colleges may still require test scores for admission
                or merit aid — that is separate.
              </p>
            </div>

            {[
              { t: "Division I", rows: [
                ["16 core courses", "English 4, math 3, natural/physical science 2, additional English/math/science 1, social science 2, additional academic 4"],
                ["Core GPA 2.300", "Full qualifier: practice, compete, and receive athletics aid in year one"],
                ["Core GPA 2.000–2.299", "Academic redshirt: aid and practice in year one, but no competition"],
                ["10/7 rule", "10 core courses done before the seventh semester, 7 of them in English, math, or science. Those grades lock at the start of senior year."],
              ] },
              { t: "Division II", rows: [
                ["16 core courses", "English 3, math 2, natural/physical science 2, additional English/math/science 3, social science 2, additional academic 4"],
                ["Core GPA 2.200", "Full qualifier"],
                ["Core GPA 2.000–2.199", "Partial qualifier: aid and practice in year one, but no competition"],
                ["No 10/7 rule", "Division II does not lock core grades before senior year, which leaves more room to improve"],
              ] },
              { t: "Division III", rows: [
                ["No NCAA core GPA minimum", "Division III schools set their own admission standards. There is no core course GPA requirement and no certification account needed for domestic students."],
              ] },
            ].map((sec) => (
              <div key={sec.t} className="box">
                <p style={{ fontFamily: "'IBM Plex Serif',Georgia,serif", fontSize: 17, fontWeight: 600,
                  margin: "0 0 10px" }}>{sec.t}</p>
                {sec.rows.map(([a, b]) => (
                  <div key={a} style={{ padding: "8px 0", borderBottom: `1px solid #EDF0F5` }}>
                    <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 3px" }}>{a}</p>
                    <p style={{ fontSize: 12.5, lineHeight: 1.5, color: MUTE, margin: 0 }}>{b}</p>
                  </div>
                ))}
              </div>
            ))}

            <h3 className="t">How the GPA is calculated</h3>
            <div className="box">
              <p style={{ fontSize: 13, lineHeight: 1.6, margin: "0 0 9px", color: MUTE }}>
                Each core course earns quality points equal to its credit multiplied by its grade
                value — A is 4, B is 3, C is 2, D is 1. Add every core course's quality points, divide
                by total core credits. That is your core GPA.
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0, color: MUTE }}>
                Plus and minus grades do not change the value, and your school's weighted honors or AP
                bump does not carry over. That is the main reason a core GPA usually lands below the
                GPA on a report card.
              </p>
            </div>

            <p className="n" style={{ marginTop: 16 }}>
              Register at eligibilitycenter.org. Fees change — check the current amount there rather
              than relying on a printed handout, and ask your counselor about a fee waiver if your
              family qualifies for free or reduced lunch or an SAT/ACT fee waiver.
            </p>
          </div>
        )}
      </div>

      <div className="ft">
        <div className="fi">
          {view === "plan" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("gpa")}>
              See my core GPA
            </button>
          )}
          {view === "gpa" && (
            <>
              <button type="button" className="btn gh" onClick={() => nav("rules")}>The rules</button>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("plan")}>
                Back to my plan
              </button>
            </>
          )}
          {view === "rules" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("plan")}>
              Back to my plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
