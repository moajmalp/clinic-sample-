"use client";

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinicData';
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck, Cross } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, isRtl } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-lg">
                <Cross className="w-5 h-5 text-white transform rotate-45" />
              </div>
              <div>
                <span className="block font-black text-white text-xl tracking-tight">
                  AL REEM <span className="text-teal-400 font-bold">MEDICAL</span>
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                  Abu Dhabi, UAE
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Licensed Healthcare Center, Abu Dhabi</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-teal-400 transition">{t.nav.home}</Link></li>
              <li><Link href="/about" className="hover:text-teal-400 transition">{t.nav.about}</Link></li>
              <li><Link href="/services" className="hover:text-teal-400 transition">{t.nav.services}</Link></li>
              <li><Link href="/doctors" className="hover:text-teal-400 transition">{t.nav.doctors}</Link></li>
              <li><Link href="/facilities" className="hover:text-teal-400 transition">{t.nav.facilities}</Link></li>
              <li><Link href="/insurance" className="hover:text-teal-400 transition">{t.nav.insurance}</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400 transition">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Col 3: Medical Services */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">{t.footer.ourServices}</h4>
            <ul className="space-y-2.5 text-sm">
              {clinicData.services.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link href={`/services/${svc.slug}`} className="hover:text-teal-400 transition">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Clinic */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">{t.footer.contactUs}</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                <span>{clinicData.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${clinicData.phoneRaw}`} className="hover:text-white transition">{clinicData.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${clinicData.whatsappRaw}`} target="_blank" rel="noreferrer" className="hover:text-white transition">
                  WhatsApp: {clinicData.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${clinicData.email}`} className="hover:text-white transition">{clinicData.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p>{clinicData.workingHours.weekdays}</p>
                  <p>{clinicData.workingHours.weekend}</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition">{t.footer.privacy}</Link>
            <Link href="/terms" className="hover:text-white transition">{t.footer.terms}</Link>
            <Link href="/contact" className="hover:text-white transition">{t.footer.accessibility}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
