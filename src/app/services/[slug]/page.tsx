"use client";

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { CheckCircle2, Calendar, Phone, ArrowLeft, ShieldCheck } from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { isRtl } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const service = clinicData.services.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  // Find assigned doctors for this department
  const assignedDoctors = clinicData.doctors.filter(
    (doc) => doc.department.toLowerCase().includes(service.department.toLowerCase()) || doc.specialty.toLowerCase().includes(service.name.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-teal-700 transition"
          >
            <ArrowLeft className="w-4 h-4 dir-rtl:rotate-180" />
            <span>Back to All Services</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 space-y-6">
          <span className="inline-block px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-bold rounded-lg border border-teal-500/40 uppercase">
            {service.department} • {service.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {service.name}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {service.fullDesc}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg transition flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book {service.name} Consultation</span>
            </button>
            <a
              href={`tel:${clinicData.phoneRaw}`}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl border border-slate-700 transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-teal-400" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>

        {/* Key Features & Treatment Highlights */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900">
            What We Treat & Diagnostic Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feat, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 text-slate-800 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Assigned Doctors */}
        {assignedDoctors.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Department Specialists
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assignedDoctors.map((doc) => (
                <div key={doc.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                    <Image src={doc.image} alt={doc.name} fill className="object-cover" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-slate-900 text-base">{doc.name}</h3>
                    <p className="text-xs text-teal-700 font-bold">{doc.title}</p>
                    <p className="text-xs text-slate-500">{doc.qualification}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultServiceSlug={service.slug}
      />
    </div>
  );
}
