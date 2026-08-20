import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import '@/app/globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Al Reem International Medical Center | Premium Clinic Abu Dhabi, UAE',
  description: 'Leading private medical clinic in Abu Dhabi offering general medicine, pediatrics, dentistry, dermatology, and executive health check-ups with international doctors.',
  keywords: [
    'Medical clinic Abu Dhabi',
    'Clinic in Abu Dhabi',
    'Doctors Abu Dhabi',
    'Dermatology Abu Dhabi',
    'Pediatrics Abu Dhabi',
    'Healthcare Abu Dhabi',
    'Al Reem Medical Center'
  ],
  openGraph: {
    title: 'Al Reem International Medical Center | Abu Dhabi, UAE',
    description: 'Expert, compassionate private healthcare for families and professionals in Abu Dhabi.',
    url: 'https://alreemclinic.ae',
    siteName: 'Al Reem International Medical Center',
    locale: 'en_AE',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-teal-500 selection:text-white">
        <LanguageProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow">{children}</div>
            <Footer />
            <FloatingActions />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
