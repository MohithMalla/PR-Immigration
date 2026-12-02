import React from 'react';
import { ShieldCheck, Globe2, FileCheck2, Users, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { founderInfo } from '../data/team';

export default function AboutSection({ onOpenConsultation, onNavigatePage }) {
  const pillars = [
    {
      title: 'Government Certified',
      desc: 'Licensed under the Ministry of External Affairs (Govt. of India) with 18+ years of compliant operations.',
      icon: ShieldCheck,
      badge: 'MEA Approved'
    },
    {
      title: 'Global Corridors',
      desc: 'Deep recruitment partnerships across UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, and Europe.',
      icon: Globe2,
      badge: '20+ Countries'
    },
    {
      title: 'End-to-End Processing',
      desc: 'Complete documentation, GAMCA medicals, visa stamping, pre-departure training, and worker welfare.',
      icon: FileCheck2,
      badge: 'Full Support'
    },
    {
      title: '2000+ Placements',
      desc: 'Thousands of skilled & professional candidates successfully deployed to verified international firms.',
      icon: Users,
      badge: 'Proven Track Record'
    }
  ];

  const stats = [
    { value: '2000+', label: 'Successful Placements', sub: 'Across Gulf & Europe' },
    { value: '100+', label: 'Verified Partner Employers', sub: 'Active Corporate Clients' },
    { value: '20+', label: 'Primary Overseas Corridors', sub: 'Worldwide Deployments' },
    { value: '98%', label: 'Client Satisfaction', sub: 'Ethical & Legal Migration' }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white text-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Award className="w-4 h-4 text-sky-600" />
            <span>Ministry of External Affairs Approved</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight leading-tight mb-4">
            Who We Are
            <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-sky-600 mt-1">
              An Overseas Recruitment Partner You Can Rely On
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            <strong>PR Immigration</strong> is a government-licensed overseas manpower consultancy dedicated to bridging Indian talent with leading global corporations. We champion candidate rights, transparent contracts, and verified job offers so your international journey is safe, legal, and prosperous.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-slate-50/70 hover:bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-[#0a1936] mb-2 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Strategic Mission & Direct Links Banner */}
        <div className="bg-gradient-to-br from-[#06153a] via-[#092257] to-[#04102c] rounded-3xl p-8 sm:p-10 lg:p-12 text-white shadow-2xl border border-sky-900/60 relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Mission & Badges */}
            <div className="lg:col-span-7 flex flex-col gap-4 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Ministry Approved
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-sky-200 border border-white/15">
                  Licensed Overseas Recruitment Agency
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  18+ Years of Excellence
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-sky-300">
                Our Strategic Mission
              </h3>

              <blockquote className="text-lg sm:text-2xl font-extrabold italic text-white leading-snug tracking-tight">
                &ldquo;{founderInfo.tagline}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3.5 bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-3.5 max-w-lg">
                <img
                  src={founderInfo.image}
                  alt={founderInfo.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover object-top border border-sky-400/40 shrink-0 bg-white"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-white truncate">{founderInfo.name}</div>
                  <div className="text-xs font-semibold text-sky-300 truncate">{founderInfo.designation}</div>
                  <div className="text-[11px] text-slate-300 truncate">{founderInfo.company}</div>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed font-normal max-w-xl">
                We empower trade technicians, healthcare staff, and engineers with direct global employment, ethical salary structures, and comprehensive legal protection throughout their foreign assignment.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigatePage && onNavigatePage('about')}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-lg shadow-sky-600/30 transition-all hover:-translate-y-0.5"
                >
                  <span>Read Full Company Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage && onNavigatePage('team')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full backdrop-blur-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Meet Our Leadership</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: 4 Key Verified Metrics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-center text-center hover:bg-white/10 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sky-400 tracking-tight font-heading">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white mt-1">
                    {s.label}
                  </div>
                  <div className="text-[11px] text-slate-400 font-normal mt-0.5">
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
