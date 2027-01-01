# January 1 class hours

Review code `40dc1c0201eaf9ad05fd8968dc7d9d4a0f0e65a9` on `codex/dot-class-hours`. Captures use the built web prototype except the explicitly marked React Native Web check.

## Member checks

1. Open `#class-schedule`, select Friday 01/01. Pilates 12:00–13:00 remains available. Yoga phục hồi 18:30–19:30 ends after the 19:00 holiday close. Open it to see the notice. There is no action to join or waitlist. Tuesday's same class is bookable.
2. Ask the assistant “Tìm lớp ngày 01/01”. Only Pilates is offered. A Yoga-only request returns no match. A date outside the published week requires confirmation.
3. Run `python3 scripts/verify-web-class-hours.py http://localhost:4173 /tmp/class-hours` against a fresh production preview. The test simulates a full slot and a pre-existing enrolment in an isolated tab. The app ships neither change. It verifies that enabling the hidden button by hand cannot enrol the member.
4. For the saved booking, check that both detail and upcoming views show the notice and retain cancellation. Removing the enrolment releases only that place. The mounted Expo provider test also checks same-revision storage restoration and unchanged PT credits.

| 320 × 568 | 390 × 844 |
| --- | --- |
| ![Class schedule](320-no-preference-listing.png) | ![Restricted detail](390-no-preference-detail.png) |

| Existing booking | Cancellation |
| --- | --- |
| ![Saved booking](320-reduce-saved.png) | ![Booking detail](320-reduce-retained.png) |

The [React Native Web layout check](rnw-320-reduce-list.png) uses the Expo calendar component and provider with simulated insets, router, motion and platform services. It excludes the native tab bar. Physical Android rendering and frame rate remain unverified.
