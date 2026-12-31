# Phù Sa admin review

Candidate [cffeefb](https://github.com/0x23null/PhuSa/commit/cffeefbdb23f4e3456cbb6fb8d12bd4cbc1a7053) is based on main `3cdf0cb`. This is a local UI prototype. Use a fresh browser context to repeat the seeded scenarios. The existing member Reset deliberately preserves admin records.

## Review paths

| Start | Actions | Expected result |
| --- | --- | --- |
| `#admin-members` | Add a member, create a three-month Premium contract and record 400,000đ. Open **Kinh doanh → Cần thu** and settle the balance. | 2,000,000đ remains after the first receipt. The second activates membership through 29 March 2027. |
| Member detail | Assign A01. Try to freeze the card. Release A01 and switch it to maintenance. | Freeze is blocked until the locker is returned. The locker grid and dashboard reflect availability. |
| `#admin-sales?tab=products` | Receive two SP03 units. Attempt to sell three. Then sell both with two SP01 units. | Invalid quantity leaves stock unchanged. A 390,000đ receipt reduces SP03 to zero and SP01 to 34. |
| `#admin-schedule` | Book Quân with Quốc Anh at 18:30. Switch to Đức Thắng, mark arrival and complete. Mark attendance for today's Yoga class and reload. | Clash blocked. One credit consumed. Saved marks persist. Group cancellation and reinstatement update the member booking view in the same page session. |
| `#admin-qr-scanner` | Select an expired card, renew and settle, return and admit. Repeat with a frozen card and resume. | The scanner returns to the right ID. A repeated admission cannot count twice. |
| `#admin-staff` | Open **Phân quyền** for Vũ Khánh An. Grant sales and revoke members. Use **Xem thử**, then open the member route. | Sales opens, member access is denied. **Thoát xem thử** returns to the selected employee. |

## Browser captures

Chromium screenshots from the clean production build. The layout suite uses reduced motion for stable geometry. The workflow suite uses an independent browser context, so the randomized primary member can differ between runs.

| [Dashboard · 1440 × 1000](1440-dashboard.webp) | [Reception · 1366 × 768](1366-qr-scanner.webp) |
|---|---|
| ![Dashboard](1440-dashboard.webp) | ![Scanner controls](1366-qr-scanner.webp) |
| [Partial payment](balance.webp) | [Itemized sale](pos.webp) |
| ![Balance](balance.webp) | ![Receipt](pos.webp) |
| [Permissions · 768 × 768](768-permissions.webp) | [Products · 768 × 768](768-products.webp) |
| ![Staff access](768-permissions.webp) | ![Inventory](768-products.webp) |
| [Class attendance](attendance.webp) | [Phone gate · 390 × 844](390-mobile.webp) |
| ![Roll call](attendance.webp) | <img alt="Desktop only" src="390-mobile.webp" width="175"> |

## Reproduce

Run the root Vite build and preview with Node 22 and the browser test dependencies in AGENTS.md. In another terminal run the following commands. The last two accept a separate output folder for PNG evidence.

```sh
node --test scripts/verify-admin-desk.mjs
python3 scripts/verify-web-demo.py
python3 scripts/verify-web-reset.py
python3 scripts/verify-web-admin.py http://localhost:4173 /tmp/phusa-proof
python3 scripts/verify-admin-layout.py http://localhost:4173 /tmp/phusa-proof
```

The clock is fixed at 29 December 2026, 18:02 ICT. Arrival and completion are manual demo actions. Admin records persist in browser storage. The role preview, member booking sets and scanner are simulations. A real deployment needs authenticated authorization, transactional writes, conflict resolution and integration with payment, booking and access-control services.
