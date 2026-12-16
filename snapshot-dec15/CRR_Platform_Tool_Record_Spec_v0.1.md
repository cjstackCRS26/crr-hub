# CRR Platform · Tool Record Spec v0.1 (DRAFT)

**Purpose:** one shared way for every College Recruiting Readiness digital tool to store, share and hand off student data, so the standalone tools can later run inside one CRR platform without rebuilding them.
**Status:** Draft, updated November 22, 2026 (My Sport Landscape added for Step 2; Wheel retake at the end of every Level, with codes and an optional take count on the dashboard line; November 24: Wheel retakes cut to the end of Levels II, IV and VI, and the Wheel now saves every take; November 26: O.W.N. ID's Sport Wheel replaced by the Athlete Development Wheel, with a coach link and return link). Tools built fully to it: **Intent to Play** (Level I · Step 1), **My Sport Landscape** (Level I · Step 2), **Goal Stack Planner** (Level II · Steps 3–4) and **O.W.N. ID** (Level IV · Steps 7–8).
**Principle:** the tool owns the experience; the dashboard (later the platform) owns the record.

---

## 1. Five rules every tool follows

1. **Saves on the device.** Each tool keeps its own work in the browser's local storage. Nothing is sent to College Recruiting Standard or anyone else.
2. **Reads and writes the shared profile.** Student basics live in one shared place so a student enters them once.
3. **Exports a standard record.** "Save a copy" produces a `crr.record/v1` file. Any device, the dashboard or the platform can load it.
4. **Uses framework codes.** Every record names its Level, Step, milestone and resource with the codes already in the dashboard (`CRR-L1-S01-M1`, and so on).
5. **Collects the minimum.** No date of birth, home address, phone number or health answers. A school or club that needs more collects it on its own form, under its own control.

## 2. Storage keys

| Key | Holds | Written by |
|---|---|---|
| `crs:profile:v1` | Shared student basics (see section 3) | Every tool that asks for them |
| `crs:<tool>:v1` | That tool's own working data | That tool only |

Existing tool keys: `crs:intent:v1`, `crs:sportlandscape:v1`, `crs:goalstack:v1`, `crs:ownid:v1`, `crs:discover:v1`, `crs:wheel:v1`, `crs:academic:v1`, `crs:fit:v2`, `crs:commlab:v1`, `crs:idevents:v1`, `crs:decision:v1`, `crs:visitdeck:v1` (Campus Visit Edition card deck), `crs:recruitingtable:v1` (card decks), `crs:landscape:v1` (Landscape Edition trivia deck; not the same as `crs:sportlandscape:v1`). Older tools adopt the shared profile as they are updated. O.W.N. ID reads its earlier keys (`crs:dna:v1` from the Athlete DNA version, `crs:brand:v1` from the Brand Builder version) once, so work from those versions carries over.

On a coach's device, O.W.N. ID's coach rating page keeps an unfinished draft under `crs:ownid-coach:<assessment id>`. It holds only the coach's own ratings and comments, and nothing of the athlete's.

**Never put a tool's own data in the shared profile.** `crs:profile:v1` holds only the fields in section 3. (An early Profile Builder draft saved its whole state under that key; O.W.N. ID, which replaced it, uses `crs:ownid:v1`.)

**Reading another tool's key.** A tool may read (never write) another tool's key to save the student retyping.
- The Goal Stack Planner reads `crs:discover:v1` (growth priorities, barriers the student controls, their why, grade) and `crs:wheel:v1` (the two lowest areas, which become habit suggestions).
- O.W.N. ID reads `crs:discover:v1` (traits as word ideas; defining strengths and signature skills as pillar ideas; the identity statement and why). Its Development Wheel picks the sport from the shared profile, and its first name goes into the coach link.
- My Sport Landscape opens on the sport and team in the shared profile, and writes them back when the student changes sport.

**When tools share data.** Local storage is shared only by pages on the same site. Tools hosted together, for example all under one GitHub Pages account (`<name>.github.io/...`) or one platform domain, see each other's keys and the shared profile automatically. Separate Claude artifacts each keep their own copy.

## 3. Shared profile (`crs:profile:v1`)

```json
{
  "first": "Jordan",
  "last": "Lee",
  "grad": "2029",
  "school": "Catoctin High School",
  "sport": "Soccer",
  "team": "Women's / Girls'",
  "position": "Center back",
  "updated": "2026-11-18"
}
```

A tool fills its own fields from the profile when it opens, and writes back any changes. Sport names match the dashboard's sport list (`LST_Sport`), including Flag Football. A tool that needs the student's grade works it out from `grad` and today's school year.

## 4. The record envelope (`crr.record/v1`)

```json
{
  "schema": "crr.record/v1",
  "tool": { "id": "intent-to-play", "name": "Intent to Play", "version": "1.0.0" },
  "framework": {
    "level": 1, "levelName": "Launch",
    "step": 1, "stepName": "Own the Process",
    "code": "CRR-L1-S01",
    "milestone": "CRR-L1-S01-M1",
    "resource": "CRR-L1-S01-R3"
  },
  "done": ["CRR-L1-S01-M1"],
  "exportedAt": "2026-11-18T10:50:00Z",
  "student": { "first": "", "last": "", "grad": "", "school": "", "sport": "", "team": "", "position": "" },
  "status": { "complete": true, "signedOn": "2026-11-18", "...": "tool-specific status fields" },
  "data": { "...": "tool-specific content" }
}
```

- `schema`, `tool`, `framework`, `done`, `exportedAt`, `student` and `status.complete` are the same in every tool.
- `done` is a top-level list of the milestone codes the tool has completed. The dashboard reads this list. It ignores the codes in `framework`, which name milestones whether or not they are done.
- `status` and `data` hold whatever is specific to that tool.
- A tool that covers several milestones lists them by name in `framework.milestones` and reports each in `status`.
  - The Goal Stack Planner uses `pyramid` CRR-L2-S03-M2, `habits` CRR-L2-S04-M2 and `fourWeeks` CRR-L2-S04-M3.
  - O.W.N. ID uses `compare` CRR-L4-S07-M1, `assets` CRR-L4-S08-M1, `social` CRR-L4-S08-M2 and `pitch` CRR-L4-S08-M3. `compare` is its Athlete Development Wheel: the athlete and a coach rate the same eight categories (Attitude and Coachability in every sport, plus two technical, two strategy and two athleticism categories for the sport) on a 1–5 scale, then compare them and make a 90-day plan. It also reports `dnaComplete`, its four strands (`who`, `values`, `bring`, `looking`) and `developmentWheel` (`self`, `coach`, `planned`, `compared`). `data.developmentWheel` holds `assessments` (every saved assessment: date, sport, position, the athlete's and coach's ratings, the coach's name and date, comments per category and the plan) and `current`. The sport library is in `claude/Sport_Wheel_Spokes_DRAFT.md`.
  - My Sport Landscape (`sport-landscape`) uses `levels` CRR-L1-S02-M1, `odds` CRR-L1-S02-M2 and `rules` CRR-L1-S02-M4. All three count as done together when the student scores 8 or more of 10 on the comprehension check. It reports `passedOn` and `best` (best score per team).
  - Intent to Play counts CRR-L1-S01-M1 as done once the student signs.
- A tool loads only records whose `schema` is `crr.record/v1` and whose `tool.id` matches its own. O.W.N. ID (`own-id`) also accepts records from its earlier ids, `athlete-dna` and `brand-builder`. Records saved before November 26 carry the old `sportWheel` field; its ratings don't carry over, because the categories and scale changed.

## 5. Schools and clubs: setup by link, no accounts

A school or club gets its own link to the tool:

```
<tool URL>?org=Catoctin%20High%20School&type=school&form=https://forms.gle/...
```

| Parameter | Meaning |
|---|---|
| `org` | Name shown to the student ("You're using Intent to Play with …") |
| `type` | `school` (default) or `club` |
| `form` | The organization's own Google or Microsoft Form. Other kinds of links are ignored. |

The tool shows **Copy my answers** and **Open the form**. The student pastes their answers into the organization's form. The organization owns those responses, consistent with the decision that the counseling office owns school data. The tool itself never submits anything. (So far only Intent to Play uses org links.)

### Coach links (O.W.N. ID)

The Development Wheel asks a coach to rate the athlete without accounts or a server, and without the tool sending anything.

| Link | Carries | Who sends it |
|---|---|---|
| `<tool URL>#ownid-coach=<code>` | The assessment id, the athlete's first name, sport, position and date. **Never the athlete's ratings.** | The athlete, by text or email |
| `<tool URL>#ownid-return=<code>` | The assessment id, sport, the coach's name, the coach's eight ratings, optional comments and the date | The coach, by text or email |

- The code is the JSON above, base64url-encoded, in the part of the link after `#`, which browsers don't send to the website.
- Opening a return link on the athlete's device adds the coach's ratings to the matching assessment. The athlete can also paste the link or code by hand.
- **Coach is with me:** the coach rates on the athlete's own device, on a screen that hides the athlete's ratings until the coach is done.
- Coach links need the tools hosted on one site (GitHub Pages or the platform). Inside a Claude artifact preview, use "coach is with me".

## 6. Dashboard hand-off (until the platform exists)

The dashboard's **Roadmap** tab holds every Level, Step and milestone in one place. Each Step with a digital tool has a **Tool record** box.

- Every web tool has a **Copy for dashboard** button. It copies one line, for example:
  `CRR done: CRR-L4-S07-M1, CRR-L4-S08-M2 | O.W.N. ID | Nov 18, 2026`
- A tool may add one more field after the date. The Wheel of Recruiting Success adds its take count:
  `CRR done: CRR-L1-S01-M2, CRR-L2-S04-M1, CRR-L4-WR | Wheel of Recruiting Success | Nov 24, 2026 | takes 3`
  The dashboard reads the codes either way; the take count is a check on them. Lines without the extra field still work.
- The student pastes the line into any Tool record box. A full `crr.record/v1` record pasted there works too.
- Every pasted line is read together, so a line pasted under Step 8 can tick a Step 7 milestone.
- Each milestone in a line shows "✓ from tool" and counts as done. Parent or staff sign-off still follows the edition's verification setting.
- Replacing a line with a newer one from the same tool updates what is done. Deleting a line removes the ticks it gave, but not boxes the student checked by hand.

**What each tool ticks**

| Tool | Milestones | Counts as done when |
|---|---|---|
| Intent to Play | S01-M1 | The student signs |
| Wheel of Recruiting Success | S01-M2, S04-M1, L4-WR, L6-WR | Each full wheel finished on a different day counts for the next checkpoint: the first is the Baseline (S01-M2), the second the Level II retake (S04-M1, in Step 4), the third CRR-L4-WR (end of Level IV), the fourth CRR-L6-WR (end of Level VI) |
| My Sport Landscape | S02-M1, S02-M2, S02-M4 | 8 or more of 10 right on the comprehension check for the student's sport |
| Discover Assessment | S03-M1, S03-M3 | Three defining strengths and two growth areas chosen; identity statement and why written |
| Goal Stack Planner | S03-M2, S04-M2, S04-M3 | Goal pyramid built; a habit for each of the four commitments; four weeks tracked |
| Academic Edge Planner | S05-M1, S05-M2, S05-M3 | A core GPA can be calculated; all 16 core units placed; a semester goal written (new field) |
| College Fit Tool | S06-M1, S06-M2, S06-M3 | Three schools scored on all four lenses; a coach's honest read noted (new field); five or more schools across two or more levels |
| O.W.N. ID | S07-M1, S08-M1, S08-M2, S08-M3 | Athlete and coach ratings both complete on the Development Wheel, a 90-day priority chosen and at least one development goal written; profiles consistent, intro letter and video; social audit; three pitch practices |
| Communication Lab | S09-M2, S09-M3 | Emails sent to coaches at three or more schools; a reply logged and every row copied to the Coach Log |
| ID Event Tracker | S10-M1, S10-M2, S10-M3 | An event with schools from the list; every listed coach emailed before each such event; every school followed up after each finished event |
| Decision Lab | S12-M1, S12-M2, S12-M3 | FAFSA filed (new step); net cost of two or more offers worked out; a choice made and the other coaches thanked |

**Wheel retakes at the end of Levels II, IV and VI.** The Wheel is the Baseline in Step 1 and is retaken three times: at the end of Level II (in Step 4), Level IV and Level VI, for four takes in all. The Baseline and the Level II retake use Step milestones (S01-M2 and S04-M1). The Level IV and VI retakes use their own codes, `CRR-L4-WR` and `CRR-L6-WR` (Wheel retake). These two are not Step milestones: they are tracked on the Roadmap at the end of those Levels and do not change when a Step or Level is complete. The tool saves each take's scores and draws them on one wheel in blue (Baseline), red, green and purple, with a comparison table. Decided November 24, 2026; the earlier codes `CRR-L3-WR`, `CRR-L5-WR` and `CRR-L7-WR` are retired. A family can also tick a retake by hand. The Wheel's line goes in the Step 1 Tool record box; after each retake the student pastes the new line over the old one.

Ticked by hand: S01-M3 (open your Tracker), S02-M3 (NCAA Eligibility Center Profile Page), S05 none, S07-M2 and S07-M3, S09-M1 (questionnaires), Step 11 and Step 13. Milestone codes match the dashboard's `_MILESTONES` rows. (S07-M2, "Set a development goal in each area," is still ticked by hand; the Development Wheel's goals could tick it later.)

## 7. Saving a copy

- **Inside Claude:** saving goes through the viewer's downloads permission (the viewer confirms each save).
- **On any other host** (GitHub Pages, a future platform): a normal file download.
- **Always:** "Copy record" puts the same text on the clipboard. A student on a new device can paste it to load their work.

## 8. Tool register

| Tool | Level · Step | Key | Follows this spec |
|---|---|---|---|
| Intent to Play | I · 1 | `crs:intent:v1` | Yes (v1.0, done list) |
| Wheel of Recruiting Success | I · 1 (Baseline; retakes at the end of Levels II (in Step 4), IV and VI) | `crs:wheel:v1` | Partly (own key; done line with take count; read by Goal Stack and the dashboard; no shared profile or envelope yet) |
| My Sport Landscape | I · 2 | `crs:sportlandscape:v1` | Yes (v1.0, done list; shared profile; Copy record). Pilot of five sports: soccer, basketball, baseball, softball, volleyball and football, men's and women's where both exist |
| Discover Assessment | II · 3 | `crs:discover:v1` | Partly (own key; done line; read by Goal Stack and O.W.N. ID; no shared profile or envelope yet) |
| Goal Stack Planner | II · 3–4 | `crs:goalstack:v1` | Yes (v1.0, done list) |
| Academic Edge Planner | III · 5 | `crs:academic:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| College Fit Tool | III · 6 | `crs:fit:v2` | Partly (own key; done line; no shared profile or envelope yet) |
| O.W.N. ID (includes the Athlete Development Wheel) | IV · 7–8 | `crs:ownid:v1` | Yes (v1.0, done list; coach links, section 5) |
| Communication Lab | V · 9 | `crs:commlab:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| ID Event Tracker | V · 10 | `crs:idevents:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| O.W.N. Your Next · Campus Visit Edition | V · 11 | `crs:visitdeck:v1` | Partly (own key; reads nothing else; no done line; Step 11 is ticked by hand) |
| Decision Lab | VI · 12 | `crs:decision:v1` | Partly (own key; done line; up to five finalists with a side-by-side weighted table; no shared profile or envelope yet) |

## 9. Open questions

- The Level IV and VI Wheel retake codes (`CRR-L4-WR` and `CRR-L6-WR`) are new. The Google Sheets dashboard's `_MILESTONES` list does not have them yet. Should they become a row at the end of Levels IV and VI there too?
- Should a record carry a version history (Intent to Play keeps a list of every signing, and the Goal Stack keeps a list of each save), or just the latest state? (O.W.N. ID's Development Wheel already keeps every assessment.)
- Who verifies a milestone on the platform: self-attest, a parent, or a staff member, by edition? This matches the dashboard's "Verified by" rule. The Goal Stack lets a student note who confirmed each milestone, and O.W.N. ID notes who could confirm each strength and which coach rated the Development Wheel.
- Which tools stay free, which families buy, and which schools license (see the pricing-and-access question raised November 17)?
- Where should the tools be hosted together, so they share the profile and each other's data (see section 2)? Coach links (section 5) also need a shared host.
- O.W.N. ID's "What I'm looking for" strand and the coach questions could be read later by the College Fit Tool (Step 6), campus visit scoring (Step 11) and Decision Lab (Step 12).
- Development Wheel sports: the library covers the 10 sports in Coach Stack's November 26 overview. The November 18 Sport Wheel draft covered 35 plus an "Another sport" wheel. Which sports come next, and should a general wheel cover the rest in the meantime? (See `claude/Sport_Wheel_Spokes_DRAFT.md`.)
- Development Wheel and the Recruiting Wheel: the Recruiting Wheel is the student's own recruiting habits; the Development Wheel is the athlete in their sport, rated by the athlete and a coach. Attitude now appears on the Development Wheel; mental toughness stays on the Recruiting Wheel.
- O.W.N. ID audience: version 1 is written for a college coach. A later version could switch the audience to college admissions or an employer, for all students.
- Naming (decided November 18, 2026): O.W.N. ID is a tool inside the CRS system, not sold on its own. If it is ever sold separately, check it against OwnID, whose name is filed as a trademark for login software, and note that "ID" also means ID camps (the ID Event Tracker) to families.
- My Sport Landscape: which sports come next after the pilot five, and who refreshes the data each June (NCAA odds, Division I roster limits, contact dates)? Program counts by level (NCAA, NAIA, junior college) are not in version 1; they need the NCAA Sports Sponsorship and Participation Rates Report. The tool also links naturally to the dashboard's "My Sport Landscape and Calendar" tab.
