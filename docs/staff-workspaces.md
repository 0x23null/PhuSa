# Task 5 review guide

Product and tests at [6280ae5](https://github.com/0x23null/PhuSa/commit/6280ae52cca91c4a38ca25622aeeceaed40a2b4b) on `codex/plan-05-staff-workspaces`. This is a local demo for Riverside at 18:02 on Tuesday, 29 December 2026.

## Walkthrough

Open **Cá nhân → Cài đặt → Ca làm việc** on Expo or the web demo. The web catalogue also opens `#staff-workspace`. **Đổi ca** clears the current selection and detail history. **Hội viên** exits. Back returns through the active workflow. Web Escape and Android hardware back follow this stack.

| Select | Try | Check |
| --- | --- | --- |
| Quản lý Riverside | Review shifts and unpaid or unsigned contracts. Open Lê Đức Thắng, confirm the 90-day extension, then open Trần Quốc Anh to settle completed freelance work. | Renewals retain the old and new end dates. Settled sessions leave the pending estimate. No funds move. |
| Vũ Khánh An | Find 0842, admit the member, issue and return A01, book 19:30 with Lê Đức Thắng. | The new slot appears for PT 1. Reception has no default billing grant. |
| Trần Quốc Anh | Open 18:30, record arrival and completion, save a training note. Compare with Nguyễn Mai Linh (employee). | One credit is used. The estimate adds 100,000đ per completed session. Only independent PTs have agreement and settlement history. |
| Nguyễn Minh Anh | Compare both Tuesday Yoga assignments. Save different attendance marks. Open Phạm Thảo Vy for the full Pilates class on 31/12. | Distinct rosters, three on the initial Pilates waitlist. Future or cancelled classes cannot take attendance. |
| Sale | As manager, choose **Thêm Sale mẫu**, confirm, then **Đổi ca → Trần Hà My**. Record 50,000đ against HD-103. | The manager's outstanding balance falls and a receipt appears in desktop Kinh doanh on web. Sale requires an explicit saved sales grant. |
| Phan Tuấn Kiệt | Attempt entry before renewal. Pause an active coach in the desktop directory in another tab. | Expiry and suspension deny access. Restoring the grant does not restore the old session. |

### Scope and storage

- The built-in manager (ID 0) models the unrestricted desk owner. Other identities use saved directory IDs and permissions. Query parameters cannot select an identity, session or roster. An active desktop permission preview blocks the selector. These controls illustrate access in a client-side demo. Production requires authenticated server-side authorization, transactional storage and audit records.
- Both renderers use the same schedule, records, policy and view controller in `apps/mobile/src/staff`. Coach 5 retains slots `1-0` and `1-2` after a rename. The manager distinguishes assignment from declared hours and current shift. The shift is 14:00–21:30. The 07:00–08:00 session warns **Ngoài giờ đã khai báo**. The 18:30–19:30 session fits. No substitute scheduling is implied.
- Web uses the desktop desk and directory keys on the same origin. Enrolment and cancellation follow the existing tab-local schedule. Native reads the local member booking projection when opening the desk. It has no desktop cancellation feed. Its separate `phusa_mobile_staff_v1` envelope stays local to that installation. No server or cross-device sync.
- On the selector, **Đặt lại dữ liệu nhân sự** requires confirmation. This resets the directory and desk, including related web admin edits. It leaves member settings, workouts and bookings alone. The existing preview revision marker clears the native envelope once when a new preview is applied. No payroll, signature, payment gateway or physical scanner is connected.

## Visual evidence

From left to right, manager, reception, gym PT, group coach and Sale. The web run used 390×844 with normal motion.

![Five web roles](staff-review/web.webp)

The Expo screen below ran at 320×568 with reduced motion in a temporary React Native Web host. It used the app fonts, a mocked router, provider and local storage, and simulated top and bottom insets. The host was external to the app. These are browser captures. Physical keyboard insets, screen readers, platform rendering and frame rates still need device QA.

![Five native screen projections](staff-review/native-host.webp)

Morning and evening Yoga, the Pilates waitlist and a revoked session on web.

![Class and permission states](staff-review/attendance.webp)

Renewal history, check-in and locker, keyboard focus on the PT note action, rejected amount and a partial receipt at 320×568.

![Short viewport actions](staff-review/actions.webp)

The desktop staff editor renamed coach 5, then suspended and reactivated the account. Cancelling the evening class in the same browser tab left the assignment visible and removed attendance controls.

![Renamed coach, suspension and cancelled roster](staff-review/sharing.webp)

## Reproduce

Run `node --test scripts/verify-staff-workspaces.mjs scripts/verify-demo-revision.mjs` and `node scripts/verify-mounted-staff.cjs` with root and mobile dependencies installed. After building the web demo, run `python3 scripts/verify-web-staff.py http://localhost:4173 /tmp/staff-captures` against the preview. This uses fresh Chromium contexts and writes screenshots outside the repository.
