export interface TimelineEvent {
  id: string;
  year: string;
  numericYear: number;
  exactDate?: string;
  title: string;
  period:
    | 'van-minh-co-trung'
    | 'vietnam-1858-1945'
    | 'khang-chien-phap-1945-1954'
    | 'khang-chien-my-1954-1975'
    | 'doi-moi-1975-nay'
    | 'the-gioi-hien-dai';
  periodLabel: string;
  gradeLevel: '10' | '11' | '12' | 'all';
  summary: string;
  quickSummary: string[];
  context: string;
  keyPoints: string[];
  significance: string;
  examTips: string;
  textbookRef: string;
  imageSource: string;
  imageUrl: string;
  imageCaption: string;
  keyFigures: string[];
  tags: string[];
  relatedQuizId?: string;
  relatedResourceId?: string;
}

export const PERIOD_FILTERS = [
  { id: 'all', label: 'Tất cả phân kỳ' },
  { id: 'van-minh-co-trung', label: 'Văn minh & Khối 10' },
  { id: 'vietnam-1858-1945', label: 'Việt Nam 1858 – 1945' },
  { id: 'khang-chien-phap-1945-1954', label: 'Kháng chiến chống Pháp' },
  { id: 'khang-chien-my-1954-1975', label: 'Kháng chiến chống Mỹ' },
  { id: 'doi-moi-1975-nay', label: 'Đổi mới 1975 – Nay' },
  { id: 'the-gioi-hien-dai', label: 'Thế giới Hiện đại' },
] as const;

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'van-minh-dai-viet-10',
    year: 'Thế kỷ X–XIX',
    numericYear: 1010,
    exactDate: '938 – 1858',
    title: 'Văn Minh Đại Việt: Nền Tảng Độc Lập & Bản Sắc Dân Tộc',
    period: 'van-minh-co-trung',
    periodLabel: 'Văn minh Đại Việt',
    gradeLevel: '10',
    summary:
      'Quá trình hình thành và phát triển rực rỡ của nền văn minh Đại Việt qua các triều đại Ngô, Đinh, Tiền Lê, Lý, Trần, Lê sơ trên nền tảng độc lập tự chủ và kinh tế nông nghiệp.',
    quickSummary: [
      'Cơ sở hình thành: kế thừa văn minh Văn Lang – Âu Lạc và tiếp thu có chọn lọc văn hóa Ấn Độ, Trung Hoa.',
      'Thành tựu nổi bật: Văn Miếu – Quốc Tử Giám, bộ luật Hồng Đức, chữ Nôm và nghệ thuật kiến trúc Hoàng Thành.',
      'Ý nghĩa: khẳng định sức sống mãnh liệt, tạo nền tảng tư tưởng yêu nước chống ngoại xâm qua nhiều thế kỷ.'
    ],
    context:
      'Sau chiến thắng Bạch Đằng năm 938 mở ra kỷ nguyên độc lập lâu dài, các triều đại phong kiến Việt Nam từng bước xây dựng nhà nước quân chủ trung ương tập quyền vững mạnh.',
    keyPoints: [
      'Năm 1010: Vua Lý Thái Tổ dời đô về Thăng Long, mở đầu thời kỳ phát triển rực rỡ của quốc gia Đại Việt.',
      'Năm 1070 & 1075: Xây dựng Văn Miếu, mở Quốc Tử Giám và khoa thi đầu tiên tuyển chọn hiền tài.',
      'Phát triển chữ Nôm, văn học yêu nước ("Nam quốc sơn hà", "Bình Ngô đại cáo") và hệ thống đê điều bảo vệ nông nghiệp.',
      'Ban hành các bộ luật tiến bộ như Hình thư (thời Lý) và Quốc triều hình luật / Luật Hồng Đức (thời Lê sơ).'
    ],
    significance:
      'Đặt nền móng vững chắc cho bản sắc văn hóa Việt Nam thống nhất trong đa dạng, hun đúc truyền thống hiếu học và tinh thần quật cường bảo vệ chủ quyền.',
    examTips:
      'Trọng tâm Khối 10: Phân biệt cơ sở nội sinh (Văn Lang – Âu Lạc) với yếu tố tiếp biến bên ngoài (Phật giáo, Nho giáo); vai trò của Luật Hồng Đức.',
    textbookRef: 'SGK Lịch sử 10 (GDPT 2018) · Chủ đề Văn minh trên đất nước Việt Nam',
    imageSource: 'Trung tâm Lưu trữ & Bảo tồn Di sản Thăng Long',
    imageUrl: '/images/cot-co-ha-noi.jpg',
    imageCaption: 'Di sản kinh đô Thăng Long – Hà Nội, biểu tượng trường tồn của nền văn minh Đại Việt.',
    keyFigures: ['Ngô Quyền', 'Lý Công Uẩn', 'Trần Hưng Đạo', 'Nguyễn Trãi', 'Lê Thánh Tông'],
    tags: ['Văn minh Đại Việt', 'Thăng Long', 'Quốc Tử Giám', 'Lịch sử 10'],
    relatedQuizId: 'quiz-van-minh-10',
    relatedResourceId: 'res-de-cuong-lop-10'
  },
  {
    id: 'cach-mang-cong-nghiep-10',
    year: 'TK XVIII–XXI',
    numericYear: 1760,
    exactDate: 'Từ 1760 đến Nay',
    title: 'Các Cuộc Cách Mạng Công Nghiệp Trong Lịch Sử Nhân Loại',
    period: 'van-minh-co-trung',
    periodLabel: 'Lịch sử Thế giới',
    gradeLevel: '10',
    summary:
      'Bốn cuộc cách mạng công nghiệp từ máy hơi nước, điện khí hóa, công nghệ thông tin đến trí tuệ nhân tạo đã làm biến đổi sâu sắc phương thức sản xuất và đời sống xã hội toàn cầu.',
    quickSummary: [
      'CMCN lần 1 (Anh, TK XVIII): cơ khí hóa với máy hơi nước James Watt.',
      'CMCN lần 2 (TK XIX–XX): điện khí hóa, động cơ đốt trong, dây chuyền sản xuất hàng loạt.',
      'CMCN lần 3 & 4 (TK XX–XXI): máy tính, Internet, tự động hóa, AI và dữ liệu lớn.'
    ],
    context:
      'Từ giữa thế kỷ XVIII, nhu cầu mở rộng sản xuất hàng hóa tại nước Anh đã thúc đẩy làn sóng phát minh kỹ thuật thay thế lao động thủ công bằng máy móc.',
    keyPoints: [
      'CMCN lần 1: Phát minh máy kéo sợi Jenny, máy hơi nước (1784) tạo nên bước nhảy vọt trong công nghiệp dệt, giao thông (tàu hỏa, tàu thủy).',
      'CMCN lần 2: Khám phá điện năng, thép, dầu mỏ và dây chuyền lắp ráp ô tô mở rộng quy mô sản xuất toàn cầu.',
      'CMCN lần 3: Bùng nổ từ thập niên 1970 với chất bán dẫn, máy tính cá nhân và mạng Internet kết nối toàn cầu.',
      'CMCN lần 4: Đang diễn ra với AI, vạn vật kết nối (IoT), điện toán đám mây và công nghệ sinh học.'
    ],
    significance:
      'Thúc đẩy năng suất lao động tăng vọt, hình thành nền văn minh công nghiệp – tri thức hiện đại, đồng thời đặt ra yêu cầu thích ứng kỹ năng số cho thế hệ trẻ.',
    examTips:
      'Phân biệt đúng thành tựu đặc trưng của 4 cuộc CMCN (Hơi nước -> Điện & Dây chuyền -> Máy tính & Internet -> AI & Số hóa).',
    textbookRef: 'SGK Lịch sử 10 (GDPT 2018) · Chủ đề Các cuộc Cách mạng công nghiệp',
    imageSource: 'Tư liệu giảng dạy lịch sử thế giới (Minh họa tổng quan)',
    imageUrl: '/images/hoi-nghi-ianta.jpg',
    imageCaption: 'Tiến trình phát triển công nghiệp và trật tự kinh tế toàn cầu qua các thời kỳ hiện đại.',
    keyFigures: ['James Watt', 'Thomas Edison', 'Henry Ford', 'Tim Berners-Lee'],
    tags: ['Cách mạng công nghiệp', 'Kỹ thuật số', 'Toàn cầu hóa', 'Lịch sử 10'],
    relatedQuizId: 'quiz-van-minh-10',
    relatedResourceId: 'res-de-cuong-lop-10'
  },
  {
    id: 'can-vuong-chong-phap-1858',
    year: '1858–1896',
    numericYear: 1858,
    exactDate: '01/09/1858 – 1896',
    title: 'Kháng Chiến Chống Thực Dân Pháp & Phong Trào Cần Vương Cuối Thế Kỷ XIX',
    period: 'vietnam-1858-1945',
    periodLabel: 'Việt Nam 1858 – 1945',
    gradeLevel: '11',
    summary:
      'Cuộc chiến đấu kiên cường của quân dân Việt Nam từ buổi đầu Pháp nổ súng xâm lược Đà Nẵng (1858) đến cao trào khởi nghĩa vũ trang theo ngọn cờ Cần Vương và khởi nghĩa Yên Thế.',
    quickSummary: [
      'Ngày 1/9/1858: Liên quân Pháp – Tây Ban Nha nổ súng tại Đà Nẵng, mở đầu cuộc xâm lược Việt Nam.',
      'Triều đình Huế từng bước nhân nhượng qua các hiệp ước 1862, 1874, 1883, 1884 (Patenôtre).',
      'Phong trào Cần Vương (1885–1896) và khởi nghĩa nông dân Yên Thế thể hiện tinh thần bất khuất của nhân dân.'
    ],
    context:
      'Giữa thế kỷ XIX, chế độ phong kiến nhà Nguyễn suy yếu, trong khi chủ nghĩa tư bản phương Tây ráo riết mở rộng thuộc địa tại Đông Nam Á.',
    keyPoints: [
      '1858–1867: Nhân dân Nam Kỳ cùng các sĩ phu như Trương Định, Nguyễn Trung Trực kiên quyết kháng chiến.',
      '1873 & 1882: Hai lần Pháp đánh ra Bắc Kỳ, quân dân ta lập chiến công Cầu Giấy vang dội.',
      'Tháng 7/1885: Tôn Thất Thuyết nhân danh vua Hàm Nghi ra Chiếu Cần Vương, dấy lên các cuộc khởi nghĩa Ba Đình, Bãi Sậy, Hương Khê.',
      '1884–1913: Khởi nghĩa nông dân Yên Thế do Hoàng Hoa Thám lãnh đạo chiến đấu bền bỉ gần 30 năm.'
    ],
    significance:
      'Khẳng định ý chí bảo vệ độc lập dân tộc không khoan nhượng; đồng thời chứng tỏ ngọn cờ phong kiến không còn đủ sức giải quyết nhiệm vụ giải phóng dân tộc.',
    examTips:
      'Lưu ý Khối 11: Phân biệt 2 giai đoạn của Cần Vương (1885–1888 có vua Hàm Nghi; 1888–1896 do văn thân sĩ phu lãnh đạo tiêu biểu là Hương Khê) và tính chất khác biệt của Yên Thế.',
    textbookRef: 'SGK Lịch sử 11 (GDPT 2018) · Chủ đề Chiến tranh bảo vệ Tổ quốc & Kháng chiến chống Pháp',
    imageSource: 'Tư liệu Di tích & Lịch sử Hà Nội',
    imageUrl: '/images/cot-co-ha-noi.jpg',
    imageCaption: 'Cột cờ Hà Nội – chứng nhân lịch sử của thành Hà Nội trong những năm chống thực dân Pháp cuối thế kỷ XIX.',
    keyFigures: ['Trương Định', 'Nguyễn Trung Trực', 'Tôn Thất Thuyết', 'Phan Đình Phùng', 'Hoàng Hoa Thám'],
    tags: ['Chống Pháp 1858', 'Cần Vương', 'Yên Thế', 'Lịch sử 11'],
    relatedQuizId: 'quiz-can-dai-11',
    relatedResourceId: 'res-de-cuong-lop-11'
  },
  {
    id: 'nguyen-tat-thanh-1911',
    year: '1911',
    numericYear: 1911,
    exactDate: '05/06/1911',
    title: 'Người Thanh Niên Nguyễn Tất Thành Ra Đi Tìm Đường Cứu Nước',
    period: 'vietnam-1858-1945',
    periodLabel: 'Việt Nam 1858 – 1945',
    gradeLevel: '11',
    summary:
      'Từ Bến cảng Nhà Rồng, Nguyễn Tất Thành quyết định sang phương Tây tìm con đường cứu nước mới đúng đắn cho dân tộc Việt Nam.',
    quickSummary: [
      'Ngày 5/6/1911: Rời bến Nhà Rồng trên tàu Amiral Latouche-Tréville với tên gọi Văn Ba.',
      'Khác biệt hướng đi: Khảo sát trực tiếp tại các nước tư bản phương Tây thay vì cầu viện phương Đông.',
      'Tháng 7/1920: Đọc Luận cương của Lênin, tìm thấy con đường Cách mạng vô sản giải phóng dân tộc.'
    ],
    context:
      'Các phong trào yêu nước theo khuynh hướng phong kiến và dân chủ tư sản đầu thế kỷ XX lần lượt thất bại, cách mạng Việt Nam khủng hoảng sâu sắc về đường lối.',
    keyPoints: [
      'Ngày 5/6/1911, Nguyễn Tất Thành bắt đầu hành trình bôn ba qua nhiều châu lục.',
      'Khác với các bậc tiền bối sang Nhật Bản, Trung Quốc, Người chọn sang phương Tây tìm hiểu nguồn gốc tự do, bình đẳng, bác ái.',
      'Nhận thức chân lý: Ở đâu bọn đế quốc thực dân cũng tàn bạo, ở đâu người lao động cùng khổ cũng là bạn bè.',
      'Tháng 7/1920: Đọc Sơ thảo lần thứ nhất Luận cương của Lênin, xác định con đường cách mạng vô sản.'
    ],
    significance:
      'Mở đầu quá trình chuẩn bị toàn diện về tư tưởng, chính trị và tổ chức cho sự ra đời của Đảng Cộng sản Việt Nam năm 1930.',
    examTips:
      'Điểm khác biệt cốt lõi giữa Nguyễn Tất Thành với Phan Bội Châu, Phan Châu Trinh là hướng đi và phương pháp tiếp cận chân lý cứu nước.',
    textbookRef: 'SGK Lịch sử 11 & 12 (GDPT 2018) · Chủ đề Hành trình tìm đường cứu nước',
    imageSource: 'Bảo tàng Hồ Chí Minh / Lưu trữ Quốc gia',
    imageUrl: '/images/ho-chi-minh.jpg',
    imageCaption: 'Chân dung Chủ tịch Hồ Chí Minh – Người mở đường giải phóng dân tộc Việt Nam thế kỷ XX.',
    keyFigures: ['Nguyễn Tất Thành (Chủ tịch Hồ Chí Minh)', 'V.I. Lênin'],
    tags: ['Bến Nhà Rồng', 'Tìm đường cứu nước', '1911', 'Lịch sử 11'],
    relatedQuizId: 'quiz-can-dai-11',
    relatedResourceId: 'res-de-cuong-lop-11'
  },
  {
    id: 'cach-mang-thang-muoi-1917',
    year: '1917',
    numericYear: 1917,
    exactDate: '07/11/1917 (25/10 lịch Nga)',
    title: 'Cách Mạng Tháng Mười Nga & Sự Ra Đời Nhà Nước XHCN Đầu Tiên',
    period: 'the-gioi-hien-dai',
    periodLabel: 'Thế giới Hiện đại',
    gradeLevel: '11',
    summary:
      'Thắng lợi của Cách mạng Tháng Mười Nga năm 1917 do V.I. Lênin lãnh đạo đã lật đổ chế độ tư sản, khai sinh nhà nước Xô viết và cổ vũ mạnh mẽ phong trào giải phóng dân tộc.',
    quickSummary: [
      'Tháng 2/1917: Cách mạng dân chủ tư sản lật đổ Nga hoàng, tạo cục diện hai chính quyền song song.',
      'Đêm 25/10/1917 (7/11 dương lịch): Khởi nghĩa vũ trang giành thắng lợi tại Petrograd, lập chính quyền Xô viết.',
      'Ảnh hưởng lớn tới phong trào công nhân quốc tế và định hướng con đường cứu nước của Nguyễn Ái Quốc.'
    ],
    context:
      'Tham gia Chiến tranh thế giới thứ nhất khiến nước Nga Sa hoàng lâm vào khủng hoảng kinh tế – xã hội trầm trọng, mâu thuẫn giai cấp lên đến đỉnh điểm.',
    keyPoints: [
      'Tháng 2/1917: Nhân dân và binh lính Nga nổi dậy lật đổ Nga hoàng Nicôlai II.',
      'Tháng 4/1917: Lênin trình bày Luận cương tháng Tư, đề ra mục tiêu chuyển sang cách mạng xã hội chủ nghĩa.',
      'Ngày 25/10/1917: Quân khởi nghĩa đánh chiếm Cung điện Mùa Đông, chính phủ lâm thời sụp đổ.',
      'Thông qua Sắc lệnh Hòa bình và Sắc lệnh Ruộng đất, đáp ứng nguyện vọng cấp thiết của nhân dân.'
    ],
    significance:
      'Mở ra thời đại mới trong lịch sử nhân loại, làm suy yếu chủ nghĩa đế quốc và tiếp thêm nguồn cổ vũ to lớn cho các dân tộc thuộc địa.',
    examTips:
      'Phân biệt tính chất của Cách mạng tháng Hai (cách mạng dân chủ tư sản kiểu mới) và Cách mạng tháng Mười (cách mạng xã hội chủ nghĩa).',
    textbookRef: 'SGK Lịch sử 11 (GDPT 2018) · Chủ đề Cách mạng Tháng Mười Nga & Liên Xô',
    imageSource: 'Tư liệu Lịch sử Thế giới Cận – Hiện đại',
    imageUrl: '/images/quang-truong-ba-dinh.jpg',
    imageCaption: 'Ảnh tư liệu minh họa không gian lịch sử thời kỳ cách mạng và xây dựng chế độ mới.',
    keyFigures: ['V.I. Lênin', 'Đảng Bônsêvích Nga'],
    tags: ['Cách mạng Tháng Mười', '1917', 'Lênin', 'Lịch sử 11'],
    relatedQuizId: 'quiz-can-dai-11',
    relatedResourceId: 'res-de-cuong-lop-11'
  },
  {
    id: 'hoi-nghi-ianta-1945',
    year: '02/1945',
    numericYear: 1945,
    exactDate: '04/02/1945 – 11/02/1945',
    title: 'Hội Nghị Ianta & Trật Tự Hai Cực Sau Chiến Tranh Thế Giới Thứ Hai',
    period: 'the-gioi-hien-dai',
    periodLabel: 'Thế giới Hiện đại',
    gradeLevel: '12',
    summary:
      'Hội nghị giữa ba cường quốc Liên Xô, Mỹ, Anh nhằm phân chia khu vực ảnh hưởng và đặt nền móng cho trật tự thế giới mới cùng tổ chức Liên Hợp Quốc.',
    quickSummary: [
      'Ba nguyên thủ tham dự: Stalin (Liên Xô), Roosevelt (Mỹ) và Churchill (Anh).',
      'Thỏa thuận thành lập Liên Hợp Quốc để duy trì hòa bình, an ninh quốc tế.',
      'Phân chia khu vực đóng quân và phạm vi ảnh hưởng tại châu Âu và châu Á – Thái Bình Dương.'
    ],
    context:
      'Đầu năm 1945, Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc, đặt ra các vấn đề cấp bách về tiêu diệt phát xít và tổ chức lại thế giới sau chiến tranh.',
    keyPoints: [
      'Thống nhất mục tiêu tiêu diệt tận gốc chủ nghĩa phát xít Đức và quân phiệt Nhật Bản.',
      'Thỏa thuận thành lập tổ chức Liên Hợp Quốc nhằm duy trì hòa bình thế giới.',
      'Ở châu Âu: Đông Đức và Đông Âu thuộc vùng ảnh hưởng Liên Xô; Tây Đức và Tây Âu thuộc Mỹ – Anh.',
      'Ở châu Á: Đông Nam Á vẫn thuộc phạm vi ảnh hưởng truyền thống của các nước phương Tây.'
    ],
    significance:
      'Các quyết định của Hội nghị Ianta trở thành khuôn khổ của Trật tự hai cực Ianta chi phối quan hệ quốc tế suốt nửa sau thế kỷ XX.',
    examTips:
      'Lưu ý câu hỏi phân hóa: Quyết định về Đông Nam Á tại Ianta đã tạo điều kiện gián tiếp cho thực dân Pháp quay trở lại xâm lược Đông Dương cuối năm 1945.',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Thế giới trong và sau Chiến tranh lạnh',
    imageSource: 'Lưu trữ Ảnh Lịch sử Quốc tế',
    imageUrl: '/images/hoi-nghi-ianta.jpg',
    imageCaption: 'Ba nguyên thủ Churchill, Roosevelt và Stalin tại Hội nghị Ianta tháng 2/1945.',
    keyFigures: ['J. Stalin', 'F. Roosevelt', 'W. Churchill'],
    tags: ['Hội nghị Ianta', 'Trật tự hai cực', 'Liên Hợp Quốc', 'Lịch sử 12'],
    relatedQuizId: 'quiz-the-gioi-ianta',
    relatedResourceId: 'res-so-do-tu-duy-7-thoi-ky'
  },
  {
    id: 'cach-mang-thang-tam-1945',
    year: '08–09/1945',
    numericYear: 1945,
    exactDate: '14/08/1945 – 02/09/1945',
    title: 'Cách Mạng Tháng Tám & Tuyên Ngôn Độc Lập Khai Sinh Nước VNDCCH',
    period: 'vietnam-1858-1945',
    periodLabel: 'Việt Nam 1858 – 1945',
    gradeLevel: '12',
    summary:
      'Toàn dân tộc chớp thời cơ nghìn năm có một vùng lên tổng khởi nghĩa giành chính quyền, lập nên nước Việt Nam Dân chủ Cộng hòa.',
    quickSummary: [
      'Thời cơ: Nhật đầu hàng Đồng minh (15/8/1945), trước khi quân Đồng minh vào Đông Dương.',
      'Thắng lợi thần tốc trong 15 ngày: Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam sớm nhất; Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8).',
      'Ngày 2/9/1945: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.'
    ],
    context:
      'Tháng 8/1945, phát xít Nhật đầu hàng Đồng minh không điều kiện. Quân Nhật ở Đông Dương rệu rã, chính quyền bù nhìn tê liệt.',
    keyPoints: [
      'Ngày 14–15/8/1945: Hội nghị toàn quốc của Đảng tại Tân Trào phát động Tổng khởi nghĩa.',
      'Ngày 18/8: Bốn tỉnh giành chính quyền sớm nhất là Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam.',
      'Thắng lợi tại Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8); vua Bảo Đại thoái vị (30/8).',
      'Ngày 2/9/1945: Đọc bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.'
    ],
    significance:
      'Chấm dứt hơn 80 năm đô hộ của thực dân và chế độ phong kiến hàng nghìn năm, mở ra kỷ nguyên độc lập, tự do cho dân tộc.',
    examTips:
      'Từ khóa thi THPT: "Thời cơ ngàn năm có một", "4 tỉnh giành chính quyền sớm nhất", "Tính chất dân tộc dân chủ nhân dân".',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Cách mạng tháng Tám năm 1945',
    imageSource: 'Thông tấn xã Việt Nam (TTXVN)',
    imageUrl: '/images/ba-dinh-1945.jpg',
    imageCaption: 'Quảng trường Ba Đình ngày 2/9/1945 – Lễ Tuyên ngôn Độc lập khai sinh nước VNDCCH.',
    keyFigures: ['Chủ tịch Hồ Chí Minh', 'Đồng chí Trường Chinh', 'Đại tướng Võ Nguyên Giáp'],
    tags: ['Cách mạng Tháng Tám', 'Tuyên ngôn Độc lập', 'VNDCCH', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-phap',
    relatedResourceId: 'res-de-cuong-thpt-quoc-gia-2026'
  },
  {
    id: 'dien-bien-phu-1954',
    year: '1954',
    numericYear: 1954,
    exactDate: '13/03/1954 – 07/05/1954',
    title: 'Chiến Thắng Lịch Sử Điện Biên Phủ: "Lừng Lẫy Năm Châu, Chấn Động Địa Cầu"',
    period: 'khang-chien-phap-1945-1954',
    periodLabel: 'Kháng chiến chống Pháp (1945–1954)',
    gradeLevel: '12',
    summary:
      'Trận quyết chiến chiến lược đập tan tập đoàn cứ điểm mạnh nhất Đông Dương của thực dân Pháp, buộc Pháp ký Hiệp định Giơ-ne-vơ lập lại hòa bình.',
    quickSummary: [
      'Chuyển phương châm tác chiến từ "Đánh nhanh thắng nhanh" sang "Đánh chắc tiến chắc".',
      'Diễn biến qua 3 đợt tiến công kéo dài 56 ngày đêm (13/3 – 7/5/1954).',
      'Kết quả: Đập tan Kế hoạch Nava, quyết định thắng lợi tại Hội nghị Giơ-ne-vơ.'
    ],
    context:
      'Cuối năm 1953, tướng Nava tập trung xây dựng Điện Biên Phủ thành tập đoàn cứ điểm gồm 49 cứ điểm, 3 phân khu hòng nghiền nát quân chủ lực Việt Minh.',
    keyPoints: [
      'Đại tướng Võ Nguyên Giáp quyết định chuyển sang phương châm "Đánh chắc tiến chắc".',
      'Đợt 1 (13/3 – 17/3): Tiêu diệt Him Lam, Độc Lập, bức hàng Bản Kéo.',
      'Đợt 2 (30/3 – 26/4): Tiến công các đồi phía Đông (A1, C1, D1), khống chế sân bay Mường Thanh.',
      'Đợt 3 (01/5 – 07/5): Tổng công kích; 17h30 ngày 7/5/1954 cờ Quyết chiến Quyết thắng tung bay trên hầm De Castries.'
    ],
    significance:
      'Giáng đòn quyết định làm sụp đổ chủ nghĩa thực dân cũ, mở đường giải phóng hoàn toàn miền Bắc.',
    examTips:
      'Từ khóa thi THPT: "Trận quyết chiến chiến lược", "Kế hoạch Nava phá sản hoàn toàn", "Điều kiện quyết định ký Hiệp định Giơ-ne-vơ 1954".',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Kháng chiến chống thực dân Pháp (1945–1954)',
    imageSource: 'Bảo tàng Lịch sử Quân sự Việt Nam',
    imageUrl: '/images/dien-bien-phu-1954.jpg',
    imageCaption: 'Cờ Quyết chiến Quyết thắng tung bay trên nóc hầm tướng De Castries chiều 7/5/1954.',
    keyFigures: ['Chủ tịch Hồ Chí Minh', 'Đại tướng Võ Nguyên Giáp', 'Anh hùng Phan Đình Giót', 'Anh hùng Tô Vĩnh Diện'],
    tags: ['Điện Biên Phủ', 'Kế hoạch Nava', 'Hiệp định Giơ-ne-vơ', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-phap',
    relatedResourceId: 'res-slide-khang-chien-phap'
  },
  {
    id: 'dong-khoi-1960',
    year: '1960',
    numericYear: 1960,
    exactDate: '17/01/1960',
    title: 'Phong Trào "Đồng Khởi" Bến Tre: Chuyển Sang Thế Tiến Công',
    period: 'khang-chien-my-1954-1975',
    periodLabel: 'Kháng chiến chống Mỹ (1954–1975)',
    gradeLevel: '12',
    summary:
      'Cao trào nổi dậy đồng loạt tại miền Nam phá tan bộ máy kìm kẹp của chính quyền Ngô Đình Diệm, dẫn tới sự ra đời của Mặt trận Dân tộc Giải phóng miền Nam.',
    quickSummary: [
      'Cơ sở bùng nổ: Nghị quyết 15 BCH Trung ương Đảng (1/1959) xác định dùng bạo lực cách mạng.',
      'Khởi phát ngày 17/1/1960 tại Mỏ Cày (Bến Tre) cùng hình ảnh "Đội quân tóc dài".',
      'Ý nghĩa then chốt: Chuyển cách mạng miền Nam từ giữ gìn lực lượng sang thế tiến công.'
    ],
    context:
      'Mỹ – Diệm ban hành đạo luật 10/59 đàn áp đẫm máu. Hội nghị lần thứ 15 BCH Trung ương Đảng (1/1959) mở đường cho phong trào nổi dậy ở miền Nam.',
    keyPoints: [
      'Ngày 17/1/1960: Khởi phát tại Mỏ Cày (Bến Tre) do đồng chí Nguyễn Thị Định chỉ đạo.',
      'Quần chúng nổi dậy phá ấp, giải tán chính quyền cơ sở địch, thành lập chính quyền tự quản.',
      'Ngày 20/12/1960: Thành lập Mặt trận Dân tộc Giải phóng miền Nam Việt Nam.'
    ],
    significance:
      'Làm lung lay chính quyền tay sai Ngô Đình Diệm, giáng đòn đầu tiên vào chiến lược thực dân mới của Mỹ.',
    examTips:
      'Câu hỏi trọng tâm: Ý nghĩa lớn nhất của Đồng Khởi là chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Kháng chiến chống Mỹ cứu nước (1954–1975)',
    imageSource: 'Thông tấn xã Việt Nam (TTXVN)',
    imageUrl: '/images/duong-truong-son.jpg',
    imageCaption: 'Hậu phương và tiền tuyến miền Nam trong cao trào chuyển sang thế tiến công chiến lược.',
    keyFigures: ['Nguyễn Thị Định', 'Luật sư Nguyễn Hữu Thọ', 'Chủ tịch Hồ Chí Minh'],
    tags: ['Đồng Khởi', 'Nghị quyết 15', 'Mặt trận DTGPMNVN', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-my',
    relatedResourceId: 'res-slide-khang-chien-my'
  },
  {
    id: 'mau-than-1968',
    year: '1968',
    numericYear: 1968,
    exactDate: '30/01/1968 – Cuối 1968',
    title: 'Tổng Tiến Công & Nổi Dậy Tết Mậu Thân 1968: Rung Chuyển Nước Mỹ',
    period: 'khang-chien-my-1954-1975',
    periodLabel: 'Kháng chiến chống Mỹ (1954–1975)',
    gradeLevel: '12',
    summary:
      'Đòn tiến công bất ngờ vào hàng loạt đô thị, cơ quan đầu não Mỹ – Ngụy, làm đảo lộn cục diện chiến trường và buộc Mỹ phải ngồi vào bàn đàm phán Paris.',
    quickSummary: [
      'Đêm 30 rạng sáng 31/1/1968: Đồng loạt tiến công vào 37/44 thị xã và các đô thị lớn miền Nam.',
      'Làm phá sản chiến lược "Chiến tranh cục bộ" của Mỹ và làm dâng cao phong trào phản chiến.',
      'Buộc Tổng thống Johnson tuyên bố ngừng ném bom hạn chế miền Bắc và đàm phán tại Paris.'
    ],
    context:
      'Sau khi đánh bại hai cuộc phản công mùa khô của Mỹ (1965–1967), ta chủ động mở cuộc Tổng tiến công và nổi dậy đúng dịp Tết Mậu Thân.',
    keyPoints: [
      'Biệt động Sài Gòn đánh thẳng vào Tòa Đại sứ Mỹ, Dinh Độc Lập, Đài phát thanh.',
      'Cuộc chiến đấu kiên cường 25 ngày đêm giữ Thành cổ Huế.',
      'Tổng thống Mỹ buộc phải tuyên bố "phi Mỹ hóa" chiến tranh và ngừng ném bom từ vĩ tuyến 20 trở ra.'
    ],
    significance:
      'Tạo bước ngoặt quyết định cho cuộc kháng chiến chống Mỹ, mở ra cục diện vừa đánh vừa đàm.',
    examTips:
      'Điểm cốt tử: Mậu Thân 1968 làm phá sản "Chiến tranh cục bộ" và mở đầu đàm phán Paris.',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Kháng chiến chống Mỹ cứu nước (1954–1975)',
    imageSource: 'Bảo tàng Lịch sử Quân sự Việt Nam',
    imageUrl: '/images/tet-mau-than-1968.jpg',
    imageCaption: 'Lực lượng vũ trang chuẩn bị xuất kích trong cuộc Tổng tiến công Tết Mậu Thân 1968.',
    keyFigures: ['Chủ tịch Hồ Chí Minh', 'Đại tướng Võ Nguyên Giáp', 'Trung tướng Trần Văn Trà'],
    tags: ['Mậu Thân 1968', 'Chiến tranh cục bộ', 'Hội nghị Paris', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-my',
    relatedResourceId: 'res-slide-khang-chien-my'
  },
  {
    id: 'dien-bien-phu-tren-khong-1972',
    year: '1972',
    numericYear: 1972,
    exactDate: '18/12/1972 – 29/12/1972',
    title: 'Trận "Điện Biên Phủ Trên Không": Bẻ Gãy Pháo Đài Bay B-52',
    period: 'khang-chien-my-1954-1975',
    periodLabel: 'Kháng chiến chống Mỹ (1954–1975)',
    gradeLevel: '12',
    summary:
      'Quân dân Hà Nội và miền Bắc đánh bại cuộc tập kích đường không bằng B-52 của Mỹ trong 12 ngày đêm, buộc Mỹ ký Hiệp định Paris rút quân về nước.',
    quickSummary: [
      'Mỹ mở chiến dịch Linebacker II (18–29/12/1972) dùng B-52 ném bom rải thảm Hà Nội, Hải Phòng.',
      'Quân dân ta bắn rơi 81 máy bay hiện đại, trong đó có 34 siêu pháo đài bay B-52.',
      'Kết quả trực tiếp: Mỹ buộc phải ký Hiệp định Paris (27/1/1973), rút hết quân viễn chinh.'
    ],
    context:
      'Tháng 12/1972, sau thất bại trên bàn đàm phán và chiến trường, Mỹ mở cuộc tập kích chiến lược đường không quy mô lớn nhất sau Thế chiến II.',
    keyPoints: [
      'Bộ đội Tên lửa SAM-2, phòng không và không quân MiG-21 lập lưới lửa nhiều tầng đánh trả quyết liệt.',
      'Đêm 27/12: Phi công Phạm Tuân bắn rơi B-52; phi công Vũ Xuân Thiều anh dũng cảm tử.',
      'Ngày 30/12/1972: Mỹ ngừng ném bom từ vĩ tuyến 20 trở ra và nối lại đàm phán Paris.'
    ],
    significance:
      'Hoàn thành thắng lợi nhiệm vụ chiến lược "Đánh cho Mỹ cút", tạo tương quan lực lượng có lợi để giải phóng hoàn toàn miền Nam.',
    examTips:
      'Phân biệt rõ: Điện Biên Phủ 1954 buộc Pháp ký Giơ-ne-vơ; Điện Biên Phủ trên không 1972 buộc Mỹ ký Hiệp định Paris.',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Kháng chiến chống Mỹ cứu nước (1954–1975)',
    imageSource: 'Thông tấn xã Việt Nam (TTXVN)',
    imageUrl: '/images/ha-noi-1972.jpg',
    imageCaption: 'Xác máy bay B-52 của không quân Mỹ tại hồ Hữu Tiệp (Hà Nội), tháng 12/1972.',
    keyFigures: ['Phi công Phạm Tuân', 'Phi công Vũ Xuân Thiều', 'Bộ đội Tên lửa SAM-2'],
    tags: ['Điện Biên Phủ trên không', 'B-52', 'Hiệp định Paris', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-my',
    relatedResourceId: 'res-de-cuong-thpt-quoc-gia-2026'
  },
  {
    id: 'dai-thang-mua-xuan-1975',
    year: '1975',
    numericYear: 1975,
    exactDate: '04/03/1975 – 30/04/1975',
    title: 'Đại Thắng Mùa Xuân 1975 & Chiến Dịch Hồ Chí Minh Lịch Sử',
    period: 'khang-chien-my-1954-1975',
    periodLabel: 'Kháng chiến chống Mỹ (1954–1975)',
    gradeLevel: '12',
    summary:
      'Cuộc Tổng tiến công và nổi dậy qua 3 chiến dịch lớn trong 55 ngày đêm đã giải phóng hoàn toàn miền Nam, thống nhất non sông vào trưa 30/4/1975.',
    quickSummary: [
      'Ba chiến dịch nối tiếp: Tây Nguyên (Buôn Ma Thuột) → Huế – Đà Nẵng → Chiến dịch Hồ Chí Minh.',
      'Mệnh lệnh lịch sử của Đại tướng Võ Nguyên Giáp: "Thần tốc, táo bạo, bất ngờ, chắc thắng".',
      '11h30 ngày 30/4/1975: Xe tăng 390 húc đổ cổng Dinh Độc Lập, kết thúc 30 năm chiến tranh.'
    ],
    context:
      'Sau Hiệp định Paris 1973 và chiến thắng Đường 14 – Phước Long, Bộ Chính trị xác định thời cơ chiến lược giải phóng miền Nam ngay trong năm 1975.',
    keyPoints: [
      'Chiến dịch Tây Nguyên (4–24/3): Trận then chốt Buôn Ma Thuột làm tan rã hệ thống phòng thủ địch.',
      'Chiến dịch Huế – Đà Nẵng (21–29/3): Giải phóng toàn bộ miền Trung duyên hải.',
      'Chiến dịch Hồ Chí Minh (26–30/4): 5 cánh quân tiến vào giải phóng Sài Gòn lúc 11h30 ngày 30/4/1975.'
    ],
    significance:
      'Kết thúc vẻ vang 21 năm kháng chiến chống Mỹ, thu non sông về một mối, mở ra kỷ nguyên độc lập, thống nhất.',
    examTips:
      'Ghi nhớ thứ tự 3 chiến dịch lớn và vai trò chuyển thế của trận then chốt Buôn Ma Thuột.',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Kháng chiến chống Mỹ cứu nước (1954–1975)',
    imageSource: 'Thông tấn xã Việt Nam (TTXVN)',
    imageUrl: '/images/giai-phong-1975.jpg',
    imageCaption: 'Xe tăng Quân Giải phóng tiến vào cổng Dinh Độc Lập trưa ngày 30/4/1975.',
    keyFigures: ['Đại tướng Võ Nguyên Giáp', 'Đại tướng Văn Tiến Dũng', 'Đồng chí Phạm Hùng'],
    tags: ['Đại thắng mùa Xuân 1975', 'Chiến dịch Hồ Chí Minh', 'Dinh Độc Lập', 'Lịch sử 12'],
    relatedQuizId: 'quiz-khang-chien-my',
    relatedResourceId: 'res-slide-khang-chien-my'
  },
  {
    id: 'doi-moi-1986',
    year: '1986',
    numericYear: 1986,
    exactDate: '15/12/1986 – 18/12/1986',
    title: 'Đại Hội Đảng Lần Thứ VI (1986): Khởi Xướng Công Cuộc Đổi Mới',
    period: 'doi-moi-1975-nay',
    periodLabel: 'Đổi mới & Hội nhập (1975–Nay)',
    gradeLevel: '12',
    summary:
      'Bước ngoặt đưa đất nước vượt qua khủng hoảng, chuyển từ cơ chế tập trung bao cấp sang kinh tế hàng hóa nhiều thành phần định hướng XHCN.',
    quickSummary: [
      'Chủ trương đổi mới toàn diện, lấy đổi mới kinh tế làm trọng tâm.',
      'Xóa bỏ cơ chế tập trung quan liêu bao cấp, phát triển kinh tế nhiều thành phần.',
      'Thực hiện 3 chương trình kinh tế lớn: Lương thực – thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu.'
    ],
    context:
      'Sau 10 năm thống nhất (1975–1985), nền kinh tế theo cơ chế bao cấp bộc lộ nhiều hạn chế, đẩy đất nước vào khủng hoảng kinh tế – xã hội.',
    keyPoints: [
      'Đại hội nhìn thẳng vào sự thật, đề ra đường lối Đổi mới toàn diện và đồng bộ.',
      'Xây dựng nền kinh tế thị trường định hướng xã hội chủ nghĩa, mở rộng đối ngoại đa phương.',
      'Đặt nền móng cho công cuộc công nghiệp hóa, hiện đại hóa và hội nhập quốc tế.'
    ],
    significance:
      'Đưa Việt Nam thoát khỏi khủng hoảng, giữ vững ổn định chính trị và nâng cao vị thế đất nước trên trường quốc tế.',
    examTips:
      'Từ khóa thi THPT: "Đổi mới kinh tế là trọng tâm", "Xóa bỏ bao cấp", "3 chương trình kinh tế lớn".',
    textbookRef: 'SGK Lịch sử 12 (GDPT 2018) · Chủ đề Công cuộc Đổi mới ở Việt Nam từ năm 1986',
    imageSource: 'Trung tâm Lưu trữ Quốc gia',
    imageUrl: '/images/quang-truong-ba-dinh.jpg',
    imageCaption: 'Quảng trường Ba Đình lịch sử – Trung tâm chính trị của đất nước trong thời kỳ Đổi mới.',
    keyFigures: ['Tổng Bí thư Nguyễn Văn Linh', 'Tổng Bí thư Trường Chinh', 'Thủ tướng Võ Văn Kiệt'],
    tags: ['Đại hội VI', 'Đổi mới 1986', 'Hội nhập quốc tế', 'Lịch sử 12'],
    relatedQuizId: 'quiz-the-gioi-ianta',
    relatedResourceId: 'res-so-do-tu-duy-7-thoi-ky'
  }
];
