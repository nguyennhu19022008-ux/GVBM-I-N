export interface CameraPreset {
  yawDeg: number;
  pitchDeg: number;
  zoomFactor: number;
  targetShift?: [number, number, number];
}

export interface ArtifactAnnotation {
  id: string;
  label: string;
  detail: string;
  cameraPreset: CameraPreset;
}

export interface HistoricalArtifact3D {
  id: string;
  uid: string;
  viewerType?: 'sketchfab' | 'threejs-ak47';
  title: string;
  subtitle: string;
  gradeLabel: 'Khối 10' | 'Khối 11–12' | 'Khối 12';
  periodLabel: string;
  description: string;
  historicalFact: string;
  author: string;
  sketchfabUrl: string;
  embedUrl: string;
  previewImage: string;
  annotations: ArtifactAnnotation[];
}

export const ARTIFACTS_3D: HistoricalArtifact3D[] = [
  {
    id: 'trong-dong-dong-son',
    uid: '21e418a517a74b49a17ebbad94ba26c0',
    title: 'Trống Đồng Đông Sơn',
    subtitle: 'Biểu tượng văn minh sông Hồng thời kỳ dựng nước',
    gradeLabel: 'Khối 10',
    periodLabel: 'Văn minh Đại Việt · Cổ đại',
    description:
      'Hiện vật tiêu biểu cho trình độ đúc đồng tinh xảo của cư dân Lạc Việt với họa tiết mặt trời, chim Lạc và sinh hoạt cộng đồng.',
    historicalFact:
      'Trống đồng Đông Sơn là minh chứng vật chất quan trọng về đời sống tinh thần, quyền lực cộng đồng và bản sắc văn hóa Việt cổ.',
    author: 'ndnguyen3d',
    sketchfabUrl: 'https://sketchfab.com/3d-models/none-21e418a517a74b49a17ebbad94ba26c0',
    embedUrl: 'https://sketchfab.com/models/21e418a517a74b49a17ebbad94ba26c0/embed',
    previewImage: '/images/cot-co-ha-noi.jpg',
    annotations: [
      {
        id: 'sun-star',
        label: '1. Mặt trời trung tâm',
        detail: 'Ngôi sao nhiều cánh ở chính giữa mặt trống biểu trưng cho tín ngưỡng thờ Mặt Trời và lịch nông nghiệp lúa nước.',
        cameraPreset: { yawDeg: 0, pitchDeg: 68, zoomFactor: 0.56 },
      },
      {
        id: 'lac-bird',
        label: '2. Vành chim Lạc & người múa',
        detail: 'Hoa văn chim Lạc bay ngược chiều kim đồng hồ cùng cảnh giã gạo, chèo thuyền phản ánh đời sống cộng đồng Lạc Việt.',
        cameraPreset: { yawDeg: 48, pitchDeg: 44, zoomFactor: 0.5 },
      },
      {
        id: 'drum-body',
        label: '3. Tang & thân trống đúc liền',
        detail: 'Kỹ thuật đúc đồng hai mang đạt độ mỏng và độ vang chuẩn xác, thể hiện trình độ luyện kim đỉnh cao thời Văn Lang.',
        cameraPreset: { yawDeg: 95, pitchDeg: 8, zoomFactor: 0.72 },
      },
    ],
  },
  {
    id: 'xe-dap-tho-khang-chien',
    uid: '29b644ad4b6d4d4a92bb5f61766f669c',
    title: 'Xe Đạp Cổ (Mô Phỏng Xe Đạp Thồ)',
    subtitle: 'Phương tiện vận tải huyền thoại trên tuyến lửa Điện Biên & Trường Sơn',
    gradeLabel: 'Khối 12',
    periodLabel: 'Kháng chiến chống Pháp (1945–1954)',
    description:
      'Những chiếc xe đạp khung thép được gia cố tay lái và giá đèo hàng để chở hàng trăm kilôgam lương thực, đạn dược vượt đèo dốc.',
    historicalFact:
      'Hơn 20.000 xe đạp thồ của dân công hỏa tuyến đã góp phần quyết định bảo đảm hậu cần cho chiến thắng Điện Biên Phủ năm 1954.',
    author: 'CharlesNG',
    sketchfabUrl: 'https://sketchfab.com/3d-models/none-29b644ad4b6d4d4a92bb5f61766f669c',
    embedUrl: 'https://sketchfab.com/models/29b644ad4b6d4d4a92bb5f61766f669c/embed',
    previewImage: '/images/dien-bien-phu-1954.jpg',
    annotations: [
      {
        id: 'handlebar',
        label: '1. Tay lái nối cọc tre',
        detail: 'Dân công buộc thêm đoạn tre dài vào ghi-đông để giữ thăng bằng và điều hướng khi xe chất hàng cao quá đầu người.',
        cameraPreset: { yawDeg: -42, pitchDeg: 24, zoomFactor: 0.45 },
      },
      {
        id: 'frame',
        label: '2. Khung sườn gia cố chịu tải',
        detail: 'Khung thép được nẹp gỗ và chằng dây thép giúp nâng tải trọng từ 100 kg lên mức kỷ lục hơn 300 kg mỗi chuyến.',
        cameraPreset: { yawDeg: 18, pitchDeg: 10, zoomFactor: 0.58 },
      },
      {
        id: 'rear-rack',
        label: '3. Giá đèo hàng & phanh má',
        detail: 'Cụm giá sau chở bao gạo, thùng đạn kết hợp gỗ kẹp vào vành bánh để tăng lực hãm khi đổ dốc Tây Bắc.',
        cameraPreset: { yawDeg: 145, pitchDeg: 16, zoomFactor: 0.48 },
      },
    ],
  },
  {
    id: 'sung-truong-mosin-nagant',
    uid: '55c00242c4024307a761a89167e39a7c',
    title: 'Súng Trường Mosin-Nagant M91',
    subtitle: 'Súng trường lên đạn từng phát thời kỳ cận – hiện đại',
    gradeLabel: 'Khối 11–12',
    periodLabel: 'Thế chiến & Kháng chiến chống Pháp',
    description:
      'Mẫu súng trường bộ binh nổi tiếng với độ bền cao trong điều kiện khắc nghiệt, từng xuất hiện từ Cách mạng Tháng Mười đến giai đoạn đầu kháng chiến.',
    historicalFact:
      'Giúp học sinh hình dung trực quan sự chuyển biến trang bị bộ binh từ súng trường lên đạn từng phát sang súng trường tiến công.',
    author: 'Doink',
    sketchfabUrl: 'https://sketchfab.com/3d-models/none-55c00242c4024307a761a89167e39a7c',
    embedUrl: 'https://sketchfab.com/models/55c00242c4024307a761a89167e39a7c/embed',
    previewImage: '/images/duong-truong-son.jpg',
    annotations: [
      {
        id: 'bolt-action',
        label: '1. Khóa nòng kéo tay',
        detail: 'Cơ chế lên đạn từng viên bằng tay khóa nòng đặc trưng của súng trường bộ binh nửa đầu thế kỷ XX.',
        cameraPreset: { yawDeg: 35, pitchDeg: 24, zoomFactor: 0.45 },
      },
      {
        id: 'long-barrel',
        label: '2. Nòng dài & thước ngắm cơ khí',
        detail: 'Nòng súng dài cho tầm bắn chính xác ở cự ly xa trên địa hình trống trải hoặc phòng ngự cố định.',
        cameraPreset: { yawDeg: -55, pitchDeg: 14, zoomFactor: 0.55 },
      },
      {
        id: 'wood-stock',
        label: '3. Thân gỗ nguyên khối',
        detail: 'Ốp gỗ chạy dọc thân giúp tản nhiệt khi bắn liên tiếp và chịu va đập tốt trong hành quân.',
        cameraPreset: { yawDeg: 132, pitchDeg: 12, zoomFactor: 0.65 },
      },
    ],
  },
  {
    id: 'sung-truong-ak-47',
    uid: '384565b1779c450b90397232163e4e6d',
    viewerType: 'threejs-ak47',
    title: 'Súng Trường Tiến Công AK-47 (Mức 2 · Tách Bộ Phận)',
    subtitle: 'Trang bị bộ binh chủ lực · Hỗ trợ Hotspot 3D & Tách rời chi tiết',
    gradeLabel: 'Khối 12',
    periodLabel: 'Kháng chiến chống Mỹ (1954–1975)',
    description:
      'Súng trường tiến công bền bỉ, dễ bảo dưỡng trong môi trường rừng núi nhiệt đới ẩm gió mùa trên chiến trường miền Nam.',
    historicalFact:
      'Gắn liền với hình ảnh người chiến sĩ Giải phóng quân vượt Trường Sơn và tiến vào giải phóng miền Nam mùa Xuân 1975.',
    author: 'Tự chủ Three.js (Đam Mê Lịch Sử)',
    sketchfabUrl: 'https://sketchfab.com/3d-models/none-384565b1779c450b90397232163e4e6d',
    embedUrl: 'https://sketchfab.com/models/384565b1779c450b90397232163e4e6d/embed',
    previewImage: '/images/giai-phong-1975.jpg',
    annotations: [
      {
        id: 'curved-mag',
        label: '1. Hộp tiếp đạn cong 30 viên',
        detail: 'Thiết kế cong phù hợp đạn 7,62x39mm, giúp nạp đạn nhanh và duy trì hỏa lực liên tục khi xung phong.',
        cameraPreset: { yawDeg: 40, pitchDeg: -8, zoomFactor: 0.5 },
      },
      {
        id: 'gas-piston',
        label: '2. Ống trích khí phía trên nòng',
        detail: 'Cơ chế trích khí hành trình dài tạo khe hở cơ khí lớn, chống kẹt bùn đất và hơi ẩm rừng nhiệt đới.',
        cameraPreset: { yawDeg: -45, pitchDeg: 16, zoomFactor: 0.48 },
      },
      {
        id: 'selector',
        label: '3. Hộp khóa nòng & cần chọn bắn',
        detail: 'Thân thép dập chịu lực kết hợp cần gạt chuyển linh hoạt giữa khóa an toàn, bắn liên thanh và bắn phát một.',
        cameraPreset: { yawDeg: 85, pitchDeg: 10, zoomFactor: 0.46 },
      },
      {
        id: 'wood-stock',
        label: '4. Báng súng & ốp lót tay gỗ',
        detail: 'Chi tiết gỗ ép nhiều lớp giúp giảm giật khi bắn liên thanh, cách nhiệt cho tay cầm và bền bỉ theo năm tháng.',
        cameraPreset: { yawDeg: -115, pitchDeg: 14, zoomFactor: 0.65 },
      },
    ],
  },
  {
    id: 'tiem-kich-mig-21',
    uid: '8cf77a2b596442778fa957a7a71c0cc4',
    title: 'Tiêm Kích MiG-21SMT Fishbed-K',
    subtitle: 'Cánh én bạc bảo vệ bầu trời Thủ đô năm 1972',
    gradeLabel: 'Khối 12',
    periodLabel: 'Điện Biên Phủ trên không (12/1972)',
    description:
      'Tiêm kích phản lực siêu âm cơ động cao, phối hợp cùng tên lửa phòng không SAM-2 và pháo cao xạ tạo lưới lửa phòng không ba tầng.',
    historicalFact:
      'Trong chiến dịch 12 ngày đêm cuối năm 1972, lực lượng Không quân Nhân dân Việt Nam đã lập nhiều chiến công bắn rơi máy bay B-52.',
    author: 'Tim Samedov',
    sketchfabUrl: 'https://sketchfab.com/3d-models/none-8cf77a2b596442778fa957a7a71c0cc4',
    embedUrl: 'https://sketchfab.com/models/8cf77a2b596442778fa957a7a71c0cc4/embed',
    previewImage: '/images/ha-noi-1972.jpg',
    annotations: [
      {
        id: 'delta-wing',
        label: '1. Cánh tam giác (Delta Wing)',
        detail: 'Thiết kế cánh tam giác giúp MiG-21 đạt tốc độ siêu âm vượt Mach 2 và leo cao đánh chặn nhanh.',
        cameraPreset: { yawDeg: 25, pitchDeg: 58, zoomFactor: 0.72 },
      },
      {
        id: 'nose-cone',
        label: '2. Hốc hút gió mũi & chóp radar',
        detail: 'Chóp nón trung tâm điều chỉnh luồng khí vào động cơ phản lực ở tốc độ cao và chứa radar định vị.',
        cameraPreset: { yawDeg: -65, pitchDeg: 12, zoomFactor: 0.52 },
      },
      {
        id: 'pylons',
        label: '3. Giá treo tên lửa không đối không',
        detail: 'Trang bị tên lửa tầm nhiệt dẫn đường hồng ngoại phục vụ chiến thuật đánh nhanh, thoát ly nhanh.',
        cameraPreset: { yawDeg: 125, pitchDeg: -10, zoomFactor: 0.6 },
      },
    ],
  },
];
