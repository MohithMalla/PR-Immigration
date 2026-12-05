import React, { useState } from 'react';
import { X, ArrowRight, Upload, CheckCircle2 } from 'lucide-react';

export default function JobApplicationModal({ isOpen, onClose, targetJob, defaultService }) {
  if (!isOpen) return null;

  const isJobApplication = Boolean(targetJob);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    experience: '',
    notes: '',
    resumeFileName: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, resumeFileName: e.target.files[0].name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert('Please fill in your Full Name and WhatsApp Phone Number.');
      return;
    }

    setSubmitting(true);

    let message = '';
    if (isJobApplication) {
      const jobTitle = targetJob.title || 'Skilled Trade Professional';
      const jobSalary = targetJob.salary || 'As per company standards';
      const jobCountry = targetJob.country || 'UAE';
      const jobOpenings = targetJob.openings || 'Multiple Vacancies';

      message =
`*NEW JOB APPLICATION - PR IMMIGRATION*
━━━━━━━━━━━━━━━━━━━━
• *Role Applied:* ${jobTitle}
• *Location:* ${jobCountry}
• *Salary Bracket:* ${jobSalary}
• *Openings:* ${jobOpenings}
━━━━━━━━━━━━━━━━━━━━
*Candidate Details:*
• *Full Name:* ${formData.fullName}
• *WhatsApp Number:* ${formData.phone}
• *Email:* ${formData.email || 'Not provided'}
• *Experience:* ${formData.experience || '1-3 Years'}
• *Qualifications/Notes:* ${formData.notes || 'Ready for trade test & immediate mobilization'}
${formData.resumeFileName ? `• *Resume Attached:* ${formData.resumeFileName}` : ''}
━━━━━━━━━━━━━━━━━━━━
_Submitted directly via PR Immigration Web Portal_`;
    } else {
      const serviceName = defaultService || 'Overseas Recruitment & Immigration Consultation';
      message =
`*CONSULTATION REQUEST - PR IMMIGRATION*
━━━━━━━━━━━━━━━━━━━━
• *Service Requested:* ${serviceName}
━━━━━━━━━━━━━━━━━━━━
*Client Details:*
• *Full Name:* ${formData.fullName}
• *WhatsApp Number:* ${formData.phone}
• *Email:* ${formData.email || 'Not provided'}
• *Experience / Profile:* ${formData.experience || 'Not specified'}
• *Message / Goals:* ${formData.notes || 'Please contact me regarding this service.'}
${formData.resumeFileName ? `• *Document Attached:* ${formData.resumeFileName}` : ''}
━━━━━━━━━━━━━━━━━━━━
_Submitted directly via PR Immigration Web Portal_`;
    }

    const whatsappUrl = `https://wa.me/919652661237?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      window.open(whatsappUrl, '_blank');
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 400);
  };

  const title = isJobApplication
    ? targetJob.title
    : defaultService || 'Book a Consultation';
  const country = isJobApplication ? targetJob.country || 'UAE' : null;
  const salary = isJobApplication ? targetJob.salary : null;
  const openings = isJobApplication ? targetJob.openings : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      {/* Modal Card — Floating card with guaranteed padding on all 4 sides */}
      <div
        className="relative w-full max-w-[440px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark Navy / Indigo Header - Clean, balanced, and compact */}
        <div className="bg-[#1b143f] text-white px-4 py-3 sm:px-5 sm:py-3.5 relative border-b border-white/10">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 pr-1">
              <div className="text-[10px] font-bold tracking-widest text-[#9d8ff7] uppercase leading-none mb-1">
                {isJobApplication ? 'DIRECT APPLICATION' : 'CONSULTATION REQUEST'}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-white leading-tight break-words">
                  {title}
                </h2>
                {country && (
                  <span className="text-[11px] text-slate-300 shrink-0">
                    • {country}
                  </span>
                )}
                {salary && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                    {salary}
                  </span>
                )}
                {openings && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/10 text-slate-200 border border-white/15 shrink-0">
                    {openings}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 flex items-center justify-center transition-colors text-white shrink-0"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Form Body — Compact & completely visible on all mobile screens */}
        {success ? (
          <div className="p-6 text-center flex flex-col items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-2 animate-bounce" />
            <h3 className="text-base font-bold text-[#0a1936] mb-1">
              {isJobApplication ? 'Application Prepared!' : 'Consultation Prepared!'}
            </h3>
            <p className="text-xs text-slate-500">
              Redirecting to WhatsApp to connect you with our consultancy desk...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-3.5 sm:p-4 space-y-2.5 text-left">
            {/* Row 1: Full Name & WhatsApp Phone (2-column on mobile & desktop) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={isJobApplication ? 'Candidate name' : 'Your full name'}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322775] focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                  WHATSAPP *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322775] focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Row 2: Email Address & Experience (2-column on mobile & desktop) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322775] focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                  EXPERIENCE
                </label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 4 yrs in GCC"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322775] focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Row 3: Candidate Note / Qualifications */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                {isJobApplication ? 'QUALIFICATIONS / TRADE NOTE' : 'MESSAGE / CONSULTATION GOALS'}
              </label>
              <textarea
                name="notes"
                rows="2"
                value={formData.notes}
                onChange={handleChange}
                placeholder={
                  isJobApplication
                    ? 'Key trade skills, certifications, availability...'
                    : 'Share your questions, timeline, or preferred country...'
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#322775] focus:border-transparent transition resize-none leading-snug"
              />
            </div>

            {/* Row 4: Attach Resume / Document */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-0.5">
                {isJobApplication
                  ? 'ATTACH RESUME (PDF / WORD < 500KB)'
                  : 'ATTACH CV / DOCUMENT (OPTIONAL)'}
              </label>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 active:bg-slate-300 border border-slate-300 text-[11px] font-semibold text-slate-700 transition shrink-0">
                  <Upload className="w-3.5 h-3.5 text-slate-600" />
                  <span>Choose File</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-slate-500 truncate">
                  {formData.resumeFileName || 'No file chosen'}
                </span>
              </div>
            </div>

            {/* Row 5: Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#261c56] hover:bg-[#342775] active:bg-[#1b143f] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all whitespace-nowrap"
              >
                <span>
                  {submitting
                    ? 'Connecting...'
                    : isJobApplication
                    ? 'Submit Application'
                    : 'Request Consultation'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
