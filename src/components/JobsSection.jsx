import React, { useState } from 'react';
import { jobsData } from '../data/jobs';
import {
  Briefcase,
  MapPin,
  Clock,
  GraduationCap,
  Sparkles,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export default function JobsSection({
  activeCountry,
  setActiveCountry,
  onApplyForJob,
  onOpenConsultation
}) {
  const [selectedCountryFilter, setSelectedCountryFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const countries = ['All', 'Germany', 'Albania', 'UAE', 'Saudi Arabia', 'Poland', 'Qatar', 'Kuwait', 'Malaysia'];

  const filteredJobs = jobsData.filter((job) => {
    const matchesCountry =
      selectedCountryFilter === 'All' ||
      job.country.toLowerCase() === selectedCountryFilter.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.qualifications.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCountry && matchesSearch;
  });

  return (
    <section id="jobs" className="py-20 lg:py-28 bg-[#F5F4FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#E8E6F3] text-[#322775] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3.5 border border-[#322775]/15">
            <Briefcase className="w-3.5 h-3.5 text-[#322775]" />
            <span>Overseas Vacancies</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#211A4D] tracking-tight">
            Find Your Next Opportunity Abroad
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#5F5F6B] leading-relaxed">
            Browse international career openings across premier engineering, healthcare, technical,
            and logistics sectors in Europe, the Gulf, and Southeast Asia.
          </p>

          {/* Transparency Disclaimer Notice */}
          <div className="mt-5 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-[13px] px-4 py-2.5 rounded-2xl text-left max-w-2xl mx-auto">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Transparency Notice:</strong> The positions below illustrate active recruitment profiles & sample vacancies. Exact employer quota details, interview dates, and certified demand letters are verified and shared during direct consultation.
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E3E1EC] shadow-sm mb-10">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8A82B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search job title, skills, or industry..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F4FA] border border-[#E3E1EC] rounded-xl text-xs sm:text-sm text-[#211A4D] placeholder-[#8A82B8] focus:outline-none focus:border-[#322775]"
              />
            </div>

            {/* Country Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {countries.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCountryFilter(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCountryFilter === c
                      ? 'bg-[#211A4D] text-white shadow-sm'
                      : 'bg-[#F5F4FA] text-[#5F5F6B] hover:bg-[#EAE7F5] hover:text-[#211A4D]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E3E1EC] p-8">
            <Briefcase className="w-12 h-12 text-[#8A82B8] mx-auto mb-3" />
            <h4 className="font-heading font-bold text-lg text-[#211A4D]">
              No exact vacancies match your search filter
            </h4>
            <p className="text-xs sm:text-sm text-[#5F5F6B] mt-1 max-w-md mx-auto">
              Our international demand lists are constantly updating. Submit a general consultation
              request and our recruiters will match your resume with ongoing employer drives.
            </p>
            <button
              onClick={() => onOpenConsultation()}
              className="mt-5 px-6 py-2.5 rounded-xl bg-[#211A4D] text-white text-xs font-bold shadow-md hover:bg-[#322775] transition-colors cursor-pointer"
            >
              Submit Resume for Future Demands
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl p-6 border border-[#E3E1EC] hover:border-[#322775] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Country & Demo Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#F5F4FA] text-[#211A4D] px-3 py-1 rounded-full border border-[#E3E1EC]">
                      <span>{job.flag}</span>
                      <span>{job.country}</span>
                    </span>

                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {job.postedDate}
                    </span>
                  </div>

                  {/* Job Title */}
                  <h3 className="font-heading text-lg font-bold text-[#211A4D] group-hover:text-[#322775] transition-colors leading-snug mb-1">
                    {job.title}
                  </h3>

                  <p className="text-xs text-[#8A82B8] font-medium mb-3 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#322775]" />
                    <span>{job.location}</span>
                  </p>

                  <p className="text-xs text-[#5F5F6B] leading-relaxed mb-4 line-clamp-3">
                    {job.description}
                  </p>

                  {/* Requirements List */}
                  <div className="space-y-2 pt-3 border-t border-[#F0EEF7] text-xs">
                    <div className="flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-[#322775] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] uppercase font-bold text-[#8A82B8] block">
                          Qualifications
                        </span>
                        <span className="text-xs font-medium text-[#211A4D]">
                          {job.qualifications}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#20D49A] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] uppercase font-bold text-[#8A82B8] block">
                          Experience
                        </span>
                        <span className="text-xs font-medium text-[#211A4D]">
                          {job.experience}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Salary Note */}
                  <div className="mt-4 p-2.5 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC]/80">
                    <span className="text-[10px] uppercase font-bold text-[#8A82B8] block">
                      Compensation & Perks
                    </span>
                    <span className="text-[11px] font-semibold text-[#211A4D] block mt-0.5">
                      {job.salaryNote}
                    </span>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="mt-6 pt-4 border-t border-[#F0EEF7]">
                  <button
                    onClick={() => onApplyForJob(job)}
                    className="w-full py-3 px-4 rounded-xl bg-[#211A4D] hover:bg-[#322775] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Apply for this Opportunity</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA Card */}
        <div className="mt-14 bg-gradient-to-tr from-[#1A143E] to-[#322775] rounded-3xl p-8 sm:p-10 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold bg-white/10 text-emerald-300 px-3 py-1 rounded-full border border-white/15 inline-block mb-3">
              Direct Employer Hiring
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold">
              Looking to hire international workforce for your company?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8E6F3]/80 mt-2 max-w-xl leading-relaxed">
              PR Immigration facilitates verified manpower sourcing, trade skill tests, and
              bilateral compliance for enterprises across GCC, Europe, and Asia.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenConsultation({
                service: 'International Manpower Recruitment',
                country: 'Employer Hiring Drive',
              })
            }
            className="shrink-0 px-8 py-3.5 rounded-xl bg-[#20D49A] hover:bg-[#1bb886] text-[#1A143E] text-xs sm:text-sm font-extrabold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Post an Employer Vacancy →
          </button>
        </div>
      </div>
    </section>
  );
}
