export interface LocaleDictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    doctors: string;
    facilities: string;
    insurance: string;
    contact: string;
    bookAppointment: string;
    callUs: string;
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    ctaPrimary: string;
    ctaSecondary: string;
    card1: string;
    card2: string;
    card3: string;
  };
  trust: {
    expLabel: string;
    docsLabel: string;
    patientsLabel: string;
    servicesLabel: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    viewDetails: string;
    bookService: string;
  };
  doctors: {
    badge: string;
    title: string;
    subtitle: string;
    viewProfile: string;
    bookDoctor: string;
    viewAll: string;
  };
  appointmentModal: {
    title: string;
    subtitle: string;
    fullName: string;
    mobile: string;
    email: string;
    department: string;
    doctor: string;
    date: string;
    time: string;
    insurance: string;
    notes: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successMsg: string;
    close: string;
    disclaimer: string;
  };
  floating: {
    call: string;
    whatsapp: string;
    book: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    ourServices: string;
    contactUs: string;
    rights: string;
    privacy: string;
    terms: string;
    accessibility: string;
  };
}

export const translations: Record<'en' | 'ar', LocaleDictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Our Services",
      doctors: "Doctors",
      facilities: "Facilities",
      insurance: "Insurance",
      contact: "Contact",
      bookAppointment: "Book Appointment",
      callUs: "Call Us",
    },
    hero: {
      badge: "Trusted Healthcare in Abu Dhabi",
      heading: "Expert Care. Better Health. A Healthier You.",
      subheading: "Providing compassionate, professional, and personalized healthcare for individuals and families across Abu Dhabi.",
      ctaPrimary: "Book an Appointment",
      ctaSecondary: "Explore Our Services",
      card1: "Experienced Specialists",
      card2: "Patient-Centered Care",
      card3: "Modern Facilities",
    },
    trust: {
      expLabel: "Years of Experience",
      docsLabel: "Medical Specialists",
      patientsLabel: "Patients Served",
      servicesLabel: "Healthcare Services",
    },
    services: {
      badge: "Our Medical Services",
      title: "Comprehensive Care Tailored to You",
      subtitle: "High-quality healthcare delivered by experienced medical specialists in a modern Abu Dhabi facility.",
      viewDetails: "View Details",
      bookService: "Book Consultation",
    },
    doctors: {
      badge: "Meet Our Doctors",
      title: "Board-Certified Medical Specialists",
      subtitle: "Dedicated medical professionals committed to providing expert, compassionate patient care.",
      viewProfile: "View Profile",
      bookDoctor: "Book Doctor",
      viewAll: "View All Doctors",
    },
    appointmentModal: {
      title: "Book Your Appointment",
      subtitle: "Select your preferred doctor, date and specialty for a seamless consultation in Abu Dhabi.",
      fullName: "Full Name",
      mobile: "Mobile Number (e.g. +971 50 123 4567)",
      email: "Email Address",
      department: "Preferred Department",
      doctor: "Preferred Doctor",
      date: "Preferred Date",
      time: "Preferred Time Slot",
      insurance: "Insurance Provider (Optional)",
      notes: "Additional Notes or Symptoms",
      submitBtn: "Request Appointment",
      submitting: "Processing Request...",
      successTitle: "Appointment Request Received!",
      successMsg: "Thank you! Our patient coordination desk in Abu Dhabi will contact you via phone or WhatsApp within 1 hour to confirm your time slot.",
      close: "Close Window",
      disclaimer: "Your information is handled with strict medical privacy standard and used solely for appointment coordination.",
    },
    floating: {
      call: "Call",
      whatsapp: "WhatsApp",
      book: "Book",
    },
    footer: {
      tagline: "Modern, compassionate private medical healthcare in the heart of Abu Dhabi.",
      quickLinks: "Quick Links",
      ourServices: "Our Services",
      contactUs: "Contact Clinic",
      rights: "© 2026 Al Reem International Medical Center. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      accessibility: "Accessibility",
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عن المركز",
      services: "خدماتنا الطبية",
      doctors: "الأطباء",
      facilities: "المرافق",
      insurance: "التأمين الصحي",
      contact: "اتصل بنا",
      bookAppointment: "احجز موعداً",
      callUs: "اتصل بنا",
    },
    hero: {
      badge: "رعاية صحية موثوقة في أبوظبي",
      heading: "رعاية متخصصة. صحة أفضل. مستقبل أنشط.",
      subheading: "نقدم رعاية صحية شخصية وشاملة بأعلى معايير الجودة العالمية للعائلات والأفراد في أبوظبي.",
      ctaPrimary: "احجز موعداً الآن",
      ctaSecondary: "استكشف خدماتنا",
      card1: "أطباء استشاريون",
      card2: "رعاية مخصصة للمريض",
      card3: "مرافق حديثة ومتطورة",
    },
    trust: {
      expLabel: "سنوات من الخبرة",
      docsLabel: "طبيباً واختصاصياً",
      patientsLabel: "مريض تم خدمتهم",
      servicesLabel: "تخصصاً طبياً",
    },
    services: {
      badge: "خدماتنا الطبية",
      title: "رعاية صحية متكاملة مصممة لأجلك",
      subtitle: "خدمات طبية متميزة يقدمها أطباء استشاريون في مركز حديث في قلب أبوظبي.",
      viewDetails: "عرض التفاصيل",
      bookService: "حجز استشارة",
    },
    doctors: {
      badge: "نخبة الأطباء",
      title: "استشاريون وأخصائيون معتمدون",
      subtitle: "فريق طبي متميز يكرس خبرته لتقديم أفضل رعاية إنسانية وطبية متقدمة.",
      viewProfile: "الملف الشخصي",
      bookDoctor: "حجز موعد",
      viewAll: "عرض كافة الأطباء",
    },
    appointmentModal: {
      title: "احجز موعدك الطبي",
      subtitle: "اختر الطبيب والتخصص والوقت المناسب لحجز استشارتك الطبية بسهولة.",
      fullName: "الاسم الكامل",
      mobile: "رقم الهاتف المحمول (مثال: 4567 123 50 971+)",
      email: "البريد الإلكتروني",
      department: "التخصص المطلوب",
      doctor: "الطبيب المفضل",
      date: "التاريخ المفضّل",
      time: "الوقت المناسب",
      insurance: "شركة التأمين (اختياري)",
      notes: "ملاحظات أو أعراض مراد ذكرها",
      submitBtn: "إرسال طلب الحجز",
      submitting: "جاري معالجة الطلب...",
      successTitle: "تم استقبال طلب الحجز بنجاح!",
      successMsg: "شكراً لك! سيتواصل معك مكتب التنسيق الطبي في أبوظبي خلال ساعة لتأكيد موعدك.",
      close: "إغلاق النافذة",
      disclaimer: "يتم التعامل مع بياناتكم بسرية تامة ووفق أعلى معايير الخصوصية الطبية.",
    },
    floating: {
      call: "اتصل",
      whatsapp: "واتساب",
      book: "احجز",
    },
    footer: {
      tagline: "مركز طبي حديث يجمع بين الرعاية المتخصصة والراحة التامة في أبوظبي.",
      quickLinks: "روابط سريعة",
      ourServices: "خدماتنا الطبية",
      contactUs: "تواصل مع المركز",
      rights: "© 2026 مركز ريم الدولي الطبي. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      accessibility: "إمكانية الوصول",
    }
  }
};
