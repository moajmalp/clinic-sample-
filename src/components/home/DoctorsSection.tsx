"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData, DoctorItem } from '@/data/clinicData';
import { Award, Globe, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export const DoctorsSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookDoctor = (slug: string) => {
    setSelectedDoctorSlug(slug);
    setIsModalOpen(true);
  };

  return (
    <section className="py-20 bg-slate-50" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            {t.doctors.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.doctors.title}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {t.doctors.subtitle}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {clinicData.doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 soft-card-shadow hover-lift flex flex-col justify-between transition duration-300 group"
            >
              <div>
                {/* Doctor Photo */}
                <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 dir-rtl:left-3 dir-rtl:right-auto px-2.5 py-1 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold rounded-lg border border-slate-700">
                    {doctor.experienceYears}+ Yrs Exp
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <span className="inline-block text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                    {doctor.specialty}
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                    {doctor.name}
                  </h3>

                  <p className="text-slate-500 text-xs font-medium line-clamp-2">
                    {doctor.title}
                  </p>

                  <div className="text-slate-400 text-xs pt-2 border-t border-slate-100 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{doctor.languages.join(' • ')}</span>
                  </div>
                </div>
              </div>

              {/* Doctor Actions */}
              <div className="p-6 pt-0 space-y-2">
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition"
                >
                  <span>{t.doctors.viewProfile}</span>
                  <ArrowRight className="w-3.5 h-3.5 dir-rtl:rotate-180" />
                </Link>

                <button
                  onClick={() => handleBookDoctor(doctor.slug)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-teal-300" />
                  <span>{t.doctors.bookDoctor}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Doctors Footer Button */}
        <div className="mt-14 text-center">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <span>{t.doctors.viewAll}</span>
            <ArrowRight className="w-4 h-4 text-teal-300 dir-rtl:rotate-180" />
          </Link>
        </div>

      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDoctorSlug={selectedDoctorSlug}
      />
    </section>
  );
};
