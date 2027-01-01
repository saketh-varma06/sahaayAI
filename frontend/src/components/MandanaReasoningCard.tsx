import React, { useState } from 'react';
import { MandanaReasoning } from '../types';
import { BrainCircuit, ChevronDown, ChevronUp, Sparkles, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';

interface Props {
  reasoning: MandanaReasoning;
  defaultExpanded?: boolean;
}

export const MandanaReasoningCard: React.FC<Props> = ({ reasoning, defaultExpanded = true }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const getConfidenceBadge = (level: string) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  return (
    <div className="border border-purple-200 bg-gradient-to-br from-purple-50/70 via-white to-indigo-50/50 rounded-xl overflow-hidden shadow-sm transition-all mt-3">
      {/* Header bar with conceptual pipeline */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-3 flex items-center justify-between cursor-pointer bg-purple-100/60 hover:bg-purple-100/80 transition-colors border-b border-purple-200"
      >
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-mandana-600 text-white flex items-center justify-center shadow-xs">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-mandana-700">Mandana AI Reasoning Layer</span>
              <span className="px-1.5 py-0.2 text-[9px] font-semibold bg-purple-200 text-purple-900 rounded">
                Kriyagni Engine
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono hidden sm:block">
              RETRIEVE → ANALYZE → <span className="text-mandana-700 font-semibold font-sans">MANDANA REASONING</span> → RECOMMEND
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full border ${getConfidenceBadge(reasoning.confidence_level)}`}>
            Confidence: {reasoning.confidence_level || 'High'}
          </span>
          <button className="text-slate-400 hover:text-slate-600 p-0.5">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Structured Cognitive Body: LEAN, TENSION, TAKE, CONFIDENCE, ASK */}
      {isExpanded && (
        <div className="p-4 space-y-3.5 text-xs">
          
          {/* 1. LEAN */}
          <div className="flex items-start space-x-2.5">
            <div className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1">
              <span className="font-bold text-blue-900 uppercase tracking-wider text-[10px] block">
                LEAN (Evidence & Alignment)
              </span>
              <p className="text-slate-700 leading-relaxed mt-0.5">
                {reasoning.lean}
              </p>
            </div>
          </div>

          {/* 2. TENSION */}
          <div className="flex items-start space-x-2.5">
            <div className="w-5 h-5 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0 mt-0.5">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1">
              <span className="font-bold text-amber-900 uppercase tracking-wider text-[10px] block">
                TENSION (Edge Cases & Potential Blockers)
              </span>
              <p className="text-slate-700 leading-relaxed mt-0.5">
                {reasoning.tension}
              </p>
            </div>
          </div>

          {/* 3. TAKE */}
          <div className="flex items-start space-x-2.5 bg-white/80 p-2.5 rounded-lg border border-purple-100">
            <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1">
              <span className="font-bold text-emerald-900 uppercase tracking-wider text-[10px] block">
                TAKE (Actionable Recommendation)
              </span>
              <p className="text-slate-800 font-medium leading-relaxed mt-0.5">
                {reasoning.take}
              </p>
            </div>
          </div>

          {/* 4. ASK */}
          {reasoning.ask && (
            <div className="flex items-start space-x-2.5 pt-1 border-t border-purple-100">
              <div className="w-5 h-5 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <HelpCircle className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <span className="font-bold text-purple-900 uppercase tracking-wider text-[10px] block">
                  ASK (Follow-up Clarification)
                </span>
                <p className="text-slate-700 italic leading-relaxed mt-0.5">
                  "{reasoning.ask}"
                </p>
              </div>
            </div>
          )}

          {/* Metadata Footnote */}
          <div className="text-[10px] text-slate-400 pt-1 flex items-center justify-between">
            <span>Stage: {reasoning.pipeline_stage || 'RECOMMEND'}</span>
            <span>{reasoning.model_provider || 'Mandana Reasoning Framework'}</span>
          </div>
        </div>
      )}
    </div>
  );
};
