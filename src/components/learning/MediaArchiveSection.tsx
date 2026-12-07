import React, { useState, useEffect } from 'react';
import {
  Play,
  Newspaper,
  Presentation,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  Eye,
  AlertTriangle,
  Film,
} from 'lucide-react';
import type { CurriculumResource } from '../../data/curriculumData';
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl, isValidHttpUrl } from '../../utils/mediaUtils';

interface MediaArchiveSectionProps {
  resources: CurriculumResource[];
  bookmarkedIds: string[];
  completedIds: string[];
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onPreview: (res: CurriculumResource) => void;
  onReportIssue: (res: CurriculumResource) => void;
}

const MEDIA_CATEGORIES = new Set(['video', 'article', 'slide']);

export const MediaArchiveSection: React.FC<MediaArchiveSectionProps> = ({
  resources,
  bookmarkedIds,
  completedIds,
  onToggleBookmark,
  onToggleComplete,
  onPreview,
  onReportIssue,
}) => {
  const mediaResources = resources.filter((r) => MEDIA_CATEGORIES.has(r.category));
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (mediaResources.length === 0) {
      setSelectedId(null);
      return;
    }
    const stillExists = mediaResources.some((m) => m.id === selectedId);
    if (!stillExists) {
      const preferredVideo = mediaResources.find((m) => m.category === 'video') || mediaResources[0];
      setSelectedId(preferredVideo.id);
    }
  }, [mediaResources, selectedId]);

  if (mediaResources.length === 0) {
    return (
      <section className="py-6 border-t border-[#0A1418]/15 text-left">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b-2 border-[#0A1418] mb-6">
          <h3 className="font-playfair text-2xl sm:text-3xl font-black text-[#0A1418]">
            Góc Đọc Sử, Video Tư Liệu &amp; Slide Bài Giảng
          </h3>
          <span className="text-xs font-mono text-[#687477]">0 HỌC LIỆU ĐA PHƯƠNG TIỆN</span>
        </div>
        <p className="text-sm font-sans text-[#4A5558] py-4">
          Chưa có bài báo lịch sử, video tư liệu hoặc slide bài giảng nào trong chuyên đề này. Giáo viên có thể bổ sung trực tiếp từ Bàn Quản Trị.
        </p>
      </section>
    );
  }

  const featured = mediaResources.find((m) => m.id === selectedId) || mediaResources[0];
  const featuredEmbedUrl = getYouTubeEmbedUrl(featured.externalUrl);
  const featuredThumbUrl = featured.coverImage || getYouTubeThumbnailUrl(featured.externalUrl);

  const getCategoryMeta = (cat: CurriculumResource['category']) => {
    if (cat === 'video') {
      return {
        label: 'VIDEO TƯ LIỆU',
        badgeClass: 'bg-[#0A1418] text-[#E5C985]',
        Icon: Film,
      };
    }
    if (cat === 'article') {
      return {
        label: 'BÀI BÁO LỊCH SỬ',
        badgeClass: 'bg-[#9C3B32]/12 text-[#9C3B32]',
        Icon: Newspaper,
      };
    }
    return {
      label: 'SLIDE BÀI GIẢNG',
      badgeClass: 'bg-[#1B4931]/12 text-[#1B4931]',
      Icon: Presentation,
    };
  };

  const featuredMeta = getCategoryMeta(featured.category);

  return (
    <section className="pt-2 pb-6 text-left">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b-2 border-[#0A1418] mb-7">
        <div>
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#9C3B32] uppercase block mb-1">
            TƯ LIỆU ĐA PHƯƠNG TIỆN • ĐỌC &amp; XEM TRỰC TIẾP
          </span>
          <h3 className="font-playfair text-2xl sm:text-3xl font-black text-[#0A1418] tracking-tight">
            Góc Đọc Sử, Video Tư Liệu &amp; Slide Bài Giảng
          </h3>
        </div>
        <span className="text-xs font-mono text-[#4A5558]">
          {mediaResources.length} HỌC LIỆU • CHỌN MỤC ĐỂ XEM NGAY
        </span>
      </div>

      {/* Editorial Split 16:9 Stage (60% Left Stage / 40% Right Index) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Featured Stage */}
        <div className="lg:col-span-7 space-y-4">
          {featuredEmbedUrl ? (
            <div className="w-full aspect-video bg-[#0A1418] border border-[#0A1418] overflow-hidden">
              <iframe
                key={featured.id}
                src={featuredEmbedUrl}
                title={featured.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full bg-[#F3EFE5]/80 border border-[#0A1418]/20 p-6 sm:p-8 space-y-4">
              {featuredThumbUrl && (
                <img
                  src={featuredThumbUrl}
                  alt={featured.title}
                  className="w-full aspect-video object-cover border border-[#0A1418]/15"
                />
              )}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className={`px-2.5 py-0.5 font-bold ${featuredMeta.badgeClass}`}>
                  {featuredMeta.label}
                </span>
                <span className="text-[#4A5558]">{featured.period}</span>
              </div>
              <h4 className="font-playfair text-2xl sm:text-3xl font-black text-[#0A1418] leading-snug">
                {featured.title}
              </h4>
              <p className="text-sm sm:text-base font-sans text-[#0A1418]/85 leading-relaxed">
                {featured.articleBody
                  ? `${featured.articleBody.slice(0, 380)}${featured.articleBody.length > 380 ? '...' : ''}`
                  : featured.description}
              </p>
            </div>
          )}

          {/* Featured Metadata & Actions Bar */}
          <div className="pt-2 border-t border-[#0A1418]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              {featuredEmbedUrl && (
                <h4 className="font-playfair text-xl font-bold text-[#0A1418] leading-snug">
                  {featured.title}
                </h4>
              )}
              <p className="text-xs font-mono text-[#4A5558]">
                {featured.author} • {featured.period} • {featured.createdAt}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onPreview(featured)}
                className="px-4 py-2 bg-[#0A1418] hover:bg-[#9C3B32] text-[#FAF8F1] text-xs font-mono font-bold uppercase transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{featured.category === 'article' ? 'Đọc toàn văn' : 'Xem chi tiết'}</span>
              </button>

              {isValidHttpUrl(featured.externalUrl) && (
                <a
                  href={featured.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 border border-[#0A1418]/30 hover:border-[#9C3B32] text-[#0A1418] hover:text-[#9C3B32] text-xs font-mono font-bold uppercase transition-colors inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Mở nguồn gốc</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Editorial List */}
        <div className="lg:col-span-5 lg:border-l lg:border-[#0A1418]/18 lg:pl-8 divide-y divide-[#0A1418]/14">
          {mediaResources.map((item) => {
            const meta = getCategoryMeta(item.category);
            const IconComp = meta.Icon;
            const isSelected = item.id === featured.id;
            const isBookmarked = bookmarkedIds.includes(item.id);
            const isCompleted = completedIds.includes(item.id);

            return (
              <article
                key={item.id}
                className={`py-4 first:pt-0 last:pb-0 transition-colors ${
                  isSelected ? 'bg-[#F3EFE5]/60 -mx-3 px-3' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${meta.badgeClass}`}
                  >
                    <IconComp className="w-3 h-3" />
                    <span>
                      {meta.label} • {item.format}
                    </span>
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      className={`p-1 transition-colors cursor-pointer ${
                        isBookmarked ? 'text-[#9C3B32]' : 'text-[#4A5558] hover:text-[#0A1418]'
                      }`}
                      title={isBookmarked ? 'Bỏ lưu' : 'Lưu học liệu'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleComplete(item.id)}
                      className={`p-1 transition-colors cursor-pointer ${
                        isCompleted ? 'text-[#1B4931]' : 'text-[#4A5558] hover:text-[#1B4931]'
                      }`}
                      title={isCompleted ? 'Đã học xong' : 'Đánh dấu đã học'}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onReportIssue(item)}
                      className="p-1 text-[#4A5558] hover:text-[#9C3B32] transition-colors cursor-pointer"
                      title="Báo lỗi liên kết / nội dung"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="text-left w-full group cursor-pointer"
                >
                  <h4
                    className={`font-playfair text-lg font-bold leading-snug mb-1 transition-colors ${
                      isSelected ? 'text-[#9C3B32]' : 'text-[#0A1418] group-hover:text-[#9C3B32]'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm font-sans text-[#4A5558] line-clamp-2 leading-relaxed mb-2">
                    {item.description}
                  </p>
                </button>

                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#687477]">
                    {item.period} • {item.createdAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      if (item.category !== 'video' || !getYouTubeEmbedUrl(item.externalUrl)) {
                        onPreview(item);
                      }
                    }}
                    className="font-bold text-[#9C3B32] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {item.category === 'video' ? (
                      <>
                        <Play className="w-3 h-3" />
                        <span>Phát trên khung chính</span>
                      </>
                    ) : item.category === 'article' ? (
                      <span>Đọc toàn bài</span>
                    ) : (
                      <span>Xem &amp; tải slide</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
