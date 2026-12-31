# Phù Sa engineering handoff

Maintain this log in English. Keep the user interface in Vietnamese. Read [AGENTS.md](../AGENTS.md) before editing. Check the local diff, the latest commits on origin/main and their GitHub Actions runs before resuming work.

## 2026-12-31 · 19:56 ICT · Release checkpoint

- Commit `53722ab` includes the feedback screen and the redesigned progress screen. [Pages](https://github.com/0x23null/PhuSa/actions/runs/52968344113) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/52968344150) both succeeded. The preview channel uses runtime `1.0.0`. Update group `86287694-ba40-4d64-b972-c4509ebfd94d` supports Android and iOS.
- Verification covered web builds, Chromium at mobile and desktop dimensions, TypeScript, Android and iOS exports, shared data tests and mocked native interaction. No physical handset was available. Check keyboard behavior, motion and cold start on a device before making device performance claims.

## Member feedback · d71d03e

- Open from Profile at `#feedback` on web or `/feedback` in Expo. See `src/screens/feedback.js`, `src/screens/feedback.css` and `apps/mobile/app/feedback.tsx`. Both clients use `apps/mobile/src/data/feedback.ts` and the original SVG artwork in `apps/mobile/src/components/feedbackArt.ts`.
- Equipment reports and general suggestions keep separate drafts while the screen is open. Area selection updates machine choices and issue tags. Receipts have a reference number and expandable history.
- Web uses localStorage and Expo uses AsyncStorage, keyed by the demo member ID. Records stay on the device. Photo attachment uses a sample image, the quick picker uses a machine list and the notification switch stores a preference. There is no upload, real camera scan, ticket service or push delivery.

## Progress · 53722ab

- Both Home and Profile open `#progress-tab` or `/progress`. Preserve return navigation and the workout history links. See `src/screens/activity.js`, `src/screens/activity.css`, `apps/mobile/src/components/Activity.tsx` and shared math in `apps/mobile/src/data/progressMetrics.ts`.
- Rings track sessions against the member's weekly goal, lifted weight against 16 tonnes and time against 180 minutes. The latter two are demo targets. Weekly duration starts at 145 minutes from the three logged sessions. The 760-minute total belongs to the month. The center percentage averages the three ratios capped individually at 100%. Numeric totals still show over-goal activity.
- New workouts update the weekly rings, volume, calendar and monthly totals. The strength chart uses four sample dates per lift. Tap a point to inspect its value.

## Staff management · in progress at 19:56 ICT

- Desktop web only. Local work in `src/screens/admin.js`, `src/screens/registry.js`, `src/screens/adminStaff.js` and `src/screens/adminStaff.css` adds `#admin-staff` and consolidates four copies of the admin sidebar. This checkpoint does not yet contain those uncommitted files.
- The screen covers freelance PT agreements, employee roles, contact details, shifts, expiry filters and reversible suspension. The demo date is 29 December 2026, matching the schedule. Changes remain local and do not control real access or payroll.
- Next steps are to verify editing after scrolling, form validation, persistence, responsive navigation and both progress charts, then publish the web changes and record their deployment. Test commands are in AGENTS.md.
