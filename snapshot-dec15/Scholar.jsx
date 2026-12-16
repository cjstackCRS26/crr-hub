import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD
   Level VII · Making the Transition · Step 13 Prepare for the Transition
   Scholarship Finder: where to look (closest to home first),
   a tracker for applications and deadlines, and how to stay safe.
   Saves on this device only. Never asks for money or account numbers.
   ============================================================ */

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", AMBER = "#9A6B00", FLAG = "#8C3A3A";
const STORE = "crs:scholar:v1", PROFILE = "crs:profile:v1", DASH = "crs:dashboard:v1";

const load = (k) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const save = (k, o) => { try { window.localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } };

const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fmt = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";
const daysTo = (iso) => Math.round((new Date(iso + "T12:00:00") - new Date(todayISO() + "T12:00:00")) / 864e5);
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
let SEQ = 0;
const uid = () => "s" + Date.now().toString(36) + (SEQ++).toString(36);
const web = (q) => "https://www.google.com/search?q=" + encodeURIComponent(q);

const STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const SOURCES = ["Local", "State", "College", "National"];
const STATUS = ["Interested", "Working on it", "Submitted", "Awarded", "Not selected"];
const REQS = ["Essay", "Letters of recommendation", "Transcript", "FAFSA", "Activity résumé", "Interview"];
const STATUS_COLOR = { "Interested": MUTE, "Working on it": AMBER, "Submitted": NAVY2, "Awarded": GREEN, "Not selected": "#8A94A6" };

const RED_FLAGS = [
  "It costs money to apply, or there's a \"processing\" or \"redemption\" fee",
  "It promises or guarantees you'll win, or offers your money back",
  "It asks for a bank account, card number or your FSA ID",
  "You were \"selected\" or are a \"finalist\" for something you never applied to",
  "It says \"we'll do all the work\" for you",
  "You can't find the sponsor anywhere else, or they pressure you to decide today",
];

const blank = () => ({ id: uid(), name: "", sponsor: "", source: "Local", amount: "", deadline: "", renewable: false, link: "", reqs: [], status: "Interested", note: "", added: todayISO() });

export default function App() {
  const saved = useMemo(() => load(STORE), []);
  const shared = useMemo(() => load(PROFILE) || {}, []);
  const colleges = useMemo(() => ((load(DASH) || {}).colleges || []).map((c) => c && (c.name || c.school)).filter(Boolean), []);
  const [me, setMe] = useState({ state: "", place: "", major: shared.major || "", sport: shared.sport || "", acts: "", service: "", ...(saved?.me || {}) });
  const [list, setList] = useState((saved?.list || []).map((x) => ({ ...blank(), ...x })));
  const [tab, setTab] = useState("find");
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("open");
  const [flags, setFlags] = useState([]);
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => { if (!save(STORE, { me, list })) setMsg("This browser is blocking saving. Your work will be lost when you close it."); }, [me, list]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3600); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab, openId]);
  useEffect(() => { // keep the shared profile's major in step with this tool
    if (!me.major.trim()) return;
    const p = load(PROFILE) || {};
    if (p.major !== me.major) save(PROFILE, { ...p, major: me.major });
  }, [me.major]);

  const setM = (k, v) => setMe((p) => ({ ...p, [k]: v }));
  const up = (patch) => setList((p) => p.map((x) => x.id === openId ? { ...x, ...patch } : x));
  const item = list.find((x) => x.id === openId) || null;

  const copyText = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); setMsg(ok); } catch (e) { setMsg("Copying is blocked here. Select the text and copy it yourself."); }
  };

  const place = me.place.trim(), major = me.major.trim(), sport = me.sport.trim(), st = me.state;
  const undecided = /^undecided$/i.test(major);
  const keywords = [major && !undecided && major, sport, st, place, ...me.acts.split(",").map((s) => s.trim()), ...me.service.split(",").map((s) => s.trim())].filter(Boolean);

  /* ---------- tracker numbers ---------- */
  const t = todayISO();
  const open = list.filter((x) => x.status === "Interested" || x.status === "Working on it");
  const soon = open.filter((x) => x.deadline && daysTo(x.deadline) >= 0 && daysTo(x.deadline) <= 30);
  const submitted = list.filter((x) => x.status === "Submitted");
  const won = list.filter((x) => x.status === "Awarded");
  const wonTotal = won.reduce((a, x) => a + (parseFloat(String(x.amount).replace(/[^0-9.]/g, "")) || 0), 0);
  const shown = list.filter((x) => filter === "all" ? true : filter === "open" ? open.includes(x) : filter === "sub" ? x.status === "Submitted" : x.status === "Awarded" || x.status === "Not selected")
    .sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));

  const add = (seed = {}) => { const n = { ...blank(), ...seed }; setList((p) => [n, ...p]); setOpenId(n.id); setTab("track"); };
  const del = (id) => {
    if (confirm !== id) { setConfirm(id); setTimeout(() => setConfirm(""), 4000); return; }
    setList((p) => p.filter((x) => x.id !== id)); setOpenId(null); setConfirm(""); setMsg("Removed.");
  };

  const dueLabel = (x) => {
    if (!x.deadline) return null;
    const d = daysTo(x.deadline);
    if (x.status !== "Interested" && x.status !== "Working on it") return { txt: fmt(x.deadline), c: MUTE };
    if (d < 0) return { txt: "Deadline passed", c: "#8A94A6" };
    if (d === 0) return { txt: "Due today", c: FLAG };
    if (d <= 7) return { txt: `${d} day${d === 1 ? "" : "s"} left`, c: FLAG };
    if (d <= 30) return { txt: `${d} days left`, c: AMBER };
    return { txt: "Due " + fmt(x.deadline), c: MUTE };
  };

  /* ---------- where to look ---------- */
  const Act = ({ href, children }) => <a className="mini lnk" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  const Step = ({ title, children, act }) => (
    <div className="lv"><p className="lvt">{title}</p><div className="lvb">{children}</div>{act && <div className="acts">{act}</div>}</div>
  );
  const needPlace = !place && <span className="hint" style={{ display: "block" }}>Add your county or town above for a sharper search.</span>;

  return (
    <div className="ce">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .ce{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};min-height:100vh;padding:0 0 96px;-webkit-font-smoothing:antialiased;}
        .ce *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bt{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;text-align:right;line-height:1.35;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12.5px;font-weight:500;padding:10px 3px;background:none;border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:760px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:25px;line-height:1.2;font-weight:700;margin:0 0 10px;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;line-height:1.25;font-weight:600;margin:0 0 6px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:15.5px;line-height:1.6;color:#33455F;margin:0 0 14px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .hint{font-size:11.5px;line-height:1.45;color:${MUTE};margin:0 0 6px;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .fd{margin-bottom:12px;}
        .lb{display:block;font-size:12.5px;font-weight:600;margin-bottom:5px;}
        .inp,.sel{width:100%;font-family:inherit;font-size:14.5px;padding:10px 11px;border:1px solid ${LINE};border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .ta{min-height:70px;resize:vertical;line-height:1.5;}
        .row2{display:flex;gap:8px;} .row2>*{flex:1;min-width:0;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:focus-visible,.mini:focus-visible,.chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{display:inline-block;font-family:inherit;font-size:12px;padding:7px 11px;border:1px solid ${LINE};border-radius:2px;background:#fff;color:${NAVY2};cursor:pointer;text-decoration:none;font-weight:500;}
        .mini:hover{border-color:${GOLD};}
        .secn{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:${GOLD};margin:24px 0 8px;text-transform:uppercase;}
        .pill{font-size:10.5px;font-weight:700;letter-spacing:.03em;padding:2px 8px;border-radius:10px;white-space:nowrap;background:#F1F3F7;}
        .ecard{display:block;width:100%;text-align:left;font-family:inherit;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:13px 14px;margin-bottom:8px;cursor:pointer;color:${INK};}
        .ecard:hover{border-color:${GOLD};}
        .ring{background:#fff;border:1px solid ${LINE};border-left:4px solid ${GOLD};border-radius:3px;padding:14px 14px 4px;margin-bottom:12px;}
        .ringh{display:flex;align-items:baseline;gap:10px;margin:0 0 4px;}
        .ringn{font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;font-weight:700;color:${GOLD};line-height:1;}
        .ringt{font-size:15px;font-weight:700;margin:0;}
        .lv{padding:10px 0;border-top:1px solid #EDF0F5;}
        .lvt{font-size:13.5px;font-weight:600;margin:0 0 3px;}
        .lvb{font-size:13px;line-height:1.5;color:#33455F;}
        .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
        .chip{font-family:inherit;font-size:13px;padding:8px 12px;border:1px solid ${LINE};border-radius:20px;background:#fff;color:${INK};cursor:pointer;}
        .chip.on{background:${NAVY};border-color:${NAVY};color:#fff;}
        .tick{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #EDF0F5;cursor:pointer;font-size:13.5px;}
        .tick:last-child{border-bottom:none;}
        .tick input{width:19px;height:19px;margin:1px 0 0;accent-color:${NAVY};flex:0 0 auto;}
        .sum{display:flex;gap:8px;margin:0 0 14px;}
        .sum>div{flex:1;background:#fff;border:1px solid ${LINE};border-radius:3px;padding:11px 12px;}
        .sumn{font-family:'IBM Plex Serif',Georgia,serif;font-size:24px;font-weight:700;line-height:1.1;}
        .suml{font-size:11.5px;color:${MUTE};}
        .seg{display:flex;border:1px solid ${LINE};border-radius:3px;overflow:hidden;margin:0 0 12px;background:#fff;}
        .seg button{flex:1;font-family:inherit;font-size:12.5px;padding:9px 4px;border:none;background:#fff;color:${MUTE};cursor:pointer;border-right:1px solid ${LINE};}
        .seg button:last-child{border-right:none;}
        .alert{border-radius:3px;padding:13px 14px;margin:10px 0 0;font-size:13.5px;line-height:1.5;}
        .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:${NAVY};color:#fff;font-size:12.5px;padding:9px 14px;border-radius:4px;z-index:40;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.18);}
        a.lk{color:${NAVY2};}
        @media (max-width:430px){h1.t{font-size:21px;} .row2{flex-direction:column;gap:0;} .sum{flex-wrap:wrap;} .sum>div{min-width:45%;}}
      `}</style>

      <div className="bar">
        <div className="bt">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">Level VII · Step 13 Prepare for the Transition<br />Scholarship Finder</span>
        </div>
        <div className="tabs">
          {[["find", "Find"], ["track", `My scholarships${list.length ? " · " + list.length : ""}`], ["safe", "Stay safe"]].map(([v, l]) => (
            <button key={v} type="button" className="tb" onClick={() => { setTab(v); setOpenId(null); }}
              style={{ color: tab === v ? "#fff" : "#8FA3BF", borderBottomColor: tab === v ? GOLD : "transparent", fontWeight: tab === v ? 600 : 500 }}>{l}</button>
          ))}
        </div>
      </div>

      <div className="w">

        {/* ================= FIND ================= */}
        {tab === "find" && (
          <div>
            <h1 className="t">Find scholarships that fit you</h1>
            <p className="lead">An athletics offer is one piece of paying for college. Most families put together a mix: federal and state aid, the college's own scholarships, and outside scholarships from groups in your community and your field. This tool helps you find the outside ones, starting closest to home, where fewer students apply.</p>

            <div className="card">
              <h2 className="t">About you</h2>
              <p className="hint" style={{ marginBottom: 12 }}>Used only to build your searches. It stays on this device.</p>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="st">State you live in</label>
                  <select id="st" className="sel" value={me.state} onChange={(e) => setM("state", e.target.value)}><option value="">Choose…</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select></div>
                <div className="fd"><label className="lb" htmlFor="pl">County or town</label>
                  <input id="pl" className="inp" placeholder="e.g., Frederick County" value={me.place} onChange={(e) => setM("place", e.target.value)} /></div>
              </div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="mj">Intended major or field</label>
                  <input id="mj" className="inp" placeholder="e.g., Nursing, or Undecided" value={me.major} onChange={(e) => setM("major", e.target.value)} /></div>
                <div className="fd"><label className="lb" htmlFor="sp">Sport</label>
                  <input id="sp" className="inp" value={me.sport} onChange={(e) => setM("sport", e.target.value)} /></div>
              </div>
              <div className="fd"><label className="lb" htmlFor="ac">Activities, clubs and honors</label>
                <input id="ac" className="inp" placeholder="Separate with commas, e.g., student council, NHS, robotics" value={me.acts} onChange={(e) => setM("acts", e.target.value)} /></div>
              <div className="fd" style={{ marginBottom: 0 }}><label className="lb" htmlFor="sv">Service, work and family connections</label>
                <input id="sv" className="inp" placeholder="e.g., volunteer coach, lifeguard, parent's union or employer" value={me.service} onChange={(e) => setM("service", e.target.value)} />
                <p className="hint" style={{ marginTop: 5 }}>Many employers, unions, military groups and faith communities run scholarships for members' children. Ask at home what you're connected to.</p></div>
            </div>

            <p className="secn">Where to look · start closest to home</p>

            <div className="ring">
              <div className="ringh"><span className="ringn">1</span><p className="ringt">Local</p></div>
              <p className="hint">Smallest pool of applicants, so your best odds.</p>
              <Step title="Your school counseling office">Most schools keep a list of local scholarships with deadlines. Ask for it in the fall of senior year, and ask again in January, because new ones get added.</Step>
              <Step title="Your community foundation" act={<Act href={web(`${place || st} community foundation scholarships`)}>Search the web</Act>}>Most counties have a community foundation that runs dozens of local scholarships through one application. {needPlace}</Step>
              <Step title="Civic and service clubs, local businesses and credit unions" act={<Act href={web(`${place || st} scholarship high school seniors Rotary OR Lions OR Kiwanis OR "credit union"`)}>Search the web</Act>}>Service clubs, banks, credit unions and local businesses often fund awards for students from their area.</Step>
              <Step title={`Your ${sport ? sport.toLowerCase() + " " : ""}club, league and booster club`} act={<Act href={web(`${sport || "athlete"} scholarship ${place || st}`)}>Search the web</Act>}>Ask your club director and high school athletic director. Booster clubs and youth leagues often give awards to their own seniors.</Step>
              <Step title="Family connections">Employers, unions, military service groups and faith communities. These are easy to miss and often have few applicants.</Step>
            </div>

            <div className="ring">
              <div className="ringh"><span className="ringn">2</span><p className="ringt">State</p></div>
              <Step title="File the FAFSA, every year" act={<><Act href="https://studentaid.gov/h/apply-for-aid/fafsa">Open the FAFSA</Act><Act href="https://studentaid.gov/apply-for-aid/fafsa/fafsa-deadlines">State deadlines</Act></>}>The FAFSA opens each fall and unlocks federal aid, most state aid and much of what colleges give. Some outside scholarships also ask for it. State deadlines can come months before the federal one.</Step>
              {st === "Maryland" ? (
                <Step title="Maryland Higher Education Commission (MHEC)" act={<Act href="https://mhec.maryland.gov/preparing/pages/financialaid/descriptions.aspx">State aid programs</Act>}>Maryland's priority deadline for state aid is March 1. Starting with the 2027–28 school year, Maryland state aid applications move to the new Maryland Student Information System (MDSIS), launching in January 2027. Check with your counselor which system your class uses.</Step>
              ) : (
                <Step title={st ? `${st}'s higher education agency` : "Your state's higher education agency"} act={<Act href={web(`${st || "state"} higher education agency state grants scholarships for residents`)}>Search the web</Act>}>Every state runs grants and scholarships for residents. Some need an extra state form on top of the FAFSA. {!st && <span className="hint" style={{ display: "block" }}>Choose your state above.</span>}</Step>
              )}
            </div>

            <div className="ring">
              <div className="ringh"><span className="ringn">3</span><p className="ringt">The colleges on your list</p></div>
              <p className="hint">Colleges give more scholarship money than any outside source. Ask each admissions and financial aid office about merit scholarships, honors programs and scholarships from the department for your major.</p>
              {colleges.length ? colleges.slice(0, 12).map((c) => (
                <Step key={c} title={c} act={<><Act href={web(`${c} scholarships ${major && !undecided ? major : "incoming freshmen"}`)}>Scholarships</Act><Act href={web(`${c} net price calculator`)}>Net price calculator</Act></>} />
              )) : <Step title="No schools yet">Add schools to My College List on your dashboard and they'll show up here with search links.</Step>}
            </div>

            <div className="ring">
              <div className="ringh"><span className="ringn">4</span><p className="ringt">National</p></div>
              <p className="hint">The biggest pools of applicants. Worth it, but apply locally first.</p>
              <Step title="CareerOneStop Scholarship Finder" act={<Act href="https://www.careeronestop.org/toolkit/training/find-scholarships.aspx">Open the Scholarship Finder</Act>}>Free and sponsored by the U.S. Department of Labor, with thousands of scholarships, grants and fellowships. None of them charge a fee to apply. Search it with your keywords below.</Step>
              <Step title={major && !undecided ? `Associations in ${major}` : "Associations in your field"} act={major && !undecided && <Act href={web(`${major} professional association scholarship undergraduate students`)}>Search the web</Act>}>Professional associations often fund students who plan to study in their field. {(!major || undecided) && "Once you have a major in mind, search here."}</Step>
            </div>

            <p className="secn">Your search words</p>
            <div className="card">
              <p className="hint">Use these in any scholarship search. Each one is a door: your major, your sport, where you live, what you do.</p>
              {keywords.length ? <div className="chips">{keywords.map((k) => <button key={k} type="button" className="chip" onClick={() => copyText(k, `Copied "${k}".`)}>{k}</button>)}</div>
                : <p className="n" style={{ margin: 0 }}>Fill in About you to build your list.</p>}
              {keywords.length > 0 && <p className="hint" style={{ margin: 0 }}>Tap a word to copy it.</p>}
            </div>

            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px" }}>Write three essays once</p>
              <p className="n" style={{ margin: 0 }}>Most scholarships ask a version of the same three questions: your story, a challenge you worked through, and your goals. Write strong versions of each, then adapt them. Your purpose from Step 3 and your story from Step 9 are a head start.</p>
            </div>

            <button type="button" className="btn" style={{ width: "100%", marginTop: 6 }} onClick={() => add()}>Add a scholarship you found</button>
          </div>
        )}

        {/* ================= TRACKER LIST ================= */}
        {tab === "track" && !item && (
          <div>
            <h1 className="t">My scholarships</h1>
            <p className="lead">Keep every scholarship in one place, sorted by deadline, so nothing slips past.</p>
            {list.length > 0 && (
              <div className="sum">
                <div><div className="sumn" style={{ color: soon.length ? FLAG : INK }}>{soon.length}</div><div className="suml">due in 30 days</div></div>
                <div><div className="sumn">{open.length}</div><div className="suml">to finish</div></div>
                <div><div className="sumn" style={{ color: NAVY2 }}>{submitted.length}</div><div className="suml">submitted</div></div>
                <div><div className="sumn" style={{ color: GREEN }}>{wonTotal ? money(wonTotal) : won.length}</div><div className="suml">{wonTotal ? "awarded" : "awarded"}</div></div>
              </div>
            )}
            {list.length > 0 && (
              <div className="seg" role="tablist">
                {[["open", "To finish"], ["sub", "Submitted"], ["done", "Decided"], ["all", "All"]].map(([v, l]) => (
                  <button key={v} type="button" onClick={() => setFilter(v)} style={{ background: filter === v ? NAVY : "#fff", color: filter === v ? "#fff" : MUTE, fontWeight: filter === v ? 600 : 400 }}>{l}</button>
                ))}
              </div>
            )}
            {shown.map((x) => { const d = dueLabel(x); const need = x.reqs.length; return (
              <button key={x.id} type="button" className="ecard" onClick={() => setOpenId(x.id)}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{x.name || "Untitled scholarship"}</span>
                  {d && <span className="pill" style={{ color: d.c }}>{d.txt}</span>}
                </div>
                <div className="hint" style={{ margin: "4px 0 0" }}>
                  <span style={{ color: STATUS_COLOR[x.status], fontWeight: 600 }}>{x.status}</span>
                  {" · "}{x.source}{x.amount ? " · " + (/^\$/.test(x.amount) ? x.amount : "$" + x.amount) : ""}{x.renewable ? " · renewable" : ""}{need ? ` · needs ${need} item${need === 1 ? "" : "s"}` : ""}
                </div>
              </button>); })}
            {list.length > 0 && !shown.length && <p className="n">Nothing here yet.</p>}
            {!list.length && <div className="card"><p className="n" style={{ margin: 0 }}>No scholarships yet. Start on the Find tab, or add one you already know about.</p></div>}
            <button type="button" className="btn" style={{ width: "100%", marginTop: 6 }} onClick={() => add()}>Add a scholarship</button>
            {list.length > 0 && <p className="hint" style={{ marginTop: 12 }}>A target, not a milestone: in senior fall and winter, a steady rhythm of applications beats a rush before one deadline. Use your Weekly Reps time for this.</p>}
          </div>
        )}

        {/* ================= TRACKER ITEM ================= */}
        {tab === "track" && item && (
          <div>
            <button type="button" className="mini" style={{ marginBottom: 14, color: MUTE }} onClick={() => setOpenId(null)}>← All scholarships</button>
            <div className="card">
              <div className="fd"><label className="lb" htmlFor="nm">Scholarship name</label><input id="nm" className="inp" value={item.name} onChange={(e) => up({ name: e.target.value })} /></div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="so">Who offers it</label><input id="so" className="inp" placeholder="e.g., County community foundation" value={item.sponsor} onChange={(e) => up({ sponsor: e.target.value })} /></div>
                <div className="fd"><label className="lb" htmlFor="src">Where you found it</label><select id="src" className="sel" value={item.source} onChange={(e) => up({ source: e.target.value })}>{SOURCES.map((s) => <option key={s}>{s}</option>)}</select></div>
              </div>
              <div className="row2">
                <div className="fd"><label className="lb" htmlFor="am">Amount</label><input id="am" className="inp" inputMode="decimal" placeholder="e.g., 1000" value={item.amount} onChange={(e) => up({ amount: e.target.value.replace(/[^0-9.,$]/g, "") })} /></div>
                <div className="fd"><label className="lb" htmlFor="dl">Deadline</label><input id="dl" type="date" className="inp" value={item.deadline} onChange={(e) => up({ deadline: e.target.value })} /></div>
              </div>
              <label className="tick" style={{ borderBottom: "none", paddingTop: 0 }}><input type="checkbox" checked={item.renewable} onChange={(e) => up({ renewable: e.target.checked })} /><span>Renewable for more than one year</span></label>
              <div className="fd"><label className="lb" htmlFor="lk">Link to the application</label><input id="lk" className="inp" type="url" placeholder="https://" value={item.link} onChange={(e) => up({ link: e.target.value.trim() })} />
                {/^https?:\/\//.test(item.link) && <a className="lk" href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, display: "inline-block", marginTop: 6 }}>Open the application</a>}</div>
            </div>

            <p className="secn">What it asks for</p>
            <div className="card" style={{ paddingTop: 4, paddingBottom: 4 }}>
              {REQS.map((r) => (
                <label key={r} className="tick"><input type="checkbox" checked={item.reqs.includes(r)} onChange={() => up({ reqs: item.reqs.includes(r) ? item.reqs.filter((y) => y !== r) : [...item.reqs, r] })} /><span>{r}</span></label>
              ))}
            </div>
            {item.reqs.includes("Letters of recommendation") && <p className="hint">Ask the people writing your letters at least three weeks before the deadline, and give them your activity résumé.</p>}

            <p className="secn">Status</p>
            <div className="chips">{STATUS.map((s) => <button key={s} type="button" className={"chip" + (item.status === s ? " on" : "")} onClick={() => up({ status: s })}>{s}</button>)}</div>
            {item.status === "Awarded" && <div className="alert" style={{ background: "#E9F4EE", color: GREEN }}><b>Congratulations.</b> Send a thank-you note to the sponsor, and report this award to the college you'll attend. See Stay safe for why that matters for athletes.</div>}
            <div className="fd" style={{ marginTop: 12 }}><label className="lb" htmlFor="nt">Notes</label><textarea id="nt" className="inp ta" placeholder="Essay prompt, who's writing your letters, what to follow up on" value={item.note} onChange={(e) => up({ note: e.target.value })} /></div>

            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => { setOpenId(null); setMsg("Saved."); }}>Done</button>
              <button type="button" className="btn gh" onClick={() => del(item.id)} style={{ color: confirm === item.id ? FLAG : MUTE }}>{confirm === item.id ? "Tap again to remove" : "Remove"}</button>
            </div>
          </div>
        )}

        {/* ================= STAY SAFE ================= */}
        {tab === "safe" && (
          <div>
            <h1 className="t">Stay safe and keep what you win</h1>
            <p className="lead">Real scholarships never cost money to apply for or to receive. Check any offer that comes to you, especially one you didn't go looking for.</p>

            <p className="secn">Check an offer</p>
            <div className="card" style={{ paddingTop: 4, paddingBottom: 4 }}>
              {RED_FLAGS.map((f, i) => (
                <label key={i} className="tick"><input type="checkbox" checked={flags.includes(i)} onChange={() => setFlags((p) => p.includes(i) ? p.filter((y) => y !== i) : [...p, i])} /><span>{f}</span></label>
              ))}
            </div>
            {flags.length > 0 ? (
              <div className="alert" style={{ background: "#F6E9E9", color: FLAG }}><b>Walk away.</b> {flags.length === 1 ? "That is" : "Those are"} a warning sign of a scholarship scam. Don't pay, and don't share account numbers or your FSA ID. You can report it to the Federal Trade Commission at <a className="lk" style={{ color: FLAG }} href="https://reportfraud.ftc.gov" target="_blank" rel="noopener noreferrer">ReportFraud.ftc.gov</a>.</div>
            ) : <p className="hint">Tick anything that's true about the offer.</p>}

            <p className="secn">For student-athletes</p>
            <div className="card">
              <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px" }}>Report every outside scholarship</p>
              <p className="n">Tell the financial aid office at the college you'll attend about every outside scholarship you win. If you'll be on a team, tell the athletics compliance office too. Outside money can change your aid package, and at NCAA schools it can count toward your team's aid limits and your eligibility. Report it even if the check comes to you.</p>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px" }}>Ask how outside money is used</p>
              <p className="n" style={{ margin: 0 }}>Your total aid generally can't go over the college's cost of attendance. Ask each college whether an outside scholarship lowers your loans first or your grants, and get the answer in writing.</p>
            </div>

            <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px" }}>Free help is everywhere</p>
              <p className="n" style={{ margin: 0 }}>Your school counselor, the college financial aid office and the government's own sites at studentaid.gov are all free. You never need to pay anyone to find or apply for a scholarship.</p>
            </div>
          </div>
        )}
      </div>

      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
