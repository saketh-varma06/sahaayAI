import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, 
  BookOpen, 
  CheckSquare, 
  ArrowRight, 
  ShieldCheck, 
  PlayCircle, 
  Sparkles, 
  FileText, 
  Languages, 
  HelpCircle,
  Building,
  Target,
  Clock
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, t, setIsDemoTourOpen, setIsProfileModalOpen, studentProfile } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-slate-50 border-b border-slate-200 py-16 sm:py-24">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none opacity-40">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-200/50 blur-3xl"></div>
          <div className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-50 border border-brand-200 rounded-full text-brand-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Multilingual AI Opportunity Assistant</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">Telangana & National Schemes</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            <span className="block text-brand-600">{t.appName}</span>
            <span className="text-slate-800 text-3xl sm:text-5xl font-bold mt-2 block">
              {t.tagline}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {t.subtitle}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setCurrentPage('chat')}
              className="inline-flex items-center space-x-2 px-6 py-3.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <span>{t.hero.findScholarships}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsDemoTourOpen(true)}
              className="inline-flex items-center space-x-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-xs transition-all"
            >
              <PlayCircle className="w-4 h-4 text-brand-600" />
              <span>{t.hero.tryDemo}</span>
            </button>
          </div>

          {/* Trust Statement */}
          <div className="pt-2 flex items-center justify-center space-x-2 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.trustStatement}</span>
          </div>

          {/* Highlight chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-medium text-slate-600">
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-full shadow-xs">🌐 English · తెలుగు · हिन्दी</span>
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-full shadow-xs">🎓 Scholarships + career pathways</span>
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-full shadow-xs">✅ Source · Confidence · Next step on every match</span>
          </div>

          {/* Live Persona Quick Bar */}
          <div className="pt-6">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 bg-white px-4 py-2.5 rounded-xl max-w-full border border-slate-200 shadow-sm text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Current Demo Profile:</span>
              <span className="bg-blue-50 text-brand-700 px-2 py-0.5 rounded font-medium">
                {studentProfile.name} • {studentProfile.course} (2nd Year, Telangana)
              </span>
              <span className="text-slate-400">|</span>
              <span>Income: ₹{(studentProfile.income / 100000).toFixed(1)} Lakh/yr</span>
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                className="text-brand-600 font-medium hover:underline ml-2"
              >
                Change →
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3 Core Experience Feature Cards: DISCOVER, UNDERSTAND, ACT */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Core Experience</p>
          <h2 className="text-xl sm:text-3xl font-bold text-slate-900 mt-1 leading-snug">
            UNDERSTAND → FIND → VERIFY → EXPLAIN → CHECKLIST → ACT
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl mx-auto">
            Not just another chat interface. sahaayAI transforms confusing, scattered scholarship rules into verified personalized steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: DISCOVER */}
          <div 
            onClick={() => setCurrentPage('scholarships')}
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-brand-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-slate-900 tracking-wide">{t.hero.discoverTitle}</h3>
              <span className="text-xs font-mono text-brand-600 font-bold">01</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.hero.discoverDesc}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-600">
              <span>Explore matching engine</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: UNDERSTAND */}
          <div 
            onClick={() => setCurrentPage('chat')}
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-mandana-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-slate-900 tracking-wide">{t.hero.understandTitle}</h3>
              <span className="text-xs font-mono text-mandana-600 font-bold">02</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.hero.understandDesc} Powered by Mandana cognitive reasoning (LEAN, TENSION, TAKE).
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-mandana-600">
              <span>Ask sahaayAI in plain words</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: ACT */}
          <div 
            onClick={() => setCurrentPage('checklist')}
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-slate-900 tracking-wide">{t.hero.actTitle}</h3>
              <span className="text-xs font-mono text-emerald-600 font-bold">03</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.hero.actDesc} Track required certificates, MeeSeva steps, and deadlines.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
              <span>Build application roadmap</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>

      {/* NEW: SAHAAYAI LEARN & PATH SHOWCASE SECTION */}
      <section className="py-14 bg-gradient-to-b from-indigo-900 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/30 border border-indigo-400/30 rounded-full text-indigo-200 text-xs font-semibold">
              <Compass className="w-3.5 h-3.5 text-indigo-300" />
              <span>NEW MAJOR MODULE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              sahaayAI LEARN & PATH
            </h2>
            <p className="text-indigo-200 text-sm sm:text-base font-medium">
              “Choose your path. Build your skills. Reach your goal.”
            </p>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto">
              Empowering students after Class 10 & Class 12 with stream exploration, subject roadmaps, practice quizzes, and downloadable syllabi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div 
              onClick={() => setCurrentPage('after-10')}
              className="bg-white/10 hover:bg-white/15 border border-white/10 hover:border-indigo-400 rounded-2xl p-5 cursor-pointer transition-all space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                10
              </div>
              <h3 className="font-bold text-base text-white group-hover:text-indigo-200">After Class 10</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Understand MPC, BiPC, MEC, CEC, Humanities, Polytechnic Diplomas & ITI trade programs.
              </p>
              <span className="text-xs text-indigo-300 font-semibold inline-flex items-center space-x-1">
                <span>Explore Options</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div 
              onClick={() => setCurrentPage('after-12')}
              className="bg-white/10 hover:bg-white/15 border border-white/10 hover:border-blue-400 rounded-2xl p-5 cursor-pointer transition-all space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center font-bold">
                12
              </div>
              <h3 className="font-bold text-base text-white group-hover:text-blue-200">After Class 12</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Explore degree pathways, entrance exams, required skills, and connected scholarships.
              </p>
              <span className="text-xs text-blue-300 font-semibold inline-flex items-center space-x-1">
                <span>Explore Pathways</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div 
              onClick={() => setCurrentPage('learn-subjects')}
              className="bg-white/10 hover:bg-white/15 border border-white/10 hover:border-emerald-400 rounded-2xl p-5 cursor-pointer transition-all space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white group-hover:text-emerald-200">Learn Subjects</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Study foundational units, practical examples, and download demo syllabi in simple language.
              </p>
              <span className="text-xs text-emerald-300 font-semibold inline-flex items-center space-x-1">
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div 
              onClick={() => setCurrentPage('quizzes')}
              className="bg-white/10 hover:bg-white/15 border border-white/10 hover:border-amber-400 rounded-2xl p-5 cursor-pointer transition-all space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white group-hover:text-amber-200">Quizzes & Practice</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                MCQ self-assessment with instant feedback, topics to revise, and offline practical tasks.
              </p>
              <span className="text-xs text-amber-300 font-semibold inline-flex items-center space-x-1">
                <span>Test Knowledge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiator Showcase Section */}
      <section className="bg-slate-100/70 border-y border-slate-200 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md text-xs font-semibold">
                <span>The Core Differentiator</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                “sahaayAI converts scattered opportunity information into a verified, personalized action plan.”
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rather than generic hallucinations, every recommendation is backed by three non-negotiable guarantees:
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-center space-x-3 text-xs font-semibold text-slate-800">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-brand-600 flex items-center justify-center font-bold">1</div>
                  <span>SOURCE — Official gazette, government GO, or foundation circular citation.</span>
                </div>
                <div className="flex items-center space-x-3 text-xs font-semibold text-slate-800">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-brand-600 flex items-center justify-center font-bold">2</div>
                  <span>CONFIDENCE — Clear indication of certainty and missing eligibility parameters.</span>
                </div>
                <div className="flex items-center space-x-3 text-xs font-semibold text-slate-800">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-brand-600 flex items-center justify-center font-bold">3</div>
                  <span>NEXT STEP — Concrete document preparation instructions before closing date.</span>
                </div>
              </div>
            </div>

            {/* Differentiator Preview Card */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-sans font-bold text-slate-800 text-sm">Why you may qualify</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">92% Match</span>
              </div>
              <div className="space-y-1.5 text-slate-700">
                <div className="flex items-center space-x-2 text-emerald-600">
                  <span>✓</span> <span className="text-slate-800">Engineering student (B.Tech 2nd Year)</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-600">
                  <span>✓</span> <span className="text-slate-800">Family income ₹2,00,000 (below ₹2 Lakh limit)</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-600">
                  <span>✓</span> <span className="text-slate-800">Telangana domicile & Convenor admission</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-600">
                  <span>✓</span> <span className="text-slate-800">Required academic level (78.5% &gt; 50%)</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                <div><span className="font-bold text-slate-700">Confidence:</span> High (Verified Ground Truth)</div>
                <div><span className="font-bold text-slate-700">Source:</span> Telangana ePASS Official Notification G.O.Ms.No. 45</div>
                <div><span className="font-bold text-slate-700">Deadline:</span> 15 December 2026 (69 days left)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Landing Message from Section 28 */}
      <footer className="mt-auto py-12 bg-white border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Every opportunity should be understandable.
          </h3>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.finalMessage}
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setCurrentPage('chat')}
              className="px-5 py-2.5 text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-lg shadow-sm transition-all"
            >
              Ask sahaayAI Today
            </button>
            <button
              onClick={() => setCurrentPage('documents')}
              className="px-5 py-2.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-all"
            >
              Upload Scholarship Notice (PDF)
            </button>
          </div>
          <div className="pt-5 mt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
            <span>Built for the Think Beyond Microsoft hackathon</span>
            <a href="https://github.com/saketh-varma06/sahaayAI" target="_blank" rel="noreferrer" className="font-medium text-brand-600 hover:underline">GitHub repo</a>
            <a href="https://saketh-varma06.github.io/sahaayAI/" target="_blank" rel="noreferrer" className="font-medium text-brand-600 hover:underline">Live demo</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
