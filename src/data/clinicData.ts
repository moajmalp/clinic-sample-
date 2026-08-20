export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  department: string;
  category: string;
}

export interface DoctorItem {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialty: string;
  department: string;
  qualification: string;
  experienceYears: number;
  languages: string[];
  bio: string;
  image: string;
  schedule: string;
  availableDays: string[];
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Reception' | 'Consultation' | 'Diagnostics' | 'Treatment' | 'Lounge';
  image: string;
  description: string;
}

export interface InsuranceItem {
  id: string;
  name: string;
  badge: string;
  category: 'Direct Billing' | 'Co-Pay Supported' | 'Pre-Approval Assistance';
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  location: string;
  rating: number;
  date: string;
  serviceReceived: string;
  review: string;
  verifiedPatient: boolean;
}

export interface ClinicConfig {
  name: string;
  tagline: string;
  heroHeading: string;
  heroSubheading: string;
  locationName: string;
  address: string;
  phone: string;
  phoneRaw: string;
  emergencyPhone: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  workingHours: {
    weekdays: string;
    weekend: string;
    emergency: string;
  };
  stats: Array<{ value: string; label: string; subtext: string }>;
  services: ServiceItem[];
  doctors: DoctorItem[];
  facilities: FacilityItem[];
  insurancePartners: InsuranceItem[];
  testimonials: TestimonialItem[];
}

export const clinicData: ClinicConfig = {
  name: "Al Reem International Medical Center",
  tagline: "Trusted Premium Healthcare in Abu Dhabi",
  heroHeading: "Expert Care. Better Health. A Healthier You.",
  heroSubheading: "Providing compassionate, professional, and personalized healthcare for individuals and families across Abu Dhabi.",
  locationName: "Corniche Towers, Al Danah, Abu Dhabi",
  address: "Corniche Road, Tower B, Level 4, Al Danah, Abu Dhabi, United Arab Emirates",
  phone: "+971 2 642 1100",
  phoneRaw: "+97126421100",
  emergencyPhone: "+971 2 600 5555",
  whatsapp: "+971 50 123 4567",
  whatsappRaw: "971501234567",
  email: "care@alreemclinic.ae",
  workingHours: {
    weekdays: "Monday – Saturday: 8:00 AM – 9:00 PM",
    weekend: "Sunday: 10:00 AM – 6:00 PM",
    emergency: "24/7 Urgent Advice Line Available",
  },
  stats: [
    { value: "10+", label: "Years of Excellence", subtext: "Established healthcare trusted in Abu Dhabi" },
    { value: "20+", label: "Medical Specialists", subtext: "Board-certified doctors across departments" },
    { value: "50K+", label: "Patients Served", subtext: "High patient satisfaction & safety rating" },
    { value: "15+", label: "Medical Specialties", subtext: "Comprehensive care under one roof" },
  ],
  services: [
    {
      id: "general-medicine",
      slug: "general-medicine",
      name: "General Medicine",
      iconName: "Stethoscope",
      shortDesc: "Comprehensive diagnosis, preventative health check-ups, and treatment for acute & chronic conditions.",
      fullDesc: "Our General Medicine department provides accessible, expert primary healthcare for patients of all ages. From routine health checks to managing complex chronic illnesses like hypertension and diabetes, our physicians focus on preventive wellness and patient education.",
      features: [
        "Comprehensive health screenings & risk evaluations",
        "Management of chronic medical conditions",
        "Acute illness diagnosis & fever treatment",
        "Routine blood work & laboratory analysis",
        "Prescription management & health counseling"
      ],
      department: "Primary Care",
      category: "Essential Healthcare"
    },
    {
      id: "family-medicine",
      slug: "family-medicine",
      name: "Family Medicine",
      iconName: "Users",
      shortDesc: "Personalized, continuous healthcare tailored for all family members from children to seniors.",
      fullDesc: "Family Medicine offers holistic primary care for the entire family. We establish long-term doctor-patient relationships, emphasizing early disease detection, lifestyle optimization, and continuity of care.",
      features: [
        "Whole-family wellness consultations",
        "Pediatric to geriatric continuity of care",
        "Lifestyle & metabolic health guidance",
        "Immunization & vaccination programs",
        "Executive health check-up packages"
      ],
      department: "Primary Care",
      category: "Essential Healthcare"
    },
    {
      id: "pediatrics",
      slug: "pediatrics",
      name: "Pediatrics & Child Care",
      iconName: "Baby",
      shortDesc: "Compassionate, gentle healthcare for infants, children, and adolescents in a kid-friendly setting.",
      fullDesc: "Dedicated to the health and well-being of young patients. Our pediatricians provide compassionate care ranging from newborn wellness checks to growth monitoring, developmental assessments, and treatment of pediatric illnesses.",
      features: [
        "Newborn & infant development monitoring",
        "Childhood immunization schedules",
        "Pediatric nutrition & growth assessment",
        "Treatment of childhood infections & asthma",
        "Child-friendly examination suites"
      ],
      department: "Pediatrics",
      category: "Specialized Care"
    },
    {
      id: "dentistry",
      slug: "dentistry",
      name: "Modern Dentistry",
      iconName: "Smile",
      shortDesc: "State-of-the-art dental care ranging from preventative cleanings to cosmetic dentistry & implants.",
      fullDesc: "Transforming smiles with painless modern dentistry. Equipped with digital X-rays and gentle laser tech, our dental team provides cosmetic smile makeovers, teeth whitening, clear aligners, restorative fillings, and preventive oral hygiene.",
      features: [
        "Digital dental X-rays & 3D scanning",
        "Pain-free teeth cleaning & stain removal",
        "Cosmetic dentistry & porcelain veneers",
        "Root canal treatment & dental crowns",
        "Invisalign & orthodontics consultation"
      ],
      department: "Dental Care",
      category: "Specialized Care"
    },
    {
      id: "dermatology",
      slug: "dermatology",
      name: "Dermatology & Aesthetics",
      iconName: "Sparkles",
      shortDesc: "Expert clinical dermatological treatments for skin, hair, nail disorders, and medical aesthetics.",
      fullDesc: "Our dermatology suite combines medical dermatological care for eczema, acne, and psoriasis with advanced skin rejuvenation procedures performed by certified dermatologist specialists.",
      features: [
        "Acne & hyperpigmentation treatment",
        "Skin cancer screening & mole checks",
        "Eczema, psoriasis & allergy management",
        "Laser skin therapy & microneedling",
        "Anti-aging & medical facial aesthetics"
      ],
      department: "Dermatology",
      category: "Specialized Care"
    },
    {
      id: "gynecology",
      slug: "gynecology",
      name: "Obstetrics & Gynecology",
      iconName: "HeartPulse",
      shortDesc: "Specialized women's healthcare, prenatal guidance, and routine gynecological wellness exams.",
      fullDesc: "Comprehensive care for women at every stage of life. From routine pap smears and hormonal balance to prenatal care and menopausal support, our gynecologists offer private, empathetic consultations.",
      features: [
        "Routine gynecological exams & Pap smears",
        "Antenatal & prenatal care guidance",
        "Hormonal assessment & PCOS management",
        "Ultrasonography & pelvic evaluation",
        "Menopause wellness & bone density monitoring"
      ],
      department: "Women's Health",
      category: "Specialized Care"
    },
    {
      id: "internal-medicine",
      slug: "internal-medicine",
      name: "Internal Medicine",
      iconName: "Activity",
      shortDesc: "Advanced diagnosis and management of complex multi-system adult medical conditions.",
      fullDesc: "Specialists in internal medicine diagnose complex medical cases requiring multi-system evaluation, including cardiovascular risk factors, kidney function, gastrointestinal issues, and endocrine balance.",
      features: [
        "Comprehensive diagnostic workups",
        "Cardiovascular risk optimization",
        "Thyroid & metabolic disorder management",
        "Gastrointestinal health consultations",
        "Multi-specialty case coordination"
      ],
      department: "Internal Medicine",
      category: "Specialized Care"
    },
    {
      id: "preventive-healthcare",
      slug: "preventive-healthcare",
      name: "Preventive Health Packages",
      iconName: "ShieldCheck",
      shortDesc: "Tailored health screening assessments designed for early detection and optimal longevity.",
      fullDesc: "Proactive care is the foundation of modern longevity. Our comprehensive screening packages include full blood profiles, organ function tests, cardiac risk markers, and personalized physician reports.",
      features: [
        "Executive wellness health screening",
        "Comprehensive lipid & blood sugar panels",
        "Liver & renal function assessments",
        "Vitamin deficiency & allergy testing",
        "Personalized diet & fitness prescription"
      ],
      department: "Wellness & Prevention",
      category: "Essential Healthcare"
    }
  ],
  doctors: [
    {
      id: "dr-ahmed-al-mansoori",
      slug: "dr-ahmed-al-mansoori",
      name: "Dr. Ahmed Al Mansoori",
      title: "Consultant Internal Medicine & Medical Director",
      specialty: "Internal Medicine",
      department: "Internal Medicine",
      qualification: "MD, FRCP (UK), Board Certified Internal Medicine",
      experienceYears: 18,
      languages: ["English", "Arabic"],
      bio: "Dr. Ahmed Al Mansoori brings over 18 years of clinical leadership in Abu Dhabi. He specializes in preventative cardiology, metabolic health management, and complex diagnostic cases.",
      image: "/images/hero_doctor_patient.jpg",
      schedule: "Mon – Thu: 9:00 AM – 4:00 PM",
      availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday"]
    },
    {
      id: "dr-sarah-al-hashimi",
      slug: "dr-sarah-al-hashimi",
      name: "Dr. Sarah Al Hashimi",
      title: "Specialist Consultant Dermatologist",
      specialty: "Dermatology",
      department: "Dermatology",
      qualification: "MBBS, MSc Dermatology (London), Board Certified",
      experienceYears: 12,
      languages: ["English", "Arabic", "French"],
      bio: "Dr. Sarah is an expert in clinical and cosmetic dermatology. She is renowned for her personalized, evidence-based treatment plans for skin conditions and laser therapies.",
      image: "/images/doctor_female.jpg",
      schedule: "Sun – Thu: 10:00 AM – 6:00 PM",
      availableDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"]
    },
    {
      id: "dr-michael-vance",
      slug: "dr-michael-vance",
      name: "Dr. Michael Vance",
      title: "Specialist Family Physician",
      specialty: "Family Medicine",
      department: "Primary Care",
      qualification: "MBChB, MRCGP (UK), Dip. Child Health",
      experienceYears: 15,
      languages: ["English"],
      bio: "Dr. Vance has extensive experience in family medicine, offering holistic health assessments, preventative health management, and chronic disease care for Abu Dhabi families.",
      image: "/images/clinic_reception.jpg",
      schedule: "Mon – Sat: 8:00 AM – 3:00 PM",
      availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    },
    {
      id: "dr-fatima-al-suwaidi",
      slug: "dr-fatima-al-suwaidi",
      name: "Dr. Fatima Al Suwaidi",
      title: "Specialist Pediatrician",
      specialty: "Pediatrics",
      department: "Pediatrics",
      qualification: "MD, Arab Board of Pediatrics, FAAP",
      experienceYears: 10,
      languages: ["English", "Arabic"],
      bio: "Dr. Fatima is passionate about child healthcare, growth monitoring, and preventative pediatric care. She creates a reassuring, comforting environment for young patients.",
      image: "/images/doctor_female.jpg",
      schedule: "Sun – Wed: 9:00 AM – 5:00 PM",
      availableDays: ["Sunday", "Monday", "Tuesday", "Wednesday"]
    }
  ],
  facilities: [
    {
      id: "fac-1",
      title: "Luxury Reception & Patient Lounge",
      category: "Reception",
      image: "/images/clinic_reception.jpg",
      description: "Quiet, comfortable reception lounge designed with natural marble accents and calm lighting for patient comfort."
    },
    {
      id: "fac-2",
      title: "Executive Consultation Suites",
      category: "Consultation",
      image: "/images/hero_doctor_patient.jpg",
      description: "Private, sound-insulated consultation suites with modern diagnostic tools and panoramic views of Abu Dhabi."
    },
    {
      id: "fac-3",
      title: "Advanced Ultrasound & Imaging Room",
      category: "Diagnostics",
      image: "/images/hero_doctor_patient.jpg",
      description: "High-precision 4D ultrasound and digital diagnostic imaging suite for rapid, accurate diagnosis."
    },
    {
      id: "fac-4",
      title: "Cosmetic & Dental Surgery Pod",
      category: "Treatment",
      image: "/images/clinic_reception.jpg",
      description: "Sterile treatment suites equipped with ergonomic patient chairs, digital X-ray equipment, and laser systems."
    }
  ],
  insurancePartners: [
    { id: "ins-1", name: "Daman / Thiqa (National Health Insurance)", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-2", name: "NextCare Health", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-3", name: "Sukoon Insurance (Oman Insurance)", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-4", name: "AXA / GIG Gulf Healthcare", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-5", name: "MetLife Global Health", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-6", name: "Alliance Insurance", badge: "Co-Pay Supported", category: "Co-Pay Supported" },
    { id: "ins-7", name: "MedNet UAE Network", badge: "Direct Billing", category: "Direct Billing" },
    { id: "ins-8", name: "Cigna Healthcare UAE", badge: "Pre-Approval Assistance", category: "Pre-Approval Assistance" }
  ],
  testimonials: [
    {
      id: "test-1",
      patientName: "Rashid Al Shamsi",
      location: "Abu Dhabi Resident",
      rating: 5,
      date: "August 2026",
      serviceReceived: "Internal Medicine & Health Screening",
      review: "The level of care and professionalism at Al Reem Medical Center is unparalleled. Dr. Ahmed took time to explain my health metrics thoroughly. The facility is spotless, modern, and very welcoming.",
      verifiedPatient: true
    },
    {
      id: "test-2",
      patientName: "Elena Rostova",
      location: "Al Reem Island",
      rating: 5,
      date: "July 2026",
      serviceReceived: "Dermatology Consultation",
      review: "Booking an appointment was quick via WhatsApp. Dr. Sarah resolved my skin issue with a tailored treatment plan. Excellent staff, clean ambiance, and seamless insurance processing.",
      verifiedPatient: true
    },
    {
      id: "test-3",
      patientName: "Mohammed K. Al Hameli",
      location: "Al Khalidiya",
      rating: 5,
      date: "August 2026",
      serviceReceived: "Family Medicine & Dental Checkup",
      review: "Brought my family here for routine health checks. The pediatric room is fantastic and put my daughter completely at ease. Truly premium healthcare in Abu Dhabi.",
      verifiedPatient: true
    }
  ]
};
