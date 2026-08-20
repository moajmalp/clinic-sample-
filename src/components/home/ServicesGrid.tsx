"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData, ServiceItem } from '@/data/clinicData';
import { 
  Stethoscope, 
  Users, 
  Baby, 
  Smile, 
  Sparkles, 
  HeartPulse, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Calendar 
} from 'lucide-react';
import { AppointmentModal } from '@/components/ui/AppointmentModal';

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  Users,
  Baby,
  Smile,
  Sparkles,
  HeartPulse,
  Activity,
  ShieldCheck,
};

export const ServicesGrid: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookService = (slug: string) => {
    setSelectedService(slug);
    setIsModalOpen(true);
  };

  return (
    <section id="services" className="py-20 bg-white" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            {t.services.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {clinicData.services.map((service) => {
            const Icon = iconMap[service.iconName] || Stethoscope;

            return (
              <div
                key={service.id}
                className="group relative bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-teal-500/50 soft-card-shadow hover-lift flex flex-col justify-between transition duration-300"
              >
                <div>
                  {/* Category Pill */}
                  <span className="inline-block text-[11px] font-bold text-teal-700 bg-teal-100/60 px-2.5 py-1 rounded-lg mb-4">
                    {service.department}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-teal-600 text-slate-800 group-hover:text-white flex items-center justify-center mb-5 shadow-sm border border-slate-200/60 group-hover:border-teal-600 transition duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-teal-700 transition"
                  >
                    <span>{t.services.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 dir-rtl:rotate-180" />
                  </Link>

                  <button
                    onClick={() => handleBookService(service.slug)}
                    className="p-2 text-teal-600 hover:text-white hover:bg-teal-600 rounded-xl transition"
                    title={t.services.bookService}
                    aria-label={`Book ${service.name}`}
                  >
                    <Calendar className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Services Footer Link */}
        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <span>Explore All Specialized Treatments</span>
            <ArrowRight className="w-4 h-4 text-teal-300 dir-rtl:rotate-180" />
          </Link>
        </div>

      </div>

      <AppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        defaultServiceSlug={selectedService}
      />
    </section>
  );
};
