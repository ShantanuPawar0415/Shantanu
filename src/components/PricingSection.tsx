import React, { useState } from 'react';
import { Check, MessageSquare, Sparkles, Shield, Wrench, ArrowRight, Zap, MapPin, Smartphone, HelpCircle } from 'lucide-react';
import { PortfolioConfig, IndianPricingPlan, AddOnService, MaintenancePlan } from '../types';
import { INDIAN_PRICING_PLANS, ADDON_SERVICES, MAINTENANCE_PLANS } from '../data/portfolioData';

interface PricingSectionProps {
  config: PortfolioConfig;
  onSelectPlan: (planName: string, price: string) => void;
  onOpenContact: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  config,
  onSelectPlan,
  onOpenContact,
}) => {
  const [activeTab, setActiveTab] = useState<'plans' | 'addons' | 'maintenance'>('plans');
  const whatsappNumber = config.whatsappNumber || '917218637755';

  const handleWhatsAppInquiry = (subject: string) => {
    const text = encodeURIComponent(`Hi ${config.developerName}, I am interested in your ${subject} for my business website.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-stone-50/70 border-t border-b border-stone-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Transparent India Pricing</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Plans & Pricing <span className="text-stone-500 font-normal">(India)</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
            For local businesses, value-based pricing works better than hourly pricing. Get fixed-scope, high-quality websites with zero hidden costs.
          </p>

          {/* Guarantee Highlight */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-semibold text-slate-800 bg-white px-5 py-2.5 rounded-full border border-stone-200 shadow-2xs">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <Check className="w-4 h-4" /> Mobile Friendly
            </span>
            <span className="text-stone-300">•</span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <MessageSquare className="w-4 h-4 text-emerald-600" /> WhatsApp Integration
            </span>
            <span className="text-stone-300">•</span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <MapPin className="w-4 h-4 text-emerald-600" /> Google Maps
            </span>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-stone-200/60 rounded-2xl border border-stone-300/50 shadow-inner max-w-md w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('plans')}
              className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'plans'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-stone-700 hover:text-slate-900'
              }`}
            >
              Website Packages
            </button>
            <button
              onClick={() => setActiveTab('addons')}
              className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'addons'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-stone-700 hover:text-slate-900'
              }`}
            >
              Add-on Services
            </button>
            <button
              onClick={() => setActiveTab('maintenance')}
              className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'maintenance'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-stone-700 hover:text-slate-900'
              }`}
            >
              Maintenance Plans
            </button>
          </div>
        </div>

        {/* TAB 1: WEBSITE PACKAGES */}
        {activeTab === 'plans' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {INDIAN_PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl p-6 border flex flex-col justify-between transition-all duration-200 ${
                  plan.popular
                    ? 'border-slate-900 ring-2 ring-slate-900/10 shadow-lg scale-[1.02] z-10'
                    : 'border-stone-200 hover:border-stone-300 shadow-sm'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  {/* Plan Name & Price */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                      <span className="text-xs font-medium text-stone-500">one-time</span>
                    </div>
                  </div>

                  {/* Best For Tag */}
                  <div className="mb-6 bg-stone-100/80 border border-stone-200 rounded-lg p-2.5 text-xs text-stone-700 font-medium">
                    <span className="font-bold text-slate-900 block mb-0.5">Best For:</span>
                    {plan.bestFor}
                  </div>

                  {/* Top Essential Highlights */}
                  <div className="pt-2 pb-4 border-t border-b border-stone-100 mb-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50/80 px-2.5 py-1 rounded-md">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>✔ Mobile Friendly</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50/80 px-2.5 py-1 rounded-md">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>✔ WhatsApp Integration</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50/80 px-2.5 py-1 rounded-md">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>✔ Google Maps</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 text-xs text-stone-600 mb-6">
                    {plan.features
                      .filter((f) => !f.startsWith('✔'))
                      .map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Card Action Buttons */}
                <div className="space-y-2 pt-4 border-t border-stone-100">
                  <button
                    onClick={() => onSelectPlan(plan.name, plan.price)}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                        : 'bg-stone-100 text-slate-900 hover:bg-stone-200 border border-stone-200'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleWhatsAppInquiry(`${plan.name} Plan (${plan.price})`)}
                    className="w-full py-2 px-3 rounded-lg text-[11px] font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3 h-3 text-emerald-600" />
                    <span>Quick Chat on WhatsApp</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* TAB 2: ADD-ON SERVICES */}
        {activeTab === 'addons' && (
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm">
            <div className="mb-6 pb-4 border-b border-stone-100">
              <h3 className="text-xl font-bold text-slate-900">Add-on Services</h3>
              <p className="text-xs text-stone-500 mt-1">
                Customize your website build with standalone technical and setup services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ADDON_SERVICES.map((addon) => (
                <div
                  key={addon.id}
                  className="p-4 rounded-xl border border-stone-200/80 bg-stone-50/50 hover:bg-white hover:border-stone-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="font-bold text-slate-900 text-sm">{addon.service}</h4>
                      <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60 shrink-0">
                        {addon.price}
                      </span>
                    </div>
                    {addon.description && (
                      <p className="text-xs text-stone-600 leading-relaxed mt-1">
                        {addon.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200/50 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-stone-400">One-time / Add-on</span>
                    <button
                      onClick={() => handleWhatsAppInquiry(`Add-on: ${addon.service}`)}
                      className="text-xs font-bold text-slate-900 hover:text-emerald-700 flex items-center gap-1 transition-colors"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MAINTENANCE PLANS */}
        {activeTab === 'maintenance' && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900">Website Care & Maintenance Plans</h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Keep your business website secure, updated, fast, and monitored 24/7.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MAINTENANCE_PLANS.map((maint) => (
                <div
                  key={maint.id}
                  className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg font-bold text-slate-900">{maint.name}</h4>
                      <span className="p-1.5 rounded-lg bg-stone-100 text-stone-600">
                        <Wrench className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="mb-4">
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{maint.price}</span>
                    </div>

                    <div className="mb-4 text-xs font-medium text-stone-500 bg-stone-50 p-2 rounded-md">
                      {maint.recommendedFor}
                    </div>

                    <ul className="space-y-2.5 text-xs text-stone-600 mb-6">
                      {maint.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleWhatsAppInquiry(`Maintenance Plan: ${maint.name} (${maint.price})`)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Subscribe to {maint.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Project CTA Bar */}
        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Have unique business requirements or need a custom quote?</h3>
            <p className="text-stone-300 text-sm max-w-xl font-normal">
              Get a custom project estimate with customized pages, Google Maps optimization, and instant WhatsApp chat integration.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => handleWhatsAppInquiry('Custom Website Inquiry')}
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </button>

            <button
              onClick={onOpenContact}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-all border border-white/20 flex items-center justify-center gap-2"
            >
              <span>Book Discovery Call</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
