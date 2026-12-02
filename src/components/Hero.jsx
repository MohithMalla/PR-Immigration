import React from 'react';
import { ArrowRight, Play, ShieldCheck, Globe2, Users2, Sparkles } from 'lucide-react';

const activeCountries = [
  { name: 'Albania', code: 'al', flag: '/flags/al.png' },
  { name: 'UAE', code: 'ae', flag: '/flags/ae.png' },
  { name: 'Saudi Arabia', code: 'sa', flag: '/flags/sa.png' },
  { name: 'Poland', code: 'pl', flag: '/flags/pl.png' },
  { name: 'Qatar', code: 'qa', flag: '/flags/qa.png' },
  { name: 'Kuwait', code: 'kw', flag: '/flags/kw.png' },
  { name: 'Oman', code: 'om', flag: '/flags/om.png' },
  { name: 'Malaysia', code: 'my', flag: '/flags/my.png' },
  { name: 'Germany', code: 'de', flag: '/flags/de.png' },
];

export default function Hero({ onExploreServices, onOpenConsultation }) {
  // Repeat array for continuous seamless marquee loop
  const marqueeCountries = [
    ...activeCountries,
    ...activeCountries,
    ...activeCountries,
    ...activeCountries,
  ];

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden min-h-[100dvh] lg:h-screen lg:max-h-screen bg-[#020b1f] flex flex-col justify-between"
      style={{
        backgroundImage: 'url(/bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#020b1f',
      }}
    >
      {/* Left-side gradient overlay — only darkens text area, landmarks stay visible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(1,6,22,0.80) 0%, rgba(1,6,22,0.65) 32%, rgba(1,6,22,0.28) 56%, rgba(1,6,22,0.05) 72%, transparent 85%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 w-full flex-1 flex items-center pt-20 sm:pt-24 lg:pt-[76px] pb-3 sm:pb-4"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-2 sm:py-3 lg:py-4">
          <div className="w-full lg:max-w-[54%] xl:max-w-[50%] flex flex-col gap-2.5 sm:gap-4 lg:gap-4.5">

            {/* Tagline */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white/95 drop-shadow-sm leading-snug">
                YOUR FUTURE &bull; OUR COMMITMENT &bull; GLOBAL OPPORTUNITIES
              </span>
              <div className="hidden sm:block h-0.5 w-14 lg:w-20 bg-white/40 rounded-full flex-shrink-0" />
            </div>

            {/* Main Heading */}
            <h1
              className="font-black leading-[1.04] tracking-tight"
              style={{
                fontSize: 'clamp(1.85rem, 5.2vw, 3.6rem)',
                fontFamily: "'Poppins', 'Inter', system-ui, sans-serif",
              }}
            >
              <span
                className="block text-white"
                style={{
                  textShadow: '0 4px 24px rgba(2, 11, 31, 0.7), 0 1px 3px rgba(0,0,0,0.4)',
                }}
              >
                Your Global Journey
              </span>
              <span className="block mt-1">
                <span
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #00d4ff 0%, #0099ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Starts{' '}
                </span>
                <span
                  className="text-white"
                  style={{
                    textShadow: '0 4px 24px rgba(2, 11, 31, 0.7), 0 1px 3px rgba(0,0,0,0.4)',
                  }}
                >
                  Here
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="font-medium leading-relaxed max-w-lg text-xs sm:text-base lg:text-[1.05rem]"
              style={{
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)',
                color: '#f0f9ff',
              }}
            >
              Expert Guidance for PR, Visas and Immigration to Build a Better Future Abroad.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              {/* Primary */}
              <button
                type="button"
                onClick={onExploreServices}
                className="group relative inline-flex items-center gap-2.5 font-bold text-white rounded-full px-6 sm:px-8 py-2.5 sm:py-3 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 cursor-pointer overflow-hidden shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #0088ff 0%, #0066ee 50%, #0047cc 100%)',
                  boxShadow: '0 8px 25px -4px rgba(0, 120, 255, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.25) inset',
                  fontSize: 'clamp(0.82rem, 1.35vw, 1rem)',
                }}
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-lg pt-2 sm:pt-3">
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-slate-900/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-sky-400/10 sm:border-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.2)]">
                  <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-sky-400" />
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-white text-[11px] sm:text-[13px] drop-shadow-sm">Trusted</div>
                  <div className="text-[9px] sm:text-[11px] text-sky-300 font-semibold">Consultancy</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-slate-900/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-sky-400/10 sm:border-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.2)]">
                  <Globe2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-sky-400" />
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-white text-[11px] sm:text-[13px] drop-shadow-sm">Global</div>
                  <div className="text-[9px] sm:text-[11px] text-sky-300 font-semibold">Opportunities</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-slate-900/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-sky-400/10 sm:border-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.2)]">
                  <Users2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-sky-400" />
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-white text-[11px] sm:text-[13px] drop-shadow-sm">Personalized</div>
                  <div className="text-[9px] sm:text-[11px] text-sky-300 font-semibold">Support</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Active Hiring In Marquee Strip at the Bottom of Hero ── */}
      <div className="w-full shrink-0 z-20 bg-[#020b1f]/90 backdrop-blur-md border-t border-sky-400/20 py-2 sm:py-2.5 shadow-2xl flex items-center overflow-hidden">
        
        {/* Left Fixed Badge: Active Hiring In — Hidden on Mobile for full width smooth scrolling */}
        <div className="shrink-0 hidden md:flex items-center gap-2 pl-4 sm:pl-8 pr-4 sm:pr-6 z-20 bg-gradient-to-r from-[#020b1f] via-[#020b1f] to-transparent">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-sky-300 whitespace-nowrap">
            Active Hiring In:
          </span>
        </div>

        {/* Scrolling Country Badges Container */}
        <div className="flex-1 overflow-hidden relative">
          {/* Subtle fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#020b1f] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#020b1f] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex items-center gap-2.5 sm:gap-3">
            {marqueeCountries.map((c, i) => (
              <button
                key={`${c.name}-${i}`}
                type="button"
                onClick={() => onOpenConsultation && onOpenConsultation({ service: `Work in ${c.name}` })}
                className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-sm bg-slate-900/75 hover:bg-slate-800 border border-slate-700/70 hover:border-sky-400/50 text-white backdrop-blur-md"
              >
                <img
                  src={c.flag}
                  alt={`${c.name} Flag`}
                  className="w-6 h-4.5 sm:w-7 sm:h-5 object-contain shrink-0 drop-shadow-sm"
                  loading="lazy"
                />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
