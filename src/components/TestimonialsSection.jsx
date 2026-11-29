import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'MD Saddam',
      role: 'Placed in Russia • Russia',
      badge: 'Verified Deployment',
      initials: 'MS',
      quote: 'The team was extremely supportive and honest. Got my visa on time. Thank you for this wonderful opportunity in Russia.',
      rating: 5,
    },
    {
      name: 'Anjali Sharma',
      role: 'Healthcare Professional | Germany',
      badge: 'Verified Deployment',
      initials: 'AS',
      avatar: '/avatar-anjali.jpg',
      quote: 'Mahalaxmi Enterprises made my dream of working abroad a reality. Their support was excellent throughout the documentation and embassy process!',
      rating: 5,
    },
    {
      name: 'Rohit Kumar',
      role: 'Technical Specialist | UAE',
      badge: 'Verified Deployment',
      initials: 'RK',
      avatar: '/avatar-rohit.jpg',
      quote: 'Professional, transparent and highly supportive. Received genuine trade contract terms and prompt flight mobilization. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Sneha Reddy',
      role: 'Operations Coordinator | Qatar',
      badge: 'Verified Deployment',
      initials: 'SR',
      avatar: '/avatar-sneha.jpg',
      quote: 'The team guided me at every step. From GAMCA medicals to visa stamping, everything was seamless and completely stress-free.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-white text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Verified Success Stories
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-4">
            Trusted by Thousands of Placed Professionals
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Real experiences from skilled candidates who built successful overseas careers through our licensed agency.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-slate-50/80 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* 5-Star Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-sky-200 group-hover:text-sky-400 transition-colors" />
                </div>

                {/* Candidate Quote */}
                <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Candidate Info with Avatar */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/70">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-sky-400 shadow-sm shrink-0"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-600 to-blue-700 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {item.initials}
                  </div>
                )}

                <div className="overflow-hidden">
                  <div className="font-extrabold text-sm text-[#0a1936] truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium truncate">
                    {item.role}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full mt-0.5">
                    <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" />
                    {item.badge}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
