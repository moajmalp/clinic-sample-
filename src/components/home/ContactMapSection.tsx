"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2, Navigation } from 'lucide-react';

export const ContactMapSection: React.FC = () => {
  const { isRtl } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="py-20 bg-white" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Visit & Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Conveniently Located in Abu Dhabi
          </h2>
          <p className="text-slate-600 text-base">
            Reach out to our patient coordination team for appointments, inquiries, or directions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80 space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
                Clinic Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Address</h4>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">{clinicData.address}</p>
                    <a
                      href="https://maps.google.com/?q=Abu+Dhabi+Corniche"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800 mt-2"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions on Google Maps</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Phone</h4>
                    <a href={`tel:${clinicData.phoneRaw}`} className="text-sm font-semibold text-slate-800 hover:text-teal-700 block mt-0.5">
                      {clinicData.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">WhatsApp</h4>
                    <a href={`https://wa.me/${clinicData.whatsappRaw}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-800 hover:text-emerald-700 block mt-0.5">
                      {clinicData.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Email</h4>
                    <a href={`mailto:${clinicData.email}`} className="text-sm font-semibold text-slate-800 hover:text-teal-700 block mt-0.5">
                      {clinicData.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Working Hours</h4>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">{clinicData.workingHours.weekdays}</p>
                    <p className="text-xs text-slate-500">{clinicData.workingHours.weekend}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Map Visualizer & Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Map Frame */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md aspect-[16/9] relative bg-slate-100">
              <iframe
                title="Al Reem Medical Center Location Abu Dhabi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14519.86603417757!2d54.364375!3d24.492576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e6616089d0b67%3A0xb35a09282361b241!2sCorniche%20Rd%20-%20Abu%20Dhabi%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Quick General Inquiry Form */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80">
              <h3 className="text-lg font-extrabold text-slate-900 mb-4">Send Us a Direct Message</h3>

              {submitted ? (
                <div className="p-4 bg-teal-50 text-teal-800 rounded-2xl flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span>Thank you! Your message has been sent. We will reply shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-teal-600 transition"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number (+971)"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-teal-600 transition"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="How can our Abu Dhabi medical team help you?"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-teal-600 transition resize-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
