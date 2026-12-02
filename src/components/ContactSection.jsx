import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  Building
} from 'lucide-react';
import { countriesData } from '../data/countries';
import { servicesData } from '../data/services';

export default function ContactSection({ initialCountry, initialService }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    interestedCountry: initialCountry || 'Germany',
    serviceRequired: initialService || 'Overseas Job Recruitment',
    message: '',
  });

  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Field Validations
    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      setFormStatus('error');
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMessage('Please enter a valid phone number (at least 8-10 digits).');
      setFormStatus('error');
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      setFormStatus('error');
      return;
    }

    if (!formData.message.trim()) {
      setErrorMessage('Please enter a brief message or describe your overseas career goals.');
      setFormStatus('error');
      return;
    }

    setFormStatus('submitting');
    setErrorMessage('');

    // Simulate reliable API integration point with localStorage persistence
    setTimeout(() => {
      try {
        const storedInquiries = JSON.parse(
          localStorage.getItem('pr_immigration_inquiries') || '[]'
        );
        const newInquiry = {
          ...formData,
          id: 'INQ-' + Date.now(),
          submittedAt: new Date().toISOString(),
          status: 'new',
        };
        storedInquiries.push(newInquiry);
        localStorage.setItem(
          'pr_immigration_inquiries',
          JSON.stringify(storedInquiries)
        );

        setFormStatus('success');
      } catch (err) {
        setErrorMessage('Failed to save inquiry. Please try again or WhatsApp us directly.');
        setFormStatus('error');
      }
    }, 800);
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      interestedCountry: 'Germany',
      serviceRequired: 'Overseas Job Recruitment',
      message: '',
    });
    setFormStatus('idle');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#1A143E] relative overflow-hidden text-white">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#322775]/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#29205F]/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 text-[#E8E6F3] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-3.5 border border-white/20 backdrop-blur-sm">
            <MessageSquare className="w-3.5 h-3.5 text-[#20D49A]" />
            <span>Connect With Our Team</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Start Your International{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D1CDE7] to-[#8A82B8]">
              Career Journey Today
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#E8E6F3]/80 leading-relaxed">
            Connect with our team for overseas recruitment information, immigration consultancy and
            work permit guidance.
          </p>
        </div>

        {/* Two-Column Grid: Contact Details on Left, Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Official Contact Information */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#211A4D]/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#322775] shadow-xl">
              <h3 className="font-heading text-xl font-bold text-white mb-6">
                Consultancy Information
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#322775] text-[#20D49A] flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8A82B8] block">
                      Direct Phone & WhatsApp
                    </span>
                    <a
                      href="tel:9652661237"
                      className="text-base sm:text-lg font-bold text-white hover:text-[#20D49A] transition-colors mt-0.5 block"
                    >
                      +91 9652661237
                    </a>
                    <span className="text-xs text-[#D1CDE7]/70">
                      Available during operational hours
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#322775] text-[#20D49A] flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8A82B8] block">
                      Office Address
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5 leading-relaxed">
                      Mallikarjun Nagar, Raghavendra Colony, Ramachandrapuram (BHEL Township), Beeramguda,
                    </p>
                    <p className="text-xs sm:text-sm text-[#D1CDE7]">
                      Telangana 502032, India
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#322775] text-[#20D49A] flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8A82B8] block">
                      Business Hours
                    </span>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      9:30 AM – 6:30 PM
                    </p>
                    <div className="mt-1 text-xs text-[#D1CDE7]/80 space-y-0.5">
                      <p className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Monday – Friday: Open</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Saturday: Open</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[#8A82B8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        <span>Sunday: Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Quick Chat Card */}
              <div className="mt-8 pt-6 border-t border-[#322775] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-white">Prefer instant messaging?</p>
                  <p className="text-[11px] text-[#D1CDE7]/70">Chat with counselor on WhatsApp</p>
                </div>
                <a
                  href="https://wa.me/919652661237?text=Hi%20PR%20Immigration%2C%20I%20would%20like%20guidance%20regarding%20overseas%20recruitment%20and%20visa%20consultancy."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5 shrink-0"
                >
                  <span>WhatsApp Chat</span>
                  <Send className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Candidate Assurance Box */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3.5">
              <ShieldCheck className="w-6 h-6 text-[#20D49A] shrink-0" />
              <p className="text-xs text-[#D1CDE7] leading-relaxed">
                Your contact details are strictly confidential. We never charge unauthorized advance
                fees and always adhere to verified employment contracts.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 text-[#211A4D] shadow-2xl border border-[#E3E1EC]">
              {formStatus === 'success' ? (
                <div className="text-center py-10 px-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-[#211A4D]">
                    Consultation Request Received!
                  </h3>

                  <p className="text-sm text-[#5F5F6B] mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. Your consultation details for{' '}
                    <strong>{formData.interestedCountry}</strong> have been assigned to our
                    international recruitment desk. One of our counselors will contact you shortly
                    at <strong>{formData.phone}</strong>.
                  </p>

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={resetForm}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#211A4D] hover:bg-[#322775] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>

                    <a
                      href="https://wa.me/919652661237?text=Hi%2C%20I%20just%20submitted%20a%20consultation%20form%20for%20PR%20Immigration."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-[#E3E1EC] hover:bg-[#F5F4FA] text-[#211A4D] text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Ping on WhatsApp</span>
                      <Send className="w-3.5 h-3.5 text-emerald-600" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="border-b border-[#F0EEF7] pb-4 mb-2">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#211A4D]">
                      Request a Consultation
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F5F6B] mt-0.5">
                      Fill out your profile details to speak with our overseas advisors.
                    </p>
                  </div>

                  {/* Error Notification */}
                  {formStatus === 'error' && errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] placeholder-[#8A82B8] focus:outline-none focus:border-[#322775] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 9876543210"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] placeholder-[#8A82B8] focus:outline-none focus:border-[#322775] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email */}
                  <div>
                    <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. yourname@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] placeholder-[#8A82B8] focus:outline-none focus:border-[#322775] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Row 3: Country & Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                        Interested Country <span className="text-rose-500">*</span>
                      </label>
                      <select
                        name="interestedCountry"
                        value={formData.interestedCountry}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] focus:outline-none focus:border-[#322775] focus:bg-white transition-all cursor-pointer"
                      >
                        {countriesData.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.flag} {c.name}
                          </option>
                        ))}
                        <option value="Other Country">Other Country</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                        Service Required <span className="text-rose-500">*</span>
                      </label>
                      <select
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] focus:outline-none focus:border-[#322775] focus:bg-white transition-all cursor-pointer"
                      >
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#211A4D] uppercase tracking-wider mb-1.5">
                      Your Message or Career Inquiry <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share your qualifications, work experience, trade specializations, or specific questions..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F4FA] border border-[#E3E1EC] text-xs sm:text-sm text-[#211A4D] placeholder-[#8A82B8] focus:outline-none focus:border-[#322775] focus:bg-white transition-all resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="w-full py-4 px-6 rounded-xl bg-[#211A4D] hover:bg-[#322775] text-white text-sm font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {formStatus === 'submitting' ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          <span>Request a Consultation</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-[#8A82B8] text-center mt-2.5">
                      We respond to all verified inquiries within 24 hours during working days.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
