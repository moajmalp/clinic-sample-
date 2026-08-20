"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Calendar, Phone, MessageSquare, ArrowRight, Shield } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export const AppointmentCTA: React.FC = () => {
  const { isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 via-slate-900 to-teal-950 text-white relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/20 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-teal-500/30">
          <Shield className="w-4 h-4 text-teal-400" />
          <span>Patient-Centered Healthcare</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl mx-auto leading-tight">
          Ready to Take the Next Step for Your Health?
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Book a consultation with our experienced medical specialists in Abu Dhabi. Same-day appointments and weekend consultations are available.
        </p>

        {/* Action Buttons Stack */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-base rounded-2xl shadow-xl transition flex items-center justify-center gap-2 group"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition dir-rtl:rotate-180" />
          </button>

          <a
            href={`tel:${clinicData.phoneRaw}`}
            className="w-full sm:w-auto px-7 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-base rounded-2xl border border-slate-700 transition flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5 text-teal-400" />
            <span>Call {clinicData.phone}</span>
          </a>

          <a
            href={`https://wa.me/${clinicData.whatsappRaw}?text=${encodeURIComponent('Hello, I want to book an appointment.')}`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-7 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-2xl transition flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-emerald-200" />
            <span>WhatsApp Us</span>
          </a>
        </div>

      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
