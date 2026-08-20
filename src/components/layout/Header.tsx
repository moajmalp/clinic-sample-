"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { TopBar } from './TopBar';
import { AppointmentModal } from '@/components/ui/AppointmentModal';
import { Phone, Calendar, Menu, X, Cross, Shield } from 'lucide-react';
import { clinicData } from '@/data/clinicData';

export const Header: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.services, href: '/services' },
    { name: t.nav.doctors, href: '/doctors' },
    { name: t.nav.facilities, href: '/facilities' },
    { name: t.nav.insurance, href: '/insurance' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <>
      <TopBar />
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-sm py-3 border-b border-slate-200/80'
            : 'bg-white py-4 border-b border-slate-100'
        }`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Clinic Brand / Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-teal-700 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition">
              <Cross className="w-5 h-5 text-teal-300 transform rotate-45" />
            </div>
            <div>
              <span className="block font-black text-slate-900 text-lg md:text-xl tracking-tight leading-tight group-hover:text-teal-700 transition">
                AL REEM <span className="text-teal-600 font-bold">MEDICAL</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Abu Dhabi, UAE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-xl transition ${
                    isActive
                      ? 'text-teal-700 bg-teal-50/80 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${clinicData.phoneRaw}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-teal-700 bg-slate-100 hover:bg-teal-50 rounded-xl transition border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-teal-600" />
              <span>{clinicData.phone}</span>
            </a>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition duration-200"
            >
              <Calendar className="w-3.5 h-3.5 text-teal-300" />
              <span>{t.nav.bookAppointment}</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 bg-teal-600 text-white text-xs font-bold rounded-lg sm:hidden"
            >
              {t.nav.bookAppointment}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Over Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[110px] bg-white border-b border-slate-200 shadow-2xl p-6 z-40 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-xl transition ${
                    pathname === link.href
                      ? 'bg-teal-50 text-teal-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href={`tel:${clinicData.phoneRaw}`}
                  className="w-full text-center py-3 bg-slate-100 text-slate-800 font-semibold rounded-xl text-sm"
                >
                  📞 {t.nav.callUs}: {clinicData.phone}
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl text-sm shadow-md"
                >
                  📅 {t.nav.bookAppointment}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
