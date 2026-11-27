# Mô phỏng khoa học tương tác và giáo dục sức khỏe răng miệng

Interactive Scientific Simulation & Oral Health Education

## Sử dụng

Mở [HOST_ZERO_v0.3.4.9.html](HOST_ZERO_v0.3.4.9.html) bằng trình duyệt. Tệp độc lập chứa mã, hình vector, kiến thức và âm thanh tổng hợp; chạy được khi không có mạng.

Chạm tên vi khuẩn để đọc hồ sơ; biểu tượng sách mở kho tri thức. Khay thao tác chứa các can thiệp. Chải răng chạy một lượt quét bề mặt. Cài đặt có âm lượng, tốc độ và mã khởi tạo để lặp lại cùng lượt.

## Thay đổi trong 0.3.4.9

- Gỡ các mục nguồn tra cứu và liên kết ngoài khỏi giao diện; giữ hồ sơ khoa học của 20 loài.
- Khôi phục cách tích lũy nền màng sinh học, lớp bám lỏng và lượt quét chải răng từ 0.3.4.3. Giữ nền trưởng thành và thời gian tái lập sau chải.
- Giữ 12 đơn vị ban đầu, giới hạn bề mặt 175 đơn vị thường và 245 khi tăng tạm thời. Giới hạn hình vẽ không còn đóng băng sự tiếp nhận loài mới.
- Mỗi đợt đi vào mô sâu có tối đa 9 đơn vị; mỗi vùng có giới hạn 90. Nhóm quanh chóp hiện diện khi nguồn hoạt động, nhóm sinh mủ chỉ được đưa vào khi đủ điều kiện của nhánh.
- Nền sáng hơn, giữ cấu trúc răng và hình vi khuẩn của bản cũ, chỉnh hình mở đầu và độ tương phản nhãn.
- Giữ diễn tiến quanh chóp tự phân nhánh, hai nguồn nội nha–nha chu, răng 5 một chân bên trái và răng 7 hai chân bên phải.

Các con số là số đơn vị đồ họa đại diện, không phải lượng vi khuẩn sinh học. [Tài liệu mô hình](docs/SCIENTIFIC_MODEL.md) mô tả thuật toán và cơ sở đối chiếu. Những tệp phiên bản cũ được giữ để đối chiếu.

## Kiểm tra

```bash
node --test tests/model.test.cjs
```

Bộ kiểm tra đối chiếu các hàm nguyên bản 0.3.4.3, số lượng và vùng xuất hiện, nền màng sinh học, thao tác, diễn tiến quanh chóp, dữ liệu và tính tái lập. Kiểm tra logic và dựng ảnh Canvas2D không thay thế kiểm tra toàn bộ bố cục và âm thanh trên trình duyệt.

Workflow GitHub chỉ kiểm tra và đóng gói một HTML. Xuất bản Pages là thao tác thủ công riêng.
