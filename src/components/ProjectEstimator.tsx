import React, { useState } from 'react';
import { Sliders, Sparkles, Check, ArrowRight, ShieldCheck, Clock, MessageSquare, Smartphone, MapPin } from 'lucide-react';
import { FeatureOption, PortfolioConfig } from '../types';

interface ProjectEstimatorProps {
  config: PortfolioConfig;
  onSendBrief: (briefData: any) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  config,
  onSendBrief,
}) => {
  const [projectGoal, setProjectGoal] = useState<string>('Lead Generation');
  const [pageScope, setPageScope] = useState<{ name: string; pages: string; price: number }>({
    name: 'Business Website (5 Pages)',
    pages: 'Home, About, Services, Gallery/Portfolio, Contact Form',
    price: 6999,
  });

  const currency = config.currencySymbol || '₹';

  // Indian Feature Addons
  const estimatorFeatures = [
    { id: 'f-mobile', name: '✔ Mobile Friendly Responsive Design', price: 0, desc: 'Flawless layout across all phone screens' },
    { id: 'f-whatsapp', name: '✔ WhatsApp Chat Integration', price: 500, desc: 'Floating 1-click lead chat button' },
    { id: 'f-maps', name: '✔ Google Maps & Local Business Setup', price: 1500, desc: 'Embed location map & profile sync' },
    { id: 'f-speed', name: 'Sub-Second Speed & Google Lighthouse 95+', price: 1000, desc: 'Compressed images & ultra fast code' },
    { id: 'f-gallery', name: 'Interactive Photo & Project Gallery', price: 1500, desc: 'High-res image showcase with filters' },
    { id: 'f-booking', name: 'Online Booking & Consultation Form', price: 2000, desc: 'Frictionless client appointment booking' },
    { id: 'f-seo', name: 'Local Business SEO Acceleration Package', price: 2500, desc: 'Schema markup, meta tags, and rank setup' },
    { id: 'f-catalog', name: 'E-commerce / Product Catalog Setup', price: 5000, desc: 'Product listings with UPI/Payment gateway' },
  ];

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'f-mobile',
    'f-whatsapp',
    'f-maps',
    'f-speed',
  ]);

  // Page Scope options
  const scopeOptions = [
    {
      name: 'Starter Package (1 Page)',
      pages: 'Single-page high converting landing site',
      price: 3999,
    },
    {
      name: 'Business Website (5 Pages)',
      pages: 'Home, Services, About, Gallery, Contact',
      price: 6999,
    },
    {
      name: 'Premium Suite (8 - 10 Pages)',
      pages: 'Complete multi-page business presence with gallery & inquiry form',
      price: 14999,
    },
    {
      name: 'Advanced Custom / E-commerce',
      pages: 'Custom features, bookings, product catalogs & Razorpay/UPI setup',
      price: 19999,
    },
  ];

  const toggleFeature = (id: string) => {
    if (id === 'f-mobile') return; // core always selected
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const featuresTotalPrice = selectedFeatures.reduce((acc, featId) => {
    const feat = estimatorFeatures.find((f) => f.id === featId);
    return acc + (feat ? feat.price : 0);
  }, 0);

  const estimatedTotal = pageScope.price + featuresTotalPrice;
  const estimatedDays = pageScope.price > 10000 ? '10 - 14 Days' : '5 - 7 Days';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brief = {
      projectGoal,
      pageScope: pageScope.name,
      selectedFeatureNames: selectedFeatures.map(
        (id) => estimatorFeatures.find((f) => f.id === id)?.name
      ),
      estimatedTotal: `${currency}${estimatedTotal.toLocaleString()}`,
      timeline: estimatedDays,
    };
    onSendBrief(brief);
  };

  return (
    <section id="estimator" className="py-20 md:py-28 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200 text-stone-800 text-xs font-semibold border border-stone-300">
            <Sliders className="w-3.5 h-3.5 text-slate-900" />
            <span>Transparent Pricing & Scope Builder</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Build Your Custom Project & <span className="font-serif-display italic font-normal text-slate-900">Estimate Investment</span>
          </h2>
          <p className="text-stone-600 text-base leading-relaxed">
            Configure your website requirements below for an instant estimated timeline and transparent investment calculation.
          </p>
        </div>

        {/* Builder Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Goal */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 space-y-4 shadow-2xs">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                Step 1: Primary Business Goal
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'Lead Generation', desc: 'Book consultations & inquiries' },
                  { title: 'E-commerce Shop', desc: 'Sell physical or digital products' },
                  { title: 'Brand Redesign', desc: 'Modernize outdated look & feel' },
                  { title: 'SaaS / App Landing', desc: 'High conversion for digital platform' },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setProjectGoal(item.title)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      projectGoal === item.title
                        ? 'border-slate-900 bg-stone-50 shadow-2xs'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-sm text-slate-900">{item.title}</p>
                      {projectGoal === item.title && (
                        <div className="w-4 h-4 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">
                          ✓
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Page Scope */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 space-y-4 shadow-2xs">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                Step 2: Page Architecture & Scale
              </span>
              <div className="space-y-3">
                {scopeOptions.map((opt) => (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setPageScope(opt)}
                    className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                      pageScope.name === opt.name
                        ? 'border-slate-900 bg-stone-50 shadow-2xs'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">{opt.name}</p>
                      <p className="text-xs text-stone-500 mt-0.5">{opt.pages}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <span className="text-sm font-extrabold text-slate-900">+{currency}{opt.price.toLocaleString()}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Desired Features */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 space-y-4 shadow-2xs">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                Step 3: High-Converting Add-ons & Features
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {estimatorFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        isChecked
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-2xs'
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <p className="font-bold text-xs text-slate-900">{feat.name}</p>
                          <p className="text-[11px] text-stone-500 leading-tight">
                            {feat.desc}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-emerald-800">
                            {feat.price === 0 ? 'Included' : `+${currency}${feat.price.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Real-Time Price & Brief Summary Card */}
          <div className="lg:col-span-5 sticky top-28 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Estimated Proposal Summary</span>
              </span>
              <span className="text-[11px] bg-slate-800 px-2.5 py-1 rounded-full text-stone-300 font-medium">
                Instant Calculation
              </span>
            </div>

            {/* Price Banner */}
            <div className="space-y-1">
              <span className="text-xs text-stone-400 font-medium">Estimated Project Investment:</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {currency}{estimatedTotal.toLocaleString()}{' '}
                <span className="text-xs text-stone-400 font-normal">INR</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold pt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Estimated Timeline: {estimatedDays}</span>
              </div>
            </div>

            {/* Selected Scope List */}
            <div className="space-y-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 text-xs text-stone-300">
              <div>
                <span className="text-stone-400 block font-bold uppercase tracking-wider text-[10px]">
                  Business Goal:
                </span>
                <span className="font-bold text-white text-sm">{projectGoal}</span>
              </div>

              <div className="border-t border-slate-700 pt-2">
                <span className="text-stone-400 block font-bold uppercase tracking-wider text-[10px]">
                  Page Scope:
                </span>
                <span className="font-semibold text-stone-200">{pageScope.name}</span>
              </div>

              <div className="border-t border-slate-700 pt-2">
                <span className="text-stone-400 block font-bold uppercase tracking-wider text-[10px] mb-1">
                  Selected Features ({selectedFeatures.length}):
                </span>
                <ul className="space-y-1">
                  {selectedFeatures.map((id) => {
                    const f = estimatorFeatures.find((opt) => opt.id === id);
                    return (
                      <li key={id} className="flex items-center gap-1.5 text-stone-200">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{f?.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Guarantees */}
            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>No Hidden Fees • Fixed Price Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>50% Upfront, 50% Upon Successful Launch</span>
              </div>
            </div>

            {/* Submit Brief Action */}
            <form onSubmit={handleSubmit}>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <span>Submit Brief & Request Available Dates</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
