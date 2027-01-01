# Task 2 · Weekly group bookings

[Work log](../../work-log.md) · [Data tests](../../../scripts/verify-admin-classes.mjs) · [Browser tests](../../../scripts/verify-web-booking-mix.py)

Start at `#admin-schedule` in a fresh desktop tab. The chart compares demand across the displayed week's group classes. A desk operator can see which discipline has the most reservations, then select it to check individual sessions, available seats and queues. The existing dashboard shortcut still opens today's roster.

![Weekly group bookings at 1440 by 1000](1440-week.jpg)

[1366 × 768](1366-week.jpg) · [1100 × 680](1100-week.jpg)

## What to check

- The demo week has **159 booked seats**. The two Yoga formats contribute 71, Zumba 40 and Pilates 48. One member can reserve several sessions. Waitlists, cancelled classes and PT sessions contribute nothing. The separators follow the unrounded seat counts. The legend rounds each share to the nearest percent.
- Click an arc or tab to the corresponding legend button and press Enter or Space. The pressed row gains a checkmark, the matching segment stays prominent and the agenda shows that discipline. The whole week remains the denominator. Repeat the selection or choose **Tất cả** to reset. Choosing **Còn chỗ** or **Có người chờ** switches to the existing availability filter.
- Select **Pilates**. The full Thursday session has 12 booked and 3 waiting. Adding another member to the queue leaves the chart unchanged.
- Select **Yoga** and open Tuesday’s 18:30 roster. Before saving attendance, click **Huỷ lớp**. The total drops to 152 and Yoga drops to 64. Open the cancelled row and select **Khôi phục lớp** to restore the seven reservations. Recording attendance alone leaves the chart unchanged.
- Open the roster from **Tổng quan → Lớp hôm nay**. Press Escape to return to the focused row with Yoga selected. The dashboard return control stays visible at tablet width.

![Keyboard selection at 768 by 768](768-pilates.jpg)

![After cancelling seven reservations](after-cancel.png)

## Boundary cases

These three captures use temporary booking fixtures served locally. They introduce no demo controls or changes to the shipped data.

![One discipline has bookings](one.png)

![All classes cancelled, filters still available for restoration](zero.png)

![No classes scheduled](empty.png)

The desk provides one fixed demo week. Member enrolment and cancellation use the existing in-memory sets, which reset on reload. The chart uses those same sets and the schedule roster. It makes no network request.
