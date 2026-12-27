# HOST ZERO · Mô phỏng khoa học tương tác và giáo dục sức khỏe răng miệng

Interactive Scientific Simulation & Oral Health Education

**Phiên bản hiện hành: [0.3.5.1](HOST_ZERO_v0.3.5.1.html)** · [Chạy website](https://huyng0699-arch.github.io/Dent/)

## Phiên bản Reddit Devvit

HOST ZERO có phần tích hợp Reddit riêng tại [reddit-devvit/README.md](reddit-devvit/README.md). Bài đăng dùng preview gọn; **PLAY NOW** mở mô phỏng hiện hành trong Reddit Expanded Mode. Bản game được tạo lúc build từ bản phát hành mà `index.html` đang chọn, không duy trì một bản sao mã game.

## HOST ZERO v0.3.5.1

- Tăng gấp đôi động học hình thành mảng bám trước khi mất khoáng bắt đầu; giữ nguyên hệ số tiến triển tổn thương.
- Tốc độ mặc định ×1; giữ ×0.5, ×1, ×2, ×3.
- Tăng âm lượng đầu ra và khôi phục âm thanh sau tương tác; nhạc nền tiếp tục khi mở bảng điều khiển.
- Bản gốc v0.3.5.0 được lưu tại nhánh `freeze-v0.3.5.0-final`.

## HOST ZERO v0.3.5.0

- Màng thụ đắc là một đường phủ rất mỏng sát men; tế bào tiên phong có điểm bám, vi cụm và mạng ma trận riêng. Một lượt chải làm giảm mạnh lớp ngoài nhưng còn một phần nền bám; các lượt chải tiếp theo tiếp tục làm giảm phần còn sót.
- Bó collagen răng–nướu xuất phát từ bề mặt xê măng dưới biểu mô nối. Hình bám dính bám theo đường viền chân răng và thay đổi khi tụt nướu; hệ sợi nướu được phân biệt với dây chằng nha chu.
- Nhánh nhiễm trùng lan rộng thể hiện đường lan mô mềm, vi khuẩn trong lòng mạch, đáp ứng toàn thân và khả năng suy chức năng cơ quan. Nút theo dõi toàn thân xuất hiện theo trạng thái và có đường trở về răng.
- Vi khuẩn huyết, biểu hiện toàn thân và suy chức năng cơ quan có trạng thái riêng. Mô hình giữ khả năng khu trú và hồi phục; áp xe không bắt buộc đi qua mọi biến chứng.
- Mô phỏng tiếp tục qua các nhánh quanh chóp, không tự bật bảng kết quả hoặc buộc bắt đầu lượt mới.
- Vi khuẩn trong ngà theo cả chiều sâu và chiều rộng hốc; quần thể ống tủy tiếp tục đi xuống theo mặt tiến triển.
- Men và ngà tiếp tục mất mô khi hoạt tính sâu răng còn duy trì, kể cả sau khi xuất hiện áp xe. Thân răng sụp vỡ dần; sâu chân bị lộ và tiêu chân do viêm được thể hiện theo điều kiện riêng.
- Dựng lại gai nướu từng khoảng kẽ, khe nướu, biểu mô nối, nhóm sợi nướu và các bó dây chằng nối xê măng với xương ổ. Mất xương và tụt nướu chỉ gắn với tình trạng nha chu tương ứng.
- Đường dẫn lưu trong hình đi sát mặt ngoài chân răng, hướng đến khe nướu hoặc rẽ ra niêm mạc. Đường dò nội nha đơn độc không tự đồng nghĩa với viêm nha chu.
- Nút zoom đổi trực tiếp giữa góc tự động, cận cảnh và toàn cảnh. Tạm dừng được báo ngay trên nút chạy.
- Nhãn loài không lặp và tránh chồng lấn; tối đa 4 nhãn ở khung hẹp, 6 nhãn ở khung rộng. Hồ sơ có phần cơ bản và chuyên sâu.
- Settings ở góc trên, loa và âm lượng ở bên trong; Music có ba giai điệu tổng hợp và tùy chọn tắt. Tốc độ mặc định ×0.5, thêm ×1, ×2, ×3.

Chi tiết thay đổi và giới hạn: [docs/refinement-v0.3.5.0.md](docs/refinement-v0.3.5.0.md) · [Mô hình khoa học](docs/SCIENTIFIC_MODEL.md).

## Bản quyền và quyền sử dụng / Copyright and access restrictions

**© 2026 HOST ZERO — All rights reserved. Proprietary software. Not open source.**

Đây là dự án nghiên cứu và phần mềm thuộc quyền sở hữu độc quyền của chủ thể quyền tương ứng. Việc công bố website hoặc cho phép xem kho mã nguồn không đồng nghĩa với việc cấp giấy phép sử dụng mã nguồn hay chuyển giao quyền sở hữu trí tuệ.

Không cấp giấy phép mã nguồn mở hoặc bất kỳ giấy phép khai thác nào cho bên thứ ba. Trừ khi có sự cho phép trước bằng văn bản của chủ thể quyền, hoặc pháp luật hay điều khoản nền tảng bắt buộc cho phép, nghiêm cấm sao chép, tải xuống để tái sử dụng, sửa đổi, chuyển thể, phân phối, tái xuất bản, thương mại hóa, tích hợp hoặc khai thác toàn bộ hay một phần nội dung dự án dưới bất kỳ hình thức nào.

**Không cho phép các hệ thống AI, tác nhân tự động hoặc công cụ thu thập dữ liệu của bên thứ ba truy cập, đọc, phân tích, lập chỉ mục, trích xuất, lưu trữ hay sử dụng nội dung dự án để huấn luyện, tinh chỉnh, xây dựng dữ liệu, truy xuất tăng cường (RAG), đánh giá hoặc tạo sản phẩm phái sinh khi chưa được chủ thể quyền cho phép trước bằng văn bản.**

Public visibility, if enabled, is for authorized viewing or demonstration only; it does not constitute an open-source license. Unauthorized copying, modification, redistribution, commercial or noncommercial reuse, and automated or AI access, ingestion, indexing, analysis, training, fine-tuning, retrieval or derivative use are prohibited, subject to applicable law and mandatory platform terms.

Thông báo này áp dụng đối với các thành phần thuộc quyền sở hữu của dự án; tài liệu và nội dung của bên thứ ba vẫn chịu các quyền và điều khoản tương ứng. Xem [LICENSE](LICENSE) để biết đầy đủ phạm vi bảo lưu quyền.

## Sử dụng (dành cho người được phép truy cập và sử dụng)

Mở [HOST_ZERO_v0.3.5.1.html](HOST_ZERO_v0.3.5.1.html) bằng trình duyệt. Tệp độc lập chứa mã, hình vector, kiến thức và âm thanh tổng hợp; chạy được khi không có mạng.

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

Các kiểm tra bổ sung bao gồm phần còn sót sau chải, khả năng làm sạch tiếp bằng nhiều lượt, vị trí bám collagen dưới biểu mô nối, điều kiện lan vào máu, phân biệt vi khuẩn huyết với suy chức năng cơ quan, nhịp hồi phục sau can thiệp và xuất CSV với các trạng thái riêng.

Mỗi lần đẩy `main`, workflow chạy bộ kiểm tra, đóng gói bản hiện hành và triển khai GitHub Pages. Workflow chụp ảnh giao diện là tác vụ thủ công riêng, không tự chạy.

Giao diện đã được kiểm tra trực tiếp trong trình duyệt ở khung mặc định và khung hẹp 390 × 844: mở đầu, tạm dừng, góc nhìn, nhãn thao tác, Settings và hồ sơ loài. Kiểm tra hình ảnh và điều khiển không thay thế đánh giá nội dung lâm sàng hoặc nghe âm thanh.

