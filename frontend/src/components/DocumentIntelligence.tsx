import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  Search, 
  MessageSquare, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  DollarSign, 
  AlertCircle,
  FileSpreadsheet,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { DocumentAnalysis } from '../types';
import { apiService } from '../services/api';

export const DocumentIntelligence: React.FC = () => {
  const { t } = useApp();
  
  const [analyzedDoc, setAnalyzedDoc] = useState<DocumentAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [questionInput, setQuestionInput] = useState<string>('');
  const [qaHistory, setQaHistory] = useState<{ question: string; answer: string; page?: number; source?: string }[]>([]);
  const [isAsking, setIsAsking] = useState<boolean>(false);

  // Trigger analysis for preloaded sample or uploaded file
  const handleSelectSample = async (sampleId: string) => {
    setIsAnalyzing(true);
    setQaHistory([]);
    try {
      const result = await apiService.analyzeDocument(undefined, sampleId);
      setAnalyzedDoc(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setQaHistory([]);
    try {
      const result = await apiService.analyzeDocument(file);
      setAnalyzedDoc(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAsk = async (questionToAsk?: string) => {
    const q = questionToAsk || questionInput;
    if (!q.trim() || !analyzedDoc || isAsking) return;

    setIsAsking(true);
    setQuestionInput('');
    try {
      const res = await apiService.askDocumentQuestion(q, analyzedDoc);
      setQaHistory(prev => [
        ...prev,
        {
          question: q,
          answer: res.answer,
          page: res.page,
          source: res.source
        }
      ]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t.docAI.title}</h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            Azure Document Intelligence Adapter
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          {t.docAI.subtitle} (Local fallback extraction enabled for offline judging).
        </p>
      </div>

      {/* Upload & Sample Selector Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Upload Zone */}
        <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-slate-200 hover:border-brand-400 transition-colors flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">{t.docAI.uploadTitle}</h3>
            <p className="text-xs text-slate-400 mt-0.5">Supports PDF, PNG, JPG (Gazettes, Circulars, Notifications)</p>
          </div>
          <label className="cursor-pointer px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors">
            <span>Browse Computer</span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Sample Notices Selector */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.docAI.uploadOrSelect}
            </span>
            <p className="text-xs text-slate-400 mt-0.5">Instant 1-click test notices for judges and demonstrations:</p>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleSelectSample('telangana_notice')}
              className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-brand-400 hover:bg-brand-50/40 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-brand-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900 group-hover:text-brand-700">{t.docAI.sample1}</p>
                  <p className="text-[11px] text-slate-500">Dept of Backward Classes & Social Welfare</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
            </button>

            <button
              onClick={() => handleSelectSample('aicte_notice')}
              className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-purple-400 hover:bg-purple-50/40 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900 group-hover:text-purple-700">{t.docAI.sample2}</p>
                  <p className="text-[11px] text-slate-500">Ministry of Education, Govt of India</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

        </div>

      </div>

      {/* Analysis Loading State */}
      {isAnalyzing && (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
          <div className="w-8 h-8 mx-auto border-3 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold text-slate-800">Extracting clauses and grounding citations...</p>
        </div>
      )}

      {/* Extracted Document Intelligence View */}
      {analyzedDoc && !isAnalyzing && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Success Banner */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <div>
                <h4 className="text-sm font-bold text-emerald-950">{t.docAI.analyzedHeader}</h4>
                <p className="text-xs text-emerald-800">{analyzedDoc.document_name} • {analyzedDoc.confidence}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs font-bold bg-white text-emerald-800 rounded-lg shadow-2xs border border-emerald-200">
              {analyzedDoc.page_count} Pages Processed
            </span>
          </div>

          {/* Structured Document Details Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                  {analyzedDoc.document_type}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  {analyzedDoc.scholarship_name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">Issuing Authority: {analyzedDoc.issuing_authority}</p>
              </div>

              <div className="flex flex-col sm:items-end">
                <span className="text-[11px] text-slate-400">Application Deadline</span>
                <span className="text-sm font-bold text-slate-800">{analyzedDoc.deadline}</span>
              </div>
            </div>

            {/* Grid of Extracted Attributes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                  Eligibility Rule
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {analyzedDoc.eligibility_summary}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                  Income Limit Specified
                </span>
                <p className="text-base font-extrabold text-brand-700">
                  {analyzedDoc.income_limit}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                  Required Certificates ({analyzedDoc.required_documents.length})
                </span>
                <ul className="space-y-1 list-disc pl-4 text-slate-700">
                  {analyzedDoc.required_documents.map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                  Application Procedure
                </span>
                <p className="text-slate-700 leading-relaxed">
                  {analyzedDoc.application_procedure}
                </p>
              </div>

            </div>

            {/* Extracted Citations with Page Numbers */}
            <div className="space-y-2.5 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                {t.docAI.citations}
              </span>
              <div className="space-y-2 text-xs">
                {analyzedDoc.extracted_citations.map((cite, idx) => (
                  <div key={idx} className="p-3 bg-purple-50/50 rounded-xl border border-purple-200 flex items-start space-x-3">
                    <span className="px-2 py-0.5 rounded bg-purple-200 text-purple-900 font-mono font-bold text-[10px] flex-shrink-0 mt-0.5">
                      Page {cite.page}
                    </span>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800">{cite.section}</p>
                      <p className="text-slate-600 italic mt-0.5">"{cite.quote}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Document Q&A specified in Section 13 */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-slate-900 text-base">{t.docAI.askTitle}</h3>
            </div>

            {/* Quick Questions buttons */}
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleAsk(t.docAI.q1)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors"
              >
                "{t.docAI.q1}"
              </button>
              <button
                onClick={() => handleAsk(t.docAI.q2)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors"
              >
                "{t.docAI.q2}"
              </button>
              <button
                onClick={() => handleAsk(t.docAI.q3)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors"
              >
                "{t.docAI.q3}"
              </button>
            </div>

            {/* Q&A Thread */}
            {qaHistory.length > 0 && (
              <div className="space-y-3 pt-2">
                {qaHistory.map((qa, index) => (
                  <div key={index} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex items-center space-x-2 font-bold text-slate-900">
                      <span>User:</span>
                      <span>"{qa.question}"</span>
                    </div>
                    <div className="flex items-start space-x-2 text-slate-800 bg-white p-3 rounded-xl border border-slate-200">
                      <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium leading-relaxed">{qa.answer}</p>
                        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center space-x-3 text-[11px] text-slate-500 font-mono">
                          <span>Source: {qa.source}</span>
                          <span>•</span>
                          <span className="font-bold text-purple-700">Page: {qa.page}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Question Input */}
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="text"
                value={questionInput}
                onChange={e => setQuestionInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAsk()}
                placeholder="Ask any question about this uploaded notice..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
              <button
                onClick={() => handleAsk()}
                disabled={!questionInput.trim() || isAsking}
                className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center space-x-1"
              >
                <span>Ask AI</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
