"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Calendar, UserCheck, HeartPulse, ShieldCheck, ArrowRight } from 'lucide-react';

export const PatientJourney: React.FC = () => {
  const { isRtl } = useLanguage();

  const steps = [
    {
      step: "01",
      icon: Calendar,
      title: "Book an Appointment",
      desc: "Choose your preferred specialist, date, and time slot via online form, phone, or WhatsApp."
    },
    {
      step: "02",
      icon: UserCheck,
      title: "Meet Your Doctor",
      desc: "Receive thorough consultation, physical evaluation, and precise diagnostic analysis."
    },
    {
      step: "03",
      icon: HeartPulse,
      title: "Personalized Care",
      desc: "Get an evidence-based, customized treatment strategy designed around your lifestyle and health goals."
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: "Ongoing Support",
      desc: "Continue your health journey with dedicated follow-up reviews and wellness monitoring."
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            Patient Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your Healthcare Journey, Made Simple
          </h2>
          <p className="text-slate-400 text-base">
            We ensure a seamless, reassuring experience from your first appointment request to complete recovery.
          </p>
        </div>

        {/* Timeline Desktop & Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-800/90 border border-slate-700/80 p-6 rounded-3xl space-y-4 hover:border-teal-500/60 transition group"
              >
                {/* Step Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-lg border border-teal-500/30 group-hover:bg-teal-600 group-hover:text-white transition">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-2xl font-black text-slate-600 group-hover:text-teal-400 transition">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>

                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                    <ArrowRight className="w-5 h-5 text-slate-600 dir-rtl:rotate-180" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
