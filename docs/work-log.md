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

## 2027-01-01 · 00:09 ICT · Profile, booking navigation and native motion

- Review parity by flow. Keep platform-specific behavior and fix mistakes at their source. In `apps/mobile/app/(tabs)/workout.tsx`, the hourly chart was rendered directly below exercises. Match the web schedule by mounting it only in the scrollable weekly schedule sheet. Closing the sheet releases the chart. Home retains its occupancy chart.
- Align web Profile with the app's useful controls and card layout in `src/screens/profile.{js,css}`, `member.js`, `registry.js`, `src/main.js` and native Profile/Edit Profile. Restore settings, edit profile and PT packages. Keep the desktop admin switch and mobile web notice. Reuse `memberRings.ts`, `memberMetrics.ts` and `profileHistory.ts` for the backdrop, measurements, receipts and check-ins. QR has an opaque copper background with dark type and a 48 px minimum target. Separate height and weight with a rule. Keep decimal commas and distinct keys for the training objective and weekly count. Editable names use text nodes. Web settings share notification preferences with Profile and logout clears the demo sign-in flag.
- Replace the three booking pills with one sliding underline on web and native in `src/screens/booking.{js,css}` and `apps/mobile/app/(tabs)/booking.tsx`. Keep 48 px targets, the 240 ms timing, reduced motion and the distinct calendar selector. Mount native panes on first visit, then keep their scroll and PT selection.
- In `FluidRevealOverlay.tsx` and `fluidRevealGeometry.ts`, the old cover clock froze all four wave fronts while auth mounted. A second UI clock finishes the lighter crests at 631 ms while the base covers at 470 ms. Preserve the transaction-specific layout gate, 32 ms settle, 530 ms release and bounded fallback. Auth reports layout from a ref. `MotionPrimitives.tsx` skips hidden sheet work. Memoize the mascot, stop idle motion when covered and keep typing out of the chat render cycle.
- `AssistantThinking.tsx`, `assistantTiming.ts` and `src/screens/assistantHub.{js,css}` use one line, three dots and a finite one-second demo wait. Each turn resolves independently. Reset and navigation cancel pending work. See `docs/motion-guidelines.md`.
- Verification passed on Node 22. Ran 26 shared logic and geometry tests, mounted React checks for providers, launch/login, actual Workout and sheet lifecycle, CTA, fluid handoff and backdrop, web history and OpenCV QR tests. Mobile TypeScript and Expo Android/iOS exports passed. Vite built from a clean web-only install. Chromium passed `scripts/verify-web-demo.py` including profile, preferences, chat reset, QR decode and admin checks. Additional Atlas and Pill checks covered rapid switching, the weekly chart, all booking tabs, underline centering and touch targets at 320×568, 390×844, 1366×768 and 1440×1000 with both motion preferences.
- No physical handset was available. Verify real Android frame pacing on the final CTA, Vietnamese keyboard input, QR scanning and the first visit to each booking pane. Preview resets demo records once per applied update. Rollback source is `backup/pre-profile-bd0122a`.

## 2027-01-01 · 00:11 ICT · Release checkpoint

- Merged `dot` at `8ff6ce0` into [main 6da94ae](https://github.com/0x23null/PhuSa/commit/6da94ae28b37a268a0a10432b106e740f03efc24). [Pages](https://github.com/0x23null/PhuSa/actions/runs/53005670356) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/53005670353) succeeded. Live Pages served the matching index and member JavaScript and CSS byte for byte.
- [Preview group 5e8b193b](https://expo.dev/accounts/0x23null/projects/phusa/updates/5e8b193b-6292-48a1-99cf-23193d866e95) uses runtime `1.0.0`. Confirmed manifest IDs and downloaded both launch bundles using the preview APK configuration. Settings shows the final eight characters, Android `d085df2f` and iOS `dae1b113`.
- Additional temporary React host checks passed for QR and edit routing, fresh body metric drafts and decimal input, chat keyboard submission, overlapping replies and reset, and first-visit booking panes retaining PT state. These checks use native host adapters. Physical device performance remains unmeasured.

## 2027-01-01 · 00:20 ICT · Grouped rows and continuous onboarding motion

- The two Android references show a single rounded frame per list. Profile already had this on web. The exercise list still used plain dividers. Share the cream background, 22 px outer radius, clipped edges and hairline dividers between both screens in `src/screens/member.js`, `profile.js` and `profile.css`. Align workout numbers, labels, weights, chevrons and the pinned heading. Render the saved plan once and set editable labels with textContent. Keep decimal commas and the new separator for body measurements.
- Follow-up to `6da94ae`. The previous animation moved the crests but held every trailing edge until the auth handoff. In `onboarding.tsx`, request auth prefetch on idle after splash. In `auth.tsx`, require focus, pathname and layout before reporting readiness for the current transaction. In `FluidRevealOverlay.tsx` and `fluidRevealGeometry.ts`, animate the fronts for 940 ms, overlap the light tail with the crest and blend the copper tail with the gated base clock. The opaque base retains the 470 ms cover, the layout and timeout guards, 32 ms settle and a 470 ms release. Reduced motion bypasses both preload and the effect.
- `verify-reveal-motion.mjs` samples edge positions at 120 Hz across five viewports and six synthetic route delays from 0 to 400 ms. The geometry passes the motion threshold throughout the sampled handoff. An additional comparison at 360×792 and 160 ms simulated layout delay found a ~208 ms stationary interval in the old geometry and none in the new one. This measures the animation model. It cannot detect dropped frames, OS compositor stalls or actual device latency. A longer wait can still hold the protective layer. Verify first launch and repeat onboarding on a physical Android handset.
- Passed 26 shared tests, mounted launch, preload, CTA, transaction, fallback and backdrop checks, history and QR checks, TypeScript and clean web-only build. Chromium verified rounded groups, no horizontal overflow and exercise edits at phone and desktop sizes in the full web suite. Rechecked Atlas and Pill navigation with motion on and off. Rollback source is `backup/pre-fluid-continuity-c8fbd87`. Applying a fresh preview OTA resets demo data once.

## 2027-01-01 · 00:22 ICT · Release checkpoint

- [Main e378079](https://github.com/0x23null/PhuSa/commit/e3780795a7f999c6fb16142efe1d529bf042f85c) includes the grouped list and handoff revision. Android/iOS exports, [Pages](https://github.com/0x23null/PhuSa/actions/runs/53007267871) and [EAS](https://github.com/0x23null/PhuSa/actions/runs/53007267911) passed. Compared deployed member and index JS/CSS to the clean build. Verified the preview manifests and both launch bundles, runtime 1.0.0, group e5114096-aba6-4bc7-a92e-5c6f6c5d8594, Android 52c69b5d and iOS 32ea9665.
- Verified the installed Expo stack router reuses the preloaded auth key on replace with fluid=1. A temporary canvas check sampled the actual SVG paths and transforms at 120 Hz across simulated 0–400 ms delays. No adjacent samples in the handoff showed fewer than 100 changed pixels at 360×792. Physical handset timing remains unmeasured.

## 2027-01-01 · 00:26 ICT · Assistant and sign-out checkpoint

- Keep the sole member sign-out action at the bottom of Profile on web and Expo. Remove the duplicate from Settings. Leave replay, demo reset and OTA controls intact.
- Work in progress on dot. The assistant class demo reads the local schedule, checks existing PT and class bookings, filters full and conflicting slots and requires a separate confirmation. The web prototype has a compact activity log, a moving text highlight and selectable class cards. Interaction references are Kokonut UI AI Reasoning and Prompt Kit Text Shimmer. Display only the schedule operations and their results. No LLM or external reservation service is involved.
- Next steps at this checkpoint are Expo UI integration, revalidation and regression tests on both platforms, then release verification. The latest verified release remains e378079.

## 2027-01-01 · 00:29 ICT · Assistant class demo integrated

- Try “Tìm lớp phù hợp cuối tuần”, then “Chỉ buổi tối”. Select Zumba, check the coach and remaining seats, confirm, and open “Xem lịch của tôi”. The first result favours the day without PT. The activity summary expands to show counts. Other prompts retain the short one-second status. Motion is a single text-only sweep per step, with static text under reduced motion and a native fallback while the font loads.
- Shared search and Vietnamese date, time and class filters live in apps/mobile/src/components/assistantClasses.ts. The timetable is the fixed demo week, with Saturday 02/01 treated as today and one hour reserved per PT booking. Both clients validate again on confirmation. Expo uses the existing booking state, web keeps changes in the current session until reload. The mock supports a limited set of phrases.
- Passed 27 Node tests, the launch, reveal, handoff, CTA, backdrop, history and QR checks, mobile TypeScript, Android and iOS exports, and an isolated web build. Temporary mounted React host checks passed the three activity labels, no automatic booking, double-tap guard and route to section 2. These adapters do not exercise native Skia drawing or measure handset performance. Browser regression and remote release checks follow.

## 2027-01-01 · 00:48 ICT · Assistant class release checkpoint

- [PR #9](https://github.com/0x23null/PhuSa/pull/9) merged dot `7487851` into main `feb0fcd`. Independently rechecked 27 Node groups, mobile TypeScript, production Vite build and the full Chromium web regression suite (including the assistant/class confirmation, profile, QR, feedback and admin paths) before merging.
- [Pages](https://github.com/0x23null/PhuSa/actions/runs/53011039213) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/53011039165) both succeeded. Preview runtime `1.0.0`; group `8812890d-bca7-4fbf-b519-a0e3f05b0085`, Android `0bb3a207`, iOS `ce5340b3`. Backup `backup/pre-assistant-classes-e378079` preserves prior preview Android `52c69b5d`. This remains a local interactive demo; device acceptance and frame-time remain unverified. New applied preview release intentionally resets demo data once.

## 2027-01-01 · 00:52 ICT · Training, Home and login

- Based on main `0ec8a6c`, including PR #9 and the assistant schedule picker. Supersedes the earlier sign-out placement. Settings now owns the only sign-out action on web and mobile. Keep the top of the Home pass inert, the avatar linked to Profile, and the weekly count and QR independently actionable. See AGENTS.md for the short-copy rule and the exact update prompt.
- Completion replaces the live session with Progress. Back returns to the originating screen. Stale native routes cannot start workouts and repeated confirmation cannot save twice. The minimized bar stays hidden in Assistant. Web stops the hidden timer and recomputes elapsed time from the start timestamp when the bar returns.
- Home uses the member's actual weekly goal. Above it, show a gold count, a flame and a brief lift and halo for the new surplus. Reduced motion keeps the static result. Shared logic and drawing live in `weeklyBonus.ts`. Web uses `src/screens/progress.js` and native uses `WeeklyBonusBadge.tsx`.
- Web training now mounts from `src/screens/workoutTab.js`. Editing updates one row, and the weekly chart reuses its buttons. Native training isolates input drafts, memoizes the exercise list and mounts sheets on demand. Total weight is calculated only for the summary. The toast subscription lives outside the member state so updates do not invalidate every screen.
- Login uses a single 672 px WebP rendered from `src/assistant.svg` on both platforms. Native waits for layout, focus and the local image load or error before signaling readiness. The launch and reveal timeouts remain in place. The introduction and chat keep their interactive mascot.
- Node 22 passed 29 tests, all mounted React checks, QR decoding, TypeScript and Expo exports for Android and iOS. The clean web-only build matched local output. Physical Android frame pacing is still unmeasured. Check cold login, entering Training and logging sets on the actual device. No native dependency or runtime change. The previous preview group is `8812890d-bca7-4fbf-b519-a0e3f05b0085`. Applying a new preview revision resets local demo data once.
- Full Chromium regression passed, including 5/5 to 6/5 and 7/5, both return paths, assistant visibility, session resumption, sign-out, reduced motion, row reuse, hourly selection, QR, feedback, admin and the assistant reservation flow.

## 2027-01-01 · 00:55 ICT · Release checkpoint

- [Code b2c3c50](https://github.com/0x23null/PhuSa/commit/b2c3c50dc4345424669c0e5a6eb456c3f9a44309) reached main. Both [Pages](https://github.com/0x23null/PhuSa/actions/runs/53011899365) and [EAS Update](https://github.com/0x23null/PhuSa/actions/runs/53011899428) succeeded. The index and member asset hashes in the Pages build log matched the clean local build. The published bundle includes the 41 KB login artwork.
- [Preview group dc6b3902](https://expo.dev/accounts/0x23null/projects/phusa/updates/dc6b3902-24f1-4832-a937-b3a4bcc847b2) uses runtime `1.0.0`. Settings shows Android `20074ac7` or iOS `3b72d9a4`. These IDs come from the publishing job. No installed handset was inspected.
- Additional local Chromium checks passed for tapping the introduction mascot, revealing the static login image and entering Home at 390×844, 320×568 with reduced motion, and 1366×768.

## 2027-01-01 · 01:05 ICT · Web demo reset shortcut

- Replace the desktop quick-demo toolbar's active-workout shortcut with **Reset** in `src/main.js`. It asks for confirmation, removes only the `phusa_demo_` member values and the current demo member's feedback receipts through `src/resetDemo.js`, and preserves the admin staff store, the navigation preference, other member feedback keys, and unrelated browser storage.
- Stop scoped route/workout timers, clear the minimized workout and internal route history, and reload without the route hash. The normal launch path shows onboarding again and reloads the booking/assistant state modules from their defaults. A one-shot session marker announces the result after reload; normal launches do not reset. No account or payment service is involved. Other already-open tabs retain their in-memory state until navigation/reload.
- Clean Vite build passed in a web-only archive of main `84486ac` with root dependencies. The focused Playwright/Chromium regression in `scripts/verify-web-reset.py` (1366×768, reduced motion) passed: cancel is inert, confirm resets scoped storage and returns to onboarding, the live workout pill disappears, the extra reservation is gone, default bookings remain, and UI status appears without console exceptions. Mobile source and deploy configuration are unchanged.

## 2027-01-01 · Web reset release checkpoint

- [PR #10](https://github.com/0x23null/PhuSa/pull/10) merged to main at `56fbb22` with user approval; [GitHub Pages](https://github.com/0x23null/PhuSa/actions/runs/53014981302) passed. Rollback: `backup/pre-web-reset-84486ac` points to the previous main. This web-only release did not trigger mobile OTA; Android remains `20074ac7`.
- Reset clears the member demo state and reloads without a hash. The ordinary web boot explicitly plays the app-open splash before onboarding. The local Chromium reset test passed with reduced motion; the full-motion launch was confirmed by source inspection.

## 2027-01-01 · 01:21 ICT · Cold start and asset readiness

- Synced main through `1c61635` and preserved the scoped web Reset shortcut. Updated the startup rules in AGENTS.md and docs/motion-guidelines.md.
- The shared `launchBatch.ts` counts successful tasks. Failed and pending work never advance the copper bar. A slow launch offers Continue after eight seconds. Failures also offer Retry (web reload, native failed jobs only). A normal tap or reduced motion can skip the choreography while preserving preparation.
- Web. The inline logo covers entry bundle loading. `src/animations/launchAssets.js` prepares the member screens, desktop admin bundle, local type and icon faces, pictures, QR codes, backgrounds and the first visible frame. Vite fingerprints the artwork and icon font. Initial route motion waits for the reveal. Removed the obsolete auth download and idle-only member import.
- Expo. Root layout starts `launchAssets.ts` alongside hydration and fonts. It retains five local ImageRefs, a Skia QR image and AI typeface, and exercises tab, fluid and wave worklets on the UI runtime. Consumers reuse these handles with static fallbacks. The 1.2 s handoff timers only cover missing layout callbacks. No native dependency, runtime, OTA checking or demo reset changes.
- Verified 30 Node tests, all five component verification scripts, QR decoding, Chromium demo and Reset suites, mobile typecheck, both Expo production exports, and a root-only clean archive build. Held Home and future payment image decoding independently. Checked rejection and slow continuation. Direct desktop admin reached 18/18 and opened staff management.
- Empty-cache Chromium on the clean build at 350,000 B/s and 95 ms latency reached 16/16 at 390×844 and 18/18 at 1366×768. The splash was gone by 3.33 s and 3.07 s respectively in one run. Eleven subsequent member routes requested only the favicon. These are observations, not device benchmarks.
- Follow-up on an installed preview. Record a new OTA launch and same-version relaunch on physical Android/iOS, then try the first workout, tab gestures, QR and AI. GPU shader compilation and OS memory eviction can still affect first use. Native tests substitute platform decoders and scheduling.

## 2027-01-01 · 01:23 ICT · Launch release checkpoint

- Main `ac8b3b8` passed [GitHub Pages](https://github.com/0x23null/PhuSa/actions/runs/53016021694) and [Mobile EAS Update](https://github.com/0x23null/PhuSa/actions/runs/53016021703). The [preview group](https://expo.dev/accounts/0x23null/projects/phusa/updates/2041683a-d267-4bf5-8b50-8d8871eb09d2) targets runtime 1.0.0. Android ID ends in `bf814f4e`, iOS in `77466d43`. Publication does not confirm installation on a device.
- The clean web-only archive and workspace builds matched. Both browser suites passed against the archive. Blocking the payment PNG request once stopped the meter at 15/16. Retry recovered Home with reduced motion. Two ordinary warm reloads including the logo took 1.05 and 1.14 s in local Chromium.

## 2027-01-01 · Progress caption parity (web)

- Compared the supplied Android and web screenshots of the weekly activity card. The web placed the week label and monthly summary next to one another at wide widths, while Android showed the month below. In `src/screens/activity.css`, stack and left-align both lines with a 6 px gap, without changing any labels, shared metrics, ring geometry, animation, or mobile files.
- Clean Vite build passed. Chromium checks at 320×568, 390×844, 1366×768 and 1440×1000 confirmed stacked captions, no overflow, the default 78% and three rings, 16 monthly sessions and 12 hours 40 minutes. Verified the resulting screenshot against the Android reference. Added a responsive layout assertion to `scripts/verify-web-demo.py` using untransformed DOM layout coordinates.
- Full Chromium demo regression passed, including the progress assertions during navigation at 390 px and 320 px.

## 2027-01-01 · Progress caption release checkpoint

- [PR #11](https://github.com/0x23null/PhuSa/pull/11) merged to main at `34a9b97` with user approval. [GitHub Pages](https://github.com/0x23null/PhuSa/actions/runs/53026030489) passed. Rollback is `backup/pre-progress-caption-7c0651b`. No mobile OTA was triggered; Android remains `bf814f4e`.

## 2027-01-01 · Web prototype disclosure

- Place the English label "UI prototype · No live backend" beneath the outer desktop presentation logo and inside the desktop screen index. Keep the existing logo position, device mockup, member/admin screens and mobile app unchanged. Only `src/main.js` and `src/index.css` changed. The preview label wraps beside the phone on narrow desktop screens and stays clear of the admin browser frame; it is hidden with the external presentation chrome on phone-width web.
- Clean Vite build passed. Chromium verified the label and index panel in both member and admin modes at 1440×1000, 1366×768, 768×1000, and 768×500, with no overlap with the device frame, brand or menu. At 390×844 and 320×568 the disclosure stays outside the simulated app and hidden. No native code or backend changes.

## 2027-01-01 · Web prototype disclosure release checkpoint

- [PR #12](https://github.com/0x23null/PhuSa/pull/12) merged to main at `2c95bd0` with user approval. [GitHub Pages](https://github.com/0x23null/PhuSa/actions/runs/53035112453) passed. Rollback: `backup/pre-prototype-notice-103d0ef`. No mobile OTA was triggered; Android remains `bf814f4e`.

## 2027-01-01 · 01:32 ICT · Admin implementation checkpoint

- Started from main `7c0651b`. Audited dashboard, directory, member profile, staff, schedule, QR and web bookings. The old directory linked every row to the same static member, and several dashboard, card and scan actions only changed text. This batch targets the desktop web admin. There is no Expo runtime change.
- Phase 1. Reused the existing routes and staff editor. Replaced the hard-coded dashboard and profile scripts in `src/screens/admin.js` with views in `src/screens/admin/`. Members now have stable IDs, search, status filtering, create/edit, freeze/resume, profile history and locker assignment. Added the locker route under Members and the Sales route for contracts, outstanding balances, receipts and products. Search, filter and scroll position are retained on profile return.
- Phase 2. `records.js` owns the local desk snapshot (`phusa_riverside_desk_v1`). Contract settlement extends membership or adds PT credits only on full payment. Sales debit inventory and create a receipt in one write. Invalid amounts, duplicate phone numbers, unavailable lockers and stale writes are rejected. QR and PT use member IDs. The staff reader is shared with the existing staff editor. Class capacity, cancellation and upcoming PT use the web member session in `bookingState.js`.
- Phase 3 in progress. Vite production build, six new domain tests and the existing Chromium demo suite passed. Visually checked the main routes at 1366×768. The QR selector needed a shorter layout. The first scoped Reset test caught an extra persistent profile key. Move that choice to session storage before shipping and rerun Reset. Next run full desk journeys in Chromium, including partial payment, locker return, PT completion, product sale and QR. Verify smaller desktop widths, rebuild from a root-only archive, push main and check Pages.
- Limits and handoff. The fixed business clock is 29 December 2026 at 18:02. Member-side bookings and class cancellation are session-only. Desk records stay in this browser and are separate from native storage. No live card reader, money transfer, notifications or backend. Replace the storage boundary with authenticated branch-scoped APIs, atomic mutations, server-side stock/locker/credit constraints, idempotent payment confirmation and an audit trail. Use server booking IDs and timestamps before syncing devices. Keep the member demo Reset scoped.

## 2027-01-01 · 05:31 ICT · Review branch resumed

- Review only on `codex/admin-cris`. Fetched main `3cdf0cb`. The local dot tracking ref initially showed `4d7dfe9` because this checkout tracks only main by default. Explicit refspec fetch and remote verification later confirmed dot at `3cdf0cb`. The restored workspace was clean at local `c35bf7c` with all earlier admin changes committed, including the session storage adjustment. Based the branch on origin/main and merged that local checkpoint, retaining both work-log entries, Reset, the progress caption and prototype disclosure.
- The earlier instruction to push main is superseded. Do not publish to main, Pages or Expo. Team lead owns rollback and release.
- Pending on this baseline: validate Reset, fix scanner and narrow desktop fit, finish attendance and staff permissions, verify linked desk transactions, modal focus and return paths. Run a clean build and regression tests and retain screenshots. Previous test results apply only to the earlier checkpoint. Browser-local simulation only.

## 2027-01-01 · 05:35 ICT · Admin workflow checkpoint

- Branch `codex/admin-cris`, sync checkpoint `6c77ae6`. Reset passed on the new baseline. The scanner controls have 54 px clearance at 1366×768 and 768×768, and 79 px at 1440×1000. Inspected the phone gate at 320×568 and the 768 px desktop screens in Chromium.
- Implemented role defaults and per-person grants in the existing staff editor, a tab-local preview with route denials, class rosters and attendance, and PT scheduling against shifts and conflicting appointments. Nine desk domain tests passed. The first Chromium journey passed member onboarding, partial and final receipts, lockers, inventory sale and dashboard totals. Fixed a test that read the hidden class dialog instead of the active PT validation message.
- Still verifying the remaining Chromium paths, dialog return focus, short/narrow layouts, clean build and full regressions. Permissions are a demo of UI access by domain. No real user identity or server-side authorization. Do not release this intermediate checkpoint.

## 2027-01-01 · 05:38 ICT · Admin QA checkpoint

- On `codex/admin-cris` after `f409fe0`, the full demo regression, Reset, desk workflows and responsive layout checks passed in local Chromium. The desk suite covered member creation, duplicate contact validation, 400,000đ partial and 2,000,000đ final receipt, locker release, inventory, POS, PT conflicts and completion, attendance reload, QR activation, and previewing revoked permissions.
- Added a multi-line POS basket, grouped SKU validation, receipt lines, visible focus restoration, attendance in profiles and a single desk snapshot after roll call. The desk suite exercises immediate PT completion after saving attendance. The last layout pass identified a stale stock error after correcting quantities. Cleared it on edit and adjusted tall-screen spacing.
- All 40 Node tests passed. Still pending on the clean candidate: full web regression, concurrent receipt edits, screenshot inspection and final push verification. Member bookings and cancellation remain in-memory for this demo. No native files changed.

## 2027-01-01 · 05:40 ICT · Visual review on codex/admin-cris

- Clean root-only build of `05f6851` passed, including the complete web demo, Reset, two-tab payment conflict, QR decoder, all five component verification scripts and the new desk/layout suites. Inspected the actual screenshots. At short viewport heights, the staff actions required scrolling, the 768 px overview extended 5 px below the frame and the product list ended just below the fold.
- Moved staff actions above the profile facts and compressed short-frame spacing. Re-measured the grants row 207 px above the frame bottom at 1366×768 and 99 px above at 768×768. Tightened the product list header and added assertions for the bottom edges of dashboard, products, QR controls and staff actions. Re-run the clean archive and recapture screenshots before the review handoff.

## 2027-01-01 · 05:42 ICT · Admin candidate ready for team review

- Code candidate [cffeefb](https://github.com/0x23null/PhuSa/commit/cffeefbdb23f4e3456cbb6fb8d12bd4cbc1a7053) is pushed to `codex/admin-cris`. Both main and dot were explicitly verified at `3cdf0cb`. No push to either, no merge to main, no release. Only documentation and review captures follow the candidate. The team lead owns rollback and promotion.
- [Review scenarios and eight browser captures](admin-review/README.md) cover the dashboard, scanner, debt, itemized sale, inventory, permissions, class attendance and phone gate. The two new Chromium scripts accept an output directory and generated 42 PNGs. Inspected the actual renders at 1440×1000, 1366×768, 768×768, 390×844 and 320×568. Verified modal focus, Escape, filtered return history, the accessible phone gate, QR controls and the bottom edges of the dashboard, inventory and staff actions.
- Final results on the candidate: root-only `git archive`, Node 22, `npm ci` and Vite production build passed without mobile dependencies. All 40 Node tests including ten desk tests, five component verification scripts, QR decoding, `verify-web-demo.py`, `verify-web-reset.py`, `verify-web-admin.py` and `verify-admin-layout.py` passed. The browser suites used the clean build. The two-tab test verified an open payment form becomes stale and reloads the correct balance after dismissal.
- Review scope: the web desk reuses staff and bookings. The shared web routing changes keep member identity stable within a tab, pass return context, and reflect admin class cancellations in local bookings. Reset, the activity caption, prototype disclosure, member tabs, splash and native project remain intact. No Expo change, build, OTA or physical device testing.
- Limits: the desk uses seeded IDs and a fixed business clock. Booking sets and class cancellations are page-session state. Admin records and grants use browser storage. Preview rights illustrate route and action visibility, not production authorization. Storage revisions catch stale edits but cannot guarantee atomic cross-client writes. The backend must enforce identity, booking capacity, stock, payments, attendance and role policy, and supply the real access-control and payment events described above.

## Admin review round 2 · codex/admin-cris · starting at 3ce5deb (code cffeefb)

- Fetched main and dot at 3cdf0cb. The review branch started clean. Captured the baseline and previous candidate in Chromium at 1440×1000, 1366×768, 768×768, 320 and 390 with normal and reduced motion.
- The comparison confirms the loss of the tall gym photograph, revenue plot, member ring and dedicated VietQR tile. Restore those with ledger-driven actions while preserving the tested routes, compact tablet layout and visible daily total.
- Pending work includes the contract lifecycle and legacy storage, CRM reminders, local reconciliation and PT commission estimates, followed by keyboard, visual and clean-build regression checks. Admin web only. No release or external integrations.

### Contract checkpoint · based on 3ce5deb

- Added Standard plans, new vs renewal terms, independent simulated signature and collection, upgrade confirmation (10,000 VND per remaining day including today), holds and transfer of the whole remaining card with PT credits. Receipt ownership stays with the buyer. The demo clock stays at 2026-12-29. Legacy paid orders are marked applied without replay.
- Desk and lifecycle tests passed 14/14. Vite built and the six existing admin browser scenarios passed during integration. The remaining work is the dashboard, reconciliation, CRM and a full final rerun including screenshots. No real signing, charging or notification delivery.

### Bento and ledger checkpoint · follows b9fd144

- Restored the tall Riverside gym photo, receipt sparkline, active-plan ring, VietQR review and striped hourly bars. Each KPI opens its source or desk action. New-member and active-card filters use member records. Front desk traffic starts at a simulated mid-shift snapshot including walk-ins, then updates with admissions.
- Added monthly and daily reporting in Kinh doanh, with cash, card and VietQR filters, transaction review, expense entry and one-time reconciliation. PT estimates count completed sessions only and do not post expenses. Earlier December receipts populate the chart in fresh contexts only.
- The first 1366 and 768 captures exposed a flex sizing issue on the shortcut arrows. Corrected it and inspected new captures. Vite build and 15 admin tests passed. Layout suite in progress. CRM reminders, browser coverage for the new paths and final evidence remain.

### CRM and workflow checkpoint · follows dd15a51

- Restored the primary profile's baseline workout history, measurements and goal. Added optional date of birth, a due-reminder filter and local previews tied to upcoming PT, card expiry or today's birthday. The profile stores a single copy per event. No messages are sent.
- 16 admin tests passed. New Chromium lifecycle tests passed on 768 and 1440 with reduced motion, and 1366 with normal motion. These cover focus after Escape, reports and commission changes, reminders, paid unsigned contracts, confirmation validation, renewal, transfer, scanner and reload. Inspected the rendered tablet forms and report. Pending final hardening, fresh build, complete test matrix and evidence.

### Review hardening · follows f41e924

- Existing HD-103 renews from Standard into Premium. Its paid renewal now keeps the active tier until 2 January, and a scheduled change cannot be upgraded or transferred twice. Active renewals in the picker stay on the same tier. Pending contracts are directly accessible in profiles. Linked receipts can reopen reconciliation.
- Added scheduled-tier and automatic-resume coverage. All 18 admin unit tests passed. Next step is verification from a clean archive of the code candidate.

### Visual correction after 52695df

- Clean install and Vite build, 48 Node tests, five component scripts, QR checks and all five Chromium suites passed. Screenshot inspection found that the expired-card shortcut still appeared selected for a transferred card. The temporary desk notice could also sit over the horizontal tablet navigation. Both were corrected. The next clean run must include the new assertions and transfer a five-session pack through the actual browser workflow.

## 2027-01-01 · 06:01 ICT · Round two ready for lead review

- Review branch `codex/admin-cris` contains code [9adcff9](https://github.com/0x23null/PhuSa/commit/9adcff93f6faf12cf0faf6b2e71ebba0f67eed43) and QA revision `3d5ce80`. The first tablet notice assertion measured the outer screen catalogue. It now compares the actual notice and navigation inside `#screen-viewport`. The corrected full lifecycle run passed at all three admin widths. No product code changed after the clean build.
- [Review walkthrough and captures](admin-review/README.md) compare main `3cdf0cb`, prior review `3ce5deb` and the revised bento. Reviewed the rendered dashboard, reports, QR controls, transaction and membership forms, permissions, POS, schedules, profile and phone views. Checked normal and reduced motion at 1440×1000, 1366×768, 768×768, 390×844 and 320×568. The two reduced-motion phone Home screenshots matched the previous candidate byte for byte.
- Node 22.24.0, fresh `git archive 9adcff9`, root-only `npm ci` and Vite production build passed. 48/48 Node tests passed, including 18 admin tests and revision coverage. All five component scripts and QR decoding passed. Chromium 156 passed web demo, Reset, existing admin workflows, admin layouts and the new lifecycle suite. This includes Enter/Escape, focus restoration, Back with filters, invalid amounts, conflicting tabs, pending signatures, PT commission, a five-credit transfer without changing receipts, denied donor QR and a single recipient entry after reload.
- The evidence bundle contains 30 comparison captures, 38 layout captures, four existing workflow captures and 39 lifecycle captures plus logs. Screenshots use browser viewports. This review did not change the member routes, splash, mobile app or navigation. No physical device checks, native export, Pages deployment, OTA, merge or release. Remote main and dot stayed at `3cdf0cb`. Rollback and promotion remain with the lead.
- Demo policies and amounts are documented in the walkthrough. The storage key is unchanged. Existing paid benefits are never replayed. Earlier December transactions are only seeded in new storage. The desk uses a fixed date and local browser records. Group enrolment remains separate from transferable PT credits. Reminders are local records. Commission is an estimate. Actual identity, legal signing, idempotent ledger and entitlement updates, settlement matching, notifications, payroll and access-control decisions require server integration.

## Admin release and Plan Task 1 · codex/plan-01-class-bento

- Lead-confirmed release: PR #13 merged to main at `dbe6d76`. Pages run [53052907218](https://github.com/0x23null/PhuSa/actions/runs/53052907218) succeeded. Independent review passed the clean build, 18 admin tests and all five Chromium suites, including inspection of actual screenshots. Verified rollback `backup/pre-admin-cris-3cdf0cb` and checkpoint `backup/post-cris-admin-dbe6d76`. No mobile changes or OTA. Android remains `bf814f4e`.
- Started `codex/plan-01-class-bento` from freshly fetched `origin/main` at `dbe6d76`. Only Task 1 is authorized. Replace the VietQR dashboard tile with an actionable group-class summary using the existing schedule and rosters, including cancellations, attendance, capacity, waitlist, empty states and a return path. Retain reconciliation in Kinh doanh, the other tiles, PT shortcut, grid, brand and all member, navigation, mobile, splash and notice behavior.
- Pending at this checkpoint: audit data and routes, implement and test the tile, verify finance and member regressions, build cleanly and inspect normal and reduced motion at 1440×1000, 1366×768 and 768×768. No chart work, shared transitions or release. Continue only on this review branch.

### Task 1 · Group-class tile checkpoint

- Confirmed main at dbe6d76cd74f87af96b9b5cdbf482555bacca053 and the existing review tip at 2bf17c6675a702f24edc5f6c7b282bd117afd81c. No pending changes on arrival. Left the earlier stash untouched.
- Replaced only the dashboard VietQR tile with “Lớp hôm nay”. The desk clock, shared schedule, in-memory enrolment and cancellation sets, roster and saved attendance drive the summary. A segment represents one seat. Waitlisted people do not occupy seats. Prefer a live or upcoming class. Keep the last cancelled option accessible for restoration when no later class remains. Fall back to the latest finished class or the weekly agenda on an empty day.
- The tile opens the exact existing roster under Lịch lớp & PT. Escape restores the slot, then “← Tổng quan” uses desk history and returns focus to the tile. The PT shortcut retains its original route. Reconciliation remains under Kinh doanh → Đối soát. Adjusted the lifecycle test to use that path and verify both pending and reconciled lists.
- Initial Chromium keyboard and layout checks passed at 768×768 with reduced motion, with an additional 1440×1000 inspection. Pending acceptance checks include cancellation and restoration, attendance, full and empty fixtures, member parity and the production test matrix. No member, native, chart, motion or deployment changes.

### Task 1 · Acceptance and regression results after ebff8c6

- From a clean archive of ebff8c61b34beae00a859c6c2d8d8f4450fd96d8, root-only npm ci and Vite build passed with Node 22.24.0. No mobile packages were installed in the clean archive. The normal checkout with both dependency sets passed all 51 Node tests, the five component scripts and QR decoding.
- New coverage in scripts/verify-admin-classes.mjs checks the shared timetable, live and finished class boundaries, cancellation fallbacks, empty days, booking and waitlist counts, and stale attendance. scripts/verify-web-classes.py exercises the built app at 1440×1000, 1366×768 and 768×768 under normal and reduced motion. All six runs passed. Enter opens the 18:30 Yoga phục hồi roster in Studio 1, Escape restores row focus and Back restores tile focus. Cancelling hides the seat count. Restoration returns it. Booking as a member changes 7/12 to 8/12. Saving one present and one absent updates the tile. Leaving the class removes the member from the booked and present counts. The separate PT shortcut still opens the ordinary schedule.
- Chromium 156 passed the five existing suites for web demo, reset, admin workflows, admin layout and lifecycle. The first revised finance assertion also counted a hidden dialog control. Scoped it to the visible results and verified the PT-502 row moves from pending into “Đã đối soát” via the sales filters. The class test also needed a Playwright locator syntax correction. No product changes were required after the clean build.
- Additional local Chromium fixtures varied the existing booking state in the development server response only. Verified a full room with no queue, a full room with four waiting, zero bookings and an empty day. The first three opened the corresponding roster. An empty day opened the weekly agenda. Each case returned to the tile. No fixture switches ship in the product.

### Task 1 · Review handoff

- [Chromium evidence and walkthrough](admin-review/class-bento/README.md) cover the dashboard, roster, attendance, cancellation and extra data variants. Product commit ebff8c6 and QA commit 341b203 are on the original review branch. This checkpoint adds documentation and captures only.
- Compared separate clean builds of dbe6d76 and ebff8c6. At all three admin sizes the tile rectangles were identical. With only the replacement tile masked, the reduced-motion dashboard PNGs were byte-identical. At 390×844 and 320×568 the admin gate and member Home PNGs matched byte for byte under both motion preferences. These are Chromium browser viewports.
- Limitations follow the existing demo. The clock is fixed. Enrolment and class cancellations are session sets, while attendance saves in local desk storage. The tile counts only current roster members. There is no live service, device test or native release. No changes to main or dot, merge, deployment, OTA, chart or transition work. Awaiting lead review.

## Task 1 release and Task 2 scope · codex/plan-02-segmented-chart

- Lead-confirmed release of [PR #14](https://github.com/0x23null/PhuSa/pull/14) at 9ecbb69aa578158946b99fb0b4df6720525f8273. [Pages 53056286775](https://github.com/0x23null/PhuSa/actions/runs/53056286775) passed. The live tile opened Yoga phục hồi with 7/12 booked. Independent checks passed Vite, 21 admin tests and six Chromium suites, with screenshot review. Verified rollback branch backup/pre-plan-01-dbe6d76. Android remains bf814f4e.
- Created this review branch from that exact fetched main. The previous checkout was clean and the old stash remains separate. Task 2 covers one segmented chart on Lịch lớp & PT. The weekly schedule has individual room counts but no way to compare booked seats by discipline or narrow the agenda by discipline. A compact breakdown inside Lớp nhóm can do both without another dashboard tile.
- Acceptance requires accurate proportions from the same roster and cancellations, explicit booking units, a keyboard-operable legend, click-through segments, a clear reset, zero and empty handling, normal and reduced motion, layout and member parity, clean build and full regression. No new data source, native change, shared transition, merge or deployment.

### Task 2 · Weekly class mix implementation

- Added one compact segmented ring inside the group agenda. The demo has one displayed week, 28/12/2026–03/01/2027. The starting total is 159 seat reservations across 19 sessions. Yoga combines both class formats (71), Zumba uses the actual class in the dance category (40), and Pilates accounts for 48. These are bookings across sessions, not unique members, attendance or PT credits.
- The shared roster supplies counts through groupClasses.js. Cancelled sessions contribute zero. The full Pilates class contributes its 12 confirmed seats and excludes the queue. bookingMix.js uses the total as the SVG path length and counts as stroke lengths. Seams sit on exact boundaries. Percentages are rounded only for display. A single positive group fills the ring and zero bookings leave a neutral track. A week with no scheduled classes uses the existing agenda empty state.
- A slice and its corresponding native legend button apply the same agenda filter. Enter or Space selects a discipline. Repeat or choose “Tất cả” to clear it. Availability controls switch back to their existing filters. The chart always describes the displayed week. Cancelled rows remain available for restoration. The legend exposes the counts and percentages without duplicate SVG tab stops. The chart has no motion.
- Checked the first Chromium renders and hit targets. Tightened the schedule header spacing on short viewports after the first 1366×768 capture clipped the last class of the demo day. The revised layout fits all six Monday and Tuesday rows at that size. Data tests, production interaction matrix and regression checks follow.

### Task 2 · Interaction review after 1115831

- The initial clean build passed the six existing browser suites, 53 Node tests, five component scripts and QR decoding. New production chart tests passed at 1440×1000, 1366×768, 768×768 and 1100×680 under both motion settings. Browser checks cover every arc midpoint, the SVG proportions and labels, repeat activation, filters, keyboard and focus, booking, waitlist, attendance, cancellation and restoration.
- Visual inspection caught a regression the initial focus assertions missed. At 768×768 the browser centred the focused row under the new chart, pushing the return button above the visible area after Escape. The dashboard shortcut now selects the roster’s own discipline on entry and uses nearest-edge scrolling. Added an assertion that both the focused row and return button fit on the three required admin sizes. Ordinary schedule entry and the PT shortcut still show all disciplines. Rebuild and repeat the matrix before handoff.

### Task 2 · Candidate verification and handoff

- The return-path fix and its assertion landed in a7f3da2c018b0f18705927de901795d3ae980df0 after the first QA checkpoint cf8ae53. [Review walkthrough and Chromium screenshots](admin-review/booking-mix/README.md) include the weekly view, keyboard filtering, cancellation, a single segment, zero bookings and an empty agenda.
- Clean git archive, Node 22.24.0, root-only npm ci and Vite production build passed. In the dependency-equipped checkout all 53 Node tests, five component scripts and QR decoding passed. All seven Chromium suites passed on the production build. They cover web demo, reset, admin workflows, layout, lifecycle, the Task 1 class shortcut and the new weekly mix.
- The new suite passed eight combinations of 1440×1000, 1366×768, 768×768 and 1100×680 with normal and reduced motion. Checks included exact dash lengths, pointer activation of each slice, keyboard toggles, visible focus, reset, queue isolation, cancellation to 152 bookings and restoration to 159. Adding a reservation changed the total to 160. Joining a full class queue and recording attendance left the total unchanged. Additional browser hit tests sampled all 159 seat midpoints at each size. All mapped to the expected disciplines. Temporary development fixtures also covered one nonzero discipline, zero with restoration, no sessions and a fourth discipline.
- Compared the current clean build with a separate build of main 9ecbb69. At 390×844 and 320×568, admin gate images matched byte for byte in both motion settings. Home matched under reduced motion at both sizes and under normal motion at 320. The normal-motion 390 capture had minor colour variance, at most 3/255 per channel. A fixed-clock repeat produced identical bounds for all 77 visible member elements at both widths. The compiled member and entry scripts matched after normalising generated asset hashes. No changes to member, dashboard, splash or mobile source.
- Scope and limits. The displayed demo week is fixed. Percentages are rounded independently and may not sum to exactly 100 after edits. Slices use unrounded counts. Session booking and cancellation state resets on reload. Evidence is from Chromium viewports, with no physical device, native build or live backend test. This review branch is ready for lead review. No Task 3 work, merge, deployment, main or dot push.

## Task 2 release and Task 3 scope · codex/plan-03-shared-elements

- Lead-confirmed [PR #15](https://github.com/0x23null/PhuSa/pull/15) merged at 04d20e647b5f1f33478cd89e66f0cd159a48a35c. [Pages 53066729940](https://github.com/0x23null/PhuSa/actions/runs/53066729940) succeeded. The live chart showed 159 reservations and filtering Pilates produced 48 bookings in five visible sessions. Independent verification passed Vite, 23 admin tests and seven Chromium suites, including four chart viewports with both motion settings. The lead reviewed 1440, 1366, 768, empty, zero and cancelled captures. Rollback backup/pre-plan-02-9ecbb69 verified. Android remains bf814f4e.
- Created this review branch from the exact fetched release after checking the clean checkout and existing stash. The router replaces the viewport and URL, keeps an internal return stack and guards lazy imports with a request ID. Current admin entry animates the whole route and staggers every tile. The class dialog also has a CSS rise. Shared transactions must own their motion without those competing entrances.
- Task 3 only. Start with the actual roster and its dashboard source. Audit other bento targets, reuse mounted elements, preserve history, focus and filters, test interruption, small viewports, reduced motion and unsupported browsers. Follow the timing guidance in docs/motion-guidelines.md. No changes to the chart, mobile, member motion, splash or backend. No release from this branch.

### Task 3 · First native transition checkpoint

- Added a same-document View Transition around the existing synchronous route commit after lazy loading. The normal route entrance and tile stagger are bypassed for bento links. The browser snapshots the real source and destination. The roster handoff independently tracks the class title and surface. Escape and the close button return to the agenda row. The row returns to the original tile, and browser Back can return directly with the dialog still open.
- Bento entries get a browser history step, in addition to the desk stack for focus and scroll. The transaction listener releases names, styles and interrupt handlers. Unsupported, inert, hidden, reduced-motion and offscreen cases use the mounted UI directly. Data, class chart, receipt handling, member routes and mobile source remain unchanged.
- Initial paused Chromium frames revealed text enlargement when the browser scaled the full card snapshot to dialog height. The revised surface uses natural-size content clipped to the interpolated geometry. Outgoing information clears before the incoming controls appear. The title travels independently. Inspected the initial open, dismissal and reverse path. Remaining work includes verifying all pairs, interruption and history, final frame review and clean regression.

### Task 3 · Route and interruption checkpoint

- First production build exercised all twelve bento buttons. The roster flow passed in Chromium at 1440×1000, 1366×768 and 768×768 with native motion, reduced motion and the browser API disabled. Measured the browser’s actual group keyframes against the outgoing and mounted surface and value bounds. Browser Back and Forward, touch, Escape, close, row reopening and focus returned correctly. The initial lifecycle suite assumed a synchronous DOM replacement and sampled the outgoing page. It now waits for the real member list before the unchanged 17 and 3 row assertions. The rerun passed.
- Short-screen interruption tests covered successive clicks before capture, repeated touch and Escape, nested member search, resize across the inert member gate, alternate navigation, input and dashboard scroll restoration. Preserve the originating desk entry across an internal profile Back and keep the last directory context in memory for Forward. A different roster cannot lend its title to the original class. Repeat the clean matrix after hardening.

### Task 3 · Review candidate and verification

- Tested product and regression commit `aebff7d00a67ba9cf2a44533ea3592c5a7e7f548` from a clean archive with root npm ci and a Vite production build. [Motion review, video, stills and native geometry traces](admin-review/desk-motion/README.md) document all twelve dashboard actions. The primary acceptance path is the class card to the matching live roster and back, including dismissal to the agenda row. The other actions use their existing filter, scanner, tab, heading or summary. Nothing in the class chart, business data, member screens, splash or Android source changed.
- Used the large-motion guidance in docs/motion-guidelines.md. The panel and class title or metric travel for 410 ms on open and 340 ms on return. No artificial route delay. Reviewed the class and reconciliation paths using Chromium timeline samples at 20 ms intervals with editorial holds. The title stays distinct as roster controls appear. Native return geometry matched the starting class tile at all three desktop sizes. Final keyframe coordinates and sizes differed from measured destinations by at most 0.5 CSS px. Touch press feedback can briefly shrink the outgoing button before capture.
- Passed 53 Node tests, mounted component checks, QR decode at 1× and 2× and eight Chromium suites covering layout, admin, lifecycle, classes, booking mix, demo, reset and desk motion. The new suite covers the roster at 1440×1000, 1366×768 and 768×768 in normal, reduced and API-disabled modes. At 1366 it also covers all twelve controls, competing navigation, repeated touch, keyboard, Escape, focus, Back and Forward, filtered profile return, scroll, resize through the mobile gate and interruption cleanup.
- Compared member web against 04d20e6 at 390×844 and 320×568. Gate captures matched in both modes and reduced-motion Home matched exactly. With a controlled clock in normal motion, all 77 measured Home elements matched bounds at both sizes. Maximum channel differences were 3/255 at 390 and zero at 320. This was Chromium web emulation. Physical FPS, native devices and other browser engines remain unmeasured. Offscreen destinations such as PT on a narrow screen take the direct route. Review branch only, no deployment or Task 4 work.

### Task 3 release and Task 4 provenance checkpoint

- Lead-confirmed [PR #16](https://github.com/0x23null/PhuSa/pull/16) merged at 47fd41c375c201759e879e53bc4f19cc09a761bd. [Pages 53070371587](https://github.com/0x23null/PhuSa/actions/runs/53070371587) succeeded. Independent clean Vite build, 23 admin tests and eight Chromium suites passed, including all 12 paired actions, roster at 1440/1366/768 with normal motion, reduced motion and fallback, rapid input, resize, Back/Forward, focus and motion frame review. Live Lớp hôm nay opened Yoga phục hồi with seven booked. Escape focused the agenda row and Tổng quan restored focus to the original tile. Rollback backup/pre-plan-03-04d20e6 verified. Android remains bf814f4e.
- Verified fetched main at that SHA before branching to codex/plan-04-exercise-catalog. Read the official README, ATTRIBUTION.md, NOTICE, LICENSE, LICENSE-CODE and data/exercises.json from [MoveKit Exercise Database v1.0.20261230](https://github.com/movekit-dev/exercise-database/tree/4f85cbb631366b5903dcb00604d4ead34a2f7eec). The 850-record JSON has SHA-256 e739688e7fa3f35d142758f3d39d0d1ae6f36259f7b143c23fe8938011c1a21a. Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Use an allowlisted subset with Phù Sa translations and aliases. No upstream MIT scripts, preview files, media or paid cues. No runtime fetch.
- Audit found separate hard-coded lists, a web editor that starts from the first preset on reopen and a mobile save-and-start path that can reuse the previous render's routine. Preserve the active snapshot, logged sets and existing history IDs. Verify offline search, combined filters, detail, add, edit, removal, persistence and reset in the existing flow. Task 4 only, review branch only.

### Task 4 · Shared data checkpoint

- Curated 36 repetition-based entries covering 11 primary muscle labels and seven movement patterns from the pinned 850-row source. The shared local catalog supplies Vietnamese labels, multi-word accent-insensitive search, original English aliases, combined primary muscle and equipment filters and matching for older name-only web saves. Retained the existing Expo routine IDs. See [attribution and selection](exercise-catalog.md). New entries will use editable demo targets with no assumed load.

### Task 4 · Web integration checkpoint

- Replaced the inline picker and editor script with mounted modules. The original AI template logic moved with the editor. The sheet uses the existing motion controller, a result count, keyboard focus containment, Escape, scroll restoration, combined filters and a local credit view. Select a row to review metadata and set targets. Existing entries remain inspectable and cannot be added twice.
- Store edited routines within phusa_demo_plan so the current reset policy still owns the whole draft library. Accept older single-plan saves and preserve exercise IDs when building a session. Save and resume uses the current snapshot if one exists. Initial Chromium smoke passed adding RDL and starting at 320 and 390. Refined the short sheet and touch focus after inspecting the captures. Full validation pending.

### Task 4 · Expo integration and interaction checkpoint

- The Expo editor uses the same 36 entries plus the existing local timed plank. It keeps the native bottom sheet, adds searchable details, combined filters, editable sets/reps/kg and explicit empty state, and separates the selected saved plan from an active session. The provider accepts the just-saved plan for immediate start and resumes an existing workout without discarding progress. The existing storage revision and native dependencies are unchanged.
- Chromium exposed two issues. Vietnamese accent folding conflated “tạ đơn” and “tạ đòn” during duplicate detection. Matching now uses stable IDs or accent-preserving legacy names, with folding limited to search. The minimized workout bar intercepted the save button on a 320 px screen. Both platforms now hide it inside this editor and expose save-and-resume. A new catalog exercise no longer invents a previous set from its target.
- All six initial web flows passed at 320, 390 and 1366 with both motion preferences. A mounted React host exercised the real editor and provider, including adding RDL, changing the target, immediately starting the saved routine, deleting the exercise from the next routine, resuming a minimized session and saving its original volume. The first mobile typecheck caught a ScrollView instance type mismatch. Corrected it and verified typecheck and offline Expo Android export. Repeat on the final tree.

### Task 4 · Review of history and the Home shortcut

- The first clean build passed 58 Node checks with source parity enabled, all nine browser suites, mounted QA, QR, mobile typecheck and Android export. With a fixed member identity the 38 admin and gate screenshots matched a clean 47fd41c build pixel for pixel.
- Frame review exposed a single-exercise workout offering itself as the next exercise. Hide that shortcut at the end of the list and hide switching for a single item. Home was reading only the legacy exercise-array key. Use the ongoing snapshot, then the saved routine, then legacy metadata. Added a browser case covering a pre-catalog name-only routine, actual previous set, progress, both history entries and switching saved routines. Repeat the web matrix.

### Task 4 · Final verification and review handoff

- Product and test commit `c8b405269b0a1f0c5714afd12f416d0d464d8dc8` passed a clean Node 22 root-only npm ci and Vite build. The [catalog review](exercise-catalog.md) includes source links and Chromium captures. Only documentation and screenshots follow that tested commit.
- 58 Node tests passed with MOVEKIT_JSON set, including exact field parity against the pinned 850-row file. All five mounted QA scripts and QR decode checks passed. All nine Chromium suites passed on the clean preview, covering catalog, demo, reset, admin layout, admin operations, lifecycle, classes, booking mix and desk motion. Six catalog runs covered normal and reduced motion at 320×568, 390×844 and 1366×768. An additional legacy case verified Home, progress and both old and new workout history. Inspected all 36 add forms at each size with no horizontal overflow.
- Compared clean release and candidate captures with the same demo profile. All 38 images matched pixel for pixel across admin 1440×1000, 1366×768, 768×768 and the 390/320 gate. Admin code, chart, assistant, splash and liquid navigation are untouched.
- A separate clean mobile npm ci, typecheck and offline Android Expo export passed. The Hermes bundle includes localized text, MoveKit credit and CC BY 4.0. No preview endpoint is included. The runtime remains appVersion 1.0.0 with unchanged native dependencies and configuration. No OTA, APK, deployment or physical device test. Device keyboard behavior, physical FPS and installation remain unverified. The web flow runs offline after the app loads. Active-session edits prepare the next plan and leave the live log intact.
- Review only on codex/plan-04-exercise-catalog. No main or dot push, no Task 5.

### Task 4 release and Task 5 handoff

- Lead-confirmed [PR #17](https://github.com/0x23null/PhuSa/pull/17) merged at f59db6e6517d23cc7502d44b672326f020e47323. [Pages 53073863134](https://github.com/0x23null/PhuSa/actions/runs/53073863134) and [EAS preview 53073863105](https://github.com/0x23null/PhuSa/actions/runs/53073863105) succeeded. Runtime 1.0.0, group 4b459f37-743f-4b61-b2ae-cd0fa72c0376, Android 01a2cf04-1076-74e6-ba4a-c9b1658110f9, iOS 01a2cf04-1076-7843-8211-2706c74d462f. Rollback backup/pre-plan-04-47fd41c.
- Dot independently verified the pinned MoveKit checksum, 36 records and licenses, clean build, 27 admin/catalog data tests, five provenance checks, nine Chromium suites, mounted native editor/provider/launch/fluid/onboarding checks, 26 mobile logic tests, typecheck and Android export. Live web exposed 36 exercises and a Goblet search added a real draft item which was then removed.
- Clean checkout verified against fetched main above. Task 5 starts on codex/plan-05-staff-workspaces. Next audit the staff directory, preview access, metrics, operational stores and Expo auth and routes. Implement local role selection and four scoped workspaces on Expo and web, then test access denials, assignments, agreements, state isolation and reset, keyboard, motion, screen sizes and native export. No product changes or tests yet in this checkpoint. Continue on this review branch only. No production push, update or deploy.

### Task 5 · Shared desk checkpoint from 8f0c6ac

- Fetched and verified origin/main f59db6e and existing review checkpoint 8f0c6ac. The prior local branch was clean and remains untouched. The lead identifies Android preview as 658110f9 on runtime 1.0.0. No release action here.
- Audited the directory, grants, preview, metrics, member contracts, scanner, locker, sessions, classes, Expo launch guard and settings. Moved platform-independent desk logic under apps/mobile/src/staff so Metro and Vite can use the same records and mutations. Existing web imports re-export the shared code. No package or native changes.
- Added scoped identity and class coverage tests. ID 5 is assigned to both Tuesday Yoga sessions, on shift at 18:02, outside declared hours at 07:00 and within hours at 18:30. No assignment or hours changed. 28 initial admin and staff checks passed.
- Next implement role workflows, native and browser presentation, isolated persistence, revision cleanup, mounted and browser coverage. Billing requires an explicit stored grant. No edits to default reception rights.

### Task 5 · Guard desk mutations by staff role, grant, revision and assignment

- Following 56766c4, implemented shift actions with the shared desk transaction validator. Six staff tests passed including scoped access, duplicate completion, attendance, credit changes, stale writes, manager-only renewal, settlement and revocation of the persisted Sale grant. The built-in operator is separate from editable staff. The explicit Sale provisioning action adds a dedicated staff record, never a grant to reception.
- Pending shared view model, native and web surfaces, storage isolation and full QA. No release.

### Task 5 · Render scoped staff workspace on mobile web

- Following 6a25461, added the shared screen controller, web demo route, Settings entry and web desk integration. Smoke checked the selector, manager, PT and both Yoga assignments in Chromium. Nine data tests passed.
- Next on this branch: mount in Expo with isolated storage, verify persistence and revision reset, run responsive action tests and all regressions. No release.

### Task 5 · Connect Expo staff screens and isolate local operations

- After 269753d, mounted native controls via Settings → Ca làm việc. Expo uses the same controller, schedule and grants with a separate AsyncStorage envelope. The member profile and bookings are read only. The existing preview revision policy now includes that envelope. No package, runtime, launch gate or navigation redesign.
- Expo typecheck and eight revision tests passed. Next verify mounted actions, web desk sharing, screenshots, clean build, Android export and full regression on this branch.

### Task 5 · Test mounted and browser staff actions and close revoked routes

- After 46eb5a0 the mounted Expo test exercised the five roles, staff storage re-open, one reset, hardware back, save failure, notes and attendance with mocked platform controls. All 11 staff logic tests passed. The first browser pass on 320×568 succeeded. At 390×844 a live revocation removed client data but left an extra back step. The controller now discards that stack and guards partially revoked reception views. A tapped free locker is preselected and PT rows show remaining credits.
- Next rerun Chromium from a clean build including both motion settings, inspect evidence, complete regression, typecheck and offline export. No physical-device claims or deployment.

### Task 5 · Document staff review paths and browser evidence

- Product and executable tests at 6280ae52cca91c4a38ca25622aeeceaed40a2b4b passed a clean archived root npm ci and Vite build, 70 Node tests including 11 staff cases and pinned MoveKit verification, all six mounted and native QA scripts, demo QR decode, mobile typecheck and offline Android Metro export. Bundle entry-38a328a59a91f9ec801b34d571619d48.hbc. No dependencies added to the project.
- [Review guide and images](staff-workspaces.md) include both the web demo and a temporary React Native Web 0.21.2 browser host for the actual Expo screen with mocked platform services. Both passed 320×568 and 390×844 in normal and reduced motion. Desktop attendance and staff revocation reflected in the open web staff screen. The previously failing return after revocation now passes. Inspected the role, action, denial and admin captures. No device acceptance.
- Prior web regression runs still in progress. Await final results before acceptance. Review branch only.

### Task 5 · Record completed Task 5 regression and live permission checks

- Review candidate on codex/plan-05-staff-workspaces. Tested product and scripts at 6280ae52cca91c4a38ca25622aeeceaed40a2b4b, based on f59db6e via the existing 8f0c6ac handoff. Only documentation and actual browser images follow the tested commit.
- All nine prior Chromium suites passed on the clean build (admin layout, web admin, booking mix, catalog, classes, demo, desk motion, lifecycle, reset). The new web staff suite passed four size and motion combinations with 94 screenshots. Admin coverage included 768×768, 1366×768 and 1440×1000. The additional native browser host produced 52 images. See [review steps, evidence and boundaries](staff-workspaces.md).
- Extra checks through the desktop UI verified ID 5 after rename, suspension and reactivation, removal of the Sale grant during collection, denial in a restricted desktop preview and the Tuesday evening cancellation after resizing to mobile. The morning assignment remains outside declared hours. No substitution or shift edit was made.
- Reports and settlements use demo values. Local stores do not sync across devices. Real authorization, payroll, payment processing, device FPS and physical Android visual or keyboard checks remain outside this evidence. No main or dot push, merge, OTA, or deployment. Lead review is next.

### Sealed milestone · All five user-plan tasks accepted and released

| PR | Released scope | Main commit |
| --- | --- | --- |
| #14 | Actionable class bento | 9ecbb69aa578158946b99fb0b4df6720525f8273 |
| #15 | Segmented booking chart | 04d20e647b5f1f33478cd89e66f0cd159a48a35c |
| #16 | Shared element transitions | 47fd41c375c201759e879e53bc4f19cc09a761bd |
| #17 | Exercise catalog and workout editor | f59db6e6517d23cc7502d44b672326f020e47323 |
| #18 | Staff workspaces | 86e9b1477939576970a2c2abdd7ae9704b70960a |

- Lead accepted candidate 3ce912184c5157c66ae0d3f564973ed60a3bc803 with tested code 6280ae52cca91c4a38ca25622aeeceaed40a2b4b. [Pages 53086613246](https://github.com/0x23null/PhuSa/actions/runs/53086613246) succeeded. [EAS preview 53086613221](https://github.com/0x23null/PhuSa/actions/runs/53086613221) succeeded at 11:12 ICT. Runtime 1.0.0, group e9164838-8c28-4ec9-9588-7491f5c5710e, Android 01a2cf72-8cc4-7fb9-93dd-dd1b2f310c70 (2f310c70), iOS 01a2cf72-8cc4-7f37-a7fd-d293a79cf80f.
- Independent lead verification covered the exact merged tree, Vite, 68 Node checks plus exact MoveKit provenance, six mounted native QA scripts including staff, ten Chromium suites, eight QR decodes and two clipping checks, mobile typecheck, offline Android export and actual role and desktop captures. Live #staff-workspace showed 6/9 on shift for the manager. Switching to coach 5 showed both assigned Yoga rosters and the morning warning. No physical device or FPS sign-off. Authorization, payment and payroll remain simulations.
- Verified protected recovery points on origin. Preserve backup/pre-plan-05-f59db6e at f59db6e6517d23cc7502d44b672326f020e47323 and the immutable backup/post-user-plan-86e9b14 at 86e9b1477939576970a2c2abdd7ae9704b70960a. Never move or overwrite either. The latter seals the five-task release baseline.

### Dot experiment · Read-only workout history

- Verified a clean tree, fetched main and dot, confirmed ancestry and exact old dot 3cdf0cb. A normal push fast-forwarded dot to the sealed 86e9b14. Started codex/dot-assistant-history at that exact point.
- Documentation checkpoint only. Next audit saved sets, canonical IDs, legacy records and both assistant screens. Replace only the canned load suggestion. Review branch only, no merge, deployment or OTA.

### Dot assistant · Resolve completed sets by catalog identity and preserve finish metadata

- After 2532654, audited web completed sessions and Expo AppStateContext. The web store retained done flags but only a relative date. Expo retained a final-set summary and a session timestamp in its ID. Existing finish paths now keep a completion timestamp and Expo also retains the canonical ID, unit and logged sets. No migration or assistant write.
- Added the shared read-only resolver and six passing logic tests plus the existing web history check. Static routine targets and demo sample summaries are excluded from personal records. Old undated web saves show an unknown date. Next integrate quick questions, verify both UIs and run full regression.

### Dot assistant · Connect both assistant composers and exercise clarification chips

- Integrated the same question, context lookup and exercise choices in assistantHub.js and assistant-hub.tsx. The current exercise supplies identity only. Other assistant prompts and the borderless thinking timer are unchanged. The assistant never writes training data.
- Preliminary typecheck, Vite build, 76 Node checks and six native QA scripts passed. The mounted provider test now finishes real sets, keeps an active workout isolated and checks the same answer after remount. The initial 320 px Chromium run verified actual finish, keyboard submit, no-log response and clarification. Next finish edge cases, rerun all suites on an exact candidate and inspect evidence.

### Dot assistant · Disambiguate equipment and prefer dated workout completions

- After f6aa69b, clarified bare ambiguous searches, added indexed legacy matching, excluded marked incomplete sessions and prioritized dated records. Retained source order on ties. The old Expo session timestamp takes precedence over the former demo date label. Eight focused tests and typecheck passed.
- Next run a clean archived build, all prior Chromium suites, the new assistant matrix, full Node and mounted QA, QR checks and offline Android export against this candidate.

### Dot assistant · Keep the assistant send control within a narrow composer

- Browser inspection of the actual Expo screen in a temporary React Native Web host found that the input's default intrinsic minimum put Send at x=321 at 320 px width. A single native-only minWidth rule keeps the existing button at x=255–297. Verified the new geometry. The production Vite composer already uses min-width 0.
- 1e9eb66293af3b5f323f8cda965a9bc48a45b0aa passed 78 Node tests, six mounted scripts, QR, typecheck and offline export. A first run of the pre-existing mounted staff script checked its 25 ms loading state too early. The unchanged full rerun passed. Recheck native on this fix and compare the clean web artifact byte for byte with the artifact undergoing Chromium regression.

### Dot assistant · Resume acceptance on codex/dot-assistant-history

- Resumed exact 93ef173cc8e415087ea79955814ec30c5a00dcd3. Fetched main, dot and backup/post-user-plan-86e9b14 at 86e9b1477939576970a2c2abdd7ae9704b70960a. The sealed release is already recorded. No release or protected ref changes.
- The unaccented Vietnamese press query now offers flat barbell, flat dumbbell and incline dumbbell. Explicit tạ đơn keeps the two dumbbell angles. Only query resolution changed. Stored legacy identity remains accent-sensitive. Added paired 62/24/18 kg fixture checks and touch coverage for both queries on the narrow Vite demo.
- New Expo completions use the same local calendar formatter and completion timestamp as the answer. Kept the existing Hôm nay label, duration, older records and seed data. Added a mounted provider assertion for both dates.
- Mounted staff QA now waits up to three seconds for the requested denial or the loaded picker without a stale denial, including remount. No product staff changes. Nine resolver cases and focused mounted provider and staff runs passed. Remaining checks include the expanded Chromium fixture, React Native Web host geometry and actions, and the complete candidate matrix.

### Dot assistant · Prove the actual controls

- On f4dd42409a47e62323a8062f001bf2a8d6408bd8 the temporary React Native Web 0.22 host passed 10 consecutive turns each at 320 × 568 and 390 × 844. The actual Expo assistant screen used its TextInput, Pressable, ScrollViews, local fonts, thinking component with text fallback, timer and answer resolver. The host supplied fixture state, web SVG and gradient adapters, zero safe area and stand-ins for platform, motion, sheet and unrelated chart/class primitives. No runtime dependency was added.
- The 42 px Send control occupied x=255–297 in a bar spanning 16–304 at 320, and x=325–367 inside 16–374 at 390. Checked containment during typing, thinking and answers. Tap and Enter each cleared the field and produced exactly one turn. Both prompts clarified without a load. Selecting every offered chip yielded 24/18 kg and 62/24/18 kg respectively. Browser geometry does not establish physical keyboard, Android or iOS behavior, Skia animation or device frame rate.
- Preliminary Vite build, 79 Node tests including pinned source verification, six mounted scripts, QR and typecheck passed. Also added a persistent mounted Expo check that hydrates the press fixture into the actual provider and presses all five choices, asserting no new writes. It passed. The exact candidate matrix and evidence follow separately.

### Dot assistant · Review candidate and evidence

- Branch `codex/dot-assistant-history`. Exact product and test checkpoint `4e6d4fa393a1c3fda300c8ddcda37af1f547460f`. This child only records evidence. The Vite assistant suite passed all eight viewport and motion flows on the same web code, including the real 57.5 kg × 7 completion, no log, ignored targets, unfinished session and the paired touch fixtures.
- Browser captures from the unchanged screens show the Expo host at [320](assistant-history/rnw-320-thinking-2.png) and [390](assistant-history/rnw-390-thinking-2.png) during thinking, the incline choice after horizontal scrolling at [320](assistant-history/rnw-320-chip-18.png) and [390](assistant-history/rnw-390-chip-18.png), and the selected result on [Expo host 320](assistant-history/rnw-320-result-18.png), [Expo host 390](assistant-history/rnw-390-result-18.png), [Vite 320](assistant-history/web-320-result-18.png) and [Vite 390](assistant-history/web-390-result-18.png).
- Verify the evidence commit itself from a fresh archive using Node 22, a root-only Vite build, all 11 Chromium scripts, pinned MOVEKIT_JSON and all Node tests, six mounted scripts, QR decoding and clipping, mobile typecheck, offline Android export and the separate RN Web host. The accompanying QA bundle identifies that exact HEAD and contains per-suite results and fresh screenshots. Review only. No merge, deployment, runtime change or release claim.

### Dot assistant · Bound the remaining staff action waits

- Archived checkpoint `60449a4e58dece272a18856d21c3b87a37874a9a` on `codex/dot-assistant-history` passed a clean Node 22 root-only Vite build, 11 Chromium suites including eight assistant flows, 79 data cases with the pinned source, six mounted scripts, 8 QR decodes and 2 clipping checks, mobile typecheck, offline Android export and both RN Web sizes.
- An extra latency diagnostic exposed a second fixed wait after the initial denial. Delaying every mock storage read by 150 ms allowed the picker to appear but the expired-staff action had not committed within 25 ms. The test now observes a React commit or exit after each action and waits specifically for the current query's denial or a ready picker on mount. All waits are bounded at three seconds. Every assertion remains in place. Both normal and delayed storage passed. Only the staff harness and this log changed after the archived checkpoint.
- Final review gate is a fresh run of that matrix plus the delayed-storage diagnostic on this commit. The separate QA archive names the exact tested commit in HEAD.txt and checks.txt. This is a read-only local demo lookup. No device measurements, live service or training recommendation.

### PR #19 release and visit density review checkpoint

- Lead confirmed PR #19 merged to main at `39e032626bc352f6b95b910ce9976bd12d559020` with the exact tested tree of `d5261274aba9c0fbb66629681b290c8e1063b0e4`. Pages 53102458192 and EAS preview 53102458193 succeeded. Published at 13:47 ICT on runtime 1.0.0, group 436d98da-80a7-4b51-a18c-0c52b64730a2, Android 01a2d000-d9f8-76c7-b9fc-a942b24c338a, iOS 01a2d000-d9f8-7667-99d6-7ac64b439978.
- Lead independently verified clean Vite, 79 Node cases including pinned provenance and progress, 11 Chromium suites with 72 passes and 292 captures, six mounted scripts plus the 150 ms read diagnostic, eight QR decodes and two clipping checks, typecheck and 5.2 MB offline Android export. Also observed the RN Web host and deployed quick lookup, three choices and no log. No physical Android verification.
- Verified ancestry and fast-forwarded dot from `86e9b1477939576970a2c2abdd7ae9704b70960a` to the accepted merge with a normal push. Both backup/post-user-plan-86e9b14 and backup/pre-dot-assistant-86e9b14 remain at the former hash. Created `codex/dot-visit-density` from the accepted merge. Older stash preserved.
- Next review only covers published demo hours and sample entry counts on member screens and in the assistant. Audit both clients, share the offline data, test normal and explicit holiday queries, uncertainty, isolation and rendering. No deployment or merge.

### Visit density · Shared samples and first checks

- Starting at `f590fc1f6e74ad015885c049167b1146369c74c1`, audited the Home bars, weekly schedule sheet, assistant quick card, questions and notifications in both clients. The Home HTML, workout controller, native demo data, two mini charts, replies and a saved notification had independent values or unsupported conclusions. The admin shift estimate is separate and untouched.
- Added offline visitDensity.ts with published normal and January 1 demo hours, discrete sample entries and exact ratios to the largest sample. The member charts retain their existing roles and styling. Linked the quick cards, notices and regular hours to the shared data. Refreshed published copy on hydration of the two existing Expo notices while preserving read state. No new storage or dependencies.
- assistantVisits.ts handles explicit holiday dates, quiet and peak samples, time windows and unmeasured current headcounts or equipment queues. No device clock or live data. The ordinary chart always represents the regular demo schedule. Seven focused Node groups, mounted launch/Home/workout selections, Vite build and mobile typecheck passed. Next check real interactions, narrow layout, wording edge cases and the full archived matrix.

### Visit density · Interaction coverage and narrow screens

- Follow-up to `d0c1dfd984baa5631f8c4aebcbd6dacf2eec87df`. The first 320 px review exposed truncation of the notice list's published hours. Split the two schedules across lines with a short heading. The ordinary quick card now labels its day, and the mini chart measures its available width. A holiday result links to the hours notice. The ordinary chart remains explicitly marked as normal-day sample data.
- The targeted browser matrix passed at 320 × 568, 390 × 844 and 1366 × 768 in normal and reduced motion. It checks each Home and sheet bar against the sample peak, touch or keyboard selection, the two notice schedules, quick card, real thinking and input flow, holiday cutoffs, unmeasured data and unchanged demo storage across chat reset. The mounted Expo provider passed saved-notice migration, actual quick card presses, typed questions, expiry, history and no writes. An external React Native Web host also exercised the actual Expo screen and chart component with browser SVG adapters for Skia.
- Tightened date and time parsing, separated the two unmeasured answers and added the number of qualifying samples to ranked results. Seven focused data groups passed. Next run the final archived build, twelve Chromium suites including the new targeted script, full data and mounted checks, typecheck, QR and offline export. No physical device or FPS claims.

### Visit density · Candidate evidence and review boundary

- Exact clean implementation `3925392d5964c1c3179365b0a9e425ff614a2baa` on `codex/dot-visit-density` passed a fresh Node 22 root-only Vite build, 86 Node cases (79 prior, seven new, including actual pinned MoveKit metadata), all 12 Chromium scripts, six mounted scripts, the extra 150 ms storage diagnostic, eight QR decodes and two rounded-ticket checks, mobile typecheck and offline Android export. The old lookup suite retained all eight viewport and motion flows. The new suite passed 320 × 568, 390 × 844 and 1366 × 768 in both motion modes.
- The normal sample's smallest of five counts is 15 entries at 20:30. January 1, 2027 keeps 12:00, 16:00 and 18:00 only. Its minimum is 16 entries at 12:00. There is no later point after 18:00 before closing at 19:00. No interpolation, headcounts, queue estimates or guarantees. Charts show the ordinary sample. Dates and clock forms are parsed locally with bounded vocabulary. Other calendars and ambiguous times require clarification. Bare class refinements stay with class search.
- Reviewed [Home and desktop shell](visit-density/web-1366-home.png), [schedule](visit-density/web-390-sheet.png), [posted hours](visit-density/web-320-hours.png), [normal and holiday](visit-density/web-320-quiet.png), [after 18:00](visit-density/web-390-holiday.png) and [unmeasured quantities](visit-density/web-320-unmeasured.png). The first desktop capture script centered every scrollable ancestor, shifting the outer canvas by 55 px. The evidence commit changes only QA and documentation. It centers the inner scroll area alone, asserts full frame bounds and includes the corrected capture.
- The [Expo card](visit-density/rnw-320-card.png) and [Expo thread](visit-density/rnw-390-chat.png) were exercised in a separate React Native Web host at both phone sizes with seven turns each. It used the real screen, mini chart and timers with fixture state, SVG adapters for native drawing and stand-ins for platform services, motion and routing. Mounted tests used the real provider with platform mocks. No physical Android, iOS, native keyboard, Skia timing or FPS measurement.
- The final archive includes the QA-only change. Its exact tested branch tip and complete rerun results are recorded in HEAD.txt and checks.txt in the accompanying QA bundle. Review branch only. No merge or publication.

### Visit density · PR review correction for Vietnamese holiday names

- Continued `codex/dot-visit-density` from the verified clean review head `03e79f2de12c2ea6c9c40facb7ebb7c79f3305e0`. Two regression groups reproduced the missing distinction between bare Tết, Lunar New Year and the January 1 fixture.
- Updated only the shared visit resolver in product code. Bare Tết asks whether the user means the solar or lunar holiday. Tết ta, Tết Âm lịch and Tết Nguyên đán report that no Lunar holiday schedule is available. Conflicting holiday names or dates ask for clarification. Explicit Tết Dương lịch and January 1 retain the original 07:00–19:00 demo schedule and the minimum of 16 sample entries at noon. No calendar data, UI or motion changes.
- All nine focused Node groups passed after the correction, including accented and accent-folded prompts. Updated the mounted Expo and Chromium checks to cover clarification, missing Lunar hours, conflicts and explicit solar queries in sequence. The clean candidate rerun and exact SHA are recorded with the review evidence in HEAD.txt and checks.txt. Browser and mocked-host evidence cannot establish physical device behavior. No merge or deployment.

### Visit density release · PR #20

- Lead confirmed main e243e358759d514f3edbfa26bc21ffb8470063e4 has the tested tree of faf9d1593dae254a339313a9b65e3a6e14f53c1a. Pages 53110533389 and EAS 53110533386 succeeded. Published at 15:05 ICT, runtime 1.0.0, group 8846fbda-c348-4eb1-acf2-0a9c84160d3c, Android 01a2d048-5808-7678-9373-13920c23630b, iOS 01a2d048-5808-77cb-bf74-f4b1d316014a.
- Independent lead checks passed 88 Node cases, 12 Chromium suites (78 passes, 342 captures), six mounted scripts, 8 QR decodes and two clipping checks, typecheck and a 5.2 MB Android export. Live web verified ordinary hours, ambiguous Tết and Lunar New Year. No physical device verification.
- Verified the accepted tree and fast-forwarded dot from 39e032626bc352f6b95b910ce9976bd12d559020 to the exact release. Preserved backup/post-user-plan-86e9b14 and backup/pre-dot-density-39e0326.

### Class hours · isolated review plan

- Resume on codex/dot-class-hours from e243e358759d514f3edbfa26bc21ffb8470063e4. Documentation only at this checkpoint. Audit the canonical week, published hours, identifiers, member mutations, deep links, assistant and operational views before changing code.
- Compare full group intervals against explicit fixture dates. Flag conflicts, block only new joins and waitlist requests for conflicting slots, retain all existing records and cancellation paths. Do not alter schedules, shifts, KPI inputs, attendance, PT, eligibility, credits or refunds.
- Verify January 1 Yoga versus Pilates and another day's Yoga, boundaries, unknown data, cancel/restore, assistant, web and Expo paths. Repeat full regression, build and offline export. Record evidence and limits here. Review only, no merge or deploy.

### Class hours · rule and mutation checkpoint

- The JSON supplies day/month labels and weekly class indices. The calendar header supplies the full year range. classHours.ts checks each label against that fixed UTC week and compares valid same-day intervals to visitDensity.ts. Equal opening or closing endpoints are valid. Missing or malformed intervals return unknown. The only conflict is 4-2 on web, yoga-phuc-hoi-4 in Expo. Neither device time nor the staff demo day is used.
- deskSlots.ts decorates the operational view without changing the fixture. Web detail and assistant share a guarded enrolment function. The Expo provider rejects new bookings but retains removal and hydration by stable ID. Assistant searches support numeric fixture dates and skip conflicting or unverified classes while preserving existing appointments. No changes to stored data, PT or attendance.
- Passed 14 mobile parity tests including two new groups, and mobile typecheck. Resume with listing, detail, existing booking, admin and scoped staff warnings. Add mounted and browser coverage, run the full clean suite and capture evidence before review.

### Class hours · Keep existing member bookings cancellable and close unverified slots

- Continued codex/dot-class-hours from 11b50b7bbb5c97f252121c4e3e0af07ed3efd94c in a clean separate worktree. Verified remote main and dot at e243e35 and the sealed backup at 86e9b14. Left the previous checkout intact.
- Member listings, details and upcoming bookings now share the published warning on web and Expo. New bookings and waitlist controls are unavailable. Retained the existing cancellation paths and canonical Expo hydration. Invalid explicit web slot IDs no longer open a different class. Unknown days or invalid intervals need confirmation and cannot be joined.
- Passed 15 mobile parity cases and Expo typecheck. Next: operational views, mounted and browser behavior, full regression and screenshots. No release actions.

### Class hours · Surface class hours separately from coach shifts and attendance

- Added an hours notice to the admin week and roster, excluding restricted sessions from the open-only filter. Cancellation suppresses the hours notice and restoration returns the original restriction. Capacity, attendance and the weekly mix still use the original records.
- The shared staff view shows the dated conflict to schedule-authorized management and the assigned group coach, including the coach roster. Kept Tuesday shift coverage separate, with no new roster permissions or assignments.
- Passed 16 staff workspace and admin class tests plus mounted Expo staff including manager, Yoga roster and reception isolation. Next: exercise the hydrated member provider and built browser flows, inspect visuals and run all suites.

### Class hours · Exercise legacy class bookings and keep notices clear on short phones

- Mounted the real Expo class picker with the assistant, calendar, detail, booked panel and persisted provider. The pilot passed normal booking, PT isolation, regular waitlisting, direct denial, existing booking restore and cancellation followed by a second hydration. Added Chromium coverage using isolated tab-local fixture state for pre-existing enrolment and a forced full slot, with no production test hooks.
- Initial Chromium captures showed a chevron overrun and a warning behind the floating tabs on 320×568. Tightened short calendar spacing on both surfaces and reserved the full icon width. Rechecked 320 in both motion modes. A 768 reduced-motion pilot also verified the roster, cancel and restore.
- Shared assistant lookup now checks contradictory or unsupported numeric days and invalid times before recommending classes. Reused parsed intervals and added confirmation tests. 16 parity cases passed. Full clean regression and visual review pending on this commit.

### Class hours · Record clean class-hours build and member evidence

- Testing code 40dc1c0201eaf9ad05fd8968dc7d9d4a0f0e65a9 from this branch. Clean root git archive plus npm ci and Vite production build passed without mobile dependencies. All 92 Node cases passed, including exact pinned upstream catalog verification. All six mounted suites, mobile tsc, eight raster decodes and two clipping checks passed.
- Added member captures and guided checks under docs/class-hours. A separate React Native Web smoke harness rendered the Expo components with simulated services at 320 and 390 in both motion settings. This is supplementary layout evidence only. Native device behavior and FPS are unverified.
- Pending at this evidence checkpoint: complete the 13 Chromium suites, review operational captures and verify offline Android export. Documentation only since the tested code commit.

### Class hours · Document class-hours review results and operational captures

- Review branch codex/dot-class-hours. Exact tested source and tests: 40dc1c0201eaf9ad05fd8968dc7d9d4a0f0e65a9. Both subsequent commits (92dea40 and this entry) contain documentation and captures only. No merge, deployment, OTA, runtime or dependency changes.
- All 13 built Chromium suites passed with 86 PASS lines and 421 captures. The twelve prior suites covered the member demo, reset, catalog, history, density, staff, admin, layout, lifecycle, class dashboard, booking mix and desk motion. The new class-hours suite passed eight scenarios with 72 captures, using 320×568, 390×844, 768×768 and 1366×768 in normal and reduced motion. Checked keyboard focus and Escape, denial even with a re-enabled join or waitlist control, invalid links, assistant search, old booking cancellation, scoped staff views, open filtering, class cancellation and restore.
- Inspected member, coach, manager, roster and admin captures. Playwright auto-centering can scroll the outer scaled desktop stage when targeting an offscreen row. Also checked ordinary wheel input at both desktop widths in both motion settings. The phone frame stayed between y=16 and y=752 and the management alert was fully visible. See [review steps and selected screenshots](class-hours/README.md).
- The saved test enrolment holds 8/12 through admin cancellation and restoration. Only explicit member cancellation drops it to 7/12. Tuesday Yoga coverage and January 1 Pilates are unchanged. The earlier clean build, 92 Node checks, six mounted scripts, QR 8+2 and typecheck were followed by a successful offline Android export (5.3 MB Hermes bundle).
- Local fixed-week demo only. No server, automatic refunds or schedule edits. Mounted and RN Web checks cannot establish physical Android rendering, safe areas or FPS. Ready for lead review.

### Class hours · PR #21 released

- The lead accepted PR #21 at main d9acf36fb605068f03cb16c1d765ad87b5ded4fd. Verified its tree is identical to 1804577e062afa8bc51557b83bd6fcdd389ddc8b. Pages 53118762692 and EAS 53118762651 succeeded. Published at 16:24 ICT on runtime 1.0.0, update group 7f0e42c0-5a97-47c4-abcb-a405e7eaf81c, Android 01a2d090-db36-7f82-afe2-2a0a45256cdd and iOS 01a2d090-db36-7483-bab2-250b52f7c984.
- Lead verification passed a clean Vite build, 92 Node checks, 13 Chromium suites (86 passes and 406 captures), six mounted suites, eight QR decodes and two clipping checks, TypeScript and a 5.2 MB Android export. The live read-only check of #class-detail?slot=4-2 showed the warning and no booking action. No physical Android verification.

### Member PT hours · review plan

- Verified the unchanged dot tip e243e358759d514f3edbfa26bc21ffb8470063e4 was an ancestor, then fast-forwarded dot normally to the release SHA. Started codex/dot-pt-hours in a separate worktree. No edits to the older checkouts or backups.
- Audit only the member 60-minute picker and local booking paths. Reuse the released fixture calendar and published hours. Retain selected times on day changes, reject invalid or stale writes, and keep legacy bookings visible and cancellable with one refund. Leave staff operations, group scheduling, fixtures, storage keys and motion unchanged.
- Pending: implementation, web and mounted Expo actions, narrow and desktop captures, full regression, typecheck and offline export. Review only.

### Member PT hours · Validate member PT intervals and protect local booking writes

- Member-only ptHours.ts resolves exact PT labels through fixtureDay and classHours. Both surfaces use the existing trainer data, the 60-minute end, fixed exclusions, Thắng's 10:00 exception and unchanged defaults. Web state now validates all inputs before inserting. The Expo provider checks the current hydrated snapshot and rejects stale or same-render double submissions. No storage key changes.
- Web drawers retain each trainer's selection and independently validate controls. Both upcoming lists flag saved conflicts without editing the record or the existing cancellation/refund path.
- Pilot Vite build, typecheck and 17 parity checks passed including the full PT matrix. Still pending Expo picker, browser and mounted action tests, responsive visual review and full regression.

### Member PT hours · Retain blocked PT picks and verify restored Expo reservations

- Kept 18:30 selected across day changes. Both pickers show holiday hours, a crossed-out selected chip, and an unavailable confirmation until the user explicitly changes the day or time. Web now mirrors the Expo selection summary. Reused the drawer scroll behavior to reveal the confirmation when needed. No changes to app navigation or motion settings.
- The production provider and picker passed the mounted pilot covering stale handlers, disabled presses, invalid pairs, batched duplicates, zero balance, legacy hydration, one cancellation refund, remount and group isolation. All 18 parity cases passed, including direct web mutation tests.
- Initial 320 captures revealed a web control under the floating navigation and a shortened Sunday label in the React Native Web harness. Rechecked both after adjusting the PT panel reveal and compact spacing. Next: focused browser interactions, full regression, fresh build and export.

### Member PT hours · Cover PT date switches, forged confirmations and member isolation in Chromium

- The focused built-preview script exercises touch and keyboard, trainer-specific slots, holding 18:30 across days, explicit 17:00 confirmation, disabled and altered controls, a detached confirmation and repeated submission. Tab-local fixtures simulate a legacy PT record and empty balance, with no production hook. The test also checks the released January 1 class warning.
- The 320 reduced-motion pilot passed. Inspected narrow captures including the retained chip, Thắng's slot and the legacy cancellation. The React Native Web pilot passed both 320 and 390 in both motion settings after the Sunday spacing fix. Full clean QA starting from this candidate.

### Member PT hours · Attach PT picker and legacy reservation evidence

- Exact candidate under test: 75ccef2df816cc359768b25e79a0c6cbe5bbd9cd. A fresh git archive with root-only npm ci passed the Vite build. All 94 Node checks passed with the pinned catalog input. All six mounted scripts passed including the real provider and both PT panels. QR eight plus two and mobile typecheck also passed.
- Added [review steps and selected captures](pt-hours/README.md) including the narrow web picker and supplementary Expo component layouts in React Native Web. Verified the retained selection, explicit credit debit, unchanged defaults and older cancellation view. Native device layout and FPS remain untested.
- Documentation only since the candidate. Full 14-suite Chromium run and offline Android export still in progress.

### Member PT hours · Check desktop phone bounds while capturing the PT reservation list

- All six PT browser scenarios passed on the isolated build at 75ccef2df816cc359768b25e79a0c6cbe5bbd9cd. Browser-wide auto-centering for the legacy screenshot could scroll the presentation stage. Limited the QA scroll to the inner list and checked desktop frame bounds in every shot. Repeated all six PT scenarios successfully and inspected the revised images. This change is confined to the test and documentation.
- Offline Android export succeeded with a 5.4 MB Hermes bundle. The prior group-hours browser suite also passed all eight combinations. Waiting for the last catalog, booking mix and density scenarios before final sign-off.

### Member PT hours · Record complete member PT regression and review handoff

- All 14 Chromium suites passed, 92 PASS lines and 445 captures on the clean root-only build. The 13 prior suites account for 86 passes. The PT suite contributed six at 320×568, 390×844 and 1366×768, normal and reduced motion. The separate repeat using the tightened frame assertions in 4395837f30de3312c120e5589b3c2df3a4a1ae61 also passed all six and is excluded from those totals.
- Application code is unchanged from 75ccef2df816cc359768b25e79a0c6cbe5bbd9cd. Verified 94 Node checks including pinned provenance, all six mounted scripts, eight QR decodes and two clipping checks, mobile typecheck and offline Android export. Reviewed the revised desktop captures and both compact phone sizes. The [review guide](pt-hours/README.md) identifies the simulated layouts and limits.
- The four dates and existing trainer names are fixed demo data. The web reservation set is tab-local. Expo retains records in the current demo revision. No live scheduling, physical Android, performance trace or backend claims. No changes to staff shifts, group classes, credit storage, package dependencies, navigation or launch. Ready for lead review on codex/dot-pt-hours only.

### PT review · Checkpoint desktop chart focus investigation

- Continuing codex/dot-pt-hours from d5e4b3eabcaf62118d3da4dbe5948bab989dbf52. The lead reproduced a failed sheet frame assertion twice on desktop at 1366×768 with motion enabled. The reported top was −47 px. Earlier local runs passed, so investigate timing and scroll ownership before attributing it to the picker.
- Compare fresh offline builds of the original candidate and accepted d9acf36fb605068f03cb16c1d765ad87b5ded4fd. Measure focus, outer and inner scroll positions across the home-to-workout path, real keyboard navigation and pointer use. Keep the original assertion, motion, scaling, native code and PT implementation intact. Pending diagnosis, regression, evidence and complete QA. No release actions.

### PT review · Keep desktop phone stationary during chart focus and sheet opening

- Observed the identical 1366×768 failure on offline builds of d9acf36 and d5e4b3e. The scaled frame started at y=16 with height 736. In both traces the canvas moved 63px before the opener received focus, while document and stage offsets stayed zero. A 14px workout list movement was separate. Early bar focus could temporarily scroll the translated workout shell, which returned to zero. The canvas stayed at 63px and y stayed at −47. Some runs and ordinary Tab sequences had no external shift. The evidence rules out a PT-only regression.
- The hidden-overflow desktop canvas retained a scroll range despite the phone fitting after scale. Changed only the desktop member canvas to overflow: clip. No scroll resets or scale changes. Actual Tab traversal also visited covered workout controls. Focus now enters the weekly sheet on its close button and returns to its opener on close, backdrop or Escape with preventScroll.
- The original visit-density suite and frame bounds are untouched. A new focus probe reproduced a deterministic 57px outer scroll on both old trees by requesting a centered reveal. The first patched 1366 pilot passed. Remaining work: complete the focus matrix, review evidence and repeat all prior QA.

### Member PT hours and desktop focus release · PR #22

- Lead verified main d45385128b9b1a9e615c7465c562febf73d59d2e matches tested tree 1bfb337928d3a08c413af57a9b58ba0ea97ffe6a. Pages 53129146654 and EAS 53129146662 (job 164521421972) succeeded. Published at 18:03 ICT, runtime 1.0.0, group 22c35276-31a7-424f-9fe6-1b9ef72bd862, Android 01a2d0eb-72c0-77d4-a67a-fc1c5f4ec57b (5f4ec57b), iOS 01a2d0eb-72c0-721a-82e5-c8c4fe85bae5.
- Independent Vite build, 94 Node cases and 14 Chromium suites passed (92 passes, 421 captures). Six desktop probes covered Enter, Tab, Enter, Escape, pointer and backdrop with normal and reduced motion. Bounds were 16–752 at 1366×768, 66–934 at 1440×1000 and 16–584 at 1024×600. Document and canvas scroll stayed zero after the canvas overflow clip and sheet focus fix. Both baseline and pre-fix had reproduced y=−47.
- Identical native source at d5e4b3e passed six mounted checks, QR 8+2, TypeScript and a 5.2 MB offline Android export. Live #pt-booking retained the blocked January 1 18:30 slot, offered 17:00 and kept six credits. Verified ancestry, fast-forwarded dot from d9acf36 to the exact release, and left backup/pre-dot-pt-hours-d9acf36 and backup/post-user-plan-86e9b14 untouched.

### MoveKit motion evaluation · review plan

- Resume only codex/dot-movekit-3d from d45385128b9b1a9e615c7465c562febf73d59d2e. This first checkpoint records the release and plan only.
- Check the pinned README, NOTICE, current official terms, 36 source ID and slug pairs, official preview URLs and Android build options. Keep evaluation private unless specifically licensed. No media files, paid assets, keys, mirroring or watermark changes.
- Implement explicit on-demand playback with source credit, offline/error handling and cleanup across workout, exercise selection and active logging. Isolate any new native module, runtime, channel and profile from the existing APK and OTA stream. Preserve history, routine state, logger and navigation.
- Verify actual playback where accessible, identity, lifecycle, normal/reduced motion, narrow and desktop layouts, prior regression, mounted checks, QR, typecheck and offline export. Document limits, evidence and no-cost build feasibility. No paid builds, public video release, merge or deployment.

### MoveKit · private web checkpoint

- Read README, ATTRIBUTION.md and NOTICE at 4f85cbb631366b5903dcb00604d4ead34a2f7eec and the official [dataset](https://movekit.com/open-exercise-dataset) and [license](https://movekit.com/license). Only metadata is CC BY 4.0. The hosts offer watermarked previews for local development, staging and evaluation only. No permission established for unrestricted public Pages playback. Keep that build disabled. No media files or paid content in the checkout.
- The Vite mode movekit-evaluation selects a loopback-only HTML player. Normal mode resolves inert hooks. Manual play, contain fit, retry and disposal are isolated from editing and logging. Seven catalog tests passed with the checksum-pinned JSON, including the exact 36 source IDs, slugs, posters and MP4 addresses. A 320 px pilot presented moving 866×480 frames of bench press, goblet squat and wide-grip pulldown from the official origin. The active QA fixture needed to log a set before asserting a persisted snapshot. Continue the full matrix.
- Audited SDK 58 [expo-video](https://docs.expo.dev/versions/v58.0.0/sdk/video/) and [native runtime compatibility](https://docs.expo.dev/eas-update/runtime-versions/). Current APK lacks that module. Next prepare a separate evaluation build with a distinct Android application ID, runtime and channel, disabled OTA and no changes to the standard mobile dependency graph. This host has Java 21, no installed Android SDK or accepted SDK licenses, no EAS login or token. Do not accept terms, spend credits or publish on the user's behalf.

### MoveKit · isolated Android checkpoint

- scripts/prepare-movekit-android.mjs creates a separate Android project outside the checkout. It substitutes evaluation/ExerciseDemo.tsx for an inert entry point, pins expo-video 58.0.14 with registry integrity and leaves the original app.json, eas.json, dependency graph and runtime unchanged. Internal profile and channel movekit-evaluation, runtime movekit-evaluation-1, package vn.phusa.app.movekiteval, separate URL scheme, updates disabled.
- The player is only mounted on demand. The selected exercise controls its lifetime. Closing, changing exercise, losing focus, leaving the app or retrying releases the player through the SDK hook. The poster is contained until the first frame. No media caching requested. Editor and active session own their state throughout.
- Initial npm ci, Expo typecheck and Android prebuild succeeded in the isolated project. Checked the generated package ID and disabled updates manifest. Initial real web playback passed all six viewport/motion combinations. Next verify the final discovery hint, lifecycle and failure paths, inspect local Gradle feasibility, repeat both exports and all regressions. No device verification or deployment.

### MoveKit · playback verification checkpoint

- The private React Native Web harness mounted the actual Expo picker and evaluation component with the SDK 58 web player, event hook and release lifecycle. Initial captures revealed an oversized HTML video with absolute inset alone. Explicit 100% width and height plus contain fit keep the full image and watermark in frame. Rechecked bench press, barbell squat and wide-grip pulldown at 320 and 390 px, including pause, route blur, unavailable timed plank, forced video error, retry and simulated background. The shell substitutes the sheet, router, poster image and SVG bindings. This is browser evidence only.
- Added a deterministic project isolation test. All eight identity, catalog and isolation checks passed with the pinned source. See [private evaluation instructions](movekit-evaluation.md). Next rerun clean build, full regression and both Android exports on the candidate, then package the evidence separately with the exact SHA.

### MoveKit · build isolation and review handoff

- The first full Node run on fbd637e exposed a Vite-only alias in the standalone history bundler. Moved resolution to package imports with an inert default. Only explicit Vite evaluation mode adds the private condition. The history test then passed and the regular output compared byte-for-byte equal. Shortened the exercise hint and collapsed the empty stage after network failure.
- Local Gradle 9.4.1 reached Android configuration and failed with “SDK location not found”. This workspace has no Android SDK, accepted SDK terms or authenticated EAS build entitlement. The generated setup requests platform 37, build tools 37.0.0 and NDK 27.1.12297006. No APK, physical verification, payment or remote publication at this checkpoint.
- Review only. The accompanying private QA folder identifies the exact tested archive in HEAD.txt with final statuses, captures and presented frame measurements. Do not confuse web or React Native Web playback with an Android device test. Do not push an OTA to runtime 1.0.0.

### MoveKit · mounted host integration

- Product code frozen at 5a57c587fb667de154770be88d57e71d4a736129. The full 97 Node cases and QR 8+2 passed. The launch test's generic component mock exported only a function named after the file. This missed the second named export ExerciseDemoHint and prevented Workout from mounting. The failure reproduced independently. Loading the actual standard component in the harness fixed it and all original launch, workout chart and editor assertions passed. This follow-up changes only the test and this log.
- For the final review, compare the clean web artifacts and mobile source trees against that product commit and rerun the native checks with the corrected host. Use the private evidence bundle for the exact candidate ID and final measurements. Keep runtime 1.0.0 and public releases on the standard path.

### MoveKit · desktop frame and candidate verification

- Visual review at 1366×768 found the browser top layer sized the evaluation dialog against the whole window. Mount it under the phone and apply the inherited fitPhone scale once on desktop. A live bench-press resize probe kept the complete dialog inside the screen at 1366×768, 1024×600, 1440×1000, 390×844 and 320×568. Added an explicit frame bounds check to the evaluation suite. Only evaluation web code, that test and this log changed since 5ea009b1db414890863277878bd9f0c26ccfc001.
- The standard web output was byte-identical across the compiler fix and passed all 14 Chromium suites (92 passes). The unchanged mobile tree and corrected host passed 97 Node cases including pinned provenance, six mounted scripts and QR 8+2. The separate evaluation project passed typecheck, native autolinking, Android prebuild and offline export (5.4 MB Hermes bundle). Its SDK 58 React Native Web host presented real frames for three exercises at both phone widths. Native playback still requires the isolated binary. No physical device or FPS results.
- Final packaging compares output bytes and source trees, runs the revised private playback suite and records the exact candidate and checks outside Git. Keep private QA screenshots and the loopback evaluation archive out of public hosting. No media copied into the repository, no APK built, no merge or deployment.

### MoveKit · isolated Android build follow-up

- Build input on `codex/dot-movekit-3d` was the clean candidate `a9deb958ffaa57f76b6ec977cfbc35978b2cbda6`. Compared a fresh preparation from this commit to both the archived evaluation project and the installed project from 5a57c58. The inputs matched byte for byte, excluding generated Android files, Expo cache and installed dependencies. Reused that local project outside the repository. No web or product edits.
- Nguyen approved the Google Android SDK terms and free local SDK installation for this private APK at 18:46 ICT. Reviewed the [official terms](https://developer.android.com/studio/terms) and package licenses. Installed the official Linux command-line tools 24.0, platform 37.0 revision 2, Build Tools 37.0.0 and 36.0.0 (required by the gesture handler build), Platform Tools 37.0.3, NDK 27.1.12297006 and CMake 3.22.1 in an isolated SDK. Only `android-sdk-license` was accepted. No paid services or external build.
- TypeScript passed. Expo autolinking resolved `expo.modules.video.VideoModule` from `expo-video` 58.0.14. Used the cached Temurin JDK 17.0.21.1 (the host Java 21 installation is runtime-only), Gradle 9.4.1 and `:app:assembleRelease` with the four-ABI command-line override `-PreactNativeArchitectures=arm64-v8a,armeabi-v7a,x86,x86_64` because the phone ABI was unknown. The source project's build defaults remain intact.
- Local release assembly succeeded in 23m 9s, including R8, release lint and packaging. Used the environment's normal network proxy for Gradle downloads. Moved completed C++ build intermediates into private temporary storage during packaging to fit the workspace. Signed the generated release APK with a separate local evaluation-only RSA key, replacing the template debug signature. No key, APK, media or private build output was added to Git.
- Delivered privately as `PhuSa-3D-eval-a9deb95.apk`, 162,343,420 bytes, SHA-256 `58182a1285dba55775ea0926ab9d40ddcdd844daa91d914dc4fea16411a927ae`. Verified the delivered copy against this checksum. Android Build Tools verified one signer using v2 and v3, and 16 KiB ZIP alignment passed. Certificate SHA-256 `d763c3e34dd1f69bf58faa59553b43b74dc2e638a8b2f4afbf6dd7dd22d7b048`.
- Inspected the signed manifest and resource table. The launchable app is **Phù Sa · Đánh giá 3D**, package `vn.phusa.app.movekiteval`, minimum API 24, target 36, version code 1. Expo updates are disabled, no update URL is set and the runtime resource resolves to `movekit-evaluation-1`. The separate package and scheme leave `vn.phusa.app` and its data intact. No main, dot, backup, Pages, EAS or OTA change.
- Verified 29 native libraries per ABI and all 1,635 archive entries. Checked DEX class definitions against the R8 mapping for VideoModule, VideoView, VideoPlayer and Media3 ExoPlayer. The JS bundle contains all 36 selected slugs and the official MoveKit HTTPS preview path. No raw video or MoveKit poster was packaged. All three WebP files matched existing Phù Sa images byte for byte. Preview playback requires connectivity and remains private, on demand and watermarked.
- ADB listed no connected device or running emulator. No KVM device was available. Installation, launch and native playback remain unverified on hardware. For the private smoke check, install alongside the original app and open **Tập luyện → Bài tập → select an exercise → Xem mẫu 3D → Phát**. Check that the correct movement plays with the watermark, pause, close and reopen, then confirm the original app still opens separately. Prior web and RN Web playback evidence does not establish native playback.

### MoveKit evaluation · Plan a separate noncommercial Pages staging path

Resumed codex/dot-movekit-3d at 384c1bf (player a9deb958), with main/dot at d453851. Nguyen confirmed noncommercial UI evaluation. The current upstream NOTICE allows staging and evaluation of official watermarked previews only, with no production use or redistribution. No media will be stored in git or Pages. The local-only Android evaluation stays separate.

Plan: make /PhuSa/evaluation/ a labelled, direct workout entry with scoped local and session data, including inline workout scripts and reset. Build it from an explicitly reviewed source pin alongside the unchanged root on each Pages rebuild. The lead should take the Pages integration commit alone after review, since earlier commits on this branch touch mobile paths that would trigger OTA on main. Test same-origin reset in both directions, playback and failure states, responsive layouts and regressions. Initial CONNECT to previews.movekit.com returned 403 under this environment's network policy. Requested host-specific access for live frame QA. No deployment.

### MoveKit evaluation · Open the scoped MoveKit evaluation directly on workout previews

Web staging only. The bare URL starts at the workout with labelled play actions for exact catalogue matches. Editor, picker and active-workout previews retain the two-step manual player. No media is fetched on entry. The evaluation document scopes storage and cross-tab notifications under phusa_eval3d:, including dynamically compiled session scripts. The prefix is outside the member Reset key set. Only loopback and the exact HTTPS Pages evaluation directory are eligible. The ordinary build still resolves noExerciseDemo.

First browser pass on a local /PhuSa/ + /PhuSa/evaluation/ artifact reproduced a missing icon ligature and cramped summary at 320. Replaced the icon with SVG and stacked the narrow summary. Actual Chromium requests to the provider report ERR_TUNNEL_CONNECTION_FAILED. The environment change confirmation did not complete. Follow up with same-origin isolation, viewport, player lifecycle and release artifact checks. No deployment.

### MoveKit evaluation · Verify bare entry and separate member resets on a combined Pages artifact

From clean archives of d453851 and 1447d0d, served both paths on one loopback origin. The new Pages check saved and reloaded a plan, logged a set through the legacy inline script and reset each side in turn. The other demo's data, separate profile, admin and unrelated keys survived. Chromium also receives these local files at the exact simulated HTTPS path with no deployment. Checking actual bounds and the pointer target avoids fractional IntersectionObserver rounding in the scaled phone.

Gated the row decorator at compile time. diff -qr now finds zero differences between the 384c1bf default build and the branch default build, and zero differences between the tested 1447d0d staging output and the revised staging build. The real public root will continue to come from main. 97 Node checks with upstream provenance, QR 8+2 and mobile typecheck passed. The mounted launch test failed on timing under concurrent load, then passed unchanged in isolation. Chromium is still running. Live provider access remains blocked. The explicit --test-pattern mode generates H.264 in memory for separate decoder checks and is never part of the app or artifact. Next pin this source in a workflow-only commit and rehearse both builds.

### MoveKit evaluation · Pages review and live-stream limitation

- Branch `codex/dot-movekit-3d`. Stable remote main and dot were `d45385128b9b1a9e615c7465c562febf73d59d2e`. Tested evaluation pin `aca294941dcd67c1f23b269fa62ef4cf5e256f5d`. **For the lead after review, integrate only the workflow commit `c576dbb32a9069dd2bdb60cb56ceae469145a067`**, preserving a reachable ref for the evaluation pin. Earlier commits on this review branch include Android experiment files. Do not merge the branch wholesale. There are no changes under apps/mobile since the handoff at 384c1bf. No release, paid service, deployment, OTA or backup operation.
- Two fresh Node 22 offline rehearsals executed the workflow build commands against clean git archives. Both matched all files in the tested combined tree byte for byte. The 112 ordinary files exactly matched the standalone d453851 build. All non-HTML/CSS/JS evaluation assets had byte-identical counterparts in the normal site. No provider host in root, ordinary branch build or Android export. The integration rebuilds the frozen evaluation on main pushes even when the root evolves. A later staging change requires deliberate pin review.
- Started from bare `/PhuSa/evaluation/`. The loopback server served the actual two directories together. A second Chromium check routed the exact planned HTTPS Pages URL to the local files. 320×568, 390×844, 768×768, 1366×768 and 1440×1000 passed in normal and reduced motion. Inspected entry, phone frame, keyboard focus, dialog, editor, active session, picker and failure screenshots. No eager requests. Verified touch, Tab/Enter, retry, Escape and restored focus. Separate checks confirmed the bundle refuses the normal HTTPS root, a timed plank never requests a substitute, and only staging-to-staging changes reach the scoped staff subscribers. Real edits, reload, inline set logging and both Reset directions preserved the other demo's data.
- Live stream QA is **blocked**. The network policy denied CONNECT to `previews.movekit.com` (403) before origin contact. The browser's actual MP4 and poster requests returned `ERR_TUNNEL_CONNECTION_FAILED` and the retry UI appeared. Host access confirmation did not complete. No proxy, alternate host or copied media. The separately labelled in-memory H.264 pattern test measured increasing presented frame counts, different timestamps and changing center pixels on 40 frame pairs across four viewport sizes and both motion modes. It covers play/pause, offline retry, focus, backgrounding, drafts, active logs and route teardown. It does **not** verify actual MoveKit content or watermark. Before approving staging, run the direct stream command in [the evaluation guide](movekit-evaluation.md) without `--test-pattern` on a network with the official preview origin available. Hosted Pages and GitHub Actions were not executed. No physical device or FPS acceptance.
- Regression evidence: 14 standard Chromium suites passed against the combined artifact root (92 PASS lines, 445 PNG captures), 97 Node tests passed including exact upstream slug/poster/video provenance, plus QR 8+2, all six mounted Expo scripts in a clean rerun, TypeScript and the offline Android export (5.4 MB Hermes bundle). Local private evidence: `/workspace/MoveKit-review.zip` with responsive screenshots, live connection failure, generated-pattern measurements, regression and artifact logs. No raw video or MoveKit screenshots are included.
