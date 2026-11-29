import React from 'react';
import { Star, Users, Globe2, Headphones } from 'lucide-react';

export default function WhyChooseUs({ onOpenConsultation }) {
  const stats = [
    {
      value: '98%+',
      label: 'Visa Success Rate',
      icon: Star,
      iconColor: 'text-amber-400'
    },
    {
      value: '10,000+',
      label: 'Happy Clients',
      icon: Users,
      iconColor: 'text-sky-400'
    },
    {
      value: '50+',
      label: 'Countries',
      icon: Globe2,
      iconColor: 'text-blue-400'
    },
    {
      value: '24/7',
      label: 'Support',
      icon: Headphones,
      iconColor: 'text-cyan-400'
    }
  ];

  return (
    <section id="why-choose" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Navy Stats Banner */}
        <div className="bg-[#051336] rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl border border-sky-950 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Title Area */}
            <div className="lg:col-span-4 flex flex-col gap-2 text-left lg:border-r lg:border-sky-800/40 lg:pr-8">
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Why Choose PR Immigration?
              </h3>
              <p className="text-sm sm:text-base text-sky-200/80 font-normal">
                Because your future abroad matters to us.
              </p>
            </div>

            {/* Right 4 Stats Metrics */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 text-center">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 hover:bg-white/5"
                  >
                    <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${stat.iconColor} mb-2`} />
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[32px] text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-sky-200/70 font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
