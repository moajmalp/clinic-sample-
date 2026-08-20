"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Award, Heart, Shield, Clock, Layers, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { isRtl } = useLanguage();

  const reasons = [
    {
      icon: Award,
      title: "Experienced Medical Team",
      desc: "Qualified international healthcare professionals focused on quality patient outcomes and clinical safety."
    },
    {
      icon: Heart,
      title: "Patient-Centered Care",
      desc: "We take genuine time to listen, evaluate, and tailor treatment strategies specifically around each patient's needs."
    },
    {
      icon: Sparkles,
      title: "Modern Facilities",
      desc: "Comfortable, serene, and state-of-the-art equipped clinical environments located in Abu Dhabi."
    },
    {
      icon: Clock,
      title: "Convenient Appointments",
      desc: "Simple, flexible scheduling via phone, WhatsApp, or online booking with minimal waiting room time."
    },
    {
      icon: Layers,
      title: "Comprehensive Services",
      desc: "Multiple medical specialties, diagnostics, aesthetics, and preventive health screenings under one roof."
    },
    {
      icon: Shield,
      title: "Trusted Healthcare",
      desc: "Operating with strict Abu Dhabi healthcare regulations, high safety protocol, and medical privacy."
    }
  ];

  return (
    <section className="py-20 bg-white" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Why Patients Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Setting the Standard for Premium Care in Abu Dhabi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80 hover:bg-white hover:border-teal-500/50 soft-card-shadow hover-lift transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-teal-600 text-teal-700 group-hover:text-white flex items-center justify-center mb-6 shadow-sm border border-slate-200/80 group-hover:border-teal-600 transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
