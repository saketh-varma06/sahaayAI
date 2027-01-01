import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Play, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Award,
  ArrowRight,
  Compass,
  BookOpen
} from 'lucide-react';
import { MOCK_SCHOLARSHIPS } from '../data/mockScholarships';

export const DemoWalkthroughModal: React.FC = () => {
  const { 
    isDemoTourOpen, 
    setIsDemoTourOpen, 
    setCurrentPage, 
    sendUserMessage,
    setSelectedScholarship,
    setIsDetailModalOpen,
    addScholarshipToChecklist,
    resetToAnanyaProfile
  } = useApp();

  const [tourMode, setTourMode] = useState<'scholarship' | 'learn_path'>('learn_path');
  const [currentStep, setCurrentStep] = useState(0);

  if (!isDemoTourOpen) return null;

  // Scholarship Discovery Tour Steps
  const scholarshipSteps = [
    {
      step: 1,
      title: "Step 1: Open SahaayAI Landing Page",
      desc: "Present the core mission: 'Find the right opportunity. Understand it. Take the next step.' Show that SahaayAI is grounded in verified sources and tailored for financially weaker and rural students.",
      actionLabel: "Go to Landing Page",
      action: () => {
        resetToAnanyaProfile();
        setCurrentPage('landing');
      }
    },
    {
      step: 2,
      title: "Step 2: Ask the Core Student Question",
      desc: "Student Ananya asks: 'I am a 2nd year engineering student in Telangana. My family income is ₹2 lakh. Which scholarships can I apply for? What documents do I need?'",
      actionLabel: "Launch Assistant & Ask Query",
      action: async () => {
        setCurrentPage('chat');
        await sendUserMessage("I am a 2nd year engineering student in Telangana. My family income is ₹2 lakh. Which scholarships can I apply for? What documents do I need?");
      }
    },
    {
      step: 3,
      title: "Step 3: AI Identifies Profile & Intent",
      desc: "SahaayAI parses: Course (Engineering), Year (2nd Year), State (Telangana), Income (₹2,00,000). If anything was missing, it proactively asks the minimum follow-up questions.",
      actionLabel: "Inspect Intent & Match Cards",
      action: () => {
        setCurrentPage('chat');
      }
    },
    {
      step: 4,
      title: "Step 4: Show Matched Scholarships",
      desc: "SahaayAI surfaces top opportunities ranked by deterministic eligibility points: Telangana ePASS, AICTE Pragati for Girls, Reliance Foundation UG, and Siemens Program.",
      actionLabel: "View Discovery Board",
      action: () => {
        setCurrentPage('scholarships');
      }
    },
    {
      step: 5,
      title: "Step 5: Inspect Strongest Match (92% Score)",
      desc: "Open Telangana ePASS Post-Matric Scholarship. Inspect the exact deterministic scoring breakdown (Course 25/25, Income 25/25, State 15/15, Education 15/15, Academic 10/10).",
      actionLabel: "Open Telangana ePASS Details",
      action: () => {
        setSelectedScholarship(MOCK_SCHOLARSHIPS[0]);
        setIsDetailModalOpen(true);
      }
    },
    {
      step: 6,
      title: "Step 6: Mandana AI Cognitive Synthesis",
      desc: "Demonstrate the Mandana AI cognitive pipeline: LEAN (evidence), TENSION (MeeSeva cycle & Convenor quota caveats), TAKE (practical steps), CONFIDENCE (High), and ASK (follow-up).",
      actionLabel: "Examine Mandana Reasoning",
      action: () => {
        setSelectedScholarship(MOCK_SCHOLARSHIPS[0]);
        setIsDetailModalOpen(true);
      }
    },
    {
      step: 7,
      title: "Step 7: Generate Personalized Checklist",
      desc: "Convert confusing PDF requirements into a live action checklist: MeeSeva Income Certificate, College Bonafide, TS EAMCET Allotment, Aadhaar, Bank Passbook with progress tracking.",
      actionLabel: "Generate & Open Checklist",
      action: () => {
        setIsDetailModalOpen(false);
        addScholarshipToChecklist(MOCK_SCHOLARSHIPS[0]);
        setCurrentPage('checklist');
      }
    },
    {
      step: 8,
      title: "Step 8: Document Intelligence Upload",
      desc: "Demonstrate Azure Document Intelligence adapter with sample gazette notice: Instant extraction of Income limit (₹2,00,000), Deadline (15 Dec 2026), and Required enclosures.",
      actionLabel: "Open Document AI & Analyze Gazette",
      action: () => {
        setCurrentPage('documents');
      }
    },
    {
      step: 9,
      title: "Step 9: Ask Questions on Uploaded Notice",
      desc: "Ask the notice: 'What is the income limit?' and 'What is the last date to apply?'. SahaayAI replies with grounded citations, section numbers, and exact page numbers.",
      actionLabel: "Test Document Q&A",
      action: () => {
        setCurrentPage('documents');
      }
    },
    {
      step: 10,
      title: "Step 10: Deadline Intelligence Dashboard",
      desc: "Student dashboard displays urgency categories (🔴 Closing soon, 🟡 Closing this month, 🟢 Plenty of time), simulated calendar reminders, and next recommended action.",
      actionLabel: "View Student Dashboard",
      action: () => {
        setCurrentPage('dashboard');
      }
    },
    {
      step: 11,
      title: "Step 11: Final Closing Pitch",
      desc: "“SahaayAI doesn't just tell students what opportunities exist. It tells them: WHY they qualify, WHAT they need, WHEN to act, and WHERE the information came from.”",
      actionLabel: "Complete Demo Tour",
      action: () => {
        setCurrentPage('landing');
      }
    }
  ];

  // Learn & Path Tour Steps
  const learnPathSteps = [
    {
      step: 1,
      title: "Step 1: Open Career Roadmaps Page",
      desc: "Open 'Find your path after Class 10 or Class 12'. Tagline: 'Choose your path. Build your skills. Reach your goal.' Explains streams, subjects, entrance exams, and skills in simple language.",
      actionLabel: "Open Career Roadmaps",
      action: () => {
        setCurrentPage('career-roadmaps');
      }
    },
    {
      step: 2,
      title: "Step 2: Select 'After Class 10'",
      desc: "Student navigates to explore options after 10th: Intermediate streams (MPC, BiPC, MEC, CEC, Humanities), Polytechnic Diplomas, ITI vocational trades, and flexible Open Schooling.",
      actionLabel: "Explore After Class 10",
      action: () => {
        setCurrentPage('after-10');
      }
    },
    {
      step: 3,
      title: "Step 3: Answer Stream Questionnaire",
      desc: "Student shares interests: Likes mathematics and computers, prefers practical problem solving, curious about software. SahaayAI evaluates without forcing sensitive information.",
      actionLabel: "View Stream Recommendation",
      action: () => {
        setCurrentPage('after-10');
      }
    },
    {
      step: 4,
      title: "Step 4: Show Three Exploration Options",
      desc: "Presents multiple pathways rather than a single choice: 1) MPC (Intermediate), 2) Polytechnic Diploma in Computer Engineering, 3) ITI / skill-based computer pathway (COPA).",
      actionLabel: "Inspect Pathway Cards",
      action: () => {
        setCurrentPage('after-10');
      }
    },
    {
      step: 5,
      title: "Step 5: Open MPC Stream Deep-Dive",
      desc: "Examine subjects (Maths, Physics, Chemistry), possible future degrees (Engineering, CS, Pure Sciences), skills to build, alternative routes, and items to verify.",
      actionLabel: "Inspect MPC Details",
      action: () => {
        setCurrentPage('after-10');
      }
    },
    {
      step: 6,
      title: "Step 6: Open Software Developer Career Card",
      desc: "Inspect what the professional does, required subjects, beginner activity ('Build a simple study timetable or webpage'), related scholarships (AICTE Pragati, Siemens), and reality check.",
      actionLabel: "Open Software Developer Card",
      action: () => {
        setCurrentPage('career-roadmaps');
      }
    },
    {
      step: 7,
      title: "Step 7: Open Class 10 Mathematics Learning",
      desc: "Explore foundational subject units (Algebra, Linear Equations), learning objectives, practical tasks, view demo syllabus outline, and download syllabus file.",
      actionLabel: "Open Subject Learning",
      action: () => {
        setCurrentPage('learn-subjects');
      }
    },
    {
      step: 8,
      title: "Step 8: Take Interactive Practice Quiz",
      desc: "Answer multiple-choice questions with instant scoring, step-by-step explanations, topics understood (Linear Equations), topics to revise, and diagnostic feedback.",
      actionLabel: "Open Practice Quiz Module",
      action: () => {
        setCurrentPage('quizzes');
      }
    },
    {
      step: 9,
      title: "Step 9: Open My Learning Plan",
      desc: "Track selected career goal, current stage (Class 10 completed), active weekly tasks, quiz performance (78% accuracy average), and connected scholarship opportunities.",
      actionLabel: "View My Learning Plan",
      action: () => {
        setCurrentPage('learning-plan');
      }
    },
    {
      step: 10,
      title: "Step 10: Ask AI Assistant Career Query",
      desc: "Ask SahaayAI: 'I completed 10th, I like computers, and I am weak in maths. What should I explore?'. Observe 10-element structured answer and Mandana reasoning layer (LEAN, TENSION, TAKE, CONFIDENCE, ASK).",
      actionLabel: "Ask Career Assistant Query",
      action: async () => {
        setCurrentPage('chat');
        await sendUserMessage("I completed 10th and I like computers. What can I choose?");
      }
    },
    {
      step: 11,
      title: "Step 11: Final Closing Message",
      desc: "“SahaayAI does not force students into one career. It helps them understand their options, compare pathways, build the right foundation, test their knowledge, discover scholarships, and take the next step with confidence.”",
      actionLabel: "Complete Extended Tour",
      action: () => {
        setCurrentPage('landing');
      }
    }
  ];

  const steps = tourMode === 'learn_path' ? learnPathSteps : scholarshipSteps;
  const current = steps[currentStep] || steps[0];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextIdx = currentStep + 1;
      setCurrentStep(nextIdx);
      steps[nextIdx].action();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      const prevIdx = currentStep - 1;
      setCurrentStep(prevIdx);
      steps[prevIdx].action();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in slide-in-from-bottom-5">
      <div className="bg-slate-900 text-white rounded-3xl shadow-2xl border border-slate-700/80 p-5 space-y-4">
        
        {/* Top Header with Tour Mode Switcher */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Interactive Demo Walkthrough
            </span>
          </div>
          <button
            onClick={() => setIsDemoTourOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tour Mode Toggle Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-800 rounded-xl text-xs font-semibold">
          <button
            onClick={() => { setTourMode('learn_path'); setCurrentStep(0); }}
            className={`py-1.5 rounded-lg transition-all flex items-center justify-center space-x-1 ${
              tourMode === 'learn_path' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Learn & Path Tour</span>
          </button>
          <button
            onClick={() => { setTourMode('scholarship'); setCurrentStep(0); }}
            className={`py-1.5 rounded-lg transition-all flex items-center justify-center space-x-1 ${
              tourMode === 'scholarship' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scholarship Tour</span>
          </button>
        </div>

        {/* Step Indicator */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>STEP {current.step} OF {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Title & Description */}
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-white">{current.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{current.desc}</p>
        </div>

        {/* Action Trigger Button */}
        <div>
          <button
            onClick={() => current.action()}
            className="w-full py-2.5 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-2 shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{current.actionLabel}</span>
          </button>
        </div>

        {/* Navigation Step Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 flex items-center space-x-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <span className="text-[11px] text-slate-500 font-mono">
            {currentStep + 1} / {steps.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg disabled:opacity-30 flex items-center space-x-1 font-semibold"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
