# Phù Sa

## Chạy và kiểm tra

- Web dùng Vite, Tailwind và GSAP. Từ thư mục gốc, chạy `npm ci`, `npm run dev`. Kiểm tra bản phát hành với `npm run build` rồi `npm run preview`.
- Mobile dùng Expo Router, React Native, Reanimated và Skia. Trong `apps/mobile`, chạy `npm ci`, `npm run typecheck` và `npm start`. Giữ giao diện native và dữ liệu đã lưu trong `AppStateContext.tsx` khi nâng cấp.
- GitHub Pages dùng Node 22 và chỉ cài gói ở thư mục gốc. Khi sửa cấu hình hoặc mã dùng chung, thử build trong một bản sao sạch chưa cài gói mobile. Giữ `base: './'` để tài nguyên chạy dưới `/PhuSa/`.
- Web nhập trực tiếp `apps/mobile/src/components/liquidMotion.ts` và `apps/mobile/src/data/schedule.json`. Giữ phép tính chuyển động độc lập với DOM và API native, giữ chỉ thị `'worklet'`. Cấu hình esbuild của Vite cho phép biên dịch tệp này khi chưa cài Expo.
- Khi push lên `main`, kiểm tra workflow Pages. Nếu có thay đổi trong `apps/mobile/**`, kiểm tra thêm EAS Update trên kênh `preview`. OTA cần bản cài cùng kênh và runtime tương thích. Thay đổi mã native cần build lại ứng dụng.

## Kích thước và bố cục

- Demo hội viên trên desktop từ 768 px dùng khung ngoài 414 × 868 px, đệm 12 px mỗi cạnh, vùng ứng dụng 390 × 844 px. Giữ nguyên kích thước bố cục, thu đều cả hai chiều trên cửa sổ thấp bằng `fitPhone` trong `src/animations/frame.js` và `--phone-scale` trong `src/index.css`. Nếu đổi chiều cao khung, cập nhật cả hai nơi.
- Khi tính khoảng cách giữa các phần tử trong khung để chạy animation, dùng `frameRect` cho cả điểm đầu lẫn điểm cuối. Tránh trộn tọa độ màn hình đã thu nhỏ với tọa độ bố cục.
- Dưới 768 px, web hội viên dùng toàn màn hình với vùng an toàn của thiết bị. Quản trị dùng khung desktop riêng. Trên điện thoại, thông báo quản trị phải tự ẩn và không che thao tác chính.

## Điều hướng và chuyển động

- Đồng bộ luồng web (`src/main.js`, `src/screens/`) và mobile (`apps/mobile/app/`, `apps/mobile/src/components/`). Giữ bốn tab Trang chủ, Tập luyện, Đặt lịch, Cá nhân. Trợ lý có nút riêng. Tiến độ nằm trong Cá nhân. Giữ đường dẫn cũ từ trợ lý và các màn chi tiết.
- Đặt lịch gồm Lớp nhóm (`#class-schedule`), PT 1:1 (`#pt-booking`) và Lịch của tôi (`#my-bookings`). Khi sửa dữ liệu, kiểm tra đặt trùng, hoàn buổi PT khi hủy và số chỗ khi rời danh sách chờ.
- Giữ màu đất nung, nền kem, sóng và logo PHUSA. Viết tiếng Việt ngắn, tự nhiên, chỉ rõ thao tác. Tránh lặp thông tin đã hiện trên thẻ hoặc biểu đồ.
- Thanh Atlas có nền nâu `#35251D`, icon kem `#FFF2E4`. Pill và hai giọt nối đuôi dùng chuyển sắc 125° từ `#F7BD89` sang `#E9A46E`, chữ và icon trên pill màu `#382113`. Chỉ giữ bóng dưới toàn thanh, bỏ bóng và viền sáng của pill. Giữ màu nâu và kem khi đổi tab, tránh đảo màu icon. Chiều rộng pill khi đứng yên bằng 42% vùng trong, tối đa 114 px, giãn tối đa 7% khi trượt. Vẽ thân và hai giọt bằng một đường Bézier chung trong `traceLiquid` cho SVG và Skia, tránh bộ lọc làm nhòe từng khung hình. Cho phép đổi đích giữa chuyển động, ổn định sau khoảng 600 ms. Đối chiếu `liquidNav.js` với `LiquidIndicator.tsx`.
- Màn mở app dùng logo xếp tầng màu kem trên nền nâu đất. Giữ logo ở giữa, thu nhẹ rồi phóng to và mờ dần trong tổng cộng 910 ms. Đồng bộ `splashReveal.js` với `AppSplashOverlay.tsx`, cho phép chạm bỏ qua và tôn trọng tùy chọn giảm chuyển động. Nút Bắt đầu trên onboarding khởi phát sóng tại nút, Bỏ qua đi thẳng tới đăng nhập. Khi thu gọn buổi tập, giữ tiêu đề, đồng hồ, thời gian nghỉ, các hiệp và vị trí cuộn khi mở lại.

## Kiểm tra giao diện khi sửa luồng liên quan

- Thử cửa sổ 1366 × 768 và 1440 × 1000, điện thoại 390 × 844 và 320 × 568. Đổi kích thước ngay khi đang mở app. Kiểm tra cả `#admin-schedule` nếu thay đổi khung.
- Thử `?nav=atlas#home-d5` và `?nav=pill#home-d5`, đổi tab liên tiếp rồi kiểm tra tab cuối, vùng chạm và độ tương phản. Thử lại với chế độ giảm chuyển động. Kiểm tra đường quay lại khi đang chờ thanh toán.
- Khi báo kết quả, phân biệt kiểm tra web bằng mô phỏng kích thước, kiểm tra TypeScript và chạy app trên thiết bị thật.
