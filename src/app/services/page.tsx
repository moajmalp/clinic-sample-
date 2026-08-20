"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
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
  Search,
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

export default function ServicesPage() {
  const { isRtl } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['All', 'Essential Healthcare', 'Specialized Care'];

  const filteredServices = clinicData.services.filter((svc) => {
    const matchesSearch = svc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          svc.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || svc.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleBook = (slug: string) => {
    setSelectedServiceSlug(slug);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            Medical Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Medical Specialties & Services
          </h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Providing full-spectrum medical treatments in Abu Dhabi with dedicated specialist physicians.
          </p>

          {/* Search & Filter */}
          <div className="pt-6 max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
              <input
                type="text"
                placeholder="Search specialty (e.g. Pediatrics, Dentistry...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
              />
            </div>

            <div className="flex items-center gap-1 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl transition ${
                    selectedCategory === cat
                      ? 'bg-teal-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const Icon = iconMap[service.iconName] || Stethoscope;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 soft-card-shadow hover-lift flex flex-col justify-between transition duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                      {service.department}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{service.category}</span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {service.name}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                        <span className="text-teal-600 font-bold">•</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-teal-700 transition"
                  >
                    <span>View Service Page</span>
                    <ArrowRight className="w-3.5 h-3.5 dir-rtl:rotate-180" />
                  </Link>

                  <button
                    onClick={() => handleBook(service.slug)}
                    className="px-4 py-2 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-teal-300" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultServiceSlug={selectedServiceSlug}
      />
    </div>
  );
}
