import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricBar } from './components/MetricBar';
import { PricingSection } from './components/PricingSection';
import { CaseStudies } from './components/CaseStudies';
import { CaseStudyModal } from './components/CaseStudyModal';
import { GrowthCalculator } from './components/GrowthCalculator';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

import { PortfolioConfig, CaseStudy, AuditResult } from './types';
import { DEFAULT_PORTFOLIO_CONFIG, INITIAL_CASE_STUDIES } from './data/portfolioData';

export default function App() {
  const [config] = useState<PortfolioConfig>(DEFAULT_PORTFOLIO_CONFIG);

  const [caseStudies] = useState<CaseStudy[]>(INITIAL_CASE_STUDIES);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  // Modal states
  const [contactOpen, setContactOpen] = useState(false);

  // Data passed into ContactModal
  const [auditData, setAuditData] = useState<AuditResult | null>(null);
  const [briefData, setBriefData] = useState<any | null>(null);

  // Open contact with audit data
  const handleOpenContactWithAudit = (audit: AuditResult) => {
    setAuditData(audit);
    setBriefData(null);
    setContactOpen(true);
  };

  // Open contact with project estimator brief
  const handleSendBrief = (brief: any) => {
    setBriefData(brief);
    setAuditData(null);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 flex flex-col font-sans selection:bg-slate-900 selection:text-white">
      {/* Sticky Navigation Header */}
      <Navbar
        config={config}
        onOpenContact={() => {
          setAuditData(null);
          setBriefData(null);
          setContactOpen(true);
        }}
        onOpenEstimator={() => {
          const el = document.getElementById('estimator');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Page Layout */}
      <main className="grow">
        {/* Hero Section */}
        <Hero
          config={config}
          onOpenContact={() => {
            setAuditData(null);
            setBriefData(null);
            setContactOpen(true);
          }}
          onOpenEstimator={() => {
            const el = document.getElementById('estimator');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Metric Bar */}
        <MetricBar />

        {/* Pricing (India) - Packages, Add-ons & Maintenance */}
        <PricingSection
          config={config}
          onSelectPlan={(planName, price) => {
            setBriefData({ pageScope: `${planName} Plan (${price})`, estimatedTotal: price, projectGoal: 'Business Website' });
            setAuditData(null);
            setContactOpen(true);
          }}
          onOpenContact={() => {
            setAuditData(null);
            setBriefData(null);
            setContactOpen(true);
          }}
        />

        {/* Case Studies / Portfolio Showcase */}
        <CaseStudies
          caseStudies={caseStudies}
          onSelectCaseStudy={(study) => setSelectedCaseStudy(study)}
          onOpenContact={() => {
            setAuditData(null);
            setBriefData(null);
            setContactOpen(true);
          }}
        />

        {/* Interactive Growth Revenue Calculator */}
        <GrowthCalculator onOpenContactWithAudit={handleOpenContactWithAudit} />

        {/* 4-Step Growth Process */}
        <ProcessSection />

        {/* Interactive Project Scope & Estimator */}
        <ProjectEstimator config={config} onSendBrief={handleSendBrief} />

        {/* Verified Testimonials */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        config={config}
        onOpenContact={() => {
          setAuditData(null);
          setBriefData(null);
          setContactOpen(true);
        }}
      />

      {/* Modals & Drawers */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onOpenContact={() => {
          setSelectedCaseStudy(null);
          setContactOpen(true);
        }}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        config={config}
        auditData={auditData}
        briefData={briefData}
      />
    </div>
  );
}
