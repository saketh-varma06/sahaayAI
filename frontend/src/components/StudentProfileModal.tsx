import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, User, Sparkles, Check, RotateCcw } from 'lucide-react';
import { StudentProfile } from '../types';
import { DEMO_STUDENT_PROFILE } from '../data/mockScholarships';

export const StudentProfileModal: React.FC = () => {
  const { 
    isProfileModalOpen, 
    setIsProfileModalOpen, 
    studentProfile, 
    updateProfile, 
    resetToAnanyaProfile 
  } = useApp();

  const [form, setForm] = useState<StudentProfile>(studentProfile);

  if (!isProfileModalOpen) return null;

  const handleSave = () => {
    updateProfile(form);
    setIsProfileModalOpen(false);
  };

  const handleResetToAnanya = () => {
    setForm(DEMO_STUDENT_PROFILE);
    resetToAnanyaProfile();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-xs">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Student Profile</h2>
              <p className="text-[11px] text-slate-500">Improves matching accuracy (optional & private)</p>
            </div>
          </div>
          <button
            onClick={() => setIsProfileModalOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Click Ananya Preset Bar */}
        <div className="px-6 py-2.5 bg-blue-50 border-b border-blue-100 flex items-center justify-between text-xs">
          <span className="text-brand-900 font-semibold">Standard Hackathon Demo Persona:</span>
          <button
            onClick={handleResetToAnanya}
            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg shadow-2xs transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Load Ananya Profile</span>
          </button>
        </div>

        {/* Form Fields */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Student Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">State of Domicile</label>
              <select
                value={form.state}
                onChange={e => setForm({ ...form, state: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none"
              >
                <option value="Telangana">Telangana</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Other">Other States</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Course / Discipline</label>
              <input
                type="text"
                value={form.course}
                onChange={e => setForm({ ...form, course: e.target.value })}
                placeholder="e.g. B.Tech Computer Science"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Year of Study</label>
              <select
                value={form.year_of_study}
                onChange={e => setForm({ ...form, year_of_study: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Annual Family Income (₹)</label>
              <input
                type="number"
                value={form.income}
                onChange={e => setForm({ ...form, income: Number(e.target.value) })}
                step={25000}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                ₹{form.income.toLocaleString('en-IN')} per year (₹{(form.income/100000).toFixed(1)} Lakh)
              </span>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Academic Percentage / CGPA</label>
              <input
                type="number"
                value={form.academic_percentage}
                onChange={e => setForm({ ...form, academic_percentage: Number(e.target.value) })}
                step={0.5}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Used to verify academic merit cutoffs
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Category (Optional)</label>
              <select
                value={form.category || 'OBC'}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-900 focus:outline-none"
              >
                <option value="General">General / OC</option>
                <option value="OBC">OBC / BC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
                <option value="Minority">Minority</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Gender</label>
              <select
                value={form.gender}
                onChange={e => setForm({ ...form, gender: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-900 focus:outline-none"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Institution Type</label>
              <input
                type="text"
                value={form.institution_type || 'Affiliated Engineering'}
                onChange={e => setForm({ ...form, institution_type: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 pt-1">
            * Profile information is stored locally in your browser session and never sent to third-party ad trackers.
          </p>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <button
            onClick={() => setIsProfileModalOpen(false)}
            className="text-slate-500 hover:text-slate-800 font-semibold"
          >
            Skip for now
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Save Profile & Update Matches</span>
          </button>
        </div>

      </div>
    </div>
  );
};
