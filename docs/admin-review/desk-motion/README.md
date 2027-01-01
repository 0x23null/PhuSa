# Dashboard motion review

[Play the sampled sequence](desk-motion.mp4) · [Work log](../../work-log.md) · [Regression script](../../../scripts/verify-web-desk-motion.py)

Start at `#admin-dashboard`. Press Enter on **Lớp hôm nay**. The class name travels from the card to the live attendance dialog. Escape or × returns to that session in the agenda. Open it again from the row or choose **← Tổng quan** to return to the original tile. Browser Back from the open roster goes straight to the dashboard. Forward restores the destination.

| Opening at 100 ms | Opening at 200 ms |
|---|---|
| ![Class heading moving with the expanding surface](open-100.jpg) | ![Roster controls become readable](open-200.jpg) |
| Escape to the agenda at 100 ms | Return to the dashboard at 100 ms |
| ![Title approaches the matching Yoga session](close-100.jpg) | ![Title returns to the original class card](return-100.jpg) |

The video also follows the [monthly total](report-100.jpg) into **Đối soát** and back. For these 1366×768 captures, Chromium paused the native pseudo-element animations at readiness. We sampled their timelines every 20 ms and held settled screens for review. This shows composition and trajectory. It cannot establish real-time frame rate, input latency or device performance.

## What moves

| Dashboard action | Mounted destination |
|---|---|
| Lớp hôm nay | Roster and class name, or matching agenda row after dismissal |
| Check-in | Scanner and reception visit count |
| Mức đông theo giờ | Scanner at reception |
| Doanh thu hôm nay | Receipt filter |
| Tháng 12 | Reconciliation summary and collected total |
| Hội viên hoạt động, Khách mới tháng 12, Thẻ sắp hết hạn | Member search and corresponding result count |
| Còn phải thu | Receivables tab |
| Buổi PT hôm nay | PT agenda heading when visible |
| Tủ trống | Locker tab |
| Sắp hết hàng | Stock search and result count |

The existing router resolves the destination module first. The [same-document View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) captures the two real DOM states across one commit. The panel clips its contents at natural size during travel. Where the same title or metric exists at both ends it moves independently. This avoids stretching a short tile into a tall list. The dashboard entrance, tile stagger and dialog rise stay out of that transaction.

Following the [motion guidelines](../../motion-guidelines.md), large changes take 410 ms to open and 340 ms to return, with no hold in the UI. A new action, resize or change in motion preference can skip the active transition. With reduced motion, an unsupported API, an unavailable class or an offscreen anchor, the existing route still works without shared travel. Directory return context is scoped to the live tab.

## Reproduce

Run a production preview and use Playwright Python with Chromium.

```sh
python scripts/verify-web-desk-motion.py http://localhost:4173 /tmp/desk-motion
```

[1440×1000](1440-motion.json) · [1366×768](1366-motion.json) · [768×768](768-motion.json)

These traces came from unpaused Chromium 156. Times are browser performance timestamps in milliseconds. Rectangles give x, y, width and height in CSS pixels. The first five trips are Enter, Escape, Enter from the row, dismiss and return to dashboard. At all three sizes the final class card matched its original bounds exactly. The largest difference between a recorded destination and the browser's final keyframe was 0.5 CSS px. Touch can measure the pressed source at 98% before the browser snapshots the released button. The 1366 trace also includes all other buttons and deliberate interruptions. An aborted capture is expected when a newer request wins.
