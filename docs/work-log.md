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

## 2026-12-31 · 19:59 ICT · Staff management

- Desktop web only. Open **Nhân sự** in the admin sidebar or use `#admin-staff`. See `src/screens/adminStaff.js`, `src/screens/adminStaff.css` and `src/screens/registry.js`. The admin screens now share the sidebar in `src/screens/admin.js`.
- Search by name, phone or ID. Filter employees and freelance trainers by contract status. Add and edit profiles, working hours and agreement dates. Suspension is reversible. The demo date is 29 December 2026, matching the class schedule.
- Changes persist in localStorage under `phusa_staff_riverside_v1`. The schedule uses independent sample data. Staff edits do not change real access, payroll or bookings.
- The clean web build passed. Chromium checks covered creating a profile, searching, suspending and reactivating a trainer. The full `scripts/verify-web-demo.py` suite passed, including editing after scrolling, shift validation, persistence, responsive navigation and both progress charts. See AGENTS.md for test commands.
- This release only changes the web demo, tests and documentation. Check the Pages workflow for the staff commit when resuming. The Expo preview group above remains current.

## 2026-12-31 · 20:07 ICT · Staff coverage and data integrity

- Resumed from main `317bd43`. [Pages](https://github.com/0x23null/PhuSa/actions/runs/52968945726) succeeded for the staff release. The previous preview OTA group remains `86287694-ba40-4d64-b972-c4509ebfd94d` (Android `a7360c16`, iOS `8813e27c`, runtime `1.0.0`).
- Staff management now displays scheduled on-shift, off-shift and unavailable counts at the same demo timestamp (29 December, 18:02). The three counts can filter the directory; opening a profile shows its planned shift state separately from its contract badge. Editing hours, renewing a freelance agreement or pausing/reactivating staff updates the totals. See `src/screens/adminStaff.js`, `adminStaff.css`, and `staffMetrics.js`.
- Staff changes re-read the latest stored directory before writing, allocate IDs and check duplicate phones against that state, synchronize other tabs through the storage event, and reject a stale edit to the same profile without discarding the draft. Invalid stored data is not overwritten. This is a browser-local demo safeguard, not a transactional backend or real attendance system. Class/PT bookings remain independent sample data.
- Corrected the web workout completion handler in `src/screens/member.js`: preserve all completed sessions instead of slicing history to ten entries, so progress continues beyond ten newly logged workouts (matching mobile). Previously discarded sessions cannot be reconstructed.
- Verification: production web build; full Chromium web demo suite including shift counts, filters, editing, suspension, persistence and two-tab collision tests; visual smoke checks at 1366×768 and 768×768; 16/16 shared logic and motion tests including `node --test scripts/verify-staff-metrics.mjs`; actual provider and launch-gate mocks; `node scripts/verify-web-progress-history.mjs` (12 new sessions, complete history and growing totals); mobile TypeScript passed; 10 demo QR decodes/model checks passed. Chromium was supplied separately for QA, not added to application dependencies. No physical handset tested.
- Web-only development on `dot`; do not merge into main or trigger deployment until the user approves. No changes to mobile motion, native runtime, payment or access systems.

## 2026-12-31 · 20:26 ICT · Native member card backdrop regression

- Android preview `a7360c16` showed straight dark strips at the right and bottom of Home's membership pass. The screenshot matches the compact card's 16 dp padding on both sides (32 dp total). Both Home and Profile use `apps/mobile/src/components/MemberBackdrop.tsx` introduced before `53722ab`; `317bd43` was web-only and retains the same bug.
- Percentage width/height on an absolutely positioned SVG inside a padded card resolve against the inner box with React Native's Yoga errata. Stretch a padding-free, non-interactive native View to all four card edges using absolute insets, then fill it with the same static SVG. Preserve the gradient, rings, rounded clipping, shadow, weekly goal/QR controls and card layout. No motion or native dependency/runtime change.
- `node scripts/verify-member-backdrop.cjs` checks the actual React component structure and both call sites. `scripts/verify-member-backdrop-layout.cpp` compiles against the Yoga code bundled with React Native: reproduced the old 32/40 dp strips and verified the fixed background covers all four edges across 48 width/height/padding/errata combinations. TypeScript, 16 shared logic/motion cases, launch/provider checks and Android/iOS Expo exports all passed. This is layout/packaging evidence, not a physical device screenshot; verify Home and Profile after applying the OTA.
- The user approved merging dot. Pre-release rollback source: `backup/pre-card-hotfix-317bd43`; current preview group `86287694-ba40-4d64-b972-c4509ebfd94d` is the earlier release with the observed card issue. Check both Pages and EAS publish results after merging.

## 2026-12-31 · 20:29 ICT · Release checkpoint

- [PR #6](https://github.com/0x23null/PhuSa/pull/6) merged the staff, workout history and native card fixes into main at `00190d5`. [Pages](https://github.com/0x23null/PhuSa/actions/runs/52973018151) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/52973018168) both succeeded.
- Preview runtime `1.0.0`; EAS group `7885b14e-891a-4280-83ea-70ce1094f746`, Android `833ae2f1`, iOS `1bdcce3a`. Rollback source `backup/pre-card-hotfix-317bd43` is available. Device acceptance of the card fix remains pending; no change to installed app until the update is downloaded and reloaded.

## 2026-12-31 · 20:38 ICT · Replay introduction and reset the preview demo on new releases

- On preview `833ae2f1`, Settings → “Mở lại Splash & Giới thiệu” set `splashVisible` back to true after the opening overlay had permanently marked itself finished. The onboarding illustrations and copy waited on that flag and remained invisible. Reproduced the failure in the mounted launch test on the previous source; now each rising edge remounts only the logo mark, preserving the Expo Router tree and first-frame readiness, and ignores stale callbacks. All three existing artworks and the 910 ms logo/1,050 ms fluid durations are unchanged.
- User requested fresh demo data and the entire intro flow on first install and every newly applied preview OTA/build. `apps/mobile/src/state/demoRevision.ts` uses the actual running update UUID, runtime, native build and preview channel, plus a separate local revision marker. When that identity changes (or the marker is absent), remove only the saved demo member/workout/booking/preferences snapshot and local demo feedback keys before hydration. The marker is written only after cleanup succeeds. Same-version launches retain changes; merely checking/downloading an OTA does not reset. Development, production, unknown identity and emergency fallback do not perform automatic deletion. No global AsyncStorage or asset/network cache clear. This is an intentional preview-only change to the previous saved-state policy; AGENTS.md updated.
- The first route is forced to onboarding after a reset even if a deep link or Settings route was restored. The opening logo waits for the actual onboarding layout, not a stale Home image event; the existing 1.2s fallback remains bounded. Ready state latches to avoid cancelling a running reveal on navigation, and Settings warns about the reset before applying a downloaded preview update. Demo data returns to its original seeded defaults (e.g. 3/5 workouts this week); the user still completes onboarding and signs in.
- Verification: 23/23 logic groups, including seven revision/cleanup groups; mounted AppStateProvider verified actual default data, feedback cleanup, same-version persistence and next-version reset; launch test verified two replays, skip, reduced motion, stale callbacks, and the reset route/first-frame gate; backdrop component check, TypeScript, web production build, Android/iOS Expo exports all passed. No native runtime/dependency changes. Physical handset acceptance remains necessary.
- Changes prepared on `dot`; no deployment until approval. Before merging, confirm latest main and save rollback. On device, apply a new preview update, confirm splash and all three intro illustrations, sign in and change demo data; close/reopen same version to confirm persistence; apply another new build/OTA and confirm the reset repeats once.

## 2026-12-31 · 20:48 ICT · Release checkpoint

- [PR #7](https://github.com/0x23null/PhuSa/pull/7) merged reliable Settings replay and revision-scoped demo reset into main at `35f415d`. [Pages](https://github.com/0x23null/PhuSa/actions/runs/52975695548) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/52975695563) both succeeded.
- Preview runtime `1.0.0`; EAS group `92dd7558-403f-46d6-afe6-ce57f9da23a0`, Android `8246166f`, iOS `c296e7d1`. Rollback source `backup/pre-demo-reset-699552f` (previous preview `833ae2f1`). Rolling back code does not recover demo records erased by the new policy. Await device confirmation of the full intro sequence and same-revision persistence.

## 2026-12-31 · 20:57 ICT · Onboarding Vietnamese title and assistant copy

- The user reported on Android preview `8246166f` that “cùng trợ lý” was visibly cut off. The screenshot showed a hard bottom edge through the `g`, `y` and `ợ` descender/dot. Plus Jakarta Sans ExtraBold's bundled font has ascent 1.038 em, descent 0.222 em and Vietnamese title glyphs reaching −0.240 em; React Native Android's CustomLineHeightSpan reduced the last line's bottom bound when the title was forced to 1.15 em. Remove the forced line-height and explicitly retain native font padding for all three onboarding titles. Preserve font size, weight, tracking, colors, artwork and motion timings.
- User requested the assistant introduction copy “Hỏi nhanh mật độ phòng, hạn thẻ và gợi ý buổi tập hôm nay.” on both web and mobile. Updated `src/screens/onboarding.js` and `apps/mobile/app/onboarding.tsx`.
- Added font-metric and copy parity regression test to `scripts/verify-mobile-parity.mjs`. Extended mounted launch test to click the actual demo login handler after reset/onboarding and check that the real TabsLayout/Home components mount, all entrance gates are ready and no splash or repeat reset redirect blocks Home. Native navigation/animation are simulated; no claim about physical display.
- Verification: TypeScript, web build, Chromium assistant slide copy/CTA at 320×568, 390×844 and 1366×768, mobile parity and mounted launch/backdrop tests, Android/iOS Expo exports passed. On-device acceptance of the title's descenders is still pending. No native runtime changes.
- Prepared on `dot` without deployment; preserve preview-only reset policy and create rollback before merging.

## 2026-12-31 · 21:08 ICT · Smooth the Bắt đầu → auth fluid handoff

- User reported a slight hitch at the final introduction CTA, not the initial app splash or register form. Previous release `8246166f` had a 470 ms cover and 530 ms release but started exposing auth after the pathname changed and a fixed 50 ms delay; pathname alone does not mean native layout and artwork are ready.
- Cache the footer CTA's actual native measurement before the tap and validate against current viewport/insets. A cached press avoids a bridge measurement; an unavailable/invalid measurement has a guarded direct-auth fallback (180 ms maximum). Freeze the outgoing illustration's drift/particles at press, and only persist onboarding completion when the covered transition requests navigation. Maintain double-press and unmount guards.
- Introduce transaction-scoped auth layout readiness in the isolated reveal context. The covered overlay waits for actual auth layout and the current route, then settles for 32 ms (roughly two 60 Hz frames) and runs the original 530 ms release. Cover remains 470 ms, total nominal ~1.032 s plus real destination commit/layout. Keep one bounded 2.5 s deadline from cover, ignore stale callbacks and recover other destinations/reduced motion. Preserve the four static SVG ribbons, no per-frame path construction, no competing native fade.
- The auth mascot stays static until the fluid overlay clears. Memoize the mascot and static landscape; parse the identical Alluvium SVG once at module load rather than during the route handoff. Keep the artwork, QR, Atlas nav, typography fix, demo revision reset and Vietnamese copy.
- Tests: 24 shared logic groups, actual mounted provider and launch/login tests, new `verify-fluid-handoff.cjs` and `verify-onboarding-cta.cjs` covering cache, duplicate presses, cover-before-route, auth layout gate, timeout, reduced motion, and stale callbacks. Web build, TypeScript, Android and iOS Expo exports all passed. This verifies sequencing and lower work at the handoff, not measured frame-time on a handset. Re-test final CTA on Android.
- Prepared on `dot` on top of the title/copy fix. Keep main/OTA unchanged until release approval.

## 2026-12-31 · 21:13 ICT · Release checkpoint

- [PR #8](https://github.com/0x23null/PhuSa/pull/8) merged Vietnamese title/copy and fluid handoff fixes at main `b2f40df`. [Pages](https://github.com/0x23null/PhuSa/actions/runs/52979349042) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/52979349018) both succeeded.
- Preview runtime `1.0.0`; EAS group `acc647a4-2316-4d44-bed5-175dd84dfc7f`, Android `19b44586`, iOS `1b50e3da`. Backup `backup/pre-fluid-handoff-c456d66` restores previous code/preview `8246166f`; it does not restore erased local demo data. Revision reset remains intentional. Await device confirmation of full glyphs and smooth Bắt đầu handoff.
