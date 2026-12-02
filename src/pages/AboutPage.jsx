import React from 'react';
import {
  ShieldCheck,
  Award,
  Globe2,
  Users2,
  CheckCircle2,
  Building2,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';
import { companyInfo, founderInfo } from '../data/team';

export default function AboutPage({ onOpenConsultation }) {
  const milestones = [
    { year: '2007', title: 'Foundation & Agency Launch', desc: 'Established in Hyderabad with focus on ethical Gulf and European migration.' },
    { year: '2014', title: 'GAMCA & MEA Empanelment', desc: 'Integrated official medical and visa documentation pipelines for GCC corridors.' },
    { year: '2019', title: 'Expansion into Skilled Trades', desc: 'Mobilized over 1,500 trade professionals across UAE, Saudi Arabia, and Europe.' },
    { year: '2025', title: '50+ Global Placement Corridors', desc: 'Crossed 10,000+ satisfied clients with a consistent 98%+ visa success rate.' }
  ];

  return (
    <div className="pt-24 pb-20 bg-white text-slate-800 min-h-screen">
      {/* Header */}
      <div className="bg-[#030c22] text-white py-16 sm:py-20 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ESTABLISHED IN HYDERABAD • SERVING GLOBALLY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 font-heading">
            About PR Immigration
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Your trusted bridge to global careers. We empower skilled professionals, trade workers, and ambitious families to build secure futures abroad through transparent, licensed immigration and recruitment.
          </p>
        </div>
      </div>

      {/* Main Story & Values Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="/about-traveler.jpg"
                alt="PR Immigration Global Travelers"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest">
              OUR MISSION &amp; PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1936] font-heading">
              Ethical Recruitment with Zero Concealed Fees
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              At <strong className="text-[#0a1936]">PR Immigration</strong>, we believe every candidate deserves genuine career mapping, authentic demand letters, and complete contractual transparency. Operating from our office at <strong className="text-[#0a1936]">{companyInfo.address}</strong>, our team guides candidates safely through overseas employment and immigration pathways.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0a1936] text-sm block">100% Verified Employer Orders</strong>
                  <span className="text-xs text-slate-500">Every job vacancy is pre-vetted with authenticated corporate employers across the UAE, GCC, and Europe.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0a1936] text-sm block">Comprehensive Consular &amp; GAMCA Support</strong>
                  <span className="text-xs text-slate-500">Direct assistance with MEA apostilles, embassy stamping, medical fitness, and biometric appointments.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0a1936] text-sm block">Post-Deployment Candidate Welfare</strong>
                  <span className="text-xs text-slate-500">Dedicated helpline support ensuring on-time wage disbursal, contract renewals, and safe living accommodations.</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0088ff] hover:bg-[#0072de] text-white text-sm font-bold shadow-lg transition"
              >
                <span>Book an In-Person Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Founder Spotlight */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-slate-200">
          <div className="bg-[#030c22] rounded-3xl overflow-hidden shadow-2xl border border-sky-900/60 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col items-center justify-center bg-[#06153a]">
                <div className="w-48 sm:w-56 aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/15 shadow-xl bg-white">
                  <img
                    src={founderInfo.image}
                    alt={`${founderInfo.name} - ${founderInfo.designation}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col gap-4">
                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>Leadership Profile</span>
                </span>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                    {founderInfo.name}
                  </h3>
                  <p className="text-sm font-bold text-[#00d2ff] mt-0.5">
                    {founderInfo.designation} &bull; {founderInfo.company}
                  </p>
                </div>

                <p className="text-xs sm:text-sm font-bold text-amber-300 tracking-wide">
                  &ldquo;{founderInfo.tagline}&rdquo;
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {founderInfo.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {founderInfo.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
              OUR JOURNEY
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1936]">
              Milestones of Excellence
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 hover:border-sky-300 transition"
              >
                <div className="text-2xl font-extrabold text-[#0088ff] mb-2 font-heading">
                  {m.year}
                </div>
                <h4 className="font-bold text-[#0a1936] text-base mb-1.5">{m.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
