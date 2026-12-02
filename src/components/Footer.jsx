import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { companyInfo } from '../data/team';

export default function Footer({ onNavigatePage }) {
  const navigate = (page) => {
    if (onNavigatePage) {
      onNavigatePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Overseas Jobs', page: 'jobs' },
    { name: 'Our Team', page: 'team' },
    { name: 'Contact Us', page: 'contact' },
  ];

  return (
    <footer className="bg-[#030c22] border-t border-sky-950 text-slate-300 pt-14 sm:pt-16 pb-20 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 3-Column Footer Grid (All Socials Removed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-12 border-b border-slate-800">

          {/* Column 1: Logo & Tagline */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <button onClick={() => navigate('home')} className="inline-block self-start focus:outline-none cursor-pointer">
              <img
                src="/pr-logo-transparent.png"
                alt="PR IMMIGRATION"
                className="h-10 sm:h-12 w-auto object-contain"
                onError={(e) => { e.target.onerror = null; e.target.src = '/pr-immigration-logo.png'; }}
              />
            </button>
            <p className="text-xs sm:text-sm text-sky-300 font-bold tracking-wide">
              {companyInfo.tagline}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed max-w-md">
              Overseas manpower recruitment &amp; immigration consultancy guiding individuals toward verified global career opportunities.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase mb-1">Quick Links</h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs sm:text-sm text-slate-300">
              {quickLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => navigate(link.page)}
                  className="text-left hover:text-sky-400 transition-colors font-medium focus:outline-none cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Us */}
          <div className="lg:col-span-4 flex flex-col gap-3 text-xs sm:text-sm">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase mb-1">Contact Us</h4>
            <a href={companyInfo.phoneHref} className="flex items-center gap-2.5 text-slate-300 hover:text-sky-400 transition-colors font-semibold">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{companyInfo.phone}</span>
            </a>
            <a
              href={companyInfo.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2.5 text-slate-300 hover:text-sky-400 transition-colors leading-relaxed"
            >
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span className="break-words">{companyInfo.address}</span>
            </a>
            <div className="flex items-center gap-2.5 text-slate-400">
              <Clock className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{companyInfo.hours}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <div>&copy; 2026 PR Immigration. All Rights Reserved.</div>
          <div className="text-slate-400 font-medium">
            {companyInfo.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
