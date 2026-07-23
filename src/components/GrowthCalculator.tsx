import React, { useState } from 'react';
import { Calculator, Sparkles, TrendingUp, AlertCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { AuditResult } from '../types';

interface GrowthCalculatorProps {
  onOpenContactWithAudit: (audit: AuditResult) => void;
}

export const GrowthCalculator: React.FC<GrowthCalculatorProps> = ({
  onOpenContactWithAudit,
}) => {
  const [industry, setIndustry] = useState<string>('Local Services');
  const [visitors, setVisitors] = useState<number>(2500);
  const [customerValue, setCustomerValue] = useState<number>(15000);
  const [currentConversion, setCurrentConversion] = useState<number>(1.2);

  // Math calculations
  const projectedConversion = Math.min(4.5, parseFloat((currentConversion * 2.2).toFixed(1)));
  const currentLeads = Math.round(visitors * (currentConversion / 100));
  const projectedLeads = Math.round(visitors * (projectedConversion / 100));
  const newLeads = projectedLeads - currentLeads;

  const currentMonthlyRevenue = currentLeads * customerValue;
  const projectedMonthlyRevenue = projectedLeads * customerValue;
  const additionalMonthlyRevenue = newLeads * customerValue;
  const additionalAnnualRevenue = additionalMonthlyRevenue * 12;

  const currentAudit: AuditResult = {
    industry,
    monthlyVisitors: visitors,
    avgCustomerValue: customerValue,
    estimatedConversionRateCurrent: currentConversion,
    estimatedConversionRateNew: projectedConversion,
    currentMonthlyRevenue,
    projectedMonthlyRevenue,
    additionalMonthlyRevenue,
    score: 62,
    recommendations: [
      {
        title: 'Sub-Second Page Load Optimization',
        category: 'Speed',
        impact: 'Critical',
        description: 'Reducing load time from 3.8s to 0.8s prevents 53% of mobile visitor bounce rate.',
      },
      {
        title: 'Clean High-Contrast CTA Hierarchy',
        category: 'Conversion',
        impact: 'High',
        description: 'Replacing buried contact forms with a sticky 1-tap booking drawer increases leads instantly.',
      },
      {
        title: 'Verified Social Proof & Case Proof Badges',
        category: 'UX/Design',
        impact: 'High',
        description: 'Displaying real patient/client outcome metrics establishes immediate authority in the hero view.',
      },
    ],
  };

  return (
    <section id="roi-calculator" className="py-20 md:py-28 bg-white border-y border-stone-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Business Revenue Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Much Revenue Is Your Current Website <span className="font-serif-display italic font-normal text-emerald-700">Leaving On The Table?</span>
          </h2>
          <p className="text-stone-600 text-base leading-relaxed">
            Adjust the sliders below to calculate the estimated monthly revenue growth when upgrading to an aesthetic, high-converting website.
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-stone-200/80 space-y-6 shadow-2xs">
            
            {/* Industry Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                1. Select Your Business Industry
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Local Services',
                  'Medical & Health',
                  'E-commerce',
                  'Legal & B2B',
                  'Consulting',
                  'Other',
                ].map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setIndustry(ind)}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all ${
                      industry === ind
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Visitors Slider */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-900 uppercase tracking-wider">
                  2. Estimated Monthly Website Visitors
                </span>
                <span className="font-extrabold text-sm text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  {visitors.toLocaleString()} visitors
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="500"
                value={visitors}
                onChange={(e) => setVisitors(Number(e.target.value))}
                className="w-full accent-slate-900 h-2 bg-stone-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-400 font-medium">
                <span>500</span>
                <span>10,000</span>
                <span>25,000+</span>
              </div>
            </div>

            {/* Average Customer Value Slider */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-900 uppercase tracking-wider">
                  3. Average Customer Revenue / Lead Value (₹)
                </span>
                <span className="font-extrabold text-sm text-slate-900 bg-white px-2.5 py-1 rounded-md border border-stone-200">
                  ₹{customerValue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={customerValue}
                onChange={(e) => setCustomerValue(Number(e.target.value))}
                className="w-full accent-slate-900 h-2 bg-stone-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-400 font-medium">
                <span>₹1,000</span>
                <span>₹50,000</span>
                <span>₹1,00,000+</span>
              </div>
            </div>

            {/* Current Estimated Conversion Rate */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-900 uppercase tracking-wider">
                  4. Current Website Conversion Rate (%)
                </span>
                <span className="font-extrabold text-sm text-stone-700 bg-white px-2.5 py-1 rounded-md border border-stone-200">
                  {currentConversion}%
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3.0"
                step="0.1"
                value={currentConversion}
                onChange={(e) => setCurrentConversion(Number(e.target.value))}
                className="w-full accent-slate-900 h-2 bg-stone-200 rounded-lg cursor-pointer"
              />
              <p className="text-[11px] text-stone-500 italic">
                *Average industry standard conversion rate for unoptimized business sites is 1.0% - 1.5%.
              </p>
            </div>

          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>Projected Revenue Impact</span>
              </span>
              <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-stone-300 font-medium">
                Industry: {industry}
              </span>
            </div>

            {/* Main Big Number Impact */}
            <div className="space-y-1">
              <span className="text-xs font-medium text-stone-400">Estimated Additional Annual Revenue:</span>
              <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
                +₹{additionalAnnualRevenue.toLocaleString()} <span className="text-base font-semibold text-stone-300">/ year</span>
              </div>
              <p className="text-xs text-stone-300 pt-1">
                Equal to <strong className="text-white">+₹{additionalMonthlyRevenue.toLocaleString()}</strong> extra in monthly recurring inbound sales.
              </p>
            </div>

            {/* Comparison Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700/80">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-stone-400 font-bold">Current Website</p>
                <p className="text-lg font-extrabold text-stone-300 mt-1">{currentConversion}% Conversion</p>
                <p className="text-xs text-stone-400">~{currentLeads} sales/leads per mo</p>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-bold">Redesigned Website</p>
                <p className="text-lg font-extrabold text-white mt-1">{projectedConversion}% Conversion</p>
                <p className="text-xs text-emerald-300 font-semibold">~{projectedLeads} sales/leads per mo</p>
              </div>
            </div>

            {/* Recommendations Preview */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-300">
                Key Growth Factors Addressed in Redesign:
              </p>
              <div className="space-y-2 text-xs text-stone-300">
                {currentAudit.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white font-semibold">{rec.title}:</strong> {rec.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => onOpenContactWithAudit(currentAudit)}
                className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <span>Claim Free Strategy Call & Custom Blueprint</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-[11px] text-center text-stone-400 mt-2">
                🔒 100% Free • No commitment required • Includes tailored site wireframe ideas
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
