/* O.W.N. ID · Athlete Development Wheel · sport library
   From Coach Stack's "O.W.N ID Athlete Development Wheel — Product Overview & Implementation Draft".
   Every sport: Attitude + Coachability (universal) + 2 technical, 2 strategy, 2 athleticism.
   Descriptions and indicators for sport categories are drafts for Coach Stack's review. */

export const SCALE = [
  [1, "Developing", "Significant opportunity for improvement"],
  [2, "Emerging", "Shows some ability; consistency is developing"],
  [3, "Competent", "Shows an appropriate level of ability"],
  [4, "Strong", "Consistently shows a high level of ability"],
  [5, "Exceptional", "Shows an outstanding level of ability"],
];
export const KINDS = { U: "Universal", T: "Technical / Skill", S: "Strategy / Game Awareness", A: "Athleticism" };

export const UNIVERSAL = [
  { key: "attitude", kind: "U", name: "Attitude",
    desc: "Mindset, commitment, competitiveness, accountability, resilience, work ethic and response to adversity.",
    ind: ["Shows consistent effort and commitment", "Competes with a positive, determined mindset", "Takes responsibility for performance and behavior", "Responds constructively to mistakes and challenges", "Shows a willingness to improve"] },
  { key: "coachability", kind: "U", name: "Coachability",
    desc: "Receiving instruction, accepting feedback, making adjustments and applying coaching.",
    ind: ["Listens attentively to instruction", "Accepts constructive feedback", "Applies coaching points in practice and competition", "Makes adjustments when needed", "Shows a willingness to learn and improve"] },
];

const c = (key, kind, name, desc, ind) => ({ key, kind, name, desc, ind });

export const SPORTS = {
  soccer: { name: "Soccer", posLabel: "Position", positions: ["Goalkeeper", "Defender", "Midfielder", "Forward"], cats: [
    c("t1", "T", "Ball Control & First Touch", "Receiving and controlling the ball cleanly under pressure.", ["First touch sets up the next action", "Controls balls in the air and on the ground", "Keeps the ball under pressure with either foot"]),
    c("t2", "T", "Passing, Dribbling & Finishing", "Moving the ball with purpose and finishing chances.", ["Passes accurately over short and long range", "Beats a defender when the moment calls for it", "Finishes or creates when chances come"]),
    c("s1", "S", "Field Vision & Awareness", "Seeing the field before the ball arrives.", ["Checks shoulders before receiving", "Spots open teammates and space early", "Knows where pressure is coming from"]),
    c("s2", "S", "Tactical Understanding & Decision-Making", "Understanding the team's shape and choosing the right action.", ["Makes the right choice on the ball more often than not", "Understands role in and out of possession", "Adjusts to the game plan and the opponent"]),
    c("a1", "A", "Speed & Acceleration", "Quickness over the first steps and top speed.", ["Wins races to the ball", "Accelerates out of turns", "Recovers quickly when beaten"]),
    c("a2", "A", "Endurance & Work Rate", "Keeping intensity for the whole match.", ["Covers ground from start to finish", "Presses and recovers repeatedly", "Performance holds late in games"]),
  ], pos: {
    Goalkeeper: { t1: "Handling, catching and distribution with hands and feet.", t2: "Distribution: goal kicks, throws and passing out of the back.", s1: "Reading the play and organizing the back line.", a1: "Explosive movement off the line and across the goal, not straight-line sprint speed.", a2: "Focus and readiness through long quiet spells." },
    Defender: { s2: "Positioning, covering and holding the line.", a1: "Recovery speed and change of direction against attackers." },
    Midfielder: { s1: "Scanning to connect play in both directions.", a2: "Box-to-box running and repeated efforts." },
    Forward: { t2: "Finishing and creating chances in the final third.", a1: "Acceleration to get behind the line or create separation." },
  } },
  lacrosse: { name: "Lacrosse", posLabel: "Position", positions: ["Goalie", "Defender", "Midfielder", "Attack"], cats: [
    c("t1", "T", "Stick Skills & Ball Control", "Cradling, protecting and handling the ball with both hands.", ["Protects the stick under pressure", "Uses both hands comfortably", "Wins ground balls cleanly"]),
    c("t2", "T", "Passing, Catching & Shooting", "Moving the ball accurately and finishing.", ["Hits teammates' sticks on the move", "Catches cleanly in traffic", "Shoots with accuracy and placement"]),
    c("s1", "S", "Field Vision & Situational Awareness", "Seeing the whole field and the situation.", ["Recognizes slides and open players", "Knows the clock, the score and the man-up or man-down situation", "Communicates what they see"]),
    c("s2", "S", "Offensive & Defensive IQ", "Understanding sets, rotations and when to push or hold.", ["Executes the offense and defense as called", "Makes smart decisions with the ball", "Rotates and slides on time"]),
    c("a1", "A", "Speed, Agility & Quickness", "Short bursts, change of direction and footwork.", ["Changes direction sharply", "Gets a step on an opponent", "Recovers in transition"]),
    c("a2", "A", "Strength, Balance & Physicality", "Winning contact and staying balanced.", ["Holds position through contact", "Stays balanced when checked", "Competes for ground balls"]),
  ], pos: {
    Goalie: { t1: "Stick positioning, saves and clears.", t2: "Outlet passes and clearing accuracy.", s1: "Directing the defense and reading shooters.", a1: "Reaction time and quick feet in the crease." },
    Defender: { t2: "Checks, clears and outlet passes more than shooting.", a2: "Body position and approach on defense." },
    Midfielder: { a1: "Transition speed both ways." },
    Attack: { t2: "Feeding and finishing around the crease.", a1: "Dodging speed and creating separation." },
  } },
  basketball: { name: "Basketball", posLabel: "Position", positions: ["Guard", "Wing", "Post"], cats: [
    c("t1", "T", "Ball Handling & Control", "Handling the ball with both hands under pressure.", ["Dribbles with either hand", "Protects the ball against pressure", "Takes care of the ball"]),
    c("t2", "T", "Shooting, Passing & Finishing", "Scoring and creating for others.", ["Shoots with sound mechanics", "Delivers accurate passes on time", "Finishes through contact"]),
    c("s1", "S", "Court Vision & Decision-Making", "Seeing the floor and making the right play.", ["Finds the open teammate", "Makes good shot choices", "Plays at the right pace"]),
    c("s2", "S", "Offensive & Defensive IQ", "Understanding sets, spacing and team defense.", ["Executes the offense and spacing", "Rotates and helps on defense", "Knows personnel and game situations"]),
    c("a1", "A", "Speed, Quickness & Agility", "First step, lateral quickness and change of direction.", ["Beats a defender off the dribble", "Slides and stays in front", "Gets up and down the floor"]),
    c("a2", "A", "Explosiveness & Vertical Athleticism", "Jumping, power and reaching the rim.", ["Rebounds above the rim or in traffic", "Explodes off one or two feet", "Contests and finishes at the rim"]),
  ], pos: {
    Guard: { t1: "Running the offense and breaking pressure.", s1: "Running the team and controlling tempo." },
    Wing: { t2: "Shooting off movement and attacking closeouts." },
    Post: { t1: "Catching and holding the ball in traffic.", t2: "Finishing around the basket and passing out of the post.", a1: "Footwork and quickness in the paint more than open-floor speed." },
  } },
  football: { name: "Football", posLabel: "Position", positions: ["Quarterback", "Running back", "Receiver", "Offensive line", "Defensive line", "Linebacker", "Defensive back", "Specialist"], cats: [
    c("t1", "T", "Position-Specific Technique", "The core technique your position demands.", ["Uses proper technique on most reps", "Technique holds up against good opponents", "Keeps improving technique in practice"]),
    c("t2", "T", "Execution & Fundamentals", "Doing the basics right, play after play.", ["Assignments are executed correctly", "Fundamentals hold under fatigue", "Few mental errors or penalties"]),
    c("s1", "S", "Football IQ & Situational Awareness", "Understanding the game and the situation.", ["Knows down, distance and clock", "Understands the scheme and their role in it", "Learns the playbook quickly"]),
    c("s2", "S", "Play Recognition & Decision-Making", "Reading what's happening and reacting right.", ["Diagnoses plays quickly", "Recognizes formations and tendencies", "Makes the right decision under pressure"]),
    c("a1", "A", "Speed, Acceleration & Agility", "Burst, top speed and change of direction.", ["Explodes off the snap", "Changes direction without losing speed", "Plays fast in space"]),
    c("a2", "A", "Strength, Power & Explosiveness", "Force at contact and in the weight room.", ["Wins at the point of contact", "Plays with power through the whistle", "Builds strength over the season"]),
  ], pos: {
    Quarterback: { t1: "Footwork, mechanics, accuracy and ball security.", s2: "Reading coverage and getting the ball out on time." },
    "Running back": { t1: "Ball security, vision and pass protection." },
    Receiver: { t1: "Route running, release and hands." },
    "Offensive line": { t1: "Stance, hand placement and footwork.", a1: "Short-area quickness and footwork, not straight-line speed." },
    "Defensive line": { t1: "Get-off, hand use and shedding blocks." },
    Linebacker: { s2: "Run fits and recognizing run or pass." },
    "Defensive back": { t1: "Backpedal, transitions and ball skills.", a1: "Hip turn, recovery speed and change of direction." },
    Specialist: { t1: "Kicking, punting or snapping technique and consistency.", a2: "Leg strength and power for distance." },
  } },
  baseball: { name: "Baseball", posLabel: "Position", positions: ["Pitcher", "Catcher", "Infield", "Outfield"], cats: [
    c("t1", "T", "Hitting & Plate Discipline", "Quality at-bats and swing decisions.", ["Swing is repeatable", "Lays off pitches out of the zone", "Makes hard contact consistently"]),
    c("t2", "T", "Fielding, Throwing & Position Skills", "Defensive skills for your position.", ["Fields cleanly with good footwork", "Throws accurately", "Handles position-specific responsibilities"]),
    c("s1", "S", "Baseball IQ & Situational Awareness", "Knowing the situation before every pitch.", ["Knows outs, count and runners", "Is in the right place on every play", "Runs the bases with good judgment"]),
    c("s2", "S", "Pitch Recognition & Decision-Making", "Reading pitches and making quick, smart choices.", ["Recognizes pitch type early", "Adjusts approach by count", "Makes the right throw or play"]),
    c("a1", "A", "Speed, Agility & Quickness", "Running speed, range and first step.", ["Gets good jumps", "Shows range in the field", "Beats out plays on the bases"]),
    c("a2", "A", "Strength, Power & Rotational Explosiveness", "Bat speed, arm strength and rotational power.", ["Generates bat speed", "Shows arm strength", "Drives the ball with authority"]),
  ], pos: {
    Pitcher: { t1: "For pitchers who don't hit, rate command of the strike zone instead.", t2: "Mechanics, command and fielding the position.", s2: "Sequencing and pitching to a plan.", a2: "Arm strength, velocity and durability." },
    Catcher: { t2: "Receiving, blocking, framing and pop time.", s1: "Calling the game and managing the staff.", a1: "Quick feet and blocking range more than running speed." },
    Infield: { t2: "Glove work, transfers and throwing on the move." },
    Outfield: { t2: "Reads, routes and arm accuracy.", a1: "Range and first-step jumps on fly balls." },
  } },
  softball: { name: "Softball", posLabel: "Position", positions: ["Pitcher", "Catcher", "Infield", "Outfield"], cats: [
    c("t1", "T", "Hitting & Plate Discipline", "Quality at-bats and swing decisions.", ["Swing or slap approach is repeatable", "Lays off pitches out of the zone", "Makes hard contact consistently"]),
    c("t2", "T", "Fielding, Throwing & Position Skills", "Defensive skills for your position.", ["Fields cleanly with good footwork", "Throws accurately", "Handles position-specific responsibilities"]),
    c("s1", "S", "Softball IQ & Situational Awareness", "Knowing the situation before every pitch.", ["Knows outs, count and runners", "Is in the right place on every play", "Runs the bases with good judgment"]),
    c("s2", "S", "Pitch Recognition & Decision-Making", "Reading pitches and making quick, smart choices.", ["Recognizes pitch type and spin early", "Adjusts approach by count", "Makes the right throw or play"]),
    c("a1", "A", "Speed, Agility & Quickness", "Running speed, range and first step.", ["Gets good jumps", "Shows range in the field", "Beats out plays on the bases"]),
    c("a2", "A", "Strength, Power & Explosiveness", "Bat speed, arm strength and power.", ["Generates bat speed", "Shows arm strength", "Drives the ball with authority"]),
  ], pos: {
    Pitcher: { t1: "For pitchers who don't hit, rate command of the strike zone instead.", t2: "Mechanics, spin, command and fielding the position.", s2: "Sequencing and pitching to a plan.", a2: "Leg drive, arm speed and durability." },
    Catcher: { t2: "Receiving, blocking, framing and pop time.", s1: "Calling the game and managing the defense.", a1: "Quick feet and blocking range more than running speed." },
    Infield: { t2: "Glove work, transfers and throwing on the move." },
    Outfield: { t2: "Reads, routes and arm accuracy.", a1: "Range and first-step jumps on fly balls." },
  } },
  volleyball: { name: "Volleyball", posLabel: "Position", positions: ["Setter", "Libero / DS", "Outside hitter", "Middle blocker", "Opposite"], cats: [
    c("t1", "T", "Passing & Ball Control", "Serve receive, digging and controlling the ball.", ["Passes serve receive to target", "Digs hard-driven balls", "Controls free and down balls"]),
    c("t2", "T", "Setting, Attacking & Serving", "Creating and finishing points.", ["Serves with consistency and purpose", "Attacks with a range of shots", "Sets hittable balls when needed"]),
    c("s1", "S", "Court Awareness & Reading the Game", "Seeing the court and anticipating.", ["Reads the hitter and the setter", "Knows rotations and responsibilities", "Communicates on the court"]),
    c("s2", "S", "Tactical Execution & Decision-Making", "Choosing the right play under pressure.", ["Picks the right shot or set", "Executes the game plan", "Adjusts to the opponent's tendencies"]),
    c("a1", "A", "Vertical Jump & Explosiveness", "Jumping, timing and power at the net.", ["Gets above the net", "Times approach and jump well", "Hits or blocks with power"]),
    c("a2", "A", "Speed, Agility & Reaction Time", "Quick feet, range and reactions.", ["Covers the court quickly", "Reacts fast to hard-driven balls", "Transitions quickly between defense and offense"]),
  ], pos: {
    Setter: { t2: "Setting location, tempo and decision-making.", s2: "Running the offense and choosing hitters." },
    "Libero / DS": { t2: "Serving and digging; setting from the back row when needed.", a1: "Explosive lateral movement and floor coverage more than vertical jump." },
    "Outside hitter": { t1: "Serve receive and passing in system.", t2: "Attacking from the left side and out of system." },
    "Middle blocker": { a1: "Blocking reach, footwork along the net and quick-attack timing." },
    Opposite: { t2: "Right-side attack and blocking the opponent's outside hitter." },
  } },
  track: { name: "Track & Field", posLabel: "Event group", positions: ["Sprints", "Hurdles", "Middle distance", "Distance", "Jumps", "Throws", "Multi-events"], cats: [
    c("t1", "T", "Event-Specific Technique", "The technique your event demands.", ["Uses sound technique for the event", "Technique holds under fatigue", "Keeps refining technique in practice"]),
    c("t2", "T", "Form, Mechanics & Execution", "Efficient mechanics, rep after rep.", ["Mechanics are efficient and repeatable", "Executes starts, steps or approaches consistently", "Few technical breakdowns in competition"]),
    c("s1", "S", "Race Strategy & Pacing", "Running or competing to a plan.", ["Follows a race or competition plan", "Paces effort well", "Knows when to make a move"]),
    c("s2", "S", "Competitive Awareness & Tactical Execution", "Reading the competition and responding.", ["Responds to competitors' moves", "Manages rounds, attempts or heats", "Stays composed in big meets"]),
    c("a1", "A", "Speed, Power & Explosiveness", "Force production and speed.", ["Explosive out of blocks or on takeoff", "Generates power in the event", "Maintains speed through the finish"]),
    c("a2", "A", "Endurance & Work Capacity", "Handling training volume and finishing strong.", ["Handles training volume", "Recovers between reps and events", "Finishes races and meets strong"]),
  ], pos: {
    Sprints: { s1: "Executing each phase of the race: start, drive, top speed, finish.", a2: "Speed endurance through the line." },
    Hurdles: { t1: "Hurdle clearance, lead leg and trail leg.", t2: "Rhythm between hurdles." },
    "Middle distance": { s1: "Positioning and when to kick." },
    Distance: { a1: "Turnover and finishing speed more than raw power.", a2: "Aerobic base and weekly mileage." },
    Jumps: { t1: "Approach, takeoff and landing.", s1: "Rate this as competition strategy: attempts, marks and adjustments." },
    Throws: { t1: "Footwork and release in the ring or runway.", s1: "Rate this as competition strategy: attempts and adjustments.", a2: "Training volume and recovery between throws." },
    "Multi-events": { s2: "Managing energy and focus across many events." },
  } },
  swimming: { name: "Swimming & Diving", posLabel: "Event group", positions: ["Sprint freestyle", "Distance freestyle", "Stroke specialist", "IM", "Diving"], cats: [
    c("t1", "T", "Stroke Technique & Efficiency", "Efficient technique in your strokes.", ["Holds technique at race pace", "Stroke count is efficient", "Technique holds in the back half"]),
    c("t2", "T", "Starts, Turns & Finishes", "The skills that win races at the walls.", ["Starts are fast and clean", "Turns and underwaters are strong", "Finishes on the wall"]),
    c("s1", "S", "Race Strategy & Pacing", "Racing to a plan.", ["Follows a pacing plan", "Splits are controlled", "Knows when to push"]),
    c("s2", "S", "Competitive Awareness & Race Execution", "Executing when it matters.", ["Races well in prelims and finals", "Responds to the swimmers around them", "Stays composed in big meets"]),
    c("a1", "A", "Strength & Power", "Power in the water and on dry land.", ["Generates power off the blocks and walls", "Builds strength in dry-land training", "Holds power through the race"]),
    c("a2", "A", "Endurance & Body Control", "Aerobic base, body position and control.", ["Handles training volume", "Holds body position when tired", "Recovers between races"]),
  ], pos: {
    "Sprint freestyle": { a1: "Explosive power and tempo." },
    "Distance freestyle": { s1: "Even or negative splits over long races.", a2: "Aerobic base and yardage." },
    "Stroke specialist": { t1: "Technique in your primary stroke." },
    IM: { t1: "Technique across all four strokes.", t2: "Transitions between strokes as well as starts and turns." },
    Diving: { t1: "Rate this as dive technique: approach, takeoff, rotation and entry.", t2: "Rate this as consistency and difficulty of your dive list.", s1: "Rate this as competition planning: dive order and focus between dives.", a2: "Body control, flexibility and spatial awareness." },
  } },
  tennis: { name: "Tennis", posLabel: "Play", positions: ["Singles", "Doubles", "Both"], cats: [
    c("t1", "T", "Groundstrokes & Shot Execution", "Forehand, backhand and shot quality.", ["Groundstrokes are consistent", "Hits with depth and direction", "Handles pace and spin"]),
    c("t2", "T", "Serve, Return & Net Play", "Starting points well and finishing at the net.", ["Serve is reliable under pressure", "Returns put pressure on the server", "Volleys and overheads are sound"]),
    c("s1", "S", "Court Awareness & Shot Selection", "Choosing the right shot at the right time.", ["Plays the right shot for the situation", "Recognizes attacking and defending moments", "Uses the whole court"]),
    c("s2", "S", "Match Strategy & Tactical Adaptability", "Having a plan and adjusting it.", ["Plays to a game plan", "Adjusts to the opponent", "Manages momentum and big points"]),
    c("a1", "A", "Speed, Agility & Court Coverage", "Movement and recovery around the court.", ["Gets to balls in time", "Recovers to position", "Moves well side to side and forward"]),
    c("a2", "A", "Balance, Coordination & Explosiveness", "Control and power through every shot.", ["Stays balanced while hitting", "Generates power from the legs and core", "Holds up through long matches"]),
  ], pos: {
    Doubles: { t2: "Serve, return and net play as a team.", s2: "Communication, positioning and poaching with a partner." },
  } },
};

export const catsFor = (sport) => (SPORTS[sport] ? [...UNIVERSAL, ...SPORTS[sport].cats] : []);
export const sportKeyFor = (s) => {
  const t = String(s || "").toLowerCase();
  if (!t) return "";
  if (t.includes("soccer")) return "soccer"; if (t.includes("lacrosse")) return "lacrosse"; if (t.includes("basket")) return "basketball";
  if (t.includes("football")) return "football"; if (t.includes("softball")) return "softball"; if (t.includes("baseball")) return "baseball";
  if (t.includes("volley")) return "volleyball"; if (t.includes("track") || t.includes("cross")) return "track"; if (t.includes("swim") || t.includes("div")) return "swimming";
  if (t.includes("tennis")) return "tennis"; return "";
};
