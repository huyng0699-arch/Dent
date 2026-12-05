# Mô hình khoa học và phương thức khám phá

## Mục đích

Lát cắt giúp người sử dụng liên hệ một thao tác với thay đổi trong hệ vi sinh và mô răng. Phần trình bày dùng mô tả khoa học tương tác và giáo dục sức khỏe răng miệng. Cốt mở đầu là em bé không tên, răng hàm và góc quan sát từ bên ngoài; bệnh tiếp tục theo các nhánh diễn tiến có điều kiện.

## Hiệu chỉnh hiện hành trong 0.3.5.0

Hiệu chỉnh ngày 05/12/2026 tách rõ hình màng thụ đắc, vi khuẩn tiên phong và ma trận ngoại bào; tăng khả năng nhìn thấy nền bám mỏng sau một lượt chải nhưng vẫn cho phép nhiều lượt làm sạch tiếp. Điểm bám collagen nướu theo xê măng nằm về phía chóp của biểu mô nối. Diễn tiến sau áp xe có hình lan mô mềm, vận chuyển vi khuẩn trong mạch và ba trạng thái riêng cho vi khuẩn huyết, đáp ứng toàn thân và suy chức năng cơ quan. Các nhánh còn phụ thuộc nguồn nhiễm và đáp ứng vật chủ. Mô hình không dùng một ngưỡng vi khuẩn trong máu để chẩn đoán sepsis. Chi tiết giả định, kiểm tra và nguồn bổ sung nằm trong [ghi chú 0.3.5.0](refinement-v0.3.5.0.md).

Diễn tiến quanh chóp không tự mở bảng kết quả hay buộc bắt đầu lại. Các trạng thái bệnh là các nhánh có điều kiện. Đồng thời, mất men–ngà tiếp tục nếu môi trường sâu răng còn hoạt động; thân răng mất nâng đỡ có thể sụp vỡ. Phần mất mô cứng là trạng thái không đảo ngược bằng tái khoáng hoặc giảm nhiễm khuẩn đơn thuần. Cơ sở: [NIDCR về tiến trình sâu răng](https://www.nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process).

Sâu chân răng trong bản này cần tụt nướu làm lộ bề mặt cùng hoạt tính sinh acid. Tiêu chân quanh chóp được xét riêng khi viêm kéo dài và nguồn hoạt động; không gán bắt buộc cho mọi áp xe. Nghiên cứu [Vier & Figueiredo (2004), DOI 10.1111/j.1365-2591.2004.00830.x](https://doi.org/10.1111/j.1365-2591.2004.00830.x) là cơ sở cho khả năng tiêu chân đi kèm tổn thương quanh chóp, không cung cấp xác suất hoặc tốc độ mô phỏng. Hệ số và mặt cắt sụp thân/tiêu chân chỉ là lựa chọn triển khai định tính, chưa mô hình hóa cơ học gãy răng.

Vi khuẩn ngà và ống tủy cập nhật vị trí theo vùng tổn thương đang mở rộng; số lượng hình bị giới hạn vì hiệu năng không giới hạn độ sâu xâm nhập. Không coi chuyển động biểu tượng là phép giải vận chuyển tế bào hay tốc độ xâm nhập đã được đo.

Gai nướu được dựng theo từng khoảng kẽ; biểu mô nối, nhóm sợi nướu và các bó dây chằng nối xê măng–xương ổ có vị trí riêng. Đường dẫn lưu minh họa đi sát mặt ngoài chân răng rồi đến khe nướu hoặc niêm mạc, không khẳng định đây là đường đi duy nhất trong cơ thể. Dẫn lưu qua khe nướu không tự xác lập viêm nha chu. Đối chiếu [AAE về quan hệ tủy–nha chu](https://www.aae.org/specialty/wp-content/uploads/sites/2/2017/05/ss01ecfe.pdf), [AAE về tổn thương nội nha–nha chu](https://www.aae.org/specialty/endodontic-periodontic-lesions/) và [McGill Histology Atlas](https://earlet.biomed.mcgill.ca/HA/html/oc_28_E.html).

Các mô tả phiên bản cũ bên dưới là lịch sử phát triển. Quy tắc tự mở kết quả của 0.3.4.11 đã được bỏ trong bản hiện hành. Chi tiết thuật toán và phạm vi kiểm tra: [refinement-v0.3.5.0.md](refinement-v0.3.5.0.md).

## Đối chiếu cơ chế với y văn

| Thành phần | Điều y văn hỗ trợ | Cách biểu diễn trong bản 0.3.4.10 |
| --- | --- | --- |
| Sinh thái sâu răng | Mất khoáng liên quan cộng đồng biofilm, dinh dưỡng và nhiều yếu tố vật chủ/môi trường [1]. | Cơ chất, hoạt động sinh acid, sức đệm và bảo vệ cùng tác động vào cân bằng khoáng. |
| Nước bọt | Làm sạch, sức đệm và môi trường khoáng là những chức năng có liên quan [2]. | Nước và giấc ngủ điều chỉnh hồi pH theo hàm nền 0.3.4.3. Lưu lượng/sức đệm tương đối là chỉ số quan sát bổ sung, không được hồi tiếp lần nữa vào cùng phương trình pH. |
| Ma trận và vi môi trường | Glucan và cấu trúc EPS ảnh hưởng tổ chức biofilm; điều kiện cục bộ có thể khác trung bình [3]. | 27 vùng theo dõi mật độ, EPS, phần nền trưởng thành và lớp bám lỏng. pH dùng lại chỉ số bề mặt chung; không mô tả gradient pH định lượng giữa các vùng. |
| Nuôi dưỡng chéo | Veillonella dùng lactate; tương tác với S. mutans phụ thuộc chủng và môi trường, có thể hỗ trợ biofilm trong thí nghiệm [4]. | Một phần lactate được chuyển sang chỉ số acid hữu cơ khác; cơ chế không biến Veillonella thành chất trung hòa acid. |
| Cạnh tranh | Trong điều kiện thí nghiệm có oxy, S. sanguinis/S. gordonii có thể ức chế S. mutans qua H₂O₂ [5]. | Chỉ số H₂O₂ tương đối phụ thuộc thành viên và oxy tương đối; trong 0.3.4.10 chỉ số này điều chỉnh sinh trưởng tương đối của nhóm mutans. Hệ số không được diễn giải thành hiệu lực kháng khuẩn lâm sàng. |
| Chải răng | Chải răng loại bỏ một phần mảng bám; kỹ thuật, thời gian và vùng tiếp cận ảnh hưởng hiệu quả [6]. | Lượt quét làm giảm tế bào theo tọa độ và mức che chở của phần nền. Kết thúc không đặt toàn bộ sinh khối bằng không; giữ pellicle, phần ma trận, mô sâu và tế bào còn lại. Không có bộ đếm chờ cố định trước tái tiếp nhận. |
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
pH tiến dần về mức đích chịu ảnh hưởng sinh acid, lớp bám, nước và giấc ngủ theo hàm nền
cân bằng khoáng = mất khoáng có điều chỉnh bảo vệ − hỗ trợ tái khoáng
```

Đây là hệ thống chỉ số được chuẩn hóa để minh họa quan hệ. Nó không giải phương trình cân bằng hóa học đầy đủ, không bảo toàn khối lượng các chất như một mô hình hóa sinh định lượng, và không suy ra nồng độ mol từ các chỉ số.

Các hệ số như mức bảo vệ `0.88` tại trung tâm lớp trám bít, tốc độ tiêu thụ lactate, tốc độ làm sạch và thời gian can thiệp là tham số triển khai. Chúng **không phải** tỷ lệ hiệu quả điều trị, tốc độ phản ứng được đo hay thời gian thao tác nha khoa thực tế. Việc kiểm thử kiểm tra chiều tác động và tính nhất quán của thuật toán.

### Mô hình bề mặt

- 27 vùng được dùng cho mật độ và các thành phần lớp bám; các giá trị pH vị trí bằng chỉ số bề mặt chung trong 0.3.4.10.
- Lớp bám dày làm giảm oxy tương đối. Đây là phép minh họa gradient, không phải mô phỏng khuếch tán oxy có đơn vị vật lý.
- Phân chia có chu kỳ riêng sau bám ổn định, phụ thuộc cơ chất, sản phẩm trao đổi chất, pH tương đối, cạnh tranh và mật độ cục bộ. Tiếp nhận và rời bề mặt là các quá trình riêng; không đột ngột thay loài trên cùng một tế bào.
- Danh sách 20 loài là tập minh họa. Điều kiện bám và nguồn cung điều chỉnh nhóm bề mặt; các loài có thể tồn tại ở nhiều vị trí và bối cảnh ngoài đời.

### Can thiệp

- Chải răng có lượt quét tự động ba giây mô hình. Ma trận điều chỉnh mức tiếp cận; sau quét giữ phần nền và tế bào còn lại. Tiếp nhận từ nước bọt tiếp tục theo điều kiện bám. Thời lượng và hệ số là tham số trình bày, không phải hiệu quả lâm sàng.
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

Người sử dụng quan sát trước, tương tác và đối chiếu thay đổi, sau đó mở nội dung giải thích khi cần. Hồ sơ loài, cơ chế, khái niệm và giải phẫu liên kết với nhau. Nguồn đối chiếu nằm trong tài liệu phát triển, không hiển thị trong ứng dụng. Âm thanh và chuyển động tạo phản hồi cho thao tác; không được dùng làm chỉ số chẩn đoán.

Các tổng quan về giáo dục tương tác trong nha khoa là cơ sở tham khảo thiết kế [14]. Hiệu quả học tập của chính sản phẩm này chưa được đo bằng nghiên cứu người dùng; kiểm thử phần mềm không xác lập hiệu quả giáo dục.

## Diễn tiến tự phân nhánh trong 0.3.4.7

Các pha 0–4 giữ phần diễn tiến thân răng và ống tủy. Từ vùng quanh chóp, chỉ mục 5–7 là nhóm trạng thái hiển thị, không còn là một chuỗi thời gian bắt buộc đến biểu hiện toàn thân. Mỗi chóp của răng 6 có trạng thái riêng: hoạt động nguồn, viêm, mô hạt, mủ, đáp ứng biểu mô, mất xương, đường dẫn lưu và mức lan rộng. Những đặc điểm này có thể cùng tồn tại.

Điều kiện đầu của mỗi lượt được sinh từ mã khởi tạo: khả năng khu trú tương đối của vật chủ, hoạt tính nguồn, xu hướng đáp ứng biểu mô, khả năng dẫn lưu, hàng rào mô và trở lực lan về mỗi phía. Một phần tình huống có mất bám dính nha chu từ trước. Hệ số chọn tình huống `0.28` là tham số tạo sự đa dạng, không phải tỷ lệ viêm nha chu trong dân số. Nút bắt đầu lại tạo mã mới; nhập lại mã cũ tái lập cùng điều kiện. Bộ sinh số dùng cho nhánh nằm trong trạng thái mô hình; vẽ và phát âm thanh không sử dụng nó.

Trong mỗi bước tính, các trọng số chuyển diễn tiến đủ điều kiện được ký hiệu `lambda[k]`. Xác suất có một sự kiện trong bước là:

```text
P(có sự kiện trong dt) = 1 - exp(-sum(lambda[k]) * dt)
P(chọn k | đã có sự kiện) = lambda[k] / sum(lambda[k])
```

Đây là phương thức lấy mẫu thuật toán, không phải phương trình đã được hiệu chuẩn bằng đoàn hệ người bệnh. Trọng số được tính lại theo trạng thái; các hệ số và ngưỡng thời gian chỉ có đơn vị thời gian mô hình.

| Chuyển diễn tiến | Điều kiện được kiểm tra trong thuật toán |
| --- | --- |
| Mô hạt viêm | Có nguồn hoạt động, đủ thời gian viêm đại diện và ít mủ. |
| Đáp ứng tạo nang | Có viêm kéo dài, mô hạt, nguồn hoạt động, xu hướng đáp ứng biểu mô và ít mủ tại thời điểm khởi phát. |
| Tạo mủ | Có nguồn hoạt động; trọng số tăng với hoạt tính nguồn và giảm với khả năng khu trú. |
| Hình thành đường dẫn lưu | Có mủ và tổn thương mô; trở lực mô và khả năng dẫn lưu điều chỉnh trọng số. Đường cần phát triển đến bề mặt trước khi có tác dụng dẫn lưu đầy đủ. |
| Lan rộng | Có mủ, tổn thương mô và điều kiện thuận lợi cho lan; dẫn lưu làm giảm tải mủ nên có thể làm thay đổi diễn tiến tiếp theo. |
| Hồi phục | Sau kiểm soát nguồn, viêm và mủ giảm nhanh hơn mất xương. Đáp ứng biểu mô tồn tại lâu hơn; mô hình chưa phân loại nang túi và nang thực sự hay dự báo nhu cầu phẫu thuật nang. |

Hình nang là minh họa mô học cho trạng thái đã được thuật toán tạo ra. Chẩn đoán nang thực tế cần đối chiếu lâm sàng và mô bệnh học; hình thấu quang đơn thuần không xác định nang. Cơ sở: [AAE về bệnh học quanh chóp](https://www.aae.org/specialty/a-concise-guide-to-pathology-within-endodontics/).

### Đường dò và mô nha chu

Đường dẫn lưu được vẽ ngoài mô cứng của răng, đi đến niêm mạc hoặc khe nướu. Dẫn lưu qua khe nướu đơn độc không được đồng nhất với mất bám dính nha chu phối hợp. Trạng thái nội nha–nha chu trong bản này cần nền bệnh nha chu, mất bám dính đại diện và thông thương với vùng nội nha. Thao tác chăm sóc nha chu thay đổi điều kiện duy trì bệnh, không xóa tức thì toàn bộ mất xương.

Hệ sợi dây chằng được thể hiện với các nhóm mào xương ổ, ngang, chéo, chóp và liên chân. Đầu sợi liên kết xê măng và xương là sợi Sharpey. Các cấu trúc được phóng đại nhằm quan sát; ảnh không dùng đo chiều rộng dây chằng hay khoảng bám dính. Nguồn: [El Chaar & Abitbol, giải phẫu nha chu](https://catalogimages.wiley.com/images/db/pdf/9781119793557.excerpt.pdf) và [hướng dẫn EFP](https://onlinelibrary.wiley.com/doi/10.1111/jcpe.70166).

### Răng kế cận và phạm vi lan

Răng 5 nằm bên trái có một chân. Răng 6 ở giữa có hai chân. Răng 7 bên phải có hai chân với hình chân riêng. Đây là bố trí răng vĩnh viễn được chọn cho hình minh họa theo yêu cầu sản phẩm; số thứ tự chưa quy về mã răng bốn góc phần tư.

Phạm vi ảnh hưởng quanh chóp được đối chiếu với vị trí các chóp lân cận và trở lực lan mỗi phía. Chỉ khi trường tổn thương chạm vùng quanh chân răng, các chỉ số viêm và mất xương của răng đó mới tăng. Bản này giữ tủy răng 5 và 7 còn sống; chưa mô hình hóa nguồn nhiễm ống tủy độc lập tại hai răng này. Tổn thương quanh chóp lan gần một răng không đủ để gán hoại tử tủy cho răng đó.

Phần lan mô mềm đang là trường không gian giản lược, chưa phân đoạn đầy đủ các khoang cân cơ, không tính cơ sinh học hay khuếch tán có đơn vị vật lý. Hướng lan phụ thuộc hình học và tham số trở lực đã công khai. Các kết quả không phải dự đoán vị trí nhiễm khuẩn ở người bệnh.

### Toàn thân và theo dõi

Chỉ số biểu hiện toàn thân tăng trong một số tình huống lan rộng và được theo dõi riêng với nguồn nhiễm, tải mủ và phạm vi mô mềm. Nó không phải SOFA, không xác lập sepsis và không biến tất cả các tình huống thành kết cục toàn thân. Nguồn định nghĩa: [Sepsis-3](https://jamanetwork.com/journals/jama/fullarticle/2492881).

Sau can thiệp, đường dò, mô quanh chóp và xương có nhịp hồi phục khác nhau; cơ sở lâm sàng tham khảo là [nghiên cứu theo dõi răng có đường dò sau nội nha](https://pubmed.ncbi.nlm.nih.gov/33991021/). Tốc độ hồi phục trong mã là tham số minh họa, không lấy trực tiếp từ tỷ lệ thành công hay thời gian trong nghiên cứu.

Lịch sử quanh chóp giữ tối đa 180 mẫu, nhật ký giữ 32 sự kiện. CSV riêng gồm phiên bản, mã khởi tạo, thời gian mô hình, nguồn nhiễm, mủ, lan mô mềm, biểu hiện toàn thân, viêm nha chu răng 5 và răng 7. Tất cả các cột sinh học là chỉ số tương đối.

## Hai nguồn nhiễm độc lập trong 0.3.4.8

Khi đã có thông thương nội nha–nha chu trên nền bệnh nha chu, mô hình theo dõi riêng chỉ số nguồn trong ống tủy (`rootSource`) và nguồn nha chu (`periodontalSource`). Nguồn tác động vào vùng quanh chóp được minh họa bằng:

```text
source = clamp(rootSource + communication * 0.75 * periodontalSource, 0, 1)
```

Hệ số 0.75 là hệ số kết hợp chỉ số để trình bày, không phải tỷ lệ đóng góp được đo ở người. Nguồn nha chu không được cộng vào vùng quanh chóp khi chưa có thông thương trong mô hình.

Điều trị nội nha làm giảm mục tiêu duy trì nguồn ống tủy. Chăm sóc nha chu làm giảm mục tiêu duy trì nguồn nha chu. Các giá trị giảm theo thời gian thay vì bị đặt ngay về không. Nếu còn một nguồn hoạt động có thông thương, nhánh viêm/tạo mủ/lan rộng vẫn được xét khi đủ điều kiện và trạng thái chưa được ghi là đã hồi phục. Sau khi các nguồn liên quan được kiểm soát, mô viêm, mủ và mất xương tiếp tục có nhịp hồi phục riêng. Nền bệnh nha chu chưa được xử lý cũng không tự biến mất chỉ nhờ xử lý ống tủy.

Đây là cách biểu diễn tình huống có nguồn nha chu độc lập đang hoạt động, không gán nhu cầu điều trị nha chu giống nhau cho mọi đường dò nguồn nội nha. Tham khảo [SDCEP về tổn thương nội nha–nha chu phối hợp](https://periodontalcare.sdcep.org.uk/guidance/managing-disease/other-periodontal-conditions/combined-endo-perio-lesions/).

CSV quanh chóp của 0.3.4.8 có 11 cột; thêm `root_source_relative` và `periodontal_source_relative` sau chỉ số nguồn tổng hợp. Lịch sử vẫn giới hạn 180 mẫu. Phiên bản trước giữ nguyên schema 9 cột. Cả hai schema đều là dữ liệu do thuật toán tạo, không phải đo lường lâm sàng.

Nền vùng xương được vẽ một lần vào canvas tĩnh rồi dùng lại. Thay đổi này và thay đổi giới hạn kéo camera không tham gia bộ sinh ngẫu nhiên của mô hình. Các kiểm tra tái lập được chạy cả khi thay đổi số lần vẽ.

## Bám dính và hình thành biofilm trong 0.3.4.10

Trạng thái khởi tạo là một trường men vừa được làm sạch, không phải toàn bộ khoang miệng vô khuẩn. Bể vi sinh trong nước bọt tiếp tục cung cấp tế bào; pellicle là lớp hấp phụ không có tế bào, được vẽ tách khỏi ma trận vi khuẩn. Nguồn: Heller và cộng sự (2016), DOI 10.1128/AEM.03984-15; Diaz và cộng sự (2006), DOI 10.1128/AEM.72.4.2837-2848.2006.

Thuật toán phân biệt vận chuyển thụ động, tiếp xúc tạm thời, thiết lập bám ổn định, phân chia và rời bề mặt. Nhóm Streptococcus/Actinomyces minh họa được ưu tiên trong pha đầu. Trình tự của từng loài không bị ấn định; thành phần phụ thuộc nguồn cung và điều kiện tại vùng bám. Không mô phỏng toàn bộ đa dạng vi sinh bằng tám loài bề mặt đang chọn.

Mỗi đơn vị bám ổn định có chu kỳ riêng; dinh dưỡng và điều kiện cục bộ tích lũy tiến độ của nó. Tế bào con có cùng loài với mẹ, xuất hiện lân cận và có tuổi mới. Tế bào khác loài được đưa đến qua dòng nước bọt hoặc đồng bám dính. Việc bấm ăn thay đổi cơ chất, không tạo trực tiếp các đợt nhân bản đồng loạt.

Veillonella có thể tiếp xúc với bề mặt nhưng cần lactate sẵn có để sinh trưởng trong mô hình; carbohydrate của thức ăn không trực tiếp nuôi dưỡng loài này. Nguồn: Periasamy & Kolenbrander (2010), DOI 10.1128/JB.01631-09. F. nucleatum được phép tham gia cộng đồng bề mặt có đối tác, ma trận và điều kiện oxy tương đối; không chỉ xuất hiện ở quanh chóp.

Ma trận được tổng hợp tại nơi đã có tế bào bám ổn định. Có phần tổng hợp nền chung và phần tăng với nhóm tạo glucan khi có sucrose. Các vi cụm và màng mảnh phát triển trước lớp bám dày; nơi chưa có tế bào không tự sinh EPS. Nguồn về S. mutans/Gtf và sucrose: Koo và cộng sự (2010), DOI 10.1128/JB.01649-09. Khả năng tổng hợp glucan của S. sobrinus được đối chiếu thêm với DOI 10.1128/JB.173.3.989-996.1991. Kết quả trên hệ thí nghiệm này không được tổng quát thành “mọi EPS đều cần S. mutans hoặc sucrose”.

Các chỉ số 27 vùng theo dõi mật độ, ma trận và lactate tương đối. pH vẫn là chỉ số bề mặt chung; mô hình không giải vận chuyển phản ứng hay cân bằng điện tích. Pellicle, ma trận và tế bào có biểu diễn đồ họa riêng. Chải làm giảm sinh khối theo mức tiếp cận; sự bám trở lại phụ thuộc nguồn cung và nền còn lại, thay cho đợt tái xuất hiện nhiều đơn vị cùng lúc sau thời gian chờ cố định.

Các hằng số tốc độ tạo pellicle, thời gian vận chuyển/thiết lập, chu kỳ phân chia, trọng số tiếp nhận, tốc độ tổng hợp ma trận và giới hạn 175 đơn vị là tham số thiết kế của mô hình giáo dục. Chưa có phép quy đổi giây mô hình thành giờ sinh học hoặc hiệu chuẩn số lượng theo CFU. Kiểm thử xác nhận các ràng buộc nhân quả của thuật toán, không xác lập tốc độ sinh học thực. Nhật ký nội bộ tiếp xúc/thiết lập/phân chia/rời bề mặt giới hạn 240 sự kiện; không thêm bảng nguồn tra cứu vào giao diện.

## Lịch sử hiệu chỉnh bề mặt và đồ họa trong 0.3.4.9

Hàm nền của 0.3.4.3 được lưu trong `tests/fixtures/baseline-0343.json` cùng SHA-256 của tệp gốc. Đối chiếu tự động kiểm tra cách làm mượt mật độ, tích lũy EPS, giữ phần nền trưởng thành, pH, số lượng trước ngưỡng hiển thị, đường đi vào ngà/ống tủy và thời gian tái lập sau chải. Các kiểm tra này xác nhận hành vi mã, không chứng nhận một mô hình sinh học định lượng.

Giới hạn đồ họa là 175 đơn vị bề mặt thường, 245 khi tăng tạm thời và 90 mỗi nhóm vùng sâu; mỗi đợt vào mô sâu tối đa 9. Một đơn vị có thể được vẽ như cầu khuẩn đơn, chuỗi, cặp hoặc bó sợi. Lịch sử đếm đơn vị thuật toán, không đếm từng hạt của hình vẽ, không quy đổi CFU hay nồng độ. Các giới hạn phục vụ khả năng quan sát và hiệu năng.

Lỗi ngừng tiếp nhận loài khi chạm giới hạn được sửa bằng thay thế tối đa một đơn vị bề mặt tiếp cận được trong một sự kiện tiếp nhận. Mô sâu không bị thay thế bởi sự kiện này. Quần thể dưới ngưỡng giữ cách phân chia nền. Tỷ lệ sự kiện `0.17`, danh sách loài minh họa và thời gian mở nhóm là tham số trình bày, không suy ra từ tỷ lệ quần thể người. Phát triển cộng đồng là quá trình có bám dính, tương tác và thay đổi thành phần; cơ sở quan sát là nghiên cứu enamel-chip của Diaz và cộng sự (2006), DOI 10.1128/AEM.72.4.2837-2848.2006. Phương thức giới hạn hình vẽ và thay thế là suy luận triển khai riêng.

Nhóm quanh chóp được vẽ khi ổ có nguồn hoạt động, cả trước tạo mủ. Nhóm gắn với nhánh sinh mủ cần đủ mủ hoặc lan rộng; không dùng sự hiện diện của một loài làm chẩn đoán nang hay áp xe. Hai nguồn nội nha–nha chu và bố trí răng kế cận giữ mô hình 0.3.4.8.

Các mục nguồn tra cứu được gỡ khỏi HTML. Nội dung hồ sơ và thuật ngữ được giữ. Nền sáng, hình răng/vi khuẩn cũ, nhãn tương phản và hình mở đầu là thay đổi trình bày; không tham gia bộ sinh số ngẫu nhiên.

## Định vị, trình bày và kết quả trong 0.3.4.11

R46 là răng cối lớn thứ nhất hàm dưới phải theo FDI. Trong cảnh khuôn mặt nhìn đối diện, phải của bệnh nhân nằm bên trái màn hình và răng được chọn ở cung dưới. Lát cắt tiếp theo nhìn từ phía má hàm dưới phải; thứ tự hiển thị là R47–R46–R45 từ trái sang phải màn hình. Vị trí nội bộ trong mã giữ ký hiệu 5/6/7; nhãn hiển thị và dữ liệu xuất dùng R45/R46/R47. Chân ở phía R45 là chân gần, chân phía R47 là chân xa. Giải phẫu chọn cho minh họa là R45 một chân, R46 hai chân và R47 hai chân; không quy số chân này thành quy tắc cho mọi cá thể. Đối chiếu FDI: [NSW Health, mục Charting and Tooth Identification](https://www.health.nsw.gov.au/policies/manuals/Documents/pmm-a275-a279.pdf).

Mở đầu là hình vector bé gái không tên. Camera tiến đến miệng, vùng R46 đã đánh dấu trên cung dưới, chuyển sang lát cắt toàn cảnh rồi đến bề mặt. Chuyển cảnh dùng đồng hồ giao diện, không làm diễn tiến bệnh chạy trước. Người dùng sau đó có thể xem hoặc bỏ qua tour khoanh sáng từng điều khiển. Tour giữ riêng trạng thái tạm dừng người dùng.

Canvas dùng chiều cao logic cố định và chiều rộng theo tỷ lệ vùng hiển thị. Kích thước cửa sổ chỉ thay đổi phép chiếu và camera, không thay đổi nguồn nhiễm hay bộ sinh số ngẫu nhiên. Các phép chiếu, kéo hình, điểm chạm nhãn và vùng chạm răng đã cùng đổi sang hướng nhìn từ phía má. Phần trăm dùng đường viền chữ mảnh để giữ sắc độ nhẹ trên nền men/ngà.

Các điểm kết quan sát gồm khu trú kéo dài, nhánh nang, áp xe khu trú, có đường dẫn lưu, lan rộng, biểu hiện toàn thân và hồi phục. Kết quả là ảnh chụp trạng thái của thuật toán, không phải tiên lượng lâm sàng. Một nhánh đã được xem chỉ được tự mở kết quả một lần trong lượt; người dùng có thể tiếp tục quan sát hoặc can thiệp. Các mốc tuổi mô hình phục vụ nhịp trình bày, không phải thời gian phát bệnh thực tế.

Trạng thái hồi phục chỉ được trình bày khi nguồn nội nha và nguồn quanh chóp liên quan đã giảm dưới ngưỡng mô hình, cả hai chóp đạt trạng thái repaired và không còn nguồn nha chu thông thương chưa xử lý. Nếu quanh chóp đã hồi phục nhưng còn bệnh nha chu độc lập không thông thương, kết quả ghi riêng tình trạng đó và vẫn cho phép chăm sóc nha chu. Kết quả dẫn lưu giữ nút xử lý nguồn; không gọi giảm mủ là hết nhiễm khuẩn.

Lượt mới tạo mã khởi tạo mới và xóa trạng thái kết quả đã xem. Nút tiếp tục giữ nguyên tình huống. Nội dung mô hình, ma trận, bám dính và các hệ số bệnh sinh của 0.3.4.10 được giữ. Khác biệt về quỹ đạo khi người dùng đóng/mở tour hoặc kết quả là do mô hình được tạm dừng khi các lớp giao diện đó đang mở.

## Nguồn nền tảng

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

Danh pháp vi sinh được đối chiếu trong tài liệu phát triển; ứng dụng không chứa liên kết tra cứu ngoài. Danh pháp và nơi cư trú được đối chiếu thêm với [eHOMD](https://www.homd.org/taxa/taxon_table).


