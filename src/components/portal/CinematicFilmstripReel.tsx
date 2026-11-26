import React, { useState } from 'react';
import { Film, Pause, Play, Eye } from 'lucide-react';
import type { TimelineEvent } from '../../data/historyData';
import { TIMELINE_EVENTS } from '../../data/historyData';

interface FilmstripFrame {
  id: string;
  year: string;
  gradeLabel: string;
  title: string;
  imageUrl: string;
  imageSource: string;
  caption: string;
  eventRefId?: string;
}

const ARCHIVAL_FRAMES: FilmstripFrame[] = [
  {
    id: 'frame-1010',
    year: 'Thế kỷ X–XIX',
    gradeLabel: 'Khối 10',
    title: 'Văn Minh Đại Việt & Kinh Đô Thăng Long',
    imageUrl: '/images/cot-co-ha-noi.jpg',
    imageSource: 'Lưu trữ Di sản Thăng Long',
    caption: 'Biểu tượng độc lập tự chủ và bản sắc văn hóa dân tộc qua các triều đại.',
    eventRefId: 'van-minh-dai-viet-10',
  },
  {
    id: 'frame-1911',
    year: '1911',
    gradeLabel: 'Khối 11',
    title: 'Ra Đi Tìm Đường Cứu Nước',
    imageUrl: '/images/ho-chi-minh.jpg',
    imageSource: 'Bảo tàng Hồ Chí Minh',
    caption: 'Nguyễn Tất Thành rời bến Nhà Rồng mở ra hành trình tìm chân lý cứu nước.',
    eventRefId: 'nguyen-tat-thanh-1911',
  },
  {
    id: 'frame-1945',
    year: '02/09/1945',
    gradeLabel: 'Khối 12',
    title: 'Tuyên Ngôn Độc Lập Tại Ba Đình',
    imageUrl: '/images/ba-dinh-1945.jpg',
    imageSource: 'TTXVN',
    caption: 'Khai sinh nước Việt Nam Dân chủ Cộng hòa tại Quảng trường Ba Đình.',
    eventRefId: 'cach-mang-thang-tam-1945',
  },
  {
    id: 'frame-1954',
    year: '07/05/1954',
    gradeLabel: 'Khối 12',
    title: 'Chiến Thắng Điện Biên Phủ',
    imageUrl: '/images/dien-bien-phu-1954.jpg',
    imageSource: 'Bảo tàng LS Quân sự VN',
    caption: 'Cờ Quyết chiến Quyết thắng tung bay trên nóc hầm De Castries.',
    eventRefId: 'dien-bien-phu-1954',
  },
  {
    id: 'frame-1959',
    year: '1959–1975',
    gradeLabel: 'Khối 12',
    title: 'Tuyến Lửa Trường Sơn Huyền Thoại',
    imageUrl: '/images/duong-truong-son.jpg',
    imageSource: 'TTXVN',
    caption: 'Mạch máu chi viện chiến lược nối liền hậu phương lớn và tiền tuyến lớn.',
    eventRefId: 'dong-khoi-1960',
  },
  {
    id: 'frame-1968',
    year: '30/01/1968',
    gradeLabel: 'Khối 12',
    title: 'Tổng Tiến Công Tết Mậu Thân',
    imageUrl: '/images/tet-mau-than-1968.jpg',
    imageSource: 'Bảo tàng LS Quân sự VN',
    caption: 'Bước ngoặt làm phá sản chiến lược Chiến tranh cục bộ của Mỹ.',
    eventRefId: 'mau-than-1968',
  },
  {
    id: 'frame-1972',
    year: '12/1972',
    gradeLabel: 'Khối 12',
    title: 'Điện Biên Phủ Trên Không',
    imageUrl: '/images/ha-noi-1972.jpg',
    imageSource: 'TTXVN',
    caption: '12 ngày đêm bảo vệ bầu trời Thủ đô, buộc Mỹ ký Hiệp định Paris.',
    eventRefId: 'dien-bien-phu-tren-khong-1972',
  },
  {
    id: 'frame-1975',
    year: '30/04/1975',
    gradeLabel: 'Khối 12',
    title: 'Đại Thắng Mùa Xuân 1975',
    imageUrl: '/images/giai-phong-1975.jpg',
    imageSource: 'TTXVN',
    caption: 'Xe tăng 390 tiến vào Dinh Độc Lập, thu non sông về một mối.',
    eventRefId: 'dai-thang-mua-xuan-1975',
  },
];

interface CinematicFilmstripReelProps {
  onSelectEvent?: (event: TimelineEvent) => void;
}

export const CinematicFilmstripReel: React.FC<CinematicFilmstripReelProps> = ({ onSelectEvent }) => {
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const handleFrameClick = (frame: FilmstripFrame) => {
    if (onSelectEvent && frame.eventRefId) {
      const match = TIMELINE_EVENTS.find((e) => e.id === frame.eventRefId);
      if (match) {
        onSelectEvent(match);
      }
    }
  };

  const loopFrames = [...ARCHIVAL_FRAMES, ...ARCHIVAL_FRAMES];

  return (
    <section className="w-full bg-[#0A1418] text-[#FAF8F1] pt-12 pb-10 lg:pt-16 lg:pb-14 relative overflow-hidden border-b border-white/10">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 relative z-10">
        {/* Header with Auto-Loop Status & Pause/Play Control */}
        <div className="cinematic-scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="text-left">
            <div className="flex items-center gap-2 text-xs font-sans font-semibold text-[#E5C985] mb-1.5">
              <Film className="w-4 h-4 text-[#C69A47]" />
              <span>Phòng trưng bày ảnh tư liệu · Tự động vòng lặp qua 3 khối lớp</span>
            </div>
            <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Biên Niên Sử Hình Ảnh Qua Ba Khối Lớp
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto text-xs font-mono">
            <span className="text-[#E2E8F0]">
              {ARCHIVAL_FRAMES.length} mốc · Rê chuột để dừng
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#9C3B32] text-white font-semibold transition-colors cursor-pointer"
              title={isPaused ? 'Tiếp tục vòng lặp' : 'Tạm dừng vòng lặp'}
              aria-label={isPaused ? 'Tiếp tục vòng lặp' : 'Tạm dừng vòng lặp'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Chạy tiếp' : 'Tạm dừng'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Looping Filmstrip Track (Paused on hover; clean horizontal scroll on mobile) */}
      <div className="w-full overflow-x-auto md:overflow-hidden no-scrollbar">
        <div
          className={`animate-filmstrip gap-6 px-5 sm:px-10 lg:px-14 pb-2 ${
            isPaused ? 'is-paused' : ''
          }`}
        >
          {loopFrames.map((frame, idx) => {
            const isDuplicate = idx >= ARCHIVAL_FRAMES.length;
            return (
              <div
                key={`${frame.id}-${idx}`}
                onClick={() => handleFrameClick(frame)}
                className={`group relative w-76 sm:w-84 shrink-0 cursor-pointer rounded-2xl overflow-hidden bg-[#102026] border border-white/12 hover:border-[#E5C985]/70 transition-all duration-300 text-left shadow-md md:hover:-translate-y-1 ${
                  isDuplicate ? 'hidden md:block' : ''
                }`}
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-stone-950">
                  <img
                    src={frame.imageUrl}
                    alt={frame.title}
                    className="w-full h-full object-cover contrast-108 group-hover:scale-104 transition-transform duration-500"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0A1418]/90 text-[#E5C985] text-xs font-mono font-bold">
                      {frame.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#9C3B32] text-white text-xs font-sans font-semibold">
                      {frame.gradeLabel}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-xs text-white font-semibold">
                    <Eye className="w-4 h-4 text-[#E5C985]" />
                    <span>Xem hồ sơ sự kiện</span>
                  </div>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#E2E8F0]/80">
                    <span>Nguồn: {frame.imageSource}</span>
                    <span className="text-[#E5C985] font-semibold">Chi tiết →</span>
                  </div>

                  <h3 className="font-playfair text-base font-bold text-white group-hover:text-[#E5C985] transition-colors line-clamp-1">
                    {frame.title}
                  </h3>

                  <p className="text-xs text-[#E2E8F0]/85 font-sans line-clamp-2 leading-relaxed">
                    {frame.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
