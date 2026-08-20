"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData, FacilityItem } from '@/data/clinicData';
import { Maximize2, Sparkles } from 'lucide-react';
import { LightboxModal } from '@/components/ui/LightboxModal';

export default function FacilitiesPage() {
  const { isRtl } = useLanguage();
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            Clinic Infrastructure
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Facilities & Diagnostic Suites
          </h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Built to strict Abu Dhabi healthcare authority standards, providing maximum safety, sterile conditions, and patient comfort.
          </p>
        </div>

        {/* Gallery Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicData.facilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => setSelectedFacility(fac)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <Image
                  src={fac.image}
                  alt={fac.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 right-3 dir-rtl:left-3 dir-rtl:right-auto p-2 bg-slate-900/80 text-white rounded-xl">
                  <Maximize2 className="w-4 h-4 text-teal-300" />
                </div>
              </div>

              <div className="p-6 space-y-2">
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  {fac.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition">
                  {fac.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {fac.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {selectedFacility && (
        <LightboxModal
          isOpen={!!selectedFacility}
          onClose={() => setSelectedFacility(null)}
          imageSrc={selectedFacility.image}
          title={selectedFacility.title}
          description={selectedFacility.description}
        />
      )}
    </div>
  );
}
