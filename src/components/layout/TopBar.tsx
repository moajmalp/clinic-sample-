"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { MapPin, Phone, Clock, Globe } from 'lucide-react';

export const TopBar: React.FC = () => {
  const { locale, setLocale, isRtl } = useLanguage();

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 border-b border-slate-800" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
        {/* Left Side: Abu Dhabi Location & Hours */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-300">
          <span className="inline-flex items-center gap-1.5 hover:text-teal-400 transition cursor-default">
            <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span className="truncate">{clinicData.locationName}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 hover:text-teal-400 transition cursor-default">
            <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>{clinicData.workingHours.weekdays}</span>
          </span>
        </div>

        {/* Right Side: Emergency Phone & Language Switcher */}
        <div className="flex items-center gap-5">
          <a
            href={`tel:${clinicData.emergencyPhone}`}
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-teal-300 font-medium transition"
          >
            <Phone className="w-3.5 h-3.5 text-rose-400 animate-pulse shrink-0" />
            <span>Emergency: <strong className="text-white">{clinicData.emergencyPhone}</strong></span>
          </a>

          {/* Language Toggle (EN / AR) */}
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => setLocale('en')}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                locale === 'en'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              } transition`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale('ar')}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                locale === 'ar'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              } transition`}
            >
              عربي (RTL)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
