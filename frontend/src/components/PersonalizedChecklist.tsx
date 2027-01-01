import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckSquare, 
  Upload, 
  FileCheck, 
  AlertCircle, 
  Calendar, 
  ArrowRight, 
  Download, 
  Sparkles,
  Building2,
  ShieldCheck,
  Check,
  Printer
} from 'lucide-react';
import { ChecklistItem } from '../types';

export const PersonalizedChecklist: React.FC = () => {
  const { 
    checklistScholarship, 
    checklistItems, 
    toggleChecklistItem, 
    simulateUploadDocument, 
    checklistProgress, 
    t, 
    studentProfile 
  } = useApp();

  const [activeUploadDocId, setActiveUploadDocId] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Required':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Optional':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Needs Verification':
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  const handleFileUpload = (docId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      simulateUploadDocument(docId, file.name);
      setActiveUploadDocId(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Find next uncompleted item
  const nextItem = checklistItems.find(i => !i.is_completed);

  return (
    <div className="flex-1 bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t.checklist.title}</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Personalized Plan
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Tracking application readiness for <strong className="text-slate-800">{checklistScholarship.name}</strong> ({studentProfile.name}'s Profile).
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Checklist</span>
          </button>
        </div>
      </div>

      {/* Progress & Next Step Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Progress Card */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.checklist.progress}
            </span>
            <span className="text-sm font-extrabold text-brand-700 font-mono">
              {checklistProgress.percentage}% COMPLETED
            </span>
          </div>

          {/* Visual Progress Bar */}
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-600 to-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${checklistProgress.percentage}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{checklistProgress.completed} of {checklistProgress.total} documents ready</span>
            <span className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Portal Closes: <strong>{checklistScholarship.deadline}</strong></span>
            </span>
          </div>
        </div>

        {/* Next Recommended Step Card */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-6 rounded-3xl shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-100 block">
              {t.checklist.nextAction}
            </span>
            <p className="text-base font-bold leading-snug">
              {nextItem ? `Obtain and verify: ${nextItem.name}` : "All documents uploaded & ready for portal submission!"}
            </p>
          </div>
          <p className="text-xs text-emerald-100">
            {nextItem?.notes || "Ready to proceed to official scholarship verification portal."}
          </p>
        </div>

      </div>

      {/* Checklist Items Interactive Table / Cards */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Document Requirements & Verification
          </span>
          <span className="text-xs text-slate-400">
            Check off items as you receive or upload certificates
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {checklistItems.map(item => (
            <div 
              key={item.id}
              className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                item.is_completed ? 'bg-emerald-50/30' : 'hover:bg-slate-50/80'
              }`}
            >
              {/* Checkbox & Item details */}
              <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                <button
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all mt-0.5 flex-shrink-0 ${
                    item.is_completed 
                      ? 'bg-emerald-600 text-white shadow-xs' 
                      : 'border-2 border-slate-300 hover:border-brand-500 bg-white'
                  }`}
                >
                  {item.is_completed && <Check className="w-4 h-4 stroke-[3]" />}
                </button>

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-sm font-bold ${item.is_completed ? 'text-slate-800 line-through opacity-80' : 'text-slate-900'}`}>
                      {item.name}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                    {item.uploaded_file_name && (
                      <span className="flex items-center space-x-1 text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md font-semibold">
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>{item.uploaded_file_name}</span>
                      </span>
                    )}
                  </div>
                  {item.notes && (
                    <p className="text-xs text-slate-500">{item.notes}</p>
                  )}
                </div>
              </div>

              {/* Action Buttons: Upload or Toggle */}
              <div className="flex items-center space-x-2 pl-9 sm:pl-0">
                <label className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all shadow-2xs">
                  <Upload className="w-3.5 h-3.5 text-slate-500" />
                  <span>Upload File</span>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={e => handleFileUpload(item.id, e)}
                  />
                </label>

                <button
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    item.is_completed 
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                      : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
                  }`}
                >
                  {item.is_completed ? 'Verified ✓' : 'Mark Completed'}
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Official Submission Note */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 text-slate-600">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Completed documents can be submitted to your college scholarship nodal officer or uploaded to <strong>{checklistScholarship.application_url}</strong></span>
        </div>
        <a
          href={checklistScholarship.application_url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl text-center shadow-xs transition-colors"
        >
          Proceed to Official Portal →
        </a>
      </div>

    </div>
  );
};
