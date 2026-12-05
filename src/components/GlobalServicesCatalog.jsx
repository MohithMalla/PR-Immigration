import React, { useState } from 'react';
import {
  Briefcase,
  Plane,
  GraduationCap,
  FileCheck2,
  Building2,
  Laptop,
  Landmark,
  Globe2,
  Search,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { serviceCategories } from '../data/globalServices';

const iconMap = {
  Briefcase,
  Plane,
  GraduationCap,
  FileCheck2,
  Building2,
  Laptop,
  Landmark,
  Globe2,
};

export default function GlobalServicesCatalog({
  onOpenConsultation,
  onSelectService,
  initialCategoryId,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(
    initialCategoryId || serviceCategories[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    if (initialCategoryId) {
      setActiveCategoryId(initialCategoryId);
    }
  }, [initialCategoryId]);

  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) || serviceCategories[0];

  const isSearching = searchQuery.trim().length > 0;
  const queryLower = searchQuery.trim().toLowerCase();

  const displayedItems = isSearching
    ? serviceCategories.flatMap((cat) =>
        cat.items
          .filter(
            (item) =>
              item.name.toLowerCase().includes(queryLower) ||
              item.detail.toLowerCase().includes(queryLower) ||
              cat.title.toLowerCase().includes(queryLower)
          )
          .map((item) => ({ ...item, categoryTitle: cat.title }))
      )
    : activeCategory.items.map((item) => ({
        ...item,
        categoryTitle: activeCategory.title,
      }));

  const ActiveIcon = iconMap[activeCategory.icon] || Briefcase;

  return (
    <section
      id="global-visa-catalog"
      className="py-16 sm:py-20 bg-[#f8fafc] border-y border-slate-200 text-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-[#0088ff] uppercase tracking-widest block mb-2">
            GLOBAL VISA, WORK PERMIT &amp; RELOCATION CATALOG
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0a1936] font-heading tracking-tight">
            Complete International Service Options
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
            Explore country-specific work permits, tourist &amp; visit visas, study programs, business invitations, company formations, and relocation support.
          </p>
        </div>

        {/* Search Toolbar */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search service or country (e.g. Poland, Germany, Tourist, Study, Company)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        {!isSearching && (
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar sm:flex-wrap sm:justify-center">
            {serviceCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Briefcase;
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#030c22] text-white border-[#030c22] shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:text-[#0088ff]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-[#0088ff]'}`} />
                  <span className="whitespace-nowrap">{cat.title}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                      isActive ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Category Summary Banner */}
        {!isSearching && (
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0088ff] shrink-0">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0a1936] font-heading">
                    {activeCategory.title}
                  </h3>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0088ff] border border-sky-100">
                    {activeCategory.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {activeCategory.shortDesc}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenConsultation && onOpenConsultation({ service: activeCategory.title })
              }
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0088ff] hover:bg-[#0072de] text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <span>Inquire Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Items Grid */}
        {displayedItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
            <p className="text-sm font-bold text-[#0a1936]">
              No matching service found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Clear the search filter or contact our team directly for custom country assistance.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-5 py-2 rounded-xl bg-[#030c22] text-white text-xs font-bold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {displayedItems.map((item) => (
              <div
                key={`${item.categoryTitle}-${item.name}`}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.flagImg && (
                        <img
                          src={item.flagImg}
                          alt={`${item.name} Flag`}
                          className="w-7 h-5 rounded-[4px] object-cover shadow-sm border border-slate-200/80 shrink-0"
                          loading="lazy"
                        />
                      )}
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-100 truncate">
                        <CheckCircle2 className="w-3 h-3 text-[#0088ff] shrink-0" />
                        <span className="truncate">{item.categoryTitle}</span>
                      </span>
                    </div>
                  </div>

                  <h4
                    onClick={() => onSelectService && onSelectService(item.slug)}
                    className="font-extrabold text-sm sm:text-base text-[#0a1936] group-hover:text-[#0088ff] transition-colors font-heading mb-1.5 cursor-pointer"
                  >
                    {item.name}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.shortDesc || item.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectService && onSelectService(item.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0088ff] hover:text-[#0066cc] transition-colors cursor-pointer"
                  >
                    <span>Get Visa Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenConsultation &&
                      onOpenConsultation({ service: `${item.name} (${item.categoryTitle})` })
                    }
                    className="text-[11px] font-semibold text-slate-500 hover:text-[#0088ff] transition-colors cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
