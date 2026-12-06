# Đưa Linear Algebra Studio lên internet (Render + GitHub)

## Hiện trạng
Chưa có website public. JAR local chỉ lắng nghe 127.0.0.1; không public JAR preview, không dùng tunnel miễn phí để hứa link vĩnh viễn. Production sử dụng React 18/Vite + Spring Boot với Java 21 runtime. Không cần database. Dockerfile đóng gói hai phần thành một dịch vụ HTTPS; không cần cài Docker trên Windows nếu Render build từ repository. Dockerfile và cấu hình Spring production chưa được chạy tại môi trường này; phải kiểm tra build, dependency/security scan, giới hạn tải và public API trước khi gửi lớp.

## 1. Tạo repository
- Mở https://github.com/new, đặt tên `linear-algebra-studio`. Có thể dùng Private; chỉ người được quyền và Render mới đọc source. Không thêm README lúc tạo repository trống.
- Giải nén ZIP. Mở đúng thư mục có `pom.xml`, `Dockerfile` và `frontend` trong VS Code. Cài Git nếu `git --version` lỗi: https://git-scm.com/download/win.
- Terminal (thay YOUR-GITHUB-USERNAME bằng username của bạn):

```cmd
git init
git add .
git commit -m "Linear Algebra Studio v0.3"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/linear-algebra-studio.git
git push -u origin main
```

Nếu đã có repository, không chạy `git init` hoặc `git remote add` lại; dùng đúng remote đã có và commit/push. GitHub có thể yêu cầu đăng nhập qua trình duyệt. Không chia sẻ password/token với ChatGPT. Không commit credentials, files .env hoặc thông tin riêng tư. README ghi nhận AI assistance và thông tin instructor không hàm ý endorsement.

## 2. Triển khai Render
- Đăng nhập https://dashboard.render.com/ bằng tài khoản của bạn.
- New > Web Service. Kết nối GitHub, chọn repository vừa tạo; dùng branch main.
- Name: `linear-algebra-studio` (hoặc tên còn khả dụng). Runtime/Language: Docker. Root Directory: để trống. Dockerfile Path: `./Dockerfile`. Health Check Path: `/health`. Docker Command: để mặc định.
- Chọn Free nếu muốn thử build miễn phí; **Free ngủ sau 15 phút không có traffic** và lần mở tiếp theo có cold start. Nếu muốn truy cập nhanh cả ngày, chọn paid instance sau khi kiểm tra giá và đồng ý trả phí (Render quảng cáo từ $7/tháng tại thời điểm soạn hướng dẫn). Không có bảo đảm 100% uptime hoặc domain vĩnh viễn. `render.yaml` tùy chọn mặc định Free; không tự mua dịch vụ.
- Create Web Service, xem build logs. Build thực hiện npm test, Vite build, Maven package/tests. Nếu lỗi, không coi deployment là thành công; lưu log để chẩn đoán.
- Khi status Live, copy **địa chỉ HTTPS thực tế** ở dashboard. Tên sẽ có dạng `https://linear-algebra-studio-<suffix>.onrender.com` tùy availability. Đây chỉ là mẫu, không phải URL đang hoạt động.

## 3. Kiểm tra trước khi chia sẻ
Mở bằng cửa sổ Incognito hoặc điện thoại dùng mạng khác, tắt VS Code local để xác nhận độc lập với máy. Kiểm tra `/health`, Matrix Multiplication bằng phân số, REF/RREF, vector 2D, inverse lỗi khi singular, theme/ngôn ngữ, layout mobile. Kiểm tra build dependency versions, concurrent requests, response time/size và logs; nếu chưa qua thì chưa gửi lớp.

Tài liệu chính thức: https://render.com/docs/docker ; https://render.com/docs/web-services ; https://render.com/docs/free ; https://render.com/docs/custom-domains .

## 4. Đổi tên miền
Tên service không cần chứa AI/ChatGPT. Nếu sở hữu tên miền riêng, Settings > Custom Domains trên Render, thêm DNS records như dashboard hướng dẫn. Không có tên miền nào được mua hay xác nhận khả dụng trong bản ZIP này. Tên miền và hosting phải được duy trì.
