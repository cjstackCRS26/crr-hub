        {/* ======================= WHO I AM ======================= */}
        {d.tab === "who" && <>@@WORDS@@
          <h3 className="t">In your own words</h3>
          @@ID@@
          @@WHY@@
        </>}

        {/* ======================= VALUES ======================= */}
        {d.tab === "values" && <>
          <p className="kick">Strand 2 of 4</p><h1 className="t">What I value</h1>
          <p className="n">Values are what you won't trade away. Pick three to five, put them in order, and say why each one matters. Coaches recruit people whose values fit their program, and you should choose programs that fit yours.</p>
          <div className="chips">{VALUES.map((v) => { const on = d.values.some((x) => x.v === v); return <button key={v} type="button" className={"chip" + (on ? " on" : "")} aria-pressed={on} disabled={!on && d.values.length >= 5} onClick={() => toggleValue(v)}>{v}</button>; })}</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            <input className="inp" aria-label="Another value" placeholder="Another value" maxLength={30} value={newPlat} onChange={(e) => setNewPlat(e.target.value)} />
            <button type="button" className="chip" disabled={!clean(newPlat) || d.values.length >= 5 || d.values.some((x) => x.v.toLowerCase() === clean(newPlat).toLowerCase())} onClick={() => { toggleValue(clean(newPlat)); setNewPlat(""); }}>Add</button>
          </div>
          {d.values.map((v, i) => (
            <div key={v.v} className="card" style={{ borderLeft: `3px solid ${words(v.why) >= 4 ? GREEN : LINE}` }}>
              <div className="ch"><span style={{ fontSize: 15, fontWeight: 700 }}><span style={{ color: GOLD, fontFamily: "'IBM Plex Serif',Georgia,serif", marginRight: 8 }}>{i + 1}</span>{v.v}</span>
                <span style={{ display: "flex", gap: 4 }}>
                  <button type="button" className="mini" aria-label={`Move ${v.v} up`} disabled={i === 0} onClick={() => moveValue(i, -1)}>↑</button>
                  <button type="button" className="mini" aria-label={`Move ${v.v} down`} disabled={i === d.values.length - 1} onClick={() => moveValue(i, 1)}>↓</button>
                  <button type="button" className="mini" aria-label={`Remove ${v.v}`} onClick={() => toggleValue(v.v)}>✕</button>
                </span></div>
              <input className="inp" aria-label={`Why ${v.v} matters`} maxLength={140} placeholder={`Why ${v.v.toLowerCase()} matters to me…`} value={v.why} onChange={(e) => up((p) => ({ values: p.values.map((x) => (x.v === v.v ? { ...x, why: e.target.value } : x)) }))} />
            </div>))}
          {d.values.length > 0 && d.values.length < 3 && <p className="hint">Pick at least three.</p>}
        </>}

        {/* ======================= WHAT I BRING ======================= */}
        {d.tab === "bring" && <>@@PILLARS@@
          <h3 className="t">What makes me different</h3>
          @@SO@@
        </>}

        {/* ======================= LOOKING FOR ======================= */}
        {d.tab === "looking" && <>
          <p className="kick">Strand 4 of 4</p><h1 className="t">What I'm looking for</h1>
          <p className="n">Recruiting goes both ways. Coaches are deciding whether you fit them, and you are deciding whether they fit you. Say what you want in each part of college, then pick the questions you'll ask every coach.</p>
          {FIT.map((f) => (
            <div key={f.key} className="card" style={{ borderLeft: `3px solid ${lookArea(f.key).length ? GREEN : LINE}` }}>
              <div className="ch"><span className="cn">{f.label}</span></div>
              <p className="lb">{f.q}</p>
              <div className="chips">{f.ideas.map((t) => { const on = d.looking[f.key].picks.includes(t); return <button key={t} type="button" className={"chip" + (on ? " on" : "")} aria-pressed={on} style={{ fontSize: 12.5, padding: "7px 11px" }} onClick={() => setLook(f.key, { picks: on ? d.looking[f.key].picks.filter((x) => x !== t) : [...d.looking[f.key].picks, t] })}>{t}</button>; })}</div>
              <input className="inp" aria-label={`${f.label}: in my own words`} maxLength={140} placeholder="Or in your own words" value={d.looking[f.key].text} onChange={(e) => setLook(f.key, { text: e.target.value })} />
            </div>))}
          <h3 className="t">Three questions I'll ask every coach</h3>
          <p className="hint">Built from your values and what you're looking for. Pick three, or write your own.</p>
          {qSuggest.length === 0 && <p className="hint">Pick your values and fill in what you're looking for, and questions will appear here.</p>}
          {qSuggest.map((q) => { const on = d.questions.includes(q); return <button key={q} type="button" className="qopt" aria-pressed={on} disabled={!on && d.questions.length >= 3} onClick={() => toggleQ(q)} style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK, borderColor: on ? NAVY : LINE }}>{on ? "✓  " : ""}{q}</button>; })}
          {d.questions.filter((q) => !qSuggest.includes(q)).map((q) => <button key={q} type="button" className="qopt" aria-pressed="true" onClick={() => toggleQ(q)} style={{ background: NAVY, color: "#fff", borderColor: NAVY }}>{"✓  "}{q}</button>)}
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            <input className="inp" aria-label="My own question" placeholder="Write your own question" maxLength={160} value={d.qDraft} onChange={(e) => up({ qDraft: e.target.value })} />
            <button type="button" className="chip" disabled={!clean(d.qDraft) || d.questions.length >= 3} onClick={() => { const q = noDot(clean(d.qDraft)); toggleQ(/\?$/.test(q) ? q : q + "?"); up({ qDraft: "" }); }}>Add</button>
          </div>
          <p className="hint" style={{ marginTop: 8 }}>{d.questions.length} of 3 chosen. Your first question closes your 30-second pitch.</p>
        </>}

        {/* ======================= DNA PROFILE ======================= */}
        {d.tab === "profile" && <>
          {!brandReady && <div className="fl noprint"><p className="hint" style={{ margin: 0 }}>Still to finish: {[!whoDone && "Who I am", !valuesDone && "What I value", !bringDone && "What I bring", !lookingDone && "What I'm looking for"].filter(Boolean).join(", ")}. Empty parts are left off.</p></div>}
          <div className="dna" id="dna">
            <div className="dh">
              <div><p className="dk">ATHLETE DNA PROFILE</p><h1>{name || "Your name"}</h1><p className="dm">{[sport && (pos ? `${sport} · ${pos}` : sport), grad && `Class of ${grad}`, school].filter(Boolean).join("  ·  ")}</p></div>
              {w3.length > 0 && <p className="dw">{w3.join(" · ")}</p>}
            </div>
            {strandBox("1", "Who I am", whoDone, <>{clean(d.identity) && <p className="db">{clean(d.identity)}</p>}{clean(d.why) && <p className="db"><b>Why I play:</b> {clean(d.why)}</p>}</>)}
            {strandBox("2", "What I value", valuesDone, values.length ? <ol className="dl">{values.map((v) => <li key={v.v}><b>{v.v}.</b> {clean(v.why)}</li>)}</ol> : null)}
            {strandBox("3", "What I bring", bringDone, <>{pillars.map((p, i) => <p key={i} className="db"><b>{clean(p.label)}</b> <span className="dt">{TYPES.find((t) => t.key === p.type)?.label}</span><br />{clean(p.proof)}{p.confirm ? <span className="dc">{" · "}{clean(p.confirm)} can confirm</span> : null}</p>)}{clean(d.standout) && <p className="db"><b>What sets me apart:</b> {clean(d.standout)}</p>}</>)}
            {strandBox("4", "What I'm looking for", lookingDone, <>{FIT.filter((f) => lookArea(f.key).length).map((f) => <p key={f.key} className="db"><b>{f.label}:</b> {lookArea(f.key).join(", ")}</p>)}{d.questions.length > 0 && <><p className="db" style={{ marginTop: 8 }}><b>Questions I ask every coach</b></p><ol className="dl">{d.questions.map((q) => <li key={q}>{q}</li>)}</ol></>}</>)}
            <p className="df">College Recruiting Readiness · Level IV · Step 8 · Built by the student, shared by choice.</p>
          </div>
          <div className="noprint" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
            <button type="button" className="btn" onClick={() => window.print()}>Print or save as PDF</button>
          </div>
          <p className="hint noprint">Bring it to a counselor meeting, a parent conversation or a campus visit. It has no contact details or stats, so it's safe to share.</p>
        </>}

