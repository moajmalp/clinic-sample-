"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { ShieldCheck, Calendar, ArrowRight, Award, Users, Activity, Phone } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export const Hero: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 lg:pt-16 lg:pb-28" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left dir-rtl:lg:text-right">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/90 border border-slate-700/80 rounded-full text-xs font-semibold text-teal-300 shadow-inner">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Expert Care. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-teal-400 to-cyan-300">
                Better Health.
              </span> <br />
              A Healthier You.
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subheading}
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start dir-rtl:lg:justify-start gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-extrabold text-base rounded-2xl shadow-xl hover:shadow-2xl transition duration-200 flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-5 h-5 text-teal-200" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition dir-rtl:rotate-180" />
              </button>

              <a
                href="#services"
                className="w-full sm:w-auto px-7 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-base rounded-2xl border border-slate-700 transition flex items-center justify-center gap-2"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Quick Contact Callout */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Appointments Available Today in Abu Dhabi</span>
              </span>
              <a href={`tel:${clinicData.phoneRaw}`} className="hover:text-teal-300 transition font-medium">
                Direct Call: {clinicData.phone}
              </a>
            </div>
          </div>

          {/* Right Image Column with Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl blur-md opacity-30 group-hover:opacity-100 transition duration-1000" />

              {/* Main Visual Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-800 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src="/images/hero_doctor_patient.jpg"
                  alt="Abu Dhabi Clinic Medical Consultation"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge 1: Experienced Specialists */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3 animate-in fade-in duration-500">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold">{t.hero.card1}</h4>
                  <p className="text-slate-400 text-[11px]">Board Certified Doctors</p>
                </div>
              </div>

              {/* Floating Badge 2: Patient-Centered Care */}
              <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3 animate-in fade-in duration-700">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold">{t.hero.card2}</h4>
                  <p className="text-slate-400 text-[11px]">50,000+ Happy Patients</p>
                </div>
              </div>

              {/* Floating Badge 3: Modern Facilities */}
              <div className="hidden sm:flex absolute top-1/2 -right-8 transform -translate-y-1/2 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold">{t.hero.card3}</h4>
                  <p className="text-slate-400 text-[11px]">State-of-the-Art Diagnostics</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
