// Sport Landscape data · pilot of five sports (eight teams).
// Odds and participants: NCAA, "Estimated probability of competing in college athletics",
// 2024-25 data (high school: NFHS 2024-25 survey; college: NCAA 2024-25 Sports Sponsorship and
// Participation Rates Report). Roster limits: NCAA Division I, schools in the House settlement, 2025-26.
// Contact dates: NCAA Division I, II and III manuals as summarized by recruiting and compliance
// guides, checked November 2026. Recheck every June.

export const SOURCES = {
  odds: "NCAA, Estimated Probability of Competing in College Athletics (2024–25 data)",
  roster: "NCAA Division I roster limits, schools in the House settlement (2025–26)",
  rules: "NCAA Division I, II and III recruiting rules (checked Nov 2026)",
  cara: "NCAA Bylaw 17, countable athletically related activities",
};

const STD = {
  calls: "June 15 after sophomore year",
  visits: "August 1 before junior year",
  offcampus: "August 1 before junior year",
};

export const TEAMS = {
  "baseball": {
    sport: "Baseball", team: "Baseball", season: "Spring",
    hs: 472598, ncaa: 41580, o: 8.8, d1: 2.7, d2: 2.6, d3: 3.5, roster: 34,
    rules: { calls: "August 1 of junior year", visits: "September 1 of junior year", offcampus: "September 1 of junior year" },
    special: "Baseball runs later than most sports: no Division I recruiting messages or calls until August 1 of junior year.",
  },
  "softball": {
    sport: "Softball", team: "Softball", season: "Spring",
    hs: 338315, ncaa: 21916, o: 6.5, d1: 2.1, d2: 1.9, d3: 2.5, roster: 25,
    rules: { calls: "September 1 of junior year", visits: "September 1 of junior year", offcampus: "September 1 of junior year" },
    special: "Softball opens all at once: Division I calls, official visits and off-campus contact all start September 1 of junior year.",
  },
  "mbb": {
    sport: "Basketball", team: "Men's basketball", season: "Winter",
    hs: 540704, ncaa: 19617, o: 3.6, d1: 1.1, d2: 1.1, d3: 1.5, roster: 15,
    rules: { calls: "June 15 after sophomore year", visits: "August 1 before junior year", offcampus: "Opening day of junior year" },
    special: "Men's basketball has its own recruiting calendar, built around the summer evaluation periods.",
  },
  "wbb": {
    sport: "Basketball", team: "Women's basketball", season: "Winter",
    hs: 356240, ncaa: 16823, o: 4.7, d1: 1.4, d2: 1.4, d3: 1.9, roster: 15,
    rules: { calls: "June 1 after sophomore year", visits: "The Thursday after the Division I women's championship game, junior year", offcampus: "September 1 of senior year" },
    special: "Women's basketball calls start earlier than most sports (June 1 after sophomore year), but official visits wait until spring of junior year.",
  },
  "football": {
    sport: "Football", team: "Football", season: "Fall",
    hs: 1029588, ncaa: 83794, o: 8.1, d1: 3.4, d2: 2.1, d3: 2.6, roster: 105,
    rules: { calls: "June 15 after sophomore year", visits: "April 1 of junior year (spring window), then September 1 of senior year", offcampus: "January 1 of junior year" },
    special: "Division I football is split into FBS and FCS, and has its own contact and visit windows. Check the football recruiting calendar each year.",
  },
  "msoc": {
    sport: "Soccer", team: "Men's soccer", season: "Fall",
    hs: 484908, ncaa: 28746, o: 5.9, d1: 1.4, d2: 1.7, d3: 2.8, roster: 28, rules: STD,
    special: "Soccer follows the standard Division I dates. More men's soccer players compete in Division III than in Division I.",
  },
  "wsoc": {
    sport: "Soccer", team: "Women's soccer", season: "Fall",
    hs: 393048, ncaa: 31200, o: 7.9, d1: 2.8, d2: 2.2, d3: 3.0, roster: 28, rules: STD,
    special: "Soccer follows the standard Division I dates. Women's soccer has more NCAA athletes than any other women's team sport.",
  },
  "wvb": {
    sport: "Volleyball", team: "Women's volleyball", season: "Fall",
    hs: 492799, ncaa: 19810, o: 4.0, d1: 1.3, d2: 1.2, d3: 1.6, roster: 18, rules: STD,
    special: "Volleyball follows the standard Division I dates. Club season (winter and spring) is when most college coaches evaluate.",
  },
  "mvb": {
    sport: "Volleyball", team: "Men's volleyball", season: "Spring",
    hs: 95972, ncaa: 3478, o: 3.6, d1: 0.6, d2: 0.9, d3: 2.2, roster: 18, rules: STD,
    special: "Men's volleyball is small in the NCAA, and most of it is in Division III. It is played in the spring.",
  },
};

export const SPORT_TEAMS = {
  Soccer: ["msoc", "wsoc"], Basketball: ["mbb", "wbb"], Baseball: ["baseball"], Softball: ["softball"],
  Volleyball: ["wvb", "mvb"], Football: ["football"],
};
