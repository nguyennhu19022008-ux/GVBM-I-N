-- =========================================================================
-- SUPABASE DATABASE SCHEMA FOR "ĐAM MÊ LỊCH SỬ"
-- Run this SQL once in Supabase Dashboard -> SQL Editor
-- =========================================================================

-- 1. Bảng lưu trữ học liệu & đề thi do Giáo viên đăng tải
CREATE TABLE IF NOT EXISTS public.curriculum_resources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  grade TEXT NOT NULL CHECK (grade IN ('10', '11', '12')),
  category TEXT NOT NULL CHECK (category IN ('homework', 'exam', 'slide', 'quiz', 'article', 'video')),
  period TEXT NOT NULL,
  period_facet TEXT,
  description TEXT NOT NULL,
  format TEXT NOT NULL CHECK (format IN ('DOCX', 'PDF', 'PPTX', 'QUIZ', 'VIDEO', 'ARTICLE', 'LINK')),
  file_size TEXT NOT NULL,
  downloads_count INTEGER DEFAULT 0,
  author TEXT NOT NULL DEFAULT 'GVBM Bùi Thị Điền',
  created_at TEXT NOT NULL,
  has_answer_key BOOLEAN DEFAULT true,
  highlights JSONB DEFAULT '[]'::jsonb,
  full_content_preview JSONB,
  external_url TEXT,
  article_body TEXT,
  cover_image TEXT,
  inserted_at TIMESTAMPTZ DEFAULT now()
);

-- Migration bổ sung cho bảng đã tồn tại từ trước (Bài báo, Video, Slide)
ALTER TABLE public.curriculum_resources ADD COLUMN IF NOT EXISTS external_url TEXT;
ALTER TABLE public.curriculum_resources ADD COLUMN IF NOT EXISTS article_body TEXT;
ALTER TABLE public.curriculum_resources ADD COLUMN IF NOT EXISTS cover_image TEXT;
ALTER TABLE public.curriculum_resources DROP CONSTRAINT IF EXISTS curriculum_resources_category_check;
ALTER TABLE public.curriculum_resources ADD CONSTRAINT curriculum_resources_category_check CHECK (category IN ('homework', 'exam', 'slide', 'quiz', 'article', 'video'));
ALTER TABLE public.curriculum_resources DROP CONSTRAINT IF EXISTS curriculum_resources_format_check;
ALTER TABLE public.curriculum_resources ADD CONSTRAINT curriculum_resources_format_check CHECK (format IN ('DOCX', 'PDF', 'PPTX', 'QUIZ', 'VIDEO', 'ARTICLE', 'LINK'));

-- 2. Bảng lưu trữ phản hồi / báo lỗi từ Học sinh gửi về Bàn Quản Trị
CREATE TABLE IF NOT EXISTS public.student_feedback (
  id TEXT PRIMARY KEY,
  student_name TEXT,
  student_email TEXT,
  resource_id TEXT,
  resource_title TEXT NOT NULL,
  issue_type TEXT NOT NULL DEFAULT 'khac',
  description TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'resolved')),
  resolved_at TEXT,
  teacher_reply TEXT,
  inserted_at TIMESTAMPTZ DEFAULT now()
);

-- Bổ sung cột teacher_reply nếu bảng đã tồn tại từ trước
ALTER TABLE public.student_feedback ADD COLUMN IF NOT EXISTS teacher_reply TEXT;

-- Bật Row Level Security (RLS) và mở quyền đọc/ghi công khai cho ứng dụng tĩnh
ALTER TABLE public.curriculum_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_feedback ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read resources" ON public.curriculum_resources;
CREATE POLICY "Allow public read resources" ON public.curriculum_resources FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert resources" ON public.curriculum_resources;
CREATE POLICY "Allow public insert resources" ON public.curriculum_resources FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update resources" ON public.curriculum_resources;
CREATE POLICY "Allow public update resources" ON public.curriculum_resources FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete resources" ON public.curriculum_resources;
CREATE POLICY "Allow public delete resources" ON public.curriculum_resources FOR DELETE USING (true);

DROP POLICY IF EXISTS "Allow public read feedback" ON public.student_feedback;
CREATE POLICY "Allow public read feedback" ON public.student_feedback FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert feedback" ON public.student_feedback;
CREATE POLICY "Allow public insert feedback" ON public.student_feedback FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update feedback" ON public.student_feedback;
CREATE POLICY "Allow public update feedback" ON public.student_feedback FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete feedback" ON public.student_feedback;
CREATE POLICY "Allow public delete feedback" ON public.student_feedback FOR DELETE USING (true);
