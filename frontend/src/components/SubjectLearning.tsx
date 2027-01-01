import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Subject, SubjectUnit, SupportedLanguage } from '../types';
import { 
  BookOpen, 
  Download, 
  HelpCircle, 
  Languages, 
  Sparkles, 
  CheckCircle, 
  FileText, 
  ExternalLink, 
  ChevronRight, 
  Play, 
  Eye, 
  ShieldAlert, 
  Check, 
  ArrowLeft,
  X
} from 'lucide-react';

export const SubjectLearning: React.FC = () => {
  const { 
    setCurrentPage, 
    selectedSubject, 
    setSelectedSubject, 
    language, 
    setLanguage, 
    addGoal, 
    t 
  } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<string>('class_10');
  const [selectedStream, setSelectedStream] = useState<string>('general');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [syllabusModalSubject, setSyllabusModalSubject] = useState<Subject | null>(null);
  const [syllabusText, setSyllabusText] = useState<string>('');
  const [completedTopicKeys, setCompletedTopicKeys] = useState<string[]>(['class10-mathematics-0']);

  useEffect(() => {
    loadSubjects();
  }, [selectedLevel, selectedStream]);

  const loadSubjects = async () => {
    setLoading(true);
    try {
      const data = await apiService.getSubjects(selectedLevel, selectedStream);
      setSubjects(data);
      if (selectedSubject) {
        setActiveSubject(selectedSubject);
      } else if (data.length > 0 && !activeSubject) {
        setActiveSubject(data[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenSyllabusModal = async (subject: Subject) => {
    setSyllabusModalSubject(subject);
    try {
      const res = await apiService.getSubjectSyllabus(subject.id);
      setSyllabusText(res.syllabus_text);
    } catch {
      setSyllabusText(`Demo Syllabus for ${subject.name}\n\nUnits:\n` + subject.units.map(u => u.name).join('\n'));
    }
  };

  const handleDownloadSyllabus = (subject: Subject) => {
    const textContent = syllabusText || `============================================================\nSAHAAYAI LEARN & PATH - DEMO SYLLABUS\nSubject: ${subject.name}\nLevel: ${subject.level.toUpperCase()}\n\nOVERVIEW:\n${subject.overview}\n\nUNITS:\n` +
      subject.units.map((u, i) => `Unit ${i + 1}: ${u.name}\nTopics: ${u.topics.join(', ')}\nObjectives: ${u.objectives.join('; ')}\nSummary: ${u.summary}\nPractice Task: ${u.practice_task}\n`).join('\n') +
      `\n------------------------------------------------------------\nDISCLAIMER: Demo syllabus — verify official board syllabus before exam preparation.\nBuilt for SahaayAI LEARN & PATH - Microsoft AI Hackathon\n============================================================`;
    
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${subject.id}_demo_syllabus.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleTopicCompleted = (key: string) => {
    setCompletedTopicKeys(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Foundational Subject Learning</span>
          </div>
          
          {/* Multilingual Selector */}
          <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <Languages className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                language === 'en' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('te')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                language === 'te' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              తెలుగు
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                language === 'hi' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Learn subjects and build your foundation
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mt-1">
            Build deep conceptual understanding with simplified explanations, real-world examples, downloadable syllabi, and practice self-assessments.
          </p>
        </div>

        {/* Level and Stream Selection Bar */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
          
          {/* Level Tabs */}
          <div className="flex items-center flex-wrap gap-2 text-xs">
            {[
              { id: 'class_10', label: 'Class 10' },
              { id: 'class_11', label: 'Intermediate / Class 11' },
              { id: 'class_12', label: 'Intermediate / Class 12' },
              { id: 'foundation', label: 'Foundation Learning' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => {
                  setSelectedLevel(lvl.id);
                  setActiveSubject(null);
                }}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                  selectedLevel === lvl.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* Stream Selector for Intermediate */}
          {selectedLevel !== 'class_10' && (
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-slate-400 font-semibold">Stream:</span>
              {(['all', 'mpc', 'bipc', 'mec', 'cec'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStream(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all ${
                    selectedStream === st
                      ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Main Subjects View: Subject Cards Selector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Available Subjects for {selectedLevel.replace('_', ' ').toUpperCase()} ({subjects.length})
          </h2>
          <span className="text-xs font-mono text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
            Demo Learning Content
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjects.map((s) => {
            const isSelected = activeSubject?.id === s.id;
            return (
              <div
                key={s.id}
                onClick={() => setActiveSubject(s)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-50/70 border-indigo-500 shadow-sm ring-1 ring-indigo-500'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                      {s.stream_code.toUpperCase()}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {s.units.length} Units
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{s.overview}</p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenSyllabusModal(s);
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-semibold"
                  >
                    View Syllabus →
                  </button>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}>
                    {isSelected ? 'Active' : 'Select'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Subject Detail Workspace */}
      {activeSubject && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
          
          {/* Header Bar */}
          <div className="flex items-start justify-between flex-wrap gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {activeSubject.category} • {activeSubject.level.replace('_', ' ').toUpperCase()}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {activeSubject.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                {activeSubject.overview}
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center flex-wrap gap-2">
              <button
                onClick={() => handleOpenSyllabusModal(activeSubject)}
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>View Syllabus</span>
              </button>

              <button
                onClick={() => handleDownloadSyllabus(activeSubject)}
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Download Syllabus</span>
              </button>

              <button
                onClick={() => {
                  setSelectedSubject(activeSubject);
                  setCurrentPage('quizzes');
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Take Subject Quiz</span>
              </button>
            </div>
          </div>

          {/* Units and Chapters List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Units & Learning Modules ({activeSubject.units.length} Chapters)
              </h3>
              <span className="text-xs text-slate-500">
                Click unit to inspect objectives and practice tasks
              </span>
            </div>

            <div className="space-y-4">
              {activeSubject.units.map((unit: SubjectUnit, unitIdx: number) => {
                const topicKey = `${activeSubject.id}-${unitIdx}`;
                const isCompleted = completedTopicKeys.includes(topicKey);

                return (
                  <div
                    key={unitIdx}
                    className="border border-slate-200 rounded-xl p-5 hover:border-indigo-300 transition-all space-y-4 bg-slate-50/50"
                  >
                    {/* Unit Title Bar */}
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div className="flex items-start space-x-3">
                        <button
                          onClick={() => toggleTopicCompleted(topicKey)}
                          className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors mt-0.5 ${
                            isCompleted 
                              ? 'bg-emerald-600 text-white' 
                              : 'border-2 border-slate-300 hover:border-emerald-500'
                          }`}
                        >
                          {isCompleted && <Check className="w-4 h-4" />}
                        </button>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Unit {unitIdx + 1}
                          </span>
                          <h4 className="text-base font-bold text-slate-900">{unit.name}</h4>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {isCompleted ? 'Completed' : 'Pending'}
                        </span>
                      </div>
                    </div>

                    {/* Topics and Objectives */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-white p-4 rounded-xl border border-slate-100">
                      <div>
                        <span className="font-bold text-slate-700 block mb-1">Topics Included:</span>
                        <div className="flex flex-wrap gap-1">
                          {unit.topics.map((t, i) => (
                            <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-bold text-slate-700 block mb-1">Learning Objectives:</span>
                        <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                          {unit.objectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Simple Explanation & Example */}
                    <div className="space-y-2 text-xs">
                      <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-100 text-blue-900 leading-relaxed">
                        <span className="font-bold block text-blue-950 mb-0.5">Core Concept Summary:</span>
                        {unit.summary}
                      </div>

                      <div className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-100 text-amber-950 leading-relaxed">
                        <span className="font-bold block text-amber-900 mb-0.5">Real-World Example:</span>
                        {unit.example}
                      </div>

                      <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-100 text-emerald-950 leading-relaxed flex items-start justify-between flex-wrap gap-2">
                        <div>
                          <span className="font-bold block text-emerald-900 mb-0.5">Hands-on Practice Task:</span>
                          {unit.practice_task}
                        </div>
                        <button
                          onClick={() => {
                            addGoal(`${unit.name}: Complete practice task`, 'subject', new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0]);
                            setCurrentPage('learning-plan');
                          }}
                          className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-semibold text-[11px] hover:bg-emerald-700 transition-colors"
                        >
                          Add to Plan →
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* Syllabus Modal */}
      {syllabusModalSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-5">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Demo Syllabus Outline
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  {syllabusModalSubject.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Level: {syllabusModalSubject.level.replace('_', ' ').toUpperCase()} • Category: {syllabusModalSubject.category}
                </p>
              </div>
              <button
                onClick={() => setSyllabusModalSubject(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Syllabus Text Output */}
            <div className="bg-slate-900 text-slate-100 font-mono text-xs p-4 rounded-xl max-h-96 overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {syllabusText || "Loading syllabus details..."}
            </div>

            {/* Disclaimer & Action */}
            <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-400 italic">
                * Demo syllabus — verify official state board syllabus before exam preparation.
              </span>
              <button
                onClick={() => handleDownloadSyllabus(syllabusModalSubject)}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold"
              >
                <Download className="w-4 h-4" />
                <span>Download as File</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Official Syllabus Safeguard */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500 flex items-start space-x-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p>
          All learning outlines and practice tasks provided here are demo educational content created for foundational exploration. Before board examinations (such as SSC or Intermediate), always refer to the official syllabus published by your respective State Board of Intermediate Education or Council.
        </p>
      </div>

    </div>
  );
};
