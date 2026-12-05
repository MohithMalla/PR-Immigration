import React from 'react';
import {
  Globe2,
  FileCheck2,
  GraduationCap,
  Handshake,
  Stethoscope,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Award,
  ArrowRight,
  Building2,
  Clock,
  PhoneCall,
  Landmark,
  Lock
} from 'lucide-react';
import GlobalServicesCatalog from '../components/GlobalServicesCatalog';

export default function ServicesPage({
  onOpenConsultation,
  onNavigateContact,
  onSelectService,
  initialCategoryId,
}) {
  const stats = [
    { value: '18+', label: 'Years of Trust' },
    { value: '2000+', label: 'Successful Placements' },
    { value: '100+', label: 'Partner Employers' },
    { value: '98%', label: 'Client Satisfaction' }
  ];

  const pillars = [
    {
      icon: Globe2,
      title: 'Overseas Recruitment',
      subtitle: 'Connecting Indian Talent with Global Employers',
      description:
        'Sourcing skilled, technical, and professional workers for Gulf, Europe, and South-East Asian markets on behalf of verified foreign employers.',
      badge: 'Govt. Regulated'
    },
    {
      icon: FileCheck2,
      title: 'Visa & Documentation',
      subtitle: '100% Embassy Legalization & Stamping',
      description:
        'End-to-end work visa processing, attestation, and work permit assistance — we handle all regulatory paperwork so candidates travel worry-free.',
      badge: 'Govt. Regulated'
    },
    {
      icon: GraduationCap,
      title: 'Pre-Departure Training',
      subtitle: 'Prepared Candidates. Confident Starts.',
      description:
        'Language orientation, workplace safety briefings, and cultural adaptation programs conducted before candidates fly out.',
      badge: 'Govt. Regulated'
    },
    {
      icon: Handshake,
      title: 'Employer Liaison',
      subtitle: 'Direct Access to Verified Corporate Partners',
      description:
        'Direct relationships with verified foreign employers, demand letter management, and contract verification services.',
      badge: 'Govt. Regulated'
    },
    {
      icon: Stethoscope,
      title: 'Medical Fitness Testing',
      subtitle: 'Authorized GAMCA Center Coordination',
      description:
        'Seamless coordination with GAMCA-approved diagnostic medical centers for all mandatory pre-employment health clearances required by GCC nations.',
      badge: 'Govt. Regulated'
    },
    {
      icon: MessageSquare,
      title: 'Post-Placement Support',
      subtitle: 'We Stand by Candidates Throughout Their Tenure',
      description:
        'Ongoing grievance handling, contract renewal guidance, and candidate welfare assistance throughout the overseas employment period.',
      badge: 'Govt. Regulated'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Registration',
      description: 'Submit your resume, trade credentials, and fill our candidate profile.'
    },
    {
      number: '02',
      title: 'Skill Screening',
      description: 'Technical trade assessment, background verification, and interview matching.'
    },
    {
      number: '03',
      title: 'Employer Match',
      description: 'Direct client interview and selection by verified international employers.'
    },
    {
      number: '04',
      title: 'Offer & Visa',
      description: 'Attested offer letter signoff, work permit processing, and embassy stamping.'
    },
    {
      number: '05',
      title: 'Pre-Departure',
      description: 'GAMCA medical fitness test, safety orientation, and travel briefing.'
    },
    {
      number: '06',
      title: 'Fly & Thrive',
      description: 'Arrival at your foreign work destination with full ongoing agency support.'
    }
  ];

  const trustPoints = [
    {
      icon: Landmark,
      title: 'Govt. of India Licensed',
      desc: 'Ministry of External Affairs Approved'
    },
    {
      icon: CheckCircle2,
      title: 'GAMCA Empanelled',
      desc: 'Pre-Employment Medical Clearance'
    },
    {
      icon: Lock,
      title: 'Zero Concealed Fees',
      desc: '100% Transparent Billing'
    },
    {
      icon: PhoneCall,
      title: '24/7 Ongoing Helpline',
      desc: 'Worker Welfare & Assistance'
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-white text-slate-800 min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#030c22] text-white py-16 sm:py-20 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-4">
            <span>LICENSED OVERSEAS MANPOWER RECRUITMENT AGENCY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 font-heading">
            Recruitment &amp; Consultancy Services
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            From candidate registration and trade testing to visa stamping, flights, and post-placement welfare, <strong className="text-white">PR Immigration</strong> delivers complete end-to-end recruitment solutions.
          </p>

          {/* Quick Breadcrumb */}
          <div className="mt-6 flex items-center gap-2 text-xs text-sky-300 font-semibold">
            <span className="text-slate-400">Home</span>
            <span>&gt;</span>
            <span className="text-white">Services</span>
          </div>
        </div>
      </div>

      {/* 4 Stats Counters */}
      <div className="border-b border-slate-100 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label} className="p-4">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0088ff] font-heading">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COMPREHENSIVE SPECTRUM: Six Pillars of End-to-End Delivery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
            COMPREHENSIVE SPECTRUM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1936] font-heading">
            Six Pillars of End-to-End Delivery
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Every service is engineered to eliminate risk, protect worker compensation, and guarantee reliable workforce mobilization for corporate sponsors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const PillarIcon = pillar.icon;
            return (
            <div
              key={pillar.title}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-slate-200 hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0088ff] group-hover:bg-[#0088ff] group-hover:text-white group-hover:scale-110 transition-all">
                    <PillarIcon className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0a1936] mb-1 group-hover:text-[#0088ff] transition-colors">
                  {pillar.title}
                </h3>
                <h4 className="text-xs font-semibold text-[#0088ff] mb-3">
                  {pillar.subtitle}
                </h4>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenConsultation({ service: pillar.title })}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0088ff] group-hover:translate-x-1 transition-transform"
              >
                <span>View Specifics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            );
          })}
        </div>
      </div>

      {/* GLOBAL VISA, WORK PERMIT & RELOCATION CATALOG */}
      <GlobalServicesCatalog
        onOpenConsultation={onOpenConsultation}
        onSelectService={onSelectService}
        initialCategoryId={initialCategoryId}
      />

      {/* TRANSPARENT METHODOLOGY: Your Deployment in Six Clear Steps */}
      <div className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
              TRANSPARENT METHODOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1936] font-heading">
              Your Deployment in Six Clear Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              A streamlined, government-compliant pathway from initial interview to first day abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((st) => (
              <div
                key={st.number}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-sky-300 transition-all"
              >
                <div className="text-3xl font-extrabold text-[#0088ff]/20 font-heading mb-2 group-hover:text-[#0088ff]/40 transition-colors">
                  {st.number}
                </div>
                <h3 className="text-lg font-bold text-[#0a1936] mb-2">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY TRUST PR IMMIGRATION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
            WHY TRUST PR IMMIGRATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1936] font-heading">
            Committed to International Excellence &amp; Candidate Protection
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((tp) => {
            const TrustIcon = tp.icon;
            return (
            <div
              key={tp.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center flex flex-col items-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0088ff] mb-3">
                <TrustIcon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-[#0a1936] mb-1">
                {tp.title}
              </h3>
              <p className="text-xs text-slate-500">
                {tp.desc}
              </p>
            </div>
            );
          })}
        </div>

        {/* CTA Strip */}
        <div className="mt-14 bg-gradient-to-r from-[#0088ff] to-[#00d2ff] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">Ready to Start Your Mobilization?</h3>
            <p className="text-white/90 text-sm mt-1">Connect with our licensed overseas employment officers today.</p>
          </div>
          <button
            onClick={() => onOpenConsultation()}
            className="px-8 py-3.5 rounded-full bg-white text-[#0088ff] font-bold text-sm shadow-md hover:bg-slate-100 transition whitespace-nowrap"
          >
            Consult With Our Team →
          </button>
        </div>
      </div>
    </div>
  );
}
