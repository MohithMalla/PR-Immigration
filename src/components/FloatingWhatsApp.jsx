import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

function WhatsAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const phone = '919652661237';
  const defaultMessage = encodeURIComponent(
    'Hi PR Immigration! Need guidance with overseas jobs and immigration consultancy.'
  );
  const waUrl = `https://wa.me/${phone}?text=${defaultMessage}`;

  useEffect(() => {
    let hideTimer, loopTimer;
    // Initial display after 2.5 seconds
    const showTimer = window.setTimeout(() => {
      setShowPopup(true);
      // Auto hide after 9 seconds, then loop every 20 seconds
      hideTimer = window.setTimeout(() => {
        setShowPopup(false);
      }, 9000);
    }, 2500);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(loopTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-5 z-50">
      {/* Floating Chat Invitation Popup */}
      {showPopup && (
        <div className="absolute bottom-16 right-0 mb-2 transition-all duration-300 transform scale-100 opacity-100">
          <div
            onClick={() => window.open(waUrl, '_blank')}
            className="relative bg-white rounded-3xl shadow-2xl p-4 w-[290px] max-w-[calc(100vw-2.5rem)] border border-[#E3E1EC] cursor-pointer hover:border-emerald-500 transition-all duration-200"
          >
            {/* Little speech arrow indicator */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-[#E3E1EC] transform rotate-45" />

            <div className="flex items-start gap-3">
              <div className="shrink-0">
                <div className="w-10 h-10 bg-[#25D366]/15 text-[#25D366] rounded-xl flex items-center justify-center text-xl border border-[#25D366]/30">
                  <WhatsAppIcon className="w-5 h-5 fill-[#25D366]" />
                </div>
              </div>

              <div className="flex-1 pr-1">
                <p className="text-[#211A4D] text-xs font-bold font-heading">
                  PR Immigration
                </p>
                <p className="text-[#5F5F6B] text-[11px] leading-relaxed mt-0.5">
                  👋 Hi! Need guidance with overseas jobs or immigration consultancy? Chat directly with our team!
                </p>

                <div className="flex items-center gap-1.5 mt-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-[#8A82B8] text-[10px] font-bold uppercase tracking-wider">
                    Online • Instant Reply
                  </p>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPopup(false);
                }}
                className="shrink-0 text-gray-400 hover:text-gray-700 transition-colors p-1"
                aria-label="Close message"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <div className="relative">
        <button
          onClick={() => window.open(waUrl, '_blank')}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          aria-label="Chat on WhatsApp"
          className="relative group bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full p-3.5 sm:p-4 shadow-[0_8px_30px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white drop-shadow-sm" />

          {/* Desktop Hover Tooltip */}
          {showTooltip && (
            <div className="hidden sm:flex absolute right-full mr-3 top-1/2 transform -translate-y-1/2 whitespace-nowrap bg-[#211A4D] text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xl border border-white/10 pointer-events-none items-center">
              <span>Chat on WhatsApp (+91 9652661237)</span>
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#211A4D] rotate-45" />
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
