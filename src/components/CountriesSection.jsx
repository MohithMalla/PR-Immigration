import React from 'react';
import { ArrowRight, CheckCircle2, Globe, Building2 } from 'lucide-react';

export default function CountriesSection({ onNavigatePage, onOpenConsultation }) {
  const countries = [
    {
      name: 'Germany',
      officialName: 'Federal Republic of Germany',
      badge: 'European Union',
      flagImg: '/flags/de.png',
      sectors: 'Skilled Trades · Nursing & Healthcare · Logistics · Engineering',
      desc: 'Prime European corridor offering exceptional salaries, progressive European residency pathways, regulated working conditions, and robust social security for qualified professionals and tradespeople.'
    },
    {
      name: 'Albania',
      officialName: 'Republic of Albania',
      badge: 'European Corridor',
      flagImg: '/flags/al.png',
      sectors: 'Construction · Heavy Drivers · Hospitality · Manufacturing · Services',
      desc: 'Rapidly growing European market creating accessible, legal work opportunities for construction artisans, heavy equipment drivers, hospitality staff, and factory workers with streamlined embassy processes.'
    },
    {
      name: 'UAE',
      officialName: 'United Arab Emirates',
      badge: 'High Demand',
      flagImg: '/flags/ae.png',
      sectors: 'Construction · Hospitality · Facilities · Healthcare · Retail',
      desc: 'Premier international destination for skilled and semi-skilled professionals offering tax-free income, modern living standards, and stable long-term career growth. High demand across infrastructure, luxury hospitality, logistics, and retail management.'
    },
    {
      name: 'Saudi Arabia',
      officialName: 'Kingdom of Saudi Arabia',
      badge: 'Vision 2030',
      flagImg: '/flags/sa.png',
      sectors: 'Mega Projects · Oil & Gas · Heavy Equipment · Healthcare · Transport',
      desc: 'Gigantic Vision 2030 mega-projects (NEOM, Red Sea Project, Riyadh Metro expansion) generating thousands of urgent openings for engineering, technical, civil, and transport experts with high remuneration and food/accommodation allowances.'
    },
    {
      name: 'Qatar',
      officialName: 'State of Qatar',
      badge: 'Infrastructure',
      flagImg: '/flags/qa.png',
      sectors: 'Infrastructure · Aviation Logistics · Hospitality · Security · Engineering',
      desc: 'Continuing rapid modernization and world-class industrial developments with sustained requirements in commercial facilities, hotel chains, civil engineering, security personnel, and MEP contractors.'
    },
    {
      name: 'Kuwait',
      officialName: 'State of Kuwait',
      badge: 'Industrial & Services',
      flagImg: '/flags/kw.png',
      sectors: 'Industrial Maintenance · Facility Services · Transport · Domestic',
      desc: 'One of the highest currency valuations in the world. Consistent recruitment across technical maintenance, facility administration, transport fleets, and consumer services with comprehensive company-provided perks.'
    },
    {
      name: 'Oman',
      officialName: 'Sultanate of Oman',
      badge: 'Logistics Hub',
      flagImg: '/flags/om.png',
      sectors: 'Marine & Ports · Logistics · Construction · Oil & Gas · Tourism',
      desc: 'Expanding port networks, economic free zones, and logistics hubs with welcoming expatriate communities, tranquil lifestyle, and strict enforcement of fair labor standards.'
    },
    {
      name: 'Malaysia',
      officialName: 'Federation of Malaysia',
      badge: 'South-East Asia',
      flagImg: '/flags/my.png',
      sectors: 'Advanced Electronics · Manufacturing · Plantations · IT Operations',
      desc: 'Dynamic Southeast Asian economic powerhouse with widespread requirements in precision manufacturing, electronics assembly, supply chains, and technical supervision.'
    }
  ];

  return (
    <section id="countries" className="py-16 sm:py-20 lg:py-24 bg-white text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Global Placement Network
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-4">
            Countries We Actively Recruit For
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Direct partnerships with verified overseas employers across Europe, the Middle East, and Asia. Legal contracts, embassy work permits, and reliable deployments.
          </p>
        </div>

        {/* 8 Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {countries.map((c) => (
            <div
              key={c.name}
              className="bg-slate-50/80 hover:bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Header with Flag & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <img
                    src={c.flagImg}
                    alt={`${c.name} Flag`}
                    className="w-10 h-8 object-contain drop-shadow-md"
                    loading="lazy"
                  />
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-100 text-sky-700">
                    {c.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0a1936] mb-0.5 group-hover:text-sky-600 transition-colors">
                  {c.name}
                </h3>
                <div className="text-xs text-slate-500 font-medium mb-3">
                  {c.officialName}
                </div>

                {/* Major Hiring Sectors */}
                <div className="mb-3.5 bg-white p-3 rounded-xl border border-slate-200/70">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-600 mb-1 flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    Major Hiring Sectors
                  </div>
                  <div className="text-xs font-semibold text-slate-800 leading-snug">
                    {c.sectors}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                  {c.desc}
                </p>
              </div>

              {/* Bottom Action */}
              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenConsultation && onOpenConsultation({ service: `Work in ${c.name}` })}
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 group-hover:text-sky-700 hover:underline"
                >
                  <span>View Details &amp; Requirements</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                  Hiring
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Global Desk Banner */}
        <div className="text-center bg-slate-50 rounded-2xl py-4 px-6 border border-slate-200 text-xs sm:text-sm text-slate-700">
          <span>Looking for placements in other regions like Germany, Poland, Romania, or Singapore? </span>
          <button
            type="button"
            onClick={() => onNavigatePage && onNavigatePage('contact')}
            className="font-bold text-sky-600 hover:text-sky-700 hover:underline inline-flex items-center gap-1 ml-1"
          >
            <span>Contact our international desk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
