# Mô hình khoa học và phương thức khám phá

## Mục đích

Lát cắt giúp người sử dụng liên hệ một thao tác với thay đổi trong hệ vi sinh và mô răng. Phần trình bày dùng mô tả khoa học tương tác và giáo dục sức khỏe răng miệng. Cốt mở đầu là em bé không tên, răng hàm và góc quan sát từ bên ngoài; kết thúc vẫn nằm trong các nhánh hiện có.

## Đối chiếu cơ chế với y văn

| Thành phần | Điều y văn hỗ trợ | Cách biểu diễn trong bản 0.3.4.6 |
| --- | --- | --- |
| Sinh thái sâu răng | Mất khoáng liên quan cộng đồng biofilm, dinh dưỡng và nhiều yếu tố vật chủ/môi trường [1]. | Cơ chất, hoạt động sinh acid, sức đệm và bảo vệ cùng tác động vào cân bằng khoáng. |
| Nước bọt | Làm sạch, sức đệm và môi trường khoáng là những chức năng có liên quan [2]. | Các chỉ số lưu lượng/sức đệm tương đối làm thay đổi tốc độ hồi pH và rửa trôi. Ngủ làm giảm lưu lượng tương đối. Nước rửa trôi không được đồng nhất với phục hồi chức năng tuyến. |
| Ma trận và vi môi trường | Glucan và cấu trúc EPS ảnh hưởng tổ chức biofilm; điều kiện cục bộ có thể khác trung bình [3]. | Bề dày và ma trận tạo chênh lệch pH tương đối giữa 27 vùng bề mặt. |
| Nuôi dưỡng chéo | Veillonella dùng lactate; tương tác với S. mutans phụ thuộc chủng và môi trường, có thể hỗ trợ biofilm trong thí nghiệm [4]. | Một phần lactate được chuyển sang chỉ số acid hữu cơ khác; cơ chế không biến Veillonella thành chất trung hòa acid. |
| Cạnh tranh | Trong điều kiện thí nghiệm có oxy, S. sanguinis/S. gordonii có thể ức chế S. mutans qua H₂O₂ [5]. | Chỉ số H₂O₂ tương đối phụ thuộc thành viên và oxy tương đối, ảnh hưởng trọng số sinh trưởng. |
| Chải răng | Chải răng loại bỏ một phần mảng bám; kỹ thuật, thời gian và vùng tiếp cận ảnh hưởng hiệu quả [6]. | Đầu bàn chải tác động theo tọa độ. Tế bào ở vùng xa hoặc trong mô sâu được giữ lại; không xóa sạch cả hệ vi sinh khi kết thúc thao tác. |
| Fluoride và khoáng | Fluoride hỗ trợ bảo vệ khoáng và kiểm soát tổn thương sớm; pH tới hạn không phải hằng số cho mọi môi trường [7,8]. | Điều chỉnh cân bằng mất/tái khoáng trong giai đoạn sớm. Mốc 5,5 là quy ước của mô hình. |
| Trám bít hố rãnh | Hướng dẫn ADA/AAPD hỗ trợ sử dụng phù hợp ở răng hàm lành hoặc tổn thương mặt nhai chưa tạo hốc [9]. | Can thiệp sẵn có trước tạo hốc, bảo vệ tại vùng rãnh. Bề mặt ngoài vẫn có hoạt động biofilm; các tế bào được phủ kín giảm tiếp cận cơ chất. |
| Phức hợp ngà–tủy | Ngà và tủy tham gia đáp ứng viêm, phòng vệ và sửa chữa trước tác động từ tổn thương [10]. | Tra cứu giải phẫu và mục cơ chế giải thích đáp ứng mô; không gán một loại vi khuẩn duy nhất cho mỗi chẩn đoán. |
| Quanh chóp, áp xe và lan rộng | Nhiễm khuẩn nội nha là cộng đồng đa loài; dẫn lưu và xử lý nguồn nhiễm có vai trò liên quan; lan rộng/toàn thân cần đánh giá mức độ nặng [11–13]. | Giữ các nhánh xử lý nguồn, dẫn lưu và chăm sóc khẩn cấp; dùng thuật ngữ “đáp ứng toàn thân” cho giai đoạn tương ứng. |

## Trạng thái và phương trình minh họa

`biofilm(dt)` cập nhật lớp bám, chỉ số môi trường và pH. `mineralDrive()` cung cấp hướng cân bằng khoáng cho diễn tiến tổn thương. Cấu trúc tổng quát:

```text
sinh acid = hoạt động đại diện × độ sẵn có cơ chất
lactate tiếp theo = lactate + tạo thành − được sử dụng − được rửa trôi
acid hữu cơ khác tiếp theo = giá trị hiện tại + phần chuyển hóa − rửa trôi
pH tiến dần về mức đích chịu ảnh hưởng sinh acid, lớp bám và sức đệm
cân bằng khoáng = mất khoáng có điều chỉnh bảo vệ − hỗ trợ tái khoáng
```

Đây là hệ thống chỉ số được chuẩn hóa để minh họa quan hệ. Nó không giải phương trình cân bằng hóa học đầy đủ, không bảo toàn khối lượng các chất như một mô hình hóa sinh định lượng, và không suy ra nồng độ mol từ các chỉ số.

Các hệ số như mức bảo vệ `0.88` tại trung tâm lớp trám bít, tốc độ tiêu thụ lactate, tốc độ làm sạch và thời gian can thiệp là tham số triển khai. Chúng **không phải** tỷ lệ hiệu quả điều trị, tốc độ phản ứng được đo hay thời gian thao tác nha khoa thực tế. Việc kiểm thử kiểm tra chiều tác động và tính nhất quán của thuật toán.

### Mô hình bề mặt

- 27 vùng được dùng cho lớp bám và pH cục bộ.
- Lớp bám dày làm giảm oxy tương đối. Đây là phép minh họa gradient, không phải mô phỏng khuếch tán oxy có đơn vị vật lý.
- Khả năng chịu acid và các tương tác làm thay đổi lựa chọn tế bào sinh trưởng. Hệ số không phải xếp hạng độc lực của loài.
- Thời điểm và vị trí xuất hiện của 20 loài là lựa chọn trình bày; các loài có thể tồn tại ở nhiều vị trí và bối cảnh ngoài đời.

### Can thiệp

- Chải răng có lượt quét tự động và điều khiển bằng kéo. Hiệu ứng cơ học tập trung tại đầu bàn chải; các thành phần mảng bám giảm dần theo tiếp xúc.
- Fluoride trong thao tác chải được mô tả riêng với tác dụng cơ học.
- Trám bít là hàng rào cục bộ. Nó không tạo phục hồi cho phần mô đã tạo hốc và không làm toàn miệng miễn nhiễm sâu răng.
- Điều trị mô sâu, trám, nội nha, dẫn lưu và khẩn cấp là các nhánh được giản lược. Chỉ định thực tế còn phụ thuộc loại răng, chẩn đoán, khả năng phục hồi và tình trạng người bệnh.
- Diễn tiến sau can thiệp nguồn có thời gian hồi phục trong mô hình; việc nhỏ ổ mủ và việc kiểm soát nguồn được giữ thành hai trạng thái.

## Tính lặp lại và dữ liệu

Mô hình dùng bộ sinh số giả ngẫu nhiên có mã khởi tạo, bước tính cố định `1/60` giây mô hình. Kết quả lặp lại khi cùng mã khởi tạo, cùng trạng thái đầu và cùng chuỗi thao tác ở cùng bước tính. Tốc độ vẽ và bộ sinh âm thanh không sử dụng chuỗi ngẫu nhiên của mô hình.

Lịch sử giữ tối đa 180 mẫu. CSV gồm:

| Cột | Ý nghĩa |
| --- | --- |
| `model_version` | Phiên bản thuật toán. |
| `seed` | Mã khởi tạo của lượt quan sát. |
| `time_model_s` | Thời gian trong mô hình, không phải thời gian bệnh thực tế. |
| `pH_model_mean` | pH trung bình được mô hình hóa. |
| `pH_model_lesion` | pH mô hình tại vùng tổn thương. |
| `saliva_relative` | Lưu lượng nước bọt tương đối, không phải ml/phút. |
| `lactate_relative` | Chỉ số lactate tương đối, không phải nồng độ. |
| `stage_index` | Chỉ mục giai đoạn hiện tại. |
| `displayed_cells` | Số tế bào đại diện được hiển thị, không phải CFU hay số vi khuẩn thực trong miệng. |

## Thiết kế giáo dục

Người sử dụng quan sát trước, tương tác và đối chiếu thay đổi, sau đó mở nội dung giải thích khi cần. Hồ sơ loài, cơ chế, khái niệm, giải phẫu và nguồn tham khảo liên kết với nhau. Âm thanh và chuyển động tạo phản hồi cho thao tác; không được dùng làm chỉ số chẩn đoán.

Các tổng quan về giáo dục tương tác trong nha khoa là cơ sở tham khảo thiết kế [14]. Hiệu quả học tập của chính sản phẩm này chưa được đo bằng nghiên cứu người dùng; kiểm thử phần mềm không xác lập hiệu quả giáo dục.

## Nguồn chính

1. [ORCA/IADR: Terminology of Dental Caries and Dental Caries Management](https://pubmed.ncbi.nlm.nih.gov/31590168/).
2. [Lenander-Lumikari & Loimaranta: Saliva and dental caries](https://pubmed.ncbi.nlm.nih.gov/10553245/).
3. [Koo và cs.: Exopolysaccharides Produced by S. mutans Glucosyltransferases](https://journals.asm.org/doi/10.1128/jb.01649-09).
4. [Abram và cs.: S. mutans–Veillonella in root caries and in vitro biofilms](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584289/).
5. [Kreth và cs.: Streptococcal Antagonism in Oral Biofilms](https://journals.asm.org/doi/10.1128/jb.00276-08).
6. [Seuntjens và cs.: Plaque scores after 1 or 2 minutes of toothbrushing — systematic review and meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC12371311/).
7. [NIDCR: Fluoride](https://www.nidcr.nih.gov/health-info/fluoride).
8. [Relationship between demineralization events, pH and plaque mineral content](https://pubmed.ncbi.nlm.nih.gov/1775480/).
9. [ADA/AAPD: Evidence-based clinical practice guideline for pit-and-fissure sealants](https://www.aapd.org/globalassets/assets/piis0002817716304731-sealants-cpg.pdf).
10. [Dental Pulp Defence and Repair Mechanisms in Dental Caries](https://pmc.ncbi.nlm.nih.gov/articles/PMC4619960/).
11. [Rôças & Siqueira: Candidate pathogens in acute apical abscesses and asymptomatic apical periodontitis](https://pmc.ncbi.nlm.nih.gov/articles/PMC5749828/).
12. [AAE: Abscessed Teeth](https://www.aae.org/patients/dental-symptoms/abscessed-teeth/).
13. [SDCEP: Acute apical abscess](https://www.acutedentalproblems.sdcep.org.uk/guidance/management-of-oral-conditions/common-oral-conditions/acute-apical-abscess/).
14. [Effect of game-based teaching on the oral health of children: systematic review of randomized trials](https://pubmed.ncbi.nlm.nih.gov/39087211/).

Từng hồ sơ vi sinh còn có nguồn nghiên cứu riêng và liên kết danh pháp LPSN. Danh pháp và nơi cư trú được đối chiếu thêm với [eHOMD](https://www.homd.org/taxa/taxon_table).
