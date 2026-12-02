import React from 'react';
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Handshake,
  FileText,
  Building2,
  Headphones,
  TrendingUp,
  Users,
  Laptop,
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

export default function TeamSection({ onNavigatePage, onOpenConsultation }) {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-24 bg-[#f8fafc] text-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Our Professional Team
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-3 font-heading">
            Leadership &amp; Dedicated Experts
          </h2>

          <p className="text-sm sm:text-base font-bold text-sky-600 mb-2">
            {companyInfo.tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Guided by our Founder &amp; Managing Director, our specialists provide transparent immigration consulting, visa guidance, and dedicated client support.
          </p>
        </div>

        {/* Founder Spotlight Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200/90 overflow-hidden mb-10 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Founder Image */}
            <div className="lg:col-span-4 bg-gradient-to-br from-[#030c22] via-[#071f52] to-[#0a2a6b] p-6 sm:p-8 flex flex-col items-center justify-center">
              <div className="w-48 sm:w-56 aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/15 shadow-2xl bg-white">
                <img
                  src={founderInfo.image}
                  alt={`${founderInfo.name} - ${founderInfo.designation}`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>{founderInfo.designation}</span>
              </span>
            </div>

            {/* Founder Info */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-600 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Founder Spotlight</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1936] font-heading">
                  {founderInfo.name}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#0088ff] mt-0.5">
                  {founderInfo.designation} &bull; {founderInfo.company}
                </p>
              </div>

              <div className="bg-sky-50/70 border-l-4 border-[#0088ff] rounded-r-xl px-4 py-2.5">
                <p className="text-xs sm:text-sm font-bold text-[#0a1936]">
                  {founderInfo.tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {founderInfo.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                {founderInfo.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-semibold text-[#0a1936]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0088ff] shrink-0" />
                    <span className="truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Members Grid (All Designations) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#0a1936] text-white text-xs font-extrabold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-100">
                    PR Immigration
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-14 h-14 rounded-2xl object-cover object-top border-2 border-[#0088ff]/40 shrink-0 bg-white"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#06153a] to-[#0088ff] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                      {member.name
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h4 className="font-extrabold text-base text-[#0a1936] group-hover:text-[#0088ff] transition-colors leading-snug break-words">
                      {member.name}
                    </h4>
                    <span className="mt-1 inline-block px-2 py-0.5 rounded-md bg-amber-400/20 border border-amber-400/40 text-[#0a1936] text-[11px] font-bold leading-tight">
                      {member.designation}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0a1936] mb-2">
                    Key Skills
                  </div>
                  <ul className="space-y-1.5">
                    {member.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0088ff] shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Skills Strip */}
        <div className="bg-[#030c22] rounded-3xl p-6 sm:p-8 text-white border border-sky-900/60 shadow-xl mb-10">
          <div className="text-center mb-6">
            <span className="inline-block px-4 py-1 rounded-full bg-[#0a235e] border border-amber-400/40 text-white text-xs font-extrabold uppercase tracking-wider">
              Our Core Skills
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {coreSkills.map((skill) => {
              const Icon = skillIconMap[skill.icon] || Globe2;
              return (
                <div
                  key={skill.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex flex-col items-center text-center gap-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold text-white leading-tight">
                    {skill.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigatePage && onNavigatePage('team')}
            className="inline-flex items-center gap-2 bg-[#06153a] hover:bg-[#0a2360] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Full Team Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenConsultation && onOpenConsultation()}
            className="inline-flex items-center gap-2 bg-[#0088ff] hover:bg-[#0072de] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Consult With Our Experts</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
