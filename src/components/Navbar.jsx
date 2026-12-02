import React, { useState, useEffect } from 'react';
import { ChevronDown, Calendar, Phone, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ onOpenConsultation, currentPage, onNavigatePage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'About', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Jobs', page: 'jobs' },
    { name: 'Our Team', page: 'team' },
    { name: 'Contact', page: 'contact' },
  ];

  const navigate = (page) => {
    onNavigatePage(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-sky-400/20 shadow-2xl ${
        isScrolled ? 'py-3' : 'py-4'
      }`}
      style={{ backgroundColor: '#020b1f' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Official Brand Logo */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="PR Immigration Home"
          >
            <img
              src="/pr-logo-transparent.png"
              alt="PR IMMIGRATION"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-md"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/pr-immigration-logo.png';
              }}
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`px-3.5 py-2 rounded-lg text-sm font-bold tracking-wide transition-all ${
                  currentPage === link.page
                    ? 'text-sky-300 bg-sky-500/20 shadow-sm border border-sky-400/30'
                    : 'text-white hover:text-sky-300 hover:bg-white/10'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA: Book a Consultation */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919652661237"
              className="flex items-center gap-2 text-xs font-bold text-white hover:text-sky-300 transition-colors drop-shadow-sm"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>+91 96526 61237</span>
            </a>
            <button
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0088ff] to-[#00b4d8] hover:from-[#0070e0] hover:to-[#009ecc] text-white text-xs xl:text-sm font-bold px-5 py-2.5 rounded-full shadow-lg shadow-sky-600/40 hover:shadow-sky-500/60 hover:scale-[1.02] transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenConsultation()}
              className="bg-gradient-to-r from-[#0088ff] to-[#00b4d8] text-white p-2 rounded-xl"
              aria-label="Book Consultation"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#030c24] border-b border-sky-900/50 px-5 pt-3 pb-6 text-white">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`text-left py-3 px-3 text-sm font-semibold rounded-xl transition-colors border-b border-white/5 last:border-b-0 ${
                  currentPage === link.page
                    ? 'text-sky-400 bg-sky-500/10'
                    : 'text-slate-200 hover:text-sky-300 hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href="tel:+919652661237"
                className="flex items-center gap-2 py-3 px-3 text-sm font-bold text-slate-300 hover:text-sky-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>+91 96526 61237</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#0088ff] to-[#00b4d8] text-white py-3 mt-2 rounded-full text-sm font-bold shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
