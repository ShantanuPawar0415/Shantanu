import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, TrendingUp, Zap, Sparkles, Filter } from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudiesProps {
  caseStudies: CaseStudy[];
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenContact: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({
  caseStudies,
  onSelectCaseStudy,
  onOpenContact,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filters = ['All', 'Medical & Health', 'E-commerce', 'Legal & SaaS'];

  const filteredStudies = selectedFilter === 'All'
    ? caseStudies
    : caseStudies.filter((s) => s.industry === selectedFilter);

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-semibold border border-stone-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Proven Results & Business Transformations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Aesthetic Websites Engineered for <span className="font-serif-display italic font-normal text-slate-900">Measurable Growth</span>
            </h2>
            <p className="text-stone-600 text-base leading-relaxed">
              Every website I create combines clean, intentional aesthetics with strict conversion psychology. Browse real client growth cases below.
            </p>
          </div>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedFilter === filter
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Badge Container */}
                <div className="relative h-60 w-full overflow-hidden bg-stone-100">
                  <img
                    src={study.image}
                    alt={study.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Top Industry Tag */}
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {study.industry}
                  </div>

                  {/* Growth Badge Banner */}
                  <div className="absolute bottom-3 right-3 bg-emerald-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{study.badge}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-xs font-semibold text-stone-500 mt-0.5">
                      {study.clientName}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                    {study.solution}
                  </p>

                  {/* Stat Metrics Grid */}
                  <div className="pt-2 grid grid-cols-3 gap-2 text-center bg-stone-50 p-3 rounded-xl border border-stone-200/60">
                    <div>
                      <p className="text-xs font-bold text-emerald-700">{study.results.conversionBoost}</p>
                      <p className="text-[10px] font-medium text-stone-500">Conversions</p>
                    </div>
                    <div className="border-x border-stone-200">
                      <p className="text-xs font-bold text-slate-900">{study.results.loadTime}</p>
                      <p className="text-[10px] font-medium text-stone-500">Speed</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{study.results.revenueGrowth}</p>
                      <p className="text-[10px] font-medium text-stone-500">Revenue</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {study.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-stone-100 text-stone-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectCaseStudy(study)}
                  className="w-full py-3 rounded-xl bg-stone-100 hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>View Full Case Study & Mockup</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Ready to transform your business website?
            </h3>
            <p className="text-xs text-stone-300">
              Get a custom growth blueprint tailored to your industry and goals.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-sm shrink-0"
          >
            Claim Your Free Discovery Call
          </button>
        </div>

      </div>
    </section>
  );
};
