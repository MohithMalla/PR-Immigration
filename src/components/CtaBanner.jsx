import React from 'react';
import { Plane, ArrowRight } from 'lucide-react';

export default function CtaBanner({ onOpenConsultation }) {
  return (
    <section className="py-6 sm:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Vibrant Gradient Banner with Skyline */}
        <div
          className="relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12 shadow-xl bg-gradient-to-r from-[#0077ff] via-[#0099ff] to-[#00c6ff] text-white"
        >
          {/* Skyline Silhouette Overlay */}
          <div
            className="absolute inset-0 bg-bottom bg-repeat-x opacity-20 pointer-events-none mix-blend-multiply"
            style={{
              backgroundImage: 'url(/cta-banner-bg.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'bottom center'
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            
            {/* Left Content with Airplane Icon */}
            <div className="flex items-center gap-4 sm:gap-5 text-center md:text-left">
              <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md items-center justify-center text-white shrink-0 shadow-inner">
                <Plane className="w-7 h-7 transform -rotate-45" />
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  Ready to Start Your Global Journey?
                </h3>
                <p className="text-sm sm:text-base text-white/90 font-medium mt-1">
                  Get in touch with our experts today for personalized consultation.
                </p>
              </div>
            </div>

            {/* Right Action Button */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center gap-2 bg-white text-[#0077ff] hover:bg-slate-100 text-sm sm:text-base font-bold px-8 py-3.5 rounded-full shadow-lg shadow-blue-900/20 hover:scale-105 active:scale-100 transition-all duration-200"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
