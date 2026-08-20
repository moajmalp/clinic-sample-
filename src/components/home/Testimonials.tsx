"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const { isRtl } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % clinicData.testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + clinicData.testimonials.length) % clinicData.testimonials.length);
  };

  return (
    <section className="py-20 bg-slate-50 overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Patient Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Patients Say
          </h2>
          <p className="text-slate-600 text-base">
            Read real experiences from Abu Dhabi residents and families who trust our clinic.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 soft-card-shadow relative">
            <Quote className="w-12 h-12 text-teal-100 absolute top-6 right-8 dir-rtl:left-8 dir-rtl:right-auto pointer-events-none" />

            <div className="space-y-6">
              {/* Rating Stars */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(clinicData.testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-slate-800 text-lg sm:text-xl font-medium leading-relaxed italic">
                "{clinicData.testimonials[activeIndex].review}"
              </blockquote>

              {/* Author Details */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    {clinicData.testimonials[activeIndex].patientName}
                  </h4>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {clinicData.testimonials[activeIndex].location} • <span className="text-teal-700 font-semibold">{clinicData.testimonials[activeIndex].serviceReceived}</span>
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-full border border-emerald-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified Abu Dhabi Patient</span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-end gap-2 pt-6">
              <button
                onClick={prevTestimonial}
                className="p-2.5 bg-slate-100 hover:bg-teal-600 hover:text-white rounded-full text-slate-700 transition"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 dir-rtl:rotate-180" />
              </button>

              <button
                onClick={nextTestimonial}
                className="p-2.5 bg-slate-100 hover:bg-teal-600 hover:text-white rounded-full text-slate-700 transition"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 dir-rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
