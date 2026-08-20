"use client";

import React from 'react';
import { clinicData } from '@/data/clinicData';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b pb-4">Privacy Policy & Patient Data Notice</h1>
        <p>
          At <strong>{clinicData.name}</strong>, maintaining patient confidentiality and securing medical information is our utmost priority. This privacy policy outlines how personal and medical information collected via our website is stored and handled in accordance with local United Arab Emirates health data guidelines.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">1. Information We Collect</h2>
        <p>
          When you request an appointment, submit an insurance verification request, or contact our clinic, we may collect your full name, contact number, email address, preferred appointment times, and insurance card information solely for appointment coordination.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">2. Use of Information</h2>
        <p>
          Information provided via this website is used exclusively to schedule medical consultations, send reminder notices, verify insurance eligibility, and provide patient care support.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Data Security</h2>
        <p>
          We employ HTTPS encryption and strict administrative safeguards to protect your personal information against unauthorized access, disclosure, or alteration.
        </p>
      </div>
    </div>
  );
}
