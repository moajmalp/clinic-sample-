"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { CheckCircle2, ShieldCheck, Heart, Sparkles, ArrowRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { isRtl } = useLanguage();

  const highlights = [
    "Board-certified medical specialists",
    "Patient-focused & personalized care plans",
    "Modern diagnostic & surgical facilities",
    "Direct insurance billing with major UAE providers",
    "Convenient online & WhatsApp appointment scheduling",
    "Strict international safety & hygiene standards"
  ];

  return (
    <section className="py-20 bg-slate-50 overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Stack & Trust Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3] bg-slate-200">
              <Image
                src="/images/clinic_reception.jpg"
                alt="Al Reem Medical Center Abu Dhabi Interior"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:right-6 bg-slate-900 text-white p-5 rounded-2xl shadow-xl max-w-xs border border-slate-800 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Your Health. Our Priority.</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Compassionate healthcare for Abu Dhabi families.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Benefits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>About Our Clinic</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Healthcare Designed Around You
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              At <strong className="text-slate-900">{clinicData.name}</strong>, we believe healthcare should be accessible, comforting, and tailored to each patient’s unique life. Located in Abu Dhabi, our center combines state-of-the-art medical equipment with a highly experienced team of international specialists.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed">
              Whether you need routine family check-ups, specialized pediatric care, advanced skin dermatology, or preventive wellness screenings, our patient-first approach guarantees clear guidance and personal support at every step.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition duration-200 shadow-md group"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4 text-teal-300 group-hover:translate-x-1 transition dir-rtl:rotate-180" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
