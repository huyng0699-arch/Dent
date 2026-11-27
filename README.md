# Mô phỏng khoa học tương tác và giáo dục sức khỏe răng miệng

Interactive Scientific Simulation & Oral Health Education

Phần mềm giúp khám phá hệ vi sinh khoang miệng, các lớp của răng, diễn tiến bệnh sinh và vai trò của chăm sóc, dự phòng, điều trị qua một lát cắt tương tác. Đây là mô tả định vị; sản phẩm chưa được đặt tên riêng.

## Sử dụng

Mở [HOST_ZERO_v0.3.4.8.html](HOST_ZERO_v0.3.4.8.html) bằng trình duyệt hiện đại. Tệp chứa sẵn mã, hình ảnh vector, dữ liệu kiến thức và âm thanh tổng hợp; không cần cài thư viện hoặc có mạng để chạy. Mạng chỉ cần khi mở các liên kết y văn.

- Bấm **CHƠI** để đi từ nụ cười của em bé đến răng hàm. Có thể bỏ qua hướng dẫn.
- Chạm tên vi khuẩn để xem hồ sơ; biểu tượng sách mở kho tri thức.
- Mở khay thao tác để dùng các can thiệp. Khi chải răng, kéo trên lát cắt để điều khiển vị trí; khi không kéo, có lượt quét tự động.
- Chạm chỉ báo acid để xem lịch sử pH, thành phần tế bào đại diện và xuất CSV.
- Nút camera chuyển mức phóng đại; ở toàn cảnh có thể chạm nhãn giải phẫu.
- Nút âm thanh bật/tắt nhanh. Cài đặt chứa tốc độ, mức nhạc, hiệu ứng và mã khởi tạo để lặp lại điều kiện đầu.

## Nội dung bản 0.3.4.8

- 20 hồ sơ vi sinh vật có đặc điểm, câu chuyện sinh thái và nguồn tham khảo.
- 13 mục khám phá cơ chế, 23 khái niệm và 8 mục giải phẫu.
- Nước bọt tương đối, sức đệm, acid, lactate, nuôi dưỡng chéo và cạnh tranh phụ thuộc môi trường.
- Chải răng theo vùng, hàng rào trám bít hố rãnh, các nhánh phục hồi, nội nha, dẫn lưu và chăm sóc khẩn cấp hiện có.
- Lịch sử giới hạn 180 mẫu, xuất dữ liệu có mã phiên bản và mã khởi tạo.
- Nhạc nền thích ứng nhẹ, hiệu ứng theo thao tác, tùy chỉnh âm lượng và hỗ trợ giảm chuyển động.
- Diễn tiến quanh chóp tự phân nhánh theo nguồn nhiễm, đáp ứng vật chủ, phản ứng biểu mô, dẫn lưu và hàng rào mô; hai chóp răng 6 được theo dõi riêng.
- Răng 5 một chân ở bên trái, răng 7 hai chân ở bên phải. Theo dõi ảnh hưởng vùng quanh chân răng kế cận và giữ riêng tình trạng tủy.
- Hai nguồn nội nha và nha chu thông thương được theo dõi riêng; điều trị một nguồn không tự xóa nguồn còn lại.
- Nền giải phẫu khu vực được lưu vào lớp vẽ tĩnh để giảm vẽ lại; thao tác kéo giữ được vùng nhìn của răng kế cận.
- Lượt mới nhận mã khởi tạo mới; có thể dùng lại mã trong cài đặt để tái lập. Phần quanh chóp có lịch sử và CSV riêng.

## Cơ sở và giới hạn khoa học

Các hiện tượng dựa trên y văn được nối với một mô hình giáo dục định tính. Thời gian, số tế bào đại diện, chỉ số tương đối và hệ số tương tác là tham số mô hình, không phải số đo lâm sàng. Các giai đoạn muộn thể hiện nhánh diễn tiến đang được khám phá, không phải dự đoán mọi tổn thương đều đi theo nhánh đó.

Xem [tài liệu mô hình và bảng đối chiếu y văn](docs/SCIENTIFIC_MODEL.md) để biết trạng thái, giả định, cách diễn giải dữ liệu và nguồn gốc từng nhóm cơ chế.

## Kiểm thử

Với Node.js 20 trở lên:

```bash
node --test tests/model.test.cjs
```

Bộ kiểm tra sử dụng lớp dựng DOM/canvas tối thiểu để kiểm tra chuyển trạng thái, tính lặp lại, các can thiệp, dữ liệu và lỗi số học. Web Audio được kiểm tra thêm bằng đối tượng giả lập, gồm giới hạn số âm phát đồng thời, giải phóng nút và bật/tắt bất đồng bộ. Phiên bản này chưa được kiểm thử hiển thị và phát âm trực tiếp vì trình duyệt kiểm thử của môi trường bị chặn truy cập. Kiểm tra logic không thay thế kiểm tra trên trình duyệt thật.

Các tệp phiên bản cũ được giữ nguyên để đối chiếu. Tiền tố `HOST_ZERO` trong tên tệp là ký hiệu lưu trữ từ các bản trước.

## Chạy trên GitHub

Workflow `Validate and package` chạy các kiểm tra rồi đóng gói đúng một HTML thành `index.html` trong gói `oral-simulation`. Tùy chọn xuất bản Pages chỉ chạy khi được kích hoạt thủ công và bật `publish`. GitHub Pages cần được bật với nguồn GitHub Actions trong Settings → Pages trước đó. Nguồn của repo vẫn giữ nguyên chế độ riêng tư. Trạng thái đóng gói thành công và trạng thái website đã xuất bản được báo riêng.

## Bản xem trực tuyến

Địa chỉ xuất bản riêng tư đã được cấp: [Vi sinh khoang miệng](https://oral-microbiology-huy-2026.nettedlion10.chatgpt.site). Khi bản triển khai hoàn tất, chủ tài khoản có thể mở tại địa chỉ này. Bản HTML được đóng gói cho địa chỉ này giống từng byte với `HOST_ZERO_v0.3.4.8.html`; trạng thái xuất bản và kết quả kiểm tra logic được báo riêng.
