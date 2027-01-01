import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  MessageSquare, 
  Compass, 
  CheckSquare, 
  FileText, 
  Bookmark, 
  LayoutDashboard,
  ShieldCheck,
  Map,
  GraduationCap,
  Briefcase,
  BookOpen,
  HelpCircle,
  Target
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    t, 
    studentProfile, 
    checklistProgress,
    savedScholarshipIds,
    setIsProfileModalOpen,
    learningPlan
  } = useApp();

  const opportunityItems = [
    { id: 'landing', label: t.nav.home, icon: Home },
    { id: 'chat', label: t.nav.chat, icon: MessageSquare, badge: 'AI' },
    { id: 'scholarships', label: t.nav.scholarships, icon: Compass },
    { id: 'checklist', label: t.nav.checklist, icon: CheckSquare, count: `${checklistProgress.completed}/${checklistProgress.total}` },
    { id: 'documents', label: t.nav.documents, icon: FileText },
    { id: 'saved', label: t.nav.savedOpportunities || 'Saved Opportunities', icon: Bookmark, count: String(savedScholarshipIds.length) },
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard }
  ];

  const learnPathItems = [
    { id: 'career-roadmaps', label: t.nav.careerRoadmaps || 'Career Roadmaps', icon: Map, badge: 'New' },
    { id: 'after-10', label: t.nav.afterClass10 || 'After Class 10', icon: GraduationCap },
    { id: 'after-12', label: t.nav.afterClass12 || 'After Class 12', icon: Briefcase },
    { id: 'learn-subjects', label: t.nav.learnSubjects || 'Learn Subjects', icon: BookOpen },
    { id: 'quizzes', label: t.nav.quizzes || 'Quizzes & Practice', icon: HelpCircle },
    { id: 'learning-plan', label: t.nav.myLearningPlan || 'My Learning Plan', icon: Target, count: `${learningPlan.weekly_goals.filter(g => g.is_completed).length}/${learningPlan.weekly_goals.length}` }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-5rem)]">
      <div className="p-4 space-y-5 overflow-y-auto max-h-[calc(100vh-10rem)]">
        
        {/* Profile Card */}
        <div 
          onClick={() => setIsProfileModalOpen(true)}
          className="p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:border-brand-300 hover:bg-brand-50/50 transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              {studentProfile.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{studentProfile.name}</p>
              <p className="text-xs text-slate-500 truncate">{studentProfile.course}</p>
              <p className="text-[11px] font-medium text-brand-600">{studentProfile.year_of_study} • {studentProfile.state}</p>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Income: ₹{(studentProfile.income / 100000).toFixed(1)}L/yr</span>
            <span className="text-brand-600 font-medium">Edit Profile →</span>
          </div>
        </div>

        {/* Learn & Path Module Navigation */}
        <div className="space-y-1">
          <div className="px-3 flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Learn & Path</p>
            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-indigo-100 text-indigo-800 rounded">Explore</span>
          </div>
          {learnPathItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-xs border-l-2 border-indigo-600' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold bg-indigo-100 text-indigo-700 rounded-md">
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className="text-xs text-slate-400 font-mono">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Scholarships & Opportunities Navigation */}
        <div className="space-y-1 pt-2 border-t border-slate-100">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Opportunities</p>
          {opportunityItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-brand-50 text-brand-700 font-semibold shadow-xs border-l-2 border-brand-600' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold bg-brand-100 text-brand-700 rounded-md">
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className="text-xs text-slate-400 font-mono">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Trust & Grounding Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/50 space-y-2">
        <div className="flex items-start space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-slate-600 leading-tight">
            <span className="font-semibold text-slate-800">Verified Grounding:</span> All matched schemes cite official gazettes and portals.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-slate-400">
          <span>SahaayAI v1.0</span>
          <span>•</span>
          <span>Mandana Reasoning</span>
        </div>
      </div>
    </aside>
  );
};
