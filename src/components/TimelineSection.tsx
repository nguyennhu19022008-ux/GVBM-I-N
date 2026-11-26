import React, { useState, useMemo } from 'react';
import {
  Search,
  Calendar,
  ChevronRight,
  Filter,
  ExternalLink,
  Download,
  Maximize2,
  BookOpen,
  Sparkles,
  User,
  GraduationCap,
} from 'lucide-react';
import { TIMELINE_EVENTS, PERIOD_FILTERS } from '../data/historyData';
import type { TimelineEvent } from '../data/historyData';

interface TimelineSectionProps {
  onSelectEventDetail: (event: TimelineEvent) => void;
  onGoToQuiz: (quizId?: string) => void;
  onGoToDownload: (resourceId?: string) => void;
}

const GRADE_FILTERS: { id: 'all' | '10' | '11' | '12'; label: string }[] = [
  { id: 'all', label: 'Tất cả khối lớp' },
  { id: '10', label: 'Khối 10' },
  { id: '11', label: 'Khối 11' },
  { id: '12', label: 'Khối 12' },
];

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  onSelectEventDetail,
  onGoToQuiz,
  onGoToDownload,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<'all' | '10' | '11' | '12'>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeEventId, setActiveEventId] = useState<string>(TIMELINE_EVENTS[0].id);

  // Filter events by grade, period, and search query
  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TIMELINE_EVENTS.filter((event) => {
      const matchGrade =
        selectedGrade === 'all' ||
        event.gradeLevel === selectedGrade ||
        event.gradeLevel === 'all';
      const matchPeriod = selectedPeriod === 'all' || event.period === selectedPeriod;
      const matchSearch =
        query === '' ||
        event.title.toLowerCase().includes(query) ||
        event.year.toLowerCase().includes(query) ||
        event.summary.toLowerCase().includes(query) ||
        event.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchGrade && matchPeriod && matchSearch;
    });
  }, [selectedGrade, selectedPeriod, searchQuery]);

  // Current active event for compact reading desk
  const activeEvent = useMemo(() => {
    const found = filteredEvents.find((e) => e.id === activeEventId);
    return found || filteredEvents[0] || TIMELINE_EVENTS[0];
  }, [filteredEvents, activeEventId]);

  const handleSelectEvent = (eventId: string) => {
    setActiveEventId(eventId);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const desk = document.getElementById('timeline-desk');
      if (desk) {
        desk.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section id="timeline-section" className="py-14 lg:py-20 bg-[#FAF8F1] text-left relative overflow-hidden">
      {/* Subtle archival atmosphere restricted away from text readability */}
      <div
        className="archival-parallax-bg will-change-transform absolute inset-x-0 top-0 h-[320px] pointer-events-none opacity-[0.06] select-none image-blend-fade-bottom"
        style={{
          backgroundImage: 'url(/images/duong-truong-son.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F1]/60 via-[#FAF8F1]/92 to-[#FAF8F1] pointer-events-none" />

      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-10 lg:px-14 relative z-10">
        {/* Section Header: Clean High-Contrast Editorial Masthead */}
        <div className="cinematic-scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-mono font-semibold tracking-wider text-[#9C3B32]">
              <Calendar className="w-4 h-4" />
              <span>Chương II • Trục thời gian lịch sử</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-black text-[#0A1418] tracking-tight">
              Dòng Chảy Lịch Sử Theo Tiến Trình
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3F4B4E] max-w-2xl font-sans leading-relaxed">
              Chọn khối lớp hoặc phân kỳ để lọc nhanh mốc kiến thức. Mỗi hồ sơ hiển thị tóm tắt 3 ý cốt lõi trước khi bạn mở toàn văn.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full lg:w-96">
            <input
              id="timeline-search"
              name="timelineSearch"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mốc năm, chiến dịch, nhân vật..."
              className="w-full pl-10 pr-14 py-2.5 rounded-full bg-white border border-[#0A1418]/20 focus:border-[#9C3B32] text-sm outline-none font-sans placeholder-[#3F4B4E]/75 text-[#0A1418] transition-all shadow-2xs"
            />
            <Search className="w-4 h-4 text-[#3F4B4E] absolute left-3.5 top-3" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-2.5 text-xs text-[#9C3B32] hover:text-[#0A1418] font-mono font-semibold cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>
        </div>

        {/* Grade Level Filter Tabs (Khối 10 / 11 / 12) */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#0A1418]/12">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#0A1418] mr-2">
            <GraduationCap className="w-4 h-4 text-[#9C3B32]" />
            <span>Khối lớp:</span>
          </div>
          {GRADE_FILTERS.map((grade) => {
            const active = selectedGrade === grade.id;
            return (
              <button
                key={grade.id}
                onClick={() => setSelectedGrade(grade.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#9C3B32] text-white shadow-2xs'
                    : 'bg-white text-[#2E383B] hover:text-[#0A1418] border border-[#0A1418]/15'
                }`}
              >
                {grade.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Year Scrubber */}
        <div className="my-4 border-b border-[#0A1418]/15 overflow-x-auto scrollbar-none flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#9C3B32] shrink-0 pb-2.5">
            <span>Niên đại:</span>
          </div>

          <div className="flex items-center gap-5 sm:gap-7 flex-1 overflow-x-auto scrollbar-none">
            {filteredEvents.map((item) => {
              const isActive = activeEvent?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectEvent(item.id)}
                  className={`relative pb-2.5 text-xs sm:text-sm font-mono transition-colors whitespace-nowrap cursor-pointer after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:origin-center after:transition-transform after:duration-300 ${
                    isActive
                      ? 'text-[#9C3B32] font-black after:bg-[#9C3B32] after:scale-x-100'
                      : 'text-[#3F4B4E] hover:text-[#0A1418] font-semibold after:bg-[#0A1418]/30 after:scale-x-0 hover:after:scale-x-60'
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0 pb-2.5">
            <span className="text-xs font-mono font-semibold text-[#3F4B4E]">
              {filteredEvents.length} mốc
            </span>
          </div>
        </div>

        {/* Period Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 text-xs font-sans scrollbar-none">
          <div className="flex items-center gap-1.5 text-[#0A1418] font-semibold shrink-0 mr-2">
            <Filter className="w-3.5 h-3.5 text-[#9C3B32]" />
            <span>Phân kỳ:</span>
          </div>

          {PERIOD_FILTERS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPeriod(tab.id)}
              className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer font-medium ${
                selectedPeriod === tab.id
                  ? 'bg-[#0A1418] text-[#FAF8F1] font-semibold shadow-2xs'
                  : 'bg-white text-[#2E383B] hover:text-[#0A1418] border border-[#0A1418]/12'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 4:8 Asymmetrical Editorial Spread */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white border border-[#0A1418]/12 p-8">
            <p className="text-sm font-sans text-[#3F4B4E]">
              Không tìm thấy sự kiện phù hợp với bộ lọc hiện tại.
            </p>
            <button
              onClick={() => {
                setSelectedGrade('all');
                setSelectedPeriod('all');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#9C3B32] text-white text-xs font-mono font-bold cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* Left 4 Columns: Compact Index */}
            <div className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pr-2 scrollbar-none">
              <div className="text-xs font-mono font-semibold text-[#9C3B32] mb-2.5 pb-1 flex items-center justify-between">
                <span>Danh sách mốc ({filteredEvents.length})</span>
                <span className="text-[#3F4B4E]">Chọn để xem tóm tắt</span>
              </div>

              {filteredEvents.map((evt) => {
                const isSelected = activeEvent?.id === evt.id;
                return (
                  <button
                    type="button"
                    key={evt.id}
                    onClick={() => handleSelectEvent(evt.id)}
                    className={`w-full p-4 rounded-2xl transition-all cursor-pointer text-left relative group border ${
                      isSelected
                        ? 'bg-white border-[#9C3B32]/35 shadow-xs'
                        : 'bg-white/70 border-transparent hover:bg-white hover:border-[#0A1418]/12'
                    }`}
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <span
                        className={`font-mono text-2xl font-black ${
                          isSelected ? 'text-[#9C3B32]' : 'text-[#0A1418] group-hover:text-[#9C3B32]'
                        }`}
                      >
                        {evt.year}
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#3F4B4E]">
                        Khối {evt.gradeLevel === 'all' ? '11 & 12' : evt.gradeLevel}
                      </span>
                    </div>

                    <h4
                      className={`font-playfair text-sm sm:text-base font-bold leading-snug ${
                        isSelected ? 'text-[#9C3B32]' : 'text-[#0A1418] group-hover:text-[#9C3B32]'
                      }`}
                    >
                      {evt.title}
                    </h4>

                    <p className="mt-1 text-xs text-[#3F4B4E] line-clamp-2 font-sans leading-relaxed">
                      {evt.summary}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between text-xs font-mono text-[#3F4B4E]">
                      <span>{evt.periodLabel}</span>
                      <span
                        className={`flex items-center gap-0.5 font-semibold ${
                          isSelected ? 'text-[#9C3B32]' : 'text-[#0A1418] group-hover:text-[#9C3B32]'
                        }`}
                      >
                        {isSelected ? 'Đang xem' : 'Chọn'} <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 8 Columns: Compact Reading Desk (Summary + Quick 3-Point Summary + Exam Tip + Modal Trigger) */}
            {activeEvent && (
              <div
                id="timeline-desk"
                key={`desk-${activeEvent.id}`}
                className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white border border-[#0A1418]/12 shadow-xs space-y-6 text-left relative overflow-hidden animate-fadeSlideUp"
              >
                {/* Desk Header Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0A1418]/10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3.5 py-1 rounded-full bg-[#9C3B32] text-white font-mono text-xs font-bold">
                      Hồ sơ {activeEvent.year}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F3EFE5] text-[#0A1418] font-mono text-xs font-semibold">
                      Khối {activeEvent.gradeLevel === 'all' ? '11 & 12' : activeEvent.gradeLevel}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#3F4B4E]">
                      {activeEvent.periodLabel} • {activeEvent.exactDate || activeEvent.year}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectEventDetail(activeEvent)}
                    className="px-4 py-1.5 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-xs font-mono font-bold text-white transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    title="Mở toàn văn hồ sơ"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Mở toàn văn hồ sơ</span>
                  </button>
                </div>

                {/* Title & Clean Summary (No artificial quotes) */}
                <div className="space-y-2.5">
                  <h3 className="font-playfair text-2xl sm:text-4xl font-black text-[#0A1418] leading-tight">
                    {activeEvent.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#1E292D] font-sans leading-relaxed">
                    {activeEvent.summary}
                  </p>
                </div>

                {/* Authentic Documentary Photograph + Explicit Image Source */}
                <div className="space-y-2">
                  <div className="relative aspect-21/9 rounded-2xl overflow-hidden bg-stone-900 shadow-md">
                    <img
                      src={activeEvent.imageUrl}
                      alt={activeEvent.title}
                      className="animate-editorialPhoto w-full h-full object-cover grayscale contrast-110 hover:scale-103 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-white text-xs">
                      <span className="italic font-sans text-white/95 drop-shadow">
                        {activeEvent.imageCaption}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-[#E5C985] bg-black/70 px-2.5 py-0.5 rounded-full">
                        Nguồn: {activeEvent.imageSource}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick 3-Point Summary with Explicit Textbook Reference */}
                <div className="p-5 rounded-2xl bg-[#FAF8F1] border border-[#0A1418]/12 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-playfair text-base font-bold text-[#0A1418] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#9C3B32]" />
                      <span>Tóm tắt nhanh (3 ý cốt lõi)</span>
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0A1418] text-[#FAF8F1] text-xs font-mono font-semibold">
                      Chuẩn SGK GDPT 2018 · {activeEvent.textbookRef}
                    </span>
                  </div>
                  <ul className="space-y-2 text-sm text-[#0A1418] font-sans">
                    {activeEvent.quickSummary.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs font-bold text-[#9C3B32] shrink-0 mt-1">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Concise Exam Tip & Key Figures */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div className="py-2.5 pl-4 border-l-3 border-[#9C3B32] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#9C3B32]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Tư liệu mở rộng & Trọng tâm ôn thi</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#0A1418] font-sans leading-relaxed">
                      {activeEvent.examTips}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-[#0A1418] flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#486D5D]" />
                      <span>Nhân vật lịch sử tiêu biểu:</span>
                    </span>
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {activeEvent.keyFigures.map((fig, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#F3EFE5] text-[#0A1418] text-xs font-sans font-medium border border-[#0A1418]/10"
                        >
                          {fig}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-5 border-t border-[#0A1418]/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectEventDetail(activeEvent)}
                    className="px-5 py-2.5 rounded-full bg-[#0A1418] hover:bg-[#1E292D] text-[#FAF8F1] text-xs font-mono font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#E5C985]" />
                    <span>Đọc toàn văn (Bối cảnh, Diễn biến, Ý nghĩa)</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onGoToDownload(activeEvent.relatedResourceId)}
                      className="px-4 py-2 rounded-full bg-[#0A1418]/6 hover:bg-[#0A1418]/12 text-[#0A1418] hover:text-[#9C3B32] text-xs font-mono font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#9C3B32]" />
                      <span>Tải đề cương</span>
                    </button>

                    <button
                      onClick={() => onGoToQuiz(activeEvent.relatedQuizId)}
                      className="px-5 py-2 rounded-full bg-[#9C3B32] hover:bg-[#7A2820] text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <span>Luyện trắc nghiệm</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#E5C985]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
