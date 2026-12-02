import React, { useState } from 'react';
import { Camera, Calendar, MapPin, Users, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export default function OperationsGallery({ onOpenConsultation }) {
  const [activeTab, setActiveTab] = useState('all');

  const galleryItems = [
    {
      id: 1,
      category: 'placement',
      badge: 'Placement',
      badgeColor: 'bg-blue-100 text-blue-800',
      title: 'Gulf Recruitment Drive & Technical Trade Testing',
      subtitle: 'Candidate Batch 2024 • UAE Infrastructure Contractors',
      desc: 'Hands-on practical assessments, trade validation, and client interview sessions supervised by GCC technical delegators.',
      meta: 'Dubai & Abu Dhabi Deployment',
      gradient: 'from-blue-600 to-indigo-800'
    },
    {
      id: 2,
      category: 'training',
      badge: 'Training',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      title: 'Pre-Departure Orientation & Safety Workshop',
      subtitle: 'Hyderabad Technical Facility • Saudi Arabia Projects',
      desc: 'Mandatory workplace safety compliance, gulf labor rights instruction, basic Arabic/English communication, and cultural acclimation.',
      meta: 'Riyadh & NEOM Mobilization',
      gradient: 'from-emerald-600 to-teal-800'
    },
    {
      id: 3,
      category: 'success',
      badge: 'Success Stories',
      badgeColor: 'bg-amber-100 text-amber-800',
      title: 'Visa Stamping Handover & Flight Departure',
      subtitle: 'Engineering Team • Qatar Mega Projects',
      desc: 'Successful delivery of work permits, original passports with embassy stamping, air tickets, and final pre-flight briefing.',
      meta: 'Doha Commercial Facilities',
      gradient: 'from-purple-600 to-indigo-900'
    }
  ];

  const filteredItems = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-[#f8fafc] text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
            <span className="text-xs sm:text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Field Operations &amp; Milestone Glimpses
            </span>
            <span className="h-0.5 w-6 bg-sky-500 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1936] tracking-tight mb-4">
            Deployment &amp; Operations Gallery
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Real moments from our overseas client interviews, technical trade tests, candidate briefings, and successful global deployments.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Operations' },
            { id: 'placement', label: 'Placement Drives' },
            { id: 'training', label: 'Pre-Departure Training' },
            { id: 'success', label: 'Success Stories' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              {/* Graphic Banner Area */}
              <div className={`h-48 sm:h-52 bg-gradient-to-tr ${item.gradient} p-6 flex flex-col justify-between text-white relative overflow-hidden`}>
                <div className="flex items-center justify-between relative z-10">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white">
                    <Camera className="w-4 h-4" />
                  </div>
                </div>

                <div className="relative z-10">
                  <span className="text-xs font-semibold text-white/80 block mb-1">
                    {item.meta}
                  </span>
                  <h4 className="font-extrabold text-lg sm:text-xl text-white leading-tight">
                    {item.title}
                  </h4>
                </div>

                {/* Subtle decorative circles */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="text-xs font-bold text-sky-600 uppercase tracking-wide mb-2">
                    {item.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified Deployment
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation && onOpenConsultation({ service: item.title })}
                    className="text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
