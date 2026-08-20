"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { X, Calendar, Clock, User, Phone, Mail, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDoctorSlug?: string;
  defaultServiceSlug?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  defaultDoctorSlug,
  defaultServiceSlug
}) => {
  const { t, isRtl } = useLanguage();
  
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    department: defaultServiceSlug || clinicData.services[0].slug,
    doctor: defaultDoctorSlug || clinicData.doctors[0].slug,
    preferredDate: '',
    preferredTime: '10:00 AM',
    insurance: '',
    notes: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [requestId, setRequestId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.mobile.trim() || formData.mobile.length < 8) {
      errs.mobile = "Please provide a valid UAE mobile number (+971 ...)";
    }
    if (!formData.preferredDate) errs.preferredDate = "Please choose a preferred date";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setRequestId(`AR-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1200);
  };

  const resetAndClose = () => {
    setStatus('idle');
    setFormData({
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
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-180 p-6 md:p-8"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 dir-rtl:left-5 dir-rtl:right-auto p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {status === 'success' ? (
          <div className="text-center py-8 px-2 space-y-4">
            <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{t.appointmentModal.successTitle}</h3>
            <p className="text-slate-600 text-sm md:text-base max-w-md mx-auto leading-relaxed">
              {t.appointmentModal.successMsg}
            </p>
            <div className="inline-block bg-slate-50 border border-slate-200 rounded-2xl px-6 py-3 text-slate-700 font-mono text-sm">
              Request ID: <span className="font-bold text-teal-700">{requestId}</span>
            </div>
            <div className="pt-4">
              <button
                onClick={resetAndClose}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition"
              >
                {t.appointmentModal.close}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 border-b border-slate-100 pb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 font-medium text-xs rounded-full mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Abu Dhabi Medical Desk
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {t.appointmentModal.title}
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                {t.appointmentModal.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.fullName} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Abdullah Mansoor"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                    />
                  </div>
                  {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.mobile} *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                    />
                  </div>
                  {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                </div>
              </div>

              {/* Email & Specialty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.email}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
                    <input
                      type="email"
                      placeholder="patient@example.ae"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.department}
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                  >
                    {clinicData.services.map((svc) => (
                      <option key={svc.id} value={svc.slug}>
                        {svc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Doctor & Insurance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.doctor}
                  </label>
                  <select
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                  >
                    {clinicData.doctors.map((doc) => (
                      <option key={doc.id} value={doc.slug}>
                        {doc.name} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.insurance}
                  </label>
                  <select
                    value={formData.insurance}
                    onChange={(e) => setFormData({ ...formData, insurance: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                  >
                    <option value="">Self-Pay / Direct Consultation</option>
                    {clinicData.insurancePartners.map((ins) => (
                      <option key={ins.id} value={ins.name}>
                        {ins.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.date} *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                    />
                  </div>
                  {errors.preferredDate && <p className="text-xs text-rose-600 mt-1">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                    {t.appointmentModal.time}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 dir-rtl:right-3.5 dir-rtl:left-auto" />
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full pl-10 pr-4 dir-rtl:pr-10 dir-rtl:pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition"
                    >
                      <option value="09:00 AM">09:00 AM Morning</option>
                      <option value="11:00 AM">11:00 AM Morning</option>
                      <option value="02:00 PM">02:00 PM Afternoon</option>
                      <option value="05:00 PM">05:00 PM Evening</option>
                      <option value="07:30 PM">07:30 PM Night</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">
                  {t.appointmentModal.notes}
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your health concern or symptoms briefly..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition resize-none"
                />
              </div>

              <div className="bg-slate-50 p-3 rounded-xl flex items-start gap-2 text-xs text-slate-500">
                <AlertCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <p>{t.appointmentModal.disclaimer}</p>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 bg-slate-900 hover:bg-teal-700 text-white font-bold rounded-xl transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-base"
                >
                  {status === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{t.appointmentModal.submitting}</span>
                    </>
                  ) : (
                    t.appointmentModal.submitBtn
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
