"use client";

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';

export const InsuranceSection: React.FC = () => {
  const { isRtl } = useLanguage();

  return (
    <section className="py-20 bg-slate-50" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Insurance & Payment Options
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Direct Billing Available for Major UAE Insurance Providers
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            We work with leading national and international insurance networks in Abu Dhabi to make premium healthcare accessible and seamless for our patients.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {clinicData.insurancePartners.map((ins) => (
            <div
              key={ins.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 soft-card-shadow flex flex-col items-center justify-between text-center hover:-translate-y-1 transition duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-teal-700 font-bold flex items-center justify-center mb-4 text-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-800 mb-2">
                {ins.name}
              </h3>
              <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                {ins.badge}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-white rounded-3xl border border-slate-200 max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs sm:text-sm text-slate-600">
            Don't see your insurance provider? Contact our dedicated insurance desk for immediate network verification and pre-approval assistance.
          </p>
          <div className="pt-1">
            <Link
              href="/insurance"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition"
            >
              <span>Check Insurance Coverage</span>
              <ArrowRight className="w-3.5 h-3.5 dir-rtl:rotate-180" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
