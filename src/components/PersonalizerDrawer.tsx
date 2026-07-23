import React, { useState } from 'react';
import { X, Save, RotateCcw, SlidersHorizontal, Check, User, DollarSign, Mail, Phone, MapPin } from 'lucide-react';
import { PortfolioConfig } from '../types';

interface PersonalizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  onSaveConfig: (newConfig: PortfolioConfig) => void;
  onResetDefault: () => void;
}

export const PersonalizerDrawer: React.FC<PersonalizerDrawerProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetDefault,
}) => {
  const [formConfig, setFormConfig] = useState<PortfolioConfig>({ ...config });
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formConfig);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white h-full overflow-y-auto border-l border-stone-200 shadow-2xl flex flex-col justify-between">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="font-bold text-base text-white">Portfolio Personalizer</h3>
              <p className="text-xs text-stone-400">Edit your live website details instantly</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form id="personalizer-form" onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {savedSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Portfolio details saved & updated live!</span>
            </div>
          )}

          {/* Identity Section */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block border-b border-stone-200 pb-1">
              Your Name & Studio Title
            </span>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Your Full Name</label>
              <input
                type="text"
                value={formConfig.developerName}
                onChange={(e) => setFormConfig({ ...formConfig, developerName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Studio / Business Name</label>
              <input
                type="text"
                value={formConfig.businessName}
                onChange={(e) => setFormConfig({ ...formConfig, businessName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Taglines */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block border-b border-stone-200 pb-1">
              Tagline & Elevator Pitch
            </span>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Main Hero Headline</label>
              <textarea
                rows={2}
                value={formConfig.tagline}
                onChange={(e) => setFormConfig({ ...formConfig, tagline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Subtagline / Value Prop</label>
              <textarea
                rows={2}
                value={formConfig.subtagline}
                onChange={(e) => setFormConfig({ ...formConfig, subtagline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block border-b border-stone-200 pb-1">
              Contact & Location
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900">Email</label>
                <input
                  type="email"
                  value={formConfig.email}
                  onChange={(e) => setFormConfig({ ...formConfig, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900">Phone</label>
                <input
                  type="text"
                  value={formConfig.phone}
                  onChange={(e) => setFormConfig({ ...formConfig, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Location</label>
              <input
                type="text"
                value={formConfig.location}
                onChange={(e) => setFormConfig({ ...formConfig, location: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-900">Availability Status Badge</label>
              <select
                value={formConfig.availability}
                onChange={(e) => setFormConfig({ ...formConfig, availability: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
              >
                <option value="2 Slots Left This Month">2 Slots Left This Month</option>
                <option value="Available for Q3/Q4 Projects">Available for Q3/Q4 Projects</option>
                <option value="Fully Booked">Fully Booked</option>
              </select>
            </div>
          </div>

          {/* Pricing Base */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block border-b border-stone-200 pb-1">
              Pricing Base Defaults ($)
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900">Base Project Price ($)</label>
                <input
                  type="number"
                  value={formConfig.baseProjectPrice}
                  onChange={(e) => setFormConfig({ ...formConfig, baseProjectPrice: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-900">Hourly Rate ($)</label>
                <input
                  type="number"
                  value={formConfig.hourlyRate}
                  onChange={(e) => setFormConfig({ ...formConfig, hourlyRate: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-medium focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>
          </div>

        </form>

        {/* Footer Actions */}
        <div className="p-6 bg-stone-50 border-t border-stone-200 sticky bottom-0 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDefault}
            className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-600 text-xs font-bold hover:bg-stone-100 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="submit"
            form="personalizer-form"
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 shadow-sm flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5 text-emerald-400" />
            <span>Save Portfolio</span>
          </button>
        </div>

      </div>
    </div>
  );
};
