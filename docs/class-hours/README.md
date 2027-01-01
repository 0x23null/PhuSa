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

## Operations checks

- In `#staff-workspace`, management sees the January 1 alert separately from Tuesday's assignments. The screenshot uses ordinary wheel input in the desktop phone frame.
- Select Yoga coach ID 5. Tuesday morning is outside the coach's declared shift. Tuesday evening falls within it. Friday evening is the gym closing-time conflict. The future roster is read-only.
- On `#admin-schedule`, the open-only filter omits the Friday Yoga class while retaining Pilates. The all-classes view shows the warning with the real roster. The test enrolment brings occupancy to 8/12. Cancelling and restoring the class retains that count and reactivates the restriction. The member's cancellation takes it to 7/12.

| [Management](768-reduce-manager.png) | [Coach schedule](390-no-preference-coach.png) | [Coach roster](320-reduce-roster.png) | [Assistant](320-reduce-assistant.png) |
| --- | --- | --- | --- |
| ![Manager](768-reduce-manager.png) | ![Coach](390-no-preference-coach.png) | ![Roster](320-reduce-roster.png) | ![No matching Yoga](320-reduce-assistant.png) |

![Weekly schedule at 768](768-no-preference-admin.png)

![Admin roster at 1366](1366-no-preference-admin-roster.png)

## Scope

Only the 28 December 2026 to 3 January 2027 demo week is resolved. The schedule is read-only here. Unknown dates and invalid intervals have no inferred opening hours. The class warning comes from the published holiday schedule and the entire class interval. Endpoints exactly at opening and closing are valid.

Existing web enrolments and class cancellations live in the tab. Expo reconstructs saved enrolments from the local member store for the current demo revision. There is no automatic cancellation, notification, refund, credit adjustment, attendance write or shift change. Server enforcement and live holiday calendars are outside this prototype.
