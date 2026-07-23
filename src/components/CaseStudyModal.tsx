import React, { useState } from 'react';
import { X, ExternalLink, Monitor, Smartphone, Tablet, CheckCircle, TrendingUp, Zap, Quote, ArrowRight } from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onOpenContact,
}) => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200 my-8">
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between p-5 bg-stone-50 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              {caseStudy.industry}
            </span>
            <span className="text-xs font-semibold text-stone-500">
              Client: {caseStudy.clientName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Device Switcher */}
            <div className="flex items-center p-1 bg-white border border-stone-200 rounded-lg shadow-2xs">
              <button
                onClick={() => setDevice('desktop')}
                className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
                  device === 'desktop'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-stone-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                onClick={() => setDevice('mobile')}
                className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
                  device === 'mobile'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-stone-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-500 hover:text-slate-900 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          
          {/* Header & Title */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {caseStudy.title}
            </h2>
            <p className="text-stone-600 text-base mt-1 max-w-2xl">
              {caseStudy.challenge}
            </p>
          </div>

          {/* Results Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-600 text-white shadow-2xs">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-emerald-950">{caseStudy.results.conversionBoost}</p>
                <p className="text-xs font-semibold text-emerald-800">Conversion Rate Increase</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-slate-900 text-white shadow-2xs">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900">{caseStudy.results.loadTime}</p>
                <p className="text-xs font-semibold text-stone-600">Page Load Performance</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-100 border border-stone-200/80 flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-stone-900 text-white shadow-2xs">
                <span className="font-extrabold text-xs">$$</span>
              </div>
              <div>
                <p className="text-xl font-extrabold text-stone-900">{caseStudy.results.revenueGrowth}</p>
                <p className="text-xs font-semibold text-stone-600">New Business Lead Impact</p>
              </div>
            </div>
          </div>

          {/* Device Mockup Preview Screen */}
          <div className="bg-stone-100 p-4 sm:p-6 rounded-2xl border border-stone-200 flex justify-center">
            {device === 'desktop' ? (
              <div className="w-full max-w-3xl bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-xl">
                {/* Browser bar */}
                <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-3 py-0.5 rounded-full">
                    https://{caseStudy.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.com
                  </span>
                  <div className="w-12"></div>
                </div>
                {/* Screen image */}
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-[420px]"
                />
              </div>
            ) : (
              <div className="w-full max-w-xs bg-slate-900 p-3 rounded-[32px] shadow-2xl border-4 border-slate-800">
                <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-2"></div>
                <div className="rounded-2xl overflow-hidden border border-slate-800">
                  <img
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover max-h-[460px]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Strategic Breakdown: Challenge vs Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-stone-500">
                The Challenge & Bottlenecks
              </h4>
              <p className="text-sm text-stone-700 leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-800">
                The Growth Solution
              </h4>
              <p className="text-sm text-stone-800 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Key Implemented Features */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-stone-500">
              Key High-Converting Features Built
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {caseStudy.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-stone-700 bg-white p-3 rounded-lg border border-stone-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Quote Card */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 relative overflow-hidden">
            <Quote className="w-10 h-10 text-slate-800 absolute top-4 right-4" />
            <p className="text-base sm:text-lg font-medium text-stone-200 italic relative z-10">
              "{caseStudy.clientQuote}"
            </p>
            <div className="pt-2 flex items-center gap-3">
              <div>
                <p className="font-bold text-sm text-white">{caseStudy.clientAuthor}</p>
                <p className="text-xs text-stone-400">{caseStudy.clientRole} • {caseStudy.title}</p>
              </div>
            </div>
          </div>

          {/* Stack Tech Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-stone-500">Technologies Used:</span>
            {caseStudy.tags.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-md text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200">
                {tag}
              </span>
            ))}
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-5 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-stone-600">
            Want similar results for your business? Let's design a custom growth strategy.
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-700 bg-white border border-stone-200 hover:bg-stone-100"
            >
              Close Preview
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Build A Site Like This</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
