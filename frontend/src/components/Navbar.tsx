import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, 
  Languages, 
  Sparkles, 
  User, 
  PlayCircle, 
  ShieldCheck,
  CheckSquare,
  MessageSquare,
  Compass,
  FileText,
  LayoutDashboard
} from 'lucide-react';
import { SupportedLanguage } from '../types';

export const Navbar: React.FC = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    language, 
    setLanguage, 
    t, 
    studentProfile, 
    setIsProfileModalOpen,
    setIsDemoTourOpen,
    checklistProgress
  } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2.5 cursor-pointer shrink-0" onClick={() => setCurrentPage('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 to-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-slate-900">sahaay<span className="text-brand-600">AI</span></span>
                <span className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-brand-700 border border-brand-200 rounded-full">
                  Prototype
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden xl:block">Find. Understand. Act.</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1">
            <button
              onClick={() => setCurrentPage('landing')}
              className={`px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                currentPage === 'landing' ? 'bg-slate-100 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {t.nav.home}
            </button>
            <button
              onClick={() => setCurrentPage('chat')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                currentPage === 'chat' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <MessageSquare className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-brand-600" />
              <span>{t.nav.chat}</span>
            </button>
            <button
              onClick={() => setCurrentPage('scholarships')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                currentPage === 'scholarships' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Compass className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-slate-500" />
              <span>{t.nav.scholarships}</span>
            </button>
            <button
              onClick={() => setCurrentPage('checklist')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors relative ${
                currentPage === 'checklist' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <CheckSquare className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-emerald-600" />
              <span>{t.nav.checklist}</span>
              {checklistProgress.percentage > 0 && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-1.5 right-1"></span>
              )}
            </button>
            <button
              onClick={() => setCurrentPage('documents')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                currentPage === 'documents' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <FileText className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-purple-600" />
              <span>{t.nav.documents}</span>
            </button>
            <button
              onClick={() => setCurrentPage('career-roadmaps')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                ['career-roadmaps', 'after-10', 'after-12', 'learn-subjects', 'quizzes', 'learning-plan'].includes(currentPage)
                  ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200 shadow-xs'
                  : 'text-indigo-700 hover:text-indigo-900 hover:bg-indigo-50/70'
              }`}
            >
              <Sparkles className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-indigo-600" />
              <span>Learn & Path</span>
              <span className="px-1.5 py-0.2 text-[9px] bg-indigo-100 text-indigo-800 rounded font-bold">New</span>
            </button>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex items-center space-x-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap font-medium transition-colors ${
                currentPage === 'dashboard' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="hidden min-[1500px]:block w-4 h-4 shrink-0 text-slate-500" />
              <span>{t.nav.dashboard}</span>
            </button>
          </nav>

          {/* Right Action Controls: Language, 3-Min Demo, Profile */}
          <div className="flex items-center space-x-2 shrink-0">
            
            {/* Language Selector */}
            <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 sm:px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-all ${
                  language === 'en' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('te')}
                className={`px-1.5 sm:px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-all ${
                  language === 'te' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="తెలుగు (Telugu)"
              >
                <span className="hidden sm:inline">తెలుగు</span><span className="sm:hidden">తె</span>
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-1.5 sm:px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-all ${
                  language === 'hi' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="हिन्दी (Hindi)"
              >
                <span className="hidden sm:inline">हिन्दी</span><span className="sm:hidden">हिं</span>
              </button>
            </div>

            {/* Guided Demo Button for Judges */}
            <button
              onClick={() => setIsDemoTourOpen(true)}
              className="hidden lg:inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-lg shadow-sm transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              <span>3-Min Demo</span>
            </button>

            {/* Profile Avatar / Trigger */}
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center space-x-2 p-1 sm:pl-2 sm:pr-3 rounded-lg shrink-0 border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-sm"
              title="View & Edit Student Profile"
            >
              <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">
                {studentProfile.name.charAt(0)}
              </div>
              <div className="hidden 2xl:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-none">{studentProfile.name}</p>
                <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{studentProfile.course.split(' ')[0]} • {studentProfile.state}</p>
              </div>
            </button>

          </div>
        </div>
      </div>
      
      {/* Demo Mode Sub-banner */}
      <div className="bg-slate-900 text-slate-200 px-4 py-1 text-[11px] flex items-center justify-between">
        <div className="max-w-[1600px] mx-auto w-full flex items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-300">
              Demo Mode Active — Grounded in Verified Scholarship Knowledge Base (Telangana & National)
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-slate-400 text-[10px]">
            <span>Microsoft Foundry & Azure AI Ready</span>
            <span>•</span>
            <span>Mandana Cognitive Pipeline</span>
          </div>
        </div>
      </div>
    </header>
  );
};
