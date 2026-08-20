"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Award, Users, HeartHandshake, Stethoscope } from 'lucide-react';

export const TrustStats: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const statIcons = [Award, Users, HeartHandshake, Stethoscope];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 divider-x">
          {clinicData.stats.map((stat, idx) => {
            const IconComponent = statIcons[idx % statIcons.length];
            return (
              <div key={idx} className="flex flex-col items-center text-center p-3 group hover:-translate-y-1 transition duration-200">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition duration-200 shadow-sm">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-800 mt-1">
                  {stat.label}
                </div>
                <p className="text-xs text-slate-500 mt-0.5 max-w-[160px]">
                  {stat.subtext}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
