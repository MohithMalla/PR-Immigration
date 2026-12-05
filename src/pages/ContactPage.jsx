import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { companyInfo } from '../data/team';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 'Overseas Job Recruitment',
    country: 'UAE',
    message: ''
  });
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const services = [
    'Overseas Job Recruitment',
    'Work Permits Services',
    'Tourist & Visit Visa Services',
    'Study Visa Services',
    'Business Visa Invitations',
    'Company Formations & Tax Services',
    'Non-Lucrative & Digital Nomad Visas',
    'Citizenship & Residency Programs',
    'HR, Relocation & Travel Support',
    'Work Permit Guidance',
    'Visa Documentation Assistance',
    'Corporate Demand Letter / Employer Services'
  ];

  const countries = ['UAE', 'Saudi Arabia', 'Germany', 'Canada', 'Australia', 'United Kingdom', 'Poland', 'Croatia', 'Other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert('Please fill in your Full Name and Phone Number.');
      return;
    }
    setSubmitting(true);

    const message =
`*CONSULTATION REQUEST - PR IMMIGRATION*
━━━━━━━━━━━━━━━━━━━━
• *Name:* ${formData.fullName}
• *Phone/WhatsApp:* ${formData.phone}
• *Email:* ${formData.email || 'Not provided'}
• *Service Required:* ${formData.service}
• *Destination Country:* ${formData.country}
• *Message:* ${formData.message || 'Please contact me for consultation.'}
━━━━━━━━━━━━━━━━━━━━
_Sent via PR Immigration Contact Page_`;

    const url = `https://wa.me/919652661237?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      window.open(url, '_blank');
    }, 400);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call / WhatsApp',
      value: '+91 96526 61237',
      href: 'tel:+919652661237',
      color: 'text-sky-400'
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: 'info@primmigration.com',
      href: 'mailto:info@primmigration.com',
      color: 'text-blue-400'
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: companyInfo.address,
      href: companyInfo.mapUrl,
      color: 'text-emerald-400'
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: companyInfo.hours,
      href: null,
      color: 'text-amber-400'
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-white text-slate-800 min-h-screen">
      {/* Header */}
      <div className="bg-[#030c22] text-white py-16 sm:py-20 relative overflow-hidden border-b border-sky-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-sky-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 font-heading">
            Contact &amp; Consultation
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach our overseas recruitment desk directly. Get personalized guidance on jobs, visas, work permits, and documentation — absolutely free.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1936] mb-2 font-heading">Get in Touch</h2>
              <p className="text-sm text-slate-600">
                Fill the form or reach us directly. Our consultants respond within 2 hours on business days.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#030c22] border border-sky-900/50 flex items-center justify-center shrink-0">
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{item.label}</span>
                      <span className="text-sm font-bold text-[#0a1936]">{item.value}</span>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="bg-[#f8fafc] rounded-2xl p-4 border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all block"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="bg-[#f8fafc] rounded-2xl p-4 border border-slate-200"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* WhatsApp quick-link */}
            <a
              href="https://wa.me/919652661237"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm py-3.5 px-6 rounded-2xl shadow-lg shadow-green-500/20 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>

              {/* Right: Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-[#030c22] px-5 py-4 sm:px-7 sm:py-5 text-white">
                <h3 className="text-lg sm:text-xl font-extrabold font-heading">Free Consultation Request</h3>
                <p className="text-xs text-sky-300 mt-1">Our overseas employment officers will call you back within 2–4 hours.</p>
              </div>

              {success ? (
                <div className="p-8 sm:p-10 text-center flex flex-col items-center gap-4">
                  <CheckCircle2 className="w-12 h-12 sm:w-14 sm:h-14 text-emerald-500 animate-bounce" />
                  <h3 className="text-lg sm:text-xl font-bold text-[#0a1936]">Message Sent!</h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
                    Your consultation request has been forwarded to our WhatsApp desk. We'll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-3.5 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Service Required</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent bg-white"
                      >
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Destination Country</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent bg-white"
                      >
                        {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Your Message / Goals</label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your trade skills, experience, and what overseas opportunity you are seeking..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0088ff] focus:border-transparent resize-none"
                    />
                  </div>

                  {/* Responsive, modern consultation submit button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full group inline-flex items-center justify-center gap-2 py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-[#0080ff] to-[#005cd6] hover:from-[#0072ee] hover:to-[#004ec2] active:scale-[0.99] text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition-all duration-200 cursor-pointer disabled:opacity-50"
                    >
                      <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.56 20.16 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.79 7.38C8.61 7.38 8.31 7.45 8.06 7.72C7.81 8 7.1 8.66 7.1 10C7.1 11.34 8.08 12.63 8.21 12.81C8.35 12.99 10.13 15.74 12.86 16.92C13.51 17.2 14.02 17.37 14.41 17.5C15.07 17.71 15.67 17.68 16.14 17.61C16.67 17.53 17.76 16.95 17.99 16.31C18.22 15.67 18.22 15.12 18.15 15.01C18.08 14.9 17.89 14.83 17.61 14.69C17.34 14.55 16 13.89 15.75 13.8C15.51 13.71 15.34 13.66 15.16 13.93C14.99 14.2 14.5 14.8 14.35 14.97C14.21 15.14 14.06 15.16 13.78 15.02C13.51 14.88 12.63 14.59 11.59 13.66C10.77 12.93 10.22 12.03 10.06 11.76C9.9 11.48 10.04 11.33 10.18 11.19C10.31 11.07 10.46 10.87 10.6 10.71C10.74 10.55 10.79 10.43 10.88 10.25C10.97 10.07 10.92 9.91 10.85 9.77C10.79 9.63 10.29 8.41 10.08 7.91C9.88 7.42 9.68 7.49 9.52 7.48C9.37 7.47 9.2 7.47 9.02 7.47L8.79 7.38Z"/>
                      </svg>
                      <span className="whitespace-nowrap">{submitting ? 'Connecting...' : 'Send Consultation Request'}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="text-center text-[11px] text-slate-400 mt-2.5">
                      By submitting, you agree that our recruitment team will contact you on WhatsApp. No spam, ever.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Location Card (Reference-inspired layout with consistent website typography & palette) */}
        <div className="mt-12 sm:mt-16 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0088ff] block mb-1">
                FIND OUR LOCATION
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#0a1936] font-heading leading-snug break-words">
                USB Square, 26, RC Puram Rd, Beeramguda
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Ushkebhavi, Hyderabad, Telangana 502032
              </p>
            </div>

            <a
              href={companyInfo.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#030c22] hover:bg-[#0088ff] text-white text-xs sm:text-sm font-bold shadow-md transition-colors shrink-0"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <div className="relative w-full h-[320px] sm:h-[420px] bg-slate-100">
            <iframe
              title="PR Immigration Office Location - USB Square, Beeramguda, Hyderabad"
              src="https://maps.google.com/maps?q=USB%20Square%2C%2026%2C%20RC%20Puram%20Rd%2C%20Ushkebhavi%2C%20Beeramguda%2C%20Hyderabad%2C%20Telangana%20502032&t=&z=17&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
