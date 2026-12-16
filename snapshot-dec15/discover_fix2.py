p = '/home/claude/discover/Discover.jsx'
s = open(p).read()


def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:60], s.count(a))
    s = s.replace(a, b)


# --- sports: rename to match dashboard, split swim/dive, add the rest
r('name: "Track & Field",', 'name: "Track and Field",')
r('''    name: "Swimming & Diving",
    positions: ["Sprint free", "Distance free", "Backstroke", "Breaststroke", "Butterfly", "IM", "Diving"],''',
  '''    name: "Swimming",
    positions: ["Sprint free", "Distance free", "Backstroke", "Breaststroke", "Butterfly", "IM", "Open water"],''')

NEW = '''  archery: {
    name: "Archery",
    positions: ["Recurve", "Compound", "Barebow"],
    technical: ["Stance and posture", "Anchor point consistency", "Release", "Follow-through", "Equipment tuning"],
    tactical: ["Shot routine", "Reading wind", "Scoring strategy across an end", "Adjusting sight marks", "Tournament preparation"],
    physical: ["Draw-side strength", "Bow-arm stability", "Core stability", "Endurance across a long round", "Breathing control"],
  },
  badminton: {
    name: "Badminton",
    positions: ["Singles", "Doubles", "Mixed doubles"],
    technical: ["Clears", "Smash", "Drop shot", "Net play", "Serve and return", "Grip changes"],
    tactical: ["Rally construction", "Court positioning", "Reading opponents", "Doubles rotation", "Adjusting mid-match"],
    physical: ["Footwork speed", "Explosive jumps", "Wrist and forearm power", "Endurance across games", "Recovery between rallies"],
  },
  beachvolleyball: {
    name: "Beach Volleyball",
    positions: ["Blocker", "Defender", "Split blocker"],
    technical: ["Passing in the sand", "Hand setting", "Attacking shots", "Serving in wind", "Blocking", "Digging"],
    tactical: ["Reading the opponent", "Shot selection", "Serve targeting", "Partner communication", "Playing the conditions"],
    physical: ["Jumping in the sand", "Lateral movement", "Endurance in heat", "Core strength", "Recovery between matches"],
  },
  bowling: {
    name: "Bowling",
    positions: ["Leadoff", "Middle of the lineup", "Anchor", "Baker format"],
    technical: ["Approach and timing", "Release", "Accuracy to target", "Spare shooting", "Ball speed control"],
    tactical: ["Reading lane conditions", "Ball selection", "Adjusting lines", "Spare strategy", "Mental reset between frames"],
    physical: ["Balance at the line", "Arm swing consistency", "Leg drive", "Endurance across a block", "Wrist strength"],
  },
  diving: {
    name: "Diving",
    positions: ["1-meter", "3-meter", "Platform"],
    technical: ["Approach and hurdle", "Takeoff", "Rotation", "Body line", "Entry"],
    tactical: ["Dive list selection", "Degree of difficulty choices", "Competition routine", "Learning new dives", "Responding to scores"],
    physical: ["Leg power", "Core strength", "Flexibility", "Air awareness", "Landing durability"],
  },
  equestrian: {
    name: "Equestrian",
    positions: ["Hunt seat equitation", "Over fences", "Western horsemanship", "Reining"],
    technical: ["Position and seat", "Use of aids", "Rhythm and pace", "Jumping or pattern accuracy", "Riding an unfamiliar horse"],
    tactical: ["Course or pattern planning", "Reading a horse quickly", "Warm-up decisions", "Ring presence", "Adjusting mid-ride"],
    physical: ["Core stability", "Leg strength", "Balance", "Endurance", "Coordination"],
  },
  fencing: {
    name: "Fencing",
    positions: ["Foil", "Épée", "Sabre"],
    technical: ["Footwork", "Lunge", "Parry and riposte", "Point or blade control", "Attack in preparation"],
    tactical: ["Distance management", "Reading opponents", "Bout strategy", "Using the clock", "Adjusting between touches"],
    physical: ["Explosive first step", "Leg endurance", "Hand speed", "Reaction time", "Recovery between bouts"],
  },
  gymnastics: {
    name: "Gymnastics",
    positions: ["Vault", "Uneven bars", "Balance beam", "Floor", "Pommel horse", "Rings", "Parallel bars", "High bar", "All-around"],
    technical: ["Basic form and lines", "Skill execution", "Connections", "Landings", "Difficulty progression"],
    tactical: ["Routine construction", "Competition routine", "Handling a fall mid-routine", "Learning new skills safely", "Responding to scores"],
    physical: ["Strength-to-weight", "Flexibility", "Power", "Air awareness", "Injury resilience"],
  },
  icehockey: {
    name: "Ice Hockey",
    positions: ["Center", "Wing", "Defense", "Goalie"],
    technical: ["Skating stride", "Edge work", "Puck handling", "Passing and receiving", "Shooting", "Checking or saves"],
    tactical: ["Positional play", "Reading the rush", "Breakouts", "Special teams", "Hockey sense"],
    physical: ["Skating speed", "Strength on the puck", "Conditioning across shifts", "Agility", "Recovery between shifts"],
  },
  rifle: {
    name: "Rifle",
    positions: ["Air rifle", "Smallbore", "Both"],
    technical: ["Position building", "Natural point of aim", "Trigger control", "Follow-through", "Sight picture"],
    tactical: ["Shot process", "Match pacing", "Reading conditions", "Equipment preparation", "Resetting after a bad shot"],
    physical: ["Stability", "Breathing control", "Postural endurance", "Heart-rate control", "Fine motor control"],
  },
  rodeo: {
    name: "Rodeo",
    positions: ["Barrel racing", "Breakaway roping", "Goat tying", "Team roping", "Tie-down roping", "Steer wrestling", "Rough stock"],
    technical: ["Event technique", "Horsemanship", "Rope handling", "Starts out of the box", "Finishing a run"],
    tactical: ["Reading the stock", "Run planning", "Arena awareness", "Draw preparation", "Season planning"],
    physical: ["Grip and hand strength", "Core strength", "Balance", "Explosiveness", "Durability"],
  },
  rowing: {
    name: "Rowing",
    positions: ["Sweep · port", "Sweep · starboard", "Sculling", "Coxswain"],
    technical: ["Catch timing", "Drive sequence", "Finish and release", "Blade work", "Steering and calls"],
    tactical: ["Race plan", "Pacing", "Rhythm with the crew", "Responding to moves", "Training discipline"],
    physical: ["Erg performance", "Aerobic base", "Leg drive", "Core and back strength", "Mental toughness in the last 500"],
  },
  sailing: {
    name: "Sailing",
    positions: ["Skipper", "Crew", "Singlehanded"],
    technical: ["Boat handling", "Sail trim", "Tacks and gybes", "Starts", "Mark roundings"],
    tactical: ["Reading wind shifts", "Rules knowledge", "Fleet positioning", "Course strategy", "Crew communication"],
    physical: ["Hiking strength", "Balance", "Agility in the boat", "Endurance", "Hand strength"],
  },
  skiing: {
    name: "Skiing",
    positions: ["Alpine · slalom", "Alpine · giant slalom", "Nordic · classic", "Nordic · skate"],
    technical: ["Edge control", "Line choice", "Turn shape or stride", "Starts", "Technique in changing snow"],
    tactical: ["Course inspection", "Pacing", "Wax and equipment preparation", "Race-day routine", "Adjusting to conditions"],
    physical: ["Leg strength", "Aerobic capacity", "Balance", "Core strength", "Durability"],
  },
  squash: {
    name: "Squash",
    positions: ["Top of the ladder", "Middle of the ladder", "Developing"],
    technical: ["Drives", "Drops", "Boasts", "Volleys", "Serve and return"],
    tactical: ["Controlling the T", "Shot selection", "Reading opponents", "Pace changes", "Adjusting mid-match"],
    physical: ["Court movement", "Lunging strength", "Endurance across games", "Recovery between rallies", "Agility"],
  },
  synchronizedswimming: {
    name: "Synchronized Swimming",
    positions: ["Solo", "Duet", "Team"],
    technical: ["Sculling", "Eggbeater", "Figures", "Lifts", "Extension and lines"],
    tactical: ["Routine timing", "Synchronization with partners", "Learning choreography", "Competition routine", "Performance and expression"],
    physical: ["Breath control", "Flexibility", "Leg strength", "Core strength", "Endurance"],
  },
  tabletennis: {
    name: "Table Tennis",
    positions: ["Singles", "Doubles", "Both"],
    technical: ["Forehand loop", "Backhand", "Serve", "Receive", "Spin variety", "Blocking"],
    tactical: ["Serve-and-attack patterns", "Reading spin", "Point construction", "Adjusting mid-match", "Doubles movement"],
    physical: ["Footwork", "Reaction time", "Hand speed", "Endurance", "Core rotation"],
  },
  waterpolo: {
    name: "Water Polo",
    positions: ["Center", "Attacker", "Defender", "Utility", "Goalkeeper"],
    technical: ["Eggbeater", "Passing", "Shooting", "Ball control", "Defending or saves"],
    tactical: ["Positional play", "Counterattack", "Man-up and man-down", "Reading the game", "Communication"],
    physical: ["Swimming speed", "Leg strength", "Strength in contact", "Endurance", "Recovery"],
  },
  weightlifting: {
    name: "Weight Lifting",
    positions: ["Lighter weight class", "Middle weight class", "Heavier weight class"],
    technical: ["Snatch technique", "Clean technique", "Jerk technique", "Positions and receiving", "Consistency under load"],
    tactical: ["Attempt selection", "Meet-day routine", "Warm-up timing", "Training plan discipline", "Weight class planning"],
    physical: ["Leg strength", "Explosive power", "Mobility", "Stability overhead", "Recovery between sessions"],
  },
'''
r('''  other: {
    name: "Another sport",''', NEW + '''  other: {
    name: "Another sport",''')
r('''{Object.entries(SPORTS).map(([k, v]) => (''',
  '''{Object.entries(SPORTS).sort((a, b) => (a[0] === "other" ? 1 : b[0] === "other" ? -1 : a[1].name.localeCompare(b[1].name))).map(([k, v]) => (''')

# --- why reflection
r('''const [stmt, setStmt] = useState(init("stmt", { adj: "", strong: "", known: "", improve: "", matters: "" }));''',
  '''const [stmt, setStmt] = useState(init("stmt", { adj: "", strong: "", known: "", improve: "", matters: "" }));
  const [why, setWhy] = useState(init("why", ""));''')
r('''develop, coachCheck, supports, resources, barriers, control, topStrengths, growth, stmt });
  }, [stage,''', '''develop, coachCheck, supports, resources, barriers, control, topStrengths, growth, stmt, why });
  }, [why, stage,''')
r('''    setStmt({ adj: "", strong: "", known: "", improve: "", matters: "" });
    setShowText''', '''    setStmt({ adj: "", strong: "", known: "", improve: "", matters: "" }); setWhy("");
    setShowText''')
r('''case "statement": return stmt.adj && stmt.known && stmt.strong;''',
  '''case "statement": return stmt.adj && stmt.known && stmt.strong && why.trim().length >= 15;''')
r('''case "statement": return "Fill the first three blanks to finish your statement.";''',
  '''case "statement": return "Fill the first three blanks and write a sentence or two about what drives you.";''')
r('''                  onToggle={(o) => setStmt({ ...stmt, matters: stmt.matters === o ? "" : o })} />}
          </Section>''', '''                  onToggle={(o) => setStmt({ ...stmt, matters: stmt.matters === o ? "" : o })} />}

            <h3 className="crs-h3">Reflection: What drives you to compete?</h3>
            <p className="crs-note">
              This is your why. One or two sentences, in your own words. There is no right answer,
              and it is fine if your reason is not about playing in college.
            </p>
            <textarea id="why" className="crs-text" value={why} maxLength={600}
              placeholder="I compete because…"
              onChange={(e) => setWhy(e.target.value)} />
          </Section>''')
r('''            <Panel title="My strengths" sub="What I bring right now">''',
  '''            <Panel title="My why" sub="What drives me to compete">
              <p className="crs-stmt" style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>{why || "—"}</p>
            </Panel>

            <Panel title="My strengths" sub="What I bring right now">''')
r('''["Identity statement", "Your first draft of your Step 3 mission statement"],''',
  '''["Identity statement", "Step 3 milestone: save it in your dashboard, then use it in your profile and coach emails"],
                ["Your why", "Step 3 milestone: write your why, and your Level II reflection"],''')
r('''buildText({ profile, sport, stmt, topStrengths''', '''buildText({ why, profile, sport, stmt, topStrengths''', 2)
r('''  const blk = (t, items) => {''', '''  L.push("");
  L.push("MY WHY · WHAT DRIVES ME TO COMPETE");
  L.push(d.why || "—");
  const blk = (t, items) => {''')
open(p, 'w').write(s)
print("ok")
