# Mô phỏng khoa học tương tác và giáo dục sức khỏe răng miệng

Interactive Scientific Simulation & Oral Health Education

## Sử dụng

Mở [HOST_ZERO_v0.3.4.10.html](HOST_ZERO_v0.3.4.10.html) bằng trình duyệt. Tệp độc lập chứa mã, hình vector, kiến thức và âm thanh tổng hợp; chạy được khi không có mạng.

Chạm tên vi khuẩn để đọc hồ sơ; biểu tượng sách mở kho tri thức. Khay thao tác chứa các can thiệp. Chải răng chạy một lượt quét bề mặt. Cài đặt có âm lượng, tốc độ và mã khởi tạo để lặp lại cùng lượt.

## Thay đổi trong 0.3.4.10

- Khởi đầu trên bề mặt men vừa làm sạch: màng thụ đắc hình thành trước; vi khuẩn được đưa đến qua dòng nước bọt.
- Phân biệt tiếp xúc tạm thời, rời bề mặt, bám ổn định và phân chia. Nhóm tiên phong được ưu tiên theo khả năng bám; không mở loài theo đồng hồ.
- Mỗi đơn vị có chu kỳ phát triển riêng. Con sinh ra giữ cùng loài và ở gần tế bào mẹ; loài mới đến qua quá trình tiếp nhận.
- Ma trận phát triển tại các vi cụm. Tách cơ chất lên men và phần sucrose trong thức ăn mặc định; lactate cục bộ hỗ trợ Veillonella. Fusobacterium có thể tham gia cộng đồng bề mặt, không bị giới hạn chỉ ở vùng quanh chóp.
- Bỏ đợt nhân lên đồng loạt sau ăn, lớp bám dày xuất hiện ngay và đợt tái xuất hiện năm cụm cùng lúc sau chải.
- Chải làm giảm sinh khối tiếp cận được; giữ pellicle, phần ma trận và các tế bào được che chở còn lại. Tiếp nhận từ nước bọt tiếp tục sau thao tác.
- Giữ giới hạn 175 đơn vị bề mặt, các nhánh mô sâu, hai nguồn nội nha–nha chu và răng kế cận. Giao diện tiếp tục không chứa mục nguồn tra cứu hay liên kết ngoài.

Các con số là số đơn vị đồ họa đại diện, không phải lượng vi khuẩn sinh học. [Tài liệu mô hình](docs/SCIENTIFIC_MODEL.md) mô tả thuật toán và cơ sở đối chiếu. Những tệp phiên bản cũ được giữ để đối chiếu.

## Kiểm tra

```bash
node --test tests/model.test.cjs
```

Bộ kiểm tra xác nhận trình tự tiếp xúc–bám–phân chia, phụ thuộc sinh thái của sinh trưởng và ma trận, giới hạn số lượng, thao tác, diễn tiến quanh chóp, dữ liệu và tính tái lập. Kiểm tra logic và dựng ảnh Canvas2D không thay thế kiểm tra toàn bộ bố cục và âm thanh trên trình duyệt.

Workflow GitHub chỉ kiểm tra và đóng gói một HTML. Xuất bản Pages là thao tác thủ công riêng.
