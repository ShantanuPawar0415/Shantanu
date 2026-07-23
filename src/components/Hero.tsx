import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, MessageSquare, MapPin, Smartphone, TrendingUp, MoveHorizontal, PhoneCall } from 'lucide-react';
import { PortfolioConfig } from '../types';
import { Logo } from './Logo';
import caseStudy1Img from '../assets/images/web_case_study_1_1784814502063.jpg';
import shantanuProfileImg from '../assets/images/shantanu_pawar_profile_1784822762058.jpg';

interface HeroProps {
  config: PortfolioConfig;
  onOpenContact: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onOpenContact, onOpenEstimator }) => {
  // Before / After slider state (0 to 100 percentage)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const whatsappNumber = config.whatsappNumber || '917218637755';

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hi ${config.developerName}, I want a clean website for my business with WhatsApp Integration & Google Maps.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-radial-fade overflow-hidden">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Logo Display & Top Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <div className="bg-white px-4 py-2 rounded-2xl border border-stone-200 shadow-sm inline-flex items-center">
                <Logo size="md" showTagline={true} />
              </div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-semibold text-stone-700 tracking-wide uppercase">
                  Aesthetic Web Design & Business Growth
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              I make <span className="font-serif-display italic font-normal text-slate-900">clean, aesthetic</span> websites for businesses to help them grow online.
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {config.subtagline}
            </p>

            {/* Core Feature Badges Requested */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2.5 gap-x-4 text-xs sm:text-sm font-bold">
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-3 py-1.5 rounded-lg shadow-2xs">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span>✔ Mobile Friendly</span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-3 py-1.5 rounded-lg shadow-2xs">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>✔ WhatsApp Integration</span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-3 py-1.5 rounded-lg shadow-2xs">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>✔ Google Maps</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Shantanu Pawar, I want a clean website for my business with WhatsApp Integration & Google Maps.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-600 text-white font-bold text-base hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 group"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`tel:${config.phone || '+917218637755'}`}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900 text-white font-bold text-base hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center gap-2.5 group"
              >
                <PhoneCall className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Book Growth Call</span>
              </a>

              <button
                onClick={onOpenEstimator}
                className="w-full sm:w-auto px-5 py-4 rounded-xl bg-white border border-stone-200 text-slate-800 font-semibold text-base hover:bg-stone-50 hover:border-stone-300 transition-all shadow-2xs flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Pricing Plans</span>
              </button>
            </div>

            {/* Developer Headshot Avatar Card */}
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-4 border-t border-stone-200/60 max-w-md mx-auto lg:mx-0">
              <img
                src={config.developerImage || shantanuProfileImg}
                alt={config.developerName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm ring-2 ring-emerald-500/50"
              />
              <div className="text-left text-xs">
                <p className="font-bold text-slate-900 text-sm">{config.developerName}</p>
                <p className="text-stone-500 font-medium">{config.businessName} • {config.location}</p>
                <div className="flex items-center gap-3 pt-1 text-[11px] font-semibold text-emerald-700">
                  <a href={`tel:${config.phone}`} className="hover:underline flex items-center gap-1">
                    <PhoneCall className="w-3 h-3 text-emerald-600" /> {config.phone}
                  </a>
                  <span>•</span>
                  <a href={`mailto:${config.email}`} className="hover:underline">
                    {config.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Column: Interactive Before/After Transformation Visual */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-md relative">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
                  </div>
                  <span className="text-xs font-semibold text-stone-500 ml-2">Website Transformation</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                  <TrendingUp className="w-3 h-3" />
                  <span>+210% Conversion Lift</span>
                </div>
              </div>

              {/* Before / After Interactive Image Container */}
              <div
                className="relative h-72 sm:h-80 w-full rounded-xl overflow-hidden select-none cursor-ew-resize border border-stone-200"
                onMouseMove={isDragging ? handleSliderMove : undefined}
                onTouchMove={isDragging ? handleSliderMove : undefined}
                onMouseDown={(e) => {
                  setIsDragging(true);
                  handleSliderMove(e);
                }}
                onTouchStart={(e) => {
                  setIsDragging(true);
                  handleSliderMove(e);
                }}
                onMouseUp={() => setIsDragging(false)}
                onTouchEnd={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
              >
                {/* AFTER Image (Clean Aesthetic New Site) - FULL BACKGROUND */}
                <div className="absolute inset-0 bg-slate-900 text-white p-6 flex flex-col justify-between bg-cover bg-center"
                     style={{ backgroundImage: `url(${caseStudy1Img})` }}>
                  <div className="bg-slate-900/80 backdrop-blur-md p-3 rounded-lg border border-white/20 max-w-xs">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-400">AFTER • CLEAN & HIGH CONVERTING</span>
                    <h4 className="text-sm font-bold text-white mt-1">Sleek Aesthetic & Instant Booking</h4>
                    <p className="text-[11px] text-stone-300 mt-0.5">Load time 0.8s • Mobile Optimized</p>
                  </div>
                </div>

                {/* BEFORE Image (Old Cluttered Outdated Site) - CLIPPED LAYER */}
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden bg-stone-200 text-stone-800"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <div className="w-full h-full bg-amber-50/90 p-6 flex flex-col justify-between border-r-2 border-white shadow-xl relative min-w-[300px]">
                    <div className="bg-amber-900/90 backdrop-blur-xs p-3 rounded-lg border border-amber-800 max-w-xs text-white">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-amber-300">BEFORE • OUTDATED & SLOW</span>
                      <h4 className="text-sm font-bold mt-1 text-amber-100">Cluttered Layout & High Drop-off</h4>
                      <p className="text-[11px] text-amber-200/90 mt-0.5">4.8s Load Speed • High Friction</p>
                    </div>
                  </div>
                </div>

                {/* Divider Line & Handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 text-white border-2 border-white shadow-lg flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              </div>

              {/* Slider Instruction */}
              <div className="mt-3 flex items-center justify-between text-xs text-stone-500 px-1">
                <span className="font-semibold text-amber-700">◄ Outdated Old Site</span>
                <span className="text-[11px] font-medium text-stone-400">Drag handle to compare</span>
                <span className="font-semibold text-emerald-700">Clean New Site ►</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
