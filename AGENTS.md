# Phù Sa

## Khi tiếp nối công việc

- Đọc [nhật ký triển khai](docs/work-log.md), cập nhật bằng tiếng Anh sau mỗi đợt thay đổi lớn. Ghi các luồng đã làm, tệp liên quan, giới hạn, kiểm tra đã chạy và việc còn lại.

- Đọc `git status`, lịch sử gần nhất và so sánh với `origin/main` sau khi fetch nếu có mạng. Giữ thay đổi đang làm và tính năng đã gộp. Không khôi phục cả file từ một nhánh cũ chỉ vì ảnh chụp hoặc bản tóm tắt khác với hiện trạng.
- Đối chiếu yêu cầu mới với [quy ước chuyển động](docs/motion-guidelines.md) và mã hiện tại. [Nhật ký dot](docs/dot-handoff.md) có nhiều phiên bản thử nghiệm nối tiếp nhau. Đọc kết luận sau cùng trước khi dùng lại thông số cũ.

## Chạy và kiểm tra

- Web dùng Vite, Tailwind và GSAP. Từ thư mục gốc, chạy `npm ci`, `npm run dev`. Kiểm tra bản phát hành với `npm run build` rồi `npm run preview`.
- Mobile dùng Expo Router, React Native, Reanimated và Skia. Trong `apps/mobile`, chạy `npm ci`, `npm run typecheck` và `npm start`. Giữ giao diện native. Bản preview phục vụ demo chủ động reset dữ liệu đúng một lần khi ID bản chạy thay đổi; mở lại cùng phiên bản vẫn giữ dữ liệu.
- GitHub Pages dùng Node 22 và chỉ cài gói ở thư mục gốc. Khi sửa cấu hình hoặc mã dùng chung, thử build trong một bản sao sạch chưa cài gói mobile. Giữ `base: './'` để tài nguyên chạy dưới `/PhuSa/`.
- Web dùng chung `launchBatch.ts`, `liquidMotion.ts`, `weeklyDial.ts` trong `apps/mobile/src/components/` và `apps/mobile/src/data/schedule.json`. Giữ phép tính chuyển động độc lập với DOM và API native, giữ chỉ thị `'worklet'`. Cấu hình esbuild của Vite cho phép biên dịch tệp này khi chưa cài Expo.
- Khi push lên `main`, kiểm tra workflow Pages. Nếu có thay đổi trong `apps/mobile/**`, kiểm tra thêm EAS Update trên kênh `preview`. OTA cần bản cài cùng kênh và runtime tương thích. Thay đổi mã native cần build lại ứng dụng.

## Kích thước và bố cục

- Demo hội viên trên desktop từ 768 px dùng khung ngoài 414 × 868 px, đệm 12 px mỗi cạnh, vùng ứng dụng 390 × 844 px. Giữ nguyên kích thước bố cục, thu đều cả hai chiều trên cửa sổ thấp bằng `fitPhone` trong `src/animations/frame.js` và `--phone-scale` trong `src/index.css`. Nếu đổi chiều cao khung, cập nhật cả hai nơi.
- Khi tính khoảng cách giữa các phần tử trong khung để chạy animation, dùng `frameRect` cho cả điểm đầu lẫn điểm cuối. Tránh trộn tọa độ màn hình đã thu nhỏ với tọa độ bố cục.
- Dưới 768 px, web hội viên dùng toàn màn hình với vùng an toàn của thiết bị. Quản trị dùng khung desktop riêng. Trên điện thoại, thông báo quản trị phải tự ẩn và không che thao tác chính.

## Điều hướng và chuyển động

- Đồng bộ luồng web (`src/main.js`, `src/screens/`) và mobile (`apps/mobile/app/`, `apps/mobile/src/components/`). Giữ bốn tab Trang chủ, Tập luyện, Đặt lịch, Cá nhân. Trợ lý có nút riêng. Tiến độ nằm ngay dưới thông tin cá nhân. Chạm số buổi tuần ở Trang chủ cũng mở Tiến độ. Quay lại đúng nơi đã mở và giữ thao tác Hiện mã QR độc lập. Vòng tiến độ dùng số buổi thật của tuần, tối đa một cung cho mỗi buổi mục tiêu, số đếm vẫn có thể vượt mục tiêu. Giữ đường dẫn cũ từ trợ lý và các màn chi tiết.
- Đặt lịch gồm Lớp nhóm (`#class-schedule`), PT 1:1 (`#pt-booking`) và Lịch của tôi (`#my-bookings`). Khi sửa dữ liệu, kiểm tra đặt trùng, hoàn buổi PT khi hủy và số chỗ khi rời danh sách chờ.
- Giữ màu đất nung, nền kem, sóng và logo PHUSA. Viết tiếng Việt ngắn, tự nhiên. Chỉ giữ thông tin cần để quyết định hoặc thao tác. Bỏ câu dẫn, lời quảng cáo, mô tả điều đã thấy và nội dung lặp giữa tiêu đề, nút, thẻ, biểu đồ hay thông báo. Trạng thái OTA sẵn sàng dùng đúng “Bấm lần nữa để cài đặt”. Giữ cảnh báo cần thiết khi thao tác bị chặn.
- Trên Trang chủ, chỉ ảnh đại diện mở Cá nhân. Phần đầu thẻ không có thao tác. Khi vượt mục tiêu tuần, dùng huy hiệu và hiệu ứng ngắn một lần cho mỗi mốc. Đăng xuất chỉ nằm trong Cài đặt.
- “Hoàn thành buổi tập” thay màn đang tập bằng Tiến độ. Quay lại không khởi tạo buổi tập. Ẩn thanh buổi tập thu gọn trong trợ lý và giữ thời gian, hiệp đã tập. Giữ linh vật tĩnh trên màn đăng nhập, tương tác ở phần giới thiệu và trợ lý.
- Thanh Atlas có nền nâu `#35251D`, icon kem `#FFF2E4`. Pill và hai giọt nối đuôi dùng chuyển sắc 125° từ `#F7BD89` sang `#E9A46E`, chữ và icon trên pill màu `#382113`. Chỉ giữ bóng dưới toàn thanh, bỏ bóng và viền sáng của pill. Giữ màu nâu và kem khi đổi tab, tránh đảo màu icon. Chiều rộng pill khi đứng yên bằng 42% vùng trong, tối đa 114 px, giãn tối đa 7% khi trượt. Vẽ thân và hai giọt bằng một đường Bézier chung trong `traceLiquid` cho SVG và Skia, tránh bộ lọc làm nhòe từng khung hình. Cho phép đổi đích giữa chuyển động, ổn định sau khoảng 600 ms. Đối chiếu `liquidNav.js` với `LiquidIndicator.tsx`.
- Màn mở app dùng logo xếp tầng màu kem trên nền nâu đất. Giữ logo ở giữa, thu nhẹ rồi phóng to và mờ dần trong tổng cộng 910 ms. Đồng bộ `splashReveal.js` với `AppSplashOverlay.tsx`, cho phép chạm bỏ qua và tôn trọng tùy chọn giảm chuyển động. Nút Bắt đầu trên onboarding khởi phát sóng tại nút, Bỏ qua đi thẳng tới đăng nhập. Khi thu gọn buổi tập, giữ tiêu đề, đồng hồ, thời gian nghỉ, các hiệp và vị trí cuộn khi mở lại.

## Mở app và dữ liệu đã lưu

- Khi mở app, dùng chung `launchBatch.ts` cho web và native. Thanh tải đếm tác vụ thành công. Khi thêm tài nguyên dùng lần đầu, cập nhật cả hai danh sách `launchAssets` và tái sử dụng đúng URL hoặc ảnh đã giải mã. Web chờ nhóm màn hội viên, quản trị trên desktop, font, ảnh và bố cục đầu. Native tải font, đọc AsyncStorage, giải mã ảnh, chuẩn bị Skia và chạy thử worklet song song. Giữ logo khi bàn giao từ splash hệ thống. Mốc 1.200 ms chỉ dự phòng tín hiệu bố cục bị mất, không bỏ qua tài nguyên đang tải. Sau 8 giây cho chọn Tiếp tục, khi lỗi có thêm Thử lại. Chạm logo chỉ bỏ qua chuyển động. Kiểm tra cache trống, mở lại, tải chậm, lỗi, giảm chuyển động và áp dụng OTA mới.
- Với kênh preview, mỗi bản chạy mới reset dữ liệu demo và đi lại splash → onboarding → đăng nhập; không reset khi chỉ tải OTA, mở lại cùng phiên bản, dev/production hoặc emergency fallback. Dùng ID bản chạy và marker riêng, chỉ xóa khóa dữ liệu demo và phản hồi. Tránh xóa cache, ghi lại toàn bộ dữ liệu ngay khi đọc hoặc chặn khởi động để chờ mạng OTA.
- Onboarding dùng bốn dải SVG tĩnh. Giữ chuyển động trên transform và opacity, điều hướng một lần khi sóng đã phủ màn hình, chỉ rút khi layout auth của đúng transaction đã sẵn sàng hoặc timeout phục hồi. Cache đo CTA từ layout và dừng chuyển động minh họa dưới lớp phủ. Tách trạng thái hiệu ứng khỏi dữ liệu hội viên trong `AppStateContext.tsx`.
- Ảnh Trang chủ và ảnh đại diện hội viên lấy từ `apps/mobile/assets/images/` để Vite đổi URL theo nội dung khi phát hành. QR hội viên và thanh toán dùng chung ảnh thử trong `apps/mobile/assets/qr/`. Kiểm tra hạn vé theo đồng hồ thực khi quay lại từ nền. Mã thử không cấp quyền ra vào và không chuyển tiền.

## Kiểm tra giao diện khi sửa luồng liên quan

- Thử cửa sổ 1366 × 768 và 1440 × 1000, điện thoại 390 × 844 và 320 × 568. Đổi kích thước ngay khi đang mở app. Kiểm tra cả `#admin-schedule` nếu thay đổi khung.
- Thử `?nav=atlas#home-d5` và `?nav=pill#home-d5`, đổi tab liên tiếp rồi kiểm tra tab cuối, vùng chạm và độ tương phản. Thử lại với chế độ giảm chuyển động. Kiểm tra đường quay lại khi đang chờ thanh toán.
- Khi báo kết quả, phân biệt kiểm tra web bằng mô phỏng kích thước, kiểm tra TypeScript và chạy app trên thiết bị thật.
- Chạy `node --test scripts/verify-mobile-parity.mjs scripts/verify-reveal-motion.mjs`, `node scripts/verify-reveal-provider.cjs` và `node scripts/verify-launch-gate.cjs`, `node --test scripts/verify-demo-revision.mjs` và `node scripts/verify-member-backdrop.cjs`, `node scripts/verify-fluid-handoff.cjs`, `node scripts/verify-onboarding-cta.cjs` từ thư mục gốc sau khi cài gói cho cả hai dự án.
- Chạy `python3 scripts/verify-demo-qr.py` và `python3 scripts/verify-web-demo.py`, `python3 scripts/verify-web-reset.py` (sau build, để `npm run preview` chạy tại cổng 4173 hoặc truyền URL làm đối số). Chỉ môi trường kiểm thử cần Python với `opencv-python-headless`, `numpy`, `playwright` và Chromium.
