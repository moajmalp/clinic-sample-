"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export const FloatingActions: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div 
        className="fixed bottom-0 inset-x-0 z-30 sm:bottom-6 sm:right-6 sm:inset-x-auto p-3 sm:p-0 bg-white/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border-t border-slate-200 sm:border-none shadow-2xl sm:shadow-none"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="max-w-md mx-auto flex items-center justify-between sm:justify-end gap-2">
          {/* Phone Call Button */}
          <a
            href={`tel:${clinicData.phoneRaw}`}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-xl transition"
            aria-label="Call clinic"
          >
            <Phone className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{t.floating.call}</span>
          </a>

          {/* WhatsApp Direct Chat */}
          <a
            href={`https://wa.me/${clinicData.whatsappRaw}?text=${encodeURIComponent('Hello Al Reem Medical Center, I would like to inquire about an appointment.')}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-xl transition"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 text-emerald-200 shrink-0" />
            <span>{t.floating.whatsapp}</span>
          </a>

          {/* Appointment Trigger */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-3 sm:py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <Calendar className="w-4 h-4 text-teal-200 shrink-0" />
            <span>{t.floating.book}</span>
          </button>
        </div>
      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
