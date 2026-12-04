# HOST ZERO · Mô phỏng khoa học tương tác và giáo dục sức khỏe răng miệng

Interactive Scientific Simulation & Oral Health Education

**Phiên bản hiện hành: [0.3.5.0](HOST_ZERO_v0.3.5.0.html)** · [Chạy website](https://huyng0699-arch.github.io/Dent/)

## HOST ZERO v0.3.5.0

- Tạm dừng được báo ngay trên nút chạy; toàn bộ hình giải phẫu và tổn thương vẫn nhìn thấy.
- Ba lựa chọn góc nhìn trực tiếp: Toàn cảnh, Răng mục tiêu, Cận cảnh. Số phần trăm mở giải thích tiến triển trong từng giai đoạn mô phỏng.
- Nhãn loài không lặp, tránh chồng lấn và nằm trong vùng an toàn của màn hình; tối đa 4 nhãn ở khung hẹp, 6 nhãn ở khung rộng. Luân phiên theo thời gian xem, độc lập với tốc độ sinh học.
- Khay tác vụ có nhãn ngắn dưới biểu tượng. Settings và Music tự điều chỉnh chiều cao theo nội dung; loa và âm lượng ở trong Settings.
- Giảm độ đậm của vân xương, men và ngà; chỉnh bờ nướu và hướng các bó collagen quanh cổ răng; làm rõ bó sợi dây chằng.
- Làm mềm bờ hốc sâu và hình vùng mất khoáng; tăng nhận biết ma trận quanh vi cụm, giữ lớp nền bám mỏng.
- Hồ sơ loài mở đầu bằng hình dạng, nơi sống và vai trò; bảng phân loại đầy đủ nằm trong phần chuyên sâu.
- Tốc độ mặc định ×0.5; các mức ×1, ×2, ×3 và ba lựa chọn nhạc nền cùng tùy chọn tắt nhạc tiếp tục hoạt động.

Chi tiết: [docs/refinement-v0.3.5.0.md](docs/refinement-v0.3.5.0.md).

## Bản quyền và quyền sử dụng / Copyright and access restrictions

**© 2026 HOST ZERO — All rights reserved. Proprietary software. Not open source.**

Đây là dự án nghiên cứu và phần mềm thuộc quyền sở hữu độc quyền của chủ thể quyền tương ứng. Việc công bố website hoặc cho phép xem kho mã nguồn không đồng nghĩa với việc cấp giấy phép sử dụng mã nguồn hay chuyển giao quyền sở hữu trí tuệ.

Không cấp giấy phép mã nguồn mở hoặc bất kỳ giấy phép khai thác nào cho bên thứ ba. Trừ khi có sự cho phép trước bằng văn bản của chủ thể quyền, hoặc pháp luật hay điều khoản nền tảng bắt buộc cho phép, nghiêm cấm sao chép, tải xuống để tái sử dụng, sửa đổi, chuyển thể, phân phối, tái xuất bản, thương mại hóa, tích hợp hoặc khai thác toàn bộ hay một phần nội dung dự án dưới bất kỳ hình thức nào.

**Không cho phép các hệ thống AI, tác nhân tự động hoặc công cụ thu thập dữ liệu của bên thứ ba truy cập, đọc, phân tích, lập chỉ mục, trích xuất, lưu trữ hay sử dụng nội dung dự án để huấn luyện, tinh chỉnh, xây dựng dữ liệu, truy xuất tăng cường (RAG), đánh giá hoặc tạo sản phẩm phái sinh khi chưa được chủ thể quyền cho phép trước bằng văn bản.**

Public visibility, if enabled, is for authorized viewing or demonstration only; it does not constitute an open-source license. Unauthorized copying, modification, redistribution, commercial or noncommercial reuse, and automated or AI access, ingestion, indexing, analysis, training, fine-tuning, retrieval or derivative use are prohibited, subject to applicable law and mandatory platform terms.

Thông báo này áp dụng đối với các thành phần thuộc quyền sở hữu của dự án; tài liệu và nội dung của bên thứ ba vẫn chịu các quyền và điều khoản tương ứng. Xem [LICENSE](LICENSE) để biết đầy đủ phạm vi bảo lưu quyền.

## Sử dụng (dành cho người được phép truy cập và sử dụng)

Mở [HOST_ZERO_v0.3.5.0.html](HOST_ZERO_v0.3.5.0.html) bằng trình duyệt. Tệp độc lập chứa mã, hình vector, kiến thức và âm thanh tổng hợp; chạy được khi không có mạng.

Chạm tên vi khuẩn để đọc hồ sơ; biểu tượng sách mở kho tri thức. Khay thao tác chứa các can thiệp. Chải răng chạy một lượt quét bề mặt. Cài đặt có âm lượng, tốc độ và mã khởi tạo để lặp lại cùng lượt.

## Thay đổi trong 0.3.4.15

Xem [ghi chú tinh chỉnh và giới hạn khoa học](docs/refinement-v0.3.4.15.md). Kiểm thử hồi quy bản .15: `node --test tests/refinement-v15.test.cjs`.

## Các tính năng kế thừa

- Mô phỏng phủ vùng hiển thị; toàn bộ điều khiển chính nằm trong thanh sát đáy. Lời bình là lớp nổi ngắn, tự ẩn, không chiếm một vùng riêng dưới hình.
- Mở đầu từ bé gái, tiến đến miệng, chọn R46 ở hàm dưới bên phải bệnh nhân, rồi chuyển qua toàn cảnh và bề mặt răng.
- Thống nhất hướng nhìn từ phía má: trong lát cắt, R47 ở bên trái màn hình, R46 ở giữa và R45 ở bên phải. Chóp R46 được gọi theo gần/xa.
- Hướng dẫn lần đầu chỉ khoanh sáng nút Thao tác; không buộc người dùng đi qua các thẻ giới thiệu dài.
- Giữ màu phần trăm nhẹ, bổ sung đường viền tương phản. Gợi ý can thiệp đánh dấu tại các nút phía đáy.
- Thêm kết quả quan sát riêng cho khu trú, nang, áp xe, đường dẫn lưu, lan rộng, biểu hiện toàn thân và hồi phục. Từ kết quả có thể tiếp tục quan sát, dùng can thiệp hiện có hoặc bắt đầu lượt mới.
- Kết quả hồi phục cần nguồn liên quan đã giảm và cả hai chóp đạt trạng thái hồi phục của mô hình. Bệnh nha chu độc lập còn lại được giữ riêng.
- Giữ quá trình bám dính, phát triển biofilm, hai nguồn nội nha–nha chu và kho tri thức hiện có. HTML độc lập tiếp tục không chứa nguồn tra cứu ngoài.

Các con số là số đơn vị đồ họa đại diện, không phải lượng vi khuẩn sinh học. [Tài liệu mô hình](docs/SCIENTIFIC_MODEL.md) mô tả thuật toán và cơ sở đối chiếu. Các bản phát hành cũ được gom vào `archive/releases/`; các bản .11–.16 vẫn được giữ làm dữ liệu hồi quy cho bộ kiểm thử.

## Kiểm tra

```bash
node --test tests/*.test.cjs
```

Bộ kiểm tra bao gồm sinh thái ban đầu, tính tái lập, định vị R46, hướng R45/R47, camera và kéo hình, cấu trúc điều khiển toàn màn hình, tour thao tác, các nhánh kết quả và điều kiện hồi phục. Kiểm tra logic và dựng ảnh Canvas2D không thay thế kiểm tra toàn bộ bố cục và âm thanh trên trình duyệt.

Mỗi lần đẩy `main`, workflow chạy bộ kiểm tra, đóng gói bản hiện hành và triển khai GitHub Pages. Workflow chụp ảnh giao diện là tác vụ thủ công riêng, không tự chạy.

Giao diện đã được kiểm tra trực tiếp trong trình duyệt ở khung mặc định và khung hẹp 390 × 844: mở đầu, tạm dừng, góc nhìn, nhãn thao tác, Settings và hồ sơ loài. Kiểm tra hình ảnh và điều khiển không thay thế đánh giá nội dung lâm sàng hoặc nghe âm thanh.

