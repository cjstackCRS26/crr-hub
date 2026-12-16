
### Progress report links (Share My Progress)

Added November 30, 2026. The dashboard's **Share my progress** screen (Home → Share my progress) lets the athlete send a one-page, read-only report to a club college director, a school counselor or a college coach, without accounts or a server.

| Link | Carries | Who sends it |
|---|---|---|
| `<hub URL>/share/#r=<code>` | A `crr.share/v1` snapshot: only the sections the athlete switched on | The athlete, by copy, email, text or QR code |

- **Audiences and default sections.** Club director: Roadmap progress, what's next (plus "where I'd like help"), Intent to Play, college list, recruiting activity, upcoming events, a note. Counselor: progress, what's next, academics, college list, events, note. College coach: Intent to Play, events, academics, note. **A college coach can never be sent the college list.**
- **What each section reads (never writes):** progress and next from the dashboard's milestones (`crs:dashboard:v1`, plus tool-ticked codes); Intent to Play levels, why and signing date (`crs:intent:v1`); college count and top five by fit (dashboard College List); counts of emails sent, coach replies and visits (dashboard Coach Log and Visits); NCAA core credits completed and planned (`crs:academic:v1`, labeled as the student's own entries, not an official review); dashboard Calendar items and ID Event Tracker events in the next 90 days (`crs:idevents:v1`).
- **Identity:** first and last name (or last initial only), sport, position, graduation year, school and club. **Never** date of birth, address, phone, email or health information.
- The code is base64url JSON after `#`, so browsers never send it to the website. Typical links are 700–1,300 characters; the QR code is drawn on the athlete's device.
- The report is a dated snapshot and says so. It shows what the athlete has done, not how good they are. The athlete sees the exact report before sending, and a notice that anyone with the link can see it.
- The `share/` page saves nothing. It also has a Print / Save as PDF button (works on GitHub Pages; not inside a Claude artifact preview).
- Built and deployed to the CRR Hub on November 30, 2026, and carried into the City SC Frederick hub build. Planned next: a sign-off return link (the adult confirms milestones and adds a note, which the athlete imports, as in O.W.N. ID), then a club roster page that collects players' report links on the director's own device.
