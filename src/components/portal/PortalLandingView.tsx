import React, { useState, useMemo } from 'react';
import { GraduationCap, ArrowRight, Flame, Clock, Search, X } from 'lucide-react';
import { CinematicFilmstripReel } from './CinematicFilmstripReel';
import { TeacherProfileSection } from './TeacherProfileSection';
import { WartimeStoriesSection } from './WartimeStoriesSection';
import { Artifacts3DSection } from './Artifacts3DSection';
import { TimelineSection } from '../TimelineSection';
import { MediaArchiveSection } from '../learning/MediaArchiveSection';
import { DocumentPreviewModal } from '../learning/DocumentPreviewModal';
import type { TimelineEvent } from '../../data/historyData';
import type { CurriculumResource } from '../../data/curriculumData';
import { INITIAL_CURRICULUM_RESOURCES, safeStorage } from '../../data/curriculumData';
import { useCinematicScroll } from '../../utils/useCinematicScroll';

interface PortalLandingViewProps {
  isRevealed?: boolean;
  customResources?: CurriculumResource[];
  onGoToGrade: (grade: '10' | '11' | '12') => void;
  onGoToLearning: () => void;
  onSelectTimelineEvent: (event: TimelineEvent) => void;
  onGoToQuizByTopic: (quizId?: string) => void;
  onGoToDownloadByTopic: (resourceId?: string) => void;
}

export const PortalLandingView: React.FC<PortalLandingViewProps> = ({
  isRevealed = true,
  customResources = [],
  onGoToGrade,
  onGoToLearning,
  onSelectTimelineEvent,
  onGoToQuizByTopic,
  onGoToDownloadByTopic,
}) => {
  useCinematicScroll(isRevealed);

  const [mediaSearchQuery, setMediaSearchQuery] = useState<string>('');
  const [previewMedia, setPreviewMedia] = useState<CurriculumResource | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    safeStorage.get<string[]>('dam_me_lich_su_bookmarks', [])
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    safeStorage.get<string[]>('dam_me_lich_su_completed_resources', [])
  );

  const allMediaCandidates = useMemo(() => {
    const map = new Map<string, CurriculumResource>();
    INITIAL_CURRICULUM_RESOURCES.forEach((r) => map.set(r.id, r));
    customResources.forEach((r) => map.set(r.id, r));
    const list = Array.from(map.values());
    const q = mediaSearchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.period.toLowerCase().includes(q) ||
        (r.articleBody && r.articleBody.toLowerCase().includes(q))
    );
  }, [customResources, mediaSearchQuery]);

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeStorage.set('dam_me_lich_su_bookmarks', next);
      return next;
    });
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeStorage.set('dam_me_lich_su_completed_resources', next);
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex flex-col bg-[#FAF8F1] text-[#0A1418] relative">
      {/* ===================================================================== */}
      {/* TẦNG 1 (NỀN SÁNG #FAF8F1): HERO + ĐỊNH VỊ 3 ĐIỂM DỪNG + LỐI VÀO 3 KHỐI */}
      {/* ===================================================================== */}
      <section className="w-full pt-10 pb-14 lg:pt-16 lg:pb-20 relative overflow-hidden text-left">
        <div
          className="hero-bg-parallax absolute inset-0 bg-cover bg-right lg:bg-center opacity-20 lg:opacity-25 mix-blend-multiply pointer-events-none select-none filter contrast-115 will-change-transform"
          style={{ backgroundImage: `url('/images/ba-dinh-1945.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F1] via-[#FAF8F1]/94 to-[#FAF8F1]/45 lg:via-[#FAF8F1]/90 lg:to-[#FAF8F1]/25 pointer-events-none" />

        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-stagger-item flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0A1418] text-[#E5C985] text-xs font-sans font-semibold">
                  <Flame className="w-3.5 h-3.5 text-[#9C3B32]" />
                  <span>Cổng Di Sản Sử Học Số</span>
                </span>
                <span className="text-xs font-sans font-semibold text-[#9C3B32]">
                  Bám sát chương trình GDPT 2018 · Khối 10, 11 &amp; 12
                </span>
              </div>

              <div>
                <h1 className="hero-masked-title text-4xl sm:text-6xl xl:text-7xl font-black text-[#0A1418] tracking-tight leading-[1.05] uppercase">
                  ĐAM MÊ LỊCH SỬ
                </h1>
                <p className="hero-stagger-item text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#9C3B32] tracking-tight mt-2.5 leading-snug">
                  Khắc Ghi Sử Việt · Vững Vàng Điểm 10 THPT Quốc Gia
                </p>
                <p className="hero-stagger-item text-sm sm:text-base text-[#1E292D] leading-relaxed font-normal max-w-2xl mt-3">
                  Không gian lưu giữ tư liệu kháng chiến, trục biên niên sử 3 khối lớp và hệ thống luyện đề chuẩn cấu trúc Bộ GD&amp;ĐT.
                </p>
              </div>

              {/* Balanced 3-Grade Quick Gateways */}
              <div className="hero-stagger-item space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans font-bold text-[#0A1418]">
                    Chọn nhanh khối lớp để vào bài giảng &amp; đề thi:
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1 text-left border-t border-[#0A1418]/10">
                  <button
                    onClick={() => onGoToGrade('10')}
                    className="text-left group cursor-pointer pt-3 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono mb-1">
                      <span className="font-bold text-[#9C3B32]">Khối 10</span>
                      <span className="text-[#3F4B4E]">· GDPT 2018</span>
                    </div>
                    <h3 className="font-bold text-base text-[#0A1418] group-hover:text-[#9C3B32] transition-colors leading-snug">
                      Văn Minh Nhân Loại
                    </h3>
                    <p className="text-xs text-[#3F4B4E] mt-1 font-sans">
                      Văn minh Đại Việt &amp; Cách mạng công nghiệp
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9C3B32] mt-2 group-hover:translate-x-1 transition-transform">
                      <span>Vào học</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => onGoToGrade('11')}
                    className="text-left group cursor-pointer pt-3 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono mb-1">
                      <span className="font-bold text-[#9C3B32]">Khối 11</span>
                      <span className="text-[#3F4B4E]">· Cận – Hiện đại</span>
                    </div>
                    <h3 className="font-bold text-base text-[#0A1418] group-hover:text-[#9C3B32] transition-colors leading-snug">
                      Kháng Pháp &amp; Thế Chiến
                    </h3>
                    <p className="text-xs text-[#3F4B4E] mt-1 font-sans">
                      Cần Vương, tìm đường cứu nước &amp; Thế giới
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9C3B32] mt-2 group-hover:translate-x-1 transition-transform">
                      <span>Vào học</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => onGoToGrade('12')}
                    className="text-left group cursor-pointer pt-3 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono mb-1">
                      <span className="font-bold text-[#9C3B32]">Khối 12</span>
                      <span className="font-semibold text-[#9C3B32]">· Trọng tâm THPT</span>
                    </div>
                    <h3 className="font-bold text-base text-[#9C3B32] transition-colors leading-snug">
                      Độc Lập &amp; Đổi Mới
                    </h3>
                    <p className="text-xs text-[#1E292D] mt-1 font-sans">
                      Kháng chiến 1945–1975 &amp; Ôn thi Quốc gia
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9C3B32] mt-2 group-hover:translate-x-1 transition-transform">
                      <span>Vào học</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Action Buttons & Quick Section Anchors */}
              <div className="hero-stagger-item pt-3 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={onGoToLearning}
                    className="px-7 py-3.5 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer flex items-center gap-2.5 active:scale-98"
                  >
                    <GraduationCap className="w-4 h-4 text-[#E5C985]" />
                    <span>Vào Giảng Đường Khối 10 · 11 · 12</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E5C985]" />
                  </button>

                  <button
                    onClick={() => scrollToSection('timeline-section')}
                    className="px-4 py-3 rounded-full bg-transparent hover:bg-[#0A1418]/5 text-[#0A1418] hover:text-[#9C3B32] text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-[#9C3B32]" />
                    <span className="underline underline-offset-4 decoration-[#9C3B32]/40">
                      Khám phá Dòng Lịch Sử
                    </span>
                  </button>
                </div>

                {/* Clear Page Stops Indicator */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#3F4B4E]">
                  <span className="font-semibold text-[#0A1418]">Điểm dừng trên trang:</span>
                  <button
                    onClick={() => scrollToSection('teacher-section')}
                    className="hover:text-[#9C3B32] transition-colors cursor-pointer underline underline-offset-4 decoration-[#0A1418]/20"
                  >
                    1. Hồ sơ sư phạm
                  </button>
                  <button
                    onClick={() => scrollToSection('gallery-section')}
                    className="hover:text-[#9C3B32] transition-colors cursor-pointer underline underline-offset-4 decoration-[#0A1418]/20"
                  >
                    2. Phòng ảnh tư liệu
                  </button>
                  <button
                    onClick={() => scrollToSection('artifacts-3d-section')}
                    className="hover:text-[#9C3B32] transition-colors cursor-pointer underline underline-offset-4 decoration-[#0A1418]/20"
                  >
                    3. Hiện vật 3D
                  </button>
                  <button
                    onClick={() => scrollToSection('timeline-section')}
                    className="hover:text-[#9C3B32] transition-colors cursor-pointer underline underline-offset-4 decoration-[#0A1418]/20"
                  >
                    4. Trục thời gian 10–11–12
                  </button>
                  <button
                    onClick={() => scrollToSection('media-archive-section')}
                    className="hover:text-[#9C3B32] transition-colors cursor-pointer underline underline-offset-4 decoration-[#9C3B32]/40 text-[#9C3B32]"
                  >
                    5. Video &amp; Bài báo lịch sử
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Crisp Archival Plate & Clean Stats */}
            <div className="hero-stagger-item lg:col-span-5 space-y-6">
              <div className="space-y-2.5 text-left">
                <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-stone-900 shadow-md">
                  <img
                    src="/images/ba-dinh-1945.jpg"
                    alt="Quảng trường Ba Đình lịch sử năm 1945"
                    className="w-full h-full object-cover contrast-108 hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A1418]/88 text-[#E5C985] text-xs font-mono font-semibold">
                    Ngày 02/09/1945
                  </div>
                </div>

                <div className="pt-1 text-left">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9C3B32] mb-1">
                    <span>Tuyên ngôn Độc lập · Khai sinh nước VNDCCH</span>
                    <span className="text-[#3F4B4E] font-normal">Nguồn: TTXVN</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3F4B4E] font-sans leading-relaxed">
                    Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình chiều 2/9/1945.
                  </p>
                </div>
              </div>

              {/* Clean Tabular Stats (No Split Numbers) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-y-5 gap-x-6 text-left pt-2 border-t border-[#0A1418]/10">
                <div>
                  <span className="block font-mono text-2xl sm:text-3xl font-black text-[#9C3B32] leading-none tabular-nums">
                    3 khối lớp
                  </span>
                  <span className="text-xs text-[#3F4B4E] font-sans block mt-1.5">
                    10 · 11 · 12 chuẩn GDPT 2018
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-2xl sm:text-3xl font-black text-[#0A1418] leading-none tabular-nums">
                    150+ mốc
                  </span>
                  <span className="text-xs text-[#3F4B4E] font-sans block mt-1.5">
                    Niên đại &amp; tư liệu trọng tâm
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-2xl sm:text-3xl font-black text-[#1B4931] leading-none tabular-nums">
                    100% mở
                  </span>
                  <span className="text-xs text-[#3F4B4E] font-sans block mt-1.5">
                    Học tập phi thương mại
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-2xl sm:text-3xl font-black text-[#486D5D] leading-none tabular-nums">
                    Điểm 8–10
                  </span>
                  <span className="text-xs text-[#3F4B4E] font-sans block mt-1.5">
                    Luyện đề chuẩn Bộ GD&amp;ĐT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* HỒ SƠ SƯ PHẠM (NGAY DƯỚI HERO, ĐỒNG BỘ NỀN SÁNG #F3EFE5)            */}
      {/* ===================================================================== */}
      <TeacherProfileSection />

      {/* ===================================================================== */}
      {/* TẦNG 2 (NỀN TỐI ĐỒNG NHẤT #0A1418): DẢI ẢNH + BÁO ẢNH + HIỆN VẬT 3D   */}
      {/* ===================================================================== */}
      <div id="gallery-section" className="bg-[#0A1418] text-[#FAF8F1]">
        <CinematicFilmstripReel onSelectEvent={onSelectTimelineEvent} />
        <WartimeStoriesSection />
        <Artifacts3DSection />
      </div>

      {/* ===================================================================== */}
      {/* TẦNG 3A (NỀN SÁNG #FAF8F1): GÓC ĐỌC SỬ, VIDEO TƯ LIỆU & SLIDE         */}
      {/* ===================================================================== */}
      <div id="media-archive-section" className="w-full bg-[#FAF8F1] border-b border-[#0A1418]/12">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 py-12 lg:py-16 space-y-6">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4A5558]">
              Tra cứu nhanh tư liệu đa phương tiện:
            </span>
            <div className="flex items-center w-full sm:w-auto sm:min-w-[380px]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#4A5558] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={mediaSearchQuery}
                  onChange={(e) => setMediaSearchQuery(e.target.value)}
                  placeholder="Tìm video, bài báo lịch sử, slide..."
                  className="w-full pl-9 pr-8 py-2 bg-white border border-[#0A1418]/25 focus:border-[#9C3B32] text-xs sm:text-sm font-sans text-[#0A1418] outline-none"
                />
                {mediaSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setMediaSearchQuery('')}
                    aria-label="Xóa từ khóa"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A5558] hover:text-[#9C3B32] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0A1418] hover:bg-[#9C3B32] text-[#FAF8F1] text-xs font-mono font-bold uppercase border border-[#0A1418] hover:border-[#9C3B32] transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Tìm kiếm</span>
              </button>
            </div>
          </form>

          <MediaArchiveSection
            resources={allMediaCandidates}
            bookmarkedIds={bookmarkedIds}
            completedIds={completedIds}
            onToggleBookmark={handleToggleBookmark}
            onToggleComplete={handleToggleComplete}
            onPreview={(res) => setPreviewMedia(res)}
            onReportIssue={(res) => onGoToDownloadByTopic(res.id)}
          />
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TẦNG 3B (NỀN SÁNG #FAF8F1): TRỤC THỜI GIAN 3 KHỐI LỚP                  */}
      {/* ===================================================================== */}
      <TimelineSection
        onSelectEventDetail={onSelectTimelineEvent}
        onGoToQuiz={onGoToQuizByTopic}
        onGoToDownload={onGoToDownloadByTopic}
      />

      <DocumentPreviewModal
        isOpen={!!previewMedia}
        resource={previewMedia}
        onClose={() => setPreviewMedia(null)}
        onDownload={(res) => {
          if (res.externalUrl) {
            window.open(res.externalUrl, '_blank', 'noopener,noreferrer');
          } else {
            onGoToDownloadByTopic(res.id);
          }
        }}
        onOpenReport={(res) => onGoToDownloadByTopic(res.id)}
      />
    </div>
  );
};
