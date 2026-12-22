# LAS v0.5.1 — Classic Christmas Carols

Bản bổ sung cho Christmas Panorama Refinement. Bản này không thay App.jsx, winter.js, winter.css, hoặc nhạc cũ.

1. Giải nén ZIP. Từ thư mục frontend/src/components/ trong bản ZIP, chép winterLicensedTracks.js vào frontend/src/components/ của dự án LAS. Chọn Replace.
2. Chép các file 27.mp3, 28.mp3, 29.mp3, 30.mp3, 31.mp3, 32.mp3 và CAROLS-CREDITS.txt vào frontend/public/winter/ của dự án. Giữ toàn bộ file cũ.
3. Không đưa 6 MP3 mới vào thư mục licensed. Đường dẫn thực tế là /winter/27.mp3 đến /winter/32.mp3.
4. Trong frontend chạy npm run dev, mở http://localhost:5173/winter/27.mp3 để test file trực tiếp. Trong Sound settings, chọn một trong 6 tiêu đề mới (thứ tự ngẫu nhiên).
5. Bấm Play nếu player đang tạm dừng. Nếu vẫn chưa thấy tên mới, restart Vite, refresh Ctrl+F5, kiểm tra đúng file đã chép.
6. Khi test xong, npm run build rồi commit/push/deploy theo cách trước.

Danh sách dự kiến có 29 bài nếu bản Panorama Refinement vẫn giữ đủ 23 bài cũ. Các file 21–26 nguyên bản không bị thay.
Các file 27–32 là bản phối nhạc cụ tổng hợp mới dựa trên giai điệu cổ điển, không phải bản thu của nghệ sĩ hiện đại. Không dùng các tên bài thương mại cũ làm tiêu đề của các file mới.

Lưu ý: Không dùng cú pháp {/* ... */} trong file JavaScript thường. File thay thế đã được viết dưới dạng module ES đúng cú pháp.
