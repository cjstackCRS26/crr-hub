// Share My Progress · payload format crr.share/v1
// The report travels inside the link (after #r=), so nothing is stored on any server.
// Short keys keep the link small. Only what the athlete switched on is included.

export const AUDIENCES = {
  director: { label: "Club college director", short: "Club director",
    about: "Where you are on the Roadmap, what's next, your college list and activity.",
    on: ["progress", "next", "intent", "colleges", "activity", "events", "note"] },
  counselor: { label: "School counselor", short: "Counselor",
    about: "Your Roadmap progress, academic plan, college list and upcoming dates.",
    on: ["progress", "next", "academics", "colleges", "events", "note"] },
  coach: { label: "College coach", short: "College coach",
    about: "Who you are, your intent, your academics and where to see you play.",
    on: ["intent", "events", "academics", "note"] },
};

export const SECTIONS = [
  ["progress", "Roadmap progress", "Your Level, Step and milestones done"],
  ["next", "What's next", "The milestones left in your current Step, and where you'd like help"],
  ["intent", "Intent to Play", "The levels you're aiming for and your why"],
  ["colleges", "College list", "How many schools, and your top five"],
  ["activity", "Recruiting activity", "Emails sent, coach replies and campus visits (counts only)"],
  ["academics", "Academics", "NCAA core course credits completed and planned (your own entries)"],
  ["events", "Upcoming events", "ID camps, showcases and visits in the next 90 days"],
  ["note", "A note from you", "A short message to the person you're sending this to"],
];

// a college coach never gets the athlete's list of other schools
export const BLOCKED = { coach: ["colleges"] };

const b64u = (s) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return atob(s); };

export function encode(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = ""; bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return b64u(bin);
}
export function decode(str) {
  try {
    const bin = unb64u(str);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const o = JSON.parse(new TextDecoder().decode(bytes));
    return o && o.s === "crr.share/v1" ? o : null;
  } catch (e) { return null; }
}

const clip = (s, n) => (s == null ? "" : String(s)).replace(/\s+/g, " ").trim().slice(0, n);
export { clip };
