/* =========================================================
   ĐẤU TRƯỜNG LỊCH SỬ 11 – GAME ENGINE & 145 DATA (script.js)
   Giữ nguyên 100% 145 câu hỏi gốc (Phần I: 1-121, Phần II: 122-145)
   ========================================================= */

const DATA = {"themes": [{"id": 1, "title": "Chuyên đề 1: Một số vấn đề chung về Cách mạng tư sản (Câu 1 – 32)", "range": [1, 32]}, {"id": 2, "title": "Chuyên đề 2: Sự xác lập và phát triển của Chủ nghĩa tư bản (Câu 33 – 66)", "range": [33, 66]}, {"id": 3, "title": "Chuyên đề 3: Sự hình thành Liên bang CHXHCN Xô viết (Câu 67 – 89)", "range": [67, 89]}, {"id": 4, "title": "Chuyên đề 4: Sự phát triển của CNXH từ sau CTTG II đến nay (Câu 90 – 121)", "range": [90, 121]}, {"id": 5, "title": "Phần II: Trắc nghiệm Đúng – Sai (Câu 122 – 145)", "range": [122, 145]}], "part1": [{"id": 1, "theme": 1, "stem": "Đầu thế kỉ XVII, ngành công nghiệp phát triển nhất ở nước Anh là", "options": {"A": "luyện kim.", "B": "máy hơi nước.", "C": "len, dạ.", "D": "chế tạo máy móc."}, "ans": "C", "kw": "nước Anh", "tip": "Anh nổi tiếng phong trào 'rào đất nuôi cừu' lấy lông dệt → LEN, DẠ."}, {"id": 2, "theme": 1, "stem": "Đẳng cấp thứ ba trong xã hội Pháp trước cách mạng gồm những lực lượng nào?", "options": {"A": "Tư sản, nông dân, bình dân thành thị.", "B": "Quý tộc, nông dân, tăng lữ, thợ thủ công.", "C": "Tăng lữ, quý tộc và tư sản, nông dân.", "D": "Vua, quan lại, tăng lữ, bình dân thành thị"}, "ans": "A", "kw": "Đẳng cấp thứ ba", "tip": "Xã hội Pháp có 3 đẳng cấp: 1 Tăng lữ, 2 Quý tộc, 3 (bị bóc lột) = TƯ SẢN, NÔNG DÂN, BÌNH DÂN THÀNH THỊ."}, {"id": 3, "theme": 1, "stem": "Đến giữa thế kỉ XVIII, miền Bắc của 13 bang thuộc địa Anh ở Bắc Mĩ phổ biến phát triển", "options": {"A": "kinh tế đồn điền.", "B": "công trường thủ công.", "C": "dệt và làm gốm.", "D": "phường hội thủ công."}, "ans": "B", "kw": "miền Bắc", "tip": "Mẹo 'Bắc Công – Nam Điền': Miền Bắc 13 thuộc địa phát triển CÔNG TRƯỜNG THỦ CÔNG."}, {"id": 4, "theme": 1, "stem": "Đến giữa thế kỉ XVIII, miền Nam của 13 bang thuộc địa Anh ở Bắc Mĩ phổ biến phát triển", "options": {"A": "công thương nghiệp.", "B": "đồn điền, trang trại.", "C": "luyện kim và đóng tàu.", "D": "khai thác dầu mỏ."}, "ans": "B", "kw": "miền Nam", "tip": "Mẹo 'Bắc Công – Nam Điền': Miền Nam 13 thuộc địa phát triển ĐỒN ĐIỀN, TRANG TRẠI."}, {"id": 5, "theme": 1, "stem": "Từ thế kỉ XVII, nền nông nghiệp Anh có đặc điểm nổi bật nào sau đây?", "options": {"A": "Lạc hậu, manh mún, công cụ lao động thô sơ", "B": "Bị cạnh tranh gay gắt bởi nông nghiệp Pháp.", "C": "Phương thức kinh doanh mới thâm nhập mạnh", "D": "Phát triển mạnh mẽ trong ngành đồn điền cao su."}, "ans": "C", "kw": "nông nghiệp Anh", "tip": "Quý tộc mới nuôi cừu kinh doanh theo hướng TBCN → PHƯƠNG THỨC KINH DOANH MỚI thâm nhập mạnh."}, {"id": 6, "theme": 1, "stem": "Mục tiêu chung của các cuộc cách mạng tư sản thế kỉ XVI- XVIII là", "options": {"A": "lật đổ chế đổ phong kiến, thực dân cùng tàn tích của nó.", "B": "lật đổ chế độ phong kiến, cổ đại cùng tàn tích của nó.", "C": "tạo điều kiện cho sự phát triển của chế độ phong kiến.", "D": "mở đường cho sự phát triển của chủ nghĩa xã hội."}, "ans": "A", "kw": "Mục tiêu chung", "tip": "Cách mạng tư sản luôn đánh đổ cái cũ kìm hãm → LẬT ĐỔ PHONG KIẾN, THỰC DÂN cùng tàn tích."}, {"id": 7, "theme": 1, "stem": "Các cuộc cách mạng tư sản thế kỉ XVI - XVIII có hai nhiệm vụ cơ bản là", "options": {"A": "dân tộc và dân chủ.", "B": "dân tộc và dân sinh.", "C": "độc lập và tự do.", "D": "dân chủ và dân quyền."}, "ans": "A", "kw": "hai nhiệm vụ cơ bản", "tip": "Nhớ cụm đôi kinh điển của CMTS: DÂN TỘC và DÂN CHỦ."}, {"id": 8, "theme": 1, "stem": "Một trong những lực lượng lãnh đạo chủ yếu của các cuộc cách mạng tư sản thế kỉ XVI – XVIII là giai cấp", "options": {"A": "tư sản.", "B": "công nhân.", "C": "nông dân.", "D": "địa chủ."}, "ans": "A", "kw": "lực lượng lãnh đạo chủ yếu", "tip": "Cách mạng TƯ SẢN tất nhiên giai cấp lãnh đạo chủ yếu là TƯ SẢN."}, {"id": 9, "theme": 1, "stem": "Lãnh đạo của cuộc cách mạng tư sản Anh thế kỉ XVII là", "options": {"A": "tư sản và chủ nô.", "B": "tư sản và quý tộc mới.", "C": "tăng lữ và quý tộc.", "D": "Chủ nô và quý tộc"}, "ans": "B", "kw": "cách mạng tư sản Anh", "tip": "Bộ đôi lãnh đạo riêng của Anh: TƯ SẢN VÀ QUÝ TỘC MỚI (khác Bắc Mĩ là tư sản + chủ nô)."}, {"id": 10, "theme": 1, "stem": "“Lật đổ chế độ phong kiến đứng đầu là vua Sác- lơ I, thiết lập nền thống trị của giai cấp tư sản và quý tộc mới, mở đường cho sự phát triển của chủ nghĩa tư bản” là mục tiêu của cuộc cách mạng tư sản ở quốc gia nào sau đây?", "options": {"A": "Nga", "B": "Pháp.", "C": "Anh.", "D": "Bắc Mỹ."}, "ans": "C", "kw": "vua Sác- lơ I", "tip": "Nhớ cặp vua: Sác-lơ I = ANH (bị xử tử); Lu-i XVI = PHÁP."}, {"id": 11, "theme": 1, "stem": "Một trong những ý nghĩa của cách mạng tư sản Pháp cuối thế kỷ XVIII là", "options": {"A": "lật đổ và xóa bỏ mọi tàn dư của chế độ phong kiến.", "B": "thúc đẩy phong trào đấu tranh giành độc lập Mĩ Latinh.", "C": "lật đổ chế độ quân chủ chuyên chế do vua Sác – lơ I đứng đầu", "D": "lật đổ sự thống trị của thực dân Anh, giành độc lập dân tộc."}, "ans": "A", "kw": "cách mạng tư sản Pháp", "tip": "Pháp là cuộc CMTS triệt để nhất → LẬT ĐỔ VÀ XÓA BỎ MỌI TÀN DƯ PHONG KIẾN."}, {"id": 12, "theme": 1, "stem": "Cách mạng tư sản Anh thế kỉ XVII đã", "options": {"A": "lật đổ chế độ thuộc địa nửa phong kiến", "B": "thiết lập chế độ dân chủ cộng hòa ở Anh.", "C": "thiết lập chế độ quân chủ lập hiến ở Anh.", "D": "giành độc lập dân tộc từ tay thực dân Pháp."}, "ans": "C", "kw": "Cách mạng tư sản Anh", "tip": "Anh vẫn giữ vua nhưng quyền thuộc Quốc hội → QUÂN CHỦ LẬP HIẾN."}, {"id": 13, "theme": 1, "stem": "Mức độ thắng lợi của các cuộc cách mạng tư sản thời cận đại khác nhau là do", "options": {"A": "điều kiện lịch sử.", "B": "giai cấp lãnh đạo.", "C": "động lực cách mạng.", "D": "nhiệm vụ cách mạng."}, "ans": "A", "kw": "Mức độ thắng lợi", "tip": "Mỗi nước hoàn cảnh khác nhau → khác nhau do ĐIỀU KIỆN LỊCH SỬ."}, {"id": 14, "theme": 1, "stem": "Đặc điểm nổi bật của tình hình chính trị nước Anh và Pháp trước khi bùng nổ cách mạng tư sản là", "options": {"A": "tồn tại chế độ quân chủ chuyên chế.", "B": "là thuộc địa của chủ nghĩa thực dân.", "C": "xuất hiện kinh tế tư bản chủ nghĩa.", "D": "xuất hiện trào lưu triết học ánh sáng."}, "ans": "A", "kw": "Anh và Pháp", "tip": "Cả Anh (Sác-lơ I) và Pháp (Lu-i XVI) trước CM đều là QUÂN CHỦ CHUYÊN CHẾ."}, {"id": 15, "theme": 1, "stem": "Nội dung nào sau đây không phải là đặc điểm tình hình nước Pháp cuối thế kỉ XVIII?", "options": {"A": "Lấy Thanh giáo làm ngọn cờ tư tưởng.", "B": "Xuất hiện trào lưu Triết học ánh sáng.", "C": "Xã hội phân chia thành các đẳng cấp.", "D": "Vua Lu-I XVI có quyền lực tuyệt đối."}, "ans": "A", "kw": "không phải", "tip": "Chú ý từ 'KHÔNG PHẢI': THANH GIÁO là ngọn cờ của Anh, còn Pháp là Triết học Ánh sáng."}, {"id": 16, "theme": 1, "stem": "Đặc điểm nổi bật về kinh tế của 13 thuộc địa Anh ở Bắc Mĩ giữa thế kỉ XVIII là", "options": {"A": "miền Nam chủ yếu phát triển kinh tế công nghiệp.", "B": "miền Bắc chủ yếu phát triển kinh tế thương nghiệp.", "C": "kinh tế phát triển theo con đường tư bản chủ nghĩa.", "D": "phương thức sản xuất tư bản chủ nghĩa chưa thâm nhập"}, "ans": "C", "kw": "kinh tế của 13 thuộc địa", "tip": "Dù Bắc (công trường) hay Nam (đồn điền), điểm chung đều là kinh tế TƯ BẢN CHỦ NGHĨA."}, {"id": 17, "theme": 1, "stem": "Nội dung nào sau đây không phải là mục tiêu của các cuộc cách mạng tư sản thế kỉ XVI - XVIII?", "options": {"A": "Lật đổ chế độ phong kiến, thực dân cùng tàn tích của nó.", "B": "Tạo điều kiện cho sự phát triển của kinh tế tư bản chủ nghĩa.", "C": "Thiết lập nền thống trị của giai cấp tư sản và liên minh của họ", "D": "Mở ra thời đại thời đại thắng lợi của chế độ xã hội chủ nghĩa"}, "ans": "D", "kw": "không phải", "tip": "Chú ý 'KHÔNG PHẢI': CMTS mở đường cho CNTB, KHÔNG PHẢI chủ nghĩa xã hội (đáp án D)."}, {"id": 18, "theme": 1, "stem": "Nội dung nào sau đây là mục tiêu của cuộc cách mạng tư sản Pháp cuối thế kỉ XVIII?", "options": {"A": "Lật đổ chế độ phong kiến đứng đầu vua Sác- lơ I.", "B": "Lật đổ ách thống trị của thực dân Anh, giành độc lập", "C": "Lật đổ chế độ phong kiến đứng đầu vua Lu- i XVI.", "D": "Thiết lập chính quyền của giai cấp tư sản và chủ nô"}, "ans": "C", "kw": "cách mạng tư sản Pháp", "tip": "Nhớ cặp vua: Vua LU-I XVI = PHÁP; Sác-lơ I = Anh."}, {"id": 19, "theme": 1, "stem": "Một trong những điểm chung của các cuộc cách mạng tư sản thời cận đại là", "options": {"A": "mở đường cho chủ nghĩa tư bản phát triển.", "B": "do tư sản và chủ nô lãnh đạo.", "C": "xóa bỏ chế độ phong kiến và nô lệ.", "D": "Diễn ra dưới hình thức nội chiến."}, "ans": "A", "kw": "điểm chung", "tip": "Mọi CMTS dù hình thức khác nhau đều chung mục đích/kết quả: MỞ ĐƯỜNG CHO CNTB PHÁT TRIỂN."}, {"id": 20, "theme": 1, "stem": "Điểm khác biệt về tình hình chính trị Bắc Mĩ so với nước Anh và Pháp trước khi cách mạng tư sản bùng nổ thế kỉ XVIII là", "options": {"A": "thực dân phương Tây thống trị", "B": "chế độ phong kiến kìm hãm.", "C": "xuất hiện tầng lớp quí tộc mới.", "D": "xã hội tồn tại chế độ đẳng cấp."}, "ans": "A", "kw": "khác biệt", "tip": "Anh & Pháp bị phong kiến cai trị; riêng Bắc Mĩ là 13 thuộc địa bị THỰC DÂN PHƯƠNG TÂY (Anh) THỐNG TRỊ."}, {"id": 21, "theme": 1, "stem": "Điểm chung trong tiền đề tư tưởng của các cuộc cách mạng tư sản thế kỉ XVII - XVIII là", "options": {"A": "Xuất hiện trào lưu tư tưởng tiến bộ của tư sản.", "B": "Xuất hiện trào lưu triết học ánh sáng.", "C": "Xuất hiện các giai cấp, tầng lớpxã hội mới.", "D": "Xuất hiện trào lưu xã hội không tưởng."}, "ans": "A", "kw": "tiền đề tư tưởng", "tip": "Hà Lan (Tin lành), Anh (Thanh giáo), Pháp (Ánh sáng) → chung là TRÀO LƯU TƯ TƯỞNG TIẾN BỘ CỦA TƯ SẢN."}, {"id": 22, "theme": 1, "stem": "Nhận xét nào sau đây là đúng về ý nghĩa cách mạng tư sản Pháp cuối thế kỉ XVIII?", "options": {"A": "Lật đổ và xóa bỏ mọi tàn dư của chế độ phong kiến.", "B": "Tạo điều kiện đầy đủ nhất cho kinh tế tư bản phát triển.", "C": "Thúc đẩy phong trào giải phóng dân tộc ở Mĩ Latinh", "D": "Thiết lập chế độ quân chủ lập hiến tiến bộ ở Pháp"}, "ans": "A", "kw": "ý nghĩa cách mạng tư sản Pháp", "tip": "Pháp = triệt để nhất → LẬT ĐỔ VÀ XÓA BỎ MỌI TÀN DƯ PHONG KIẾN (trùng mạch Câu 11)."}, {"id": 23, "theme": 1, "stem": "Các cuộc cách mạng tư sản thời cận đại đều", "options": {"A": "dẫn đến xác lập quan hệ sản xuất tư bản chủ nghĩa.", "B": "tạo ra một nền dân chủ, tự do thực sự, rộng rãi", "C": "lật đổ chế độ phong kiến, thiết lập nền cộng hòa.", "D": "lật đổ chế độ thực dân, thiết lập nền cộng hòa."}, "ans": "A", "kw": "thời cận đại đều", "tip": "Kết quả chắc chắn của mọi CMTS: XÁC LẬP QUAN HỆ SẢN XUẤT TƯ BẢN CHỦ NGHĨA."}, {"id": 24, "theme": 1, "stem": "Trước khi cách mạng tư sản bùng nổ, cả Anh và Pháp đều", "options": {"A": "theo thể chế quân chủ chuyên chế", "B": "theo thể chế quân chủ lập hiến", "C": "là thuộc địa của thực dân bên ngoài", "D": "có nền nông nghiệp lạc hậu, manh mún"}, "ans": "A", "kw": "Anh và Pháp đều", "tip": "Giống Câu 14: Trước CM, cả Anh và Pháp đều theo thể chế QUÂN CHỦ CHUYÊN CHẾ."}, {"id": 25, "theme": 1, "stem": "Nội dung nào phản ánh không đúng về nhiệm vụ dân chủ trong các cuộc cách mạng tư sản thời cận đại?", "options": {"A": "Xóa bỏ chế độ phong kiến chuyên chế.", "B": "Xác lập nền dân chủ tư sản.", "C": "Đem lại quyền tự do chính trị cho người dân.", "D": "Thống nhất thị trường dân tộc."}, "ans": "D", "kw": "không đúng về nhiệm vụ dân chủ", "tip": "Phân biệt 2 nhiệm vụ: 'THỐNG NHẤT THỊ TRƯỜNG DÂN TỘC' thuộc nhiệm vụ DÂN TỘC (có chữ 'dân tộc' trong đáp án!)."}, {"id": 26, "theme": 1, "stem": "Ở nước Anh, do sự phát triển của ngành công nghiệp len dạ làm cho nghề nuôi cừu trở nên có lợi nhất. Nhiều quý tộc chuyển hướng kinh doanh theo phương thức tư bản chủ nghĩa, giàu lên nhanh chóng, trở thành tầng lớp", "options": {"A": "tư sản", "B": "chủ nô", "C": "quý tộc phong kiến", "D": "quý tộc mới"}, "ans": "D", "kw": "quý tộc chuyển hướng kinh doanh", "tip": "Quý tộc phong kiến nhưng kinh doanh kiểu tư sản → gọi là QUÝ TỘC MỚI."}, {"id": 27, "theme": 1, "stem": "Sự phát triển của nền kinh tế đã làm biến đổi xã hội Tây Âu và Bắc Mỹ, xuất hiện các giai cấp, tầng lớp mới đại diện cho phương thức sản xuất", "options": {"A": "tư bản chủ nghĩa.", "B": "phong kiến.", "C": "xã hội chủ nghĩa.", "D": "chiếm hữu nô lệ."}, "ans": "A", "kw": "phương thức sản xuất", "tip": "Tây Âu & Bắc Mĩ xuất hiện tư sản, quý tộc mới, chủ nô → đại diện phương thức sản xuất TƯ BẢN CHỦ NGHĨA."}, {"id": 28, "theme": 1, "stem": "Một trong những nhiệm vụ của các cuộc cách mạng tư sản thế kỉ XVII - XVIII là", "options": {"A": "đưa giai cấp công nhân lên nắm quyền.", "B": "xóa bỏ triệt để mâu thuẫn trong xã hội.", "C": "xác lập sự thống trị của chủ nghĩa thực dân.", "D": "xóa bỏ tình trạng phong kiến cát cứ."}, "ans": "D", "kw": "Một trong những nhiệm vụ", "tip": "Nhiệm vụ dân tộc của CMTS gồm: XÓA BỎ TÌNH TRẠNG PHONG KIẾN CÁT CỨ, thống nhất thị trường."}, {"id": 29, "theme": 1, "stem": "Lãnh đạo các cuộc cách mạng tư sản từ thế kỉ XVII đến thế kỉ XVIII không bao gồm lực lượng nào sau đây?", "options": {"A": "tư sản.", "B": "quý tộc mới.", "C": "chủ nô.", "D": "công nhân."}, "ans": "D", "kw": "không bao gồm", "tip": "Chú ý 'KHÔNG BAO GỒM': Lãnh đạo CMTS là tư sản, quý tộc mới, chủ nô → CÔNG NHÂN là lực lượng động lực, không lãnh đạo."}, {"id": 30, "theme": 1, "stem": "Nội dung nào sau đây là tiền đề về kinh tế dẫn đến sự bùng nổ và thắng lợi của các cuộc cách mạng tư sản thế kỉ XVII – XVIII?", "options": {"A": "Quan hệ sản xuất tư bản chủ nghĩa thay thế hoàn toàn quan hệ phong kiến.", "B": "Triết học Ánh sáng ra đời, thức tỉnh, dọn đường cho quần chúng đấu tranh.", "C": "Giai cấp tư sản và đồng minh có thế lực rất lớn cả về kinh tế và chính trị.", "D": "Kinh tế tư bản chủ nghĩa ra đời và phát triển trong lòng chế độ phong kiến."}, "ans": "D", "kw": "tiền đề về kinh tế", "tip": "Đề hỏi KINH TẾ → chọn đáp án bắt đầu bằng 'KINH TẾ TƯ BẢN CHỦ NGHĨA ra đời và phát triển trong lòng chế độ phong kiến'."}, {"id": 31, "theme": 1, "stem": "Cuộc Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ (cuối thế kỷ XVIII) và cuộc cách mạng tư sản Anh (thế kỷ XVII) có điểm giống nhau nào sau đây?", "options": {"A": "Chống thực dân Anh, giành độc lập dân tộc.", "B": "Mở đường cho chủ nghĩa tư bản phát triển.", "C": "Có sự lãnh đạo của tầng lớp quý tộc mới.", "D": "Diễn ra dưới hình thức một cuộc nội chiến."}, "ans": "B", "kw": "điểm giống nhau", "tip": "Điểm chung bất biến của mọi cuộc CMTS (Anh & Bắc Mĩ): MỞ ĐƯỜNG CHO CNTB PHÁT TRIỂN."}, {"id": 32, "theme": 1, "stem": "“ Lật đổ chế độ phong kiến đứng đầu là vua Lu – I XVI, thiết lập nền thống trị của giai cấp tư sản” là mục tiêu của cách mạng tư sản nào sau đây?", "options": {"A": "Đấu tranh thống nhất nước Đức", "B": "Cách mạng tư sản Pháp", "C": "Cách mạng tư sản Anh.", "D": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ."}, "ans": "B", "kw": "vua Lu – I XVI", "tip": "Nhắc tới vua LU-I XVI → chốt ngay CÁCH MẠNG TƯ SẢN PHÁP."}, {"id": 33, "theme": 2, "stem": "Đầu thế kỉ XIX, các nước Mĩ Latinh giành độc lập từ tay thực dân", "options": {"A": "Tây Ban Nha và Bồ Đào Nha.", "B": "Anh và đế quốc Mĩ.", "C": "Tây Ban Nha và Pháp.", "D": "Pháp và Đức.aza"}, "ans": "A", "kw": "Mĩ Latinh", "tip": "Mĩ Latinh (nói tiếng Tây Ban Nha & Bồ Đào Nha) giành độc lập từ TÂY BAN NHA VÀ BỒ ĐÀO NHA. (Trùng Câu 57)"}, {"id": 34, "theme": 2, "stem": "Chủ nghĩa tư bản hiện đại là thuật ngữ dùng để chỉ chủ nghĩa tư bản", "options": {"A": "trong giai đoạn tự do cạnh tranh", "B": "bắt đầu chuyển sang giai đoạn độc quyền.", "C": "từ sau chiến tranh thế giới thứ II đến nay.", "D": "Từ sau chiến tranh thế giới thứ I đến nay"}, "ans": "C", "kw": "Chủ nghĩa tư bản hiện đại", "tip": "Mốc lịch sử: CNTB HIỆN ĐẠI tính TỪ SAU CHIẾN TRANH THẾ GIỚI THỨ II (1945) ĐẾN NAY."}, {"id": 35, "theme": 2, "stem": "Một trong những thách thức mà chủ nghĩa tư bản hiện đại phải đối mặt là", "options": {"A": "tiềm ẩn nguy cơ khủng hoảng tài chính mang tính toàn cầu.", "B": "sức sản xuất của các ngành kinh tế ngày càng cao.", "C": "khoa học công nghệ phát triển và ngày càng mở rộng.", "D": "lực lượng lao động có chất lượng ngày càng cao."}, "ans": "A", "kw": "thách thức", "tip": "Thách thức = mặt tiêu cực/rủi ro → TIỀM ẨN NGUY CƠ KHỦNG HOẢNG TÀI CHÍNH TOÀN CẦU (3 câu kia đều là tích cực)."}, {"id": 36, "theme": 2, "stem": "Chủ nghĩa tư bản được xác lập đầu tiên trên thế giới ở", "options": {"A": "Châu Âu và Bắc Mĩ.", "B": "Tây Âu và Châu Á.", "C": "Bắc Mĩ và Nam Á.", "D": "Châu Á và Châu Phi."}, "ans": "A", "kw": "đầu tiên trên thế giới", "tip": "Cái nôi của CNTB (Anh, Pháp, Hà Lan, Mĩ) nằm ở CHÂU ÂU VÀ BẮC MĨ."}, {"id": 37, "theme": 2, "stem": "Sự kiện đánh dấu sự mở rộng của cuộc cách mạng tư sản bên ngoài châu Âu là", "options": {"A": "Cách mạng tư sản Anh.", "B": "Các mạng tư sản Pháp.", "C": "Cách mạng tư sản Hà Lan.", "D": "Chiến tranh giành độc lập ở Bắc Mĩ."}, "ans": "D", "kw": "bên ngoài châu Âu", "tip": "13 thuộc địa ở Bắc Mĩ nằm ngoài châu Âu → CHIẾN TRANH GIÀNH ĐỘC LẬP Ở BẮC MĨ (trùng ý Câu 48)."}, {"id": 38, "theme": 2, "stem": "Một trong những đặc điểm cơ bản của chủ nghĩa tư bản hiện đại là", "options": {"A": "bước đầu xuất khẩu tư bản.", "B": "xuất hiện độc quyền nhà nước.", "C": "bước đầu xâm lược thuộc địa.", "D": "xuất hiện tư bản tài chính."}, "ans": "B", "kw": "đặc điểm cơ bản của chủ nghĩa tư bản hiện đại", "tip": "CNTB độc quyền có 'tổ chức độc quyền/xuất khẩu tư bản/tư bản tài chính'; CNTB HIỆN ĐẠI nâng lên thành ĐỘC QUYỀN NHÀ NƯỚC."}, {"id": 39, "theme": 2, "stem": "Sự xác lập của chủ nghĩa tư bản ở châu Âu và Bắc Mĩ thế kỉ XVII – XIX có điểm chung là", "options": {"A": "thiết lập chế độ quân chủ lập hiến.", "B": "thiết lập chế độ cộng hòa.", "C": "lật đổ chế độ thực dân.", "D": "do giai cấp tư sản lãnh đạo"}, "ans": "D", "kw": "điểm chung", "tip": "Chế độ chính trị khác nhau (Anh lập hiến, Pháp/Mĩ cộng hòa), điểm chung là DO GIAI CẤP TƯ SẢN LÃNH ĐẠO."}, {"id": 40, "theme": 2, "stem": "Các nước tư bản hiện đại tiêu biểu là", "options": {"A": "Mĩ, Anh, Trung Quốc.", "B": "Mĩ, Nhật, Cu Ba.", "C": "Mĩ, Nhật, Đức.", "D": "Mĩ, Nhật, Trung Quốc"}, "ans": "C", "kw": "tư bản hiện đại tiêu biểu", "tip": "Loại đáp án có nước XHCN (Trung Quốc, Cu-ba) → còn lại MĨ, NHẬT, ĐỨC."}, {"id": 41, "theme": 2, "stem": "Sự khác biệt giữa chủ nghĩa tư bản tự do cạnh tranh và chủ nghĩa tư bản độc quyền xuất phát từ", "options": {"A": "sự phát triển kinh tế và công nghiệp.", "B": "Sự cạnh tranh và chiến lược kinh doanh.", "C": "Sự bất ổn định, phân hóa giàu nghèo.", "D": "Sự tập trung tài sản và quyền lực."}, "ans": "D", "kw": "tự do cạnh tranh và chủ nghĩa tư bản độc quyền", "tip": "Bản chất của ĐỘC QUYỀN là cá lớn nuốt cá bé → SỰ TẬP TRUNG TÀI SẢN VÀ QUYỀN LỰC."}, {"id": 42, "theme": 2, "stem": "Từ đầu thế kỉ XIX, để đáp ứng nhu cầu ngày càng cao về nguyên liệu và nhân công, các nước tư bản phương Tây đã tăng cường", "options": {"A": "hợp tác và mở rộng đầu tư.", "B": "thu hút vốn đầu tư bên ngoài.", "C": "xâm lược và mở rộng thuộc địa.", "D": "đổi mới hình thức kinh doanh."}, "ans": "C", "kw": "nguyên liệu và nhân công", "tip": "Thiếu nguyên liệu & nhân công → phương Tây đẩy mạnh XÂM LƯỢC VÀ MỞ RỘNG THUỘC ĐỊA."}, {"id": 43, "theme": 2, "stem": "Cuối thế kỉ XIX – đầu thế kỉ XX, các nước tư bản chủ nghĩa đã chuyển sang giai đoạn", "options": {"A": "tự do cạnh tranh.", "B": "cải cách đất nước.", "C": "đế quốc chủ nghĩa.", "D": "chủ nghĩa phát xít."}, "ans": "C", "kw": "Cuối thế kỉ XIX – đầu thế kỉ XX", "tip": "Cột mốc cuối XIX – đầu XX: CNTB chuyển sang ĐẾ QUỐC CHỦ NGHĨA (hay CNTB độc quyền)."}, {"id": 44, "theme": 2, "stem": "Chủ nghĩa đế quốc ra đời từ cuối thế kỉ XIX đầu thế kỉ XX là hệ quả trực tiếp của quá trình", "options": {"A": "xâm lược thuộc địa.", "B": "giao lưu buôn bán.", "C": "toàn cầu hóa.", "D": "hợp tác kinh tế."}, "ans": "A", "kw": "Chủ nghĩa đế quốc", "tip": "Chủ nghĩa đế quốc = xâm chiếm mở rộng lãnh thổ → hệ quả trực tiếp của XÂM LƯỢC THUỘC ĐỊA."}, {"id": 45, "theme": 2, "stem": "Cho đến cuối thế kỉ XIX, các nước đế quốc chủ nghĩa đã thiết lập hệ thống thuộc địa rộng khắp ở", "options": {"A": "châu Âu, châu Mỹ và khu vực Tây Âu.", "B": "châu Âu, châu Úc và khu vực Bắc Mỹ.", "C": "châu Á, châu Phi và khu vực Mỹ La-tinh.", "D": "châu Mỹ, Tây Âu và khu vực Đông Âu."}, "ans": "C", "kw": "hệ thống thuộc địa rộng khắp", "tip": "Bộ 3 khu vực thuộc địa kinh điển: CHÂU Á, CHÂU PHI VÀ MĨ LA-TINH."}, {"id": 46, "theme": 2, "stem": "Đầu thế kỉ XX, quốc gia nào sau đây có hệ thống thuộc địa rộng lớn nhất?", "options": {"A": "Đức.", "B": "I-ta-li-a.", "C": "Nhật", "D": "Anh."}, "ans": "D", "kw": "thuộc địa rộng lớn nhất", "tip": "Nhớ danh hiệu 'Đế quốc mà Mặt Trời không bao giờ lặn' → ANH (33,5 triệu km²)."}, {"id": 47, "theme": 2, "stem": "Các tổ chức độc quyền ra đời ở các nước tư bản (từ cuối thế kỉ XIX đầu thế kỉ XX) là kết quả của sự liên minh giữa", "options": {"A": "vô sản và tư sản.", "B": "chủ nô và tư sản.", "C": "các nhà tư bản lớn.", "D": "địa chủ và quý tộc."}, "ans": "C", "kw": "tổ chức độc quyền", "tip": "Độc quyền là sự bắt tay thâu tóm thị trường của CÁC NHÀ TƯ BẢN LỚN."}, {"id": 48, "theme": 2, "stem": "Sự kiện nào sau đây đánh dấu sự mở rộng của chủ nghĩa tư bản ở ngoài châu Âu?", "options": {"A": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ.", "B": "Phong trào đấu tranh giành độc lập ở khu vực Mỹ La-tinh.", "C": "Cuộc vận động thống nhất nước Đức và I-ta-li-a.", "D": "Cải cách nông nô ở Nga và cuộc nội chiến ở Mỹ."}, "ans": "A", "kw": "ngoài châu Âu", "tip": "Giống Câu 37: Mở rộng CNTB ngoài châu Âu → CHIẾN TRANH GIÀNH ĐỘC LẬP CỦA 13 THUỘC ĐỊA ANH Ở BẮC MĨ."}, {"id": 49, "theme": 2, "stem": "Nội dung nào sau đây là một trong những thách thức của chủ nghĩa tư bản hiện đại?", "options": {"A": "Nguồn nhân công ngày càng cạn kiệt.", "B": "Giao lưu kinh tế quốc tế ngày càng tăng.", "C": "Mâu thuẫn xã hội ngày càng gia tăng.", "D": "Sự ra đời các tổ chức liên kết khu vực."}, "ans": "C", "kw": "thách thức", "tip": "Thách thức = vấn đề tiêu cực bên trong → MÂU THUẪN XÃ HỘI NGÀY CÀNG GIA TĂNG (như phong trào 99 chống 1)."}, {"id": 50, "theme": 2, "stem": "Chính sách xâm lược và mở rộng thuộc địa của các nước tư bản nhằm mục đích đáp ứng nhu cầu", "options": {"A": "phát triển khoa học – kĩ thuật.", "B": "giải quyết tình trạng thất nghiệp.", "C": "thu hút nguồn vốn đầu tư bên ngoài.", "D": "nguyên liệu và nguồn nhân công."}, "ans": "D", "kw": "nhằm mục đích đáp ứng nhu cầu", "tip": "Cặp song sinh của Câu 42: Xâm lược thuộc địa để đáp ứng NGUYÊN LIỆU VÀ NGUỒN NHÂN CÔNG."}, {"id": 51, "theme": 2, "stem": "Nước Anh được mệnh danh là “đế quốc mà Mặt Trời không bao giờ lặn” vì lí do nào sau đây?", "options": {"A": "Nước Anh luôn phải đối mặt với nạn ngoại xâm.", "B": "Nước Anh có hệ thống thuộc địa rộng khắp thế giới.", "C": "Nguồn vốn đầu tư của nước Anh trải khắp toàn cầu.", "D": "Các nước đế quốc tranh nhau đầu tư vào nước Anh."}, "ans": "B", "kw": "Mặt Trời không bao giờ lặn", "tip": "Vì thuộc địa của Anh trải dài khắp các múi giờ trên thế giới → HỆ THỐNG THUỘC ĐỊA RỘNG KHẮP THẾ GIỚI."}, {"id": 52, "theme": 2, "stem": "Cuộc Duy Tân Minh Trị (1868) ở Nhật Bản và cuộc cách mạng Tân Hợi (1911) ở Trung Quốc có điểm tương đồng nào sau đây?", "options": {"A": "Là cuộc cách mạng dân chủ tư sản triệt để.", "B": "Mở đường cho chủ nghĩa tư bản phát triển.", "C": "Là những cuộc chiến tranh giải phóng dân tộc.", "D": "Giải quyết được vấn đề ruộng đất cho nông dân."}, "ans": "B", "kw": "Duy Tân Minh Trị (1868) ở Nhật Bản và cuộc cách mạng Tân Hợi (1911)", "tip": "Cả hai đều mang tính chất tư sản (không triệt để) → điểm chung là MỞ ĐƯỜNG CHO CNTB PHÁT TRIỂN."}, {"id": 53, "theme": 2, "stem": "Cuộc Duy tân Minh Trị đã", "options": {"A": "đặt nền móng cho xây dựng chủ nghĩa xã hội ở Nhật Bản.", "B": "đưa Nhật Bản mở rộng ảnh hưởng sang châu Âu và châu Phi.", "C": "đưa Nhật Bản từ nước phong kiến thành nước tư bản chủ nghĩa.", "D": "giúp Nhật Bản đạt được nhiều tiến bộ về nghiên cứu hải dương."}, "ans": "C", "kw": "Duy tân Minh Trị", "tip": "Kết quả lớn nhất của Duy tân Minh Trị: Đưa Nhật từ nước PHONG KIẾN → TƯ BẢN CHỦ NGHĨA."}, {"id": 54, "theme": 2, "stem": "Ở châu Á, cuối thế kỉ XIX, những quốc gia nào sau khi tiến hành cải cách, duy tân đã đưa đất nước theo con đường tư bản chủ nghĩa?", "options": {"A": "Nhật Bản và Xiêm", "B": "Nhật Bản và Trung Quốc", "C": "Xiêm và Việt Nam", "D": "Xiêm và Ấn Độ"}, "ans": "A", "kw": "cải cách, duy tân", "tip": "2 nước châu Á duy nhất cải cách thành công, giữ độc lập và đi theo TBCN: NHẬT BẢN VÀ XIÊM."}, {"id": 55, "theme": 2, "stem": "Trong những năm 50 – 70 của thế kỉ XIX, các cuộc cách mạng tư sản tiếp tục diễn ra dưới nhiều hình thức ở châu Âu và Bắc Mĩ, điển hình là", "options": {"A": "cách mạng tư sản Anh", "B": "cách mạng tư sản Pháp", "C": "Chiến tranh giành độc lập ở Bắc Mĩ", "D": "Cải cách nông nô ở Nga"}, "ans": "D", "kw": "năm 50 – 70 của thế kỉ XIX", "tip": "A, B, C đều ở thế kỉ XVII–XVIII; chỉ có CẢI CÁCH NÔNG NÔ Ở NGA (1861) thuộc thập niên 50–70 thế kỉ XIX."}, {"id": 56, "theme": 2, "stem": "Cuối thế kỉ XIX, hầu hết các quốc gia ở châu Á đều trở thành thuộc của thực dân phương Tây, ngoại trừ", "options": {"A": "Xiêm và Nhật Bản", "B": "Nhật Bản và Trung Quốc", "C": "Trung Quốc và Xiêm.", "D": "Ấn Độ và Xiêm"}, "ans": "A", "kw": "ngoại trừ", "tip": "Giống Câu 54: 2 nước châu Á giữ được độc lập là XIÊM VÀ NHẬT BẢN."}, {"id": 57, "theme": 2, "stem": "Đầu thế kỉ XIX, các nước Mĩ Latinh giành độc lập từ tay thực dân", "options": {"A": "Tây Ban Nha và Bồ Đào Nha.", "B": "Anh và đế quốc Mĩ.", "C": "Tây Ban Nha và Pháp.", "D": "Pháp và Đức."}, "ans": "A", "kw": "Mĩ Latinh", "tip": "Trùng hoàn toàn Câu 33: Mĩ Latinh giành độc lập từ TÂY BAN NHA VÀ BỒ ĐÀO NHA."}, {"id": 58, "theme": 2, "stem": "Cuối thế kỉ XIX đầu thế kỉ XX, quốc gia nào sau đây được mệnh danh là “công xưởng của thế giới” và “đế quốc mà Mặt Trời không bao giờ lặn”?", "options": {"A": "Pháp", "B": "Anh", "C": "Đức", "D": "Mĩ"}, "ans": "B", "kw": "công xưởng của thế giới", "tip": "Cả hai danh hiệu 'Công xưởng thế giới' & 'Mặt Trời không bao giờ lặn' đều thuộc về ANH."}, {"id": 59, "theme": 2, "stem": "Cuối thế kỉ XIX, sự tập trung sản xuất và tích tụ cao độ đã đưa chủ nghĩa tư bản chuyển sang giai đoạn", "options": {"A": "độc quyền", "B": "tự do cạnh tranh.", "C": "hòa hoãn.", "D": "hợp tác."}, "ans": "A", "kw": "tập trung sản xuất và tích tụ cao độ", "tip": "Tích tụ cao độ cuối thế kỉ XIX → chuyển sang giai đoạn ĐỘC QUYỀN."}, {"id": 60, "theme": 2, "stem": "Cuối thế kỉ XIX, quốc gia nào sau đây đã bành trướng và can thiệp nội bộ đối với nhiều nước khu vực Mĩ Latinh?", "options": {"A": "Tây Ban Nha", "B": "Bồ Đào Nha", "C": "Anh", "D": "Mĩ"}, "ans": "D", "kw": "Mĩ Latinh", "tip": "Mĩ coi Mĩ Latinh là 'sân sau' của mình → MĨ bành trướng và can thiệp nội bộ."}, {"id": 61, "theme": 2, "stem": "Một trong những đặc điểm nổi bật của chủ nghĩa tư bản độc quyền cuối thế kỉ XIX đầu thế kỉ XX là sự hình thành của các", "options": {"A": "công ty xuyên quốc gia", "B": "tổ chức độc quyền", "C": "tổ chức liên kết khu vực", "D": "tổ chức liên kết quốc tế"}, "ans": "B", "kw": "chủ nghĩa tư bản độc quyền", "tip": "Đề có chữ 'ĐỘC QUYỀN' → chốt ngay sự hình thành các TỔ CHỨC ĐỘC QUYỀN."}, {"id": 62, "theme": 2, "stem": "Lĩnh vực nào sau đây là tiềm năng phát triển của chủ nghĩa tư bản hiện đại?", "options": {"A": "Chạy đua vũ trang", "B": "Sự bình đẳng xã hội", "C": "Cơ cấu giai cấp xã hội", "D": "Khoa học – công nghệ."}, "ans": "D", "kw": "tiềm năng phát triển", "tip": "Tiềm năng = thế mạnh bứt phá của CNTB hiện đại → KHOA HỌC – CÔNG NGHỆ."}, {"id": 63, "theme": 2, "stem": "Nội dung nào sau đây tạo cơ sở cho bước chuyển biến của chủ nghĩa tư bản từ tự do cạnh tranh sang giai đoạn độc quyền?", "options": {"A": "Quá trình hợp tác ở các nước tư bản.", "B": "Sự phát triển của các tổ chức độc quyền.", "C": "Nhiều trung tâm kinh tế - tài chính ra đời.", "D": "Sự ra đời nhiều tổ chức liên kết khu vực."}, "ans": "B", "kw": "tự do cạnh tranh sang giai đoạn độc quyền", "tip": "Cơ sở chuyển sang ĐỘC QUYỀN chính là SỰ PHÁT TRIỂN CỦA CÁC TỔ CHỨC ĐỘC QUYỀN."}, {"id": 64, "theme": 2, "stem": "Nội dung nào sau đây phản ánh không đúng đặc điểm của chủ nghĩa tư bản độc quyền?", "options": {"A": "Sự tập trung sản xuất và tư bản ở mức cao.", "B": "Xuấtkhẩu tư bản đóng vai trò quan trọng.", "C": "Đầu tư, hợp tác với các nước đang phát triển.", "D": "Tăng cường phân chia lãnh thổ thế giới."}, "ans": "C", "kw": "không đúng đặc điểm của chủ nghĩa tư bản độc quyền", "tip": "5 đặc điểm của Lênin toàn mang tính bóc lột/thôn tính; 'ĐẦU TƯ, HỢP TÁC VỚI CÁC NƯỚC ĐANG PHÁT TRIỂN' là sai (bẫy tích cực)."}, {"id": 65, "theme": 2, "stem": "Sự phát triển của chủ nghĩa tư bản diễn ra theo trình tự nào sau đây?", "options": {"A": "CNTB tự do cạnh tranh => CNTB độc quyền => CNTB hiện đại.", "B": "CNTB độc quyền => CNTB hiện đại => CNTB tự do cạnh tranh.", "C": "CNTB tự do cạnh tranh => CNTB hiện đại => CNTB độc quyền.", "D": "CNTB hiện đại => CNTB độc quyền => CNTB tự do cạnh tranh."}, "ans": "A", "kw": "theo trình tự", "tip": "Chuỗi 3 bước tiến hóa của CNTB: TỰ DO CẠNH TRANH → ĐỘC QUYỀN → HIỆN ĐẠI."}, {"id": 66, "theme": 2, "stem": "Một trong những đặc trưng của chủ nghĩa tư bản hiện đại là", "options": {"A": "sự dung hợp tư bản ngân hàng với tư bản công nghiệp thành tư bản tài chính.", "B": "xuất hiện các tổ chức độc quyền có vai trò quyết định trong sinh hoạt kinh tế.", "C": "lực lượng lao động có nhiều chuyển biến về cơ cấu, chuyên môn, nghiệp vụ.", "D": "các cường quốc tư bản lớn nhất đã chia nhau xong đất đai trên thế giới."}, "ans": "C", "kw": "đặc trưng của chủ nghĩa tư bản hiện đại", "tip": "A, B, D là đặc điểm của CNTB độc quyền (Lênin); chỉ C (LỰC LƯỢNG LAO ĐỘNG CHUYỂN BIẾN CƠ CẤU, CHUYÊN MÔN) thuộc CNTB hiện đại."}, {"id": 67, "theme": 3, "stem": "Sau cách mạng tháng Hai năm 1917, giai cấp tư sản ở nước Nga đã thành lập", "options": {"A": "Chính phủ tư sản lâm thời", "B": "Chính phủ dân tộc dân chủ", "C": "Chính quyền Xô viết", "D": "Chính phủ dân chủ cộng hòa"}, "ans": "A", "kw": "giai cấp tư sản ở nước Nga", "tip": "Tháng 2/1917 ở Nga có 2 chính quyền: Tư sản lập CHÍNH PHỦ TƯ SẢN LÂM THỜI."}, {"id": 68, "theme": 3, "stem": "Sau Cách mạng tháng Hai năm 1917, chính quyền cách mạng của quần chúng nhân dân được thiết lập ở nước Nga được gọi là", "options": {"A": "chính phủ tư sản lâm thời", "B": "chính phủ dân tộc dân chủ", "C": "chính quyền Xô viết", "D": "chính phủ dân chủ cộng hòa"}, "ans": "C", "kw": "quần chúng nhân dân", "tip": "Đối lập Câu 67: Quần chúng nhân dân (công – nông – binh) lập CHÍNH QUYỀN XÔ VIẾT."}, {"id": 69, "theme": 3, "stem": "Đại hội Xô viết toàn Nga lần thứ hai họp (25/10/ 1917) đã tuyên bố", "options": {"A": "thành lập chính phủ Xô viết", "B": "tham chiến chống Nhật ở châu Á.", "C": "thành lập khối Đồng minh chống phát xít.", "D": "thành lập chính phủ tư sản lâm thời."}, "ans": "A", "kw": "25/10/ 1917", "tip": "Đêm 25/10/1917 (CM tháng Mười thắng lợi) → Đại hội Xô viết toàn Nga lần II tuyên bố THÀNH LẬP CHÍNH PHỦ XÔ VIẾT."}, {"id": 70, "theme": 3, "stem": "Ngay sau khi thành lập (1917), chính quyền Xô viết ở Nga do Lê-nin đứng đầu đã", "options": {"A": "ban hành “Sắc lệnh hoà bình” và “Sắc lệnh ruộng đất”.", "B": "giúp đỡ các nước xã hội chủ nghĩa xây dựng đất nước.", "C": "tiến hành công cuộc cải tổ toàn diện đất nước.", "D": "lãnh đạo nhân dân lật đổ chế độ Nga hoàng."}, "ans": "A", "kw": "Ngay sau khi thành lập (1917)", "tip": "2 sắc lệnh đầu tiên đi vào lịch sử của Lênin: SẮC LỆNH HÒA BÌNH và SẮC LỆNH RUỘNG ĐẤT."}, {"id": 71, "theme": 3, "stem": "Quốc gia nào sau đây đã thành lập nhà nước chuyên chính vô sản đầu tiên trên thế giới?", "options": {"A": "Trung Quốc.", "B": "Pháp.", "C": "Liên Xô.", "D": "Mĩ."}, "ans": "C", "kw": "chuyên chính vô sản đầu tiên", "tip": "Nhà nước XHCN / chuyên chính vô sản đầu tiên trên thế giới là LIÊN XÔ."}, {"id": 72, "theme": 3, "stem": "Một trong những quốc gia đầu tiên gia nhập Liên bang Cộng hoà xã hội chủ nghĩa Xô viết năm 1922 là", "options": {"A": "Nga.", "B": "Nhật Bản.", "C": "Campuchia.", "D": "Lào."}, "ans": "A", "kw": "gia nhập Liên bang", "tip": "4 nước sáng lập Liên Xô 1922: NGA, U-crai-na, Bê-lô-rút-xi-a, Ngoại Cáp-ca-dơ → chọn NGA."}, {"id": 73, "theme": 3, "stem": "Cách mạng tháng Hai năm 1917 ở Nga đã lật đổ", "options": {"A": "chế độ quân chủ chuyên chế", "B": "chế độ độc tài quân sự", "C": "chính phủ tư sản lâm thời.", "D": "Chính quyền Xô viết"}, "ans": "A", "kw": "Cách mạng tháng Hai năm 1917", "tip": "Tháng Hai lật vua Nga hoàng (CHẾ ĐỘ QUÂN CHỦ CHUYÊN CHẾ); Tháng Mười lật Chính phủ tư sản lâm thời."}, {"id": 74, "theme": 3, "stem": "Năm 1924, Hiến pháp đầu tiên của Liên Xô đã", "options": {"A": "hoàn thành quá trình thành lập nhà nước Liên Xô", "B": "kết thúc cuộc chiến tranh bảo vệ tổ quốc.", "C": "giải quyết yêu cầu hòa bình cho nhân dân", "D": "giải quyết vấn đề ruộng đất cho nông dân."}, "ans": "A", "kw": "Hiến pháp đầu tiên của Liên Xô", "tip": "1922: thành lập Liên Xô; 1924: Hiến pháp đầu tiên → HOÀN THÀNH QUÁ TRÌNH THÀNH LẬP NHÀ NƯỚC LIÊN XÔ."}, {"id": 75, "theme": 3, "stem": "Sự ra đời của Liên bang cộng hòa xã hội chủ nghĩa Xô Viết (1922) đã", "options": {"A": "giải phóng các dân tộc trên toàn thế giới.", "B": "liên kết phong trào công nhân các nươc tư bản.", "C": "tạo sức mạnh tổng hợp để xây dựng đất nước.", "D": "đập tan âm mưu xâm lược của các nước đế quốc."}, "ans": "C", "kw": "Liên bang cộng hòa xã hội chủ nghĩa Xô Viết (1922)", "tip": "Hợp nhất 4 nước cộng hòa → TẠO SỨC MẠNH TỔNG HỢP ĐỂ XÂY DỰNG ĐẤT NƯỚC (và bảo vệ Tổ quốc)."}, {"id": 76, "theme": 3, "stem": "Lãnh đạo cách mạng tháng Mười Nga năm 1917 là", "options": {"A": "Các Mác.", "B": "Ănghen.", "C": "Xtalin.", "D": "Lênin."}, "ans": "D", "kw": "cách mạng tháng Mười Nga", "tip": "Lãnh tụ vĩ đại trực tiếp lãnh đạo CM tháng Mười Nga 1917 là LÊNIN."}, {"id": 77, "theme": 3, "stem": "Liên bang Cộng hoà xã hội chủ nghĩa Xô viết được thành lập trong bối cảnh lịch sử nào sau đây?", "options": {"A": "Các nước cộng hòa Xô viết phát triển không đồng đều về kinh tế.", "B": "Mâu thuẫn giữa các dân tộc Nga với chế độ Nga hoàng gay gắt.", "C": "Các nước cộng hòa Xô Viết có sự thống nhất về chính sách phát triển.", "D": "Mâu thuẫn giữa nước Nga với các nước cộng hòa Xô viết gay gắt."}, "ans": "A", "kw": "bối cảnh lịch sử", "tip": "Năm 1922: Nga phát triển công nghiệp (nhờ NEP), các nước khác còn nông nghiệp lạc hậu → PHÁT TRIỂN KHÔNG ĐỒNG ĐỀU VỀ KINH TẾ."}, {"id": 78, "theme": 3, "stem": "Đặc điểm nổi bật của tình hình nước Nga sau cách mạng tháng Hai năm 1917 là", "options": {"A": "hai chính quyền song song tồn tại.", "B": "Nhân dân lên nắm chính quyền.", "C": "ba chính quyền tồn tại đồng thời.", "D": "giai cấp tư sản nắm chính quyền."}, "ans": "A", "kw": "sau cách mạng tháng Hai", "tip": "Đặc điểm 'độc nhất vô nhị' của Nga sau tháng 2/1917: HAI CHÍNH QUYỀN SONG SONG TỒN TẠI (Tư sản lâm thời & Xô viết)."}, {"id": 79, "theme": 3, "stem": "Mục tiêu của việc thành lập Liên bang Cộng hòa xã hội chủ nghĩa Xô viết là", "options": {"A": "chống lại sự tấn công của 14 nước đế quốc.", "B": "thực hiện hiệu quả chính sách kinh tế mới.", "C": "hợp tác, giúp đỡ lẫn nhau để cùng phát triển.", "D": "chống lại cuộc tấn công của phát xít Đức."}, "ans": "C", "kw": "Mục tiêu của việc thành lập Liên bang", "tip": "Vì phát triển không đều nên cần liên kết để HỢP TÁC, GIÚP ĐỠ LẪN NHAU CÙNG PHÁT TRIỂN."}, {"id": 80, "theme": 3, "stem": "Năm 1917, nước Nga diễn ra hai cuộc cách mạng xã hội đều gắn với sự lãnh đạo của", "options": {"A": "giai cấp tư sản.", "B": "giai cấp vô sản.", "C": "tiểu tư sản trí thức.", "D": "địa chủ phong kiến."}, "ans": "B", "kw": "hai cuộc cách mạng xã hội", "tip": "Cả CM tháng Hai & tháng Mười 1917 ở Nga đều do GIAI CẤP VÔ SẢN (Đảng Bôn-sê-vích) lãnh đạo."}, {"id": 81, "theme": 3, "stem": "Cách mạng tháng Mười Nga năm 1917 đã", "options": {"A": "lật đổ được Chính phủ tư sản lâm thời.", "B": "lật đổ được chế độ quân chủ chuyên chế.", "C": "đưa nước Nga ra khỏi cuộc Chiến tranh thế giới.", "D": "giải phóng các dân tộc khỏi chế độ tư bản chủ nghĩa."}, "ans": "A", "kw": "Cách mạng tháng Mười Nga", "tip": "Nhớ cặp: Tháng Hai lật Nga hoàng (quân chủ); Tháng Mười lật CHÍNH PHỦ TƯ SẢN LÂM THỜI."}, {"id": 82, "theme": 3, "stem": "Năm 1922, Đại hội lần thứ nhất các Xô viết toàn Liên bang đã thông qua", "options": {"A": "Tuyên ngôn thành lập Cộng hòa xã hội chủ nghĩa Xô viết.", "B": "Hiến pháp đầu tiến của Cộng hòa xã hội chủ nghĩa Xô viết.", "C": "Cương lĩnh xây dựng đất nước tiến lên chủ nghĩa xã hội.", "D": "Báo cáo chính trị và báo cáo sửa đổi điều lệ Đảng Cộng sản."}, "ans": "A", "kw": "Năm 1922", "tip": "Phân biệt mốc năm: 1922 = TUYÊN NGÔN THÀNH LẬP; 1924 = Hiến pháp đầu tiên."}, {"id": 83, "theme": 3, "stem": "Một trong những tư tưởng chỉ đạo của Lê-nin trong việc thành lập Liên bang Cộng hòa xã hội chủ nghĩa Xô viết năm 1922 là", "options": {"A": "sự bình đẳng về mọi mặt.", "B": "phân biệt về tôn giáo.", "C": "đồng hóa về văn hóa.", "D": "phân biệt về chủng tộc."}, "ans": "A", "kw": "tư tưởng chỉ đạo của Lê-nin", "tip": "Tư tưởng nhân văn của Lênin là SỰ BÌNH ĐẲNG VỀ MỌI MẶT (3 đáp án kia đều mang nghĩa tiêu cực: phân biệt, đồng hóa)."}, {"id": 84, "theme": 3, "stem": "Đối với Liên Xô, sự ra đời của Liên bang Cộng hoà xã hội chủ nghĩa Xô viết không có ý nghĩa nào sau đây?", "options": {"A": "Thể hiện sức mạnh đoàn kết, giúp đỡ nhau giữa các dân tộc Xô viết.", "B": "Phù hợp với lợi ích chung của các dân tộc trên đất nước Xô viết.", "C": "Tăng cường vị thế của Nhà nước Liên Xô trên trường quốc tế.", "D": "Tạo tiền đề cho sự ra đời của hệ thống xã hội chủ nghĩa trên thế giới."}, "ans": "D", "kw": "Đối với Liên Xô", "tip": "MẸO CẶP CÂU 84 – 86: Hỏi 'ĐỐI VỚI LIÊN XÔ... KHÔNG có ý nghĩa' → chọn đáp án có chữ 'THẾ GIỚI' (D: hệ thống XHCN trên thế giới)."}, {"id": 85, "theme": 3, "stem": "Nội dung nào sau đây phản ánh đúng sự ra đời của Liên bang Cộng hòa xã hội chủ nghĩa Xô viết năm 1922?", "options": {"A": "Phù hợp với lợi ích chung của các dân tộc trên đất nước Xô viết.", "B": "Phù hợp với xu thế phát triển chung của thế giới lúc bấy giờ.", "C": "Đáp ứng được nhiệm vụ cấp bách trong đấu tranh chống ngoại xâm.", "D": "Chưa phù hợp với nguyện vọng các dân tộc trên đất nước Xô viết."}, "ans": "A", "kw": "phản ánh đúng", "tip": "Thành lập Liên Xô 1922: PHÙ HỢP VỚI LỢI ÍCH CHUNG CỦA CÁC DÂN TỘC TRÊN ĐẤT NƯỚC XÔ VIẾT."}, {"id": 86, "theme": 3, "stem": "Đối với thế giới, sự ra đời của Liên bang Cộng hoà xã hội chủ nghĩa Xô viết không có ý nghĩa nào sau đây?", "options": {"A": "Tăng cường vị thế của Nhà nước Liên Xô trên trường quốc tế.", "B": "Cổ vũ mạnh mẽ phong trào giải phóng dân tộc trên thế giới", "C": "Để lại nhiều bài học kinh nghiệm quý báu về mô hình nhà nước", "D": "Chứng minh học thuyết Mác – Lênin là đúng đắn, khoa học"}, "ans": "A", "kw": "Đối với thế giới", "tip": "MẸO CẶP CÂU 84 – 86: Hỏi 'ĐỐI VỚI THẾ GIỚI... KHÔNG có ý nghĩa' → chọn đáp án nói về 'LIÊN XÔ' (A: vị thế của Nhà nước Liên Xô)."}, {"id": 87, "theme": 3, "stem": "Khi mới thành lập, Liên bang Cộng hòa xã hội chủ nghĩa Xô viết gồm 4 nước Cộng hòa là", "options": {"A": "Nga, U-crai-na, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ.", "B": "Nga, Hung-ga-ri, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ.", "C": "Nga, Hung-ga-ri, Bung-ra-ri và Ngoại Cáp-ca-dơ.", "D": "Liên Xô, Hung-ga-ri, Bung-ra-ri và Ngoại Cáp-ca-dơ."}, "ans": "A", "kw": "gồm 4 nước Cộng hòa", "tip": "Bộ tứ 1922: NGA – U-CRAI-NA – BÊ-LÔ-RÚT-XI-A – NGOẠI CÁP-CA-DƠ (loại Hung-ga-ri, Bun-ga-ri là Đông Âu)."}, {"id": 88, "theme": 3, "stem": "Thắng lợi nào sau đây dẫn đến sự ra đời của Nhà nước xã hội chủ nghĩa đầu tiên trên thế giới?", "options": {"A": "Cách mạng tháng Hai (1917) ở Nga.", "B": "Cách mạng tháng Mười Nga (1917).", "C": "Cách mạng Nga năm 1905 - 1907.", "D": "Công xã Pa-ri năm 1871 ở Pháp."}, "ans": "B", "kw": "Nhà nước xã hội chủ nghĩa đầu tiên", "tip": "Thắng lợi khai sinh nhà nước XHCN đầu tiên là CÁCH MẠNG THÁNG MƯỜI NGA (1917)."}, {"id": 89, "theme": 3, "stem": "Liên bang Cộng hòa xã hội chủ nghĩa Xô viết ra đời năm 1922 đã", "options": {"A": "đánh dấu Liên Xô hoàn thành công cuộc đấu tranh chống thù trong, giặc ngoài", "B": "chứng tỏ chế độ quân chủ chuyên chế do Nga hoàng dứng đầu hoàn toàn sụp đổ", "C": "đánh dấu sự xác lập chế độ xã hội chủ nghĩa trên toàn lãnh thổ Liên Xô rộng lớn", "D": "đánh dấu Liên Xô đã hoàn thành công cuộc xây dựng chế độ xã hội chủ nghĩa"}, "ans": "C", "kw": "ra đời năm 1922 đã", "tip": "1922 là dấu mốc xác lập chế độ XHCN trên TOÀN LÃNH THỔ LIÊN XÔ RỘNG LỚN (chưa 'hoàn thành xây dựng')."}, {"id": 90, "theme": 4, "stem": "Nhận xét nào sau đây là đúng về tình hình kinh tế - xã hội các nước Đông Âu từ năm 1950 đến nửa đầu những năm 70 của thế kỉ XX?", "options": {"A": "Phát triển, đạt nhiều thành tựu", "B": "Khủng hoảng trầm trọng", "C": "Phát triển xen lẫn suy thoái", "D": "Phát triển thần kì"}, "ans": "A", "kw": "1950 đến nửa đầu những năm 70", "tip": "Nhớ 3 chặng Đông Âu: 45–49 (dân chủ nhân dân) → 50–đầu 70 (PHÁT TRIỂN, ĐẠT NHIỀU THÀNH TỰU) → cuối 70–80 (khủng hoảng)."}, {"id": 91, "theme": 4, "stem": "Quốc gia nào sau đây ở châu Á chọn con đường phát triển lên chủ nghĩa xã hội?", "options": {"A": "Trung Quốc.", "B": "Nhật Bản.", "C": "Thái Lan.", "D": "Hàn Quốc."}, "ans": "A", "kw": "ở châu Á", "tip": "Trong 4 nước, chỉ TRUNG QUỐC chọn con đường XHCN (Nhật, Thái, Hàn theo TBCN)."}, {"id": 92, "theme": 4, "stem": "Quốc gia nào sau đây ở khu vực Đông Nam Á chọn con đường phát triển lên chủ nghĩa xã hội?", "options": {"A": "Việt Nam.", "B": "Inđônêxia.", "C": "Thái Lan.", "D": "Philippin."}, "ans": "A", "kw": "Đông Nam Á", "tip": "Đông Nam Á có 2 nước XHCN là Việt Nam và Lào → chọn VIỆT NAM."}, {"id": 93, "theme": 4, "stem": "Quốc gia nào sau đây ở Mĩ la tinh chọn con đường phát triển lên chủ nghĩa xã hội?", "options": {"A": "Cuba.", "B": "Braxin.", "C": "Áchentina.", "D": "Mêhicô."}, "ans": "A", "kw": "Mĩ la tinh", "tip": "Nước XHCN duy nhất ở Mĩ Latinh là CUBA."}, {"id": 94, "theme": 4, "stem": "Trong những năm 1944-1945, ở Đông Âu, quốc gia nào sau đây đã thành lập chính quyền dân chủ nhân dân?", "options": {"A": "Hà Lan.", "B": "Trung Quốc.", "C": "Bun-ga-ri.", "D": "Liên Xô."}, "ans": "C", "kw": "ở Đông Âu", "tip": "Hà Lan (Tây Âu), Trung Quốc (châu Á), Liên Xô (đã có từ 1922) → Đông Âu chọn BUN-GA-RI."}, {"id": 95, "theme": 4, "stem": "Nhiệm vụ chủ yếu của các nước Đông Âu từ năm 1950 đến đầu những năm 70 của thế kỉ XX là", "options": {"A": "xây dựng chủ nghĩa xã hội.", "B": "lật đổ chế độ quân chủ chuyên chế.", "C": "đánh bại chủ nghĩa phát xít.", "D": "lật đổ chế độ thực dân kiểu mới."}, "ans": "A", "kw": "1950 đến đầu những năm 70", "tip": "Giai đoạn 1950 – đầu 1970 của Đông Âu có nhiệm vụ trọng tâm là XÂY DỰNG CHỦ NGHĨA XÃ HỘI."}, {"id": 96, "theme": 4, "stem": "Tháng 12-1975, nhà nước nào sau đây được thành lập và đi lên xây dựng chủ nghĩa xã hội?", "options": {"A": "Cộng hòa nhân dân Trung Hoa.", "B": "Cộng hòa Inđônêxia.", "C": "Cộng hòa Dân chủ nhân dân Lào.", "D": "Cộng hòa Nhân dân Campuchia."}, "ans": "C", "kw": "Tháng 12-1975", "tip": "Mốc 12/1975: CỘNG HÒA DÂN CHỦ NHÂN DÂN LÀO thành lập (Trung Quốc 1949, Campuchia 1979)."}, {"id": 97, "theme": 4, "stem": "Chính sách đối ngoại của Trung Quốc từ những năm 80 của thế kỉ XX là", "options": {"A": "thiết lập quan hệ đối tác chiến lược với tất cả các quốc gia", "B": "thực hiện chính sách cấm vận đối với khu vực Đông Nam Á.", "C": "đa dạng hóa, đa phương hóa trong quan hệ với các nước.", "D": "bắt tay với Mĩ chống lại Liên Xô và các nước Tây Âu."}, "ans": "C", "kw": "Chính sách đối ngoại của Trung Quốc", "tip": "Từ thập niên 80, Trung Quốc mở cửa ngoại giao theo hướng ĐA DẠNG HÓA, ĐA PHƯƠNG HÓA."}, {"id": 98, "theme": 4, "stem": "Mục tiêu chủ yếu của công cuộc cải cách, mở cửa ở Trung Quốc (1978) là", "options": {"A": "đưa Trung Quốc thành quốc gia giàu mạnh, dân chủ, văn minh.", "B": "mở rộng quan hệ hợp tác toàn diện với các nước tư bản phát triển.", "C": "hoàn thành triệt để cuộc cách mạng dân tộc dân chủ nhân dân.", "D": "phát triển kinh tế xã hội chủ nghĩa do Nhà nước nắm độc quyền"}, "ans": "A", "kw": "Mục tiêu chủ yếu của công cuộc cải cách, mở cửa", "tip": "Nhớ khẩu hiệu mục tiêu của Trung Quốc: GIÀU MẠNH, DÂN CHỦ, VĂN MINH."}, {"id": 99, "theme": 4, "stem": "Trước chiến tranh thế giới II, quốc gia duy nhất đi theo con đường xã hội chủ nghĩa là", "options": {"A": "Lào.", "B": "Trung Quốc.", "C": "Liên Xô.", "D": "Việt Nam."}, "ans": "C", "kw": "Trước chiến tranh thế giới II", "tip": "Trước 1945, cả thế giới chỉ có duy nhất LIÊN XÔ là nước XHCN."}, {"id": 100, "theme": 4, "stem": "Trong những năm 1944-1945, quốc gia nào sau đây ở Đông Âu thành lập chính quyền dân chủ nhân dân?", "options": {"A": "Ba Lan.", "B": "Angiêri.", "C": "Cu Ba.", "D": "Nhật Bản."}, "ans": "A", "kw": "ở Đông Âu", "tip": "Loại Angiêri (châu Phi), Cuba (Mĩ Latinh), Nhật (châu Á) → Đông Âu chọn BA LAN."}, {"id": 101, "theme": 4, "stem": "Năm 1948, ở châu Á, quốc gia nào sau đây đi lên xây dựng chủ nghĩa xã hội?", "options": {"A": "Triều Tiên.", "B": "Cu Ba.", "C": "Việt Nam.", "D": "Lào."}, "ans": "A", "kw": "Năm 1948", "tip": "Mốc vàng châu Á: 1948 = TRIỀU TIÊN; 1949 = Trung Quốc; 1954 = Miền Bắc VN; 1975 = Lào."}, {"id": 102, "theme": 4, "stem": "Năm 1949, ở châu Á, quốc gia nào sau đây đi lên xây dựng chủ nghĩa xã hội?", "options": {"A": "Triều Tiên.", "B": "Cu Ba.", "C": "Trung Quốc.", "D": "Lào."}, "ans": "C", "kw": "Năm 1949", "tip": "Mốc vàng châu Á: 1/10/1949 = CHND TRUNG QUỐC ra đời."}, {"id": 103, "theme": 4, "stem": "Trong công cuộc cải cách, mở cửa (12/1978), Trung Quốc xác định lấy phát triển lĩnh vực nào làm trung tâm?", "options": {"A": "kinh tế", "B": "chính trị", "C": "quân sự", "D": "văn hóa"}, "ans": "A", "kw": "làm trung tâm", "tip": "Cải cách mở cửa 1978 của Trung Quốc lấy phát triển KINH TẾ làm trung tâm."}, {"id": 104, "theme": 4, "stem": "Trong 30 năm thực hiện đường lối cải cách (1978 - 2008), Trung Quốc đã đạt được thành tựu nào sau đây về kinh tế?", "options": {"A": "Là quốc gia thứ ba thế giới có tàu và người bay vào vĩ trụ", "B": "Thiết lập được quan hệ đối ngoại với hầu hết các quốc gia", "C": "Là cường quốc xuất khẩu vũ khí và trang thiết bị quân sự", "D": "Là quốc gia có tốc độ phát triển kinh tế nhanh nhất thế giới."}, "ans": "D", "kw": "về kinh tế", "tip": "Đề hỏi thành tựu KINH TẾ → loại vũ trụ (KH-KT), ngoại giao, quân sự → chọn TỐC ĐỘ PHÁT TRIỂN KINH TẾ NHANH NHẤT THẾ GIỚI."}, {"id": 105, "theme": 4, "stem": "Sự ra đời của quốc gia nào sau đây đã mở rộng không gian địa lý của chủ nghĩa xã hội sang khu vực Mĩ Latinh?", "options": {"A": "Thái Lan.", "B": "Cuba.", "C": "Ấn Độ.", "D": "Iran."}, "ans": "B", "kw": "sang khu vực Mĩ Latinh", "tip": "CNXH sang Mĩ Latinh (1959/1961) gắn với cái tên duy nhất: CUBA."}, {"id": 106, "theme": 4, "stem": "Năm 2010, ở châu Á, quốc gia nào sau đây có quy mô kinh tế lớn thứ hai thế giới?", "options": {"A": "Trung Quốc.", "B": "Ấn Độ.", "C": "Anh.", "D": "Pháp."}, "ans": "A", "kw": "Năm 2010", "tip": "Từ năm 2010, TRUNG QUỐC vượt Nhật Bản vươn lên nền kinh tế lớn thứ 2 thế giới (sau Mĩ)."}, {"id": 107, "theme": 4, "stem": "Trong những năm 1944-1945, các nước Đông Âu nổi dậy giành chính quyền xuất phát từ điều kiện khách quan thuận lợi nào sau đây?", "options": {"A": "Phát xít Nhật đã bị tiêu diệt hoàn toàn.", "B": "Chiến tranh thế giới II lan rộng sang châu Á", "C": "Khối Đồng minh chống phát xít được thành lập.", "D": "Thất bại của chủ nghĩa phát xít ở châu Âu."}, "ans": "D", "kw": "điều kiện khách quan", "tip": "Châu Âu 1944–1945: Hồng quân Liên Xô truy kích phát xít Đức → THẤT BẠI CỦA CHỦ NGHĨA PHÁT XÍT Ở CHÂU ÂU."}, {"id": 108, "theme": 4, "stem": "Quốc gia nào say đây thành lập nhà nước dân chủ nhân dân ở Đông Âu trong giai đoạn 1945-1949?", "options": {"A": "Trung Quốc.", "B": "Ấn Độ.", "C": "Hà Lan.", "D": "Nam Tư."}, "ans": "D", "kw": "ở Đông Âu", "tip": "Loại Trung Quốc, Ấn Độ (châu Á), Hà Lan (Tây Âu) → Đông Âu chọn NAM TƯ."}, {"id": 109, "theme": 4, "stem": "Nguyên nhân khách quan đẫn đến sự sụp đổ chủ nghĩa xã hội ở Liên Xô và Đông Âu là", "options": {"A": "đường lối lãnh đạo chủ quan, duy ý chí.", "B": "chưa khai thác tốt thành tựu khoa học kĩ thuật.", "C": "công cuộc cải tổ đất nước có nhiều sai lầm.", "D": "sự chống phá quyết liệt của các thế lực thù địch."}, "ans": "D", "kw": "Nguyên nhân khách quan", "tip": "MẸO CẶP 109 – 110: KHÁCH QUAN = từ BÊN NGOÀI → SỰ CHỐNG PHÁ CỦA CÁC THẾ LỰC THÙ ĐỊCH."}, {"id": 110, "theme": 4, "stem": "Một trong những nguyên nhân chủ quan đẫn đến sự sụp đổ của chế độ xã hội chủ nghĩa ở Liên Xô và Đông Âu là", "options": {"A": "sự chống phá của các thế lực thù địch.", "B": "đường lối lãnh đạo chủ quan, duy ý chí.", "C": "không chịu tiến hành cải tổ đất nước", "D": "niềm tin của các tầng lớp nhân dân suy giảm"}, "ans": "B", "kw": "nguyên nhân chủ quan", "tip": "MẸO CẶP 109 – 110: CHỦ QUAN = từ BÊN TRONG → ĐƯỜNG LỐI LÃNH ĐẠO CHỦ QUAN, DUY Ý CHÍ."}, {"id": 111, "theme": 4, "stem": "Về chính trị, công cuộc cải cách mở cửa của Trung Quốc (1978) đạt được thành tựu nổi bật nào sau đây?", "options": {"A": "Xây dựng được hệ thống lí luận chủ nghĩa xã hội đặc sắc Trung Quốc.", "B": "Duy trì được tốc độ tăng trưởng kinh tế cao liên tục trong nhiều năm", "C": "Đời sống các tầng lớp nhân dân ngày càng được cải thiện và nâng cao.", "D": "Trở thành cường quốc về xuất khẩu vũ khí và trong thiết bị quân sự"}, "ans": "A", "kw": "Về chính trị", "tip": "Đề hỏi CHÍNH TRỊ → loại kinh tế (B), đời sống xã hội (C), quân sự (D) → chọn LÍ LUẬN CNXH ĐẶC SẮC TRUNG QUỐC."}, {"id": 112, "theme": 4, "stem": "Một trong những khó khăn của Cuba trong công cuộc xây dựng chủ nghĩa xã hội từ 1991 đến nay là", "options": {"A": "lệnh cấm vận kéo dài của Mĩ và phương Tây.", "B": "sự chống phá quyết liệt của các thế lực thù địch.", "C": "mô hình kinh tế tập trung bao cấp kém hiệu quả.", "D": "mâu thuẫn sắc tộc, tôn giáo không thể điều hòa"}, "ans": "A", "kw": "khó khăn của Cuba", "tip": "Khó khăn đặc thù đeo bám Cuba suốt nhiều thập kỉ: LỆNH CẤM VẬN KÉO DÀI CỦA MĨ VÀ PHƯƠNG TÂY."}, {"id": 113, "theme": 4, "stem": "Trong những năm 1944 - 1949, nhân dân các nước ở khu vực nào sau đây nổi dậy giành chính quyền, thành lập nhà nước dân chủ nhân dân?", "options": {"A": "Tây Âu.", "B": "Đông Âu.", "C": "Châu Phi.", "D": "Mĩ La-tinh."}, "ans": "B", "kw": "1944 - 1949", "tip": "Giai đoạn 1944–1949 thành lập hàng loạt nhà nước dân chủ nhân dân là ở ĐÔNG ÂU."}, {"id": 114, "theme": 4, "stem": "Từ năm 1991 đến nay, nhân dân một số nước ở khu vực nào sau đây tiến hành cải cách, đổi mới, kiên định con đường xã hội chủ nghĩa?", "options": {"A": "Châu Á.", "B": "Bắc Phi.", "C": "Tây Âu.", "D": "Nam Phi."}, "ans": "A", "kw": "kiên định con đường xã hội chủ nghĩa", "tip": "Trung Quốc, Việt Nam, Lào đều nằm ở CHÂU Á."}, {"id": 115, "theme": 4, "stem": "Tháng 12-1978, quốc gia nào sau đây thực hiện công cuộc cải cách, mở cửa, đạt được thành tựu to lớn về kinh tế xã hội?", "options": {"A": "Liên Xô.", "B": "Cu-ba.", "C": "Ấn Độ.", "D": "Trung Quốc."}, "ans": "D", "kw": "Tháng 12-1978", "tip": "Mốc 12/1978 (Hội nghị TW 3 khóa XI) = cải cách mở cửa của TRUNG QUỐC."}, {"id": 116, "theme": 4, "stem": "Từ năm 1991 đến nay, quốc gia nào sau đây không xây dựng chủ nghĩa xã hội?", "options": {"A": "Trung Quốc.", "B": "Cuba.", "C": "Ấn Độ.", "D": "Việt Nam."}, "ans": "C", "kw": "không xây dựng chủ nghĩa xã hội", "tip": "Trung Quốc, Cuba, Việt Nam đều XHCN → ẤN ĐỘ không đi theo CNXH."}, {"id": 117, "theme": 4, "stem": "Năm 1999, Trung Quốc đã thu hồi chủ quyền đối với vùng lãnh thổ nào sau đây?", "options": {"A": "Ma Cao.", "B": "Thượng Hải.", "C": "Đài Loan.", "D": "Hồng Kông."}, "ans": "A", "kw": "Năm 1999", "tip": "Nhớ cặp thu hồi chủ quyền của Trung Quốc: 1997 = Hồng Kông (từ Anh); 1999 = MA CAO (từ Bồ Đào Nha)."}, {"id": 118, "theme": 4, "stem": "Từ năm 1976 đến nay, nhân dân Việt Nam thực hiện nhiệm vụ chiến lược nào sau đây?", "options": {"A": "Xây dựng chủ nghĩa xã hội.", "B": "Kháng chiến chống Pháp.", "C": "Kháng chiến chống Mĩ.", "D": "Giải phóng dân tộc."}, "ans": "A", "kw": "Từ năm 1976 đến nay", "tip": "Sau khi thống nhất đất nước 1975–1976, cả nước Việt Nam XÂY DỰNG CHỦ NGHĨA XÃ HỘI."}, {"id": 119, "theme": 4, "stem": "Thắng lợi của Hồng quân Liên Xô trong những năm 1944 – 1945 đã tạo điều kiện cho sự ra đời của nhà nước dân chủ nhân dân ở các nước", "options": {"A": "Đông Âu.", "B": "Tây Âu.", "C": "Nam Âu.", "D": "Bắc Âu."}, "ans": "A", "kw": "1944 – 1945", "tip": "Hồng quân Liên Xô giải phóng các nước ĐÔNG ÂU khỏi phát xít Đức → lập nhà nước dân chủ nhân dân."}, {"id": 120, "theme": 4, "stem": "Miền Bắc Việt Nam tiến lên xây dựng chủ nghĩa xã hội sau thắng lợi của", "options": {"A": "cuộc kháng chiến chống thực dân Pháp năm 1954.", "B": "Hiệp định Pari về Việt Nam được kí kết năm 1973.", "C": "cuộc kháng chiến chống Mĩ và tay sai năm 1975.", "D": "quá trình thống nhất hai miền Nam – Bắc năm 1976."}, "ans": "A", "kw": "Miền Bắc Việt Nam", "tip": "Chiến thắng Điện Biên Phủ 1954 giải phóng hoàn toàn miền Bắc → KHÁNG CHIẾN CHỐNG THỰC DÂN PHÁP NĂM 1954."}, {"id": 121, "theme": 4, "stem": "Trong những năm 1945 - 1949, nhân dân các nước Đông Âu hoàn thành một trong những nhiệm vụ nào sau đây?", "options": {"A": "điện khí hóa toàn quốc.", "B": "đổi mới đất nước.", "C": "kháng chiến chống Mĩ.", "D": "quốc hữu hóa nhà máy."}, "ans": "D", "kw": "1945 - 1949", "tip": "1945–1949 Đông Âu làm cách mạng dân chủ nhân dân: cải cách ruộng đất & QUỐC HỮU HÓA NHÀ MÁY (điện khí hóa là từ 1950)."}], "part2": [{"id": 122, "theme": 5, "header": "Điền chữ Đ vào cột Đúng, chữ S vào cột Sai trong các câu sau đây", "topic_title": "Điền Đ (Đúng) / S (Sai) về các cuộc cách mạng tư sản", "passage": [], "table": null, "statements": [{"code": "1", "text": "Các cuộc cách mạng tư sản có mục tiêu chung là lật đổ chế độ phong kiến, thực dân, thiết lập nền thống trị của giai cấp vô sản", "is_true": false, "exp": "Mục tiêu chung là thiết lập nền thống trị của giai cấp tư sản và đồng minh, không phải giai cấp vô sản."}, {"code": "2", "text": "Đầu thế kỉ XVII, Anh là nước có nền kinh tế phát triển nhất châu Âu, đặc biệt là công nghiệp sản xuất len dạ và ngoại thương", "is_true": true, "exp": "Đầu thế kỉ XVII, Anh có nền kinh tế phát triển nhất châu Âu, nổi bật là sản xuất len dạ và ngoại thương."}, {"code": "3", "text": "Cách mạng tư sản Pháp diễn ra dưới hình thức nội chiến kết hợp với chiến tranh giải phóng dân tộc", "is_true": false, "exp": "Cách mạng tư sản Pháp diễn ra dưới hình thức nội chiến kết hợp chiến tranh bảo vệ Tổ quốc (chống liên minh phong kiến châu Âu), không phải chiến tranh giải phóng dân tộc."}, {"code": "4", "text": "Lãnh đạo cuộc đấu tranh giành độc lập ở 13 thuộc địa Anh ở Bắc Mĩ là giai cấp tư sản và tầng lớp quý tộc mới", "is_true": false, "exp": "Lãnh đạo ở 13 thuộc địa Bắc Mĩ là giai cấp tư sản và chủ nô (tầng lớp quý tộc mới là ở Anh)."}, {"code": "5", "text": "Cách mạng tư sản Anh đã mở ra thời đại mới: thời đại thắng lợi và củng cố của chủ nghĩa tư bản ở các nước Âu – Mỹ", "is_true": true, "exp": "Cách mạng tư sản Anh mở ra thời đại mới: thời đại thắng lợi và củng cố của chủ nghĩa tư bản ở các nước Âu – Mĩ."}, {"code": "6", "text": "Mức độ thắng lợi của các cuộc cách mạng tư sản không phụ thuộc vào điều kiện lịch sử", "is_true": false, "exp": "Mức độ thắng lợi của mỗi cuộc cách mạng tư sản phụ thuộc chặt chẽ vào điều kiện lịch sử cụ thể của từng nước."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-S-Đ-S (Chỉ ý 2 về Anh len dạ & ý 5 về CMTS Anh mở ra thời đại mới là Đúng)."}, {"id": 123, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Tuyên ngôn Độc lập (Mĩ, 1776) & Tuyên ngôn Nhân quyền và Dân quyền (Pháp, 1789)", "passage": ["Tư liệu 1: “Tất cả mọi người sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc”.", "(Tuyên ngôn Độc lập (Mĩ, năm 1776)", "Tư liệu 2:", "“Điều 1. Con người sinh ra đều có quyền tự do và bình đẳng. Những sự phân biệt xã hội chỉ có thể dựa trên lợi ích chung.", "Điều 17. Quyền tư hữu là quyền bất khả xâm phạm và thiêng liêng không ai có thể bị tước bỏ”", "(Tuyên ngôn Nhân quyền và Dân quyền (Pháp, năm 1789))"], "table": null, "statements": [{"code": "a", "text": "Bản Tuyên ngôn Nhân quyền và Dân quyền ra đời từ cuộc cách mạng tư sản Pháp cuối thế kỉ XVIII", "is_true": true, "exp": "Bản Tuyên ngôn Nhân quyền và Dân quyền ra đời tháng 8/1789 trong cuộc cách mạng tư sản Pháp cuối thế kỉ XVIII."}, {"code": "b", "text": "Điểm chung của Tuyên ngôn Độc lập của nước Mĩ và Tuyên ngôn Nhân quyền và Dân quyền của nước Pháp là đề cao quyền con người và quyền công dân", "is_true": true, "exp": "Cả hai văn kiện đều khẳng định quyền tự do, bình đẳng và các quyền tự nhiên thiêng liêng của con người, công dân."}, {"code": "c", "text": "Bản Tuyên ngôn Nhân quyền và Dân quyền của nước Pháp năm 1789 không đề cao quyền tư hữu cá nhân vì đó là biểu hiện cho sự phân biệt giàu – nghèo trong xã hội", "is_true": false, "exp": "Điều 17 Tuyên ngôn của Pháp khẳng định rất rõ: “Quyền tư hữu là quyền bất khả xâm phạm và thiêng liêng không ai có thể bị tước bỏ”."}, {"code": "d", "text": "Trong Tuyên ngôn độc lập của nước Việt Nam dân chủ cộng hòa (2/9/1945), chủ tịch Hồ Chí Minh đã trích dẫn những câu nói nổi tiếng trong bản tuyên ngôn Độc lập của nước Mĩ và Tuyên ngôn Nhân quyền và Dân quyền của nước Pháp", "is_true": true, "exp": "Mở đầu Tuyên ngôn Độc lập (2/9/1945), Chủ tịch Hồ Chí Minh đã trích dẫn trực tiếp cả hai bản tuyên ngôn nổi tiếng này."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-Đ (Chỉ c Sai vì Điều 17 ghi rõ 'Quyền tư hữu là bất khả xâm phạm')."}, {"id": 124, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Hai nhiệm vụ cơ bản (dân tộc và dân chủ) của các cuộc cách mạng tư sản", "passage": ["“Các cuộc cách mạng tư sản có hai nhiệm vụ cơ bản là dân tộc và dân chủ", "Nhiệm vụ dân tộc là xóa bỏ tình trạng phong kiến cát cứ, đánh đuổi thực dân, giải phóng dân tộc, thống nhất thị trường, tạo thành một quốc gia dân tộc gồm đầy đủ bốn yếu tố: lãnh thổ chung, ngôn ngữ chung, nền văn hóa chung và nền kinh tế chung", "Nhiệm vụ dân chủ thể hiện thông qua việc xóa bỏ chế độ phong kiến chuyên chế, xác lập nền dân chủ tư sản, mỗi người dân đều có quyền tự do chính trị, tự do kinh doanh và có quyền tư hữu”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.9)"], "table": null, "statements": [{"code": "a", "text": "Một trong những nhiệm vụ cơ bản của các cuộc cách mạng tư sản là nhiệm vụ dân tộc", "is_true": true, "exp": "Các cuộc cách mạng tư sản có hai nhiệm vụ cơ bản là nhiệm vụ dân tộc và nhiệm vụ dân chủ."}, {"code": "b", "text": "Cách mạng tư sản Pháp đã xóa bỏ chế độ phong kiến chuyên chế, giải quyết vấn đề ruộng đất cho nông dân. Như vậy, cách mạng tư sản Pháp đã thực hiện nhiệm vụ dân chủ", "is_true": true, "exp": "Xóa bỏ chế độ phong kiến chuyên chế, giải phóng nông dân và xác lập nền dân chủ tư sản thuộc nhiệm vụ dân chủ."}, {"code": "c", "text": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ cuối thế kỉ XVIII chỉ thực hiện nhiệm vụ dân tộc", "is_true": false, "exp": "Chiến tranh giành độc lập ở Bắc Mĩ thực hiện cả nhiệm vụ dân tộc (đánh đuổi thực dân Anh) và nhiệm vụ dân chủ (lập chế độ cộng hòa tư sản, ban hành Hiến pháp)."}, {"code": "d", "text": "Cách mạng tư sản Pháp cuối thế kỉ XVIII vừa thực hiện nhiệm vụ dân tộc, vừa thực hiện nhiệm vụ dân chủ", "is_true": true, "exp": "Cách mạng tư sản Pháp vừa xóa bỏ chế độ phong kiến chuyên chế (dân chủ), vừa thống nhất thị trường và bảo vệ độc lập dân tộc (dân tộc)."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-Đ (Chỉ c Sai vì Bắc Mĩ làm CẢ hai nhiệm vụ dân tộc và dân chủ, không phải 'chỉ')."}, {"id": 125, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Kết quả, ý nghĩa các cuộc cách mạng tư sản thời cận đại", "passage": ["“Các cuộc cách mạng tư sản đều giành thắng lợi, lật đổ chế độ phong kiến, thực dân và thiết lập chế độ tư bản chủ nghĩa.", "Do điều kiện lịch sử ở mỗi nước khác nhau nên thắng lợi của các cuộc cách mạng tư sản cũng khác nhau. Cách mạng tư sản Anh đã lật đổ chế độ quân chủ chuyên chế, thiết lập chế độ quân chủ lập hiến. Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ đã lật đổ sự thống trị của thực dân Anh, giành được độc lập dân tộc. Cách mạng tư sản Pháp đã lật đổ chế độ quân chủ chuyên chế, thiết lập chế độ cộng hòa”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.10)"], "table": null, "statements": [{"code": "a", "text": "Mức độ thắng lợi của các cuộc cách mạng tư sản phụ thuộc vào điều kiện lịch sử của mỗi nước", "is_true": true, "exp": "Theo tư liệu: “Do điều kiện lịch sử ở mỗi nước khác nhau nên thắng lợi của các cuộc cách mạng tư sản cũng khác nhau”."}, {"code": "b", "text": "Sau cuộc cách mạng tư sản thế kỉ XVII, nước Anh thiết lập chế độ Cộng hòa", "is_true": false, "exp": "Sau cách mạng tư sản thế kỉ XVII, nước Anh thiết lập chế độ quân chủ lập hiến, không phải chế độ Cộng hòa."}, {"code": "c", "text": "Điểm chung của các cuộc cách mạng tư sản là thiết lập chế độ tư bản chủ nghĩa, mở đường cho kinh tế hàng hóa phát triển", "is_true": true, "exp": "Các cuộc cách mạng tư sản đều thiết lập chế độ tư bản chủ nghĩa, mở đường cho kinh tế hàng hóa TBCN phát triển."}, {"code": "d", "text": "Cách mạng tư sản Anh, Pháp, Mĩ thế kỉ XVII – XVIII đều lật đổ chế độ phong kiến, thiết lập chế độ quân chủ lập hiến", "is_true": false, "exp": "Mĩ lật đổ thực dân Anh và lập chế độ cộng hòa; Pháp lật đổ phong kiến và lập chế độ cộng hòa (chỉ có Anh lập quân chủ lập hiến)."}], "pattern_tip": "Chuỗi Đ/S: Đ-S-Đ-S (Bẫy: Anh lập Quân chủ lập hiến chứ không phải Cộng hòa; Pháp & Mĩ lập Cộng hòa)."}, {"id": 126, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Tình hình chính trị nước Anh trước cách mạng tư sản", "passage": ["Tình hình chính trị của nước Anh trước cách mạng: “Ở Anh, nhà vua nắm mọi quyền lực, cai trị độc đoán, tự ý đánh thuế mà không cần hỏi ý kiến của Quốc hội. Vua đứng đầu Giáo hội Anh (Anh giáo), tiến hành đàn áp các tín đồ Thanh giáo (tôn giáo cải cách), lập ra các tòa án để buộc tội những người chống đối”", "(Sách giáo khoa Lịch sử 11, Bộ Kết nối tri thức với cuộc sống, tr.7)"], "table": null, "statements": [{"code": "a", "text": "Ở nước Anh trước cách mạng tư sản, nhà vua nắm quyền lực tối cao và vô hạn", "is_true": true, "exp": "Nhà vua nắm mọi quyền lực, cai trị độc đoán, tự ý đánh thuế mà không cần hỏi ý kiến Quốc hội."}, {"code": "b", "text": "Vua Anh tôn trọng quyền quyết định của Quốc hội trong xây dựng luật pháp.", "is_true": false, "exp": "Vua Anh coi thường Quốc hội, tự ý đánh thuế mà không cần sự thông qua của Quốc hội."}, {"code": "c", "text": "Ở nước Anh trước cách mạng tư sản diễn ra cuộc đấu tranh trên lĩnh vực tư tưởng giữa Anh giáo và Thanh giáo", "is_true": true, "exp": "Vua đứng đầu Anh giáo tiến hành đàn áp các tín đồ Thanh giáo, làm bùng nổ đấu tranh tư tưởng giữa hai tôn giáo này."}, {"code": "d", "text": "Anh giáo là ngọn cờ tư tưởng tiến bộ của tư sản và quý tộc mới ở Anh nhằm chống lại chế độ phong kiến", "is_true": false, "exp": "Thanh giáo mới là ngọn cờ tư tưởng tiến bộ của tư sản và quý tộc mới; Anh giáo là công cụ của nhà vua và phong kiến."}], "pattern_tip": "Chuỗi Đ/S: Đ-S-Đ-S (Bẫy: Vua Anh coi thường Quốc hội; Thanh giáo mới tiến bộ, Anh giáo của nhà vua)."}, {"id": 127, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Ý nghĩa Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ", "passage": ["“Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ đã giải phóng nhân dân các thuộc địa Anh khỏi ách thống trị thực dân, đưa đến sự thành lập nhà nước tư sản đầu tiên ở ngoài châu Âu, thúc đẩy phong trào giải phóng dân tộc ở khu vực Mĩ Latinh phát triển và có ảnh hưởng tích cực đến phong trào giành độc lập ở nhiều nơi trên thế giới vào cuối thế kỉ XVIII – đầu thế kỉ XIX”", "(Sách giáo khoa Lịch sử 11, Bộ Kết nối tri thức với cuộc sống, tr.11)"], "table": null, "statements": [{"code": "a", "text": "Thắng lợi của chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ đánh dấu sự mở rộng của chủ nghĩa tư bản ở ngoài châu Âu", "is_true": true, "exp": "Thắng lợi này đưa đến sự thành lập nhà nước tư sản đầu tiên ở ngoài châu Âu, đánh dấu sự mở rộng của CNTB."}, {"code": "b", "text": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ là cuộc cách mạng tư sản vĩ đại và triệt để nhất trong các thế kỉ XVI – XIX", "is_true": false, "exp": "Cách mạng tư sản Pháp mới là cuộc cách mạng tư sản triệt để nhất (cách mạng ở Bắc Mĩ vẫn duy trì chế độ nô lệ)."}, {"code": "c", "text": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ đã lật đổ ách thống trị của thực dân Anh, đưa đến sự thành lập nhà nước dân chủ tư sản đầu tiên trên thế giới", "is_true": false, "exp": "Đây là nhà nước tư sản đầu tiên ở *ngoài châu Âu*, không phải đầu tiên trên thế giới (trước đó đã có Hà Lan, Anh)."}, {"code": "d", "text": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mĩ thắng lợi đã thúc đẩy phong trào đấu tranh giành độc lập ở nhiều nước trên thế giới", "is_true": true, "exp": "Thúc đẩy phong trào giải phóng dân tộc ở Mĩ Latinh và ảnh hưởng tích cực tới phong trào giành độc lập nhiều nơi trên thế giới."}], "pattern_tip": "Chuỗi Đ/S: Đ-S-S-Đ (Bẫy: Pháp mới 'triệt để nhất'; Mĩ là đầu tiên 'ngoài châu Âu' chứ không phải 'trên thế giới')."}, {"id": 128, "theme": 5, "header": "Hãy xác định câu đúng hoặc sai về tiền đề, mục tiêu và nhiệm vụ của các cuộc cách mạng tư sản.", "topic_title": "Tiền đề, mục tiêu và nhiệm vụ của các cuộc cách mạng tư sản", "passage": [], "table": null, "statements": [{"code": "1", "text": "Những biến đổi về kinh tế làm mâu thuẫn xã hội ở Tây Âu và Bắc Mỹ ngày càng gay gắt.", "is_true": true, "exp": "Sự phát triển của kinh tế TBCN làm sâu sắc mâu thuẫn giữa lực lượng sản xuất mới với chế độ phong kiến/thực dân cũ."}, {"code": "2", "text": "Càng giàu có về kinh tế, giai cấp tư sản và đồng minh lại càng khao khát có quyền chính trị tương ứng.", "is_true": true, "exp": "Giai cấp tư sản và đồng minh có thế lực kinh tế mạnh nhưng không có quyền lực chính trị tương xứng nên quyết tâm đấu tranh."}, {"code": "3", "text": "Giai cấp tư sản tìm mọi cách để thuyết phục nhà vua tạo điều kiện thuận lợi cho họ kinh doanh.", "is_true": false, "exp": "Giai cấp tư sản tiến hành đấu tranh cách mạng nhằm lật đổ chế độ phong kiến, thực dân chứ không chỉ thuyết phục nhà vua."}, {"code": "4", "text": "Dẫn đường cho các cuộc cách mạng tư sản là tư tưởng của Giáo hội Thiên Chúa.", "is_true": false, "exp": "Dẫn đường cho các cuộc cách mạng tư sản là các trào lưu tư tưởng tiến bộ của giai cấp tư sản (Cải cách tôn giáo, Triết học Ánh sáng)."}, {"code": "5", "text": "Khi chưa có hệ tư tưởng dân chủ tư sản, tư tưởng của Giáo hội Thiên Chúa giáo là ngọn cờ tập hợp quần chúng làm cách mạng.", "is_true": false, "exp": "Khi chưa có hệ tư tưởng dân chủ tư sản hoàn chỉnh, tư tưởng Cải cách tôn giáo (đạo Tin lành, Thanh giáo) mới là ngọn cờ tập hợp quần chúng."}, {"code": "6", "text": "Đạo Tin lành ở Hà Lan và Thanh giáo ở Anh dẫn đường cho giai cấp tư sản và quần chúng ở các nước này đấu tranh chống phong kiến, tiến hành cách mạng tư sản.", "is_true": true, "exp": "Đạo Tin lành ở Hà Lan và Thanh giáo ở Anh là ngọn cờ tư tưởng dẫn đường cho tư sản và quần chúng chống phong kiến."}, {"code": "7", "text": "Cách mạng tư sản nhằm xoá bỏ những rào cản kìm hãm sự phát triển của nền kinh tế tư bản chủ nghĩa, mở đường cho chủ nghĩa tư bản phát triển.", "is_true": true, "exp": "Mục tiêu cốt lõi của cách mạng tư sản là xóa bỏ rào cản phong kiến/thực dân, mở đường cho CNTB phát triển."}, {"code": "8", "text": "Cách mạng tư nhằm củng cố quyền lực của quý tộc phong kiến và tăng lữ.", "is_true": false, "exp": "Cách mạng tư sản nhằm lật đổ, không phải củng cố quyền lực của quý tộc phong kiến và tăng lữ."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-S-S-Đ-Đ-S (Đúng: 1, 2, 6, 7. Bẫy: Tư sản đấu tranh lật đổ chứ không thuyết phục; Cải cách tôn giáo dẫn đường chứ không phải Giáo hội Thiên Chúa)."}, {"id": 129, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Phong trào “rào đất cướp ruộng” ở nước Anh", "passage": ["“Hiện tượng “Cừu ăn thịt người” là câu nói của Tô – mát Mo – rơ miêu tả thảm cảnh của người nông dân Anh trong phong trào “rào đất cướp ruộng” cuối thế kỉ XV đầu thế kỉ XVI.", "Quý tộc mới (quý tộc tư sản hóa) đã đuổi nông dân ra khỏi những mảnh đất mà họ đã từng canh tác để biến thành đồng cỏ nuôi cừu, kinh doanh thu lợi nhuận, tạo ra sự tích lũy tư bản nguyên thủy”", "(Sách giáo khoa Lịch sử 11, Bộ Chân trời sáng tạo, tr.5)"], "table": null, "statements": [{"code": "a", "text": "Cuối thế kỉ XV – đầu thế kỉ XVI, phương thức sản xuất tư bản chủ nghĩa đã thâm nhập mạnh vào nông nghiệp Anh", "is_true": true, "exp": "Cuối thế kỉ XV – đầu thế kỉ XVI, quý tộc mới kinh doanh nông nghiệp theo hướng TBCN (nuôi cừu thu lợi nhuận)."}, {"code": "b", "text": "Nguyên nhân chủ yếu dẫn đến phong trào “rào đất cướp ruộng” ở Anh là do sự phát triển mạnh mẽ của ngành công nghiệp len dạ", "is_true": true, "exp": "Sự phát triển mạnh của công nghiệp len dạ khiến nhu cầu lông cừu tăng vọt, thúc đẩy phong trào rào đất biến ruộng thành đồng cỏ."}, {"code": "c", "text": "Sự phát triển của kinh tế tư bản chủ nghĩa trong nông nghiệp làm xuất hiện tầng lớp quý tộc mới, sau này đã liên minh với tư sản chống lại chế độ phong kiến Anh", "is_true": true, "exp": "Quý tộc tư sản hóa trở thành tầng lớp quý tộc mới, có quyền lợi gắn với tư sản và liên minh chống phong kiến Anh."}, {"code": "d", "text": "Phong trào “rào đất cướp ruộng” đã góp phần cải thiện đời sống của nông dân Anh trước cách mạng tư sản", "is_true": false, "exp": "Phong trào đẩy nông dân Anh vào thảm cảnh mất ruộng đất, bần cùng hóa (hiện tượng “Cừu ăn thịt người”)."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-Đ-S (Chỉ d Sai vì nông dân bị đuổi mất ruộng đất, thảm cảnh 'Cừu ăn thịt người')."}, {"id": 130, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Quá trình xâm lược thuộc địa của thực dân Anh (cuối thế kỉ XIX – đầu thế kỉ XX)", "passage": ["“Bằng tham vọng và sức mạnh quân sự vượt trội, đặc biệt là lực lượng hải quân, đến cuối thế kỉ XIX, đầu thế kỉ XX, thực dân Anh đã lần lượt xâm chiếm nhiều thuộc địa trên thế giới. Bức tranh biếm họa “Người khổng lồ Rốt – đơ” trên một tạp chí ở Anh năm 1892 miêu tả tham vọng của Xe – xin Rốt – đơ – một ông trùm khai thác mỏ và chính trị gia người Anh – về việc xây dựng một tuyến đường sắt và điện báo kết nối các thuộc địa của Anh ở châu Phi”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.15)"], "table": null, "statements": [{"code": "a", "text": "Đoạn tư liệu trên phản ánh quá trình giành giật thuộc địa giữa hai đế quốc Anh và Pháp", "is_true": false, "exp": "Đoạn tư liệu chỉ phản ánh tham vọng và quá trình xâm chiếm, kết nối thuộc địa của Anh, không đề cập việc tranh giành với Pháp."}, {"code": "b", "text": "Cuối thế kỉ XIX đầu thế kỉ XX, Anh là nước có hệ thống thuộc địa rộng lớn nhất thế giới", "is_true": true, "exp": "Cuối thế kỉ XIX – đầu thế kỉ XX, Anh có hệ thống thuộc địa rộng lớn nhất thế giới (“đế quốc mà Mặt Trời không bao giờ lặn”)."}, {"code": "c", "text": "Khu vực châu Phi là thuộc địa duy nhất của thực dân Anh", "is_true": false, "exp": "Thực dân Anh chiếm nhiều thuộc địa khắp các châu lục (châu Á, châu Phi, châu Úc, châu Mĩ), không chỉ ở châu Phi."}, {"code": "d", "text": "Bức tranh biếm họa “Người khổng lồ Rốt – đơ” phản ánh quá trình đầu hàng của các nước châu Phi trước sự xâm lược của thực dân Anh", "is_true": false, "exp": "Bức tranh phản ánh tham vọng của Xe-xin Rốt-đơ về việc xây dựng tuyến đường sắt và điện báo kết nối các thuộc địa Anh ở châu Phi."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-S (Chỉ b Đúng. Bẫy: không nhắc Pháp; Anh chiếm nhiều châu lục chứ không 'duy nhất' châu Phi; tranh nói tham vọng đường sắt)."}, {"id": 131, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Phong trào “99 chống lại 1” và thách thức của chủ nghĩa tư bản hiện đại", "passage": ["“Một bộ phận rất nhỏ, thậm chí chỉ là 1% dân số nhưng lại chiếm giữ phần lớn của cải, tư liệu sản xuất, kiểm soát tới ¾ nguồn tài chính, tri thức và các phương tiện thông tin đại chúng chủ yếu và do đó chi phối toàn bộ xã hội. Đây là nguyên nhân sâu xa dẫn đến phong trào “99 chống lại 1” diễn ra ở Mĩ đầu năm 2011 và nhanh chóng lan rộng ở nhiều nước tư bản”", "(Sách giáo khoa Lịch sử 11, Bộ Chân trời sáng tạo, tr.18)"], "table": null, "statements": [{"code": "a", "text": "Đoạn trích phản ánh một trong những thách thức mà nước Mĩ hiện nay phải đối mặt", "is_true": true, "exp": "Phản ánh thách thức lớn về bất bình đẳng xã hội và phân hóa giàu nghèo mà nước Mĩ đang đối mặt."}, {"code": "b", "text": "Đoạn trích cho thấy tình trạng phân hóa giàu nghèo ở nước Mĩ diễn ra sâu sắc", "is_true": true, "exp": "Chỉ 1% dân số nắm phần lớn của cải và tới 3/4 nguồn tài chính, cho thấy sự phân hóa giàu nghèo hết sức sâu sắc."}, {"code": "c", "text": "Đoạn trích phản ánh các mặt tích cực và hạn chế của nước Mĩ nói riêng và chủ nghĩa tư bản hiện đại nói chung", "is_true": false, "exp": "Đoạn trích chỉ đề cập mặt hạn chế, thách thức (bất bình đẳng xã hội), không đề cập mặt tích cực."}, {"code": "d", "text": "Con số 99 trong cụm từ: phong trào “99 chống lại 1” chỉ cuộc đấu tranh của 99 dân nghèo Mĩ diễn ra vào năm 2011", "is_true": false, "exp": "Con số 99 chỉ 99% dân số đấu tranh chống lại 1% giới siêu giàu chi phối xã hội, không phải 99 người dân nghèo."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-S (a, b Đúng về phân hóa giàu nghèo. c Sai vì không nêu mặt tích cực; d Sai vì 99 là 99% dân số)."}, {"id": 132, "theme": 5, "header": "Cho bảng dữ kiện sau về diện tích, dân số các nước đế quốc và thuộc địa (1914)", "topic_title": "Bảng số liệu diện tích, dân số các nước đế quốc và thuộc địa (1914)", "passage": ["(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.15)"], "table": [["Đối tượng\n\nĐế quốc", "Chính quốc", "Chính quốc", "Thuộc địa", "Thuộc địa", "Tổng cộng", "Tổng cộng"], ["Đối tượng\n\nĐế quốc", "Diện tích\n(triệu km2)", "Dân số (triệu người)", "Diện tích\n(triệu km2)", "Dân số (triệu người)", "Diện tích\n(triệu km2)", "Dân số (triệu người)"], ["Anh", "0,3", "46,5", "33,5", "393,5", "33,8", "440,0"], ["Nga", "5,4", "136,2", "17,4", "33,2", "22,8", "169,4"], ["Pháp", "0,5", "39,6", "10,6", "55,5", "11,1", "95,1"], ["Đức", "0,5", "64,9", "2,9", "12,3", "3,4", "77,2"]], "statements": [{"code": "a", "text": "Trong số các nước được thống kê, Nga là nước có diện tích thuộc địa đứng thứ hai", "is_true": true, "exp": "Diện tích thuộc địa của Nga là 17,4 triệu km², đứng thứ hai trong bảng sau Anh (33,5 triệu km²)."}, {"code": "b", "text": "Pháp có diện tích thuộc địa gấp hơn 5 lần của Đức", "is_true": false, "exp": "Pháp (10,6 triệu km²) gấp khoảng 3,66 lần Đức (2,9 triệu km²), không phải hơn 5 lần."}, {"code": "c", "text": "Anh là nước có hệ thống thuộc địa rộng lớn nhất thế giới", "is_true": true, "exp": "Anh đứng đầu thế giới với 33,5 triệu km² diện tích thuộc địa và 393,5 triệu dân thuộc địa."}, {"code": "d", "text": "Diện tích thuộc địa của Anh nhiều hơn cả diện tích thuộc địa của Nga, Pháp, Đức cộng lại", "is_true": true, "exp": "Tổng diện tích thuộc địa của Nga, Pháp, Đức là 17,4 + 10,6 + 2,9 = 30,9 triệu km² < 33,5 triệu km² của Anh."}], "pattern_tip": "Chuỗi Đ/S: Đ-S-Đ-Đ (Chỉ b Sai: Pháp 10,6 / Đức 2,9 ≈ 3,66 lần < 5 lần. Nhẩm nhanh bảng số liệu!)."}, {"id": 133, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa", "passage": ["“Cuối thế kỉ XIX đầu thế kỉ XX, các nước tư bản Âu – Mĩ bước sang giai đoạn đế quốc chủ nghĩa, gắn liền với việc mở rộng quyền lực và tầm ảnh hưởng thông qua hoạt động xâm lược thuộc địa bằng vũ lực hoặc các phương thức khác”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.14)"], "table": null, "statements": [{"code": "a", "text": "Cuối thế kỉ XIX đầu thế kỉ XX, các nước tư bản chủ nghĩa chuyển sang giai đoạn đế quốc chủ nghĩa", "is_true": true, "exp": "Cuối thế kỉ XIX – đầu thế kỉ XX, các nước tư bản Âu – Mĩ bước sang giai đoạn đế quốc chủ nghĩa."}, {"code": "b", "text": "Các nước đế quốc xâm lược thuộc địa bằng nhiều phương thức khác nhau", "is_true": true, "exp": "Tư liệu nêu rõ hoạt động xâm lược thuộc địa diễn ra “bằng vũ lực hoặc các phương thức khác”."}, {"code": "c", "text": "Chủ nghĩa đế quốc ra đời gắn liền với chính sách mở rộng và duy trì quyền kiểm soát hoặc ảnh hưởng   đối với các quốc gia hay dân tộc yếu hơn ở châu Âu và châu Mĩ", "is_true": false, "exp": "Hoạt động xâm lược, kiểm soát thuộc địa của các nước đế quốc chủ yếu hướng tới châu Á, châu Phi và Mĩ Latinh."}, {"code": "d", "text": "Sử dụng sức mạnh quân sự là phương thức xâm lược thuộc địa chủ yếu của các nước tư bản châu Âu", "is_true": true, "exp": "Sử dụng sức mạnh quân sự (vũ lực) là phương thức chủ yếu của các nước tư bản phương Tây trong xâm lược thuộc địa."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-Đ (Chỉ c Sai: xâm lược chủ yếu hướng tới châu Á, châu Phi, Mĩ Latinh chứ không phải Âu-Mĩ)."}, {"id": 134, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Vai trò của các tổ chức độc quyền đầu thế kỉ XX", "passage": ["“Đầu thế kỉ XX, các tổ chức độc quyền ở Pháp, Mĩ, Anh chỉ chiếm khoảng 1% tổng số xí nghiệp toàn thế giới nhưng lại chiếm hơn ¾ tổng số máy hơi nước và động cơ điện, số lượng công nhân; tổng số sản phẩm làm ra chiếm gần một nửa so với toàn thế giới”", "(Sách giáo khoa Lịch sử 11, Bộ Kết nối tri thức với cuộc sống, tr.16)"], "table": null, "statements": [{"code": "a", "text": "Các tổ chức độc quyền chỉ được hình thành ở các nước Anh, Pháp, Mĩ", "is_true": false, "exp": "Các tổ chức độc quyền hình thành ở nhiều nước tư bản lớn (Đức, Nhật, Nga...), không chỉ riêng Anh, Pháp, Mĩ."}, {"code": "b", "text": "Đoạn trích là một minh chứng cho thấy các tổ chức độc quyền đã chi phối sự phát triển của toàn bộ nền kinh tế thế giới", "is_true": true, "exp": "Chỉ chiếm 1% xí nghiệp nhưng nắm hơn 3/4 động lực, công nhân và gần 1/2 sản phẩm thế giới, chứng tỏ sự chi phối toàn cầu."}, {"code": "c", "text": "Các tổ chức độc quyền ở Pháp, Mĩ, Anh chiếm tỉ lệ gần như tuyệt đối số sản phẩm làm ra trên toàn thế giới", "is_true": false, "exp": "Tổng sản phẩm làm ra chiếm “gần một nửa” (dưới 50%), không phải tỉ lệ “gần như tuyệt đối”."}, {"code": "d", "text": "Chủ nghĩa tư bản chuyển từ tự do cạnh tranh sang độc quyền gắn liền với sự ra đời và phát triển của các tổ chức độc quyền", "is_true": true, "exp": "Sự ra đời và phát triển của các tổ chức độc quyền đánh dấu bước chuyển từ CNTB tự do cạnh tranh sang độc quyền."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-Đ (Bẫy chữ 'chỉ' ở a; bẫy 'gần như tuyệt đối' ở c trong khi đề ghi 'gần một nửa')."}, {"id": 135, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Thực dân phương Tây xâm lược châu Á đến cuối thế kỉ XIX", "passage": ["“Đến cuối thế kỉ XIX, các nước phương Tây đã cơ bản hoàn thành việc xâm lược và đặt ách thống trị của mình ở châu Á (trừ Nhật Bản và Xiêm). Ấn Độ bị thực dân Anh xâm lược, trở thành nước thuộc địa. Trung Quốc bị các nước đế quốc xâm lược, xâu xé, trở thành nước nửa thuộc địa nửa phong kiến. Ở khu vực Đông Nam Á, phần lớn các nước đều trở thành thuộc địa của thực dân phương Tây”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.14)"], "table": null, "statements": [{"code": "a", "text": "Đến cuối thế kỉ XVIII, hầu hết các nước châu Á đã trở thành thuộc địa của thực dân phương Tây", "is_true": false, "exp": "Mốc thời gian đúng là cuối thế kỉ *XIX*, không phải cuối thế kỉ XVIII."}, {"code": "b", "text": "Xiêm là quốc gia duy nhất ở khu vực Đông Nam Á giữ được độc lập trước sự xâm lược của thực dân phương Tây", "is_true": true, "exp": "Ở châu Á chỉ có Nhật Bản và Xiêm giữ được độc lập; riêng khu vực Đông Nam Á thì Xiêm là nước duy nhất."}, {"code": "c", "text": "Ấn Độ trở thành thuộc địa của nhiều nước đế quốc", "is_true": false, "exp": "Ấn Độ trở thành thuộc địa của riêng thực dân Anh, không phải của nhiều nước đế quốc."}, {"code": "d", "text": "Cuối thế kỉ XIX, Trung Quốc từ một quốc gia phong kiến độc lập đã trở thành nước thuộc địa nửa phong kiến", "is_true": false, "exp": "Trung Quốc trở thành nước *nửa thuộc địa* nửa phong kiến (vẫn còn chính quyền phong kiến Mãn Thanh), không phải nước thuộc địa hoàn toàn."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-S (Chỉ b Đúng về Xiêm. Bẫy: cuối thế kỉ XIX chứ không phải XVIII; Ấn Độ của riêng Anh; Trung Quốc là NỬA thuộc địa)."}, {"id": 136, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Bối cảnh thành lập Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (1922)", "passage": ["“Đến năm 1922, nước Nga Xô viết và các nước cộng hòa Xô viết đồng minh có sự phát triển không đồng đều về kinh tế, văn hóa, chính trị. Trong khi Nga là nước có nền kinh tế công nghiệp tương đối phát triển (nhờ thực hiện chính sách Kinh tế mới), các nước khác vẫn trong tình trạng nông nghiệp lạc hậu. Các nước cộng hòa Xô viết cũng chưa có sự thống nhất về các chính sách phát triển kinh tế, văn hóa, giáo dục,… Điều đó đặt ra yêu cầu phải hợp tác, giúp đỡ lẫn nhau để cùng phát triển”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.21)"], "table": null, "statements": [{"code": "a", "text": "Liên bang Cộng hòa xã hội chủ nghĩa Xô viết được thành lập năm 1922 trong bối cảnh kinh tế nước Nga và các nước Xô viết khác có sự phát triển tương đối đồng đều", "is_true": false, "exp": "Năm 1922, nước Nga Xô viết và các nước cộng hòa đồng minh có sự phát triển *không đồng đều* về kinh tế, văn hóa, chính trị."}, {"code": "b", "text": "Một trong những nguyên nhân thúc đẩy sự thành lập Liên bang Cộng hòa xã hội chủ nghĩa Xô viết là do nhu cầu hợp tác, giúp đỡ nhau để cùng phát triển", "is_true": true, "exp": "Sự phát triển không đồng đều và thiếu thống nhất chính sách đặt ra yêu cầu hợp tác, giúp đỡ lẫn nhau để cùng phát triển."}, {"code": "c", "text": "Trước khi thành lập Liên bang Xô viết, các nước cộng hòa Xô viết đã có sự thống nhất bước đầu về các chính sách phát triển", "is_true": false, "exp": "Tư liệu nêu rõ các nước cộng hòa Xô viết “chưa có sự thống nhất về các chính sách phát triển kinh tế, văn hóa, giáo dục,...”."}, {"code": "d", "text": "Năm 1922, kinh tế nước Nga phát triển là do thực hiện chính sách Kinh tế mới do lê – nin đề xướng", "is_true": true, "exp": "Kinh tế công nghiệp nước Nga tương đối phát triển vào năm 1922 là nhờ thực hiện Chính sách Kinh tế mới (NEP) do Lê-nin đề xướng."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-Đ (Bẫy đảo ngược từ trong đề: phát triển KHÔNG đồng đều → a Sai; CHƯA thống nhất → c Sai)."}, {"id": 137, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Sức mạnh và vai trò lịch sử của Nhà nước Liên Xô", "passage": ["“Liên Xô, nhà nước chuyên chính vô sản đầu tiên, đã tỏ ra có sức mạnh phi thường. Ngay từ khi mới thành lập, Liên Xô chẳng những đập tan được bọn phản cách mạng trong nước, mà còn đánh thắng cuộc can thiệp vũ trang của 14 nước đế quốc, chưa đầy 30 năm sau lại đánh thắng hoàn toàn bọn phát xít Đức – Ý – Nhật, chẳng những bảo vệ được Nhà nước Xô viết mình mà còn góp phần to lớn giải phóng nhiều nước khác, cứu cả loài người khỏi ách nô lệ của chủ nghĩa phát xít”", "(Sách giáo khoa Lịch sử 11, Bộ Cánh diều, tr.22)"], "table": null, "statements": [{"code": "a", "text": "Liên Xô là một trong những nhà nước chuyên chính vô sản đầu tiên trên thế giới", "is_true": false, "exp": "Liên Xô là nhà nước chuyên chính vô sản *đầu tiên* trên thế giới, không phải “một trong những” nhà nước đầu tiên."}, {"code": "b", "text": "Nhà nước Liên Xô bắt đầu tỏ ra có sức mạnh phi thường từ sau khi đánh bại phát xít", "is_true": false, "exp": "Ngay từ khi mới thành lập (1917–1920), Liên Xô đã tỏ ra có sức mạnh phi thường khi đánh bại phản cách mạng và 14 nước đế quốc."}, {"code": "c", "text": "Việc Liên Xô đánh thắng phát xít đã tạo điều kiện cho nhiều nước khác đứng lên tự giải phóng", "is_true": true, "exp": "Thắng lợi của Liên Xô trước phát xít Đức – Ý – Nhật đã góp phần giải phóng nhiều nước và cứu loài người khỏi ách phát xít."}, {"code": "d", "text": "Đoạn trích đã tóm tắt quá trình thành lập Liên bang cộng hòa xã hội chủ nghĩa Xô viết", "is_true": false, "exp": "Đoạn trích ca ngợi sức mạnh, vai trò lịch sử của Liên Xô trong bảo vệ Tổ quốc và đánh bại phát xít, không tóm tắt quá trình thành lập."}], "pattern_tip": "Chuỗi Đ/S: S-S-Đ-S (Chỉ c Đúng. Bẫy: 'đầu tiên' chứ không phải 'một trong những'; mạnh ngay từ 1917–1920; không tóm tắt quá trình thành lập)."}, {"id": 138, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Chủ nghĩa xã hội từ năm 1991 đến nay", "passage": ["“ Từ năm 1991, sau sự sụp đổ của chế độ xã hội chủ nghĩa ở các nước Đông Âu và sự tan rã của Liên bang Cộng hòa xã hội chủ nghĩa Xô viết, chủ nghĩa xã hội không còn là một hệ thống thế giới. Tuy vậy, công cuộc xây dựng chủ nghĩa xã hội ở một số nước như Trung Quốc, Việt Nam, Lào, Cu – ba…vẫn tiếp tục được duy trì và đẩy mạnh”", "(Sách giáo khoa Lịch sử 11, bộ Cánh diều, tr. 26)"], "table": null, "statements": [{"code": "a", "text": "Từ năm 1991 đến nay, hệ thống xã hội chủ nghĩa trên thế giới không còn tồn tại nữa", "is_true": true, "exp": "Từ năm 1991, sau khi Đông Âu sụp đổ và Liên Xô tan rã, chủ nghĩa xã hội không còn tồn tại với tư cách một hệ thống thế giới."}, {"code": "b", "text": "Năm 1991, chế độ xã hội chủ nghĩa ở Liên Xô và các nước Đông Âu bị sụp đổ", "is_true": true, "exp": "Đến năm 1991, chế độ xã hội chủ nghĩa ở Liên Xô và các nước Đông Âu hoàn toàn sụp đổ."}, {"code": "c", "text": "Hiện nay, một số quốc gia trên thế giới như Trung Quốc, Việt Nam, Lào, Campuchia vẫn kiên định con đường xã hội chủ nghĩa", "is_true": false, "exp": "Campuchia không đi theo con đường xã hội chủ nghĩa (các nước kiên định CNXH hiện nay gồm Trung Quốc, Việt Nam, Lào, Cu-ba...)."}, {"code": "d", "text": "Sự sụp đổ của hệ thống xã hội chủ nghĩa ở Liên Xô và Đông Âu cho thấy những hạn chế, sai lầm trong học thuyết Mác – Lênin", "is_true": false, "exp": "Đó chỉ là sự sụp đổ của một mô hình CNXH cụ thể còn nhiều hạn chế và sai lầm trong thực tiễn cải tổ, không phải sai lầm của học thuyết Mác – Lênin."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-S (c Sai vì Campuchia không đi theo CNXH; d Sai vì là sai lầm của mô hình/cải tổ, không phải học thuyết Mác–Lênin)."}, {"id": 139, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Nhận định của nhà kinh tế học Vát-xi-li Lê-ôn-ti-ép về kinh tế Liên Xô thập niên 1980", "passage": ["“Nhận định của nhà kinh tế học người Mĩ gốc Nga (đạt giải Nô – ben kinh tế năm 1973) Vát – xi – li Lê – ôn – ti – ép: Kinh tế Liên Xô vào thập niên 1980 như “một con thuyền không thể đón gió” và dự báo nước này phải có những cải cách kịp thời. Ông cũng chỉ trích hệ thống tài chính Mĩ vào thời điểm đó – vốn không bị chính phủ kiểm soát, cho rằng kinh tế Mĩ như “con thuyền ra khơi mà không có bản đồ và la bàn”. Ông tin rằng cả hai hệ thống kinh tế Liên Xô và Mĩ đều cần cải cách. Đối với Liên Xô lúc đó đáng lẽ phải thực hiện bước quá độ từ kinh tế tập trung sang kinh tế thị trường một cách từ từ, dưới sự giám sát của chính quyền. Tuy nhiên, trên thực tế, hệ thống kinh tế Liên Xô đã bị đốt cháy thành tro và hệ thống thị trường ở Nga về sau đã phải xây dựng lại từ đầu”", "(Sách giáo viên Lịch sử 11, Bộ Kết nối tri thức với cuộc sống, tr. 73 – 74)"], "table": null, "statements": [{"code": "a", "text": "Đoạn trích phản ánh nguyên nhân khách quan dẫn đến sự sụp đổ của chế độ xã hội chủ nghĩa ở Liên Xô", "is_true": false, "exp": "Đoạn trích phản ánh nguyên nhân *chủ quan* (mô hình kinh tế tập trung trì trệ và sai lầm trong quá trình cải cách)."}, {"code": "b", "text": "Kinh tế Liên Xô vào thập niên 1980 phát triển mạnh mẽ, trong khi hệ thống tài chính Mĩ lại đang khủng hoảng", "is_true": false, "exp": "Kinh tế Liên Xô thập niên 1980 lâm vào trì trệ (“như một con thuyền không thể đón gió”), không phải phát triển mạnh mẽ."}, {"code": "c", "text": "Nếu Liên Xô không tiến hành cải cách thì chắc chắn kinh tế Liên Xô sẽ không bị “đốt cháy thành tro” và Liên Xô sẽ không bị sụp đổ", "is_true": false, "exp": "Tác giả khẳng định Liên Xô *phải có những cải cách kịp thời* (nếu không cải cách thì nền kinh tế vẫn tiếp tục bế tắc, khủng hoảng)."}, {"code": "d", "text": "Theo tác giả, vào thập niên 1980, Liên Xô cần chuyển đổi từ nền kinh tế tập trung bao cấp sang kinh tế thị trường một cách nhanh chóng, ồ ạt", "is_true": false, "exp": "Tác giả cho rằng Liên Xô đáng lẽ phải chuyển đổi “một cách từ từ, dưới sự giám sát của chính quyền”, không phải nhanh chóng, ồ ạt."}], "pattern_tip": "Chuỗi Đ/S: S-S-S-S (Cả 4 ý đều SAI! Nhớ đặc biệt Câu 139: Chủ quan, trì trệ, phải cải cách, và chuyển đổi TỪ TỪ)."}, {"id": 140, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Đường lối cải cách, mở cửa của Trung Quốc (1978 – 1987)", "passage": ["“Hội nghị Trung ương 3 (khóa XI) của Ban Chấp hành Trung ương Đảng Cộng sản Trung Quốc (12/1978) đã quyết định thực hiện cải cách, mở cửa, xây dựng hiện đại hóa xã hội chủ nghĩa. Đường lối này được nâng lên thành đường lối chung tại Đại hội XII (1982) và Đại hội XIII (1987) của Đảng Cộng sản Trung Quốc: lấy phát triển kinh tế làm trung tâm, tiến hành cải cách, mở cửa, chuyển nền kinh tế kế hoạch hóa tập trung sang nền kinh tế thị trường xã hội chủ nghĩa linh hoạt hơn nhằm hiện đại hóa và xây dựng chủ nghĩa xã hội đặc sắc Trung Quốc, với mục tiêu biến Trung Quốc thành quốc gia giàu mạnh, dân chủ và văn minh”", "(Sách giáo khoa Lịch sử 11, bộ Cánh diều, tr. 27)"], "table": null, "statements": [{"code": "a", "text": "Tại Đại hội XIII (1987), Ban Chấp hành Trung ương Đảng Cộng sản Trung Quốc đã quyết định cải cách, mở cửa đất nước", "is_true": false, "exp": "Quyết định cải cách, mở cửa được đề ra tại Hội nghị Trung ương 3 khóa XI (12/1978); Đại hội XIII (1987) nâng lên thành đường lối chung."}, {"code": "b", "text": "Công cuộc cải cách, mở cửa của Trung Quốc nhằm mục tiêu cuối cùng là chuyển đổi cách thức hoạt động của nền kinh tế theo hướng hiện đại", "is_true": false, "exp": "Mục tiêu cuối cùng là biến Trung Quốc thành quốc gia giàu mạnh, dân chủ và văn minh (chuyển đổi kinh tế là nội dung/biện pháp)."}, {"code": "c", "text": "Nội dung đường lối cải cách – mở cửa ở Trung Quốc được xây dựng và hoàn thiện trong khoảng thời gian từ 1978 đến 1987", "is_true": true, "exp": "Đường lối được đề ra từ tháng 12/1978, sau đó tiếp tục phát triển và hoàn thiện tại Đại hội XII (1982) và Đại hội XIII (1987)."}, {"code": "d", "text": "Trong nội dung đường lối cải cách, mở cửa, Trung Quốc xác định sẽ xây dựng một mô hình xã hội chủ nghĩa mang màu sắc riêng của đất nước mình", "is_true": true, "exp": "Trung Quốc xác định mục tiêu xây dựng “chủ nghĩa xã hội đặc sắc Trung Quốc” phù hợp với đặc điểm riêng của đất nước."}], "pattern_tip": "Chuỗi Đ/S: S-S-Đ-Đ (a Sai vì quyết định từ 12/1978, không phải 1987; b Sai vì mục tiêu cuối cùng là giàu mạnh, dân chủ, văn minh)."}, {"id": 141, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Thành tựu phát triển đường sắt cao tốc của Trung Quốc", "passage": ["“Năm 2020, 75% thành phố của Trung Quốc với dân số 500 nghìn người trở lên có đường sắt cao tốc. Trong khi đó, ở Tây Ban Nha, quốc gia có mạng lưới đường sắt tốc độ cao lớn nhất châu Âu và đứng thứ 2 toàn cầu chỉ có hơn 3 nghìn km đường sắt chuyên dụng đáp ứng tàu tốc độ 250km/h. Ở Vương quốc Anh chỉ có 107km, trong khi ở Mĩ chỉ có 1 tuyến đường sắt gần như đủ tiêu chuẩn cho tàu cao tốc. Đến cuối năm 2021, tổng chièu dài đường sắt của Trung Quốc đã lên đến 150 nghìn km, bao gồm 40 nhìn km đường sắt cao tốc. Đường sắt cao tốc Trung Quốc hiện chiếm 66,3% tổng chiều dài đường sắt cao tốc trên toàn thế giới”", "(Theo Tạp chí Giao thông vận tải, Trung Quốc đã trở thành cường quốc đường sắt cao tốc như thế nào?)"], "table": null, "statements": [{"code": "a", "text": "Hiện nay, Trung Quốc là quốc gia có mạng lưới đường sắt cao tốc phát triển nhất thế giới", "is_true": true, "exp": "Trung Quốc có 40 nghìn km đường sắt cao tốc (chiếm 66,3% toàn thế giới), đứng đầu và bỏ xa các nước khác."}, {"code": "b", "text": "Tổng chiều dài đường sắt cao tốc của Trung Quốc nhiều hơn tổng chiều dài đường sắt cao tốc của Tây Ban Nha, Anh, Mĩ cộng lại", "is_true": true, "exp": "Riêng Trung Quốc đã chiếm 66,3% tổng chiều dài thế giới nên chắc chắn lớn hơn tổng của Tây Ban Nha, Anh và Mĩ cộng lại."}, {"code": "c", "text": "Đoạn trích phản ánh một trong những thành tựu nổi bật về khoa học – kĩ thuật và phát triển cơ sở hạ tầng của Trung Quốc hiện nay", "is_true": true, "exp": "Mạng lưới đường sắt cao tốc đồ sộ phản ánh thành tựu nổi bật về khoa học – kĩ thuật và phát triển cơ sở hạ tầng của Trung Quốc."}, {"code": "d", "text": "Năm 2020, toàn bộ các thành phố của Trung Quốc đều có hệ thống đường sắt cao tốc bao phủ", "is_true": false, "exp": "Năm 2020, mới có 75% số thành phố từ 500 nghìn dân trở lên có đường sắt cao tốc, không phải toàn bộ các thành phố."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-Đ-S (Chỉ d Sai vì đề ghi 75% thành phố ≥500 nghìn dân, không phải 'toàn bộ')."}, {"id": 142, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Thành tựu giáo dục trong công cuộc xây dựng chủ nghĩa xã hội ở Cu-ba", "passage": ["“Mỗi trẻ em sinh ra ở Cu – ba, khi lên 5 tuổi, đều có quyền bắt đầu những năm tháng đi học hoàn toàn miễn phí. Học xong mẫu giáo, các em sẽ được chuyển sang học tại một trường tiểu học. Phổ cập giáo dục áp dụng với mọi trẻ em từ 6 tuổi tới hết cấp hai cơ bản (thường là 15 tuổi). Giáo dục, gồm cả giáo dục đại học đều miễn phí với mọi công dân Cu – ba, không phân biệt giàu nghèo hay thành phần xã hội. Ngày nay, chế độ giáo dục bắt buộc ở Cu – ba là từ mẫu giáo đến lớp 9.… Cu – ba đứng số 1 thế giới về tỉ lệ đầu tư ngân sách cho giáo dục, chiếm tới 13% GDP. Với số lượng đi kèm chất lượng đào tạo hiện nay, UNESCO xếp Cu – ba là nước có hệ thống giáo dục tốt nhất khu vực Mĩ Ltinh, bất chấp việc Cu – ba là một trong những quốc gia kém phát triển nhất khu vực”.", "(Theo Tạp chí Mặt trận, Cu – ba và hệ thống phúc lợi xã hội thuộc top đầu thế giới, phát hành ngày 10/8/2018)"], "table": null, "statements": [{"code": "a", "text": "Hệ thống giáo dục miễn phí luôn là ưu tiên hàng đầu của Cu – ba, thể hiện tính ưu việt của chủ nghĩa xã hội", "is_true": true, "exp": "Cu-ba miễn phí giáo dục toàn diện từ mẫu giáo đến đại học và đầu tư 13% GDP (cao nhất thế giới), thể hiện tính ưu việt của CNXH."}, {"code": "b", "text": "Cu – ba thực hiện chính sách giáo dục bắt buộc đối với mọi trẻ em đến hết cấp hai cơ bản", "is_true": true, "exp": "Cu-ba áp dụng chế độ giáo dục bắt buộc từ mẫu giáo đến lớp 9 (hết cấp hai cơ bản)."}, {"code": "c", "text": "Do có nền kinh tế phát triển hàng đầu khu vực Mĩ Latinh nên Cu – ba có điều kiện tốt nhất đầu tư cho giáo dục", "is_true": false, "exp": "Tư liệu nêu rõ Cu-ba đạt thành tựu giáo dục hàng đầu “bất chấp việc Cu-ba là một trong những quốc gia kém phát triển nhất khu vực”."}, {"code": "d", "text": "Giáo dục Cu – ba được cộng đồng quốc tế đánh giá cao về chất lượng đào tạo", "is_true": true, "exp": "UNESCO xếp Cu-ba là quốc gia có hệ thống giáo dục tốt nhất khu vực Mĩ Latinh."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-S-Đ (Chỉ c Sai vì đề ghi Cuba là 'một trong những quốc gia kém phát triển nhất khu vực')."}, {"id": 143, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Quá trình phát triển của chủ nghĩa xã hội ở Đông Âu (1945 – thập niên 1980)", "passage": ["“Từ năm 1945 đến năm 1949, các nước Đông Âu tiến hành cải cách ruộng đất, xóa bỏ chế độ chiếm hữu ruộng đất của địa chủ, quốc hữu hóa các xí nghiệp của tư bản, ban hành các quyền tự do dân chủ", "Từ năm 1950 đến nửa đầu thập niên 1970, công cuộc xây dựng chủ nghĩa xã hội ở Đông Âu nhận được sự giúp đỡ của Liên Xô đã đạt được nhiều tiến bộ: công nghiệp hóa, điện khí hóa, phát triển nông nghiệp,…", "Nửa sau thập niên 1970 và trong thập niên 1980, các nước Đông Âu lâm vào suy thoái, khủng hoảng kinh tế - xã hội trầm trọng”", "(Sách giáo khoa Lịch sử 11, bộ Chân trời sáng tạo, tr. 22)"], "table": null, "statements": [{"code": "a", "text": "Quá trình phát triển của chủ nghĩa xã hội ở Đông Âu từ sau chiến tranh thế giới thứ hai đến hết thập niên 1980 chia thành 3 giai đoạn khác nhau", "is_true": true, "exp": "Đoạn tư liệu chia thành 3 giai đoạn rõ rệt: 1945–1949; 1950–nửa đầu thập niên 1970; nửa sau thập niên 1970–thập niên 1980."}, {"code": "b", "text": "Một trong những nhiệm vụ trọng tâm của các nước Đông Âu từ 1945 – 1949 là xây dựng chủ nghĩa xã hội", "is_true": false, "exp": "Giai đoạn 1945–1949 thực hiện các nhiệm vụ cách mạng dân chủ nhân dân (cải cách ruộng đất, quốc hữu hóa...); từ năm 1950 mới xây dựng CNXH."}, {"code": "c", "text": "Công cuộc xây dựng chủ nghĩa xã hội ở các nước Đông Âu đạt được nhiều thành tựu chủ yếu nhờ tinh thần tự lực tự cường, không có sự giúp đỡ từ bên ngoài", "is_true": false, "exp": "Công cuộc xây dựng CNXH ở Đông Âu đạt tiến bộ có phần quan trọng nhờ “nhận được sự giúp đỡ của Liên Xô”."}, {"code": "d", "text": "Nền kinh tế - xã hội các nước Đông Âu bắt đầu có dấu hiệu suy thoái, khủng hoảng từ thập niên 1980", "is_true": false, "exp": "Kinh tế – xã hội các nước Đông Âu bắt đầu lâm vào suy thoái, khủng hoảng từ *nửa sau thập niên 1970*, không phải đợi đến thập niên 1980."}], "pattern_tip": "Chuỗi Đ/S: Đ-S-S-S (Chỉ a Đúng 3 giai đoạn. Bẫy: 45–49 là CM dân chủ nhân dân; có sự giúp đỡ Liên Xô; suy thoái từ nửa sau thập niên 1970)."}, {"id": 144, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Sự mở rộng của chủ nghĩa xã hội sau Chiến tranh thế giới thứ hai", "passage": ["“Thắng lợi của Liên Xô và các nước Đồng minh (Anh – Pháp – Mĩ) cùng lực lượng dân chủ thế giới chống phát xít trong chiến tranh thế giới thứ hai đã tạo điều kiện cho phong trào giải phóng dân tộc bùng nổ mạnh mẽ, dẫn đến sự ra đời nhiều nước xã hội chủ nghĩa ở châu Á và ở Cu – ba (khu vực Mĩ Latinh)", "(Sách giáo khoa Lịch sử 11, bộ Chân trời sáng tạo, tr. 22)"], "table": null, "statements": [{"code": "a", "text": "Sau chiến tranh thế giới thứ hai, hệ thống xã hội chủ nghĩa mở rộng sang châu Á và khu vực Mĩ Latinh", "is_true": true, "exp": "Sau Chiến tranh thế giới thứ hai, nhiều nước xã hội chủ nghĩa ra đời ở châu Á và Cu-ba (Mĩ Latinh), mở rộng hệ thống XHCN."}, {"code": "b", "text": "Hiện nay, Cu – ba là quốc gia duy nhất ở khu vực Mĩ Latinh đi theo con đường xã hội chủ nghĩa", "is_true": true, "exp": "Hiện nay, Cu-ba là quốc gia duy nhất ở khu vực Mĩ Latinh kiên định đi theo con đường xã hội chủ nghĩa."}, {"code": "c", "text": "Lực lượng phát xít bị đánh bại trong chiến tranh thế giới hai tạo điều kiện thuận lợi cho sự ra đời của nhiều nước xã hội chủ nghĩa", "is_true": true, "exp": "Thắng lợi của Liên Xô và phe Đồng minh chống phát xít tạo điều kiện thuận lợi cho phong trào giải phóng dân tộc và sự ra đời các nước XHCN."}, {"code": "d", "text": "Nguyên nhân quyết định sự phát triển của phong trào giải phóng dân tộc sau chiến tranh thế giới thứ hai là do thắng lợi phe Đồng minh trong cuộc chiến chống phát xít", "is_true": false, "exp": "Thắng lợi của phe Đồng minh chỉ là điều kiện khách quan thuận lợi; nhân tố quyết định là nỗ lực đấu tranh của nhân dân các nước."}], "pattern_tip": "Chuỗi Đ/S: Đ-Đ-Đ-S (Chỉ d Sai: thắng lợi phe Đồng minh chỉ là điều kiện khách quan thuận lợi, không phải 'nguyên nhân quyết định')."}, {"id": 145, "theme": 5, "header": "Đọc đoạn tư liệu sau đây:", "topic_title": "Thành tựu kinh tế của Trung Quốc trong công cuộc cải cách, mở cửa", "passage": ["“…tổng sản phẩm trong nước (GDP) đã tăng từ 367,9 tỉ nhân dân tệ (1978) lên hơn 114 nghìn tỉ nhân dân tệ (2021). Bình quân tăng trưởng hàng năm là khoảng 9,5% (1980 – 2017), vượt xa mức trung bình thế giới là 2,9%. Quy mô GDP của Trung Quốc từ vị trí thứ tám thế giới (những năm 80 của thế kỉ XX), vươn lên vị trí thứ hai thế giới (từ năm 2010)”", "(Sách giáo khoa Lịch sử 11, bộ Kết nối tri thức với cuộc sống, tr. 27)"], "table": null, "statements": [{"code": "a", "text": "Đoạn trích phản ánh thành tựu của Trung Quốc trên lĩnh vực kinh tế, khoa học – kĩ thuật từ khi tiến hành cải cách – mở cửa", "is_true": false, "exp": "Đoạn trích chỉ phản ánh thành tựu về *kinh tế* (GDP, tốc độ tăng trưởng), không đề cập lĩnh vực khoa học – kĩ thuật."}, {"code": "b", "text": "Một trong những thành tựu trong công cuộc cải cách – mở cửa ở Trung Quốc là duy trì được tốc độ tăng trưởng kinh tế cao trong nhiều năm", "is_true": true, "exp": "Tốc độ tăng trưởng GDP bình quân đạt 9,5%/năm liên tục trong giai đoạn dài 1980–2017, vượt xa mức trung bình thế giới."}, {"code": "c", "text": "Tốc độ tăng trưởng kinh tế của Trung Quốc giai đoạn 1980 – 2017 cao hơn 4 lần so với mức trung bình chung của thế giới", "is_true": false, "exp": "9,5% so với 2,9% là cao hơn khoảng 3,28 lần, không phải cao hơn 4 lần."}, {"code": "d", "text": "Từ khi tiến hành cải cách, mở cửa (1978) đến nay, Trung Quốc, quy mô GDP của Trung Quốc luôn duy trì vị trí thứ hai trên thế giới.", "is_true": false, "exp": "Những năm 80 của thế kỉ XX, quy mô GDP Trung Quốc đứng thứ 8 thế giới; từ năm 2010 mới vươn lên vị trí thứ 2 thế giới."}], "pattern_tip": "Chuỗi Đ/S: S-Đ-S-S (Chỉ b Đúng. Bẫy: không nhắc KH-KT; 9,5/2,9 ≈ 3,28 lần < 4 lần; từ 2010 mới đứng thứ 2, thập niên 80 đứng thứ 8)."}]};

const STORAGE_KEY = 'dau_truong_ls11_hk1_v1';

const BOSS_META = {
  all: { name: 'Đại Đế Lịch Sử (121 Câu)', avatar: '🐉' },
  1:   { name: 'Bạo Chúa Phong Kiến Âu – Mĩ', avatar: '👑' },
  2:   { name: 'Trùm Độc Quyền Tư Bản', avatar: '🏭' },
  3:   { name: 'Thủ Lĩnh Thành Trì Xô Viết', avatar: '⭐' },
  4:   { name: 'Chiến Thần Thế Kỉ XX', avatar: '🌏' }
};

/* ---------- PERSISTENT USER STATE ---------- */
const user = {
  mastered: {},   // { qid: true }
  weak: {},       // { qid: true }
  xp: 0,
  bestStreak: 0,
  soundOn: true,
  lightMode: false
};

/* ---------- RUNTIME SESSION STATE ---------- */
const session = {
  mode: null,          // 'boss' | 'speed' | 'judge' | 'revenge'
  theme: 'all',
  // Part I queue items: { q, isRetry }
  p1Queue: [],
  p1InitialCount: 0,
  p1Cursor: 0,
  p1Answered: false,
  p1FirstTryCorrect: 0,
  p1AttemptedUnique: {},
  p1WrongIds: {},
  p1Combo: 0,
  p1MaxCombo: 0,
  p1Score: 0,
  p1XpEarned: 0,
  // Speed mode timer & lifelines
  timerId: null,
  timeLeft: 12.0,
  timerFrozen: false,
  lifelines: { f5050: 2, hint: 3, freeze: 2 },
  // Part II (Judge)
  p2List: [],
  p2Index: 0,
  p2Answers: {}      // { 'qid_code': true/false }
};

/* ---------- WEB AUDIO SYNTHESIZER ---------- */
let audioCtx = null;
function playTone(type) {
  if (!user.soundOn) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const beep = (freq, start, dur, wave = 'sine', gainVal = 0.14) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(gainVal, now + start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur);
    };

    if (type === 'correct') {
      beep(523.25, 0, 0.11, 'triangle', 0.15);
      beep(659.25, 0.08, 0.16, 'triangle', 0.15);
    } else if (type === 'combo') {
      beep(523.25, 0, 0.09, 'triangle', 0.15);
      beep(659.25, 0.07, 0.09, 'triangle', 0.15);
      beep(783.99, 0.14, 0.2, 'triangle', 0.17);
    } else if (type === 'wrong') {
      beep(210, 0, 0.15, 'sawtooth', 0.12);
      beep(155, 0.12, 0.2, 'sawtooth', 0.12);
    } else if (type === 'victory') {
      beep(523.25, 0, 0.12, 'triangle', 0.15);
      beep(659.25, 0.11, 0.12, 'triangle', 0.15);
      beep(783.99, 0.22, 0.12, 'triangle', 0.15);
      beep(1046.5, 0.34, 0.32, 'triangle', 0.18);
    } else if (type === 'click') {
      beep(420, 0, 0.05, 'sine', 0.06);
    }
  } catch (e) {
    // Ignore audio errors on restricted devices
  }
}

/* ---------- STORAGE & HELPERS ---------- */
function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.mastered) user.mastered = saved.mastered;
    if (saved.weak) user.weak = saved.weak;
    if (typeof saved.xp === 'number') user.xp = saved.xp;
    if (typeof saved.bestStreak === 'number') user.bestStreak = saved.bestStreak;
    if (typeof saved.soundOn === 'boolean') user.soundOn = saved.soundOn;
    if (typeof saved.lightMode === 'boolean') user.lightMode = saved.lightMode;
  } catch (e) {}
}

function saveUser() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (e) {}
  updateHud();
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightKeyword(stem, kw, enabled) {
  if (!enabled || !kw) return esc(stem);
  const idx = stem.toLowerCase().indexOf(kw.toLowerCase());
  if (idx === -1) return esc(stem);
  return (
    esc(stem.slice(0, idx)) +
    '<span class="kw-hl">' + esc(stem.slice(idx, idx + kw.length)) + '</span>' +
    esc(stem.slice(idx + kw.length))
  );
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function getLevel(xp) {
  return Math.floor(xp / 150) + 1;
}

/* ---------- HUD & SCREEN SWITCHING ---------- */
function showScreen(id) {
  stopSpeedTimer();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateHud() {
  const mCount = Object.keys(user.mastered).length;
  const wCount = Object.keys(user.weak).length;
  const pct = Math.round((mCount / 145) * 100);

  document.getElementById('hudLevel').textContent = 'Lv.' + getLevel(user.xp);
  document.getElementById('hudXp').textContent = user.xp + ' XP';
  document.getElementById('hudMastered').textContent = `${mCount}/145`;
  document.getElementById('hudWeak').textContent = wCount;
  document.getElementById('globalProgressFill').style.width = pct + '%';

  document.getElementById('lobbyMasteredPct').textContent = pct + '%';
  document.getElementById('lobbyBestStreak').textContent = user.bestStreak;
  document.getElementById('revengeCountLabel').textContent =
    wCount > 0 ? `🎯 Đang chờ: ${wCount} câu sai` : `🎯 Đang chờ: ${145 - mCount} câu chưa thuộc`;

  document.getElementById('btnToggleSound').textContent = user.soundOn ? '🔊' : '🔇';
  document.getElementById('btnToggleTheme').textContent = user.lightMode ? '🌙' : '☀️';
  document.body.classList.toggle('light', user.lightMode);
}

/* ---------- START MODES ---------- */
function getPart1Pool(themeVal) {
  if (themeVal === 'all') return [...DATA.part1];
  const tid = Number(themeVal);
  return DATA.part1.filter(q => q.theme === tid);
}

function startMode(mode, customSingleQid = null) {
  playTone('click');
  const themeVal = document.getElementById('lobbyThemeSelect').value;
  session.mode = mode;
  session.theme = themeVal;

  if (mode === 'judge') {
    session.p2List = [...DATA.part2];
    session.p2Index = 0;
    if (customSingleQid) {
      const idx = session.p2List.findIndex(q => q.id === customSingleQid);
      if (idx !== -1) session.p2Index = idx;
    }
    session.p2Answers = {};
    initP2JumpSelect();
    showScreen('screenGameP2');
    renderP2();
    return;
  }

  if (mode === 'revenge') {
    const weakIds = Object.keys(user.weak).map(Number);
    let p1Weak = DATA.part1.filter(q => weakIds.includes(q.id));
    let p2Weak = DATA.part2.filter(q => weakIds.includes(q.id));

    if (p1Weak.length === 0 && p2Weak.length > 0) {
      session.mode = 'judge';
      session.p2List = p2Weak;
      session.p2Index = 0;
      session.p2Answers = {};
      initP2JumpSelect();
      showScreen('screenGameP2');
      renderP2();
      showToast(`🔥 Phục thù ${p2Weak.length} câu Phần II còn hay nhầm!`);
      return;
    }

    if (p1Weak.length === 0 && p2Weak.length === 0) {
      // Fall back to unmastered Part I questions
      p1Weak = DATA.part1.filter(q => !user.mastered[q.id]);
      if (p1Weak.length === 0) {
        const p2Unm = DATA.part2.filter(q => !user.mastered[q.id]);
        if (p2Unm.length > 0) {
          session.mode = 'judge';
          session.p2List = p2Unm;
          session.p2Index = 0;
          session.p2Answers = {};
          initP2JumpSelect();
          showScreen('screenGameP2');
          renderP2();
          showToast(`🔥 Luyện ${p2Unm.length} câu Phần II chưa thuộc!`);
          return;
        }
        showToast('🎉 Bạn đã thuộc 100% cả 145 câu! Hãy thử Phản Xạ 12 Giây nhé!');
        return;
      }
      showToast(`🔥 Không có câu sai — chuyển sang cày ${p1Weak.length} câu chưa thuộc!`);
    }
    initP1Session('revenge', p1Weak.map(q => ({ q, isRetry: Boolean(user.weak[q.id]) })));
    return;
  }

  // Boss or Speed mode (Part I)
  let pool = getPart1Pool(themeVal);
  if (customSingleQid) {
    const target = DATA.part1.find(q => q.id === customSingleQid);
    if (target) {
      const rest = pool.filter(q => q.id !== customSingleQid);
      pool = [target, ...rest];
    }
  } else if (mode === 'speed') {
    pool = shuffle(pool);
  }

  initP1Session(mode, pool.map(q => ({ q, isRetry: false })));
}

function initP1Session(mode, queueItems) {
  session.mode = mode;
  session.p1Queue = queueItems;
  session.p1InitialCount = queueItems.length;
  session.p1Cursor = 0;
  session.p1Answered = false;
  session.p1FirstTryCorrect = 0;
  session.p1AttemptedUnique = {};
  session.p1WrongIds = {};
  session.p1Combo = 0;
  session.p1MaxCombo = 0;
  session.p1Score = 0;
  session.p1XpEarned = 0;
  session.lifelines = { f5050: 2, hint: 3, freeze: 2 };

  const titleMap = {
    boss: '👹 Đấu Boss Chuyên Đề',
    speed: '⚡ Phản Xạ 12 Giây',
    revenge: '🔥 Đấu Trường Phục Thù'
  };
  document.getElementById('p1ModeTitle').textContent = titleMap[mode] || 'Đấu Trường';
  document.getElementById('bossPanel').classList.toggle('hidden', mode !== 'boss');
  document.getElementById('speedPanel').classList.toggle('hidden', mode !== 'speed');

  if (mode === 'boss') {
    const meta = BOSS_META[session.theme] || BOSS_META.all;
    document.getElementById('bossAvatar').textContent = meta.avatar;
    document.getElementById('bossName').textContent = meta.name;
    updateBossHp();
  }

  showScreen('screenGameP1');
  renderP1Question();
}

function updateBossHp(triggerHitAnim = false) {
  const remaining = Math.max(0, session.p1Queue.length - session.p1Cursor);
  const total = Math.max(1, session.p1Queue.length);
  const pct = Math.round((remaining / total) * 100);
  document.getElementById('bossHpFill').style.width = pct + '%';
  document.getElementById('bossHpText').textContent = `HP: ${remaining} / ${total}`;
  document.getElementById('bossSub').textContent =
    remaining > 0 ? `Còn ${remaining} câu nữa để hạ gục Boss` : '💥 Boss đã bị hạ gục!';

  if (triggerHitAnim) {
    const panel = document.getElementById('bossPanel');
    panel.classList.remove('hit');
    void panel.offsetWidth;
    panel.classList.add('hit');
  }
}

/* ---------- SPEED TIMER & LIFELINES ---------- */
function stopSpeedTimer() {
  if (session.timerId) {
    clearInterval(session.timerId);
    session.timerId = null;
  }
}

function startSpeedTimer() {
  stopSpeedTimer();
  session.timeLeft = 12.0;
  session.timerFrozen = false;
  updateSpeedUi();

  session.timerId = setInterval(() => {
    if (session.timerFrozen || session.p1Answered) return;
    session.timeLeft = Math.max(0, +(session.timeLeft - 0.1).toFixed(1));
    updateSpeedUi();
    if (session.timeLeft <= 0) {
      stopSpeedTimer();
      handleP1Answer(null, true);
    }
  }, 100);
}

function updateSpeedUi() {
  const fill = document.getElementById('speedTimerFill');
  const txt = document.getElementById('speedTimerText');
  const pct = (session.timeLeft / 12.0) * 100;
  fill.style.width = pct + '%';
  fill.classList.toggle('danger', session.timeLeft <= 4 && !session.timerFrozen);
  fill.classList.toggle('frozen', session.timerFrozen);
  txt.textContent = session.timerFrozen ? `❄️ ${session.timeLeft.toFixed(1)}s` : `${session.timeLeft.toFixed(1)}s`;

  document.getElementById('cnt5050').textContent = session.lifelines.f5050;
  document.getElementById('cntHint').textContent = session.lifelines.hint;
  document.getElementById('cntFreeze').textContent = session.lifelines.freeze;
  document.getElementById('btnLife5050').disabled = session.lifelines.f5050 <= 0 || session.p1Answered;
  document.getElementById('btnLifeHint').disabled = session.lifelines.hint <= 0 || session.p1Answered;
  document.getElementById('btnLifeFreeze').disabled = session.lifelines.freeze <= 0 || session.timerFrozen || session.p1Answered;
}

/* ---------- RENDER PART I QUESTION ---------- */
function renderP1Question() {
  if (session.p1Cursor >= session.p1Queue.length) {
    finishP1Session();
    return;
  }

  const item = session.p1Queue[session.p1Cursor];
  const q = item.q;
  session.p1Answered = false;

  document.getElementById('p1Qid').textContent = `Câu ${q.id}`;
  document.getElementById('p1RetryBadge').classList.toggle('hidden', !item.isRetry);
  document.getElementById('p1Counter').textContent = `${session.p1Cursor + 1} / ${session.p1Queue.length}`;

  document.getElementById('p1Combo').textContent = `🔥 Combo x${session.p1Combo}`;
  document.getElementById('p1Score').textContent = `⭐ ${session.p1Score}`;

  const kwOn = document.getElementById('chkShowKw').checked;
  document.getElementById('p1Stem').innerHTML = highlightKeyword(q.stem, q.kw, kwOn);

  const hintBanner = document.getElementById('p1HintBanner');
  hintBanner.classList.add('hidden');
  hintBanner.textContent = '';

  const fb = document.getElementById('p1Feedback');
  fb.classList.add('hidden');
  fb.classList.remove('ok', 'err');

  const optsWrap = document.getElementById('p1Options');
  optsWrap.innerHTML = ['A', 'B', 'C', 'D'].map(L => `
    <button class="opt-btn" data-letter="${L}">
      <span class="opt-key">${L}</span>
      <span>${esc(q.options[L])}</span>
    </button>
  `).join('');

  optsWrap.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => handleP1Answer(btn.dataset.letter, false));
  });

  if (session.mode === 'boss') updateBossHp(false);
  if (session.mode === 'speed') startSpeedTimer();
}

function handleP1Answer(chosenLetter, isTimeout) {
  if (session.p1Answered) return;
  session.p1Answered = true;
  stopSpeedTimer();

  const item = session.p1Queue[session.p1Cursor];
  const q = item.q;
  const isCorrect = !isTimeout && chosenLetter === q.ans;
  const isFirstAttempt = !session.p1AttemptedUnique[q.id];
  session.p1AttemptedUnique[q.id] = true;

  // Reveal option states
  const btns = document.querySelectorAll('#p1Options .opt-btn');
  btns.forEach(btn => {
    btn.disabled = true;
    const L = btn.dataset.letter;
    if (L === q.ans) btn.classList.add('correct');
    else if (L === chosenLetter) btn.classList.add('wrong');
  });

  // Always highlight keyword after answering so user remembers the hook
  document.getElementById('p1Stem').innerHTML = highlightKeyword(q.stem, q.kw, true);

  const fb = document.getElementById('p1Feedback');
  const fbTitle = document.getElementById('p1FeedbackTitle');
  const fbTip = document.getElementById('p1FeedbackTip');

  if (isCorrect) {
    session.p1Combo += 1;
    if (session.p1Combo > session.p1MaxCombo) session.p1MaxCombo = session.p1Combo;
    if (session.p1Combo > user.bestStreak) user.bestStreak = session.p1Combo;
    if (isFirstAttempt) session.p1FirstTryCorrect += 1;

    const bonus = session.mode === 'speed' ? Math.round(session.timeLeft * 5) : 0;
    const gainScore = 100 + session.p1Combo * 15 + bonus;
    const gainXp = 10 + Math.min(20, session.p1Combo * 2);
    session.p1Score += gainScore;
    session.p1XpEarned += gainXp;
    user.xp += gainXp;

    user.mastered[q.id] = true;
    delete user.weak[q.id];
    saveUser();

    playTone(session.p1Combo >= 3 ? 'combo' : 'correct');

    fb.classList.add('ok');
    fbTitle.textContent = session.p1Combo >= 3
      ? `🔥 CHÍNH XÁC! Combo x${session.p1Combo} (+${gainScore} điểm • +${gainXp} XP)`
      : `✅ CHÍNH XÁC! Đáp án ${q.ans} (+${gainScore} điểm • +${gainXp} XP)`;
    fbTip.innerHTML = `<strong>💡 Mẹo nhớ:</strong> ${esc(q.tip)}`;

    const comboEl = document.getElementById('p1Combo');
    comboEl.textContent = `🔥 Combo x${session.p1Combo}`;
    comboEl.classList.remove('pop');
    void comboEl.offsetWidth;
    comboEl.classList.add('pop');
    document.getElementById('p1Score').textContent = `⭐ ${session.p1Score}`;

    if (session.mode === 'boss') {
      // Temporarily advance boss HP visually
      const remaining = Math.max(0, session.p1Queue.length - (session.p1Cursor + 1));
      const total = Math.max(1, session.p1Queue.length);
      document.getElementById('bossHpFill').style.width = Math.round((remaining / total) * 100) + '%';
      document.getElementById('bossHpText').textContent = `HP: ${remaining} / ${total}`;
      const panel = document.getElementById('bossPanel');
      panel.classList.remove('hit');
      void panel.offsetWidth;
      panel.classList.add('hit');
    }
  } else {
    session.p1Combo = 0;
    session.p1WrongIds[q.id] = true;
    user.weak[q.id] = true;
    delete user.mastered[q.id];
    saveUser();

    playTone('wrong');

    // Spaced repetition: re-insert missed question 3 turns later in Boss & Revenge modes
    let retryNote = '';
    if (session.mode === 'boss' || session.mode === 'revenge') {
      const insertPos = Math.min(session.p1Queue.length, session.p1Cursor + 4);
      session.p1Queue.splice(insertPos, 0, { q, isRetry: true });
      retryNote = ' • Hệ thống đã tự nhét lại câu này sau 3 lượt để bạn ghi nhớ!';
    }

    fb.classList.add('err');
    fbTitle.textContent = isTimeout
      ? `⏱️ HẾT GIỜ! Đáp án đúng là ${q.ans}. ${q.options[q.ans]}`
      : `❌ CHƯA ĐÚNG! Đáp án đúng là ${q.ans}. ${q.options[q.ans]}`;
    fbTip.innerHTML = `<strong>💡 Khóa trí nhớ ngay:</strong> ${esc(q.tip)}${retryNote}`;
    document.getElementById('p1Combo').textContent = '🔥 Combo x0';
  }

  if (session.mode === 'speed') updateSpeedUi();
  fb.classList.remove('hidden');
}

function nextP1Question() {
  if (!session.p1Answered) return;
  playTone('click');
  session.p1Cursor += 1;
  renderP1Question();
}

function finishP1Session() {
  stopSpeedTimer();
  playTone('victory');

  const totalUnique = Object.keys(session.p1AttemptedUnique).length || 1;
  const acc = Math.round((session.p1FirstTryCorrect / totalUnique) * 100);
  const wrongCount = Object.keys(session.p1WrongIds).length;

  document.getElementById('sumIcon').textContent = acc >= 85 ? '🏆' : '🎯';
  document.getElementById('sumTitle').textContent =
    session.mode === 'boss' ? 'ĐÃ HẠ GỤC BOSS THÀNH CÔNG!' : 'HOÀN THÀNH LƯỢT ĐẤU!';
  document.getElementById('sumSubtitle').textContent =
    wrongCount > 0
      ? `Bạn đạt ${acc}% ở lượt đầu. Còn ${wrongCount} câu từng nhầm đã được lưu sẵn vào Đấu Trường Phục Thù.`
      : 'Tuyệt đối chính xác 100%! Bạn đã làm chủ hoàn toàn bộ câu hỏi này.';

  document.getElementById('sumCorrect').textContent = `${session.p1FirstTryCorrect}/${totalUnique}`;
  document.getElementById('sumAccuracy').textContent = acc + '%';
  document.getElementById('sumMaxCombo').textContent = 'x' + session.p1MaxCombo;
  document.getElementById('sumXpEarned').textContent = '+' + session.p1XpEarned;

  document.getElementById('btnSumRevenge').classList.toggle('hidden', Object.keys(user.weak).length === 0);
  showScreen('screenSummary');
}

/* ---------- PART II: JUDGE TRUE / FALSE ---------- */
function initP2JumpSelect() {
  const sel = document.getElementById('p2JumpSelect');
  sel.innerHTML = session.p2List.map((q, idx) =>
    `<option value="${idx}">Câu ${q.id}${user.mastered[q.id] ? ' ✅' : (user.weak[q.id] ? ' 🔁' : '')}</option>`
  ).join('');
  sel.value = String(session.p2Index);
}

function renderP2Table132(tbl) {
  return `
    <table class="arena-table">
      <thead>
        <tr>
          <th rowspan="2">Đế quốc</th>
          <th colspan="2">Chính quốc</th>
          <th colspan="2">Thuộc địa</th>
          <th colspan="2">Tổng cộng</th>
        </tr>
        <tr>
          <th>Diện tích<br>(triệu km²)</th>
          <th>Dân số<br>(triệu người)</th>
          <th>Diện tích<br>(triệu km²)</th>
          <th>Dân số<br>(triệu người)</th>
          <th>Diện tích<br>(triệu km²)</th>
          <th>Dân số<br>(triệu người)</th>
        </tr>
      </thead>
      <tbody>
        ${tbl.slice(2).map(row => `
          <tr>
            ${row.map((cell, i) => `<td${i === 0 ? ' style="font-weight:800;"' : ''}>${esc(cell)}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>`;
}

function renderP2() {
  const q = session.p2List[session.p2Index];
  if (!q) return;

  document.getElementById('p2JumpSelect').value = String(session.p2Index);
  document.getElementById('p2ProgressPill').textContent = `${session.p2Index + 1} / ${session.p2List.length}`;
  document.getElementById('p2Qid').textContent = `Câu ${q.id}`;
  document.getElementById('p2TopicTitle').textContent = q.topic_title;
  document.getElementById('p2Header').textContent = q.header;

  const passEl = document.getElementById('p2Passage');
  if (q.passage && q.passage.length > 0) {
    passEl.textContent = q.passage.join('\n');
    passEl.classList.remove('hidden');
  } else {
    passEl.classList.add('hidden');
  }

  const tblWrap = document.getElementById('p2TableWrap');
  if (q.id === 132 && q.table) {
    tblWrap.innerHTML = renderP2Table132(q.table);
    tblWrap.classList.remove('hidden');
  } else {
    tblWrap.classList.add('hidden');
    tblWrap.innerHTML = '';
  }

  const listWrap = document.getElementById('p2Statements');
  listWrap.innerHTML = q.statements.map(s => {
    const key = `${q.id}_${s.code}`;
    const picked = session.p2Answers[key];
    const answered = picked !== undefined;
    const isRight = answered && picked === s.is_true;

    let itemCls = '';
    let trueCls = '';
    let falseCls = '';
    if (answered) {
      itemCls = isRight ? 'done-ok' : 'done-err';
      if (picked === true) trueCls = isRight ? 'picked-ok' : 'picked-err';
      if (picked === false) falseCls = isRight ? 'picked-ok' : 'picked-err';
      if (!isRight) {
        if (s.is_true) trueCls = 'picked-ok';
        else falseCls = 'picked-ok';
      }
    }

    const verdictHtml = answered
      ? `<span class="verdict-tag ${s.is_true ? 't' : 'f'}">${s.is_true ? 'ĐÚNG' : 'SAI'}</span>`
      : '';

    return `
      <div class="tf-item ${itemCls}">
        <div class="tf-row-top">
          <div class="tf-stmt"><strong>${esc(s.code)}.</strong> ${esc(s.text)}</div>
          <div class="tf-btns">
            <button class="tf-btn ${trueCls}" data-code="${s.code}" data-val="true" ${answered ? 'disabled' : ''}>Đúng</button>
            <button class="tf-btn ${falseCls}" data-code="${s.code}" data-val="false" ${answered ? 'disabled' : ''}>Sai</button>
          </div>
        </div>
        <div class="tf-explain ${answered ? '' : 'hidden'}">
          ${verdictHtml}<strong>Giải thích:</strong> ${esc(s.exp)}
        </div>
      </div>`;
  }).join('');

  listWrap.querySelectorAll('.tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      handleP2Answer(q, btn.dataset.code, btn.dataset.val === 'true');
    });
  });

  const allDone = q.statements.every(s => session.p2Answers[`${q.id}_${s.code}`] !== undefined);
  const patBox = document.getElementById('p2PatternBox');
  patBox.classList.toggle('hidden', !allDone);
  if (allDone) {
    document.getElementById('p2PatternTip').textContent = q.pattern_tip;
  }

  document.getElementById('btnPrevP2').disabled = session.p2Index === 0;
  document.getElementById('btnNextP2').textContent =
    session.p2Index === session.p2List.length - 1 ? 'Hoàn thành Phần II 🏆' : 'Câu tiếp theo →';
}

function handleP2Answer(q, code, val) {
  const key = `${q.id}_${code}`;
  if (session.p2Answers[key] !== undefined) return;
  session.p2Answers[key] = val;

  const st = q.statements.find(s => s.code === code);
  if (st && st.is_true === val) {
    playTone('correct');
    user.xp += 5;
  } else {
    playTone('wrong');
    user.weak[q.id] = true;
    delete user.mastered[q.id];
  }

  // Check if entire Part II question is completed with 100% accuracy
  const allAnswered = q.statements.every(s => session.p2Answers[`${q.id}_${s.code}`] !== undefined);
  if (allAnswered) {
    const allRight = q.statements.every(s => session.p2Answers[`${q.id}_${s.code}`] === s.is_true);
    if (allRight) {
      user.mastered[q.id] = true;
      delete user.weak[q.id];
      user.xp += 15;
      playTone('combo');
      showToast(`✅ Hoàn hảo Câu ${q.id}! (+15 XP)`);
    } else {
      user.weak[q.id] = true;
      delete user.mastered[q.id];
      showToast(`🔁 Câu ${q.id} có ý sai — đã lưu vào Đấu Trường Phục Thù!`);
    }
  }

  saveUser();
  initP2JumpSelect();
  renderP2();
}

function revealAllP2Current() {
  const q = session.p2List[session.p2Index];
  if (!q) return;
  q.statements.forEach(s => {
    const key = `${q.id}_${s.code}`;
    if (session.p2Answers[key] === undefined) {
      session.p2Answers[key] = s.is_true;
    }
  });
  playTone('click');
  renderP2();
}

/* ---------- MASTERY MAP MODAL ---------- */
function openMapModal() {
  playTone('click');
  const mCount = Object.keys(user.mastered).length;
  const wCount = Object.keys(user.weak).length;
  const uCount = Math.max(0, 145 - mCount - wCount);
  document.getElementById('mapCountM').textContent = mCount;
  document.getElementById('mapCountW').textContent = wCount;
  document.getElementById('mapCountU').textContent = uCount;

  const buildCells = (start, end) => {
    let out = '';
    for (let i = start; i <= end; i++) {
      const cls = user.mastered[i] ? 'm' : (user.weak[i] ? 'w' : '');
      out += `<button class="map-cell ${cls}" data-qid="${i}">${i}</button>`;
    }
    return out;
  };

  document.getElementById('mapGridP1').innerHTML = buildCells(1, 121);
  document.getElementById('mapGridP2').innerHTML = buildCells(122, 145);

  document.querySelectorAll('#modalMap .map-cell').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = Number(btn.dataset.qid);
      closeModal('modalMap');
      if (qid <= 121) {
        document.getElementById('lobbyThemeSelect').value = 'all';
        startMode('boss', qid);
      } else {
        startMode('judge', qid);
      }
    });
  });

  document.getElementById('modalMap').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

/* ---------- EVENT BINDINGS ---------- */
function bindEvents() {
  // Lobby mode buttons
  document.querySelectorAll('[data-start]').forEach(btn => {
    btn.addEventListener('click', () => startMode(btn.dataset.start));
  });

  // HUD controls
  document.getElementById('btnHome').addEventListener('click', () => {
    playTone('click');
    showScreen('screenLobby');
  });
  document.getElementById('btnOpenMap').addEventListener('click', openMapModal);
  document.getElementById('btnQuickRevenge').addEventListener('click', () => startMode('revenge'));
  document.getElementById('btnOpenCheat').addEventListener('click', () => {
    playTone('click');
    document.getElementById('modalCheat').classList.remove('hidden');
  });

  document.getElementById('btnToggleSound').addEventListener('click', () => {
    user.soundOn = !user.soundOn;
    saveUser();
    if (user.soundOn) playTone('click');
    showToast(user.soundOn ? '🔊 Đã bật âm thanh' : '🔇 Đã tắt âm thanh');
  });

  document.getElementById('btnToggleTheme').addEventListener('click', () => {
    user.lightMode = !user.lightMode;
    saveUser();
    playTone('click');
  });

  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (!confirm('Xóa toàn bộ XP, chuỗi Combo và trạng thái đã thuộc của 145 câu để học lại từ đầu?')) return;
    user.mastered = {};
    user.weak = {};
    user.xp = 0;
    user.bestStreak = 0;
    saveUser();
    showToast('🗑️ Đã đặt lại toàn bộ tiến độ!');
  });

  // Part I controls
  document.getElementById('btnExitP1').addEventListener('click', () => {
    playTone('click');
    showScreen('screenLobby');
  });
  document.getElementById('btnNextP1').addEventListener('click', nextP1Question);
  document.getElementById('chkShowKw').addEventListener('change', () => {
    const item = session.p1Queue[session.p1Cursor];
    if (!item) return;
    const kwOn = document.getElementById('chkShowKw').checked || session.p1Answered;
    document.getElementById('p1Stem').innerHTML = highlightKeyword(item.q.stem, item.q.kw, kwOn);
  });

  document.getElementById('btnMarkWeakP1').addEventListener('click', () => {
    const item = session.p1Queue[session.p1Cursor];
    if (!item) return;
    user.weak[item.q.id] = true;
    delete user.mastered[item.q.id];
    saveUser();
    showToast(`🔁 Đã đưa Câu ${item.q.id} vào danh sách Phục thù!`);
  });

  // Speed Lifelines
  document.getElementById('btnLife5050').addEventListener('click', () => {
    if (session.lifelines.f5050 <= 0 || session.p1Answered) return;
    const q = session.p1Queue[session.p1Cursor].q;
    const wrongs = ['A', 'B', 'C', 'D'].filter(L => L !== q.ans);
    const toElim = shuffle(wrongs).slice(0, 2);
    toElim.forEach(L => {
      const btn = document.querySelector(`#p1Options .opt-btn[data-letter="${L}"]`);
      if (btn) btn.classList.add('eliminated');
    });
    session.lifelines.f5050 -= 1;
    updateSpeedUi();
    playTone('click');
    showToast('✂️ Đã loại bỏ 2 phương án nhiễu!');
  });

  document.getElementById('btnLifeHint').addEventListener('click', () => {
    if (session.lifelines.hint <= 0 || session.p1Answered) return;
    const q = session.p1Queue[session.p1Cursor].q;
    document.getElementById('p1Stem').innerHTML = highlightKeyword(q.stem, q.kw, true);
    const banner = document.getElementById('p1HintBanner');
    banner.innerHTML = `💡 <strong>Từ khóa kích hoạt:</strong> "${esc(q.kw)}" — <em>Gợi ý: ${esc(q.tip.slice(0, 88))}...</em>`;
    banner.classList.remove('hidden');
    session.lifelines.hint -= 1;
    updateSpeedUi();
    playTone('click');
  });

  document.getElementById('btnLifeFreeze').addEventListener('click', () => {
    if (session.lifelines.freeze <= 0 || session.timerFrozen || session.p1Answered) return;
    session.timerFrozen = true;
    session.lifelines.freeze -= 1;
    updateSpeedUi();
    playTone('click');
    showToast('❄️ Đã đóng băng đồng hồ cho câu này!');
  });

  // Part II controls
  document.getElementById('btnExitP2').addEventListener('click', () => {
    playTone('click');
    showScreen('screenLobby');
  });
  document.getElementById('p2JumpSelect').addEventListener('change', e => {
    session.p2Index = Number(e.target.value);
    renderP2();
  });
  document.getElementById('btnRevealAllP2').addEventListener('click', revealAllP2Current);
  document.getElementById('btnPrevP2').addEventListener('click', () => {
    if (session.p2Index > 0) {
      playTone('click');
      session.p2Index -= 1;
      renderP2();
    }
  });
  document.getElementById('btnNextP2').addEventListener('click', () => {
    playTone('click');
    if (session.p2Index < session.p2List.length - 1) {
      session.p2Index += 1;
      renderP2();
    } else {
      playTone('victory');
      showToast('🏆 Bạn đã đi hết lượt Phần II Đúng – Sai!');
      showScreen('screenLobby');
    }
  });
  document.getElementById('btnMarkWeakP2').addEventListener('click', () => {
    const q = session.p2List[session.p2Index];
    if (!q) return;
    user.weak[q.id] = true;
    delete user.mastered[q.id];
    saveUser();
    initP2JumpSelect();
    showToast(`🔁 Đã lưu Câu ${q.id} vào Đấu Trường Phục Thù!`);
  });
  document.getElementById('btnMarkMasterP2').addEventListener('click', () => {
    const q = session.p2List[session.p2Index];
    if (!q) return;
    user.mastered[q.id] = true;
    delete user.weak[q.id];
    saveUser();
    initP2JumpSelect();
    playTone('correct');
    showToast(`✅ Đã đánh dấu thuộc Câu ${q.id}!`);
  });

  // Summary buttons
  document.getElementById('btnSumHome').addEventListener('click', () => showScreen('screenLobby'));
  document.getElementById('btnSumReplay').addEventListener('click', () => startMode(session.mode));
  document.getElementById('btnSumRevenge').addEventListener('click', () => startMode('revenge'));

  // Modal close buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', e => {
      if (e.target === bd) bd.classList.add('hidden');
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (!document.getElementById('modalMap').classList.contains('hidden') ||
        !document.getElementById('modalCheat').classList.contains('hidden')) {
      if (e.key === 'Escape') {
        closeModal('modalMap');
        closeModal('modalCheat');
      }
      return;
    }

    if (!document.getElementById('screenGameP1').classList.contains('active')) return;
    const key = e.key.toUpperCase();
    const mapNum = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    const letter = mapNum[key] || (['A', 'B', 'C', 'D'].includes(key) ? key : null);

    if (letter && !session.p1Answered) {
      const btn = document.querySelector(`#p1Options .opt-btn[data-letter="${letter}"]`);
      if (btn && !btn.classList.contains('eliminated')) {
        handleP1Answer(letter, false);
      }
    } else if ((e.key === 'Enter' || e.key === ' ') && session.p1Answered) {
      e.preventDefault();
      nextP1Question();
    }
  });
}

/* ---------- INIT ---------- */
loadUser();
bindEvents();
updateHud();
