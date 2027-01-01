import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { QuizQuestion, QuizResult, PracticeTask } from '../types';
import { 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw, 
  BookOpen, 
  Award, 
  FileText, 
  Download, 
  Sparkles, 
  ShieldAlert, 
  Check, 
  Play, 
  Filter,
  CheckSquare
} from 'lucide-react';

export const QuizModule: React.FC = () => {
  const { 
    selectedSubject, 
    recordQuizScore, 
    addGoal, 
    setCurrentPage, 
    language 
  } = useApp();

  // Mode: 'quiz' | 'practice_tasks' | 'mini_exam'
  const [activeTab, setActiveTab] = useState<'quiz' | 'practice_tasks' | 'mini_exam'>('quiz');

  // Filter States
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    selectedSubject ? selectedSubject.id : 'class10-mathematics'
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [isTimerEnabled, setIsTimerEnabled] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);

  // Quiz Engine States
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedAnswers, setSubmittedAnswers] = useState<boolean>(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  // Practice Tasks
  const [tasks, setTasks] = useState<PracticeTask[]>([]);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(['task-r01']);

  // Mini-Exam States
  const [isExamRunning, setIsExamRunning] = useState<boolean>(false);
  const [examQuestionCount, setExamQuestionCount] = useState<number>(5);
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);

  const subjectOptions = [
    { id: 'class10-mathematics', name: 'Class 10 Mathematics' },
    { id: 'class10-general-science', name: 'Class 10 General Science' },
    { id: 'class10-social-studies', name: 'Class 10 Social Studies' },
    { id: 'class10-english', name: 'Class 10 English Language' },
    { id: 'mpc-mathematics', name: 'MPC Mathematics' },
    { id: 'mpc-physics', name: 'MPC Physics' },
    { id: 'mpc-chemistry', name: 'MPC Chemistry' },
    { id: 'bipc-biology', name: 'BiPC Biology' },
    { id: 'mec-economics', name: 'MEC Economics' },
    { id: 'cec-civics', name: 'CEC Civics' }
  ];

  useEffect(() => {
    loadQuestions();
    loadTasks();
  }, [selectedSubjectId, selectedDifficulty]);

  // Timer simulation
  useEffect(() => {
    let interval: any = null;
    if (isTimerEnabled && !quizResult && !examSubmitted && (activeTab === 'quiz' || isExamRunning)) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerEnabled, quizResult, examSubmitted, activeTab, isExamRunning]);

  const loadQuestions = async () => {
    try {
      const data = await apiService.getQuizzes(
        selectedSubjectId,
        undefined,
        selectedDifficulty === 'all' ? undefined : selectedDifficulty
      );
      setQuestions(data);
      setCurrentIndex(0);
      setUserAnswers({});
      setSubmittedAnswers(false);
      setQuizResult(null);
      setTimerSeconds(0);
    } catch (e) {
      console.error(e);
    }
  };

  const loadTasks = async () => {
    try {
      const data = await apiService.getPracticeTasks();
      setTasks(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectAnswer = (option: string) => {
    if (quizResult || submittedAnswers) return;
    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    setUserAnswers(prev => ({
      ...prev,
      [currentQ.id]: option
    }));
  };

  const handleSubmitQuiz = async () => {
    setIsEvaluating(true);
    try {
      const res = await apiService.submitQuiz(selectedSubjectId, userAnswers);
      setQuizResult(res);
      setSubmittedAnswers(true);
      const subjName = subjectOptions.find(s => s.id === selectedSubjectId)?.name || 'Subject';
      recordQuizScore(subjName, res.score, res.total_questions);
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleRetryQuiz = () => {
    setUserAnswers({});
    setSubmittedAnswers(false);
    setQuizResult(null);
    setCurrentIndex(0);
    setTimerSeconds(0);
  };

  const toggleTaskCompleted = (taskId: string) => {
    setCompletedTaskIds(prev =>
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    );
  };

  const downloadExamReport = () => {
    if (!quizResult) return;
    const text = `============================================================\nSAHAAYAI LEARN & PATH - PRACTICE EXAM REPORT\nSubject: ${selectedSubjectId}\nDate: ${new Date().toLocaleDateString()}\nTime Spent: ${Math.floor(timerSeconds / 60)}m ${timerSeconds % 60}s\n\nSCORE: ${quizResult.score} / ${quizResult.total_questions} (${quizResult.accuracy_percentage}%)\n\nFEEDBACK:\n${quizResult.feedback_message}\n\nTOPICS MASTERED:\n${quizResult.topics_understood.join(', ') || 'None'}\n\nTOPICS TO REVISE:\n${quizResult.topics_to_revise.join(', ') || 'None'}\n\n------------------------------------------------------------\nDISCLAIMER: This is a practice self-assessment exam, not an official board examination.\n============================================================`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `practice_exam_report_${selectedSubjectId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const currentQ = questions[currentIndex];

  // Get question text translated if available
  const getQuestionText = (q: QuizQuestion) => {
    if (language !== 'en' && q.translations && q.translations[language]) {
      return q.translations[language].question;
    }
    return q.question;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Self-Assessment & Mastery</span>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => { setActiveTab('quiz'); handleRetryQuiz(); }}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'quiz' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Interactive Quiz
            </button>
            <button
              onClick={() => setActiveTab('practice_tasks')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'practice_tasks' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Practice & Tasks
            </button>
            <button
              onClick={() => { setActiveTab('mini_exam'); handleRetryQuiz(); }}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'mini_exam' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Practice Mini-Exam
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Quizzes, Practice & Mini-Exams
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mt-1">
            Test your understanding with instant feedback, step-by-step explanations, topics to revise, and offline practical activities.
          </p>
        </div>

        {/* Filter Toolbar (Subject & Difficulty) */}
        {activeTab !== 'practice_tasks' && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2 flex-wrap gap-y-2">
              <span className="font-semibold text-slate-400">Subject:</span>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {subjectOptions.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>

              <span className="font-semibold text-slate-400 ml-2">Difficulty:</span>
              <div className="flex items-center space-x-1">
                {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDifficulty(d)}
                    className={`px-2.5 py-1 rounded-md capitalize font-medium ${
                      selectedDifficulty === d
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Timer */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsTimerEnabled(!isTimerEnabled)}
                className={`px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1 border ${
                  isTimerEnabled ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Timer {isTimerEnabled ? `${Math.floor(timerSeconds / 60)}:${(timerSeconds % 60).toString().padStart(2, '0')}` : 'Off'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TAB 1: INTERACTIVE QUIZ ENGINE */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {questions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
              <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                This quiz is not available in demo data yet. Try another subject.
              </p>
              <button
                onClick={() => setSelectedSubjectId('class10-mathematics')}
                className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl"
              >
                Load Class 10 Mathematics Quiz
              </button>
            </div>
          ) : !quizResult ? (
            /* Active Question Runner */
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              {/* Question Stepper Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Topic: <span className="font-semibold text-slate-700">{currentQ.topic}</span> • Difficulty: <span className="capitalize font-semibold text-slate-700">{currentQ.difficulty}</span>
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="flex items-center space-x-1">
                  {questions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                        currentIndex === idx
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : userAnswers[q.id]
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {getQuestionText(currentQ)}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === opt;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectAnswer(opt)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between text-xs sm:text-sm ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/80 font-bold text-indigo-900 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Navigation and Submit Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  ← Previous
                </button>

                <div className="flex items-center space-x-2">
                  {currentIndex < questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentIndex(i => Math.min(questions.length - 1, i + 1))}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={isEvaluating || Object.keys(userAnswers).length === 0}
                      className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs disabled:opacity-50"
                    >
                      {isEvaluating ? 'Evaluating...' : 'Submit Quiz & View Results'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Quiz Result View */
            <div className="bg-white border-2 border-indigo-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-md animate-fadeIn">
              
              {/* Score Header */}
              <div className="flex items-start justify-between flex-wrap gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Your Exploration Result
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    Quiz Evaluation & Conceptual Review
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {quizResult.disclaimer}
                  </p>
                </div>

                <div className="flex items-center space-x-3 bg-indigo-50 border border-indigo-200 px-5 py-3 rounded-2xl">
                  <div className="text-center">
                    <span className="text-2xl font-black text-indigo-700">{quizResult.score} / {quizResult.total_questions}</span>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">Score</p>
                  </div>
                  <div className="h-8 w-px bg-indigo-200"></div>
                  <div className="text-center">
                    <span className="text-2xl font-black text-indigo-700">{quizResult.accuracy_percentage}%</span>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">Accuracy</p>
                  </div>
                </div>
              </div>

              {/* Feedback Note */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900 block mb-0.5">Performance Feedback:</span>
                {quizResult.feedback_message}
              </div>

              {/* Topics Understood vs Topics to Revise */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-xl space-y-1.5">
                  <span className="font-bold text-emerald-900 block flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Topics You Understood ({quizResult.topics_understood.length})</span>
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {quizResult.topics_understood.map((top, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white border border-emerald-200 text-emerald-800 rounded font-medium">
                        {top}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-xl space-y-1.5">
                  <span className="font-bold text-amber-900 block flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4 text-amber-600" />
                    <span>Topics to Revise ({quizResult.topics_to_revise.length})</span>
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {quizResult.topics_to_revise.length > 0 ? (
                      quizResult.topics_to_revise.map((top, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white border border-amber-200 text-amber-800 rounded font-medium">
                          {top}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-500 italic">No topics flagged for urgent revision. Excellent!</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Detailed Question Review with Explanations */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-slate-900">Step-by-Step Question Explanations:</h4>
                <div className="space-y-3">
                  {quizResult.question_details.map((q, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border text-xs space-y-2 ${
                        q.is_correct ? 'bg-white border-slate-200' : 'bg-rose-50/30 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-bold text-slate-900">Q{idx + 1}. {q.question}</span>
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          q.is_correct ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {q.is_correct ? '✓ Correct' : '✗ Incorrect'}
                        </span>
                      </div>

                      <div className="flex items-center space-x-4 text-[11px]">
                        <span>Your Answer: <strong className={q.is_correct ? 'text-emerald-700' : 'text-rose-700'}>{q.user_answer || 'Skipped'}</strong></span>
                        <span>Correct Answer: <strong className="text-emerald-700">{q.correct_answer}</strong></span>
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-slate-600 text-[11px] leading-relaxed">
                        <strong className="text-slate-800">Explanation: </strong>
                        {q.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry Quiz</span>
                  </button>
                  <button
                    onClick={downloadExamReport}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-700"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Report</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    addGoal(`Revise ${quizResult.topics_to_revise[0] || 'core concepts'}`, 'quiz', new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]);
                    setCurrentPage('learning-plan');
                  }}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs"
                >
                  Save to My Learning Plan →
                </button>
              </div>

            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRACTICE AND TASKS (RURAL-FIRST & OFFLINE-FRIENDLY) */}
      {activeTab === 'practice_tasks' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Practical Offline & Low-Bandwidth Tasks</h2>
              <p className="text-xs text-slate-500">Hands-on exercises achievable with common materials at home, school, or community centers.</p>
            </div>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-full border border-emerald-200">
              {completedTaskIds.length}/{tasks.length} Completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tasks.map((task) => {
              const isDone = completedTaskIds.includes(task.id);
              return (
                <div
                  key={task.id}
                  className={`bg-white border rounded-2xl p-6 transition-all space-y-4 flex flex-col justify-between ${
                    isDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                          {task.subject} • {task.difficulty}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-1">{task.title}</h3>
                      </div>
                      <span className="text-xs text-slate-500 font-medium">
                        ⏱ {task.estimated_time}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600">
                      <strong className="text-slate-800 block mb-0.5">Required Materials:</strong>
                      {task.required_materials}
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <strong className="text-slate-900 block">Step-by-Step Instructions:</strong>
                      <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                        {task.instructions.map((ins, i) => (
                          <li key={i}>{ins}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="text-[11px] text-slate-500 bg-slate-50/80 p-2 rounded-lg">
                      <strong>Evaluation Criteria: </strong>{task.evaluation_criteria}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => toggleTaskCompleted(task.id)}
                      className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        isDone 
                          ? 'bg-emerald-600 text-white' 
                          : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Task Completed' : 'Mark Complete'}</span>
                    </button>

                    <button
                      onClick={() => {
                        addGoal(`Complete task: ${task.title}`, 'project', new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0]);
                        setCurrentPage('learning-plan');
                      }}
                      className="text-xs text-indigo-600 font-semibold hover:underline"
                    >
                      Add to Weekly Plan →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: PRACTICE MINI-EXAM */}
      {activeTab === 'mini_exam' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                Practice Mini-Exam
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">
                Timed Practice Examination Simulator
              </h2>
              <p className="text-xs text-slate-500">
                Simulate examination conditions with randomized subject questions, timer tracking, and a downloadable performance report.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-600 block">Selected Subject:</span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  {subjectOptions.find(s => s.id === selectedSubjectId)?.name}
                </span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-600 block">Number of Questions:</span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  {questions.length} Questions (Demo Limit)
                </span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-600 block">Exam Nature:</span>
                <span className="text-sm font-bold text-amber-800 mt-0.5 block">
                  Practice Assessment
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setIsTimerEnabled(true);
                  setActiveTab('quiz');
                }}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start Practice Mini-Exam Now</span>
              </button>
            </div>

            {/* Safeguard Notice */}
            <div className="text-xs text-slate-400 italic text-center">
              * Clearly labeled: “Practice exam — not an official board examination.”
            </div>
          </div>
        </div>
      )}

      {/* Safeguard Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500 flex items-start space-x-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p>
          Quiz scores are diagnostic practice tools designed to pinpoint topics for revision. SahaayAI does not use quiz results to label students, reject candidates, or predict board examination grades.
        </p>
      </div>

    </div>
  );
};
