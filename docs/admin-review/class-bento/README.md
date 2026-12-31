# Task 1 · Lớp hôm nay

[Work log](../../work-log.md) · [Class tests](../../../scripts/verify-web-classes.py) · [Previous dashboard](../1440-dashboard.webp)

The desk clock reads 18:02 on Tuesday 29 December. Open `#admin-dashboard` and select **Lớp hôm nay**. The next class is Yoga phục hồi at 18:30 in Studio 1. Seven of the twelve seats are booked. Each filled segment represents a booked seat. The existing PT link remains on the lower right.

![Dashboard at 1440 × 1000](1440-task1.jpg)

[Open 1366 × 768](1366-task1.jpg) · [Open 768 × 768](768-task1.jpg)

## Review the roster

1. Press Enter on the tile. Check the class, time and room. Escape closes the roster and returns focus to the corresponding schedule row. **← Tổng quan** returns focus to the tile.
2. Before recording attendance, choose **Huỷ lớp**, then return. Reopen the cancelled class and use **Khôi phục lớp**. Return to see availability again.
3. Set one attendee to **Có mặt** and choose **Lưu điểm danh**. Verify the count on return. Existing attendance rules now prevent cancellation.
4. Visit **Kinh doanh → Đối soát**, select **VietQR** and **Chờ đối soát**. In fresh demo storage, PT-502 can be reviewed and moves to **Đã đối soát**.

![Roster at tablet width](768-roster.jpg)

| One recorded arrival | Cancelled |
| --- | --- |
| ![Attendance](768-attendance.png) | ![Cancelled](768-cancelled.png) |

## Additional states

The following Chromium captures use temporary variations of the booking data in a local Vite session. The shipped timetable and member data are unchanged.

| Last seat booked | Full with a queue |
| --- | --- |
| ![Full](full.png) | ![Waiting](waiting.png) |
| **All seats available** | **No classes scheduled today** |
| ![No reservations](vacant.png) | ![Empty day](empty.png) |

An empty day links to the week. Booking and cancellation state lasts for the running page. Saved attendance uses existing local desk storage. Reloading can reset the bookings independently of the attendance records.
