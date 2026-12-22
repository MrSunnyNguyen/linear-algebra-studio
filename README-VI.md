# Linear Algebra Studio v0.5.1 — Christmas Edition (Polished)
**Gói cập nhật frontend cho bản main hiện hành, không phải toàn bộ repository.**

## Mốc thời gian
Giữ đúng mốc countdown đang dùng trên GitHub tại lúc kiểm tra:
22/12/2026 02:00 Washington (UTC-8) = 10:00 UTC = 17:00 Việt Nam.
Cả đồng hồ, phiên bản và phần trang trí sử dụng DEADLINE tại
`frontend/src/components/winterTime.js`.
Mặc định kết thúc theme 02/01/2027 00:00 Washington; chỉnh END nếu muốn.
Phần giữ dữ liệu khi đổi phép toán cũng chỉ bật từ DEADLINE và vẫn dùng sau khi hết mùa.
Tab đã mở bản mã mới sẽ tự kích hoạt. Tab đã mở bản cũ trước deploy cần tải lại trang.

## Cách cài nhanh (Windows, GitHub Desktop hoặc CMD)
1. Giữ bản đang chạy an toàn: commit hoặc stash công việc riêng. GitHub Desktop: Fetch/Pull origin trên main.
2. Tạo branch mới từ main, ví dụ `feature/christmas-v0.5.1-polished`.
   Nếu đã có branch Giáng sinh với những chỉnh sửa khác, merge phần thay đổi thay vì ghi đè mù.
3. Giải nén ZIP. Copy thư mục frontend trong ZIP vào thư mục gốc linear-algebra-studio.
   Chọn Merge folders và Replace files trùng tên. KHÔNG xóa folder frontend cũ.
   Các file Java, index.html (SEO, favicon), Dockerfile, package.json giữ nguyên.
   Kiểm tra GitHub Desktop Changes trước khi commit.
4. Nếu Google Form song ngữ mới đã tạo xong, mở
   frontend/src/components/winter.js và thay giá trị FORM_URL bằng link gửi phản hồi thực tế.
   Gói này dùng URL đã xác nhận trước đó: https://forms.gle/a3YMrAKiSh9XMp256
   GitHub URL trỏ đúng repo; repo đang private. Không tự chuyển public trong bản này.
5. Mở terminal trong frontend, chạy:
   npm test
   node --test src/matrixTransfer.test.js
   npm run build
   npm run dev
6. Để xem trước khi đến giờ: tạm thay DEADLINE trong winterTime.js bằng Date.now() - 1000.
   Chỉ dùng để test local, không commit thời gian giả. Đổi lại mốc 02:00 trước commit.
   Thử light/dark, chuông 3 nhà, quà, đổi EN/VI trong khi nhạc phát, đổi track,
   chuyển tab, volume riêng; nhập một ma trận rồi đổi phép toán, chọn A/B,
   chọn Defaults hoặc Cancel. Nếu 2 ma trận, thử giữ A, B hoặc cả hai.
   Kiểm tra Study/Explore cùng phép tính. Quà được mở không cần đăng nhập.
7. Sau khi trả DEADLINE về mốc thật, chạy lại npm run build.
   GitHub Desktop: Commit branch, Merge into main, Push origin.
   Nếu version control theo dõi dist/, lưu cả dist mới. Render Docker build lại frontend.
   Xem log deploy Render và kiểm tra trực tiếp website bằng tab ẩn danh.

## Nội dung cập nhật
- Làng tuyết, chuông nhỏ treo trước cửa nhà (dao động tắt dần quanh đỉnh khi nhấn),
  cây thông, ánh sao, mặt trăng, người tuyết, đoàn xe Santa xuất hiện xa/gần.
  Hình trang trí dùng PNG tự thiết kế; bấm cây thông làm tuyết rơi và phủ lên hộp quà.
  Santa xuất hiện với khoảng cách, hướng, thời lượng và khoảng chờ ngẫu nhiên.
- Tuyết phản ứng với chuột và gió; màu tuyết tương phản trong cả Light/Dark.
- Màn chào có ngôi sao, sáu cụm pháo hoa sắp cân đối quanh tâm, xoay thuận chiều kim đồng hồ, xe tuần lộc.
  Phần hiệu ứng mở tự động một lần mỗi phiên/tab; Replay để xem lại.
  Trình duyệt thường không cho tự phát âm thanh trước tương tác đầu tiên:
  bấm Replay with sound hoặc tương tác lần đầu để cho phép âm thanh.
- 18 bài MP3 không lời được tạo bằng code có hỗ trợ AI, tự phát nối tiếp và quay vòng.
  Giữ 8 bài đầu, thay 10 bài cuối, bỏ Hush over Bellevue.
  7 bản hòa âm mới dựa trên giai điệu Giáng sinh cổ điển và 3 bản nguyên tác tổng hợp.
  Không sử dụng bản thu thương mại; xem ART-AND-MUSIC-CREDITS.md.
  Một HTML Audio duy nhất; giữ thời điểm phát khi thay ngôn ngữ, không tạo hai bài cùng lúc.
  Nhạc có thể chạy khi chuyển tab trên desktop, tùy chính sách trình duyệt/hệ điều hành.
- Hai thanh âm lượng riêng ở Settings gốc. Tắt tuyết / reduced motion.
- Trang trí từng nhóm chức năng, không thay đổi tính toán Java.
- 17 liên kết học tập công khai, gồm 2 playlist do Sunny chọn, OpenStax Calc 1–3,
  Eric A. Carlen (Rutgers) và Gilbert Strang (MIT) dẫn tới nguồn gốc.
  Quà LAS: sticker Early Supporter PNG và thiệp bông tuyết PNG tùy chỉnh.
  Bỏ practice pack và 7-day study sprint.
  Chưa đưa linearAlgebra_Summary_Full.pdf lên vì chưa xác minh quyền phân phát;
  thay bằng MIT 18.06. Không sao chép 3 file PDF vào website.
  Không dùng tài liệu riêng của thầy Luke; không phát coupon, không thu email/mật khẩu.
- Dữ liệu ma trận: một → hai lựa chọn A/B, hai → một lựa chọn giữ A/B, hai → hai giữ cả hai
  hoặc một ma trận; giữ nguyên chuỗi phân số. Chỉ đưa vào input vector nếu có dạng một hàng.
  Kích thước phải hợp lệ khi Calculate, không tự cắt/méo dữ liệu.
- Đường link GitHub và form góp ý/báo lỗi. About release và What's New cập nhật phiên bản.

## Kiểm thử đã thực hiện
- Gói dựa trên source main lấy ở lần làm v0.5.1 trước, ghép và kiểm thử lại bản polished.
  Nếu bạn sửa thêm main sau thời điểm đó, kiểm tra Changes để tránh ghi đè các thay đổi riêng.
- 6 unit test hiện có của repository: PASS.
- API test logic chuyển dữ liệu chính xác, cancel, copy, input vector, thời điểm sự kiện: PASS.
- Phân tích cú pháp 36 file JS/JSX bằng Babel trên source đã ghép: PASS.
- Cú pháp demo độc lập và winter.js: PASS; kiểm tra file PNG/MP3 và ZIP.
- Kiểm thử mô phỏng thời gian chạy animation, dùng lại player khi đổi ngôn ngữ,
  chuyển bài cuối về bài đầu, toggle snow và đúng link Google Form: PASS.
- Chưa xác minh bằng trình duyệt thật hoặc chạy Vite production build trong môi trường này:
  thiếu executable Chromium và dependency React/Vite không cài được. Phải chạy npm run build
  và kiểm tra tương tác trên máy bạn trước khi đẩy Render.
- Demo HTML là bản preview độc lập có PNG và 18 MP3 nhúng, ma trận mẫu 2x2, không gọi backend Java.
- Chưa thay đổi repository GitHub hay Render thực tế. Không triển khai auth/coupon.

