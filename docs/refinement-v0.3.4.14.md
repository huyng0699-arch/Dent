# HOST ZERO v0.3.4.14

- Bản nền v0.3.4.13 (09098773721e8c27e37eda3d956ec66035607c64); giữ các bản cũ.
- Kho tri thức dùng chung nhóm sinh cảnh với bộ chọn vi khuẩn. Các hệ số và giới hạn đối tượng là tham số mô phỏng định tính, không phải tỷ lệ phân lập hoặc CFU.
- Giới hạn đối tượng bề mặt 150–175, ngà 70–90, ống tủy 68–90, quanh chóp 60–90, ổ mủ 65–90; phụ thuộc seed. Nhãn mỗi lớp dao động 2–5, luân phiên, giới hạn tổng theo viewport. Không có quy đổi thành mật độ thật.
- Lời bình một câu, thời lượng dựa trên 220 đơn vị phân cách bằng khoảng trắng/phút (quy ước UI, chưa đo tốc độ đọc tiếng Việt); nội dung đầy đủ vẫn có.
- Giữ nguyên cài đặt, ba zoom, cơ chế chải, các nhánh tiến triển và điều trị. Chỉnh lông bàn chải, ma trận mỏng, nhãn giải phẫu, thanh điều khiển và chuyển động hàm.
- 101/101 callback kiểm thử logic đã chạy với DOM/Canvas giả lập. Chromium, ảnh thật, âm thanh và nghiệm thu trực quan chưa được xác nhận. Hai kỳ vọng cũ được cập nhật: giới hạn 90 cố định đổi thành giới hạn theo seed; kiểm tra hàm phân chia vẫn nguyên văn, nhưng hàm grow nay dùng giới hạn động.

## Cơ sở khoa học
- eHOMD: https://www.homd.org/
- Biogeography: https://pmc.ncbi.nlm.nih.gov/articles/PMC4760785/
- Matrix: https://pmc.ncbi.nlm.nih.gov/articles/PMC9413593/
- Deep dentin: https://pubmed.ncbi.nlm.nih.gov/32196394/ — không thấy khác biệt có ý nghĩa giữa lớp nông và sâu trong nghiên cứu này.
- Dentine load: https://pmc.ncbi.nlm.nih.gov/articles/PMC3883984/ — 1.379×10³–1.153×10⁸ vi khuẩn/mg ngà trong mẫu nghiên cứu, không phải quy chuẩn chung.
- Endodontic microbiology: https://doi.org/10.1111/iej.13677
- Apical microbiome: https://doi.org/10.1111/iej.14071 — tải lượng toàn ống tủy nguyên phát có thể dao động 10³–10⁸, không trực tiếp so với mật độ mg ngà.
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10819217/ và https://pubmed.ncbi.nlm.nih.gov/40069919/
