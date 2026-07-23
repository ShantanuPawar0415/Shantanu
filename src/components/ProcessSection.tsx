import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-semibold border border-stone-200">
            <span>The 4-Step Website Growth Blueprint</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How We Take Your Website From <span className="font-serif-display italic font-normal text-slate-900">Idea to Revenue Engine</span>
          </h2>
          <p className="text-stone-600 text-base leading-relaxed">
            A structured, zero-stress process engineered to launch your new high-converting website in weeks, not months.
          </p>
        </div>

        {/* Process Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="bg-[#FAF9F6] p-6 rounded-2xl border border-stone-200/80 space-y-4 hover:border-stone-400 transition-all group flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Number Pill */}
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-white font-black text-sm flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Phase {idx + 1}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md inline-block border border-emerald-200/60">
                  {step.tagline}
                </p>

                <p className="text-xs text-stone-600 leading-relaxed pt-1">
                  {step.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-4 border-t border-stone-200/80 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Deliverables:</p>
                {step.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-2 text-xs text-stone-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
