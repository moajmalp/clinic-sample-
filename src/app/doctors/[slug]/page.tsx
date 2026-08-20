"use client";

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Award, Globe, Calendar, Clock, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export default function DoctorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const doctor = clinicData.doctors.find((d) => d.slug === slug);
  if (!doctor) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-teal-700 transition"
          >
            <ArrowLeft className="w-4 h-4 dir-rtl:rotate-180" />
            <span>Back to All Doctors</span>
          </Link>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Photo */}
          <div className="lg:col-span-4 relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 bg-teal-50 text-teal-800 text-xs font-bold rounded-lg mb-2">
                {doctor.specialty} Specialist
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                {doctor.name}
              </h1>
              <p className="text-slate-600 font-semibold text-sm mt-1">
                {doctor.title}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Qualifications: <strong className="text-slate-900">{doctor.qualification}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Languages Spoken: <strong className="text-slate-900">{doctor.languages.join(', ')}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Consultation Schedule: <strong className="text-slate-900">{doctor.schedule}</strong></span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-extrabold text-slate-900 text-lg">Biography & Clinical Expertise</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {doctor.bio}
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-3.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-teal-300" />
                <span>Book Appointment with {doctor.name}</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDoctorSlug={doctor.slug}
      />
    </div>
  );
}
