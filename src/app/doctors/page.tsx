"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Globe, Calendar, ArrowRight, Award } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export default function DoctorsPage() {
  const { isRtl } = useLanguage();
  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookDoctor = (slug: string) => {
    setSelectedDoctorSlug(slug);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            Medical Faculty
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Meet Our Medical Consultants & Specialists
          </h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Board-certified healthcare leaders offering compassionate, evidence-based medical treatments in Abu Dhabi.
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
                <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 dir-rtl:left-3 dir-rtl:right-auto px-2.5 py-1 bg-slate-900/85 text-white text-[11px] font-bold rounded-lg">
                    {doctor.experienceYears}+ Yrs Exp
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <span className="inline-block text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                    {doctor.specialty}
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                    {doctor.name}
                  </h3>

                  <p className="text-slate-500 text-xs font-medium">
                    {doctor.title}
                  </p>

                  <div className="text-slate-400 text-xs pt-2 border-t border-slate-100 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{doctor.languages.join(' • ')}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition"
                >
                  <span>View Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 dir-rtl:rotate-180" />
                </Link>

                <button
                  onClick={() => handleBookDoctor(doctor.slug)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-teal-300" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDoctorSlug={selectedDoctorSlug}
      />
    </div>
  );
}
