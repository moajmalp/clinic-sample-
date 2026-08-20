"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { Calendar, Clock, User, Phone, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AppointmentPage() {
  const { isRtl } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    department: clinicData.services[0].slug,
    doctor: clinicData.doctors[0].slug,
    preferredDate: '',
    preferredTime: '10:00 AM',
    insurance: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestId(`AR-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-16" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-700">
            Dedicated Booking Desk
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Schedule Your Clinic Appointment
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Select your preferred specialist doctor, date, and consultation time slot.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-md">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Appointment Request Submitted!</h2>
              <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                Thank you! Our Abu Dhabi patient coordination team will confirm your time slot via phone call or WhatsApp within 1 hour.
              </p>
              <div className="inline-block bg-slate-50 border border-slate-200 rounded-2xl px-6 py-3 text-slate-700 font-mono text-sm">
                Reference ID: <span className="font-bold text-teal-700">{requestId}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rashid Al Hameli"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Mobile Number (+971) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+971 50 123 4567"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="patient@example.ae"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Medical Service / Specialty</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  >
                    {clinicData.services.map((svc) => (
                      <option key={svc.id} value={svc.slug}>
                        {svc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Preferred Doctor</label>
                  <select
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  >
                    {clinicData.doctors.map((doc) => (
                      <option key={doc.id} value={doc.slug}>
                        {doc.name} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Insurance Provider</label>
                  <select
                    value={formData.insurance}
                    onChange={(e) => setFormData({ ...formData, insurance: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  >
                    <option value="">Self-Pay Consultation</option>
                    {clinicData.insurancePartners.map((ins) => (
                      <option key={ins.id} value={ins.name}>
                        {ins.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Preferred Time Slot</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition"
                  >
                    <option value="09:00 AM">09:00 AM Morning</option>
                    <option value="11:00 AM">11:00 AM Morning</option>
                    <option value="02:00 PM">02:00 PM Afternoon</option>
                    <option value="05:00 PM">05:00 PM Evening</option>
                    <option value="07:30 PM">07:30 PM Night</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Health Concerns / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about any specific symptoms or health requirements..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-600 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-slate-900 hover:bg-teal-700 text-white font-extrabold text-base rounded-xl transition shadow-md"
              >
                Confirm & Request Appointment
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
