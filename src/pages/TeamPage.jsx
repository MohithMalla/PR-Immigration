import React from 'react';
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Globe2,
  Handshake,
  FileText,
  Building2,
  Headphones,
  TrendingUp,
  Users,
  Laptop,
  ArrowRight,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { companyInfo, founderInfo, teamMembers, coreSkills } from '../data/team';

const skillIconMap = {
  Globe2,
  Handshake,
  FileText,
  Building2,
  Headphones,
  TrendingUp,
  Users,
  Laptop,
};

export default function TeamPage({ onOpenConsultation }) {
  return (
    <div className="pt-20 sm:pt-24 pb-20 bg-[#f8fafc] text-slate-800 min-h-screen overflow-x-hidden">
      {/* Header Banner */}
      <div className="bg-[#030c22] text-white py-14 sm:py-20 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/35 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-[#00d2ff] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>PR IMMIGRATION • OUR PROFESSIONAL TEAM</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3 font-heading">
            Meet Our Leadership &amp; Team
          </h1>

          <p className="text-sm sm:text-lg text-sky-300 font-semibold mb-3">
            {companyInfo.tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Led by Founder &amp; Managing Director Mr. Palle Prakash, our dedicated team of immigration consultants, visa experts, client relationship managers, and digital strategists work together to guide your global career journey.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-20">
        {/* Founder & Managing Director Spotlight */}
        <section aria-labelledby="founder-heading">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left: Founder Portrait */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#030c22] via-[#061842] to-[#0a235e] p-6 sm:p-10 flex flex-col items-center justify-center relative">
                <div className="w-full max-w-[300px] sm:max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/15 shadow-2xl bg-white">
                  <img
                    src={founderInfo.image}
                    alt={`${founderInfo.name} - ${founderInfo.designation}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-5 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" />
                    <span>{founderInfo.designation}</span>
                  </span>
                </div>
              </div>

              {/* Right: Founder Details */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0088ff] mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Founder Message &amp; Profile</span>
                  </div>
                  <h2
                    id="founder-heading"
                    className="text-2xl sm:text-4xl font-extrabold text-[#0a1936] font-heading tracking-tight"
                  >
                    {founderInfo.name}
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-[#0088ff] mt-1">
                    {founderInfo.designation} &bull; {founderInfo.company}
                  </p>
                </div>

                <div className="bg-sky-50/80 border-l-4 border-[#0088ff] rounded-r-2xl px-4 py-3 sm:px-5 sm:py-4">
                  <p className="text-xs sm:text-sm font-bold text-[#0a1936] tracking-wide">
                    &ldquo;{founderInfo.tagline}&rdquo;
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {founderInfo.bio}
                </p>

                {/* Founder Core Skills */}
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                    Leadership Expertise
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {founderInfo.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1936]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0088ff] shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Office Location & Direct Contact */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-2 text-xs text-slate-600 max-w-md">
                    <MapPin className="w-4 h-4 text-[#0088ff] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{companyInfo.address}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation && onOpenConsultation()}
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0088ff] hover:bg-[#0072de] text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Team Grid */}
        <section aria-labelledby="team-grid-heading">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
              OUR PROFESSIONAL TEAM
            </span>
            <h2
              id="team-grid-heading"
              className="text-2xl sm:text-4xl font-extrabold text-[#0a1936] font-heading"
            >
              Dedicated Specialists at Your Service
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Every department works seamlessly to ensure transparent guidance, accurate documentation, and responsive candidate support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className={`bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                  member.isFounder
                    ? 'border-sky-300 ring-1 ring-sky-200/70'
                    : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div>
                  {/* Number Badge & Avatar */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-[#0a1936] text-white text-xs font-extrabold flex items-center justify-center shadow-sm">
                      {index + 1}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-50 text-[#0088ff] border border-sky-100">
                      PR Immigration
                    </span>
                  </div>

                  {/* Avatar / Portrait */}
                  <div className="flex items-center gap-3.5 mb-4">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-[#0088ff]/40 shadow-md shrink-0 bg-white"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#06153a] to-[#0088ff] text-white flex items-center justify-center font-extrabold text-xl shadow-md shrink-0">
                        {member.name
                          .split(' ')
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-extrabold text-base sm:text-lg text-[#0a1936] group-hover:text-[#0088ff] transition-colors leading-snug break-words">
                        {member.name}
                      </h3>
                      <div className="mt-1 inline-block px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-[#0a1936] text-[11px] font-extrabold leading-tight">
                        {member.designation}
                      </div>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="bg-[#f8fafc] rounded-2xl p-4 border border-slate-100">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0a1936] text-white text-[10px] font-bold uppercase tracking-wider mb-3">
                      Skills
                    </span>
                    <ul className="space-y-2">
                      {member.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0088ff] shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>Consultancy Desk</span>
                  <span className="text-emerald-600 font-bold">Active Team</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Core Skills Banner */}
        <section aria-labelledby="core-skills-heading">
          <div className="bg-[#030c22] rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-sky-900/60">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#0a235e] border border-amber-400/40 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                Our Core Skills
              </span>
              <h2 id="core-skills-heading" className="sr-only">
                Our Core Skills
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {coreSkills.map((skill) => {
                const Icon = skillIconMap[skill.icon] || Globe2;
                return (
                  <div
                    key={skill.title}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center gap-2.5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white leading-tight">
                      {skill.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Consultation CTA */}
        <div className="bg-gradient-to-r from-[#030c22] via-[#071f52] to-[#030c22] rounded-3xl p-8 sm:p-10 text-white text-center flex flex-col items-center border border-sky-900/50 shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-2 font-heading">
            Connect Directly with PR Immigration
          </h3>
          <p className="text-sky-300 text-xs sm:text-sm font-semibold mb-2">
            {companyInfo.tagline}
          </p>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mb-6">
            Speak with our consultants for personalized overseas recruitment, work permit guidance, and visa documentation support.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation && onOpenConsultation()}
              className="px-7 py-3.5 rounded-full bg-[#0088ff] hover:bg-[#0072de] text-white font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              Connect With Our Team →
            </button>
            <a
              href={companyInfo.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>{companyInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
