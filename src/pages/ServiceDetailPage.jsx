import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Clock,
  FileText,
  Briefcase,
  CheckCircle2,
  Phone,
  MapPin,
  Calendar,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { getServiceBySlug, getRelatedServices } from '../data/globalServices';
import { companyInfo } from '../data/team';

function getSectionIcon(heading) {
  const h = heading.toLowerCase();
  if (h.includes('charge') || h.includes('fee') || h.includes('cost') || h.includes('salary')) {
    return Banknote;
  }
  if (h.includes('time') || h.includes('duration') || h.includes('process')) {
    return Clock;
  }
  if (h.includes('document') || h.includes('requirement')) {
    return FileText;
  }
  if (h.includes('job') || h.includes('role') || h.includes('work')) {
    return Briefcase;
  }
  return CheckCircle2;
}

export default function ServiceDetailPage({
  slug,
  onSelectService,
  onNavigatePage,
  onOpenConsultation,
}) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="pt-28 pb-20 bg-[#f8fafc] min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-lg w-full text-center border border-slate-200 shadow-lg">
          <h1 className="text-2xl font-extrabold text-[#0a1936] font-heading mb-2">
            Service Not Found
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            The requested service page could not be located. Please browse all available global services.
          </p>
          <button
            type="button"
            onClick={() => onNavigatePage && onNavigatePage('services')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0088ff] hover:bg-[#0072de] text-white text-sm font-bold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>
        </div>
      </div>
    );
  }

  const related = getRelatedServices(service.slug, 4);
  const waUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello PR Immigration, I am interested in: ${service.name}`
  )}`;

  return (
    <div className="pt-20 sm:pt-24 pb-20 bg-[#f8fafc] text-slate-800 min-h-screen overflow-x-hidden">
      {/* Top Dark Navy Hero Banner */}
      <div className="bg-[#030c22] text-white py-12 sm:py-16 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/35 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-semibold mb-5"
          >
            <button
              type="button"
              onClick={() => onNavigatePage && onNavigatePage('home')}
              className="hover:text-sky-300 transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-slate-500">/</span>
            <button
              type="button"
              onClick={() => onNavigatePage && onNavigatePage('services')}
              className="hover:text-sky-300 transition-colors cursor-pointer"
            >
              Services
            </button>
            <span className="text-slate-500">/</span>
            <span className="text-sky-300">{service.categoryTitle}</span>
            <span className="text-slate-500">/</span>
            <span className="text-white truncate max-w-[240px] sm:max-w-none">{service.name}</span>
          </nav>

          {/* Flag + Category Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {service.flagImg && (
              <img
                src={service.flagImg}
                alt={`${service.name} Flag`}
                className="w-10 h-7 rounded-md object-cover border border-white/25 shadow-md shrink-0"
              />
            )}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{service.categoryTitle}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3 font-heading leading-tight">
            {service.name}
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {service.shortDesc}
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => onNavigatePage && onNavigatePage('services')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0a1936] hover:text-[#0088ff] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Structured Service Data */}
          <div className="lg:col-span-8 space-y-6">
            {/* Service Title & Description Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0088ff] block mb-1">
                    Service Title
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0a1936] font-heading">
                    {service.name}
                  </h2>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0088ff] block mb-1">
                    Category
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-700">
                    {service.categoryTitle}
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0088ff] block mb-1.5">
                  Service Description
                </span>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            {/* All Documents & Program Data Sections */}
            {service.sections && service.sections.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0088ff] block mb-1">
                    PROGRAM DETAILS &amp; REQUIREMENTS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1936] font-heading">
                    All Documents &amp; Service Information
                  </h3>
                </div>

                <div className="space-y-5">
                  {service.sections.map((sec, idx) => {
                    const SecIcon = getSectionIcon(sec.heading);
                    return (
                      <div
                        key={`${sec.heading}-${idx}`}
                        className="bg-[#f8fafc] rounded-2xl p-5 border border-slate-200/80"
                      >
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0088ff] shrink-0">
                            <SecIcon className="w-4 h-4" />
                          </div>
                          <h4 className="font-extrabold text-sm sm:text-base text-[#0a1936] font-heading">
                            {sec.heading}
                          </h4>
                        </div>

                        <div className="space-y-2 pl-1">
                          {sec.lines.map((line, lIdx) => (
                            <p
                              key={lIdx}
                              className="text-xs sm:text-sm text-slate-700 leading-relaxed break-words"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenConsultation && onOpenConsultation({ service: service.name })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0088ff] hover:bg-[#0072de] text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Appointment</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#0a1936] text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                <span>View All Services</span>
              </button>
            </div>
          </div>

          {/* Right Sidebar: Get This Service Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#030c22] text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-sky-900/60">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 block mb-1">
                PR IMMIGRATION DESK
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading mb-2">
                Get This Service
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Talk to our team or book a consultation today for{' '}
                <strong className="text-white">{service.name}</strong>.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation && onOpenConsultation({ service: service.name })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0088ff] hover:bg-[#0072de] text-white text-xs sm:text-sm font-bold shadow-lg transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-3 text-xs text-slate-300">
                <a
                  href={companyInfo.phoneHref}
                  className="flex items-center gap-2.5 hover:text-sky-300 transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{companyInfo.phone}</span>
                </a>
                <a
                  href={companyInfo.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-sky-300 transition-colors leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{companyInfo.address}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Services Section */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0088ff] block mb-1">
                  SIMILAR PROGRAMS
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1936] font-heading">
                  Related Services
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('services')}
                className="text-xs sm:text-sm font-bold text-[#0088ff] hover:underline cursor-pointer"
              >
                View All →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <div
                  key={item.slug}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      {item.flagImg && (
                        <img
                          src={item.flagImg}
                          alt={`${item.name} Flag`}
                          className="w-7 h-5 rounded-[4px] object-cover border border-slate-200 shrink-0"
                          loading="lazy"
                        />
                      )}
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100 truncate">
                        {item.categoryTitle}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-sm sm:text-base text-[#0a1936] group-hover:text-[#0088ff] transition-colors font-heading mb-1.5">
                      {item.name}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                      {item.shortDesc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService && onSelectService(item.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0088ff] hover:text-[#0066cc] transition-colors pt-3 border-t border-slate-100 cursor-pointer"
                  >
                    <span>Get Visa Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
