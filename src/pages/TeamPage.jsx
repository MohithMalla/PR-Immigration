import React from 'react';
import { Mail, Phone, ShieldCheck, Award, CheckCircle2 } from 'lucide-react';

export default function TeamPage({ onOpenConsultation }) {
  const teamMembers = [
    {
      name: 'P. Rajeshwar Rao',
      role: 'Managing Director & Founder',
      specialty: '18+ Years International Recruitment & Legal Migration',
      experience: 'Overseeing corporate client partnerships and ethical compliance across GCC & EU.',
      avatarBg: 'bg-blue-600'
    },
    {
      name: 'M. S. Reddy',
      role: 'Head of Gulf Operations & Trade Testing',
      specialty: 'Technical Trade Screening & Employer Demand Orders',
      experience: 'Certified mechanical engineer managing site skill assessments for 20+ trade disciplines.',
      avatarBg: 'bg-indigo-600'
    },
    {
      name: 'Sunita Sharma',
      role: 'Senior Immigration & Visa Counselor',
      specialty: 'PR Pathways, Express Entry & European Work Permits',
      experience: 'Assisting candidates with points evaluation, document attestations, and consular dossiers.',
      avatarBg: 'bg-sky-600'
    },
    {
      name: 'K. Venkatesh',
      role: 'GAMCA Medical & Logistics Manager',
      specialty: 'Pre-Departure Clearances & Emigration Processing',
      experience: 'Liaising with diagnostic centers, flight charters, and GCC labor ministries.',
      avatarBg: 'bg-teal-600'
    },
    {
      name: 'Faheem Ahmed',
      role: 'UAE Corporate Client Coordinator',
      specialty: 'Dubai & Abu Dhabi Employer Partnerships',
      experience: 'Direct contract negotiations and vacancy onboarding with leading Gulf contractors.',
      avatarBg: 'bg-amber-600'
    },
    {
      name: 'Priyanka Verma',
      role: 'Candidate Welfare & Support Lead',
      specialty: 'Post-Landing Onboarding & Worker Grievance',
      experience: 'Ensuring safe settlement, accommodation check-in, and continuous candidate assistance.',
      avatarBg: 'bg-purple-600'
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-white text-slate-800 min-h-screen">
      {/* Header */}
      <div className="bg-[#030c22] text-white py-16 sm:py-20 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>LICENSED CONSULTANTS &amp; TRADE SPECIALISTS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 font-heading">
            Our Recruitment Team
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Meet the veteran immigration counselors, technical trade evaluators, and overseas placement officers dedicated to your global success.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
            LEADERSHIP &amp; SPECIALISTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1936] font-heading">
            Guided by Decades of Domain Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Our team operates with strict adherence to government regulations and candidate safety.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-slate-200 hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl ${member.avatarBg} text-white flex items-center justify-center font-extrabold text-xl shadow-md`}>
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-[#0a1936] group-hover:text-[#0088ff] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold text-[#0088ff]">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="bg-[#f8fafc] p-3 rounded-xl mb-3 border border-slate-100 text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Focus Area</span>
                  <span className="font-bold text-slate-700">{member.specialty}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {member.experience}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>PR Immigration Desk</span>
                <span className="text-emerald-600 font-bold">Verified Officer</span>
              </div>
            </div>
          ))}
        </div>

        {/* Team Consultation CTA */}
        <div className="mt-16 bg-[#030c22] rounded-3xl p-8 sm:p-10 text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Would You Like to Speak with a Counselor?
          </h3>
          <p className="text-slate-300 text-sm max-w-lg mb-6">
            Get personalized advice on job openings, visa documentation, and trade testing schedules.
          </p>
          <button
            onClick={() => onOpenConsultation()}
            className="px-8 py-3.5 rounded-full bg-[#0088ff] hover:bg-[#0072de] text-white font-bold text-sm shadow-lg transition"
          >
            Connect With Our Team →
          </button>
        </div>
      </div>
    </div>
  );
}
