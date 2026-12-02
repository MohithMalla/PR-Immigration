import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/team';

export default function DirectConsultationSection({ onOpenConsultation, onNavigatePage }) {
  return (
    <section id="consultation" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-slate-50 text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner Call to Action */}
        <div className="bg-gradient-to-r from-[#031336] via-[#08235e] to-[#04112e] rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-sky-900/60 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold uppercase tracking-wider mb-4 border border-sky-400/30">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Direct Global Consultation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
              Ready to Advance Your International Career?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-8 max-w-2xl mx-auto">
              Connect with our overseas deployment advisors today. Free document evaluation, clear visa guidance, and verified placements.
            </p>

            {/* 3 Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenConsultation && onOpenConsultation()}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-sky-600/30 transition-all hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Quick Inquiry</span>
              </button>

              <a
                href="tel:+919652661237"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full backdrop-blur-sm transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>Call Helpline (+91 96526 61237)</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('contact')}
                className="inline-flex items-center gap-2 bg-white text-[#0a1936] hover:bg-slate-100 font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-all hover:-translate-y-0.5"
              >
                <span>Visit Contact Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Official Office & Contact Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Main Office */}
          <a
            href={companyInfo.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-md transition-all block group"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider mb-1">
              Main Office
            </div>
            <h4 className="font-extrabold text-base text-[#0a1936] mb-2 font-heading group-hover:text-sky-600 transition-colors">
              USB Square, Beeramguda
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal break-words">
              {companyInfo.address}
            </p>
          </a>

          {/* Card 2: Consultation Services */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider mb-1">
              Consultancy Hub
            </div>
            <h4 className="font-extrabold text-base text-[#0a1936] mb-2">
              Overseas Placements
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Licensed recruitment desk, visa guidance &amp; direct employer demand letters.
            </p>
          </div>

          {/* Card 3: Helpline & WhatsApp */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider mb-1">
              Helpline &amp; WhatsApp
            </div>
            <h4 className="font-extrabold text-base text-[#0a1936] mb-2">
              Instant Support
            </h4>
            <div className="space-y-1 text-xs text-slate-600 font-medium">
              <div>
                <a href="tel:+919652661237" className="hover:text-sky-600 font-bold text-slate-800">
                  +91 96526 61237
                </a>
              </div>
              <div className="text-[11px] text-emerald-600 font-semibold">
                WhatsApp Active &bull; Instant Response
              </div>
            </div>
          </div>

          {/* Card 4: Office Hours */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider mb-1">
              Office Hours
            </div>
            <h4 className="font-extrabold text-base text-[#0a1936] mb-2">
              Standard Timings
            </h4>
            <div className="space-y-1 text-xs text-slate-600 leading-relaxed font-normal">
              <div><strong>Mon – Sat:</strong> 9:30 AM – 6:30 PM</div>
              <div className="text-amber-600 font-semibold">Sunday: Closed (Helpline Open)</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
