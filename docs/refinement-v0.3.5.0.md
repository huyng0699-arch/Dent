# HOST ZERO v0.3.5.0

## Hiệu chỉnh màng bám, bám dính nướu và diễn tiến toàn thân · 05/12/2026

Màng thụ đắc từ nước bọt được thể hiện bằng một đường phủ liên tục rất mỏng trên phần men còn tồn tại. Đây là thành phần khác với tế bào và EPS của biofilm. Các vi khuẩn bám đáy có nét neo ngắn vào lớp màng; vi cụm có ma trận và các liên kết đồng bám dính riêng. Độ tương phản được tăng trong khi bề dày hình học của nền EPS vẫn giới hạn ở 2,2 đơn vị đồ họa. Sự xuất hiện của loài cầu nối trong mô hình cần có đối tác tiên phong và ma trận tại chỗ; điều kiện này là giản lược sinh thái, không khẳng định mọi chủng đều phụ thuộc tuyệt đối như vậy.

Một lượt chải cuốn phần bám lỏng và làm xáo trộn ma trận. Phần ma trận được che chở còn lại sau lượt đó được tính từ trạng thái bắt đầu lượt chải; lượt sau tính lại trên phần còn sót. Vì vậy có thể quan sát nền mỏng và tế bào còn lại mà không tạo lớp biofilm vĩnh viễn không thể làm sạch. Màng thụ đắc được giữ/tái lập trong độ phân giải thời gian hiện tại; mô hình không phân giải việc từng phân tử protein bị loại bỏ và hấp phụ lại. Các quá trình xâm nhập mô sâu tiếp tục được theo dõi riêng.

Bám dính nướu gồm một dải biểu mô nối theo đường mặt răng và các bó collagen nằm về phía chóp của dải đó. Điểm xuất phát răng–nướu được đặt trên xê măng, thay vì cùng một tọa độ ngang cho mọi độ sâu. Các bó răng–màng xương được bổ sung; nhóm vòng và xuyên vách vẫn là hình chiếu giản lược trong lát cắt dọc. Bộ nhớ hình được cập nhật cả khi vị trí mào xương thay đổi. Những nét nhỏ sát dải biểu mô minh họa bám dính qua màng đáy trong/thể bán liên kết, không phải các dây chằng nối biểu mô với răng.

Sau áp xe, điều kiện lan mô mềm và nguồn nhiễm có thể làm xuất hiện vi khuẩn trong lòng mạch. Những biểu tượng nhỏ này đi từ vùng chóp theo đường mạch, tách biệt với hồng cầu. Khi mới xuất hiện, góc tự động quan sát đường mạch trong một khoảng ngắn; góc cận cảnh, toàn cảnh và vị trí người dùng đã kéo tiếp tục có ưu tiên. Đường lan mô mềm là sơ đồ hình chiếu, không mô tả đầy đủ các khoang cân hoặc dự đoán khoang bị nhiễm trên một bệnh nhân.

Ba biến độc lập được theo dõi: vi khuẩn huyết, đáp ứng toàn thân và suy chức năng cơ quan. Đáp ứng toàn thân nhận đóng góp từ viêm lan tại chỗ và vi khuẩn huyết; biến suy chức năng cơ quan phụ thuộc đáp ứng viêm và tính nhạy cảm của vật chủ. Vì vậy, vi khuẩn huyết không tự gán sepsis và không phải điều kiện bắt buộc của nhánh suy chức năng cơ quan. Nhãn chính dùng “biến chứng toàn thân nặng”; kho tri thức giải thích khái niệm sepsis. Đổi màu ở hình cơ quan minh họa rối loạn chức năng, không tự gán viêm nội tâm mạc hoặc ổ nhiễm thứ phát tại mọi cơ quan.

Kiểm soát nguồn và chăm sóc khẩn cấp làm giảm các trạng thái theo nhịp riêng, không xóa tức thì mọi biến chứng. Nút theo dõi toàn thân xuất hiện khi có tình trạng tương ứng và cho phép trở về răng. Mô phỏng không tự mở bảng kết quả. Nhật ký bổ sung mốc vào máu, đáp ứng toàn thân và nhánh cơ quan; CSV quanh chóp có 13 cột, gồm hai chỉ số mới `bacteremia_relative` và `organ_dysfunction_relative`. Hai loại CSV ghi đúng bản 0.3.5.0.

Các hệ số, ngưỡng hiển thị, màu và thời gian đều là lựa chọn minh họa định tính. Chúng không được dùng làm tần suất biến chứng, dấu hiệu sinh tồn, SOFA hay dự báo sepsis ở người.

Nguồn đối chiếu bổ sung:

- [Deep Proteomic Insights into the Individual Short-Term Pellicle Formation on Enamel—An In Situ Pilot Study](https://pubmed.ncbi.nlm.nih.gov/32237277/), DOI 10.1002/prca.201900090.
- [Effect of mechanically stimulated saliva on initial human dental biofilm formation](https://www.nature.com/articles/s41598-019-48211-3), nghiên cứu tại chỗ về biofilm ban đầu.
- [Digital Histology: Gingival Fibers](https://digitalhistology.org/organs-systems/digestive/oral-cavity/tooth/advanced/periodontium-4/), ảnh mô học và các nhóm sợi nướu.
- [SDCEP: Dental abscess](https://www.sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/dental-abscess/), phân biệt nhiễm khuẩn khu trú, lan rộng và biểu hiện toàn thân.
- [Singer và cộng sự, Sepsis-3, JAMA 2016](https://jamanetwork.com/journals/jama/fullarticle/2492881), DOI 10.1001/jama.2016.0287; dùng cho khái niệm đáp ứng mất điều hòa và suy chức năng cơ quan, không chuyển tiêu chuẩn điểm số ở người lớn thành tham số mô phỏng.

## Diễn tiến liên tục và vi khuẩn mô sâu

Mô phỏng không còn tự mở bảng kết quả quan sát khi đạt một nhánh quanh chóp. Các nhánh khu trú, mô hạt, đáp ứng tạo nang, áp xe, đường dò, lan rộng, biểu hiện toàn thân và hồi phục vẫn được xét theo điều kiện mô hình; không phải một chuỗi bắt buộc cho mọi tình huống. Người dùng chủ động mở thăm khám, kiến thức hoặc tạm dừng.

Quần thể ngà lưu vị trí tương đối trong vùng tổn thương và cập nhật đích khi hốc mở rộng hoặc đi sâu. Quần thể tủy cập nhật đích dọc buồng tủy và hai ống tủy theo mặt tiến triển. Chạm giới hạn số hình vi khuẩn không còn làm quần thể đứng yên ở vị trí ban đầu. Hốc và vi khuẩn dùng chung biên hình học; hình vi khuẩn được cắt theo mô tương ứng.

## Mô nha chu và đường dẫn lưu

Mỗi khoảng kẽ có một gai nướu dưới vùng tiếp xúc. Khe nướu, biểu mô nối và mô liên kết được thể hiện riêng. Nhóm sợi răng–nướu, xương ổ–nướu, vòng và xuyên vách được tách khỏi hệ bó dây chằng mào xương ổ, ngang, chéo, chóp và liên chân. Sợi vòng được biểu diễn bằng nét chiếu giản lược trong mặt cắt dọc. Bó dây chằng chỉ nằm giữa bề mặt xê măng và xương còn lại; vùng mất xương và tụt nướu thay đổi theo trạng thái nha chu.

Đường dẫn lưu đi gần mặt ngoài chân răng trong hình chiếu, tiếp tục đến khe nướu hoặc rẽ ra niêm mạc gần mào xương. Đây là một đường minh họa, không khẳng định mọi đường dò lâm sàng đều chạy dọc toàn bộ dây chằng. Đường dò nội nha đơn độc và bệnh nha chu có mất bám dính được theo dõi riêng.

## Mất mô sau tổn thương quanh chóp

Một bộ trạng thái mất mô cứng chạy song song với thuật toán quanh chóp. Hoạt tính sinh acid trong mô hình có thể tiếp tục làm rộng vùng mất men–ngà và gây sụp phần thân răng mất nâng đỡ. Biofilm không còn nằm lơ lửng trên phần thân đã mất; vi khuẩn phù hợp được chuyển xuống vùng ngà hoặc rời bề mặt.

Sâu chân răng chỉ được tích lũy khi có bề mặt chân bị lộ do tụt nướu và điều kiện sinh acid. Tiêu chân quanh chóp cần viêm kéo dài, nguồn hoạt động và tính nhạy cảm của tình huống; không xuất hiện mặc định sau mọi áp xe. Hình mất mô, vi khuẩn ống tủy và đường dẫn lưu được điều chỉnh theo phần chân còn lại. Kiểm soát nguồn không làm mô cứng đã mất tự mọc lại.

Các hệ số mất men/ngà, mức sụp thân, sâu chân và tiêu chân là tham số quan sát định tính. Chúng chưa được hiệu chuẩn để dự báo thời gian, nguy cơ gãy hoặc mức mất mô ở người. Hình này không giải mô hình cơ sinh học của gãy răng. Giảm tải viêm quanh chóp và giảm hoạt tính sâu răng là các quá trình khác nhau; phần can thiệp hiện vẫn dùng phép giản lược của mô hình giáo dục.

## Giao diện

- Nút zoom đổi trực tiếp góc tự động → cận cảnh → toàn cảnh, không mở bảng chọn góc nhìn.
- Tạm dừng hiển thị trên nút chạy, giữ toàn bộ vùng giải phẫu để quan sát.
- Nhãn loài tối đa 4 ở khung hẹp và 6 ở khung rộng, không trùng loài hoặc chồng nhau; luân phiên theo thời gian xem.
- Settings và Music có chiều cao theo nội dung. Khay tác vụ có chú thích ngắn. Hồ sơ loài giữ phần cơ bản và chuyên sâu.
- Lời bình luân phiên các hiện tượng quanh chóp và mất mô cứng đang có; nội dung đầy đủ nằm trong kho tri thức.

Hình thể nền R46, hoạt ảnh mở đầu, cân bằng khoáng sớm và trọng số chọn nhánh quanh chóp được giữ. Hiệu chỉnh ngày 05/12/2026 thay điều kiện bám của loài cầu nối, cách giữ phần ma trận sau mỗi lượt chải, hình bám dính nướu và đáp ứng toàn thân. Những thay đổi này cùng phần mất mô cứng và tọa độ vi khuẩn được mô tả như thay đổi cơ chế và hình biểu diễn, không chỉ thay giao diện.

## Kiểm tra và nguồn đối chiếu

Bộ kiểm tra hiện hành bao gồm chuyển góc trực tiếp, giới hạn nhãn, hai mươi hồ sơ loài, quần thể sâu theo hốc khi đã đủ số lượng, diễn tiến qua mốc quan sát không bật bảng, mất mô tiếp diễn sau quanh chóp, điều kiện sâu/tiêu chân, vị trí đường dẫn lưu và gai nướu. Kiểm tra mã xác nhận các ràng buộc triển khai; không chứng nhận tính đúng lâm sàng hoặc hiệu chuẩn định lượng.

Nguồn giải phẫu và bệnh sinh:

- [McGill Histology Atlas: periodontal ligament](https://earlet.biomed.mcgill.ca/HA/html/oc_28_E.html).
- [AAE: Pulpal and periodontal relationships](https://www.aae.org/specialty/wp-content/uploads/sites/2/2017/05/ss01ecfe.pdf).
- [AAE: Endodontic Periodontic Lesions](https://www.aae.org/specialty/endodontic-periodontic-lesions/).
- [NIDCR: The Tooth Decay Process](https://www.nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process).
- Vier & Figueiredo (2004), *Internal apical resorption and its correlation with type of apical lesion*, DOI [10.1111/j.1365-2591.2004.00830.x](https://doi.org/10.1111/j.1365-2591.2004.00830.x). Mẫu nghiên cứu chọn từ các chóp bệnh lý đã nhổ; không dùng tỷ lệ của mẫu để gán xác suất lâm sàng cho mô phỏng.
