import React, { useState } from 'react';
import { jobsData } from '../data/jobs';
import {
  Briefcase,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Banknote,
  Users,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';

export default function JobsPage({ onApplyJob, onNavigateContact }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'HVAC',
    'Fabrication',
    'Construction',
    'Woodworking',
    'Electrical',
    'Plumbing/Piping',
    'Traffic Control',
    'Helper'
  ];

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || job.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-20 bg-[#f8fafc] text-slate-800 min-h-screen">
      {/* Page Header */}
      <div className="bg-[#030c22] text-white py-14 sm:py-16 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>UAE Verified Employment Demand</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2 font-heading">
                All Trade Disciplines
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-medium">
                <span className="text-[#00d2ff] font-bold">20 Opportunities Available</span> across verified infrastructure and commercial projects in the United Arab Emirates.
              </p>
            </div>

            <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15 self-start sm:self-auto">
              <img
                src="/flags/ae.png"
                alt="UAE Flag"
                className="w-8 h-6 object-contain drop-shadow-sm shrink-0"
              />
              <div className="text-left">
                <div className="text-xs font-bold text-white">United Arab Emirates</div>
                <div className="text-[11px] text-emerald-300">Active Demand Letters</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search & Category Filter Toolbar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search trade (e.g. Welder, Electrician)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0088ff] text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 20 Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200 hover:border-sky-300 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Header: Flag, Country, Category */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                    <img
                      src={job.flagImg || '/flags/ae.png'}
                      alt={`${job.country} Flag`}
                      className="w-5 h-3.5 object-contain shrink-0"
                    />
                    <span>{job.country}</span>
                  </span>

                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0088ff] border border-sky-100">
                    {job.category}
                  </span>
                </div>

                {/* Job Title */}
                <h3 className="text-xl font-extrabold text-[#0a1936] mb-1">
                  {job.title}
                </h3>

                {/* Employer */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{job.employer}</span>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 bg-[#f8fafc] p-3 rounded-xl mb-4 border border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Salary</span>
                    <span className="font-extrabold text-slate-800 text-[13px] text-emerald-600">
                      {job.salary}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Experience</span>
                    <span className="font-bold text-slate-700">
                      {job.experience}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Category</span>
                    <span className="font-bold text-slate-700">
                      {job.category}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Openings</span>
                    <span className="font-bold text-blue-600">
                      {job.openings}
                    </span>
                  </div>
                </div>

                {/* Job Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {job.description}
                </p>
              </div>

              {/* Action Button: Apply for this Role */}
              <button
                type="button"
                onClick={() => onApplyJob(job)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0088ff] hover:bg-[#0072de] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 hover:shadow-lg transition-all"
              >
                <span>Apply for this Role</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Counter Info Bar */}
        <div className="mt-8 text-center text-xs font-semibold text-slate-500">
          Showing {filteredJobs.length} of 20 verified job postings
        </div>

        {/* Corporate Employers Callout Banner */}
        <div className="mt-14 bg-gradient-to-r from-[#030c22] via-[#051842] to-[#030c22] rounded-3xl p-8 sm:p-10 border border-sky-900/50 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="text-xs font-bold text-[#00d2ff] uppercase tracking-wider mb-1">
                For International Corporate Employers
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Seeking to Mobilize Skilled Indian Professionals?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                We handle trade tests, documentation, GAMCA appointments, and flight logistics across 30+ trades.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                onClick={() => onNavigateContact('Submit Corporate Demand Letter')}
                className="px-6 py-3 rounded-full bg-white text-[#030c22] hover:bg-slate-100 text-xs sm:text-sm font-bold shadow-lg transition"
              >
                Submit Corporate Demand Letter
              </button>

              <button
                onClick={() => onNavigateContact('Corporate Recruitment Consultation')}
                className="px-6 py-3 rounded-full bg-[#0088ff] text-white hover:bg-[#0072de] text-xs sm:text-sm font-bold shadow-lg flex items-center gap-2 transition"
              >
                <span>Consult Recruitment Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
