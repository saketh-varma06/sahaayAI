import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LearningGoal } from '../types';
import { 
  Target, 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  PauseCircle, 
  BookOpen, 
  Award, 
  ExternalLink, 
  TrendingUp, 
  AlertCircle, 
  Sparkles, 
  Check, 
  Clock, 
  Route, 
  ShieldAlert 
} from 'lucide-react';

export const MyLearningPlan: React.FC = () => {
  const { 
    learningPlan, 
    addGoal, 
    toggleGoal, 
    removeGoal, 
    updateLearningStage, 
    setCurrentPage, 
    studentProfile 
  } = useApp();

  // New goal input modal/form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<LearningGoal['category']>('subject');
  const [newDate, setNewDate] = useState(
    new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
  );
  const [isFormOpen, setIsFormOpen] = useState(false);

  const completedCount = learningPlan.weekly_goals.filter(g => g.is_completed).length;
  const totalCount = learningPlan.weekly_goals.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Average quiz accuracy
  const totalQuizScore = learningPlan.quiz_history.reduce((acc, q) => acc + q.score, 0);
  const totalQuizPossible = learningPlan.quiz_history.reduce((acc, q) => acc + q.total, 0);
  const avgQuizAccuracy = totalQuizPossible > 0 ? Math.round((totalQuizScore / totalQuizPossible) * 100) : 78;

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addGoal(newTitle.trim(), newCategory, newDate);
    setNewTitle('');
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
            <Target className="w-3.5 h-3.5" />
            <span>Personal Action Center</span>
          </div>
          <span className="text-xs text-indigo-300 font-mono">
            Roadmap Step: {learningPlan.roadmap_step} of 9
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              My Learning Plan
            </h1>
            <p className="text-indigo-200 text-sm mt-1 max-w-2xl">
              Track your weekly targets, practice quizzes, foundation lessons, and connected scholarships in one place.
            </p>
          </div>

          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all shadow-md self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Goal</span>
          </button>
        </div>

        {/* Current Student Focus Summary Bar */}
        <div className="pt-4 border-t border-indigo-900/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="bg-white/5 p-3 rounded-xl border border-white/10">
            <span className="text-indigo-300 block font-medium">Selected Career Goal:</span>
            <span className="text-white font-bold text-sm mt-0.5 block">{learningPlan.career_goal}</span>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10">
            <span className="text-indigo-300 block font-medium">Current Stage:</span>
            <span className="text-white font-bold text-sm mt-0.5 block">{learningPlan.current_stage}</span>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10">
            <span className="text-indigo-300 block font-medium">Selected Pathway:</span>
            <span className="text-white font-bold text-sm mt-0.5 block">{learningPlan.selected_pathway}</span>
          </div>
        </div>
      </div>

      {/* Progress Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Goal Progress */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Weekly Goal Completion</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-900">{progressPercentage}%</span>
            <span className="text-xs text-slate-400">({completedCount}/{totalCount} goals)</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Card 2: Quiz Average */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Quiz Average Score</span>
            <Award className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-indigo-700">{avgQuizAccuracy}%</span>
            <span className="text-xs text-slate-400">({learningPlan.quiz_history.length} completed)</span>
          </div>
          <p className="text-[11px] text-slate-500">Mastery in Mathematics & Physics</p>
        </div>

        {/* Card 3: Subjects Started */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Subjects in Progress</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-blue-900">{learningPlan.subjects_studied.length}</span>
            <span className="text-xs text-slate-400">Active subjects</span>
          </div>
          <p className="text-[11px] text-slate-500">Linear Equations, Motion, Optics</p>
        </div>

        {/* Card 4: Scholarship Link */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Linked Scholarships</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-amber-900">3 Matches</span>
            <span className="text-xs text-slate-400">Eligible</span>
          </div>
          <button
            onClick={() => setCurrentPage('scholarships')}
            className="text-[11px] font-bold text-brand-600 hover:underline"
          >
            Review 3 Eligible Schemes →
          </button>
        </div>
      </div>

      {/* Add New Goal Modal / Form Drawer */}
      {isFormOpen && (
        <form onSubmit={handleCreateGoal} className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-6 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-indigo-900">Create a New Learning Goal</h3>
            <span className="text-xs text-slate-500">Target setting helps build consistency</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="sm:col-span-2 space-y-1">
              <label className="font-bold text-slate-700 block">Goal Title / Activity:</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Complete Quadratic Equations practice; take Motion quiz..."
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Category:</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="subject">Subject Lesson</option>
                <option value="quiz">Quiz / Exam</option>
                <option value="career">Career Exploration</option>
                <option value="scholarship">Scholarship Task</option>
                <option value="project">Project / Task</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2 pt-2">
            <div className="flex items-center space-x-2 text-xs">
              <span className="font-bold text-slate-700">Target Date:</span>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="p-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-mono"
              />
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs"
              >
                Save Goal
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Main Split Layout: Weekly Goals on Left, Quiz History & Recommendations on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Weekly Goals */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">This Week's Action Goals</h2>
              <p className="text-xs text-slate-500">Check off tasks as you complete them to maintain momentum.</p>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {completedCount} of {totalCount} done
            </span>
          </div>

          <div className="space-y-3">
            {learningPlan.weekly_goals.map((g) => (
              <div
                key={g.id}
                className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                  g.is_completed 
                    ? 'bg-emerald-50/40 border-emerald-200 text-slate-500' 
                    : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => toggleGoal(g.id)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors mt-0.5 flex-shrink-0 ${
                      g.is_completed
                        ? 'bg-emerald-600 text-white'
                        : 'border-2 border-slate-300 hover:border-emerald-500'
                    }`}
                  >
                    {g.is_completed && <Check className="w-4 h-4" />}
                  </button>

                  <div className="space-y-1">
                    <p className={`text-sm font-semibold leading-snug ${g.is_completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                      {g.title}
                    </p>
                    <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                      <span className="capitalize px-1.5 py-0.2 bg-slate-100 rounded text-slate-600 font-medium">
                        {g.category}
                      </span>
                      <span>Target: {g.target_date}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeGoal(g.id)}
                  className="text-slate-300 hover:text-rose-500 p-1 rounded-md transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Quick Pre-Set Goals Shortcut */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Suggested Goals to Add:
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                "Take Class 10 Mathematics: Linear Equations quiz",
                "Download Class 10 Science Demo Syllabus",
                "Compare MPC with Diploma in Computer Engineering",
                "Verify MeeSeva Income Certificate for Telangana ePASS"
              ].map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => addGoal(sug, 'subject', new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0])}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 rounded-lg transition-colors text-left font-medium"
                >
                  + {sug}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quiz Performance & Revision Suggestions */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quiz Performance Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent Quiz Performance</h3>
              <Award className="w-4 h-4 text-indigo-600" />
            </div>

            <div className="space-y-3">
              {learningPlan.quiz_history.map((qh, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>{qh.subject}</span>
                    <span className="text-indigo-600">{qh.score} / {qh.total} ({qh.accuracy}%)</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Date: {qh.date}</span>
                    <span className={qh.accuracy >= 75 ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                      {qh.accuracy >= 75 ? 'Mastered' : 'Needs Review'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage('quizzes')}
              className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-xl text-xs transition-colors text-center"
            >
              Take Another Quiz →
            </button>
          </div>

          {/* Connected Scholarship Recommendations */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Matched Scholarships</h3>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>

            <p className="text-xs text-slate-500">
              Government schemes supporting {learningPlan.career_goal} education:
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200/60 space-y-1">
                <span className="font-bold text-blue-900 block">Telangana ePASS Post-Matric</span>
                <span className="text-blue-700 block">Full tuition reimbursement + maintenance allowance</span>
                <button
                  onClick={() => setCurrentPage('scholarships')}
                  className="text-indigo-600 font-bold hover:underline text-[11px] block pt-1"
                >
                  View Details →
                </button>
              </div>

              <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-200/60 space-y-1">
                <span className="font-bold text-purple-900 block">AICTE Pragati Scheme</span>
                <span className="text-purple-700 block">₹50,000 per year for technical degree / diploma</span>
                <button
                  onClick={() => setCurrentPage('scholarships')}
                  className="text-indigo-600 font-bold hover:underline text-[11px] block pt-1"
                >
                  View Details →
                </button>
              </div>
            </div>
          </div>

          {/* Revision Recommendations */}
          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-5 space-y-2 text-xs">
            <span className="font-bold text-amber-900 block">Revision Recommendation:</span>
            <p className="text-amber-800 leading-relaxed">
              Based on your recent Physics and Mathematics practice, review <strong>Ray Optics</strong> and <strong>Quadratic Equation Roots</strong> before attempting the intermediate difficulty quiz.
            </p>
          </div>

        </div>
      </div>

      {/* Safeguard Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500 flex items-start space-x-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p>
          Learning plans are self-paced guides. Students can adapt their goals, switch streams, or add vocational alternatives at any time. Discuss major transitions with a parent, school teacher, or career mentor.
        </p>
      </div>

    </div>
  );
};
