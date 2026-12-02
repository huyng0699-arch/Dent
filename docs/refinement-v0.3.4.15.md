# HOST ZERO v0.3.4.15

## Phạm vi
Bản phát triển trực tiếp từ main tại commit 16b87a3e107fdef8b1828bed507a633be871c999. Chỉ chỉnh hoạt cảnh mở đầu và lớp trình bày UI. Không sửa các hệ số, ngưỡng, dữ liệu hoặc thuật toán sinh học của mô phỏng.

## Hoạt cảnh mở đầu
- Dựng lại khuôn mặt theo trục giữa: hai mắt, cung mày, tai, má và mũi có kích thước/vị trí cân xứng hơn.
- Giữ các điểm neo miệng trong hệ tọa độ cũ để camera chuyển cảnh hiện hữu tiếp tục hoạt động.
- Miệng mở bằng đường viền đối xứng; lớp cằm/hàm dưới được tách thành nhóm riêng; chuyển động hàm được giới hạn nhỏ để không kéo lệch má và toàn bộ khuôn mặt.
- Giữ trình tự camera hiện có: chân dung → vùng miệng → chuyển vào mô phỏng răng 46.

## Cung răng
- Thay hai dải răng thẳng bằng hai cung cong chữ U nhìn chính diện.
- Mỗi cung có 14 răng theo FDI: hàm trên 17–27, hàm dưới 47–37; không gồm răng khôn 18/28/38/48.
- Hình thể phân biệt nhóm răng cối, tiền cối, nanh và cửa; có mặt men, rãnh/múi quy ước và mô nướu bao quanh.
- R46 tiếp tục được đánh dấu riêng; nhóm hàm dưới vẫn có thể chuyển động độc lập khi há miệng.
- Đây là minh họa 2D để diễn tả cung răng, không phải mô hình giải phẫu 3D hoặc mô phỏng khớp cắn định lượng.

## UI
- Hợp nhất lớp CSS ghi đè cuối thành một lớp bố cục nhất quán.
- Thanh điều khiển có vùng bấm ổn định, độ rộng tối đa, khoảng cách đồng đều; không bỏ nút/chức năng.
- Lời bình, tray, hint và panel được tách tầng để hạn chế che vùng mô phỏng.
- Responsive cho màn hình rộng, điện thoại hẹp, màn hình thấp và xoay ngang; hỗ trợ safe-area và reduced-motion.
- Giữ bảng cài đặt hiện hữu, kho tri thức và toàn bộ hành động.

## Bảo toàn lõi mô phỏng
Các đoạn build môi trường, biofilm, cập nhật chải răng, răng vùng lân cận và camera gameplay được giữ nguyên so với v0.3.4.14.

## Kiểm chứng
- Có kiểm tra tĩnh cho version, entrypoint, cấu trúc SVG, số răng FDI, R46, responsive CSS và so sánh các hàm lõi với v0.3.4.14.
- Không chạy mô phỏng trong môi trường giả lập/headless ở lượt này theo yêu cầu. Kiểm tra cuối cùng phải dựa trên trang GitHub Pages thực tế sau khi deploy.
- Kiểm tra tải trang và phiên bản công khai qua URL Pages; chất lượng hình ảnh/độ tự nhiên cần được nghiệm thu trực tiếp trên trình duyệt hiển thị.
