import React, { useState } from 'react';
import { X, Calendar, Clock, Send, CheckCircle2, ShieldCheck, PhoneCall, Sparkles, MessageSquare } from 'lucide-react';
import { PortfolioConfig, AuditResult } from '../types';
import shantanuProfileImg from '../assets/images/shantanu_pawar_profile_1784822762058.jpg';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  auditData?: AuditResult | null;
  briefData?: any | null;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  config,
  auditData,
  briefData,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    projectType: auditData ? `Website Audit for ${auditData.industry}` : briefData ? `Custom Scope (${briefData.projectGoal})` : 'Business Website Development',
    budget: 'Business Plan (₹6,999)',
    preferredDate: 'Today',
    preferredTime: '2:00 PM IST',
    notes: briefData ? `Project Goal: ${briefData.projectGoal}. Scope: ${briefData.pageScope}. Est: ${briefData.estimatedTotal}` : '',
  });

  if (!isOpen) return null;

  const whatsappNumber = config.whatsappNumber || '917218637755';

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hi ${config.developerName}, I am ${formData.name || 'interested'} from ${formData.businessName || 'my business'}. I would like to inquire about ${formData.projectType}.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200 my-8">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Schedule Free Strategy & Growth Call</span>
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Let's Discuss Growing Your Business Online
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {submitted ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Strategy Call Confirmed!
              </h3>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                Thank you <strong className="text-slate-900">{formData.name}</strong>. A calendar invite & discovery blueprint checklist have been sent to <strong className="text-slate-900">{formData.email}</strong>.
              </p>
            </div>

            <div className="bg-[#FAF9F6] p-5 rounded-xl border border-stone-200 text-left space-y-2 max-w-md mx-auto text-xs text-stone-700">
              <div className="flex justify-between font-bold text-slate-900 border-b border-stone-200 pb-2">
                <span>Selected Time:</span>
                <span className="text-emerald-700">{formData.preferredDate} @ {formData.preferredTime}</span>
              </div>
              <p><strong>Business Name:</strong> {formData.businessName || 'N/A'}</p>
              <p><strong>Service Requested:</strong> {formData.projectType}</p>
              {auditData && (
                <p className="text-emerald-800 font-bold pt-1">
                  Est. Revenue Potential: +${auditData.additionalMonthlyRevenue.toLocaleString()}/mo
                </p>
              )}
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 shadow-sm"
            >
              Done & Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* Quick Contact Banner */}
            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={config.developerImage || shantanuProfileImg}
                    alt={config.developerName}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/80 shrink-0"
                  />
                  <div>
                    <p className="text-[11px] text-stone-300 font-medium">Direct Contact with Lead Web Developer</p>
                    <p className="text-base font-bold text-white">{config.developerName} • {config.businessName}</p>
                    <p className="text-[11px] text-emerald-400 font-medium">{config.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${config.phone || '+917218637755'}`}
                    className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Now ({config.phone})</span>
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ${config.developerName}, I want to inquire about a website for my business.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Audit / Brief Banner Notice */}
            {auditData && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <strong>Growth Audit Attached:</strong> Target Industry ({auditData.industry}) with +${auditData.additionalMonthlyRevenue.toLocaleString()}/mo estimated revenue upside.
                </div>
              </div>
            )}

            {briefData && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-slate-700 shrink-0" />
                <div>
                  <strong>Custom Scope Attached:</strong> {briefData.pageScope} • Estimated: ${briefData.estimatedTotal.toLocaleString()}
                </div>
              </div>
            )}

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Business / Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Health Clinic"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@apexclinic.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            {/* Current Website URL */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Current Website URL (If Applicable)
              </label>
              <input
                type="url"
                placeholder="https://www.yourcurrentsite.com"
                value={formData.websiteUrl}
                onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            {/* Project Service & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Primary Service Interest
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  <option>Starter Plan (Single-page website)</option>
                  <option>Business Plan (5-page business website)</option>
                  <option>Premium Plan (8–10 pages + gallery + form)</option>
                  <option>Advanced Plan (Custom, bookings, catalog)</option>
                  <option>Website Maintenance Plan</option>
                  <option>Add-on Technical Setup</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Target Plan / Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  <option>Starter Plan (₹3,999)</option>
                  <option>Business Plan (₹6,999)</option>
                  <option>Premium Plan (₹14,999)</option>
                  <option>Advanced Plan (₹19,999 - ₹29,999)</option>
                  <option>Maintenance Plan (₹499 - ₹1,999/mo)</option>
                </select>
              </div>
            </div>

            {/* Quick WhatsApp Action Banner */}
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-emerald-900 text-center sm:text-left">
                <span className="font-bold block text-sm">Need a fast response?</span>
                Chat directly with {config.developerName} on WhatsApp for instant project details.
              </div>
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>

            {/* Preferred Call Slot */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                Preferred Call Time Slot
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Today', 'Tomorrow', 'In 2 Days'].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredDate: day })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold text-center border transition-all ${
                      formData.preferredDate === day
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-[#FAF9F6] text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['10:00 AM EST', '2:00 PM EST', '4:30 PM EST'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredTime: time })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold text-center border transition-all ${
                      formData.preferredTime === time
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-[#FAF9F6] text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Project Notes or Specific Questions
              </label>
              <textarea
                rows={3}
                placeholder="Tell me briefly about your goals, current pain points, or timeline..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <Send className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                <span>Confirm Call Booking ({formData.preferredDate} @ {formData.preferredTime})</span>
              </button>
              <p className="text-[11px] text-stone-400 text-center mt-2">
                🔒 Direct contact with {config.developerName}. Zero spam guarantee.
              </p>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
