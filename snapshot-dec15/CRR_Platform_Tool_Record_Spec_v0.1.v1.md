# CRR Platform · Tool Record Spec v0.1 (DRAFT)

**Purpose:** one shared way for every College Recruiting Readiness digital tool to store, share and hand off student data, so the standalone tools can later run inside one CRR platform without rebuilding them.
**Status:** Draft, updated November 22, 2026 (My Sport Landscape added for Step 2). Tools built fully to it: **Intent to Play** (Level I · Step 1), **My Sport Landscape** (Level I · Step 2), **Goal Stack Planner** (Level II · Steps 3–4) and **O.W.N. ID** (Level IV · Steps 7–8).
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

Existing tool keys: `crs:intent:v1`, `crs:sportlandscape:v1`, `crs:goalstack:v1`, `crs:ownid:v1`, `crs:discover:v1`, `crs:wheel:v1`, `crs:academic:v1`, `crs:fit:v2`, `crs:commlab:v1`, `crs:idevents:v1`, `crs:decision:v1`, `crs:recruitingtable:v1` (card decks), `crs:landscape:v1` (Landscape Edition trivia deck; not the same as `crs:sportlandscape:v1`). Older tools adopt the shared profile as they are updated. O.W.N. ID reads its earlier keys (`crs:dna:v1` from the Athlete DNA version, `crs:brand:v1` from the Brand Builder version) once, so work from those versions carries over.

**Never put a tool's own data in the shared profile.** `crs:profile:v1` holds only the fields in section 3. (An early Profile Builder draft saved its whole state under that key; O.W.N. ID, which replaced it, uses `crs:ownid:v1`.)

**Reading another tool's key.** A tool may read (never write) another tool's key to save the student retyping.
- The Goal Stack Planner reads `crs:discover:v1` (growth priorities, barriers the student controls, their why, grade) and `crs:wheel:v1` (the two lowest areas, which become habit suggestions).
- O.W.N. ID reads `crs:discover:v1` (traits as word ideas; defining strengths and signature skills as pillar ideas; the identity statement and why). Its Sport Wheel picks the sport from the shared profile.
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
  - O.W.N. ID uses `compare` CRR-L4-S07-M1 (its Sport Wheel: student and coach ratings on eight spokes, six specific to the sport plus Mental toughness and Attitude and coachability on every sport's wheel), `assets` CRR-L4-S08-M1, `social` CRR-L4-S08-M2 and `pitch` CRR-L4-S08-M3. It also reports `dnaComplete`, its four strands (`who`, `values`, `bring`, `looking`) and `sportWheel` (`self`, `coach`, `compared`). The spokes per sport are drafted in `claude/Sport_Wheel_Spokes_DRAFT.md`.
  - My Sport Landscape (`sport-landscape`) uses `levels` CRR-L1-S02-M1, `odds` CRR-L1-S02-M2 and `rules` CRR-L1-S02-M4. All three count as done together when the student scores 8 or more of 10 on the comprehension check. It reports `passedOn` and `best` (best score per team).
  - Intent to Play counts CRR-L1-S01-M1 as done once the student signs.
- A tool loads only records whose `schema` is `crr.record/v1` and whose `tool.id` matches its own. O.W.N. ID (`own-id`) also accepts records from its earlier ids, `athlete-dna` and `brand-builder`.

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

## 6. Dashboard hand-off (until the platform exists)

The dashboard's **Roadmap** tab holds every Level, Step and milestone in one place. Each Step with a digital tool has a **Tool record** box.

- Every web tool has a **Copy for dashboard** button. It copies one line, for example:
  `CRR done: CRR-L4-S07-M1, CRR-L4-S08-M2 | O.W.N. ID | Nov 18, 2026`
- The student pastes the line into any Tool record box. A full `crr.record/v1` record pasted there works too.
- Every pasted line is read together, so a line pasted under Step 8 can tick a Step 7 milestone.
- Each milestone in a line shows "✓ from tool" and counts as done. Parent or staff sign-off still follows the edition's verification setting.
- Replacing a line with a newer one from the same tool updates what is done. Deleting a line removes the ticks it gave, but not boxes the student checked by hand.

**What each tool ticks**

| Tool | Milestones | Counts as done when |
|---|---|---|
| Intent to Play | S01-M1 | The student signs |
| Wheel of Recruiting Success | S01-M2, S04-M1 | First full wheel (Baseline); a full wheel finished again on a later day (Step 4 retake) |
| My Sport Landscape | S02-M1, S02-M2, S02-M4 | 8 or more of 10 right on the comprehension check for the student's sport |
| Discover Assessment | S03-M1, S03-M3 | Three defining strengths and two growth areas chosen; identity statement and why written |
| Goal Stack Planner | S03-M2, S04-M2, S04-M3 | Goal pyramid built; a habit for each of the four commitments; four weeks tracked |
| Academic Edge Planner | S05-M1, S05-M2, S05-M3 | A core GPA can be calculated; all 16 core units placed; a semester goal written (new field) |
| College Fit Tool | S06-M1, S06-M2, S06-M3 | Three schools scored on all four lenses; a coach's honest read noted (new field); five or more schools across two or more levels |
| O.W.N. ID | S07-M1, S08-M1, S08-M2, S08-M3 | Student and coach ratings compared and talked through; profiles consistent, intro letter and video; social audit; three pitch practices |
| Communication Lab | S09-M2, S09-M3 | Emails sent to coaches at three or more schools; a reply logged and every row copied to the Coach Log |
| ID Event Tracker | S10-M1, S10-M2, S10-M3 | An event with schools from the list; every listed coach emailed before each such event; every school followed up after each finished event |
| Decision Lab | S12-M1, S12-M2, S12-M3 | FAFSA filed (new step); net cost of two or more offers worked out; a choice made and the other coaches thanked |

Ticked by hand: S01-M3 (open your Tracker), S02-M3 (NCAA Eligibility Center Profile Page), S05 none, S07-M2 and S07-M3, S09-M1 (questionnaires), Step 11 and Step 13. Milestone codes match the dashboard's `_MILESTONES` rows.

## 7. Saving a copy

- **Inside Claude:** saving goes through the viewer's downloads permission (the viewer confirms each save).
- **On any other host** (GitHub Pages, a future platform): a normal file download.
- **Always:** "Copy record" puts the same text on the clipboard. A student on a new device can paste it to load their work.

## 8. Tool register

| Tool | Level · Step | Key | Follows this spec |
|---|---|---|---|
| Intent to Play | I · 1 | `crs:intent:v1` | Yes (v1.0, done list) |
| Wheel of Recruiting Success | I · 1 (retake in Steps 4 and 7) | `crs:wheel:v1` | Partly (own key; done line; read by Goal Stack; no shared profile or envelope yet) |
| My Sport Landscape | I · 2 | `crs:sportlandscape:v1` | Yes (v1.0, done list; shared profile; Copy record). Pilot of five sports: soccer, basketball, baseball, softball, volleyball and football, men's and women's where both exist |
| Discover Assessment | II · 3 | `crs:discover:v1` | Partly (own key; done line; read by Goal Stack and O.W.N. ID; no shared profile or envelope yet) |
| Goal Stack Planner | II · 3–4 | `crs:goalstack:v1` | Yes (v1.0, done list) |
| Academic Edge Planner | III · 5 | `crs:academic:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| College Fit Tool | III · 6 | `crs:fit:v2` | Partly (own key; done line; no shared profile or envelope yet) |
| O.W.N. ID (includes the Sport Wheel) | IV · 7–8 | `crs:ownid:v1` | Yes (v1.0, done list) |
| Communication Lab | V · 9 | `crs:commlab:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| ID Event Tracker | V · 10 | `crs:idevents:v1` | Partly (own key; done line; no shared profile or envelope yet) |
| Decision Lab | VI · 12 | `crs:decision:v1` | Partly (own key; done line; no shared profile or envelope yet) |

## 9. Open questions

- Should a record carry a version history (Intent to Play keeps a list of every signing, and the Goal Stack keeps a list of each save), or just the latest state?
- Who verifies a milestone on the platform: self-attest, a parent, or a staff member, by edition? This matches the dashboard's "Verified by" rule. The Goal Stack lets a student note who confirmed each milestone, and O.W.N. ID notes who could confirm each strength and which coach rated the Sport Wheel.
- Which tools stay free, which families buy, and which schools license (see the pricing-and-access question raised November 17)?
- Where should the tools be hosted together, so they share the profile and each other's data (see section 2)?
- O.W.N. ID's "What I'm looking for" strand and the coach questions could be read later by the College Fit Tool (Step 6), campus visit scoring (Step 11) and Decision Lab (Step 12).
- Sport Wheel: the six sport-specific spokes are two technical, two tactical and two physical (a draft split; 3/2/1 or hand-picked spokes per sport are options). They are the same for every position in a sport (for example, soccer does not yet include finishing or 1v1 defending). Position-specific wheels are a possible version 2.
- Sport Wheel and the Recruiting Wheel both touch mental toughness. On the Recruiting Wheel it is the student's own habits; on the Sport Wheel it is how the student competes, rated by the student and a coach.
- O.W.N. ID audience: version 1 is written for a college coach. A later version could switch the audience to college admissions or an employer, for all students.
- Naming (decided November 18, 2026): O.W.N. ID is a tool inside the CRS system, not sold on its own. If it is ever sold separately, check it against OwnID, whose name is filed as a trademark for login software, and note that "ID" also means ID camps (the ID Event Tracker) to families.
- My Sport Landscape: which sports come next after the pilot five, and who refreshes the data each June (NCAA odds, Division I roster limits, contact dates)? Program counts by level (NCAA, NAIA, junior college) are not in version 1; they need the NCAA Sports Sponsorship and Participation Rates Report. The tool also links naturally to the dashboard's "My Sport Landscape and Calendar" tab.
