import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import type { PortalView } from './components/Navbar';
import { PortalLandingView } from './components/portal/PortalLandingView';
import { LearningHubView } from './components/learning/LearningHubView';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { AdminPinModal } from './components/admin/AdminPinModal';
import type { AuthModalMode } from './components/admin/AdminPinModal';
import { TimelineDetailModal } from './components/TimelineDetailModal';
import { QuizModal } from './components/QuizModal';
import { Footer } from './components/Footer';

import type { TimelineEvent } from './data/historyData';
import type { QuizExam } from './data/quizData';
import type { CurriculumResource, GradeLevel } from './data/curriculumData';
import type { StudentFeedback } from './data/feedbackData';
import { INITIAL_FEEDBACK_LIST } from './data/feedbackData';
import { QUIZ_EXAMS } from './data/quizData';
import {
  isSupabaseConfigured,
  fetchCloudResources,
  insertCloudResource,
  updateCloudResource,
  deleteCloudResource,
  fetchCloudFeedback,
  insertCloudFeedback,
  resolveCloudFeedback,
} from './services/supabaseService';
import {
  TEACHER_EMAIL_STORAGE_KEY,
  supabaseAuthClient,
  signOutTeacher,
} from './services/teacherAuthService';

export function App() {
  // Current Active Main Zone
  const [currentView, setCurrentView] = useState<PortalView>('portal');
  const [learningGrade, setLearningGrade] = useState<GradeLevel>('12');
  const [hasSelectedGrade, setHasSelectedGrade] = useState<boolean>(false);

  // Teacher Auth Protection State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('email_login');
  const [currentTeacherEmail, setCurrentTeacherEmail] = useState<string>('');
  const [currentTeacherName, setCurrentTeacherName] = useState<string>('GVBM Bùi Thị Điền');

  // Dynamic Custom Resources (Added by teacher)
  const [customResources, setCustomResources] = useState<CurriculumResource[]>([]);

  // Student Feedback Reports State
  const [feedbackList, setFeedbackList] = useState<StudentFeedback[]>([]);

  // Selected Timeline Event for Modal Reader
  const [selectedTimelineEvent, setSelectedTimelineEvent] = useState<TimelineEvent | null>(null);

  // Selected Quiz Exam for Testing Room
  const [selectedExam, setSelectedExam] = useState<QuizExam | null>(null);

  // Load persistent states on mount & sync with Supabase if configured
  useEffect(() => {
    try {
      // 0. Admin session restore
      if (sessionStorage.getItem('dam_me_lich_su_admin_auth') === 'true') {
        setIsAdminAuthenticated(true);
        const savedEmail = sessionStorage.getItem(TEACHER_EMAIL_STORAGE_KEY);
        if (savedEmail) {
          setCurrentTeacherEmail(savedEmail);
        }
      }

      // 1. Custom Resources (local fallback)
      const storedRes = localStorage.getItem('dam_me_lich_su_custom_res');
      if (storedRes) {
        setCustomResources(JSON.parse(storedRes));
      }

      // 2. Feedback Reports (local fallback, purge legacy sample/test records)
      const legacySampleFeedbackIds = new Set(['fb-01', 'fb-02', 'fb-03', 'test-feedback-check', 'test-probe-fb']);
      const storedFeedback = localStorage.getItem('dam_me_lich_su_feedback');
      if (storedFeedback) {
        const parsedFb: StudentFeedback[] = JSON.parse(storedFeedback);
        const cleanedFb = Array.isArray(parsedFb)
          ? parsedFb.filter((item) => !legacySampleFeedbackIds.has(item.id))
          : [];
        setFeedbackList(cleanedFb);
        if (cleanedFb.length !== (Array.isArray(parsedFb) ? parsedFb.length : 0)) {
          localStorage.setItem('dam_me_lich_su_feedback', JSON.stringify(cleanedFb));
        }
      } else {
        setFeedbackList(INITIAL_FEEDBACK_LIST);
      }
    } catch (err) {
      console.warn('Error reading stored state:', err);
    }

    // 3. URL Hash Routing & Browser Navigation Sync
    const syncViewFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'learning' || hash === 'admin' || hash === 'portal') {
        if (hash === 'admin') {
          if (sessionStorage.getItem('dam_me_lich_su_admin_auth') === 'true') {
            setCurrentView('admin');
          } else {
            setIsAdminPinModalOpen(true);
          }
        } else {
          setCurrentView(hash as PortalView);
        }
      }
    };

    syncViewFromHash();
    window.addEventListener('hashchange', syncViewFromHash);

    // 4. Cloud sync with Supabase (if configured) - Anti Data-Loss Smart Merge
    if (isSupabaseConfigured) {
      fetchCloudResources().then((cloudRes) => {
        if (cloudRes && cloudRes.length > 0) {
          setCustomResources((prevLocal) => {
            const map = new Map<string, CurriculumResource>();
            prevLocal.forEach((r) => map.set(r.id, r));
            cloudRes.forEach((r) => map.set(r.id, r));
            const merged = Array.from(map.values());
            try {
              localStorage.setItem('dam_me_lich_su_custom_res', JSON.stringify(merged));
            } catch (e) {
              console.warn(e);
            }
            return merged;
          });
        }
      });

      fetchCloudFeedback().then((cloudFb) => {
        if (cloudFb && cloudFb.length > 0) {
          setFeedbackList((prevLocal) => {
            const map = new Map<string, StudentFeedback>();
            prevLocal.forEach((fb) => map.set(fb.id, fb));
            cloudFb.forEach((fb) => map.set(fb.id, fb));
            const merged = Array.from(map.values());
            try {
              localStorage.setItem('dam_me_lich_su_feedback', JSON.stringify(merged));
            } catch (e) {
              console.warn(e);
            }
            return merged;
          });
        }
      });
    }

    // 5. Supabase Auth session & Password Recovery link handler
    supabaseAuthClient.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user?.email) {
        setIsAdminAuthenticated(true);
        setCurrentTeacherEmail(user.email);
        const metaName = user.user_metadata?.full_name as string | undefined;
        if (metaName) setCurrentTeacherName(metaName);
        sessionStorage.setItem('dam_me_lich_su_admin_auth', 'true');
        sessionStorage.setItem(TEACHER_EMAIL_STORAGE_KEY, user.email);
      }
    });

    const { data: authListener } = supabaseAuthClient.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setAuthModalMode('recovery');
        setIsAdminPinModalOpen(true);
        if (session?.user?.email) {
          setCurrentTeacherEmail(session.user.email);
        }
      } else if (event === 'SIGNED_IN' && session?.user?.email) {
        setIsAdminAuthenticated(true);
        setCurrentTeacherEmail(session.user.email);
        const metaName = session.user.user_metadata?.full_name as string | undefined;
        if (metaName) setCurrentTeacherName(metaName);
        sessionStorage.setItem('dam_me_lich_su_admin_auth', 'true');
        sessionStorage.setItem(TEACHER_EMAIL_STORAGE_KEY, session.user.email);
      }
    });

    return () => {
      window.removeEventListener('hashchange', syncViewFromHash);
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Sync custom resources to localStorage + Supabase Cloud
  const handleAddResource = (newRes: CurriculumResource) => {
    const updated = [newRes, ...customResources];
    setCustomResources(updated);
    try {
      localStorage.setItem('dam_me_lich_su_custom_res', JSON.stringify(updated));
    } catch (err) {
      console.warn('Cannot save custom resources:', err);
    }
    void insertCloudResource(newRes);
  };

  const handleUpdateResource = (updatedRes: CurriculumResource) => {
    const updated = customResources.map((r) => (r.id === updatedRes.id ? updatedRes : r));
    setCustomResources(updated);
    try {
      localStorage.setItem('dam_me_lich_su_custom_res', JSON.stringify(updated));
    } catch (err) {
      console.warn('Cannot update custom resources:', err);
    }
    void updateCloudResource(updatedRes);
  };

  const handleDeleteResource = (id: string) => {
    const updated = customResources.filter((r) => r.id !== id);
    setCustomResources(updated);
    try {
      localStorage.setItem('dam_me_lich_su_custom_res', JSON.stringify(updated));
    } catch (err) {
      console.warn('Cannot update custom resources:', err);
    }
    void deleteCloudResource(id);
  };

  // Sync feedback to localStorage + Supabase Cloud
  const handleSubmitFeedback = (fb: Omit<StudentFeedback, 'id' | 'createdAt' | 'status'>) => {
    const newFeedback: StudentFeedback = {
      ...fb,
      id: `fb-${Date.now()}`,
      createdAt: new Date().toLocaleString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending',
    };

    const updated = [newFeedback, ...feedbackList];
    setFeedbackList(updated);
    try {
      localStorage.setItem('dam_me_lich_su_feedback', JSON.stringify(updated));
    } catch (err) {
      console.warn('Cannot save feedback:', err);
    }
    void insertCloudFeedback(newFeedback);
  };

  const handleResolveFeedback = (id: string, teacherReply?: string) => {
    const resolvedAt = new Date().toISOString();
    const updated = feedbackList.map((f) =>
      f.id === id ? { ...f, status: 'resolved' as const, resolvedAt, teacherReply: teacherReply || f.teacherReply } : f
    );
    setFeedbackList(updated);
    try {
      localStorage.setItem('dam_me_lich_su_feedback', JSON.stringify(updated));
    } catch (err) {
      console.warn('Cannot update feedback:', err);
    }
    void resolveCloudFeedback(id, resolvedAt, teacherReply);
  };

  // View Navigation
  const handleNavigateView = (view: PortalView) => {
    if (view === 'admin' && !isAdminAuthenticated) {
      setAuthModalMode('email_login');
      setIsAdminPinModalOpen(true);
      return;
    }
    setCurrentView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToGrade = (grade: GradeLevel) => {
    setLearningGrade(grade);
    setHasSelectedGrade(true);
    setCurrentView('learning');
    window.location.hash = 'learning';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminPinSuccess = (teacherInfo?: { email?: string; fullName?: string }) => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('dam_me_lich_su_admin_auth', 'true');
    if (teacherInfo?.email) {
      setCurrentTeacherEmail(teacherInfo.email);
      sessionStorage.setItem(TEACHER_EMAIL_STORAGE_KEY, teacherInfo.email);
    }
    if (teacherInfo?.fullName) {
      setCurrentTeacherName(teacherInfo.fullName);
    }
    setIsAdminPinModalOpen(false);
    setAuthModalMode('email_login');
    setCurrentView('admin');
    window.location.hash = 'admin';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentTeacherEmail('');
    void signOutTeacher();
    setCurrentView('portal');
    window.location.hash = 'portal';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = (exam: QuizExam) => {
    setSelectedExam(exam);
  };

  const handleGoToQuizByTopic = (quizId?: string) => {
    const targetExam = QUIZ_EXAMS.find((q) => q.id === quizId) || QUIZ_EXAMS[0];
    handleStartExam(targetExam);
  };

  const handleGoToDownloadByTopic = (_resourceId?: string) => {
    setCurrentView('learning');
    window.location.hash = 'learning';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#0A1418] flex flex-col font-sans selection:bg-[#E5C985]/30 selection:text-[#0A1418] w-full max-w-full overflow-x-hidden">
      
      {/* Top Broadsheet Masthead */}
      <Navbar
        currentView={currentView}
        onChangeView={handleNavigateView}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      {/* Main View Router with Smooth GPU Page Transition */}
      <main className="w-full flex-1">
        <div key={currentView} className="animate-pageEnter">
          {/* VIEW 1: CỔNG KẾT NỐI (LANDING PAGE NHẬT BÁO KÝ ỨC) */}
          {currentView === 'portal' && (
            <PortalLandingView
              customResources={customResources}
              onGoToGrade={handleGoToGrade}
              onGoToLearning={() => handleNavigateView('learning')}
              onSelectTimelineEvent={(evt) => setSelectedTimelineEvent(evt)}
              onGoToQuizByTopic={handleGoToQuizByTopic}
              onGoToDownloadByTopic={handleGoToDownloadByTopic}
            />
          )}

          {/* VIEW 2: GIẢNG ĐƯỜNG HỌC TẬP & TƯƠNG TÁC (KHỐI 10 - 11 - 12) */}
          {currentView === 'learning' && (
            <LearningHubView
              initialGrade={learningGrade}
              hasSelectedGrade={hasSelectedGrade}
              onConfirmGrade={(g) => {
                setLearningGrade(g);
                setHasSelectedGrade(true);
              }}
              onResetGradeSelection={() => setHasSelectedGrade(false)}
              onSelectExam={handleStartExam}
              onSubmitFeedback={handleSubmitFeedback}
              customResources={customResources}
            />
          )}

          {/* VIEW 3: KHU VỰC QUẢN TRỊ GIÁO VIÊN (ADMIN DASHBOARD) */}
          {currentView === 'admin' && isAdminAuthenticated && (
            <AdminDashboardView
              resources={customResources}
              feedbackList={feedbackList}
              currentTeacherEmail={currentTeacherEmail}
              currentTeacherName={currentTeacherName}
              onAddResource={handleAddResource}
              onUpdateResource={handleUpdateResource}
              onDeleteResource={handleDeleteResource}
              onResolveFeedback={handleResolveFeedback}
              onLogout={handleAdminLogout}
            />
          )}
        </div>
      </main>

      {/* Footer 16:9 Full-Bleed */}
      <Footer
        onNavigateView={handleNavigateView}
        onSelectGrade={handleGoToGrade}
      />

      {/* Modal 1: Teacher Email/Pass & Password Recovery Login */}
      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        initialMode={authModalMode}
        onSuccess={handleAdminPinSuccess}
        onCancel={() => {
          setIsAdminPinModalOpen(false);
          setAuthModalMode('email_login');
        }}
      />

      {/* Modal 2: Full-Screen Archival Event Reader (Timeline) */}
      <TimelineDetailModal
        event={selectedTimelineEvent}
        onClose={() => setSelectedTimelineEvent(null)}
        onGoToQuiz={handleGoToQuizByTopic}
        onGoToDownload={handleGoToDownloadByTopic}
      />

      {/* Modal 3: 16:9 Widescreen Exam Studio */}
      <QuizModal
        exam={selectedExam}
        onClose={() => setSelectedExam(null)}
      />

    </div>
  );
}

export default App;
