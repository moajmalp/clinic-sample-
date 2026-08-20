"use client";

import React from 'react';
import { Hero } from '@/components/home/Hero';
import { TrustStats } from '@/components/home/TrustStats';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { FeaturedService } from '@/components/home/FeaturedService';
import { DoctorsSection } from '@/components/home/DoctorsSection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { PatientJourney } from '@/components/home/PatientJourney';
import { InsuranceSection } from '@/components/home/InsuranceSection';
import { FacilitiesGallery } from '@/components/home/FacilitiesGallery';
import { Testimonials } from '@/components/home/Testimonials';
import { AppointmentCTA } from '@/components/home/AppointmentCTA';
import { ContactMapSection } from '@/components/home/ContactMapSection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrustStats />
      <AboutSection />
      <ServicesGrid />
      <FeaturedService />
      <DoctorsSection />
      <WhyChooseUs />
      <PatientJourney />
      <InsuranceSection />
      <FacilitiesGallery />
      <Testimonials />
      <AppointmentCTA />
      <ContactMapSection />
    </main>
  );
}
