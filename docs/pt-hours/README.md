# Member PT hours review

Branch `codex/dot-pt-hours` starts at the PR #21 release `d9acf36fb605068f03cb16c1d765ad87b5ded4fd`. The full run used application code and tests at `75ccef2df816cc359768b25e79a0c6cbe5bbd9cd`.

The focused Chromium suite also passed a repeat run with an added desktop frame assertion and scrolling limited to the member list. The application build was unchanged. See the [1366 × 768 frame](1366-reduce-legacy.png).

## Check the picker

1. Open `#pt-booking` in the built demo. Quốc Anh starts on the booked Saturday 09:00 slot with six sessions left. Pick 18:30, then Friday 01/01.
2. The full hour ends at 19:30. The panel shows the published 07:00–19:00 window, retains the crossed-out 18:30 selection and disables confirmation. Saturday enables the same selection again. Neither switch changes the balance.
3. Return to Friday, explicitly select 17:00 and confirm. Only this action spends one session. Repeating it has no effect. Cancel in “Lịch của tôi” to restore one session.
4. Mai Linh defaults to Friday 17:00. Thắng defaults to Sunday 10:00. The original 07:00 and 14:00 exclusions apply across the four PT days. The separate January 1 group restriction remains at `#class-detail?slot=4-2`.

| Friday 18:30 retained | Explicit 17:00 pick | Thắng at 10:00 |
| --- | --- | --- |
| ![Blocked time](320-no-preference-blocked.png) | ![Available time](320-no-preference-valid.png) | ![Trainer exception](320-reduce-thang.png) |

## Existing reservations

The [web cancellation view](390-reduce-legacy.png) uses an isolated tab with an older Friday 18:30 booking. The app does not seed this record. The focused browser test uses the same in-memory set as the actual screen. The mounted provider suite restores a saved booking with zero credits in the same demo revision, checks for unintended writes, invokes cancellation twice and remounts. Exactly one credit returns. No record is moved to another time.

## Supplementary Expo layout evidence

These are React Native Web renders of the Expo picker, upcoming list and real member state provider. The external QA harness substitutes platform services, storage, insets, router and animation primitives and excludes the native bottom bar. The mounted tests separately exercise persisted state, inactive or stale controls, disabled times, unavailable trainer pairs and repeated submissions.

| 320 retained selection | 390 after confirmation | 390 older reservation |
| --- | --- | --- |
| ![Compact picker](rnw-320-reduce-blocked.png) | ![Five sessions left](rnw-390-no-preference-valid.png) | ![Legacy warning](rnw-390-reduce-legacy.png) |

No physical Android rendering, frame timing, real trainer availability or server authorization was tested. This prototype only resolves the four published PT days against the fixed demo week and keeps the existing name-based reservation format.
