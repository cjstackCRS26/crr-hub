        {/* ======================= SPORT WHEEL ======================= */}
        {d.tab === "wheel" && <>
          <p className="kick">Part of strand 3 · What I bring</p><h1 className="t">My sport wheel</h1>
          <p className="n">Eight skills college coaches look at in your sport. Rate yourself honestly, then ask your coach to rate you on the same wheel. Where the two shapes differ is the conversation that will help you most.</p>
          <div className="card">
            <label className="lb" htmlFor="sws">My sport</label>
            <select id="sws" className="sel" value={swKey} onChange={(e) => setSW({ sport: e.target.value })}>
              <option value="">Choose your sport</option>
              {Object.entries(SPORT_WHEELS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
            </select>
            {!d.sw.sport && wheel && prof.sport && <p className="hint" style={{ marginTop: 6, marginBottom: 0 }}>Filled in from your profile.</p>}
          </div>
          {wheel && <>
            <div className="card">
              <WheelSVG spokes={spokes} self={d.sw.self} coach={d.sw.coach} />
              <p className="dlg"><span className="sw1" /> My rating{Object.keys(d.sw.coach).length > 0 ? <><span className="sw2" /> Coach's rating</> : null}</p>
            </div>
            <h3 className="t">1 · Rate yourself</h3>
            <p className="hint">For the level you're playing at right now. {LEVELS4.map((l, i) => `${i + 1} ${l}`).join(" · ")}.</p>
            <div className="card">
              {wheel.spokes.map(([k, sp]) => (
                <div key={sp} className="swrow"><span style={{ fontSize: 14, fontWeight: 600 }}>{sp}<span className="swk">{KIND[k]}</span></span>
                  <span className="lv" role="group" aria-label={`My rating: ${sp}`}>{LEVELS4.map((l, i) => <button key={l} type="button" title={l} aria-label={`${sp}: ${l}`} aria-pressed={d.sw.self[sp] === i + 1} className={d.sw.self[sp] === i + 1 ? "on" : ""} onClick={() => setSW({ self: { ...d.sw.self, [sp]: i + 1 } })}>{i + 1}</button>)}</span></div>))}
            </div>
            <h3 className="t">2 · Your coach rates you</h3>
            <p className="hint">Show your coach this wheel, or read them the eight skills. Ask them to rate you honestly, then enter their numbers. Don't show them your ratings first.</p>
            <div className="card">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                <input className="inp" style={{ flex: "2 1 180px" }} aria-label="Coach's name" placeholder="Coach's name, e.g. Coach Rivera" maxLength={60} value={d.sw.coachName} onChange={(e) => setSW({ coachName: e.target.value })} />
                <input className="inp" style={{ flex: "1 1 130px" }} type="date" aria-label="Date your coach rated you" value={d.sw.coachOn} onChange={(e) => setSW({ coachOn: e.target.value })} />
              </div>
              {wheel.spokes.map(([k, sp]) => (
                <div key={sp} className="swrow"><span style={{ fontSize: 14, fontWeight: 600 }}>{sp}</span>
                  <span className="lv co" role="group" aria-label={`Coach rating: ${sp}`}>{LEVELS4.map((l, i) => <button key={l} type="button" title={l} aria-label={`Coach, ${sp}: ${l}`} aria-pressed={d.sw.coach[sp] === i + 1} className={d.sw.coach[sp] === i + 1 ? "on" : ""} onClick={() => setSW({ coach: { ...d.sw.coach, [sp]: i + 1 }, coachOn: d.sw.coachOn || todayISO() })}>{i + 1}</button>)}</span></div>))}
            </div>
            {coachDone && selfDone && <>
              <h3 className="t">3 · Talk about the gaps</h3>
              <div className="card">
                {gaps.length === 0 ? <p className="n" style={{ margin: 0 }}>You and your coach see you the same way on all eight. That's rare. Ask what would move each one up a level.</p> : <>
                  <p className="n">Start with the biggest gap. Ask your coach what they see that you don't, or what you'd need to show them.</p>
                  {gaps.slice(0, 4).map((g) => <div key={g.sp} className="row"><span><b>{g.sp}</b></span><span className="hint" style={{ margin: 0 }}>You {LEVELS4[d.sw.self[g.sp] - 1].toLowerCase()} · coach {LEVELS4[d.sw.coach[g.sp] - 1].toLowerCase()}{g.diff > 0 ? " · you rated higher" : " · coach rated higher"}</span></div>)}
                </>}
                <label className="tick" style={{ marginTop: 8 }}><input type="checkbox" checked={d.sw.talked} onChange={() => setSW({ talked: !d.sw.talked })} />My coach and I talked through the biggest gap</label>
              </div>
            </>}
            {selfDone && <p className="hint">Your top-rated skills will show up as ideas for your pillars on the next screen.</p>}
          </>}
        </>}

