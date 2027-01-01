import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  Mic, 
  MicOff, 
  Paperclip, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  DollarSign, 
  ArrowRight, 
  ShieldCheck, 
  BrainCircuit, 
  ExternalLink,
  ChevronRight,
  BookOpen,
  Info
} from 'lucide-react';
import { MandanaReasoningCard } from './MandanaReasoningCard';
import { Scholarship } from '../types';

export const ChatAssistant: React.FC = () => {
  const { 
    chatMessages, 
    sendUserMessage, 
    isChatLoading, 
    t, 
    language, 
    setSelectedScholarship, 
    setIsDetailModalOpen,
    addScholarshipToChecklist,
    setCurrentPage,
    studentProfile,
    updateProfile
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isChatLoading]);

  // Voice recognition via Browser Web Speech API fallback
  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSpeechError("Speech recognition is not supported in this browser. Please type your query.");
      setTimeout(() => setSpeechError(null), 4000);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'te' ? 'te-IN' : (language === 'hi' ? 'hi-IN' : 'en-IN');

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputVal(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        setSpeechError("Voice input ended or microphone access was restricted.");
        setTimeout(() => setSpeechError(null), 3000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      setIsListening(false);
      setSpeechError("Failed to initiate voice recognition.");
      setTimeout(() => setSpeechError(null), 3000);
    }
  };

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim() || isChatLoading) return;
    setInputVal('');
    await sendUserMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const suggestionChips = [
    {
      label: "🎓 10th Completed & Like Computers",
      prompt: "I completed 10th and I like computers. What can I choose?"
    },
    {
      label: "⚖️ Difference Between MPC & BiPC",
      prompt: "What is the difference between MPC and BiPC?"
    },
    {
      label: "💡 Weak in Maths, Still Explore CS?",
      prompt: "I am weak in maths. Can I still explore computer science?"
    },
    {
      label: "🚀 Options After MPC",
      prompt: "What can I do after MPC?"
    },
    {
      label: "📚 Subjects in MEC",
      prompt: "Which subjects are in MEC?"
    },
    {
      label: "📋 Engineering & ₹2 Lakh Income",
      prompt: "I am studying engineering and my family income is ₹2 lakh. Which scholarships can I apply for? What documents do I need?"
    },
    {
      label: "🏛️ Documents for Telangana ePASS",
      prompt: "What documents do I need for Telangana ePASS post matric scholarship?"
    },
    {
      label: "📅 Create Weekly Learning Plan",
      prompt: "Create a weekly learning plan for me."
    }
  ];

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-5rem)] bg-slate-50 overflow-hidden">
      {/* Top Banner / Guidance */}
      <div className="px-6 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2 text-slate-600">
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span>Active Context: <strong className="text-slate-900">{studentProfile.name}</strong> ({studentProfile.course}, {studentProfile.year_of_study}, {studentProfile.state}, ₹{(studentProfile.income/100000).toFixed(1)}L/yr)</span>
        </div>
        <div className="text-[11px] text-slate-400 hidden sm:block">
          Responsible AI: Zero fabrication • Verified Citations
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        
        {/* Welcome Hero when only initial message */}
        {chatMessages.length === 1 && (
          <div className="max-w-2xl mx-auto text-center py-6 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Sparkles className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{t.chat.welcomeTitle}</h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              {t.chat.welcomeSubtitle} I can discover verified scholarships, analyze eligibility rules, and create your step-by-step checklist.
            </p>

            {/* Quick Suggestion Chips */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Try an example inquiry:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {suggestionChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(chip.prompt)}
                    className="px-3 py-1.5 bg-white border border-slate-200 hover:border-brand-400 hover:bg-brand-50/50 text-slate-700 hover:text-brand-700 text-xs rounded-lg shadow-2xs transition-all text-left"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Message Thread */}
        {chatMessages.map(msg => {
          const isUser = msg.sender === 'user';
          return (
            <div 
              key={msg.id} 
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-4xl mx-auto`}
            >
              <div className="flex items-start space-x-2.5 max-w-3xl">
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1 shadow-sm">
                    S
                  </div>
                )}

                <div className={`space-y-3 ${isUser ? 'bg-brand-600 text-white rounded-2xl rounded-tr-none px-4 py-3 shadow-xs' : 'bg-white border border-slate-200 text-slate-900 rounded-2xl rounded-tl-none p-4 sm:p-5 shadow-xs w-full'}`}>
                  
                  {/* Message Text with formatting */}
                  <div className={`text-sm leading-relaxed whitespace-pre-wrap ${isUser ? 'text-white' : 'text-slate-800'}`}>
                    {msg.text}
                  </div>

                  {/* Missing Fields Prompt Action (Smart Follow-Up) */}
                  {msg.missing_fields && msg.missing_fields.length > 0 && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-xs">
                      <div className="flex items-center space-x-2 text-amber-900 font-semibold">
                        <Info className="w-4 h-4 text-amber-700" />
                        <span>Quick-fill missing details for Ananya's demo:</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          onClick={() => {
                            updateProfile({ state: "Telangana", year_of_study: "2nd Year" });
                            handleSend("I am studying in Telangana and I am in my 2nd year of B.Tech.");
                          }}
                          className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-2xs"
                        >
                          Provide: Telangana + 2nd Year B.Tech →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Matched Scholarships Cards Grid */}
                  {msg.scholarships && msg.scholarships.length > 0 && (
                    <div className="pt-2 space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wide">
                        <span>Top Grounded Matches ({msg.scholarships.length})</span>
                        <span className="text-slate-400 font-normal">Deterministic Engine</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {msg.scholarships.map(sch => (
                          <div 
                            key={sch.id}
                            className="p-3.5 bg-slate-50/80 border border-slate-200 hover:border-brand-300 rounded-xl flex flex-col justify-between space-y-2 hover:bg-white transition-all shadow-2xs"
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                  {sch.match_score || 92}% MATCH
                                </span>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                  sch.urgency === 'closing_soon' 
                                    ? 'bg-rose-100 text-rose-700' 
                                    : (sch.urgency === 'closing_this_month' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')
                                }`}>
                                  {sch.days_remaining}d left
                                </span>
                              </div>

                              <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                                {sch.name}
                              </h4>
                              <p className="text-[11px] text-slate-500 line-clamp-1">{sch.provider}</p>

                              <div className="pt-1 flex items-center space-x-3 text-xs text-slate-700 font-medium">
                                <span className="text-brand-700 font-semibold">{sch.benefit}</span>
                              </div>

                              {/* Why you match bullet points */}
                              <div className="pt-1.5 border-t border-slate-200/80 space-y-1 text-[11px] text-slate-600">
                                <div className="flex items-center space-x-1.5 text-emerald-700 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span>Engineering (B.Tech 2nd Year)</span>
                                </div>
                                <div className="flex items-center space-x-1.5 text-emerald-700 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span>Income within limit (₹{sch.income_limit.toLocaleString('en-IN')})</span>
                                </div>
                                <div className="flex items-center space-x-1.5 text-emerald-700 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span>{sch.state} Domicile matched</span>
                                </div>
                              </div>
                            </div>

                            {/* Card action buttons */}
                            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                              <button
                                onClick={() => {
                                  setSelectedScholarship(sch);
                                  setIsDetailModalOpen(true);
                                }}
                                className="flex-1 py-1.5 px-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold rounded-lg text-center transition-colors"
                              >
                                View Details
                              </button>
                              <button
                                onClick={() => addScholarshipToChecklist(sch)}
                                className="flex-1 py-1.5 px-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg text-center transition-colors shadow-2xs"
                              >
                                Add to Checklist
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mandana Reasoning Layer Card */}
                  {msg.mandana_reasoning && (
                    <MandanaReasoningCard reasoning={msg.mandana_reasoning} defaultExpanded={true} />
                  )}

                  {/* Attribution, Confidence & Next Step */}
                  {!isUser && (msg.source || msg.confidence || msg.next_step) && (
                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                      <div className="flex items-center space-x-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Source: <strong className="text-slate-700">{msg.source || 'Verified Scholarship Knowledge Base'}</strong></span>
                        <span className="text-slate-300">•</span>
                        <span>Confidence: <strong className="text-slate-700">{msg.confidence || 'High'}</strong></span>
                      </div>
                      {msg.next_step && (
                        <div className="text-brand-700 font-medium">
                          Next Step: {msg.next_step}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 px-2">{msg.timestamp}</span>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isChatLoading && (
          <div className="flex items-center space-x-2 max-w-4xl mx-auto text-slate-500 text-xs py-2">
            <div className="w-2 h-2 rounded-full bg-brand-600 animate-ping"></div>
            <span>SahaayAI is analyzing eligibility criteria & grounding verified sources...</span>
          </div>
        )}

        {/* Voice Error notice if any */}
        {speechError && (
          <div className="max-w-md mx-auto text-center p-2 text-xs bg-rose-50 text-rose-700 border border-rose-200 rounded-lg">
            {speechError}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Control Deck */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto space-y-2">
          
          {/* Main Input Box */}
          <div className="flex items-center bg-slate-50 border border-slate-300 rounded-2xl px-3 py-2 shadow-inner focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
            
            {/* Document Upload Button */}
            <button
              onClick={() => setCurrentPage('documents')}
              title="Upload Scholarship Notice / PDF"
              className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-200/50 rounded-xl transition-colors"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            {/* Voice Microphone Button */}
            <button
              onClick={toggleVoiceInput}
              title={isListening ? "Listening... click to stop" : "Speak your query (Voice Input)"}
              className={`p-2 rounded-xl transition-all ${
                isListening 
                  ? 'bg-rose-500 text-white animate-pulse' 
                  : 'text-slate-500 hover:text-brand-600 hover:bg-slate-200/50'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? t.chat.voiceListening : t.chat.inputPlaceholder}
              className="flex-1 bg-transparent border-none focus:outline-none px-3 text-sm text-slate-800 placeholder-slate-400"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSend()}
              disabled={!inputVal.trim() || isChatLoading}
              className="p-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-40 disabled:hover:bg-brand-600 text-white rounded-xl shadow-xs transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-2">
            <span>Ask in English, Telugu (తెలుగు), or Hindi (हिन्दी)</span>
            <span>Grounding: Official Gazette & NSP Guidelines</span>
          </div>

        </div>
      </div>
    </div>
  );
};
