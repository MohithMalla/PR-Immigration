import React, { useState } from 'react';
import { countriesData } from '../data/countries';
import { ArrowRight, Check, Briefcase, MapPin, Globe2, MessageSquare, Building, ChevronRight } from 'lucide-react';

export default function CountryHub({
  activeCountry,
  setActiveCountry,
  onOpenConsultation,
  onSelectCountryForJobs
}) {
  const [selectedRegion, setSelectedRegion] = useState('all');

  const filteredCountries = countriesData.filter((country) => {
    if (selectedRegion === 'all') return true;
    if (selectedRegion === 'europe')
      return country.badge.toLowerCase().includes('europe') || country.name === 'Poland' || country.name === 'Germany' || country.name === 'Albania';
    if (selectedRegion === 'middle-east')
      return country.badge.toLowerCase().includes('middle') || country.badge.toLowerCase().includes('vision') || country.badge.toLowerCase().includes('gcc') || country.badge.toLowerCase().includes('petroleum') || country.badge.toLowerCase().includes('ports');
    if (selectedRegion === 'asia')
      return country.badge.toLowerCase().includes('asia') || country.name === 'Malaysia';
    return true;
  });

  return (
    <section id="countries" className="py-20 lg:py-28 bg-[#F5F4FA] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8A82B8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#322775]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8E6F3] text-[#322775] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3.5 border border-[#322775]/15">
            <Globe2 className="w-3.5 h-3.5 text-[#322775]" />
            <span>International Employment Hub</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#211A4D] tracking-tight">
            Explore Global Career Opportunities
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5F5F6B] leading-relaxed">
            Discover international employment opportunities and explore destinations where your
            skills can take you further. We facilitate transparent overseas recruitment, work
            permits and legal documentation for premier global markets.
          </p>

          {/* Region Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Destinations' },
              { id: 'europe', label: 'Europe (Germany, Poland, Albania)' },
              { id: 'middle-east', label: 'Gulf / Middle East (UAE, Saudi, Qatar, Kuwait, Oman)' },
              { id: 'asia', label: 'Southeast Asia (Malaysia)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedRegion === tab.id
                    ? 'bg-[#211A4D] text-white shadow-md'
                    : 'bg-white text-[#5F5F6B] hover:text-[#211A4D] hover:bg-white/80 border border-[#E3E1EC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCountries.map((country) => {
            const isHighlighted =
              activeCountry.toLowerCase() === country.name.toLowerCase();

            return (
              <div
                key={country.id}
                className={`group bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col hover:-translate-y-1.5 hover:shadow-2xl ${
                  isHighlighted
                    ? 'border-[#322775] shadow-xl ring-2 ring-[#322775]/20'
                    : 'border-[#E3E1EC] shadow-sm hover:border-[#8A82B8]'
                }`}
              >
                {/* Image Header with Badge and Flag */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-[#211A4D]/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                      {country.badge}
                    </span>
                    <span className="bg-emerald-500 text-white text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                      {country.hiringStatus}
                    </span>
                  </div>

                  {/* Bottom Country Title & Flag */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5">
                    {country.flagImg && (
                      <img
                        src={country.flagImg}
                        alt={`${country.name} Flag`}
                        className="w-8 h-6 object-contain drop-shadow shrink-0"
                        loading="lazy"
                      />
                    )}
                    <div className="text-white">
                      <h3 className="font-heading text-xl font-bold tracking-tight leading-tight">
                        {country.name}
                      </h3>
                      <p className="text-[11px] text-white/80 font-medium">
                        {country.fullName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    {/* Short Description */}
                    <p className="text-xs sm:text-[13px] text-[#5F5F6B] leading-relaxed line-clamp-3">
                      {country.description}
                    </p>

                    {/* Visa / Permit Type */}
                    <div className="mt-4 pt-3.5 border-t border-[#F0EEF7] flex items-start gap-2">
                      <div className="w-5 h-5 rounded-md bg-[#E8E6F3] flex items-center justify-center shrink-0 mt-0.5">
                        <Briefcase className="w-3 h-3 text-[#322775]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10.5px] uppercase font-bold text-[#8A82B8] block">
                          Visa / Permit Pathway
                        </span>
                        <span className="text-xs font-semibold text-[#211A4D] leading-tight block truncate">
                          {country.visaType}
                        </span>
                      </div>
                    </div>

                    {/* Popular Employment Sectors */}
                    <div className="mt-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A82B8] block mb-2">
                        Popular Employment Sectors:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {country.sectors.map((sec, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-medium bg-[#F5F4FA] text-[#211A4D] px-2.5 py-1 rounded-lg border border-[#E3E1EC]/80"
                          >
                            {sec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-[#F0EEF7] flex items-center gap-2.5">
                    <button
                      onClick={() => {
                        setActiveCountry(country.name);
                        onSelectCountryForJobs && onSelectCountryForJobs(country.name);
                      }}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#211A4D] hover:bg-[#322775] text-white text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm group/btn cursor-pointer"
                    >
                      <span>Explore Opportunities</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() =>
                        onOpenConsultation({
                          country: country.name,
                          service: 'Immigration Consultancy',
                        })
                      }
                      title={`Consult for ${country.name}`}
                      className="p-2.5 rounded-xl border border-[#E3E1EC] hover:border-[#322775] hover:bg-[#F5F4FA] text-[#322775] transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner for custom country inquiries */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E3E1EC] shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E8E6F3] text-[#322775] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base sm:text-lg text-[#211A4D]">
                Looking for opportunities in another international corridor?
              </h4>
              <p className="text-xs sm:text-sm text-[#5F5F6B] mt-0.5">
                Our global recruitment desk assists with verified documentation and international opportunities across expanding global markets.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenConsultation({ country: 'General Inquiry' })}
            className="shrink-0 px-6 py-3 rounded-xl bg-[#322775] hover:bg-[#211A4D] text-white text-xs sm:text-sm font-bold shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Inquire with International Desk →
          </button>
        </div>
      </div>
    </section>
  );
}
