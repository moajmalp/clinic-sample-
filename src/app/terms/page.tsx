"use client";

import React from 'react';
import { clinicData } from '@/data/clinicData';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b pb-4">Terms & Conditions of Use</h1>
        <p>
          Welcome to the website of <strong>{clinicData.name}</strong>. By accessing this website or requesting clinic appointments online, you agree to comply with the following terms of use.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">1. Medical Disclaimer</h2>
        <p>
          The content provided on this website is for informational purposes only and does not constitute formal medical diagnosis or emergency advice. In case of a medical emergency, please call 999 or visit the nearest emergency hospital in Abu Dhabi immediately.
        </p>
        <h2 className="text-lg font-bold text-slate-900 pt-2">2. Appointment Rescheduling & Cancellation</h2>
        <p>
          If you need to reschedule or cancel your appointment, please contact our clinic reception at {clinicData.phone} at least 4 hours in advance as a courtesy to other patients.
        </p>
      </div>
    </div>
  );
}
