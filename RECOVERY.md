# CRR Hub — source backup and recovery notes (Dec 15, 2026)

This branch (`source-backup`) holds source files for the CRR Hub. It is **not** published by GitHub Pages; Pages serves only the `main` branch.

## What happened
On Dec 15, 2026 Claude's workspace was reset. The build sources (dashboard React files, lesson builders, hub build scripts) were not saved anywhere else. **The live hubs were not affected**: everything students see is in the four site repos (`crr-hub`, `catoctin-hub`, `citysc-pathways`, `pilot-hubs`) and is complete and current.

## What is here
`snapshot-dec15/` holds every source file that had been shared in the chat, the newest copy of each under its own name. Older copies carry `.v1`, `.v2` and so on. **Most are older than the live hub.** Use them as a starting point, not as the current version.

## How current each saved copy is
The percentages compare text in each saved file with the live hub. 100% means nothing found is missing; a lower number means the live version has moved on.

| Area | Saved copy | Live state | How to change it now |
|---|---|---|---|
| Lessons 1–13, guide pages (finaid, health, organized, resilient, transfer) | Builders for 3–13 and the guides are 1–2 weeks old; Lessons 1–2, `common.py` and the hub build script are missing | Live HTML is complete and self-contained | Edit the live HTML in each hub repo directly (it is the source now) |
| Dashboard (`Dashboard.jsx`, `Trackers.jsx`, `framework.js`, etc.) | About 40–85% current; `main.jsx` missing | Live file is a compiled bundle | Text fixes can be patched in the bundle; bigger changes need the source rebuilt (see below) |
| Standalone tools (Intent to Play, Lab, Events, Decision, Goal Stack, O.W.N. ID360, Scholarship Finder, Sport Landscape) | About 60–90% current | Compiled bundles | Small additions (e.g. a "Send to my counselor" button) can be added to the live page as a separate script; rebuilds need source updates first |
| FAQ, Year at a Glance | 100% | — | Usable |

## Plan
1. **Now:** treat the live HTML as the source for lessons and guide pages. Make changes once and apply them to all four hubs.
2. **After the Dec 18 Catoctin launch:** rebuild the dashboard source from `snapshot-dec15/` and bring it up to the live version, using `CRR_Toolkit_Review_Log.md` as the list of changes. Check it against the live dashboard screen by screen before any deploy.
3. **From now on:** every deploy also commits the source files to this branch, so a workspace reset can't lose them again.

## Add-ons applied to the live hubs (source here)
- `addons/welcome.js` + `addons/patch.py` (Dec 21, 2026): Coach Stack's welcome letter. Shown once on first visit (localStorage `crs:welcome:v1`), then from a "Your welcome letter" card in My setup (calls `window.crsWelcome()`). `patch.py` inserts the card into the dashboard bundle and the script before the last `</body>`. Fold both into the dashboard source when it is rebuilt.
- `addons/make_pilot.py` (Dec 27, 2026): makes a new sample pilot hub by copying `pilot-hubs/walkersville`, swapping the school name, the ten palette colors and the monogram mark (file and the copy embedded in pages), and adding a card to the sample-hubs landing page. Used for Springdale Preparatory School and Seneca Valley High School.
