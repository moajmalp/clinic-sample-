"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { ShieldCheck, Award, Heart, CheckCircle2, Calendar, ArrowRight, Users, Sparkles } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export default function AboutPage() {
  const { isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 relative overflow-hidden text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            About Our Clinic
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Committed to Healthcare Excellence in Abu Dhabi
          </h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Delivering international standards of patient care, modern diagnostics, and compassionate treatment across the United Arab Emirates.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <Image
              src="/images/clinic_reception.jpg"
              alt="Al Reem Clinic Center Abu Dhabi"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Vision & Mission
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Founded in Abu Dhabi with the objective of providing personalized patient care, <strong>{clinicData.name}</strong> brings together top-tier medical consultants, digital diagnostic technology, and a warm patient environment.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We treat every patient like family, prioritizing preventative wellness, accurate diagnostics, clear communication, and post-consultation support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">International Standard</h4>
                <p className="text-xs text-slate-500">Board-certified doctors from UK, Arab Board, and Europe.</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Patient First</h4>
                <p className="text-xs text-slate-500">Empathetic consultation with zero rushed appointments.</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-7 py-3.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-teal-300" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
