# Motion spec — Phù Sa mobile

Thông số tham chiếu, không phải một con số cố định cho mọi hiệu ứng. Mỗi chuyển động phải có lý do, phản hồi càng sớm càng tốt, chuyển động lớn được phép có thêm thời gian, và không giữ người dùng chờ bằng một khoảng đứng yên không cần thiết.

## Nguồn tham khảo chính thức

- [Material Design 3 — Easing and duration](https://m3.material.io/styles/motion/easing-and-duration): tiêu chuẩn 300 ms, emphasized 500 ms; vào màn hình 250/400 ms tùy mức độ nhấn; thoát 200 ms. Phân biệt chuyển động tiện ích và chuyển động biểu cảm.
- [IBM Carbon — Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview): 70/110 ms cho phản hồi nhỏ, 150/240 ms cho chuyển động ngắn và mở rộng, 400 ms cho thay đổi lớn; 700 ms áp dụng cho làm mờ nền. Điều chỉnh theo kích thước và quãng đường.
- [Apple Human Interface Guidelines — Motion](https://developer.apple.com/design/human-interface-guidelines/motion): hiệu ứng có mục đích, không gây cản trở thao tác lặp lại và hỗ trợ giảm chuyển động.
- [Android Splash screen](https://developer.android.com/develop/ui/views/launch/splash-screen): tránh kéo dài animation mở app quá 1.000 ms; giữ tính liên tục giữa màn hệ thống và ứng dụng.
- [Android rendering performance](https://developer.android.com/topic/performance/vitals/render): ngân sách khung hình xấp xỉ 16,7 ms ở 60 Hz, 11,1 ms ở 90 Hz và 8,3 ms ở 120 Hz. Đo trên thiết bị thực tế.

## Timing cho Phù Sa

| Chuyển động | Mục tiêu | Ghi chú |
|---|---:|---|
| Press/toggle | 90–150 ms | Phản hồi bắt đầu ngay, ease-out; animation nhả có thể dùng spring. |
| Tab lịch/filter | 240–320 ms | Ngắt được khi người dùng chọn nhanh. |
| Atlas liquid nav | ~500–600 ms ổn định | Giữ spring, màu, shape và logic hiện hành. Không thay thuật toán nếu không có lỗi đo được. |
| App open | 910 ms | 300 ms hold, 170 ms thu nhẹ, 440 ms zoom; fade chồng từ 650 ms. Handoff PNG/vector nằm trong hold, không cộng thêm duration. |
| Onboarding slide | 500–650 ms | Lớp minh họa có độ trễ theo thứ tự, text 360 ms. |
| Onboarding fluid | App ~972 ms + thời gian chuyển route và bố cục | App chuẩn bị đăng nhập khi rảnh sau splash. Ba đầu sóng màu chạy liên tục trong 940 ms. Đuôi dải sáng bắt đầu rút trước khi đỉnh sóng khuất. Đuôi dải đồng lấy trung bình tiến độ sóng và nền để giữ chuyển động khi đăng nhập tải chậm. Riêng lớp nền che kín ở 470 ms, chờ màn đăng nhập hiện hành có bố cục và ổn định 32 ms, rồi rút trong 470 ms. Cache đo CTA, tạm dừng minh họa nền khi giao màn. Bốn dải tĩnh chỉ dùng transform/opacity; không dựng path hoặc Canvas mỗi frame. |
| QR pass entrance | 600–750 ms | Ticket và radial reveal chồng thời gian; sau khi mã hiện, ảnh giữ nguyên đủ sắc nét để quét. |
| Trợ lý demo | 1.000 ms hoặc 3 × 760 ms | Ánh đồng lướt một lần trên chữ của bước đang chạy. Khi tìm lớp, hiển thị lần lượt lịch lớp, đối chiếu lịch đã đặt và lọc chỗ trống. Thu gọn khi xong, chạm để xem lại. Dùng chữ tĩnh khi giảm chuyển động. |
| Check-in signature | ~1.540 ms | Hiệu ứng thương hiệu ít lặp lại; CTA sau khi hoàn tất. |
| Payment compact | ~1.060 ms | Có phản hồi ngay; tránh trì hoãn xác nhận. |

## Handoff splash

Khi mở mới, giữ logo ở tâm và đặt thanh đồng 116 × 3 bên dưới. Mỗi tác vụ hoàn tất đóng góp một phần bằng nhau. Chỉ làm mượt chuyển động giữa hai giá trị đã xác nhận trong 135 ms. Giữ nguyên logo nếu đang chờ tài nguyên. Thời lượng 910 ms mô tả chuyển động thương hiệu, thời gian chờ phụ thuộc thiết bị và mạng. Chỉ bắt đầu hiệu ứng vào màn khi splash bắt đầu tan. Tôn trọng giảm chuyển động ngay cả khi phải chờ tải.

Sau 8 giây cho chọn **Tiếp tục**. Khi tải lỗi, hiện thêm **Thử lại**. Web nạp lại trang để lấy lại các module lỗi. Native chỉ chạy lại tác vụ thất bại. Phát lại từ Cài đặt dùng tài nguyên trong phiên.

APK hiện cấu hình `imageWidth: 180` với PNG 512×512. Logo nằm trong vùng alpha 416×224, centered. JS dùng đúng PNG khi bàn giao và căn vector theo tỷ lệ thực của logo (rộng danh nghĩa 146,25 dp). Fade chéo trong khoảng giữ nguyên logo trước khi zoom; không đổi runtime native hay APK. Android 12+ có thể áp dụng kích thước/mask riêng, vì vậy cần quay cold-start từ màn hình chính để kiểm tra nối hình trên thiết bị thật.

## Nghiệm thu

- Quay cold-start và replay onboarding từ cùng model máy; ảnh hệ thống → logo → Home/auth phải giữ tâm, hình dạng và kích thước liên tục.
- Mở onboarding → Bắt đầu nhiều lần và ở Reduce Motion: không ló nền, không đứng ở màn che, không chạy native fade chồng lên fluid.
- Thử chuyển tab liên tiếp; bảo đảm pill đúng thiết kế gốc và luôn kết thúc tại tab được chọn.
- Đo frame-time/jank với Android system trace hoặc GPU Rendering, ghi model, refresh rate, runtime và OTA ID. Không kết luận FPS chỉ dựa vào typecheck hoặc export.
- Không kéo dài thời gian chỉ để che giật, ưu tiên cache hình học, transform/opacity chạy UI thread và không render các lớp bị che.
