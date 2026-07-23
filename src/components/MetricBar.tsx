import React from 'react';
import { Smartphone, MessageSquare, MapPin, Zap } from 'lucide-react';

export const MetricBar: React.FC = () => {
  const metrics = [
    {
      icon: Smartphone,
      value: '100%',
      label: '✔ Mobile Friendly',
      sub: 'Flawless performance on 4G/5G phones',
    },
    {
      icon: MessageSquare,
      value: '1-Click',
      label: '✔ WhatsApp Integration',
      sub: 'Instant lead chat button for buyers',
    },
    {
      icon: MapPin,
      value: 'Local SEO',
      label: '✔ Google Maps',
      sub: 'Optimized location & review link',
    },
    {
      icon: Zap,
      value: '< 0.9s',
      label: 'Ultra Fast Speed',
      sub: 'Google Lighthouse 95+ performance',
    },
  ];

  return (
    <section className="py-10 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex flex-col space-y-1.5 p-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    {item.value}
                  </span>
                </div>
                <p className="text-sm font-bold text-stone-200">{item.label}</p>
                <p className="text-xs text-stone-400 font-normal">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
