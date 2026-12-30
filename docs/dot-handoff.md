# Phù Sa: kiểm tra bản mobile trên nhánh dot

Điểm gốc trước đợt thay đổi đầu: `127135c`. Không thay runtime native hay cấu hình OTA. Trang chủ dùng **Mật độ phòng**. Mục tiêu của vòng này là đối chiếu ba trang onboarding với web và giữ chất chuyển động của vé hội viên mà người dùng thích ở OTA có đuôi `66ee`, nhưng thay hình minh họa trên **vé thực tế** bằng ảnh QR quét được.

## Kiểm tra tự động, không phát hành

Chạy tại thư mục gốc repo, sau khi cài dependency theo cả hai lockfile. Hai bản export là kiểm tra đóng gói; thành công **không** chứng minh bố cục, thao tác hay tốc độ trên điện thoại.

```sh
node --test scripts/verify-mobile-parity.mjs scripts/verify-reveal-motion.mjs
node scripts/verify-reveal-provider.cjs
python3 scripts/verify-demo-qr.py   # Cần opencv-python-headless ở môi trường Python dùng để QA.
npm run build
(cd apps/mobile && npm run typecheck)
(cd apps/mobile && CI=1 EXPO_NO_TELEMETRY=1 npx --no-install expo export --platform android --platform ios --output-dir "$(mktemp -d)")
```

- Bộ kiểm tra Node chạy hàm bố cục thật trên năm khung nhìn và đối chiếu tất cả buổi học, ID, chỗ trống, lịch đặt ban đầu với dữ liệu chung của web. Bài kiểm tra hình học không đo kích thước chữ sau khi hệ điều hành render.
- Bài kiểm tra QR đọc **các byte PNG được đưa vào ứng dụng**; không tạo mã mới để tự kiểm. Ảnh vé hội viên phải trả về `PHUSA-DEMO:MEMBER:PS-2026-0842`; ảnh thanh toán phải trả về `PHUSA DEMO ONLY - NO PAYMENT`. Cả hai là dữ liệu tĩnh cho bản demo, không có chức năng xác thực hay chuyển tiền.

## Nghiệm thu trên bản preview cài trên máy

Ghi bốn thông tin mỗi lần thử: model điện thoại, kích thước/font scale, phiên bản runtime, ID cập nhật trong Cài đặt. Phân biệt ba mốc: bản web (mẫu onboarding), OTA có đuôi `66ee` (cảm nhận chuyển động QR), và bản đang thử. So sánh cùng một thao tác từ cùng màn; không dùng ảnh QR của slide giới thiệu để đánh giá khả năng quét.

| Luồng | Thao tác | Kết quả cần thấy |
|---|---|---|
| Onboarding | So cùng trang web ở 320×568 và 390×844; thử vuốt ngang, bấm các chấm, Tiếp tục, Bắt đầu, Bỏ qua. Lặp với chữ lớn và giảm chuyển động. | Đúng thứ tự vé, lịch, trợ lý. Không mất mô tả, CTA hoặc dấu tiếng Việt; vẫn đọc được hết khi cần cuộn. Vào đăng nhập đúng một lần. Màn giới thiệu không lặp lại khi khởi động sau khi đã hoàn tất. |
| Vé QR | Từ Trang chủ chọn Hiện mã QR. Quan sát chuyển động mở vé, quét bằng điện thoại thứ hai sau khi hiện xong. Chuyển app ra nền hơn 24 s, quay lại, thử làm mới. | Ảnh rõ, nền giấy không có góc vuông nhô ra ngoài khung bo tròn (kiểm cả lúc hé mở và giảm chuyển động) và đọc đúng payload; ở trạng thái hết hạn không còn ảnh quét được. Làm mới khởi động lại thời hạn demo, không cấp chứng thực thật. Giảm chuyển động vẫn thấy mã. Kiểm riêng điện thoại nhỏ: QR, tên hội viên và hai nút bên dưới không đè nhau. |
| Check-in vs. thanh toán | Chạm mã hội viên đang hiệu lực, sau đó thử riêng quy trình mua gói. | Check-in dùng hiệu ứng sediment chữ ký khoảng **1540 ms**; chỉ **Gia hạn/Gói PT** dùng bản gọn khoảng **1060 ms**. Các nút xác nhận chỉ hoạt động khi phủ màn và nội dung đã hiện. Đây là thời lượng hiệu ứng sau xác nhận, không phải thời lượng mở ảnh QR. |
| Lịch | Đổi nhanh ba tab và bảy ngày, kiểm tra khung giờ, đặt rồi hủy lớp thường/danh sách chờ. Mở PT, thử giờ mặc định và chọn lại đúng buổi đã đặt. Đóng/mở app. | Pill theo lựa chọn, lịch và chỗ trống nhất quán. Không trừ buổi PT hai lần cho cùng lịch; hủy hoàn một buổi. Lịch đã lưu còn sau khi mở lại app. |
| Gia hạn/Gói PT | Chọn gói, đổi gói, mở mã, thử thất bại/quay lại, nhấn xác nhận hai lần, thử thoát trong lúc xử lý. | Không yêu cầu chuyển tiền thật. Giá, gói, hạn thẻ/số buổi đúng với lựa chọn; thất bại, thoát trước khi hoàn tất hoặc bấm hai lần không cộng thừa quyền lợi. |
| Trợ lý | Gửi liên tiếp hai tin, tạo trò chuyện mới khi đang suy nghĩ, sau đó gửi một tin và quay lại ngay. Nhấn ô nhập khi màn trống và khi có nhiều tin, mở/đóng bàn phím. | Có phản hồi riêng đúng câu, không có tin cũ chen vào trò chuyện mới. Ô nhập luôn ngay trên bàn phím, cuộn đến tin gần nhất, gửi không tự đóng bàn phím, đóng bàn phím khôi phục bố cục. |
| Trang chủ/Tập luyện/Cá nhân | Kiểm tra Mật độ phòng; bắt đầu, thu nhỏ và tiếp tục tập; mở trang cá nhân. | Đúng nhãn; nút Bắt đầu/Tiếp tục dùng được, không tạo buổi trùng. Trang cá nhân không hiện badge trạng thái cũ. |

## Đợt tối ưu reveal sau bản OTA thẻ hội viên 06b82d24

Mã nguồn trước tối ưu ở branch dot: `6d9a010`. Số liệu dưới đây là kiểm tra cấu trúc công việc CPU/JSI theo mã nguồn, **không phải đo FPS, độ trễ thực tế hoặc bộ nhớ trên Android/iOS**.

- Sediment: trước có 4 phép tạo path mỗi frame và tối đa 172 đỉnh lấy mẫu (319 phép sin của đường contour) cho bản chữ ký, 104 đỉnh cho bản gọn. Sau: 4 contour tĩnh tối đa 65 điểm mỗi contour tạo khi khởi tạo/thay đổi kích thước; frame chỉ tịnh tiến contour. Canvas lớn được bỏ khi hoàn tất che phủ. Test kiểm vùng che cuối và biên dư ngang/dọc trên nhiều kích thước.
- Onboarding: trước 4 path builder mới mỗi frame, nhiều lệnh vẽ cho mỗi path. Sau lưu 25 keyframe mỗi lớp (100 path/lần khởi tạo hoặc resize), nội suy native giữa hai khung; kiểm hình học khởi tạo, khung che toàn màn trước khi chuyển route và kết thúc ribbon. Không còn điều hướng bằng timer chạy độc lập với hiệu ứng phủ màn. Số path cache là đánh đổi bộ nhớ/công việc khởi tạo để giảm công việc dựng path mỗi frame, không phải khẳng định hiệu quả thiết bị.
- Ask: không còn canvas toàn màn thay đổi bán kính lại mỗi frame; scale disc đã raster hóa, chỉ điều hướng sau callback đạt phủ màn, sau đó mới fade. Reveal context tách khỏi state dữ liệu chính: test React provider xác nhận không render lại màn thường do mở/đóng overlay, callback thực hiện đúng một lần, trigger trùng và callback cũ bị bỏ qua.
- QR: mã PNG đứng yên; một gradient GPU hé mở từ tâm, bo clip bên trong để không cắt bóng ngoài. Kiểm lại quiet zone khoảng bốn module và giải mã model bo góc ở density 1x/2x. Đây chỉ là mô phỏng pixel, không kiểm Surface/TextureView, viền chống răng cưa thật hay camera.

Nghiệm thu bổ sung: quay màn hình từ Bắt đầu/Ask tới màn đích (đặc biệt Android yếu), bấm liên tục, thoát khi hiệu ứng chạy, đưa app ra nền rồi trở lại, bật giảm chuyển động; màn cũ không được lóe giữa hai route, không xuất hiện màn tối mắc kẹt hoặc điều hướng hai lần. Khi thử QR: nhìn rõ bốn góc suốt chuyển động, chờ hết hạn ở nền, làm mới nhiều lần, quét ảnh sau khi veil đã rút hoàn toàn. Chỉ kết luận về độ mượt sau khi thử trên máy thật.

## Main, OTA và đường lui

Trong repo, workflow `.github/workflows/mobile-eas-update.yml` chỉ tự chạy khi **push lên main có thay đổi trong apps/mobile/**; workflow phải thành công mới có bản OTA trên kênh **preview**. App không đọc Git và không đổi ngay khi tạo nhánh, merge local hay checkout commit. Bản preview có runtime tương thích kiểm tra cập nhật lúc khởi động, và có thể cần mở lại sau khi tải xong. Web triển khai riêng qua GitHub Pages; bản cài trên kênh production không tự nhận preview.

Trước khi phát hành, ghi lại commit main, ID nhóm OTA tốt gần nhất, kênh và runtime. Nếu cần khôi phục mã nguồn, dùng commit revert nhắm đúng thay đổi, không reset/force-push làm mất thay đổi khác. Nếu bản lỗi đã lên máy, khôi phục **bản OTA tương thích trên đúng kênh** (ví dụ republish nhóm tốt đã ghi nhận), hoặc kiểm tra workflow từ commit revert đã xuất bản lại. Xác nhận ID cập nhật đang chạy **trên máy** sau khi tải và mở lại; việc revert Git một mình không phải bằng chứng app đã trở về bản tốt.
