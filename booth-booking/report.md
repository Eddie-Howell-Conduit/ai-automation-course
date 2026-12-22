# Call-booth booking prototype — proposed plan

I’ve reviewed the supplied [AGENTS.md](../AGENTS.md), [acceptance.md](acceptance.md) and [data.csv](data.csv).

The build will take place in **three separately approved rounds**. I will stop after each round for your review and screenshot.

## 1. Build the booking form and time validation

- Set up Next.js and TypeScript inside [booth-booking/](./).
- Create a simple page with booth, quarter-hour start time and duration selectors.
- Calculate and display the end time using minutes, independently of today's date.
- Validate missing input and opening hours of 09:00–16:30.
- Keep calculation and validation logic separate from the page.

**How to check:**

| Input | Expected result |
|---|---|
| A, 10:30, 45 minutes | End time 11:15 |
| Blank start | Choose a start time |
| A, 16:00, 30 minutes | End time 16:30, within opening hours |
| A, 16:00, 45 minutes | Outside opening hours |

**Checklist:** C3, and the time-calculation parts of C1 and C4.

**Proposed files:**
- `package.json` and `package-lock.json`
- `tsconfig.json`
- `next-env.d.ts`
- `.gitignore`
- `app/layout.tsx`
- `app/page.tsx`
- `app/BookingForm.tsx`
- `app/globals.css`
- `lib/availability.ts`

**Stop for review.** No clash detection or confirmation yet.

## 2. Check availability against existing bookings

- Read all ten bookings from [data.csv](data.csv) without modifying it.
- Extend the shared availability module to detect overlapping bookings for the selected booth.
- Allow adjacent bookings where one ends exactly as another starts.
- Treat D05 as booked despite its empty note.
- Display the availability status and a short explanation.
- Add the read-only `POST /api/check` endpoint using the same decision logic as the page.

**How to check:**

| Input | Expected result |
|---|---|
| A, 10:30, 45 minutes | 11:15 — Available |
| A, 10:15, 15 minutes | Unavailable |
| A, 16:00, 30 minutes | Available |
| A, 16:00, 45 minutes | Outside opening hours |
| A, 10:00, 15 minutes | Unavailable |
| B, 10:00, 15 minutes | Available |
| A, 15:00, 15 minutes | Unavailable, despite D05’s empty note |

Check that the page and endpoint return consistent decisions.

**Checklist:** C1, C2, C3, C4 and C6.

**Proposed files:**
- `lib/bookings.ts` — new CSV reader
- `lib/availability.ts` — extend existing logic
- `app/api/check/route.ts` — new endpoint
- `app/page.tsx`
- `app/BookingForm.tsx`
- `app/globals.css`

**Stop for review.** No booking confirmation yet.

## 3. Confirm a temporary demo booking

- Offer confirmation only when the requested slot is available.
- Display one confirmation summary showing the booth, start, end and duration.
- Keep the confirmed booking in the open page's memory only.
- Include it in subsequent availability checks using the existing shared logic.
- Clear it when the page is refreshed.

**How to check:**

| Action | Expected result |
|---|---|
| Check A, 10:30, 45 minutes | Available |
| Confirm the booking | One confirmation summary appears |
| Check the same slot again | Unavailable |
| Refresh and check again | Available |
| Check an occupied slot | No confirmation offered |

**Checklist:** C5, followed by a manual review of all six acceptance checks.

**Proposed files:**
- `app/BookingForm.tsx`
- `app/globals.css`

**Stop for final review and screenshot.**

## Checklist comparison

| Check | Requirement | Completed in |
|---|---|---|
| C1 | Correct end time and availability | Round 2 |
| C2 | Clash rejected without confirmation | Round 2, rechecked in Round 3 |
| C3 | Missing start message | Round 1 |
| C4 | Closing-time boundary | Round 2 |
| C5 | Temporary confirmation and repeat check | Round 3 |
| C6 | Independent booth availability | Round 2 |

**No conflicts found with C1–C6.** All expected results are consistent with the sample bookings and opening hours.

The validation order will be:

1. Missing input → **Choose a start time**
2. Outside permitted hours → **Outside opening hours**
3. Overlapping booking → **Unavailable**
4. Otherwise → **Available**

## Scope and safeguards

- One shared availability module, not two copies of the rules.
- No database, login, live services, email or deployment.
- No persistent storage of confirmed bookings.
- No changes to the original CSV, acceptance checklist or leave calculator.
- No credentials required.
- You will run `run_tests.py` yourself.

## Approval record

User: **Approve Round 1**

### Round 2 plan — Check availability

1. **Read the sample bookings** from [data.csv](data.csv), filtering by the selected booth and ignoring notes, including D05’s empty note.
2. **Extend the shared decision logic** to check missing input, opening hours and overlaps, in that order. Allow adjacent bookings.
3. **Create `POST /api/check`** accepting `booth`, `start` and `minutes`, returning JSON with `status` and `end` when valid.
4. **Connect the form to that endpoint** so the UI and your later tests use exactly the same server check. No duplicate availability logic.
5. **Verify C1–C4 and C6**, then stop for your review and screenshot.

#### Exact status messages

- `Choose a start time`
- `Outside opening hours`
- `Unavailable`
- `Available`

#### Files to create or change

| File | Purpose |
|---|---|
| [lib/bookings.ts](lib/bookings.ts) | Read and filter CSV bookings |
| [lib/availability.ts](lib/availability.ts) | Shared decision logic |
| [app/api/check/route.ts](app/api/check/route.ts) | Read-only check endpoint |
| [app/BookingForm.tsx](app/BookingForm.tsx) | Request and display server results |
| [app/globals.css](app/globals.css) | Status styling |
| [report.md](report.md) | Record agreed plan and approval |

No confirmation, CSV changes, external services or Python test execution.

User: **I approve round 2 only. Implement it, show me how to check it and stop.**

### Round 3 plan — Confirm a temporary booking

1. **Add a confirmation button** that appears only when the current request returns `Available`.
2. **Recheck availability on confirmation** using the existing `POST /api/check` endpoint. Disable the button while checking to prevent duplicate confirmation.
3. **Save the confirmed reservation in page memory** and display one booking summary containing the booth, start time, end time and duration.
4. **Include temporary reservations in subsequent checks** by passing them to the existing endpoint alongside the request. Use the same server-side overlap logic for both CSV and temporary bookings.
5. **Prevent stale results** by clearing the previous availability result whenever an input changes and ignoring outdated server responses.
6. **Reset on refresh.** No database, browser storage or changes to [data.csv](data.csv).

#### Files to change

| File | Purpose |
|---|---|
| [BookingForm.tsx](app/BookingForm.tsx) | Confirmation, temporary state and summary |
| [route.ts](app/api/check/route.ts) | Accept optional temporary reservations |
| [availability.ts](lib/availability.ts) | Reuse existing overlap logic |
| [globals.css](app/globals.css) | Button and summary styling |
| [report.md](report.md) | Record plan and approval |

The existing three-field API requests will remain compatible with your later tests.

#### How to verify

| Action | Expected result |
|---|---|
| Select A, 10:30, 45 minutes | Available; confirmation button appears |
| Confirm | One summary showing A, 10:30–11:15, 45 minutes |
| Double-click confirmation | No duplicate booking |
| Recheck the same slot | Unavailable |
| Check A, 10:45, 15 minutes | Unavailable |
| Check A, 11:15, 15 minutes | Available — adjacent slot |
| Change an input | Previous availability result clears |
| Select an unavailable slot | No confirmation button |
| Refresh and recheck A, 10:30, 45 minutes | Available; previous summary disappears |

This covers **C5** and preserves C1–C4 and C6.

User: **I approve round 3 only. Implement it, show me how to check it and stop.**
