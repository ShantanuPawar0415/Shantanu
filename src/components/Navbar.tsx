import React, { useState, useEffect } from 'react';
import { Sparkles, PhoneCall, MessageSquare, Phone, Menu, X } from 'lucide-react';
import { PortfolioConfig } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  config: PortfolioConfig;
  onOpenContact: () => void;
  onOpenEstimator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  onOpenContact,
  onOpenEstimator,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/80 py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a
            href="#"
            className="group flex items-center focus:outline-none"
          >
            <Logo size="md" showTagline={false} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a
              href="#pricing"
              className="hover:text-slate-900 transition-colors py-1 font-bold text-slate-900 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pricing (India)</span>
            </a>
            <a
              href="#case-studies"
              className="hover:text-slate-900 transition-colors py-1"
            >
              Case Studies
            </a>
            <a
              href="#roi-calculator"
              className="hover:text-slate-900 transition-colors py-1"
            >
              Growth Calculator
            </a>
            <a
              href="#process"
              className="hover:text-slate-900 transition-colors py-1"
            >
              Growth Process
            </a>
            <a
              href="#estimator"
              className="hover:text-slate-900 transition-colors py-1"
            >
              Scope Estimator
            </a>
            <a
              href="#faqs"
              className="hover:text-slate-900 transition-colors py-1"
            >
              FAQs
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            {/* WhatsApp Chat Button */}
            <a
              href={`https://wa.me/${config.whatsappNumber || '917218637755'}?text=${encodeURIComponent('Hi Shantanu Pawar, I want to discuss a website for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all shadow-2xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Chat</span>
            </a>

            {/* Direct Book Growth Call (Calling App) Button */}
            <a
              href={`tel:${config.phone || '+917218637755'}`}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-sm hover:shadow-md"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Book Growth Call</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={`tel:${config.phone || '+917218637755'}`}
              className="p-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-stone-200 text-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white/95 backdrop-blur-lg border-b border-stone-200 px-4 pt-4 pb-6 mt-3 space-y-4 shadow-lg animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>{config.availability} • {config.developerName}</span>
            </div>
          </div>
          <nav className="flex flex-col gap-3 font-medium text-stone-700 text-base">
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 font-bold text-slate-900 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Pricing & Plans (India)</span>
            </a>
            <a
              href="#case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-slate-900"
            >
              Case Studies
            </a>
            <a
              href="#roi-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-slate-900"
            >
              Growth Calculator
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-slate-900"
            >
              Growth Process
            </a>
            <a
              href="#estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-slate-900"
            >
              Project Estimator
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-slate-900"
            >
              FAQs
            </a>
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${config.phone || '+917218637755'}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm shadow-sm"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call Shantanu (+91 7218637755)</span>
            </a>
            <a
              href={`https://wa.me/${config.whatsappNumber || '917218637755'}?text=${encodeURIComponent('Hi Shantanu Pawar, I want to discuss a website for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-2.5 rounded-xl bg-stone-100 text-stone-800 font-medium text-sm hover:bg-stone-200"
            >
              Schedule Meeting
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
