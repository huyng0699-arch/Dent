# HOST ZERO v0.3.4.16

## Phạm vi
Bản phát triển trực tiếp từ v0.3.4.15. Chỉ sửa hoạt cảnh SVG mở đầu, định vị 28 răng, bố cục nút bắt đầu và hướng dẫn lần đầu. Không thay đổi hệ số, ngưỡng, dữ liệu hoặc thuật toán sinh học.

## Sửa hình giải phẫu trong hoạt cảnh
- Giữ nguyên cung lợi trên/dưới và lưỡi.
- Dịch riêng 28 nhóm răng theo trục ngang trong hệ tọa độ SVG để thân răng nằm đúng trên cung lợi; không dịch toàn bộ cung lợi.
- Sau hiệu chỉnh, tâm hình học của R46 nằm tại x=279, y=334.26 trong hệ tọa độ hoạt cảnh, trùng điểm lấy nét.
- Bỏ dấu nâu giả trên mặt thân R46; không vẽ dấu sâu răng mặc định.
- Giữ đủ 14 răng mỗi hàm theo FDI, không gồm răng khôn.

## Camera mở đầu
- Chuyển từ toàn mặt đến vùng miệng rồi lấy nét R46.
- Khung cuối dùng viewBox 22 × 24 quanh R46, giảm crop cực đoan và giữ thêm ngữ cảnh răng kế cận.
- Không thay camera mô phỏng, camera gameplay hoặc ba chế độ góc nhìn.

## Trải nghiệm lần đầu
- Đặt SVG chân dung thành lớp nền tuyệt đối; tiêu đề và nút Bắt đầu nằm đè trên ảnh, không bị đẩy ra ngoài màn hình.
- Rút hướng dẫn tự động còn một điểm: khoanh sáng nút Thao tác và dòng “Chạm để mở.”
- Chạm nút Thao tác sẽ đóng hướng dẫn và mở khay ngay; không buộc người dùng đi qua sáu thẻ.

## Bảo toàn lõi mô phỏng
Các khối dựng môi trường, biofilm, cập nhật chải răng, giải phẫu vùng răng, camera gameplay và thuật toán sinh học được giữ nguyên so với v0.3.4.15.

## Kiểm chứng
- Bộ test v16 kiểm tra phiên bản, entrypoint, khả năng hiển thị nút bắt đầu, đủ 28 răng, tọa độ R46, camera, hướng dẫn một bước, tính duy nhất của ID và tính bất biến của các hàm lõi.
- Không chạy workflow chụp ảnh headless trong lượt này. Kiểm tra thị giác cuối cùng phải thực hiện trên trang GitHub Pages sau triển khai.
