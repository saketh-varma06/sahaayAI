import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { ChatAssistant } from './components/ChatAssistant';
import { ScholarshipDiscovery } from './components/ScholarshipDiscovery';
import { PersonalizedChecklist } from './components/PersonalizedChecklist';
import { DocumentIntelligence } from './components/DocumentIntelligence';
import { Dashboard } from './components/Dashboard';
import { ScholarshipDetailModal } from './components/ScholarshipDetailModal';
import { StudentProfileModal } from './components/StudentProfileModal';
import { DemoWalkthroughModal } from './components/DemoWalkthroughModal';
import { CareerRoadmaps } from './components/CareerRoadmaps';
import { AfterClass10 } from './components/AfterClass10';
import { AfterClass12 } from './components/AfterClass12';
import { SubjectLearning } from './components/SubjectLearning';
import { QuizModule } from './components/QuizModule';
import { MyLearningPlan } from './components/MyLearningPlan';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900">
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
          </main>
        </div>
      )}

      {/* Modals & Overlays */}
      <ScholarshipDetailModal />
      <StudentProfileModal />
      <DemoWalkthroughModal />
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
