# Phù Sa — bàn giao branch dot

Branch `dot` bắt đầu từ `127135c3` của main. Không thay đổi Atlas nav, logo splash, runtime native hay cấu hình OTA. Web vẫn giữ bốn tab và màu thương hiệu đã chốt.

## Các thay đổi
- Đặt lịch: animate index bằng shared value độc lập rồi tính tọa độ theo chiều rộng track; giảm thời gian chuyển, tôn trọng giảm chuyển động.
- Tập luyện: nút Bắt đầu/Tiếp tục rộng hết thẻ. Cá nhân: bỏ badge trạng thái. Trang chủ: dùng “Lượng người theo giờ”.
- Trợ lý: hiện “Đang suy nghĩ” và ba chấm trước phản hồi demo; dọn timer khi reset hoặc rời màn.
- Onboarding: đồng bộ thêm nền sáng, vòng tròn, chi tiết thẻ và CTA với web; giữ luồng bỏ qua/đăng nhập; xử lý kích thước màn thay đổi.
- Gia hạn/Gói PT: dùng chung header, emblem, carousel quyền lợi, thẻ chọn gói màu đất nung và danh sách quyền lợi; giá và mã tham chiếu vẫn lấy từ gói đã chọn.
- QR: ảnh mã chuẩn với payload `PHUSA-DEMO:MEMBER:PS-2026-0842` và `PHUSA DEMO ONLY - NO PAYMENT`. Đây là mã tĩnh để test UI, không phải thông tin check-in thật hay yêu cầu thanh toán.
- Rút ngắn xác nhận demo xuống 1,1 giây; sediment reveal khoảng 960 ms, giảm số điểm đường sóng. Chặn xử lý thanh toán demo hai lần.

## Kiểm tra trên thiết bị
1. Mở Đặt lịch, đổi nhanh ba tab và bảy ngày, xoay màn; xem pill theo đúng tab/ngày và không xuất hiện nhảy vị trí.
2. Thử đặt trùng, hủy lớp/PT; xác nhận dữ liệu và số buổi còn lại.
3. Mở onboarding ở màn nhỏ, vuốt/nhấn Tiếp tục, Bỏ qua và Bắt đầu; kiểm tra hiệu ứng sóng và chế độ giảm chuyển động.
4. Gửi hai câu hỏi liên tiếp và reset trợ lý ngay lúc đang nghĩ; không được xuất hiện trả lời cũ sau reset.
5. Chọn từng gói Gia hạn/Gói PT, quay lại từ VietQR, chọn lại; xác nhận giá và mã tham chiếu đúng gói. Nhấn xác nhận và thoát ngay để thử hủy; thử thanh toán thành công một lần. Mọi giao dịch đều là demo.
6. Dùng camera quét hai ảnh QR dưới ánh sáng thực tế; thử mã hội viên hết hạn và làm mới.
7. Đo độ mượt thực tế (nhất là thiết bị Android cấu hình thấp); kiểm tra 320 × 568, 390 × 844 và các thiết bị có safe area.

TypeScript và Expo export không thay thế kiểm tra trực tiếp trên điện thoại. Không phát hành EAS OTA hay merge main tự động từ branch này.
