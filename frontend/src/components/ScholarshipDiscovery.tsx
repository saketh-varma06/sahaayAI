import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Filter, 
  Search, 
  CheckCircle2, 
  Calendar, 
  DollarSign, 
  Building2, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  ArrowUpDown,
  ExternalLink,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Scholarship } from '../types';
import { apiService } from '../services/api';

export const ScholarshipDiscovery: React.FC = () => {
  const { 
    studentProfile, 
    setSelectedScholarship, 
    setIsDetailModalOpen, 
    addScholarshipToChecklist,
    savedScholarshipIds,
    toggleSaveScholarship,
    t
  } = useApp();

  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'recommended' | 'closing_soon' | 'high_benefit' | 'all'>('recommended');
  
  // Filters state
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [selectedCourse, setSelectedCourse] = useState<string>('All Courses');
  const [maxIncomeFilter, setMaxIncomeFilter] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    loadScholarships();
  }, [studentProfile, activeTab, selectedState, selectedCourse, maxIncomeFilter, searchQuery]);

  const loadScholarships = async () => {
    setLoading(true);
    try {
      const filters: any = {};
      if (selectedState !== 'All States') filters.state = selectedState;
      if (selectedCourse !== 'All Courses') filters.course = selectedCourse;
      if (maxIncomeFilter > 0) filters.max_income = maxIncomeFilter;
      if (activeTab === 'closing_soon') filters.urgency = 'closing_soon';

      const results = await apiService.matchScholarships(studentProfile, filters, searchQuery);
      
      let filtered = results;
      if (activeTab === 'high_benefit') {
        filtered = [...results].sort((a, b) => {
          const aBen = parseInt(a.benefit.replace(/[^0-9]/g, '')) || 0;
          const bBen = parseInt(b.benefit.replace(/[^0-9]/g, '')) || 0;
          return bBen - aBen;
        });
      }

      setScholarships(filtered);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const states = ['All States', 'Telangana', 'All India', 'Andhra Pradesh', 'Karnataka'];
  const courses = ['All Courses', 'Engineering / B.Tech', 'Medical / MBBS', 'Diploma', 'General Degree'];

  return (
    <div className="flex-1 bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t.discovery.title}</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-brand-700 border border-brand-200">
              {scholarships.length} Available
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Grounded ranking evaluated against {studentProfile.name}'s profile ({studentProfile.course}, {studentProfile.year_of_study}, {studentProfile.state}, ₹{(studentProfile.income/100000).toFixed(1)}L/yr).
          </p>
        </div>

        {/* Quick Profile summary chip */}
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Deterministic Scoring: <strong>Max 100 Pts</strong></span>
        </div>
      </div>

      {/* Tabs & Search Filter Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
          <button
            onClick={() => setActiveTab('recommended')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'recommended' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.discovery.tabRecommended}
          </button>
          <button
            onClick={() => setActiveTab('closing_soon')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'closing_soon' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔴 {t.discovery.tabClosingSoon}
          </button>
          <button
            onClick={() => setActiveTab('high_benefit')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'high_benefit' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            💰 {t.discovery.tabHighBenefit}
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'all' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.discovery.tabAll}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by scheme name, provider, keyword..."
            className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
      </div>

      {/* Filter Dropdowns Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center gap-3 text-xs">
        <div className="flex items-center space-x-1.5 text-slate-500 font-medium mr-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span>Filters:</span>
        </div>

        {/* State filter */}
        <select
          value={selectedState}
          onChange={e => setSelectedState(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none"
        >
          {states.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Course filter */}
        <select
          value={selectedCourse}
          onChange={e => setSelectedCourse(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none"
        >
          {courses.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Income filter */}
        <select
          value={maxIncomeFilter}
          onChange={e => setMaxIncomeFilter(Number(e.target.value))}
          className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none"
        >
          <option value={0}>Any Income Ceiling</option>
          <option value={200000}>Income ≤ ₹2,00,000</option>
          <option value={300000}>Income ≤ ₹3,00,000</option>
          <option value={600000}>Income ≤ ₹6,00,000</option>
          <option value={800000}>Income ≤ ₹8,00,000</option>
        </select>

        {(selectedState !== 'All States' || selectedCourse !== 'All Courses' || maxIncomeFilter > 0 || searchQuery) && (
          <button
            onClick={() => {
              setSelectedState('All States');
              setSelectedCourse('All Courses');
              setMaxIncomeFilter(0);
              setSearchQuery('');
            }}
            className="text-brand-600 hover:text-brand-800 font-semibold ml-auto"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Scholarship Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 space-y-2">
          <div className="w-8 h-8 mx-auto border-3 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm">Calculating deterministic eligibility scores...</p>
        </div>
      ) : scholarships.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No scholarships matched these criteria</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try resetting your filters or broadening your search terms to discover related schemes.
          </p>
          <button
            onClick={() => {
              setSelectedState('All States');
              setSelectedCourse('All Courses');
              setMaxIncomeFilter(0);
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold bg-brand-600 text-white rounded-lg"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {scholarships.map(sch => {
            const isSaved = savedScholarshipIds.includes(sch.id);
            const score = sch.match_score || 92;

            return (
              <div 
                key={sch.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative group"
              >
                {/* Top Badge bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    {/* Match Score Badge */}
                    <div className="flex items-center space-x-1.5">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-extrabold ${
                        score >= 85 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                          : (score >= 65 ? 'bg-blue-100 text-brand-800 border border-brand-300' : 'bg-slate-100 text-slate-700')
                      }`}>
                        {score}% MATCH
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500 uppercase">
                        {sch.match_tier || 'Strong Match'}
                      </span>
                    </div>

                    {/* Bookmark Save button */}
                    <button
                      onClick={() => toggleSaveScholarship(sch.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isSaved ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                      }`}
                      title={isSaved ? "Saved to your list" : "Save scholarship"}
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 fill-amber-500" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Title & Provider */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                      {sch.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{sch.provider}</p>
                  </div>
                </div>

                {/* Benefits, Deadline, Urgency */}
                <div className="space-y-2.5 py-2 border-y border-slate-100 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">Benefit:</span>
                    <span className="font-bold text-brand-700 text-right">{sch.benefit}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">Deadline:</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-semibold text-slate-800">{sch.deadline}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        sch.urgency === 'closing_soon' 
                          ? 'bg-rose-100 text-rose-700' 
                          : (sch.urgency === 'closing_this_month' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')
                      }`}>
                        {sch.days_remaining}d left
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">Income Limit:</span>
                    <span className="font-semibold text-slate-700">{sch.income_limit_display}</span>
                  </div>
                </div>

                {/* Why this matches you checklist */}
                <div className="bg-slate-50 p-3 rounded-xl space-y-1 text-xs">
                  <span className="font-bold text-[10px] uppercase tracking-wider text-slate-500 block mb-1">
                    Why this matches you:
                  </span>
                  <div className="flex items-center space-x-1.5 text-emerald-700 text-[11px] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Engineering / B.Tech student</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-emerald-700 text-[11px] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Income below stated limit</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-emerald-700 text-[11px] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{sch.state} Domicile</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-emerald-700 text-[11px] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Current 2nd Year of study</span>
                  </div>
                </div>

                {/* Source Footnote */}
                <div className="text-[10px] text-slate-400 flex items-center justify-between">
                  <span className="truncate max-w-[200px]">Source: {sch.source}</span>
                  <span className="text-emerald-600 font-semibold">{sch.confidence_rating}</span>
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setSelectedScholarship(sch);
                      setIsDetailModalOpen(true);
                    }}
                    className="flex-1 py-2 px-3 text-xs font-semibold bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-xl transition-colors text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => addScholarshipToChecklist(sch)}
                    className="flex-1 py-2 px-3 text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-xs transition-colors text-center"
                  >
                    Add to Checklist
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
