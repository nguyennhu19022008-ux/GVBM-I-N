import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import type { GradeLevel, ResourceCategory } from '../../data/curriculumData';
import { PERIOD_FACETS_BY_GRADE } from '../../data/curriculumData';

export type FilterCategoryTab = ResourceCategory | 'all' | 'media';

export interface GradeFilterBarProps {
  activeGrade: GradeLevel;
  activeCategory: FilterCategoryTab;
  onSelectCategory: (cat: FilterCategoryTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activePeriodFacet: string;
  onSelectPeriodFacet: (facetId: string) => void;
  activeStatusFilter: 'all' | 'bookmarked' | 'completed' | 'unattempted';
  onSelectStatusFilter: (status: 'all' | 'bookmarked' | 'completed' | 'unattempted') => void;
  bookmarkedCount: number;
  completedCount: number;
  unattemptedCount: number;
}

const CATEGORY_TABS: {
  id: FilterCategoryTab;
  label: string;
  activeText: string;
  hoverText: string;
  indicatorColor: string;
}[] = [
  { id: 'all', label: 'Tất cả', activeText: 'text-[#0A1418]', hoverText: 'hover:text-[#0A1418]', indicatorColor: '#0A1418' },
  { id: 'homework', label: 'Bài tập tuần', activeText: 'text-[#1B4931]', hoverText: 'hover:text-[#1B4931]', indicatorColor: '#1B4931' },
  { id: 'exam', label: 'Đề thi & Ma trận', activeText: 'text-[#9C3B32]', hoverText: 'hover:text-[#9C3B32]', indicatorColor: '#9C3B32' },
  { id: 'media', label: 'Bài báo, Video & Slide', activeText: 'text-[#9C3B32]', hoverText: 'hover:text-[#9C3B32]', indicatorColor: '#9C3B32' },
  { id: 'quiz', label: 'Khảo thí Online', activeText: 'text-[#B47818]', hoverText: 'hover:text-[#B47818]', indicatorColor: '#B47818' },
];

export const GradeFilterBar: React.FC<GradeFilterBarProps> = ({
  activeGrade,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activePeriodFacet,
  onSelectPeriodFacet,
  activeStatusFilter,
  onSelectStatusFilter,
  bookmarkedCount,
  completedCount,
  unattemptedCount,
}) => {
  const currentFacets = PERIOD_FACETS_BY_GRADE[activeGrade] || [];
  const tabsRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<FilterCategoryTab, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  const updateIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[activeCategory];
    if (activeBtn) {
      setIndicator({ left: activeBtn.offsetLeft, width: activeBtn.offsetWidth });
    }
  }, [activeCategory]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  const activeTabMeta = CATEGORY_TABS.find((t) => t.id === activeCategory) || CATEGORY_TABS[0];

  return (
    <div className="w-full text-left border-b border-[#0A1418]/12 pb-3 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
      {/* Clean Underline Tabs with Sliding Active Hairline */}
      <div
        ref={tabsRef}
        className="relative flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[tab.id] = el;
              }}
              onClick={() => onSelectCategory(tab.id)}
              className={`pb-2 text-xs sm:text-sm font-sans whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive ? `${tab.activeText} font-bold` : `text-[#4A5558] ${tab.hoverText} font-medium`
              }`}
            >
              {tab.label}
            </button>
          );
        })}

        {/* Sliding Indicator */}
        {indicator.width > 0 && (
          <div
            className="absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ease-out pointer-events-none"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              backgroundColor: activeTabMeta.indicatorColor,
            }}
          />
        )}
      </div>

      {/* Compact Inline Search & Dropdowns */}
      <div className="flex flex-wrap items-center gap-2.5 text-xs font-sans">
        <div className="relative flex-1 sm:w-64 sm:flex-none">
          <input
            id="hub-search"
            name="hubSearch"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Tìm bài Khối ${activeGrade}...`}
            className="w-full pl-9 pr-12 py-2 rounded-full bg-white border border-[#0A1418]/12 focus:border-[#9C3B32] text-xs font-sans outline-none placeholder-[#4A5558]/70 text-[#0A1418] transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-[#4A5558] absolute left-3.5 top-2.5" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3.5 top-2 text-xs text-[#9C3B32] font-semibold cursor-pointer"
            >
              Xóa
            </button>
          )}
        </div>

        <select
          aria-label="Lọc theo chuyên đề"
          value={activePeriodFacet}
          onChange={(e) => onSelectPeriodFacet(e.target.value)}
          className="px-3.5 py-2 rounded-full bg-white border border-[#0A1418]/12 focus:border-[#9C3B32] text-xs text-[#0A1418] outline-none cursor-pointer transition-colors"
        >
          {currentFacets.map((facet) => (
            <option key={facet.id} value={facet.id}>
              {facet.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Lọc theo tiến độ"
          value={activeStatusFilter}
          onChange={(e) =>
            onSelectStatusFilter(e.target.value as 'all' | 'bookmarked' | 'completed' | 'unattempted')
          }
          className="px-3.5 py-2 rounded-full bg-white border border-[#0A1418]/12 focus:border-[#9C3B32] text-xs text-[#0A1418] outline-none cursor-pointer transition-colors"
        >
          <option value="all">Trạng thái: Tất cả</option>
          <option value="bookmarked">Đã lưu ({bookmarkedCount})</option>
          <option value="completed">Đã làm ({completedCount})</option>
          <option value="unattempted">Chưa làm ({unattemptedCount})</option>
        </select>
      </div>
    </div>
  );
};
