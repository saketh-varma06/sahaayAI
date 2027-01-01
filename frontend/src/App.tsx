import React, { Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';

// Inner pages and modals are code-split so the landing page loads fast;
// each chunk is fetched only when that section is opened.
const ChatAssistant = React.lazy(() =>
  import('./components/ChatAssistant').then((m) => ({ default: m.ChatAssistant }))
);
const ScholarshipDiscovery = React.lazy(() =>
  import('./components/ScholarshipDiscovery').then((m) => ({ default: m.ScholarshipDiscovery }))
);
const PersonalizedChecklist = React.lazy(() =>
  import('./components/PersonalizedChecklist').then((m) => ({ default: m.PersonalizedChecklist }))
);
const DocumentIntelligence = React.lazy(() =>
  import('./components/DocumentIntelligence').then((m) => ({ default: m.DocumentIntelligence }))
);
const Dashboard = React.lazy(() =>
  import('./components/Dashboard').then((m) => ({ default: m.Dashboard }))
);
const ScholarshipDetailModal = React.lazy(() =>
  import('./components/ScholarshipDetailModal').then((m) => ({ default: m.ScholarshipDetailModal }))
);
const StudentProfileModal = React.lazy(() =>
  import('./components/StudentProfileModal').then((m) => ({ default: m.StudentProfileModal }))
);
const DemoWalkthroughModal = React.lazy(() =>
  import('./components/DemoWalkthroughModal').then((m) => ({ default: m.DemoWalkthroughModal }))
);
const CareerRoadmaps = React.lazy(() =>
  import('./components/CareerRoadmaps').then((m) => ({ default: m.CareerRoadmaps }))
);
const AfterClass10 = React.lazy(() =>
  import('./components/AfterClass10').then((m) => ({ default: m.AfterClass10 }))
);
const AfterClass12 = React.lazy(() =>
  import('./components/AfterClass12').then((m) => ({ default: m.AfterClass12 }))
);
const SubjectLearning = React.lazy(() =>
  import('./components/SubjectLearning').then((m) => ({ default: m.SubjectLearning }))
);
const QuizModule = React.lazy(() =>
  import('./components/QuizModule').then((m) => ({ default: m.QuizModule }))
);
const MyLearningPlan = React.lazy(() =>
  import('./components/MyLearningPlan').then((m) => ({ default: m.MyLearningPlan }))
);

const PageFallback: React.FC = () => (
  <div className="flex-1 flex items-center justify-center py-24" role="status" aria-label="Loading">
    <div className="w-10 h-10 rounded-full border-4 border-brand-100 border-t-brand-600 animate-spin" />
  </div>
);

const AppContent: React.FC = () => {
  const { currentPage, isDetailModalOpen, isProfileModalOpen, isDemoTourOpen } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900 pb-16 lg:pb-0">
      {/* Top Navbar with brand, language, demo tour trigger, profile */}
      <Navbar />

      {/* Main Content Area */}
      {currentPage === 'landing' ? (
        <LandingPage />
      ) : (
        <div className="flex-1 flex max-w-7xl w-full mx-auto">
          {/* Left Navigation Sidebar */}
          <Sidebar />

          {/* Active View */}
          <main className="flex-1 min-w-0 flex flex-col">
            <Suspense fallback={<PageFallback />}>
              {currentPage === 'chat' && <ChatAssistant />}
              {currentPage === 'scholarships' && <ScholarshipDiscovery />}
              {currentPage === 'saved' && <ScholarshipDiscovery />}
              {currentPage === 'checklist' && <PersonalizedChecklist />}
              {currentPage === 'documents' && <DocumentIntelligence />}
              {currentPage === 'dashboard' && <Dashboard />}

              {/* Learn & Path Pages */}
              {currentPage === 'career-roadmaps' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <CareerRoadmaps />
                </div>
              )}
              {currentPage === 'after-10' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <AfterClass10 />
                </div>
              )}
              {currentPage === 'after-12' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <AfterClass12 />
                </div>
              )}
              {currentPage === 'learn-subjects' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <SubjectLearning />
                </div>
              )}
              {currentPage === 'quizzes' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <QuizModule />
                </div>
              )}
              {currentPage === 'learning-plan' && (
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                  <MyLearningPlan />
                </div>
              )}
            </Suspense>
          </main>
        </div>
      )}

      {/* Bottom navigation on phones/tablets */}
      <MobileNav />

      {/* Modals & Overlays */}
      <Suspense fallback={null}>
        {isDetailModalOpen && <ScholarshipDetailModal />}
        {isProfileModalOpen && <StudentProfileModal />}
        {isDemoTourOpen && <DemoWalkthroughModal />}
      </Suspense>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
