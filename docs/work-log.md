# Nhật ký triển khai Phù Sa

Đọc [AGENTS.md](../AGENTS.md) và kiểm tra `git status`, `git log` cùng workflow gần nhất trên main trước khi tiếp tục. Một mục hoàn thành cục bộ chưa xác nhận phát hành.

## Góp ý và báo lỗi

- Từ Cá nhân vào `#feedback` hoặc `/feedback`. Bản web ở `src/screens/feedback.js` và `feedback.css`, bản Expo ở `apps/mobile/app/feedback.tsx`. Cả hai dùng quy tắc và minh họa chung trong `apps/mobile/src/data/feedback.ts` và `components/feedbackArt.ts`.
- Có hai bản nháp riêng khi chuyển loại trong cùng một lần mở, gợi ý theo khu vực, chọn nhanh máy, mã phiếu và lịch sử có thể mở rộng. Lưu phiếu theo mã hội viên trong localStorage hoặc AsyncStorage. Dữ liệu riêng trên từng thiết bị.
- Giới hạn bản demo gồm ảnh mẫu, danh sách máy thay cho camera và lựa chọn nhận tin lưu trên phiếu. Chưa có API gửi phiếu, tải ảnh hay gửi thông báo. Giữ tương thích với runtime 1.0.0.
- Đã kiểm tra build Pages sạch ở đường dẫn /PhuSa/, TypeScript, export Expo iOS và Android, các bài kiểm tra trong AGENTS.md và thao tác React với bộ nhớ mô phỏng. Cần kiểm tra bàn phím và chuyển động trên điện thoại thật.

## Tiến độ

- Commit trước `d71d03e` chứa Góp ý. Tiến độ giữ route `#progress-tab` và `/progress`, lối vào từ Trang chủ và Cá nhân. Biểu đồ mới nằm trong `src/screens/activity.js`, `activity.css` và `apps/mobile/src/components/Activity.tsx`. Hai nền tảng dùng chung `apps/mobile/src/data/progressMetrics.ts`.
- Vòng ngoài dùng mục tiêu số buổi của hội viên. Hai mục tiêu demo khác là 16 tấn và 180 phút mỗi tuần. Ba buổi mẫu dài 48, 52 và 45 phút, tổng tháng là 760 phút. Tỷ lệ giữa vòng là trung bình của ba tỷ lệ giới hạn ở 100%. Giữ số liệu thực kể cả khi vượt mục tiêu.
- Buổi mới cập nhật vòng, thời lượng tháng và khối lượng tuần. Biểu đồ sức mạnh dùng bốn mốc mẫu của từng bài. Chạm từng mốc để xem số liệu. Kiểm tra thêm bằng `scripts/verify-mobile-parity.mjs` và `scripts/verify-web-demo.py`.
- Đã chạy TypeScript, export Android và iOS, kiểm thử dữ liệu và xem ảnh Chromium. Cần kiểm tra lại toàn bộ luồng sau khi tích hợp màn quản trị.

## Bàn giao lúc 19:54 giờ Việt Nam

- Góp ý và Tiến độ đã chốt mã. Kiểm tra hai workflow của commit bằng GitHub Actions trước khi xác nhận phát hành.
- Đang làm Nhân sự cho quản trị web desktop. Hai tệp cục bộ `src/screens/admin.js` và `src/screens/registry.js` đã có thay đổi chưa commit, tách menu dùng chung và khai báo `#admin-staff`. Nếu tiếp quản từ main khi chưa có phần này, tạo lại mục Nhân sự cạnh Lịch lớp & PT trong thanh bên và khai báo màn trong registry.
- Tiếp tục với `src/screens/adminStaff.js` và `adminStaff.css`. Cần xuất `staff` và `mountStaff` cho màn quản lý PT tự do và nhân viên. Làm tìm kiếm, lọc, xem chi tiết, thêm, sửa ca, hạn hợp tác và tạm ngưng. Lưu bản demo cục bộ. Kiểm tra desktop, tablet và điều hướng các màn quản trị cũ. Đừng đẩy import dở dang.
