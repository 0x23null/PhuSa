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
