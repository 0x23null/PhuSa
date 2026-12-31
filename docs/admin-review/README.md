# Phù Sa admin review

Review the code at [9adcff9](https://github.com/0x23null/PhuSa/commit/9adcff93f6faf12cf0faf6b2e71ebba0f67eed43) on `codex/admin-cris`. Use QA commit `3d5ce80` or later for the corrected tablet assertion. The branch includes `3cdf0cb`. The previous review stopped at `3ce5deb`. Use a fresh Chromium context for the amounts below. Member Reset preserves admin storage.

## Dashboard review

Open `#admin-dashboard`. The photo opens reception. Select the daily total for today’s receipts or the chart for the monthly report. The membership ring opens valid cards, including those about to expire. Its lower row opens December joins. VietQR opens pending transactions, then switches to reviewed transactions when the queue clears. The alert card links to expiring members and unpaid contracts.

| Main · 3cdf0cb | Previous · 3ce5deb | Review · 9adcff9 |
|---|---|---|
| ![Original bento](baseline.webp) | ![First review](previous.webp) | ![Restored bento](1440-dashboard.webp) |
| [Original at 768](baseline-768.webp) | [Previous at 768](previous-768.webp) | [Review at 768](dashboard-768.webp) |

## Round two walkthrough

| Start | Actions | What to check |
| --- | --- | --- |
| Dashboard | Open **Đối soát VietQR** with Enter. Open PT-502 and press Escape. Reopen, review and confirm. | Focus returns to the row. The pending amount drops from 3,250,000đ to zero. No second receipt is issued. |
| **Kinh doanh → Đối soát** | Switch from December to today. Record a 200,000đ card expense, filter by card and reconcile. | Initial December receipts total 16,230,000đ. Today's gross is 4,050,000đ. After both expenses the day balance is 3,500,000đ. Filters and search scope all three totals. |
| **Hội viên** | Add a member and create Tiêu chuẩn for one month. Select **Chưa ký**, collect 590,000đ, reopen the contract from the receipt and sign. | Access remains off until both conditions hold. Expiry becomes 29 January. The profile preserves the buyer, term and receipt. |
| Active Standard profile | Choose **Nâng cấp Premium**, confirm the fee and settle. Renew one month on the same tier and settle. | The inclusive 32-day upgrade costs 320,000đ. It keeps the original end date. Renewal adds a term from 30 January through 28 February. |
| Same profile | Buy five PT sessions, place the card on hold, open reception, resume and transfer to expired member 0675. | The donor loses access and the five credits. The recipient gets the remaining term and all five credits. The scanner accepts the recipient once. Payment ownership stays unchanged. |
| **Hội viên → Cần nhắc** | Open 0824 for a birthday and PT reminder, then 0419 for expiry. Check 0842 for gym history and measurements. | Saved previews appear in the profile and disappear from the due list. No delivery takes place. |
| **Lịch lớp & PT** | Complete the arrived 17:00 session and open **Kinh doanh → Đối soát → Hoa hồng PT**. | Estimated commission goes from 100,000đ to 200,000đ without changing the cash ledger. |

| [Day or month report](report.webp) | [Paid and awaiting signature](unsigned.webp) |
|---|---|
| ![Report](report.webp) | ![Signature state](unsigned.webp) |
| [Transfer confirmation](transfer.webp) | [Donor at reception](transferred.webp) |
| ![Transfer](transfer.webp) | ![Transferred card](transferred.webp) |
| [Training history](profile.webp) | [Local reminder](reminder.webp) |
| ![Profile](profile.webp) | ![Reminder](reminder.webp) |

## Demo rules

- The signature selector defaults to a recorded demo signature. Choose **Chưa ký** to exercise the pending state. Existing version-one receipts and granted credits are preserved. A cross-tier renewal already on file (HD-103) keeps Standard until Premium starts on 2 January. Earlier illustrative December sales are seeded only in new storage.
- A hold lasts 7, 14 or 30 days. Early release restores only elapsed days. The desk clock is fixed, so an immediate release restores zero. The due-date path is exercised with a dated test fixture.
- A transfer moves one complete remaining card, including unused PT credits, to an expired or unassigned member. Resolve open PT bookings, locker assignments and pending contracts first. No onward transfers or transfers during a scheduled tier change. Group roster history remains with its original participant.
- Traffic starts from a mid-shift count including walk-ins. Members in the ring come from the smaller CRM sample. The revenue plot groups receipts by five-day intervals. Commissions use a flat demo rate per completion.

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

Install the root and mobile dependencies for the full component suite. The web build itself needs only the root lockfile. Run the root Vite build and preview with Node 22 and the browser test dependencies in AGENTS.md. In another terminal run the following commands. The last three accept a separate output folder for PNG evidence.

```sh
node --test scripts/*.mjs
for script in scripts/verify-*.cjs; do node "$script"; done
python3 scripts/verify-demo-qr.py
python3 scripts/verify-web-demo.py
python3 scripts/verify-web-reset.py
python3 scripts/verify-web-admin.py http://localhost:4173 /tmp/phusa-proof
python3 scripts/verify-admin-layout.py http://localhost:4173 /tmp/phusa-proof
python3 scripts/verify-web-lifecycle.py http://localhost:4173 /tmp/phusa-proof
```

The clock is fixed at 29 December 2026, 18:02 ICT. Arrival and completion are manual demo actions. Admin records persist in browser storage. The role preview, member booking sets and scanner are simulations. A real deployment needs authenticated authorization, transactional writes, conflict resolution and integration with payment, booking and access-control services.
