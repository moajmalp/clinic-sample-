"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle, Calendar, ArrowRight, Shield, Award } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export const FeaturedService: React.FC = () => {
  const { isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const benefits = [
    "Experienced multi-specialty medical team",
    "Personalized, evidence-based treatment plans",
    "State-of-the-art diagnostic & therapeutic facilities",
    "Patient-centered approach with zero wait time priority"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Split Screen Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700 aspect-[4/3] bg-slate-800">
              <Image
                src="/images/hero_doctor_patient.jpg"
                alt="Specialized Internal Medicine & Diagnostics Abu Dhabi"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            {/* Overlapping Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-700/80 shadow-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Center of Medical Excellence</h4>
                  <p className="text-slate-400 text-xs">Abu Dhabi Healthcare Standard</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-teal-500/20 text-teal-300 font-mono text-xs rounded-lg border border-teal-500/40 hidden sm:block">
                VIP Care
              </span>
            </div>
          </div>

          {/* Right Column: Copy & Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
              <Shield className="w-3.5 h-3.5 text-teal-400" />
              <span>Specialized Healthcare</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Personalized Treatment From Experienced Specialists
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              We specialize in offering multi-disciplinary consultations where physicians collaborate to design comprehensive care strategies. From rapid diagnostic ultrasounds to targeted therapeutic interventions, we prioritize accuracy, patient comfort, and long-term health outcomes.
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-2">
              {benefits.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-200 font-medium">
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm rounded-2xl shadow-xl hover:shadow-2xl transition flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-4 h-4 text-teal-200" />
                <span>Book Specialist Consultation</span>
                <ArrowRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition dir-rtl:rotate-180" />
              </button>
            </div>
          </div>

        </div>
      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
