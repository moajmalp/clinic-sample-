"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { ShieldCheck, CheckCircle2, Phone, Mail, Send } from 'lucide-react';

export default function InsurancePage() {
  const { isRtl } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-14 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            UAE Health Insurance Networks
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Accepted Insurance & Direct Billing
          </h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            We work with leading health insurance providers in Abu Dhabi and across the UAE to simplify direct claims processing.
          </p>
        </div>

        {/* Insurance Partners Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicData.insurancePartners.map((ins) => (
            <div
              key={ins.id}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 font-bold flex items-center justify-center mx-auto text-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-base mb-1">{ins.name}</h3>
                <span className="inline-block text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                  {ins.badge}
                </span>
              </div>
              <p className="text-xs text-slate-500">{ins.category}</p>
            </div>
          ))}
        </div>

        {/* Claim Inquiry Form */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-md max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center">
            Insurance Coverage & Approval Inquiry
          </h2>
          <p className="text-slate-600 text-sm text-center">
            Send your insurance details to our Abu Dhabi billing desk for instant network verification.
          </p>

          {submitted ? (
            <div className="p-4 bg-teal-50 text-teal-800 rounded-2xl text-center font-bold text-sm">
              Thank you! Our insurance desk will review your details and contact you shortly.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Patient Full Name"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (+971)"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Insurance Provider Name"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600"
                />
                <input
                  type="text"
                  placeholder="Insurance Card / Policy Number"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600"
                />
              </div>

              <textarea
                rows={3}
                placeholder="Which medical service or specialist appointment do you plan to visit?"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 resize-none"
              />

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-teal-700 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Coverage Verification Request</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
