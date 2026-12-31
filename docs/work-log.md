# Nhật ký triển khai Phù Sa

Đọc [AGENTS.md](../AGENTS.md) và kiểm tra `git status`, `git log` cùng workflow gần nhất trên main trước khi tiếp tục. Một mục hoàn thành cục bộ chưa xác nhận phát hành.

## Góp ý và báo lỗi

- Từ Cá nhân vào `#feedback` hoặc `/feedback`. Bản web ở `src/screens/feedback.js` và `feedback.css`, bản Expo ở `apps/mobile/app/feedback.tsx`. Cả hai dùng quy tắc và minh họa chung trong `apps/mobile/src/data/feedback.ts` và `components/feedbackArt.ts`.
- Có hai bản nháp riêng khi chuyển loại trong cùng một lần mở, gợi ý theo khu vực, chọn nhanh máy, mã phiếu và lịch sử có thể mở rộng. Lưu phiếu theo mã hội viên trong localStorage hoặc AsyncStorage. Dữ liệu riêng trên từng thiết bị.
- Giới hạn bản demo gồm ảnh mẫu, danh sách máy thay cho camera và lựa chọn nhận tin lưu trên phiếu. Chưa có API gửi phiếu, tải ảnh hay gửi thông báo. Giữ tương thích với runtime 1.0.0.
- Đã kiểm tra build Pages sạch ở đường dẫn /PhuSa/, TypeScript, export Expo iOS và Android, các bài kiểm tra trong AGENTS.md và thao tác React với bộ nhớ mô phỏng. Cần kiểm tra bàn phím và chuyển động trên điện thoại thật.

## Tiếp theo

- Cập nhật Tiến độ trên web và native với ba vòng hoạt động và đồ thị đường nhỏ. Phân biệt dữ liệu tuần và tháng, giữ mục tiêu, lịch sử, quay lại và hai lối vào hiện tại.
- Thêm màn Nhân sự cho quản trị desktop, gồm PT tự do và nhân viên cơ sở.
