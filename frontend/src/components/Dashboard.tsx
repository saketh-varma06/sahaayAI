import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  CheckSquare, 
  Award,
  PlusCircle,
  ExternalLink
} from 'lucide-react';
import { MOCK_SCHOLARSHIPS } from '../data/mockScholarships';

export const Dashboard: React.FC = () => {
  const { 
    studentProfile, 
    checklistProgress, 
    checklistScholarship, 
    setCurrentPage, 
    reminders, 
    addReminder, 
    hasReminder,
    setSelectedScholarship,
    setIsDetailModalOpen
  } = useApp();

  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  const handleSetReminder = (id: string, name: string, days: number) => {
    addReminder(id, name, days);
    setNotificationMsg(`Reminder simulated for "${name}" (${days} days remaining). Calendar alert scheduled.`);
    setTimeout(() => setNotificationMsg(null), 4000);
  };

  const getUrgencyBadge = (urgency: string, days: number) => {
    switch (urgency) {
      case 'closing_soon':
        return {
          color: 'bg-rose-100 text-rose-800 border-rose-300',
          dot: 'bg-rose-500',
          label: `🔴 Closing soon (${days} days)`
        };
      case 'closing_this_month':
        return {
          color: 'bg-amber-100 text-amber-800 border-amber-300',
          dot: 'bg-amber-500',
          label: `🟡 Closing this month (${days} days)`
        };
      default:
        return {
          color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          dot: 'bg-emerald-500',
          label: `🟢 Plenty of time (${days} days)`
        };
    }
  };

  return (
    <div className="flex-1 bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* Alert toast if reminder set */}
      {notificationMsg && (
        <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-lg flex items-center justify-between text-xs animate-in slide-in-from-top-2">
          <div className="flex items-center space-x-2">
            <Bell className="w-4 h-4 text-emerald-200" />
            <span>{notificationMsg}</span>
          </div>
          <button onClick={() => setNotificationMsg(null)} className="text-emerald-200 hover:text-white">✕</button>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-blue-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {studentProfile.name}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-blue-200 max-w-xl">
            {studentProfile.course} ({studentProfile.year_of_study}) • {studentProfile.state} • Family Income: ₹{(studentProfile.income/100000).toFixed(1)}L/yr
          </p>
        </div>

        {/* Recommended Next Action specified in Section 22 */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl max-w-sm space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
            Recommended Next Action
          </span>
          <p className="text-xs font-bold text-white">
            “Upload your MeeSeva income certificate for {checklistScholarship.name}.”
          </p>
          <button
            onClick={() => setCurrentPage('checklist')}
            className="inline-flex items-center space-x-1 text-xs text-blue-200 hover:text-white font-semibold mt-1"
          >
            <span>Complete Checklist</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Stats Cards specified in Section 22 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-slate-500">Your Opportunities</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{MOCK_SCHOLARSHIPS.length}</p>
          <p className="text-[11px] text-slate-400">Verified schemes matching filters</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-emerald-700">Strong Matches</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">4</p>
          <p className="text-[11px] text-slate-400">Match score ≥ 85%</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-rose-700">Closing Soon</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-rose-600">3</p>
          <p className="text-[11px] text-slate-400">Window closes in &lt; 15 days</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-brand-700">Active Reminders</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-brand-600">{reminders.length}</p>
          <p className="text-[11px] text-slate-400">Deadlines tracked</p>
        </div>

      </div>

      {/* Main Grid: Application Progress & Deadline Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Application Progress Tracker */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">Application Progress</h2>
            </div>
            <button
              onClick={() => setCurrentPage('checklist')}
              className="text-xs text-brand-600 font-semibold hover:underline"
            >
              Manage Checklists →
            </button>
          </div>

          <div className="space-y-4">
            
            {/* Primary Scholarship Progress */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">{checklistScholarship.name}</span>
                <span className="font-mono font-bold text-brand-700">{checklistProgress.percentage}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${checklistProgress.percentage}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>{checklistProgress.completed} of {checklistProgress.total} documents ready</span>
                <span className="text-emerald-700 font-semibold">Priority 1</span>
              </div>
            </div>

            {/* Secondary Sample Progress */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">AICTE Pragati Scholarship for Girls</span>
                <span className="font-mono font-bold text-brand-700">40%</span>
              </div>
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-brand-500 h-full rounded-full"
                  style={{ width: `40%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>2 of 5 documents ready</span>
                <span className="text-slate-400">Closing Oct 31</span>
              </div>
            </div>

          </div>
        </div>

        {/* Deadline Intelligence Section specified in Section 21 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-brand-600" />
              <h2 className="text-base font-bold text-slate-900">Deadline Intelligence</h2>
            </div>
            <span className="text-[11px] font-bold text-slate-400">Urgency Tiers</span>
          </div>

          <div className="space-y-3">
            {MOCK_SCHOLARSHIPS.slice(0, 5).map(sch => {
              const badge = getUrgencyBadge(sch.urgency, sch.days_remaining);
              const isReminded = hasReminder(sch.id);

              return (
                <div 
                  key={sch.id}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate">{sch.name}</p>
                    <div className="flex items-center space-x-2 text-[11px]">
                      <span className={`px-2 py-0.5 rounded-full font-semibold border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-slate-400">Due: {sch.deadline}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSetReminder(sch.id, sch.name, sch.days_remaining)}
                    className={`px-3 py-1.5 rounded-xl font-semibold text-xs flex items-center space-x-1 flex-shrink-0 transition-colors ${
                      isReminded 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-white hover:bg-slate-200 border border-slate-300 text-slate-700 shadow-2xs'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>{isReminded ? 'Reminder Set' : 'Add Reminder'}</span>
                  </button>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* NEW SECTION: SAHAAYAI LEARN & PATH DASHBOARD */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">SahaayAI Learn & Path Progress</h2>
              <p className="text-xs text-slate-500">“Choose your path. Build your skills. Reach your goal.”</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('learning-plan')}
            className="text-xs text-indigo-600 font-bold hover:underline"
          >
            Open Full Learning Plan →
          </button>
        </div>

        {/* Education Stage & Exploration Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 block">Current Education Stage:</span>
            <p className="text-sm font-extrabold text-slate-900">Class 10 completed</p>
            <p className="text-xs text-slate-600">Exploring: MPC, Computer Science, and Diploma IT</p>
          </div>

          <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">Recommended Next Action:</span>
            <p className="text-xs font-bold text-slate-900 leading-snug">
              “Take the beginner Mathematics quiz and compare MPC with Diploma in Computer Engineering.”
            </p>
            <button
              onClick={() => setCurrentPage('quizzes')}
              className="text-xs text-emerald-800 font-bold hover:underline inline-flex items-center space-x-1 pt-1"
            >
              <span>Start Beginner Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Learn & Path Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xl font-black text-indigo-700 block">3</span>
            <span className="text-[11px] text-slate-500">Subjects Started</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xl font-black text-indigo-700 block">4</span>
            <span className="text-[11px] text-slate-500">Quizzes Completed</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xl font-black text-emerald-600 block">78%</span>
            <span className="text-[11px] text-slate-500">Quiz Average Score</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xl font-black text-amber-700 block">2</span>
            <span className="text-[11px] text-slate-500">Pending Tasks</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xl font-black text-blue-700 block">3</span>
            <span className="text-[11px] text-slate-500">Scholarship Matches</span>
          </div>
        </div>

        {/* Downloadable Syllabus Shortcuts */}
        <div className="pt-2 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Downloadable Syllabus Shortcuts:</span>
            <span className="text-[11px] text-slate-400">Demo Learning Outlines</span>
          </div>
          <div className="flex items-center flex-wrap gap-2">
            {[
              { id: 'class10-mathematics', name: 'Class 10 Mathematics Syllabus' },
              { id: 'class10-general-science', name: 'Class 10 General Science Syllabus' },
              { id: 'mpc-mathematics', name: 'MPC Mathematics Syllabus' },
              { id: 'mpc-physics', name: 'MPC Physics Syllabus' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setCurrentPage('learn-subjects')}
                className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
