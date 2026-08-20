"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData, FacilityItem } from '@/data/clinicData';
import { Maximize2, Sparkles, ArrowRight } from 'lucide-react';
import { LightboxModal } from '@/components/ui/LightboxModal';

export const FacilitiesGallery: React.FC = () => {
  const { isRtl } = useLanguage();
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  return (
    <section className="py-20 bg-white" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Our Clinic & Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for Comfort, Precision & Hygiene
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Take a virtual look inside our modern healthcare environment in Abu Dhabi.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicData.facilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => setSelectedFacility(fac)}
              className="group relative rounded-3xl overflow-hidden shadow-md border border-slate-200 aspect-[4/3] bg-slate-100 cursor-pointer hover:shadow-xl transition duration-300"
            >
              <Image
                src={fac.image}
                alt={fac.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-teal-300 bg-slate-900/80 px-2 py-0.5 rounded mb-1">
                  {fac.category}
                </span>
                <h3 className="text-sm font-bold leading-snug text-white group-hover:text-teal-200 transition">
                  {fac.title}
                </h3>
              </div>

              <div className="absolute top-3 right-3 dir-rtl:left-3 dir-rtl:right-auto p-2 bg-slate-900/80 text-white rounded-xl opacity-0 group-hover:opacity-100 transition duration-200">
                <Maximize2 className="w-4 h-4 text-teal-300" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-md transition"
          >
            <span>Explore All Clinic Suites</span>
            <ArrowRight className="w-4 h-4 text-teal-300 dir-rtl:rotate-180" />
          </Link>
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
    </section>
  );
};
