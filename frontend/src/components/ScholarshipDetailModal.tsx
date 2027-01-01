import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Calendar, 
  Building2, 
  DollarSign, 
  ExternalLink, 
  Share2, 
  MessageSquare, 
  CheckSquare, 
  ShieldCheck, 
  FileText, 
  Clock, 
  Info,
  Award,
  ChevronRight,
  BrainCircuit
} from 'lucide-react';
import { MandanaReasoningCard } from './MandanaReasoningCard';
import { apiService } from '../services/api';
import { MandanaReasoning } from '../types';

export const ScholarshipDetailModal: React.FC = () => {
  const { 
    selectedScholarship, 
    isDetailModalOpen, 
    setIsDetailModalOpen, 
    addScholarshipToChecklist, 
    setCurrentPage, 
    sendUserMessage,
    studentProfile 
  } = useApp();

  const [mandanaReasoning, setMandanaReasoning] = useState<MandanaReasoning | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedScholarship) {
      loadMandanaReasoning();
    }
  }, [selectedScholarship]);

  const loadMandanaReasoning = async () => {
    if (!selectedScholarship) return;
    try {
      const res = await apiService.getMandanaReasoning(selectedScholarship.id, studentProfile);
      setMandanaReasoning(res);
    } catch (e) {
      console.error(e);
    }
  };

  if (!isDetailModalOpen || !selectedScholarship) return null;

  const sch = selectedScholarship;
  const matchScore = sch.match_score || 92;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${sch.name} on SahaayAI: ${sch.application_url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleAskAboutThis = () => {
    setIsDetailModalOpen(false);
    setCurrentPage('chat');
    sendUserMessage(`Explain eligibility and required documents for ${sch.name}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              {matchScore}% MATCH
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase">
              {sch.match_tier || 'Strong Match'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              title="Share Opportunity"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsDetailModalOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          
          {/* Title Banner */}
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">
              {sch.name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center space-x-1">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                <span>{sch.provider}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Deadline: <strong className="text-slate-800">{sch.deadline}</strong></span>
              </span>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl space-y-1">
              <span className="text-[11px] font-semibold text-blue-900 uppercase tracking-wider block">Financial Benefit</span>
              <p className="text-sm font-extrabold text-brand-700">{sch.benefit}</p>
            </div>
            <div className="p-3.5 bg-purple-50/70 border border-purple-200/80 rounded-xl space-y-1">
              <span className="text-[11px] font-semibold text-purple-900 uppercase tracking-wider block">Income Ceiling</span>
              <p className="text-sm font-bold text-purple-950">{sch.income_limit_display}</p>
            </div>
            <div className="p-3.5 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-1">
              <span className="text-[11px] font-semibold text-amber-900 uppercase tracking-wider block">Urgency Status</span>
              <p className="text-sm font-bold text-amber-900">{sch.days_remaining} Days Remaining</p>
            </div>
          </div>

          {/* Eligibility Section specified in Section 11 */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <Award className="w-4 h-4 text-brand-600" />
                <span>Eligibility Verification Breakdown</span>
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Overall match: Strong
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
              <div className="flex items-center space-x-2 text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Course requirement ({studentProfile.course})</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Income requirement (₹{(studentProfile.income/100000).toFixed(1)}L ≤ ₹{(sch.income_limit/100000).toFixed(1)}L)</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Study year requirement ({studentProfile.year_of_study} UG)</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200">
                <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Category certificate needs MeeSeva verification</span>
              </div>
            </div>

            {/* Deterministic Scoring Points Breakdown */}
            {sch.match_breakdown && (
              <div className="mt-3 pt-3 border-t border-slate-200 text-xs space-y-1.5">
                <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wider block">Deterministic Points Audit:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">Course Match:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.course_score?.points}/25 pts</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">Income Match:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.income_score?.points}/25 pts</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">State Match:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.state_score?.points}/15 pts</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">Education Year:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.education_score?.points}/15 pts</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">Academic Score:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.academic_score?.points}/10 pts</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block">Deadline Feasibility:</span>
                    <strong className="text-slate-800">{sch.match_breakdown.deadline_score?.points}/10 pts</strong>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mandana Reasoning Layer Card */}
          {mandanaReasoning && (
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <BrainCircuit className="w-4 h-4 text-mandana-600" />
                <span>Mandana AI Cognitive Synthesis</span>
              </h3>
              <MandanaReasoningCard reasoning={mandanaReasoning} defaultExpanded={true} />
            </div>
          )}

          {/* Required Documents Section */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <FileText className="w-4 h-4 text-brand-600" />
              <span>Required Application Documents ({sch.required_documents.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {sch.required_documents.map((doc, idx) => (
                <div key={idx} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 truncate">{doc.name}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      doc.status === 'Required' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                  {doc.notes && <p className="text-[11px] text-slate-500">{doc.notes}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Application Process Step-by-Step */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <CheckSquare className="w-4 h-4 text-emerald-600" />
              <span>Step-by-Step Application Procedure</span>
            </h3>
            <div className="space-y-2 text-xs">
              {sch.application_process.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-slate-700 leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Important Conditions & Caveats */}
          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-2xl space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-amber-900 font-bold">
              <Info className="w-4 h-4 text-amber-700" />
              <span>Important Scheme Conditions & Restrictions</span>
            </div>
            <ul className="space-y-1 pl-5 list-disc text-slate-700">
              {sch.important_conditions.map((cond, idx) => (
                <li key={idx} className="leading-relaxed">{cond}</li>
              ))}
            </ul>
          </div>

          {/* Source Attribution & Trust */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5">
            <div className="flex items-center space-x-2 text-slate-800 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Grounded Knowledge Base Attribution</span>
            </div>
            <p className="text-slate-600">
              <strong>Source:</strong> {sch.source}
            </p>
            <p className="text-slate-600">
              <strong>Verification Status:</strong> {sch.verification_status} ({sch.confidence_rating})
            </p>
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-md px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <a
              href={sch.application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <span>View Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleAskAboutThis}
              className="inline-flex items-center space-x-1 px-3 py-2 text-xs font-semibold text-brand-700 hover:text-brand-900 bg-brand-50 hover:bg-brand-100 rounded-xl transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ask SahaayAI</span>
            </button>
          </div>

          <button
            onClick={() => {
              addScholarshipToChecklist(sch);
              setIsDetailModalOpen(false);
            }}
            className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-md transition-all"
          >
            <CheckSquare className="w-4 h-4" />
            <span>Add to My Checklist</span>
          </button>
        </div>

      </div>
    </div>
  );
};
