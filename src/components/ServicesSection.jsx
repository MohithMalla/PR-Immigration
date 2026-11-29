import React from 'react';
import { Plane, FileCheck, GraduationCap, Handshake, Stethoscope, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ServicesSection({ onOpenConsultation, onNavigatePage }) {
  const services = [
    {
      id: 'overseas-recruitment',
      title: 'Overseas Recruitment',
      subtitle: 'Connecting Talent with Verified Global Employers',
      desc: 'Sourcing skilled, semi-skilled, and technical professionals for Gulf, European, and South-East Asian markets on behalf of verified corporate employers.',
      icon: Plane,
      bullets: [
        'Gulf & European Demand Letters',
        'Skilled & Technical Trades',
        'Rigorous Candidate Vetting'
      ]
    },
    {
      id: 'visa-documentation',
      title: 'Visa & Documentation',
      subtitle: '100% Embassy & Ministry Compliance',
      desc: 'End-to-end visa processing, document attestation (MEA & Embassy), work permits, and contract verification so candidates travel with complete peace of mind.',
      icon: FileCheck,
      bullets: [
        'MEA & Embassy Attestations',
        'Work Permit Verification',
        'eMigrate Clearance Support'
      ]
    },
    {
      id: 'pre-departure-orientation',
      title: 'Pre-Departure Orientation',
      subtitle: 'Prepared Candidates. Confident Starts.',
      desc: 'Language orientation, workplace safety, labor laws awareness, and cultural adaptation programs conducted before candidates depart for their destination countries.',
      icon: GraduationCap,
      bullets: [
        'Language & Culture Briefings',
        'Workplace Safety & PPE',
        'Candidate Rights & Welfare'
      ]
    },
    {
      id: 'employer-liaison',
      title: 'Employer Liaison',
      subtitle: 'Direct Corporate Tie-Ups & Verified Terms',
      desc: 'Direct relationships with overseas sponsors, demand letter verification, salary transparency, and dispute resolution to ensure candidate security.',
      icon: Handshake,
      bullets: [
        'Direct Employer Verification',
        'Legal Contract Drafting',
        'Transparent Compensation'
      ]
    },
    {
      id: 'medical-fitness',
      title: 'Medical Fitness Coordination',
      subtitle: 'GAMCA / GCC Approved Centers',
      desc: 'Streamlined coordination with GAMCA-approved diagnostic clinics for all pre-employment medical examinations required by GCC destination countries.',
      icon: Stethoscope,
      bullets: [
        'GAMCA Slot Coordination',
        'Pre-Screening Guidance',
        'Prompt Certificate Tracking'
      ]
    },
    {
      id: 'post-placement-support',
      title: 'Post-Placement Support',
      subtitle: 'Ongoing Welfare & 24/7 Assistance',
      desc: 'Dedicated helpline support, grievance handling, contract renewal guidance, and family communication assistance throughout the foreign tenure.',
      icon: MessageSquare,
      bullets: [
        '24/7 Support Helpline',
        'Contract Renewal Assistance',
        'Emergency Repatriation'
      ]
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#f8fafc] text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Comprehensive Workforce Solutions
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-4">
            Our Core Recruitment Services
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            From initial talent acquisition to post-placement welfare abroad, <strong>Mahalaxmi Enterprises</strong> provides an ethical, transparent, and seamless lifecycle for both workers and international employers.
          </p>
        </div>

        {/* 6 Core Recruitment Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-14">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-7 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  {/* Top Icon & Govt. Verified Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Govt. Verified
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-extrabold text-xl text-[#0a1936] mb-1 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-bold text-sky-600 mb-3 uppercase tracking-wide">
                    {item.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  {/* 3 Verified Bullet Points */}
                  <div className="space-y-2 pb-5 border-t border-slate-100 pt-4">
                    {item.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) onNavigatePage('services');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group/btn"
                  >
                    <span>Learn Detailed Process</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation && onOpenConsultation({ service: item.title })}
                    className="text-[11px] font-bold text-slate-500 hover:text-sky-600 hover:underline"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customized Overseas Manpower Solutions Banner */}
        <div className="bg-gradient-to-r from-[#03153c] to-[#08296a] rounded-3xl p-7 sm:p-9 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-sky-900/50">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-1.5">
              Need Customized Overseas Manpower Solutions?
            </h3>
            <p className="text-xs sm:text-sm text-sky-200/90 font-normal max-w-2xl">
              We handle end-to-end mobilization, trade testing, and embassy processing for global clients.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePage && onNavigatePage('services')}
              className="px-6 py-2.5 rounded-full bg-white text-[#0a1936] hover:bg-sky-50 font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              Explore All Services
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage && onNavigatePage('contact')}
              className="px-6 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              Contact Us
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
