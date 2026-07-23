import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, MessageSquare, PhoneCall } from 'lucide-react';
import { PortfolioConfig } from '../types';
import { Logo } from './Logo';
import shantanuProfileImg from '../assets/images/shantanu_pawar_profile_1784822762058.jpg';

interface FooterProps {
  config: PortfolioConfig;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white p-3 rounded-2xl inline-block shadow-sm">
              <Logo size="lg" showTagline={true} />
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 max-w-sm">
              <img
                src={config.developerImage || shantanuProfileImg}
                alt={config.developerName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/80 shrink-0"
              />
              <div className="text-xs">
                <p className="font-bold text-white">{config.developerName}</p>
                <p className="text-[11px] text-stone-400">{config.businessName} • {config.location}</p>
              </div>
            </div>

            <p className="text-stone-300 text-xs leading-relaxed max-w-sm">
              {config.tagline} Building clean, aesthetic, sub-second websites designed to turn casual traffic into loyal clients.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{config.availability}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Navigation</p>
            <ul className="space-y-2 text-xs font-medium text-stone-300">
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">Case Studies & Work</a>
              </li>
              <li>
                <a href="#roi-calculator" className="hover:text-white transition-colors">Growth Revenue Calculator</a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">4-Step Growth Process</a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors">Project Cost Estimator</a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Direct Contact</p>
            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${config.email}`} className="hover:underline">{config.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${config.phone}`} className="hover:underline">{config.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{config.location}</span>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <a
                href={`tel:${config.phone || '+917218637755'}`}
                className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Shantanu ({config.phone})</span>
              </a>
              <a
                href={`https://wa.me/${config.whatsappNumber || '917218637755'}?text=${encodeURIComponent('Hi Shantanu Pawar, I want to discuss a website for my business.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-xl bg-slate-800 text-white font-semibold text-xs hover:bg-slate-700 transition-all flex items-center justify-center gap-2 border border-slate-700"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to top */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © {new Date().getFullYear()} {config.businessName}. All rights reserved. Clean aesthetic websites built for business growth.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-stone-300 hover:text-white hover:bg-slate-700 transition-all text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
