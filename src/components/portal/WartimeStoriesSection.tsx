import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Flame, X, Shield, ArrowRight, ArrowLeft, BookOpen } from 'lucide-react';
import { WARTIME_STORIES, HISTORICAL_LEADERS } from '../../data/storiesData';
import type { WartimeStory, LeaderProfile } from '../../data/storiesData';
import { LeadersGalleryModal } from './LeadersGalleryModal';

export const WartimeStoriesSection: React.FC = () => {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(0);
  const [selectedStoryModal, setSelectedStoryModal] = useState<WartimeStory | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  useEffect(() => {
    if (selectedStoryModal) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = orig;
      };
    }
  }, [selectedStoryModal]);

  const currentStory = WARTIME_STORIES[activeStoryIndex];

  const currentModalIndex = selectedStoryModal
    ? WARTIME_STORIES.findIndex((s) => s.id === selectedStoryModal.id)
    : -1;
  const prevStory = currentModalIndex > 0 ? WARTIME_STORIES[currentModalIndex - 1] : null;
  const nextStory =
    currentModalIndex >= 0 && currentModalIndex < WARTIME_STORIES.length - 1
      ? WARTIME_STORIES[currentModalIndex + 1]
      : null;

  return (
    <section className="w-full py-14 lg:py-20 bg-[#0A1418] text-[#FAF8F1] text-left relative overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 text-left relative z-10">
        {/* Section Header */}
        <div className="cinematic-scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-sans font-semibold text-[#E5C985] mb-1.5">
              <Flame className="w-4 h-4 text-[#9C3B32]" />
              <span>Báo ảnh chiến trường · Tư liệu mở rộng (Khối 12)</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Khói Lửa Chiến Tranh &amp; Bản Hùng Ca Độc Lập
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-sans text-[#E2E8F0] max-w-md">
            Chọn mốc bên dưới để xem nhanh tóm tắt 3 ý và bấm mở toàn văn diễn biến lịch sử.
          </p>
        </div>

        {/* Photojournalism Split (7:5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center mb-14">
          {/* Left Column (7 Cols): Documentary Photograph */}
          <div
            key={`photo-${currentStory.id}`}
            onClick={() => setSelectedStoryModal(currentStory)}
            className="lg:col-span-7 space-y-3 animate-fadeSlideUp cursor-pointer group"
          >
            <div className="relative overflow-hidden rounded-2xl bg-stone-900 shadow-xl">
              <img
                src={currentStory.imageUrl}
                alt={currentStory.title}
                className="animate-editorialPhoto w-full aspect-16/10 object-cover contrast-108 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A1418]/90 text-[#E5C985] font-mono text-xs font-bold">
                Năm {currentStory.year} · {currentStory.period}
              </div>
              <div className="absolute bottom-3.5 right-3.5 px-4 py-1.5 rounded-full bg-[#9C3B32] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md group-hover:bg-[#7A2820] transition-colors">
                <span>Đọc toàn văn</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5C985]" />
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#E2E8F0]">
              <span className="italic font-sans text-sm text-[#FAF8F1]">
                {currentStory.imageCaption}
              </span>
              <span className="shrink-0 font-semibold text-[#E5C985]">
                Nguồn ảnh: {currentStory.imageSource}
              </span>
            </div>
          </div>

          {/* Right Column (5 Cols): Quick 3-Point Summary + Single Quote + Source Badge */}
          <div key={`narrative-${currentStory.id}`} className="lg:col-span-5 space-y-5 animate-fadeSlideUp">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E5C985]/15 text-[#E5C985] font-semibold">
                  Tư liệu mở rộng
                </span>
                <span className="text-[#E2E8F0]/80">{currentStory.textbookRef}</span>
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight">
                {currentStory.title}
              </h3>
            </div>

            {/* Clean Single Quote (No Double Quotes) */}
            <blockquote className="py-1.5 pl-4 border-l-3 border-[#9C3B32]">
              <p className="font-serif italic text-base sm:text-lg text-[#E5C985] leading-snug">
                "{currentStory.quote}"
              </p>
            </blockquote>

            {/* Quick 3-Point Summary Block */}
            <div className="p-4 rounded-2xl bg-white/6 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5C985]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Tóm tắt nhanh (3 ý cốt lõi)</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#FAF8F1]/90 leading-relaxed">
                {currentStory.quickSummary.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-[#E5C985] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <button
                onClick={() => setSelectedStoryModal(currentStory)}
                className="px-6 py-3 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-white text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm hover:-translate-y-0.5 active:scale-98"
              >
                <span>Đọc trọn vẹn diễn biến &amp; ý nghĩa</span>
                <ArrowRight className="w-4 h-4 text-[#E5C985]" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Campaign Thumbnails Selector */}
        <div className="pt-2 pb-14">
          <div className="flex items-center justify-between mb-4 text-xs">
            <span className="font-semibold text-[#E5C985]">
              Chọn chiến dịch tiêu biểu để xem nhanh:
            </span>
            <span className="text-[#E2E8F0]/80 font-mono">4 mốc chiến dịch</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WARTIME_STORIES.map((story, idx) => {
              const isActive = idx === activeStoryIndex;
              return (
                <div
                  key={story.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  className="campaign-card-stagger text-left cursor-pointer group transition-transform hover:-translate-y-0.5 space-y-2.5"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStoryIndex(idx);
                    }
                  }}
                >
                  <div
                    className={`relative aspect-16/9 rounded-xl overflow-hidden bg-stone-900 transition-shadow duration-300 ${
                      isActive ? 'ring-2 ring-[#E5C985] shadow-lg' : 'ring-1 ring-white/12 group-hover:ring-white/35'
                    }`}
                  >
                    <img
                      src={story.imageUrl}
                      alt={story.title}
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        isActive ? 'contrast-110 scale-102' : 'opacity-85 group-hover:opacity-100 group-hover:scale-103'
                      }`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                      <div
                        className={`h-full bg-[#E5C985] origin-left transition-transform duration-500 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-40'
                        }`}
                      />
                    </div>
                    <h5
                      className={`font-playfair text-sm sm:text-base font-bold leading-snug line-clamp-2 transition-colors ${
                        isActive ? 'text-[#E5C985]' : 'text-white group-hover:text-[#E5C985]'
                      }`}
                    >
                      {story.title}
                    </h5>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaders Gallery: Names Only + Modal */}
        <div className="pt-8 border-t border-white/12">
          <div className="cinematic-scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans font-semibold text-[#E5C985] mb-1">
                <Shield className="w-4 h-4 text-[#C69A47]" />
                <span>Chân dung lãnh tụ &amp; kiến trúc sư độc lập</span>
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-black text-white">
                Những Người Đặt Nền Móng Cho Độc Lập Dân Tộc
              </h3>
            </div>
            <p className="text-xs font-sans text-[#E2E8F0]">
              Bấm vào ảnh chân dung để đọc tiểu sử chi tiết
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HISTORICAL_LEADERS.map((leader) => (
              <div
                key={leader.id}
                onClick={() => setSelectedLeader(leader)}
                className="leader-card-stagger group cursor-pointer text-left space-y-3 transition-transform duration-300 md:hover:-translate-y-1 active:scale-[0.99]"
              >
                <div className="overflow-hidden rounded-2xl bg-stone-900 shadow-md aspect-4/5">
                  <img
                    src={leader.imageUrl}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top grayscale-15 contrast-110 group-hover:grayscale-0 group-hover:scale-104 transition-all duration-700"
                  />
                </div>

                <div className="pt-0.5 space-y-1.5">
                  <h4 className="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-[#E5C985] transition-colors leading-snug">
                    {leader.name}
                  </h4>
                  <div className="h-[2px] w-12 bg-[#E5C985] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal 1: Full-Screen Wartime Story Reader */}
      {selectedStoryModal &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-fadeSlideUp"
            onClick={() => setSelectedStoryModal(null)}
          >
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F1] rounded-2xl shadow-2xl p-6 sm:p-8 text-left text-[#0A1418]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#0A1418]/12">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9C3B32]">
                  <span>Hồ sơ chiến dịch · Năm {selectedStoryModal.year}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#9C3B32]/10 text-[#9C3B32]">
                    Tư liệu mở rộng
                  </span>
                </div>
                <button
                  onClick={() => setSelectedStoryModal(null)}
                  className="w-8 h-8 rounded-full bg-[#0A1418] text-[#FAF8F1] hover:bg-[#9C3B32] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Đóng hồ sơ"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <span className="text-xs font-semibold text-[#3F4B4E] block mb-1">
                Tham chiếu: {selectedStoryModal.textbookRef}
              </span>
              <h3 className="font-playfair text-2xl sm:text-3xl font-black text-[#0A1418] mb-2">
                {selectedStoryModal.title}
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-[#9C3B32] mb-5">
                "{selectedStoryModal.quote}"
              </p>

              {/* Quick Summary inside Modal */}
              <div className="p-4 rounded-xl bg-[#F3EFE5] border-l-3 border-[#9C3B32] mb-6 space-y-2">
                <span className="text-xs font-bold text-[#9C3B32] block">
                  Tóm tắt nhanh (3 ý cốt lõi)
                </span>
                <ul className="space-y-1 text-xs sm:text-sm text-[#0A1418]">
                  {selectedStoryModal.quickSummary.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#9C3B32]">0{i + 1}.</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-xl mb-6 bg-stone-900 shadow-sm">
                <img
                  src={selectedStoryModal.imageUrl}
                  alt={selectedStoryModal.title}
                  className="w-full aspect-16/9 object-cover contrast-105"
                />
                <div className="text-xs text-[#3F4B4E] p-3 bg-[#F3EFE5] flex flex-wrap justify-between gap-2">
                  <span className="italic">{selectedStoryModal.imageCaption}</span>
                  <span className="font-semibold text-[#0A1418]">
                    Nguồn: {selectedStoryModal.imageSource}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#0A1418] leading-relaxed mb-6 font-sans">
                {selectedStoryModal.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="py-4 space-y-2 border-t border-[#0A1418]/10">
                <span className="text-xs font-bold text-[#9C3B32] block">
                  Những tấm gương anh dũng gắn liền
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedStoryModal.heroes.map((hero, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-[#0A1418] text-[#FAF8F1] text-xs font-medium">
                      {hero}
                    </span>
                  ))}
                </div>
              </div>

              <div className="py-3 text-sm text-[#3F4B4E] mb-4">
                <span className="font-bold text-[#0A1418] block mb-1">Ý nghĩa lịch sử</span>
                <p className="leading-relaxed">{selectedStoryModal.significance}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#0A1418]/15 mt-4">
                {prevStory ? (
                  <button
                    onClick={() => {
                      setSelectedStoryModal(prevStory);
                      setActiveStoryIndex(currentModalIndex - 1);
                    }}
                    className="px-4 py-2.5 rounded-full bg-[#F3EFE5] hover:bg-[#0A1418] text-[#0A1418] hover:text-[#FAF8F1] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer order-2 sm:order-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#9C3B32]" />
                    <span>Mốc {prevStory.year}</span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <div className="flex items-center justify-between sm:justify-end gap-2.5 order-1 sm:order-2">
                  <button
                    onClick={() => setSelectedStoryModal(null)}
                    className="px-5 py-2.5 rounded-full bg-[#0A1418] hover:bg-[#9C3B32] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Đóng hồ sơ
                  </button>

                  {nextStory && (
                    <button
                      onClick={() => {
                        setSelectedStoryModal(nextStory);
                        setActiveStoryIndex(currentModalIndex + 1);
                      }}
                      className="px-4 py-2.5 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Mốc {nextStory.year}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E5C985]" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Modal 2: Leaders Gallery */}
      <LeadersGalleryModal leader={selectedLeader} onClose={() => setSelectedLeader(null)} />
    </section>
  );
};
