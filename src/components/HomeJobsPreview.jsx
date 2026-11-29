import React from 'react';
import { ArrowRight, Briefcase, MapPin, DollarSign, Clock, Users, ShieldCheck } from 'lucide-react';
import { jobsData } from '../data/jobs';

export default function HomeJobsPreview({ onApplyJob, onNavigatePage }) {
  // Show top 3 featured jobs
  const featuredJobs = jobsData.slice(0, 3);

  return (
    <section id="featured-jobs" className="py-16 sm:py-20 lg:py-24 bg-[#f8fafc] text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Verified Overseas Openings
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-4">
            Latest International Opportunities
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Explore active, verified overseas vacancies with government-approved employers. Transparent salary scales, sponsored visas, and legal employment contracts.
          </p>
        </div>

        {/* 3 Featured Jobs Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-12">
          {featuredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Header with Flag & Employer */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="/flags/ae.png"
                      alt="UAE Flag"
                      className="w-6 h-5 object-contain drop-shadow-sm"
                    />
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {job.country}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Verified
                  </span>
                </div>

                {/* Job Title */}
                <h3 className="text-2xl font-extrabold text-[#0a1936] mb-1 group-hover:text-sky-600 transition-colors">
                  {job.title}
                </h3>
                <div className="text-xs text-slate-500 mb-5">
                  {job.employer}
                </div>

                {/* Details Grid */}
                <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Salary Package</span>
                    <span className="font-extrabold text-sky-600 text-sm">{job.salary}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Experience Required</span>
                    <span className="font-bold text-slate-800">{job.experience}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Trade Category</span>
                    <span className="font-semibold text-slate-700">{job.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Vacancies Open</span>
                    <span className="font-bold text-emerald-600">{job.openings}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed font-normal mb-6">
                  {job.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onApplyJob && onApplyJob(job)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all text-center"
                >
                  Apply Now
                </button>
                <button
                  type="button"
                  onClick={() => onApplyJob && onApplyJob(job)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-xs transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Current Job Openings CTA */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => onNavigatePage && onNavigatePage('jobs')}
            className="inline-flex items-center gap-2 bg-[#06153a] hover:bg-[#0a2360] text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-sky-950/20 transition-all hover:-translate-y-0.5"
          >
            <span>View All Current Job Openings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
