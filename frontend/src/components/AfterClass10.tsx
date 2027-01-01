import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Pathway } from '../types';
import { 
  GraduationCap, 
  BookOpen, 
  Wrench, 
  Layers, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldAlert, 
  Check, 
  Target, 
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const AfterClass10: React.FC = () => {
  const { 
    setCurrentPage, 
    setSelectedPathway, 
    addGoal, 
    t 
  } = useApp();

  // Tab State: 'pathways' | 'comparison' | 'questionnaire'
  const [activeTab, setActiveTab] = useState<'pathways' | 'comparison' | 'questionnaire'>('pathways');
  
  // Pathway expansion state
  const [expandedPathway, setExpandedPathway] = useState<string | null>('mpc-after-10');

  // Guided Questionnaire State
  const [qAnswers, setQAnswers] = useState({
    subject_preference: 'maths and computers',
    work_style: 'solving numerical problems',
    theory_practical: 'both',
    activities: 'solving logic problems and building things',
    timeline_preference: 'longer academic pathway',
    curious_careers: 'Software, Engineering, Science'
  });
  const [isRecommending, setIsRecommending] = useState(false);
  const [recommendationResult, setRecommendationResult] = useState<any | null>(null);

  const handleRunRecommendation = async () => {
    setIsRecommending(true);
    try {
      const res = await apiService.recommendPathway(qAnswers);
      setRecommendationResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRecommending(false);
    }
  };

  const comparisonRows = [
    {
      name: "MPC",
      focus: "Mathematics, Physics & Analytical problem solving",
      subjects: "Mathematics, Physics, Chemistry",
      suitable: "Students who enjoy numerical problem solving, logic, machinery, and technology",
      nextSteps: "Engineering (B.Tech), BCA, B.Sc. Maths/Physics, Architecture, Technical defence",
      verify: "Entrance exams like JEE / State CET, minimum maths marks criteria"
    },
    {
      name: "BiPC",
      focus: "Living organisms, health, chemistry & life sciences",
      subjects: "Biology, Physics, Chemistry",
      suitable: "Students curious about human body, animal life, plants, medicine and patient care",
      nextSteps: "MBBS, BDS, B.Pharm, B.Sc. Nursing, Agriculture, Biotechnology, Allied health",
      verify: "NEET examination, rigorous laboratory practical requirements"
    },
    {
      name: "MEC",
      focus: "Business, finance, mathematics & trade systems",
      subjects: "Mathematics, Economics, Commerce",
      suitable: "Students who enjoy numbers, business thinking, economics, and analytics",
      nextSteps: "Chartered Accountancy (CA), B.Com, BBA, Economics Honours, Financial analytics",
      verify: "Foundation maths syllabus depth, professional exam registration timelines"
    },
    {
      name: "CEC",
      focus: "Civic governance, commerce, economy & societal systems",
      subjects: "Civics, Economics, Commerce",
      suitable: "Students interested in trade, law, civil services, banking and administration",
      nextSteps: "B.Com, BBA, Law (5-year Integrated LLB), Civil services preparation, Journalism",
      verify: "College commerce faculties, local internship and skill training avenues"
    },
    {
      name: "Humanities / Arts",
      focus: "Human society, history, languages, psychology & governance",
      subjects: "History, Political Science, Geography, Psychology, Languages",
      suitable: "Students who love reading, explaining ideas, creative writing, and social causes",
      nextSteps: "BA in Psychology/History/Pol Science, Integrated Law, Design, Journalism, Public Policy",
      verify: "Subject combination availability in regional junior colleges"
    },
    {
      name: "Polytechnic Diploma",
      focus: "Practical technical education and industry applications",
      subjects: "Branch-specific (Computer, Mechanical, Civil, Electrical, ECE, Automobile)",
      suitable: "Students who prefer hands-on lab work and early technical certification",
      nextSteps: "Immediate technical employment, lateral entry into 2nd year B.Tech, Apprenticeship",
      verify: "Duration typically varies by program & state; verify lateral entry quota guidelines"
    },
    {
      name: "ITI / Vocational",
      focus: "Job-ready trade skills and hands-on vocational training",
      subjects: "Trade specific (Electrician, Fitter, Welder, COPA, Plumber, Farm skills)",
      suitable: "Students who want early entry into skilled employment or trade entrepreneurship",
      nextSteps: "Apprenticeships, skilled technician jobs, small enterprise establishment",
      verify: "National Trade Certificate (NTC) recognition and state trade board affiliation"
    },
    {
      name: "Open Schooling",
      focus: "Self-paced, flexible education for diverse student needs",
      subjects: "Student-chosen combinations with flexible exam scheduling",
      suitable: "Students balancing employment, sports, family care, health, or remote locations",
      nextSteps: "Higher education courses recognizing NIOS / state open boards, skill diplomas",
      verify: "Recognized boards (e.g. NIOS, TOSS) and specific college admission acceptance"
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3 shadow-sm">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Post-Class 10 Exploration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your options after Class 10
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
          Students can choose Intermediate streams, Polytechnic diplomas, ITI trade courses, or flexible open schooling. SahaayAI helps you understand subject combinations, future pathways, and next steps in simple language.
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 pt-4 border-t border-slate-100 flex-wrap gap-y-2">
          <button
            onClick={() => setActiveTab('pathways')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'pathways'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Explore Streams & Diplomas
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'comparison'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Pathway Comparison Table
          </button>
          <button
            onClick={() => setActiveTab('questionnaire')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'questionnaire'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Guided Stream Questionnaire</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PATHWAY CARDS */}
      {activeTab === 'pathways' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-900">Intermediate & Vocational Pathways</h2>

          {/* Section: Intermediate Academic Streams */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">1. Intermediate / Higher Secondary Combinations</h3>
            
            {/* MPC */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-400 transition-all space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-blue-100 text-blue-800 rounded">MPC</span>
                    <h4 className="text-base font-bold text-slate-900">Mathematics, Physics & Chemistry</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Focus: Strong quantitative, scientific, and analytical foundation</p>
                </div>
                <button
                  onClick={() => {
                    addGoal("Explore MPC & Engineering foundation subjects", "subject", new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
                    setCurrentPage('learn-subjects');
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 px-3 py-1 bg-indigo-50 rounded-lg"
                >
                  Learn MPC Subjects →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Subjects Included:</span>
                  <p className="font-medium mt-0.5">Mathematics, Physics, Chemistry (plus English and second language)</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Future Directions:</span>
                  <p className="font-medium mt-0.5">
                    Engineering, Computer Science, Data Science, Architecture, Defence technical pathways, Pure sciences, Statistics, Government technical examinations
                  </p>
                </div>
              </div>
            </div>

            {/* BiPC */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-400 transition-all space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">BiPC</span>
                    <h4 className="text-base font-bold text-slate-900">Biology, Physics & Chemistry</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Focus: Medical, biological, healthcare, and life sciences</p>
                </div>
                <button
                  onClick={() => setCurrentPage('learn-subjects')}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 px-3 py-1 bg-emerald-50 rounded-lg"
                >
                  Explore Biology →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Subjects Included:</span>
                  <p className="font-medium mt-0.5">Biology (Botany & Zoology), Physics, Chemistry (plus languages)</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Future Directions:</span>
                  <p className="font-medium mt-0.5">
                    Medicine (MBBS), Dentistry (BDS), Pharmacy, Nursing, Biotechnology, Agriculture, Veterinary science, Life sciences, Allied health sciences
                  </p>
                </div>
              </div>
            </div>

            {/* MEC */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-amber-400 transition-all space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded">MEC</span>
                    <h4 className="text-base font-bold text-slate-900">Mathematics, Economics & Commerce</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Focus: Quantitative finance, commerce, and analytical business management</p>
                </div>
                <button
                  onClick={() => setCurrentPage('learn-subjects')}
                  className="text-xs font-semibold text-amber-700 hover:text-amber-900 px-3 py-1 bg-amber-50 rounded-lg"
                >
                  Explore MEC Subjects →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Subjects Included:</span>
                  <p className="font-medium mt-0.5">Mathematics, Economics, Commerce</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Future Directions:</span>
                  <p className="font-medium mt-0.5">
                    Economics, Commerce, Finance, Banking, Chartered Accountancy (CA) pathway, Business analytics, Management, Statistics
                  </p>
                </div>
              </div>
            </div>

            {/* CEC */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-purple-400 transition-all space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-purple-100 text-purple-800 rounded">CEC</span>
                    <h4 className="text-base font-bold text-slate-900">Civics, Economics & Commerce</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Focus: Governance, trade systems, public administration, and law</p>
                </div>
                <button
                  onClick={() => setCurrentPage('learn-subjects')}
                  className="text-xs font-semibold text-purple-700 hover:text-purple-900 px-3 py-1 bg-purple-50 rounded-lg"
                >
                  Explore CEC Civics →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Subjects Included:</span>
                  <p className="font-medium mt-0.5">Civics, Economics, Commerce</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Future Directions:</span>
                  <p className="font-medium mt-0.5">
                    Law, Civil services preparation, Commerce, Public administration, Journalism, Social sciences, Teaching, Business & management
                  </p>
                </div>
              </div>
            </div>

            {/* Humanities / Arts */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-rose-400 transition-all space-y-3">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-rose-100 text-rose-800 rounded">Humanities</span>
                    <h4 className="text-base font-bold text-slate-900">Humanities & Arts Stream</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Focus: Human society, critical thinking, governance, and creative expression</p>
                </div>
                <button
                  onClick={() => setCurrentPage('learn-subjects')}
                  className="text-xs font-semibold text-rose-700 hover:text-rose-900 px-3 py-1 bg-rose-50 rounded-lg"
                >
                  Explore Humanities →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Subjects:</span>
                  <p className="font-medium mt-0.5">History, Political Science, Geography, Sociology, Psychology, Economics, Languages</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Possible Future Directions:</span>
                  <p className="font-medium mt-0.5">
                    Law, Civil services, Psychology, Journalism, Social work, Teaching, Design, Public policy, Social sciences, Languages and literature
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Polytechnic Diploma */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">2. Polytechnic Diploma Programs</h3>
            <div className="bg-white border-2 border-indigo-100 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900">Polytechnic Engineering & Technical Diplomas</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    “Diploma programs provide practical and technical education after Class 10.”
                  </p>
                </div>
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-semibold text-xs rounded-lg">
                  Practical Style
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-600 block">Duration:</span>
                  <span className="text-slate-800 font-medium">Typically varies by program and institution</span>
                </div>
                <div>
                  <span className="font-bold text-slate-600 block">Learning Style:</span>
                  <span className="text-slate-800 font-medium">Practical and technical (hands-on workshops & labs)</span>
                </div>
                <div>
                  <span className="font-bold text-slate-600 block">Possible Next Steps:</span>
                  <span className="text-slate-800 font-medium">Employment, apprenticeship, lateral-entry degree programs, or further technical education</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 block">Popular Polytechnic Branches:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5 text-xs">
                  {[
                    "Computer Engineering", "Information Technology", "Civil Engineering", 
                    "Mechanical Engineering", "Electrical Engineering", "Electronics and Communication", 
                    "Automobile Engineering", "Agriculture-related diploma programs"
                  ].map((b, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-slate-700">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section: ITI and Vocational Courses */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">3. ITI and Vocational Courses</h3>
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h4 className="text-base font-bold text-slate-900">Industrial Training Institutes (ITI) & Trade Skills</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                “These pathways focus on job-ready practical skills. Availability, duration, and eligibility vary by institute and state.”
              </p>

              <div>
                <span className="text-xs font-bold text-slate-700 block">Example Trades & Skill Specializations:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5 text-xs">
                  {[
                    "Electrician", "Fitter", "Welder", "Computer Operator and Programming Assistant (COPA)", 
                    "Plumber", "Refrigeration and Air Conditioning", "Draughtsman", 
                    "Healthcare assistant", "Agriculture and farm-related skills"
                  ].map((trade, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium">
                      {trade}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section: Open Schooling and Flexible Education */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">4. Open Schooling and Flexible Education</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <h4 className="text-base font-bold text-slate-900">Flexible Learning (e.g. NIOS, State Open Schools)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Designed for students who need flexible learning due to financial, health, family, location, or personal reasons. Students can study at their own pace and choose subject combinations suitable for their circumstances.
              </p>
              <div className="text-xs text-amber-800 bg-amber-50 p-3 rounded-lg border border-amber-200 mt-2">
                ⚠️ <span className="font-semibold">Verification Note:</span> Clearly verify recognized institutions (such as NIOS or state-accredited open boards) and current admission rules for further university entry.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPARISON TABLE */}
      {activeTab === 'comparison' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Side-by-Side Pathway Comparison</h2>
            <p className="text-xs text-slate-500">Every pathway has unique strengths. Explore based on your natural interests without bias.</p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-xs">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold uppercase text-[11px]">
                <tr>
                  <th className="p-3.5">Pathway</th>
                  <th className="p-3.5">Main Focus</th>
                  <th className="p-3.5">Typical Subjects</th>
                  <th className="p-3.5">Suitable For Students Who Enjoy</th>
                  <th className="p-3.5">Possible Next Steps</th>
                  <th className="p-3.5">Important to Verify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">{row.name}</td>
                    <td className="p-3.5 max-w-xs">{row.focus}</td>
                    <td className="p-3.5 max-w-xs font-medium text-slate-800">{row.subjects}</td>
                    <td className="p-3.5 max-w-xs">{row.suitable}</td>
                    <td className="p-3.5 max-w-xs">{row.nextSteps}</td>
                    <td className="p-3.5 max-w-xs text-amber-900 bg-amber-50/30">{row.verify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: GUIDED STREAM QUESTIONNAIRE */}
      {activeTab === 'questionnaire' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-slate-900">Student-Friendly Stream Recommendation</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Answer these 6 simple questions to explore pathways matching your natural curiosity and learning preferences.
              </p>
            </div>

            {/* Questions Form */}
            <div className="space-y-5 text-xs sm:text-sm">
              
              {/* Q1: Subjects enjoy */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">
                  1. Which subjects do you enjoy most in school?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Mathematics and physical sciences",
                    "Biology, living things, and environment",
                    "Commerce, economics, and business ideas",
                    "Social studies, history, and languages",
                    "Computers, electronics, and technology"
                  ].map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setQAnswers({ ...qAnswers, subject_preference: opt })}
                      className={`p-3 text-left rounded-xl border transition-all ${
                        qAnswers.subject_preference === opt
                          ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2: Problem solving style */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">
                  2. What kind of problem solving or thinking gives you energy?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Solving numerical problems and equations",
                    "Understanding living organisms and healthcare",
                    "Working with people, leading teams, and managing money",
                    "Creating things, drawing, and designing",
                    "Reading, debating, and explaining ideas"
                  ].map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setQAnswers({ ...qAnswers, work_style: opt })}
                      className={`p-3 text-left rounded-xl border transition-all ${
                        qAnswers.work_style === opt
                          ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3: Theory vs Practical */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">
                  3. Do you prefer theoretical study, hands-on practical work, or both?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    "Pure Theory & Concepts",
                    "Hands-on Practical & Lab work",
                    "Balanced (Both Theory & Practical)"
                  ].map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setQAnswers({ ...qAnswers, theory_practical: opt.toLowerCase() })}
                      className={`p-3 text-center rounded-xl border transition-all ${
                        qAnswers.theory_practical === opt.toLowerCase()
                          ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q4: Timeline preference */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">
                  4. What timeline do you prefer for your education and career?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Longer academic pathway (Intermediate -> Degree -> Masters / Specialization)",
                    "Early skill-based pathway (Polytechnic Diploma or ITI for job readiness)"
                  ].map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setQAnswers({ ...qAnswers, timeline_preference: opt })}
                      className={`p-3 text-left rounded-xl border transition-all ${
                        qAnswers.timeline_preference === opt
                          ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q5: Curious careers */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">
                  5. What careers or professions are you curious about right now?
                </label>
                <input
                  type="text"
                  value={qAnswers.curious_careers}
                  onChange={(e) => setQAnswers({ ...qAnswers, curious_careers: e.target.value })}
                  placeholder="e.g. Software, Doctor, Teacher, Police, Bank Officer, Electrician..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleRunRecommendation}
                  disabled={isRecommending}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center space-x-2"
                >
                  {isRecommending ? (
                    <span>Evaluating exploration profile...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Generate My Exploration Result</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* Recommendation Results Card */}
          {recommendationResult && (
            <div className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 border-2 border-indigo-300 rounded-2xl p-6 sm:p-8 space-y-6 shadow-md animate-fadeIn">
              
              <div className="flex items-start justify-between flex-wrap gap-2 border-b border-indigo-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Your Exploration Result
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Based on your answers, these are pathways worth exploring
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Deterministic matching score based on subject interest, work style, and timeline preferences.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-indigo-600">
                    {recommendationResult.exploration_match_score}%
                  </span>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Confidence: {recommendationResult.confidence_level}
                  </p>
                </div>
              </div>

              {/* Suitable Pathways to Explore */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900">Recommended Streams to Explore:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendationResult.suitable_pathways.map((p: Pathway, idx: number) => (
                    <div key={idx} className="bg-white border border-indigo-200 rounded-xl p-4 space-y-2 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-700 text-sm">{p.name}</span>
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-800 text-[10px] font-bold rounded">
                          Option {idx + 1}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{p.focus}</p>
                      <div className="pt-2 flex items-center justify-between text-xs">
                        <span className="text-slate-500">{p.subjects.join(', ')}</span>
                        <button
                          onClick={() => {
                            setSelectedPathway(p);
                            setCurrentPage('learn-subjects');
                          }}
                          className="text-indigo-600 font-semibold hover:underline"
                        >
                          View Subjects →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subjects to try & Skills to build */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="font-bold text-slate-900 block">Subjects to Try Out:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {recommendationResult.subjects_to_try.map((s: string, i: number) => (
                      <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-md font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="font-bold text-slate-900 block">Skills to Build:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {recommendationResult.skills_to_build.map((sk: string, i: number) => (
                      <span key={i} className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Connected Careers */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-900 block">Careers Connected to These Pathways:</span>
                <div className="flex flex-wrap gap-2 text-xs">
                  {recommendationResult.careers_connected.map((c: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage('career-roadmaps')}
                      className="px-3 py-1 bg-white border border-slate-300 hover:border-indigo-400 text-slate-700 rounded-lg hover:text-indigo-600 transition-colors font-medium"
                    >
                      {c} →
                    </button>
                  ))}
                </div>
              </div>

              {/* Questions to Discuss */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-amber-900 block">
                  Questions to Discuss With a Teacher or Parent:
                </span>
                <ul className="list-disc list-inside text-xs text-amber-800 space-y-1">
                  {recommendationResult.questions_to_discuss.map((q: string, i: number) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer */}
              <p className="text-[11px] text-slate-500 italic">
                * {recommendationResult.disclaimer}
              </p>

            </div>
          )}

        </div>
      )}

      {/* Persistent Safeguard Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500 flex items-start space-x-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p>
          SahaayAI does not make decisions for students. It explains options clearly, shows multiple pathways, mentions eligibility requirements, and encourages students to discuss major choices with parents, teachers, or qualified career counsellors.
        </p>
      </div>

    </div>
  );
};
