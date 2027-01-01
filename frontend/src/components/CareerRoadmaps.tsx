import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Career, Pathway } from '../types';
import { 
  Compass, 
  GraduationCap, 
  Briefcase, 
  Search, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Award, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink,
  Target,
  ShieldAlert,
  ChevronRight,
  Filter,
  X
} from 'lucide-react';

export const CareerRoadmaps: React.FC = () => {
  const { 
    setCurrentPage, 
    setSelectedCareer, 
    setSelectedPathway,
    studentProfile, 
    addGoal, 
    t 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeModalCareer, setActiveModalCareer] = useState<Career | null>(null);
  const [matchResult, setMatchResult] = useState<any | null>(null);
  const [addedGoalSuccess, setAddedGoalSuccess] = useState(false);

  useEffect(() => {
    loadCareers();
  }, [searchQuery]);

  const loadCareers = async () => {
    setLoading(true);
    try {
      const data = await apiService.getCareers(searchQuery);
      setCareers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const exampleSearches = [
    "I like computers",
    "I want to become a doctor",
    "I enjoy drawing",
    "I am good at maths",
    "I want a government job",
    "I want to start a business",
    "I want to work in agriculture"
  ];

  const categories = [
    'All',
    'Technology & Engineering',
    'Healthcare & Life Sciences',
    'Business & Commerce',
    'Humanities & Public Service',
    'Vocational & Design'
  ];

  const filteredCareers = careers.filter(c => {
    if (selectedCategory === 'All') return true;
    return c.category === selectedCategory;
  });

  const handleOpenCareerModal = async (career: Career) => {
    setActiveModalCareer(career);
    setMatchResult(null);
    setAddedGoalSuccess(false);
    // Run deterministic match
    try {
      const match = await apiService.matchCareer(studentProfile, career.id);
      setMatchResult(match);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddToLearningPlan = (career: Career) => {
    addGoal(
      `Explore ${career.name} roadmap & foundational subjects`,
      'career',
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    );
    setAddedGoalSuccess(true);
    setTimeout(() => setAddedGoalSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-indigo-300" />
            <span>SahaayAI Learn & Path</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Find your path after Class 10 or Class 12
          </h1>
          <p className="text-indigo-200 text-sm sm:text-base leading-relaxed">
            Explore streams, subjects, courses, careers, entrance exams, skills, and next steps in simple language.
          </p>
          <div className="pt-2 flex items-center space-x-2 text-xs text-indigo-300">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Tagline: “Choose your path. Build your skills. Reach your goal.”</span>
          </div>
        </div>
      </div>

      {/* Two Large Stage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: After Class 10 */}
        <div className="bg-white border-2 border-slate-200 hover:border-indigo-500 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all group relative flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Stage 1</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">After Class 10</h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Explore intermediate streams (MPC, BiPC, MEC, CEC, Humanities), 3-year polytechnic diplomas, ITI, vocational courses, and flexible open schooling.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">MPC</span>
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">BiPC</span>
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">MEC</span>
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">CEC</span>
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">Polytechnic</span>
              <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-700 rounded-md font-medium">ITI</span>
            </div>
          </div>
          <div className="pt-6">
            <button
              onClick={() => setCurrentPage('after-10')}
              className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm"
            >
              <span>Explore after Class 10</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 2: After Class 12 */}
        <div className="bg-white border-2 border-slate-200 hover:border-blue-500 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all group relative flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Stage 2</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">After Class 12</h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Explore degree courses, professional programs, entrance exams, skill pathways, and career options tailored to your intermediate stream.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 text-xs bg-blue-50 text-blue-700 rounded-md font-medium">Engineering & Tech</span>
              <span className="px-2 py-0.5 text-xs bg-emerald-50 text-emerald-700 rounded-md font-medium">Medicine & Health</span>
              <span className="px-2 py-0.5 text-xs bg-amber-50 text-amber-700 rounded-md font-medium">Commerce & CA</span>
              <span className="px-2 py-0.5 text-xs bg-purple-50 text-purple-700 rounded-md font-medium">Law & Civil Services</span>
            </div>
          </div>
          <div className="pt-6">
            <button
              onClick={() => setCurrentPage('after-12')}
              className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm"
            >
              <span>Explore after Class 12</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Career Search & Filter Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Career Exploration</h2>
              <p className="text-xs sm:text-sm text-slate-500">Search careers, discover required subjects, beginner activities, and connected scholarships.</p>
            </div>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full">
              {filteredCareers.length} Careers Available
            </span>
          </div>

          {/* Search Box */}
          <div className="relative pt-2">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What career or course are you interested in? (e.g. computers, doctor, drawing, maths, agriculture...)"
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Example Search Chips */}
          <div className="flex items-center flex-wrap gap-2 pt-2">
            <span className="text-xs font-semibold text-slate-400">Try searches:</span>
            {exampleSearches.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => setSearchQuery(chip.replace(/^I\s+(like|want|enjoy|am|to)\s+/i, ''))}
                className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 rounded-lg transition-colors border border-slate-200/60"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 pt-3 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Career Cards Grid */}
        {loading ? (
          <div className="py-12 text-center text-slate-400 text-sm">Searching career pathways...</div>
        ) : filteredCareers.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <p className="text-slate-600 font-medium text-sm">
              I could not find a close match yet. Try selecting your favourite subjects or describing what activities you enjoy.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              Reset search & filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCareers.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-slate-200 hover:border-indigo-400 rounded-xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        {c.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{c.name}</h3>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-slate-100 text-slate-600 rounded">
                      DEMO DATA
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {c.what_they_do}
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block">Relevant Subjects:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {c.relevant_subjects.slice(0, 3).map((sub, idx) => (
                          <span key={idx} className="px-2 py-0.5 text-[11px] bg-slate-100 text-slate-700 rounded font-medium">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block">Core Skills:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {c.skills_required.slice(0, 3).map((sk, idx) => (
                          <span key={idx} className="px-2 py-0.5 text-[11px] bg-blue-50 text-blue-700 rounded">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{c.related_scholarship_ids.length} Linked Scholarships</span>
                    <span className="text-indigo-600 font-medium">Explore Details →</span>
                  </div>
                  <button
                    onClick={() => handleOpenCareerModal(c)}
                    className="w-full py-2 bg-slate-50 hover:bg-indigo-50 text-indigo-700 border border-slate-200 hover:border-indigo-300 font-semibold rounded-lg text-xs transition-colors text-center"
                  >
                    View Exploration & Routes
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Disclaimer Note */}
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-amber-900 leading-relaxed">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Important Disclaimer: </span>
            Career suggestions are for exploration and guidance. Verify current eligibility and discuss important decisions with a teacher, parent, or qualified counsellor. SahaayAI does not guarantee admission or promise salary figures.
          </div>
        </div>
      </div>

      {/* Full Career Detail Modal */}
      {activeModalCareer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {activeModalCareer.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {activeModalCareer.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verification Status: <span className="font-mono text-indigo-600 font-semibold">{activeModalCareer.verification_status}</span>
                </p>
              </div>
              <button
                onClick={() => setActiveModalCareer(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Match Score (Deterministic) */}
            {matchResult && (
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm font-bold text-indigo-900">
                      Exploration Match: {matchResult.exploration_match_score}%
                    </span>
                  </div>
                  <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-200 text-indigo-900 rounded">
                    Confidence: {matchResult.confidence}
                  </span>
                </div>
                <div className="text-xs text-slate-700 space-y-1">
                  {matchResult.reasons.map((r: string, idx: number) => (
                    <p key={idx} className="text-emerald-800">{r}</p>
                  ))}
                  {matchResult.cautions.map((c: string, idx: number) => (
                    <p key={idx} className="text-amber-800">⚠️ {c}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Core Details */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">What the Professional Does</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{activeModalCareer.what_they_do}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-900 block text-xs">Relevant Subjects</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {activeModalCareer.relevant_subjects.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-xs text-slate-700">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-900 block text-xs">Suggested Courses</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {activeModalCareer.suggested_courses.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-xs text-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-sm">Beginner Practical Activities</h3>
                <ul className="list-disc list-inside mt-1 text-slate-600 space-y-1">
                  {activeModalCareer.beginner_activities.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-sm">Possible Higher Studies & Specializations</h3>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {activeModalCareer.possible_higher_studies.map((h, i) => (
                    <span key={i} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-medium">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reality Check */}
              <div className="bg-slate-50 border-l-4 border-slate-400 p-3 rounded-r-xl space-y-1">
                <span className="font-bold text-slate-800 text-xs">Reality Check:</span>
                <p className="text-slate-600 text-xs leading-relaxed">{activeModalCareer.reality_check}</p>
              </div>

              {/* Salary & Eligibility Safeguard */}
              <p className="text-[11px] text-slate-400 italic">
                * Note: {activeModalCareer.salary_disclaimer}
              </p>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3 justify-end">
              <button
                onClick={() => {
                  setSelectedCareer(activeModalCareer);
                  setCurrentPage('learn-subjects');
                }}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Learn Related Subjects
              </button>

              <button
                onClick={() => handleAddToLearningPlan(activeModalCareer)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  addedGoalSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {addedGoalSuccess ? '✓ Added to My Learning Plan' : 'Add to My Learning Plan'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
