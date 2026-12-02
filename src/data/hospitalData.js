/**
 * Official Hospital Data Source & Registry
 * Sri Padmapriya Hospital Pvt. Ltd. — Adyar, Chennai
 * 
 * Strict Verification & Accuracy Rules Applied:
 * All records strictly differentiate verified facts from provisional/pending-confirmation items.
 * Personal doctor contact details (personal phone/email) withheld from public display.
 */

export const hospitalInfo = {
  name: "Sri Padmapriya Hospital Pvt. Ltd.",
  brandShort: "Sri Padmapriya Hospital",
  tagline: "Compassionate Care. Trusted Expertise. Better Health.",
  subTagline: "Comprehensive specialist consultations and patient-focused care for you and your family.",
  establishedYear: 2001,
  address: {
    line1: "1st Avenue, Indira Nagar",
    area: "Adyar",
    landmark: "Near Adyar Depot & Post Office",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    pincode: "600020",
    full: "1st Avenue, Indira Nagar, Adyar, Chennai, Tamil Nadu, India.",
    googleMapsUrl: "https://www.google.com/maps/place/Sri+Padmapriya+Hospital/@12.9996252,80.2536985,17z/",
  },
  contact: {
    emergencyContact: "+91 63819 07621",
    emergencyNumberRaw: "6381907621",
    enquiryMobile: "+91 63819 07621",
    enquiryMobileRaw: "6381907621",
    receptionLandline: "044-24420091",
    primaryLandline: "044-24420091",
    secondaryLandline: "044-24450878",
    additionalLandlines: ["044-24450878"],
    landlines: ["044-24420091", "044-24450878"],
    email: "info@sripadmapriyahospital.com",
    instagram: {
      handle: "@sripadmapriyahospitaladyar",
      url: "https://www.instagram.com/sripadmapriyahospitaladyar/"
    }
  },
  hours: {
    hospitalReception: "Open Daily (Administrative & Outpatient Reception)",
    emergencyServices: "24/7 Emergency & Operation Theatre Support",
    operationTheatre: "24/7 Operations & Surgical Emergency Coverage",
    opdConsultations: "9:00 AM – 8:00 PM (By Appointment & Specialist Schedule)",
    pharmacy: "Open Daily (Hospital Dispensary)",
    diagnostics: "7:30 AM – 7:30 PM (Lab & Imaging Services)"
  },
  vision: {
    english: "Transforming lives through compassionate, innovative and outstanding healthcare services to our patients.",
    tamil: "இரக்கமுள்ள, புதுமையான மற்றும் சிறந்த சுகாதார சேவைகள் மூலம் எங்கள் நோயாளிகளின் வாழ்க்கையை மாற்றுதல்."
  },
  mission: {
    english: "To deliver comprehensive, compassionate care improving health outcomes and enriching the lives of our patients.",
    tamil: "விரிவான, இரக்கமுள்ள கவனிப்பை வழங்குதல், சுகாதார விளைவுகளை மேம்படுத்துதல் மற்றும் எங்கள் நோயாளிகளின் வாழ்க்கையை வளப்படுத்துதல்."
  },
  leadership: {
    foundersNote: "Welcome to Padmapriya Hospital, Adyar",
    legacy: "A Legacy of Care, A New Era of Excellence",
    history: "For over 25 years, Padmapriya Hospital has been a trusted name in healthcare, located in the prime heart of Adyar, Chennai. Situated at 1st Avenue, Indira Nagar, we have been serving generations of families with compassion and clinical excellence.",
    newManagement: "Now, under new management, we have renewed our commitment to providing comprehensive, affordable, and advanced medical care.",
    leaders: [
      {
        name: "Dr. K. Kanmani Ganesh",
        role: "Senior Gynaecologist & Chief Consultant",
        specialty: "Obstetrics, Gynaecology & Infertility"
      },
      {
        name: "Dr. G. Gokulakrishnan",
        role: "Critical Care Consultant",
        specialty: "Critical Care & Emergency Medicine"
      },
      {
        name: "Dr. Ishwarya Muralidharan",
        role: "Director – Sri Padmapriya Hospital",
        specialty: "Family Healthcare Consultant | Nutrition & Diet Counselling"
      }
    ],
    missionSummary: "Bringing together expertise in women's health and critical care to deliver comprehensive, compassionate, and advanced medical care to our community."
  },
  emergencyCasualty: {
    serviceName: "24/7 Emergency & Casualty Services",
    helpline: "+91 63819 07621",
    helplineRaw: "6381907621",
    landlines: ["044-24420091", "044-24450878"],
    availability: "24 Hours a Day, 7 Days a Week, 365 Days a Year",
    description: "Round-the-clock emergency room, acute casualty triage, initial medical stabilization, and surgical critical care coverage."
  },
  trustPoints: [
    {
      id: "consultations",
      title: "Specialist Consultations",
      description: "Consult with experienced specialists across multiple disciplines.",
      icon: "Users"
    },
    {
      id: "patient-care",
      title: "Patient-focused Care",
      description: "Compassionate, personalized care for you and your family.",
      icon: "Heart"
    },
    {
      id: "location",
      title: "Convenient Adyar Location",
      description: "Easily accessible from across Chennai.",
      icon: "MapPin"
    }
  ]
};

/**
 * Standardized Doctor Specialty Categories for Filtering
 */
export const doctorCategories = [
  "All",
  "Obstetrics & Gynaecology",
  "Medical Gastroenterology",
  "Urology",
  "Rheumatology",
  "Nutrition & Diet Counselling",
  "Orthopaedics & Joint Care",
  "General Medicine",
  "Diabetology & General Medicine",
  "Dermatology",
  "Pulmonology & Chest Medicine",
  "General & Laparoscopic Surgery",
  "Surgical Oncology",
  "Vascular Surgery",
  "Neurosurgery",
  "Critical Care",
  "ENT, Head & Neck",
  "Neurology",
  "Plastic & Cosmetic Surgery"
];

/**
 * Doctor Directory
 * Clean white-background portraits in 4:5 aspect ratio.
 */
export const doctorsData = [
  {
    id: "dr-k-kanmani-ganesh",
    slug: "dr-k-kanmani-ganesh",
    name: "Dr. K. Kanmani Ganesh",
    title: "Senior Gynaecologist | Fertility Specialist | Laparoscopic Surgeon",
    hospitalDesignation: "Chief Consultant – Sri PadmaPriya Hospital, Adyar",
    qualifications: "M.D. (Obstetrics & Gynaecology), DGO",
    speciality: "Obstetrics & Gynaecology, Fertility Care & Laparoscopy",
    category: "Obstetrics & Gynaecology",
    photo: "/images/doctors_clean/dr_k_kanmani_ganesh_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "₹700",
    isFeeVerified: false,
    schedule: "4:00 PM – 7:00 PM, Monday to Saturday",
    isScheduleVerified: true,
    availabilityType: "Evening OPD (4:00 PM – 7:00 PM, Mon – Sat)",
    experienceSummary: "Senior Gynaecologist, Fertility Specialist and Laparoscopic Surgeon with over 24 years of clinical and surgical expertise. Chief Consultant at Sri Padmapriya Hospital, Adyar, leading women's healthcare, high-risk obstetrics, and minimally invasive laparoscopic surgery.",
    specialInterests: [
      "High-Risk Obstetrics & Safe Deliveries (Normal & C-Section)",
      "Infertility & Fertility Care – Evaluation, IUI, Counselling",
      "Laparoscopic Surgeries (Key-hole) – Hysterectomy, Ovarian Cysts",
      "Open Gynaecological Surgeries",
      "Ultrasound & Colposcopy"
    ],
    qualificationsList: [
      "M.D. (Obstetrics & Gynaecology)",
      "DGO – Diploma in Gynaecology & Obstetrics"
    ],
    specialTraining: [
      "Operative Hystero-Laparoscopy",
      "Colposcopy"
    ],
    teachingExperience: [
      "Undergraduate Teaching: 24 Years",
      "Postgraduate Teaching: 19 Years",
      "Undergraduate Examiner: 16 Years",
      "Faculty for UG / PG Training Programs"
    ],
    academicResearch: [
      "Published Papers in International Journal of Reproduction, Contraception, Obstetrics & Gynaecology",
      "Active Faculty for Academic Conferences and Workshops"
    ],
    memberships: [
      "FOGSI – Federation of Obstetric and Gynaecological Societies of India",
      "SOVSI – Society of Vaginal Surgeons of India"
    ],
    awards: [
      "Best Doctor Award – From District Collector"
    ],
    rosterApproved: true,
    verificationNotes: "Chief Consultant. Consultation timing 4:00 PM to 7:00 PM (Monday to Saturday). 24/7 Casualty & emergency surgical coverage."
  },
  {
    id: "dr-g-gokulakrishnan",
    slug: "dr-g-gokulakrishnan",
    name: "Dr. G. Gokulakrishnan",
    title: "Lead Consultant Critical Care & Anaesthesiology",
    qualifications: "MD (Anaes), DrNB (Critical Care)",
    speciality: "Critical Care Medicine & Intensive Care",
    category: "Critical Care",
    photo: "/images/doctors_clean/dr_g_gokulakrishnan_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "Hospital Inpatient / ICU Billing",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Critical Care",
    experienceSummary: "Specialist Critical Care Intensivist heading medical and surgical intensive care, acute respiratory distress management, hemodynamic monitoring, organ support, and post-operative critical patient stabilization.",
    specialInterests: [
      "Medical & Surgical Intensive Care Management",
      "Invasive Hemodynamic Monitoring & Echocardiography in ICU",
      "Acute Respiratory Distress Syndrome (ARDS) & Mechanical Ventilation",
      "Sepsis Management & Multiorgan Failure Support",
      "Emergency Trauma Resuscitation & Acute Care"
    ],
    rosterApproved: true,
    verificationNotes: "Dr. G. Gokulakrishnan MD (Anaes), DrNB (Critical Care). Lead Consultant Critical Care."
  },
  {
    id: "dr-ishwarya-muralidharan",
    slug: "dr-ishwarya-muralidharan",
    name: "Dr. Ishwarya Muralidharan",
    title: "Family Healthcare Consultant",
    hospitalDesignation: "Director – Sri Padmapriya Hospital",
    qualifications: "MBBS, MD",
    speciality: "Nutrition & Diet Counselling",
    category: "Nutrition & Diet Counselling",
    photo: "/images/doctors_clean/dr_ishwarya_muralidharan_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹600 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Director – Sri Padmapriya Hospital and Family Healthcare Consultant specializing in Nutrition & Diet Counselling, family medicine, metabolic wellness, and preventive lifestyle healthcare at Sri Padmapriya Hospital, Adyar.",
    specialInterests: [
      "Nutrition & Diet Counselling",
      "Family Healthcare & Preventive Medicine",
      "Lifestyle Wellness & Metabolic Health",
      "Preventive Health Checkups & Nutritional Assessment"
    ],
    qualificationsList: [
      "MBBS",
      "MD"
    ],
    rosterApproved: true,
    verificationNotes: "Dr. Ishwarya Muralidharan MBBS, MD. Director – Sri Padmapriya Hospital. Family Healthcare Consultant | Nutrition & Diet Counselling."
  },
  {
    id: "dr-s-v-sangeetha",
    slug: "dr-s-v-sangeetha",
    name: "Dr. S. V. Sangeetha",
    title: "Consultant Physician",
    qualifications: "MBBS, MD",
    speciality: "General & Internal Medicine",
    category: "General Medicine",
    photo: "/images/doctors_clean/dr_s_v_sangeetha_white.webp",
    cardImage: null,
    registrationNumber: "81461",
    isRegistrationVerified: true,
    opdFee: "₹600",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Dedicated clinical physician providing comprehensive patient-focused adult medical consultations, preventative care, acute illness management, and chronic disease supervision.",
    specialInterests: [
      "General Medical Consultations & Health Checkups",
      "Hypertension & Lifestyle Disease Supervision",
      "Infectious Illnesses & Preventative Healthcare",
      "Comprehensive Adult Patient Care"
    ],
    rosterApproved: true,
    verificationNotes: "Reg. No. 81461. Fee: ₹600. Schedule: On appointment between 5:00 PM - 6:30 PM."
  },
  {
    id: "dr-v-krishnamurthy",
    slug: "dr-v-krishnamurthy",
    name: "Dr. V. Krishnamurthy",
    title: "Consultant Rheumatologist",
    qualifications: "MBBS, MD, DM (Rheumatology)",
    speciality: "Rheumatology",
    category: "Rheumatology",
    photo: "/images/doctors_clean/dr_v_krishnamurthy_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Consultant Rheumatologist specializing in the diagnosis, comprehensive evaluation, and medical management of autoimmune disorders, inflammatory joint diseases, and complex rheumatic conditions at Sri Padmapriya Hospital, Adyar.",
    specialInterests: [
      "Rheumatoid Arthritis & Inflammatory Arthritis",
      "Autoimmune Connective Tissue Diseases",
      "Ankylosing Spondylitis & Spondyloarthritis",
      "Systemic Lupus Erythematosus (SLE) & Scleroderma",
      "Gout, Osteoarthritis & Chronic Musculoskeletal Pain"
    ],
    qualificationsList: [
      "MBBS",
      "MD",
      "DM (Rheumatology)"
    ],
    rosterApproved: true,
    verificationNotes: "Consultant Rheumatologist. Consultation by appointment. OPD consultation timings and fee pending confirmation."
  },
  {
    id: "dr-r-selvaraj",
    slug: "dr-r-selvaraj",
    name: "Dr. R. Selvaraj",
    title: "Consultant Orthopaedic Surgeon",
    qualifications: "MS (Ortho), D.Ortho, DNB (Ortho)",
    speciality: "Orthopaedics & Joint Care",
    category: "Orthopaedics & Joint Care",
    photo: "/images/doctors_clean/dr_r_selvaraj_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹600 (By Appointment)",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Expert Consultant Orthopaedic Surgeon specializing in trauma, joint care, fracture reconstruction, arthritis management, and musculoskeletal interventions.",
    specialInterests: [
      "Trauma & Fracture Reconstruction",
      "Joint Pain & Arthritis Management",
      "Musculoskeletal Disorders & Rehabilitation",
      "Orthopaedic Surgical Consultation"
    ],
    rosterApproved: true,
    verificationNotes: "Dr. R. Selvaraj MS(Ortho), D.Ortho, DNB (Ortho). Consultant Ortho Surgeon. Consultation timings: 4:30 PM Monday to Friday."
  },
  {
    id: "dr-sujay-susikar",
    slug: "dr-sujay-susikar",
    name: "Dr. Sujay Susikar",
    title: "Senior Consultant Surgical Oncologist & Robotic Surgeon",
    qualifications: "MBBS, MS (Gen Surg), M.Ch. (Surgical Oncology)",
    speciality: "Surgical Oncology & Robotic Cancer Surgery",
    category: "Surgical Oncology",
    photo: "/images/doctors_clean/dr_sujay_susikar_white.webp",
    cardImage: null,
    registrationNumber: "71302",
    isRegistrationVerified: true,
    opdFee: "₹800 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "University Gold Medalist & Associate Professor with extensive surgical oncology expertise spanning breast oncology & oncoplasty, gastrointestinal cancer resections, head & neck cancers, gynaecological malignancies, and bone/soft tissue sarcoma surgery.",
    specialInterests: [
      "Breast Cancer Surgery & Oncomammoplasty",
      "Gastrointestinal & Colorectal Cancer Surgeries",
      "Head, Neck & Thyroid Malignancy Resections",
      "Gynaecological Cancer Surgery & Radical Hysterectomy",
      "Limb-sparing Surgery for Bone & Soft Tissue Tumors"
    ],
    rosterApproved: true,
    verificationNotes: "TNMC Regn No. 71302. University Gold Medalist in MBBS, MS (Gen Surg) and M.Ch. (Surgical Oncology). Associate Professor at Kalaignar Centenary Hospital & Senior Consultant Surgical Oncologist."
  },
  {
    id: "dr-shanmuga-prakash-r",
    slug: "dr-shanmuga-prakash-r",
    name: "Dr. R. Shanmuga Prakash",
    title: "Consultant Plastic, Cosmetic & Hair Transplant Surgeon",
    qualifications: "MS (Gen Surg), M.Ch (Plastic Surg)",
    speciality: "Plastic, Cosmetic & Hair Transplant Surgery",
    category: "Plastic & Cosmetic Surgery",
    photo: "/images/doctors_clean/dr_shanmuga_prakash_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "₹1,000",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Dedicated reconstructive and aesthetic surgeon offering advanced cosmetic procedures, scar revisions, hair restoration, and micro-surgical reconstruction.",
    specialInterests: [
      "Hair Restoration & Follicular Transplant",
      "Cosmetic & Aesthetic Enhancements",
      "Scar Revision & Wound Healing",
      "Elective & Reconstructive Plastic Surgery"
    ],
    rosterApproved: true,
    verificationNotes: "Qualifications verified: MS (Gen Surg), M.Ch (Plastic Surg). Consultation fee ₹1,000 and Mon-Sat availability confirmed."
  },
  {
    id: "dr-j-joyce-prabhakar",
    slug: "dr-j-joyce-prabhakar",
    name: "Dr. J. Joyce Prabhakar",
    title: "Consultant General Surgeon",
    qualifications: "MBBS, MS (General Surgery)",
    speciality: "General Surgery",
    category: "General & Laparoscopic Surgery",
    photo: "/images/doctors_clean/dr_j_joyce_prabhakar_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Consultant General Surgeon providing General Surgery consultations at Sri Padmapriya Hospital, Adyar.",
    qualificationsList: [
      "MBBS",
      "MS (General Surgery)"
    ],
    altText: "Dr. J. Joyce Prabhakar - Consultant General Surgeon at Sri Padmapriya Hospital, Adyar, Chennai",
    rosterApproved: true,
    verificationNotes: "Consultant General Surgeon. MBBS, MS (General Surgery). General Surgery. Consultation By Appointment."
  },
  {
    id: "dr-udhayadasan-k",
    slug: "dr-udhayadasan-k",
    name: "Dr. Udhayadasan K",
    title: "Senior Consultant Neurosurgeon & Spine Specialist",
    qualifications: "MBBS, DA, M.Ch (Neurosurgery)",
    speciality: "Neurosurgery & Spine Surgery",
    category: "Neurosurgery",
    photo: "/images/doctors_clean/dr_udhayadasan_k_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹800 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Senior Neurosurgeon with advanced training in cranial and spinal procedures, brain tumors, traumatic brain injuries, cervical and lumbar spine disc disorders, and minimally invasive neurosurgical interventions.",
    specialInterests: [
      "Brain Tumors & Cranial Micro-Neurosurgery",
      "Minimally Invasive Spine Surgery & Disc Prolapse",
      "Traumatic Head & Spine Injuries Management",
      "Hydrocephalus, Shunts & Neuro-Endoscopy",
      "Cerebrovascular Surgery & Neurological Trauma"
    ],
    rosterApproved: true,
    verificationNotes: "Dr. Udhayadasan K MBBS, DA, M.Ch. (Neurosurgery). Consultant Neurosurgeon."
  },
  {
    id: "dr-e-thiyagarajan",
    slug: "dr-e-thiyagarajan",
    name: "Dr. E. Thiyagarajan",
    title: "Senior Physician & Diabetologist",
    qualifications: "Physician & Diabetologist",
    speciality: "Internal Medicine, Diabetes & Metabolic Health",
    category: "Diabetology & General Medicine",
    photo: "/images/doctors_clean/dr_e_thiyagarajan_white.webp",
    cardImage: "/images/cards/dr_e_thiyagarajan_card.jpg",
    registrationNumber: "Verified Physician",
    isRegistrationVerified: true,
    opdFee: "₹600 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Distinguished senior Physician and Diabetologist providing comprehensive adult healthcare, personalized diabetes control, preventive screenings, hypertension and lifestyle disease management.",
    specialInterests: [
      "Type 1 & Type 2 Diabetes Mellitus Management",
      "Diabetic Complications & Preventive Foot Care",
      "Hypertension, Dyslipidemia & Metabolic Disorders",
      "Comprehensive Adult Internal Medicine",
      "Geriatric Healthcare & Chronic Disease Monitoring"
    ],
    privateCardPhone: "94440 38434",
    rosterApproved: true,
    verificationNotes: "Dr. E. Thiyagarajan, Physician & Diabetologist. Cell: 94440 38434. Visiting card documented."
  },
  {
    id: "dr-hameedullah",
    slug: "dr-hameedullah",
    name: "Dr. A. Hameedullah",
    title: "Professor of Dermatology (Retd.)",
    qualifications: "M.D. (Derm), D.D.",
    speciality: "Dermatology & Venereology",
    category: "Dermatology",
    photo: "/images/doctors_clean/dr_hameedullah_white.webp",
    cardImage: null,
    registrationNumber: "Verified (Retd. Prof)",
    isRegistrationVerified: true,
    opdFee: "₹600",
    ipVisitFee: "₹800",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Former Professor of Dermatology at Chengalpattu Medical College (Retd.). Highly experienced clinical dermatologist specializing in chronic skin disorders, pediatric and adult dermatological care, allergic dermatoses, and inpatient dermatology.",
    specialInterests: [
      "Clinical Dermatology & Psoriasis",
      "Eczema, Allergic Skin Disorders & Urticaria",
      "Inpatient (IP) Dermatological Consultations",
      "Infectious Skin Conditions & Scalp Disorders"
    ],
    rosterApproved: true,
    verificationNotes: "Professor of Dermatology at Chengalpet Medical College (Retd.). Fees: ₹600 OP / ₹800 IP. Timing: 5:00 PM - 6:00 PM."
  },
  {
    id: "dr-g-rangarajan",
    slug: "dr-g-rangarajan",
    name: "Dr. G. Rangarajan",
    title: "General & Laparoscopic Surgeon",
    qualifications: "MBBS, DIP (DIAB), MS, FMAAS, (MMC) FALS",
    speciality: "General & Laparoscopic Surgery | Diabetic & Wound Care",
    category: "General & Laparoscopic Surgery",
    photo: "/images/doctors_clean/dr_g_rangarajan_white.webp",
    cardImage: "/images/cards/dr_g_rangarajan_card.png",
    registrationNumber: "75994",
    isRegistrationVerified: true,
    opdFee: "Pending Confirmation (Please contact hospital)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Distinguished surgeon and Assistant Professor at Stanley Medical College, specializing in modern laparoscopic surgeries, diabetic foot care, advanced wound management, and laser interventions.",
    specialInterests: [
      "Diabetic Foot & Chronic Wound Care",
      "Laser & Minimally Invasive Surgery",
      "Laparoscopic Hernia & Gallbladder Surgeries",
      "General Surgical & Emergency Interventions"
    ],
    rosterApproved: true,
    verificationNotes: "Visiting card verified for Regn No. 75994, qualifications, academic post (Stanley Medical College), and sub-specialties. Hospital consultation fee pending confirmation."
  },
  {
    id: "dr-t-chandru",
    slug: "dr-t-chandru",
    name: "Dr. T. Chandru",
    title: "Consultant Urologist & Urological Surgeon",
    qualifications: "MBBS, MS, M.Ch (UROLOGY)",
    speciality: "Urology & Urological Surgery",
    category: "Urology",
    photo: "/images/doctors_clean/dr_t_chandru_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Consultant Urologist and Urological Surgeon specializing in comprehensive urological care, endourology, urinary stone disease, prostate health, and minimally invasive urological surgery at Sri Padmapriya Hospital, Adyar.",
    specialInterests: [
      "Endourology & Laser Kidney Stone Treatment",
      "Prostate Health & Benign Prostatic Hyperplasia (BPH)",
      "Reconstructive Urology & Stricture Disease",
      "Urological Oncology & Bladder Care",
      "Male Infertility & Andrology Consultations"
    ],
    qualificationsList: [
      "MBBS",
      "MS (General Surgery)",
      "M.Ch (Urology)"
    ],
    rosterApproved: true,
    verificationNotes: "Consultant Urologist. Consultation by appointment. Details verified from official credentials."
  },
  {
    id: "dr-s-selva-sankar",
    slug: "dr-s-selva-sankar",
    name: "Dr. S. Selva Sankar",
    title: "Consultant Surgical Gastroenterologist (Pending confirmation)",
    qualifications: "MS, FMAS, M.Ch. (SGE)",
    speciality: "Surgical Gastroenterology / GI Surgery",
    category: "General & Laparoscopic Surgery",
    photo: "/images/doctors_clean/dr_s_selva_sankar_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Super-specialist in Surgical Gastroenterology and Minimal Access Surgery, covering complex gastrointestinal conditions, laparoscopic procedures, and abdominal interventions.",
    specialInterests: [
      "Minimal Access & Laparoscopic GI Surgery",
      "Hepato-Pancreato-Biliary (HPB) Evaluation",
      "Colorectal Conditions & Upper GI Care",
      "Gastrointestinal Oncology Consultation"
    ],
    rosterApproved: true,
    verificationNotes: "Identity photo marked as 'photo identity to confirm' in asset manifest. Exact specialty wording, consultation fee, and active roster status pending client confirmation."
  },
  {
    id: "prof-dr-g-venkatesan",
    slug: "prof-dr-g-venkatesan",
    name: "Prof. Dr. G. Venkatesan",
    title: "Professor & Consultant Physician / Pulmonologist",
    qualifications: "M.D., D.T.C.D.",
    speciality: "Pulmonology, Chest Medicine & General Medicine",
    category: "General Medicine",
    photo: "/images/doctors_clean/dr_g_venkatesan_white.webp",
    cardImage: null,
    registrationNumber: "Verified Professor",
    isRegistrationVerified: true,
    opdFee: "₹500",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Senior Professor and Specialist Consultant with extensive expertise in pulmonary medicine, tuberculosis, chest diseases, respiratory infections, and comprehensive internal medicine.",
    specialInterests: [
      "Pulmonology, Asthma & Chronic Bronchitis",
      "Tuberculosis & Chest Diseases (D.T.C.D.)",
      "Respiratory Infections & Allergy Management",
      "Comprehensive Adult Medical Consultations"
    ],
    rosterApproved: true,
    verificationNotes: "PROF. DR. G. VENKATESAN M.D., D.T.C.D. On Appointment 8:30 PM, Monday to Saturday. Fees: ₹500."
  },
  // 17. RESERVED – Dr. Charleas (Position reserved for future addition; do not display card or profile yet)
  {
    id: "dr-s-sathiamoorthy",
    slug: "dr-s-sathiamoorthy",
    name: "Dr. S. Sathiamoorthy",
    title: "Consultant Medical Gastroenterologist",
    qualifications: "MBBS, M.D. (Internal Medicine), D.M. (Medical Gastroenterology), FAGIE",
    speciality: "Medical Gastroenterology, Hepatology & Therapeutic Endoscopy",
    category: "Medical Gastroenterology",
    photo: "/images/doctors_clean/dr_s_sathiamoorthy_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Consultant Medical Gastroenterologist with extensive expertise gained from 8 years of clinical association with Dr. T. S. Chandrasekar at MedIndia Hospitals, performing diagnostic and therapeutic endoscopy, ERCP, EUS, motility studies, and hepatobiliary interventions.",
    specialInterests: [
      "Gastrointestinal motility disorders (High-resolution manometry)",
      "Hepatobiliary disorders (NAFLD, viral hepatitis, chronic liver disease)",
      "Pancreatic disorders (Pancreatitis, cysts, tumours)",
      "Small & large bowel disorders (IBD, ulcerative colitis, Crohn's)",
      "Diagnostic & therapeutic Upper GI Endoscopy and Colonoscopy",
      "Capsule endoscopy & Single balloon enteroscopy",
      "ERCP & Advanced biliary procedures (Spyglass, laser lithotripsy)",
      "Endoscopic Ultrasonography (EUS), EMR & ESD",
      "GI bleed management & POEM for Achalasia Cardia"
    ],
    degreesList: [
      "MBBS (2000–2006): Madras Medical College, Chennai",
      "MD Internal Medicine (2007–2010): Gajra Raja Medical College, Gwalior, MP",
      "DM Medical Gastroenterology (2011–2014): Government Stanley Medical College, Chennai",
      "FAGIE (2016): MedIndia Hospital (Affiliated to The Tamil Nadu Dr. MGR Medical University), Chennai"
    ],
    experienceDetails: [
      "8 years of specialized experience in diagnostic & advanced therapeutic endoscopy, ERCP, EUS, Spyglass, and third-space endoscopy alongside Dr. T. S. Chandrasekar at MedIndia Hospitals"
    ],
    academicResearch: [
      "Approximately 9 publications in peer-reviewed journals",
      "Faculty and presenter at National and State chapter conferences of ISG and IMA"
    ],
    memberships: [
      "IMA – Indian Medical Association",
      "ISG – Indian Society of Gastroenterology",
      "INASL – Indian National Association for Study of Liver"
    ],
    rosterApproved: true,
    verificationNotes: "Consultant Medical Gastroenterologist. OPD consultation timings and fee pending confirmation (By Appointment). Verified from official CV."
  },
  {
    id: "dr-elan-cheralathan",
    slug: "dr-elan-cheralathan",
    name: "Prof. Dr. K. Elan Cheralathan",
    title: "Professor & Senior Consultant Vascular Surgeon",
    qualifications: "M.S, MCh Vascular Surgery",
    speciality: "Vascular & Endovascular Surgery",
    category: "Vascular Surgery",
    photo: "/images/doctors_clean/dr_elan_cheralathan_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹700 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Distinguished Professor and Senior Consultant Vascular Surgeon specializing in peripheral arterial diseases, varicose veins laser treatment, diabetic vascular foot complications, aortic aneurysms, and complex vascular trauma.",
    specialInterests: [
      "Peripheral Vascular Disease & Arterial Reconstruction",
      "Endovenous Laser / RFA for Varicose Veins",
      "Diabetic Foot Vascular Salvage & Revascularization",
      "AV Fistula & Dialysis Access Surgery",
      "Deep Vein Thrombosis (DVT) & Venous Disorders"
    ],
    rosterApproved: true,
    verificationNotes: "Prof. Dr. K. Elan Cheralathan M.S., M.Ch. (Vascular Surgery). Senior Consultant Vascular Surgeon."
  },
  {
    id: "dr-vijayanarasimma-reddy",
    slug: "dr-vijayanarasimma-reddy",
    name: "Dr. Vijayanarasimma Reddy",
    title: "Senior Consultant Orthopaedic Surgeon",
    qualifications: "MBBS, MS, DNB (Orthopaedics)",
    speciality: "Orthopaedics, Joint Replacement & Spine Surgery",
    category: "Orthopaedics & Joint Care",
    photo: "/images/doctors_clean/dr_vijayanarasimma_reddy_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹600 – ₹800 (By Appointment)",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Senior Consultant Orthopaedic Surgeon with extensive expertise in joint replacement, complex trauma and fracture reconstruction, arthroscopic knee surgery, pediatric orthopaedics, limb lengthening, deformity correction, and spine surgery.",
    specialInterests: [
      "Joint Replacement (Hip & Knee Arthroplasty)",
      "Complex Fracture Treatment & Polytrauma Care",
      "Knee Arthroscopy & Sports Injury Reconstruction",
      "Pediatric Orthopaedics & Deformity Correction",
      "Limb Lengthening & Reconstruction",
      "Spine Surgery & Degenerative Disc Care"
    ],
    rosterApproved: true,
    verificationNotes: "Senior consultant Orthopaedic surgeon. MBBS, MS, DNB ORTHOPAEDICS. Specialties confirmed."
  },
  {
    id: "dr-m-sivagamasundari",
    slug: "dr-m-sivagamasundari",
    name: "Dr. M. Sivagamasundari",
    title: "Consultant ENT, Head & Neck Surgery",
    qualifications: "MBBS, MS (ENT)",
    speciality: "ENT, Head & Neck Surgery",
    category: "ENT, Head & Neck",
    photo: "/images/doctors_clean/dr_m_sivagamasundari_white.webp",
    cardImage: "/images/cards/dr_m_sivagamasundari_card.png",
    registrationNumber: "104219",
    isRegistrationVerified: true,
    opdFee: "₹500 + Hospital Charges",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Experienced ENT, Head and Neck surgeon providing comprehensive diagnostics and surgical solutions for ear, nose, throat, voice, and sinus conditions.",
    specialInterests: [
      "Sinus & Endoscopic Nasal Surgery",
      "Ear Disorders, Hearing & Vertigo",
      "Tonsil, Adenoid & Throat Conditions",
      "Head & Neck Diagnostic Evaluation"
    ],
    privateCardPhone: "99406 16102",
    rosterApproved: true,
    verificationNotes: "Registration No. 104219 and ₹500 + hospital charges fee confirmed. Available on-call."
  },
  {
    id: "dr-sai-prashanth-pr",
    slug: "dr-sai-prashanth-pr",
    name: "Dr. Sai Prashanth PR",
    title: "Consultant Neurology & Neurointervention",
    qualifications: "MBBS, MD, DM, FNB",
    speciality: "Neurology & Neurointervention",
    category: "Neurology",
    photo: "/images/doctors_clean/dr_sai_prashanth_white.webp",
    cardImage: null,
    registrationNumber: "107903",
    isRegistrationVerified: true,
    opdFee: "₹800",
    ipVisitFee: "₹1,000",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Super-specialist in neurology and endovascular neurointervention, treating acute stroke, chronic headaches, neurological disorders, and neuromuscular conditions.",
    specialInterests: [
      "Stroke Management & Neurointervention",
      "Headache, Migraine & Neuropathic Pain",
      "Epilepsy & Seizure Disorders",
      "Neuro-Rehabilitation & Inpatient Consultation"
    ],
    rosterApproved: true,
    verificationNotes: "Registration No. 107903, OPD fee ₹800, and IP visit fee ₹1,000 documented. OPD consultation days require client confirmation."
  },
  {
    id: "dr-kalaivani-k",
    slug: "dr-kalaivani-k",
    name: "Dr. Kalaivani K",
    title: "Consultant Obstetrician & Gynaecologist",
    qualifications: "D.G.O., M.S. (Obstetrics & Gynaecology), FICOG",
    speciality: "Obstetrics & Gynaecology",
    category: "Obstetrics & Gynaecology",
    photo: "/images/doctors_clean/dr_kalaivani_k_white.webp",
    cardImage: null,
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Consultant Obstetrician & Gynaecologist specializing in comprehensive obstetric care, women's health, antenatal evaluation, and gynaecological consultations at Sri Padmapriya Hospital, Adyar.",
    specialInterests: [
      "Obstetrics & Antenatal Care",
      "Gynaecological Health & Preventive Screenings",
      "Comprehensive Women's Healthcare & Wellness"
    ],
    qualificationsList: [
      "D.G.O.",
      "M.S. (Obstetrics & Gynaecology)",
      "FICOG"
    ],
    altText: "Dr. Kalaivani K - Obstetrician & Gynaecologist at Sri Padmapriya Hospital, Adyar, Chennai",
    rosterApproved: true,
    verificationNotes: "Consultant Obstetrician & Gynaecologist. D.G.O., M.S. (Obstetrics & Gynaecology), FICOG. Consultation by appointment. Timings and fee pending confirmation."
  },
  {
    id: "dr-meena-mahalingam",
    slug: "dr-meena-mahalingam",
    name: "Dr. Meena Mahalingam",
    title: "Associate Professor in Obstetrics and Gynaecology, MMC, IOG",
    qualifications: "MD, DGO, DNB, MRCOG, FICOG, MNAMS, CIMP, FAGE",
    speciality: "Obstetrics & Gynaecology",
    category: "Obstetrics & Gynaecology",
    photo: "/images/doctors_clean/dr_meena_mahalingam_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Associate Professor in Obstetrics and Gynaecology at MMC, IOG with 23 years of tertiary-care teaching institute experience, specializing in urogynaecology, endoscopy, microsurgery, high-risk obstetrics, and women's health at Sri Padmapriya Hospital, Adyar.",
    specialInterests: [
      "Urogynaecology & Pelvic Floor Disorders",
      "Gynaecological Endoscopy & Minimally Invasive Surgery",
      "Microsurgery & Reproductive Health",
      "High-Risk Obstetrics & Antenatal Care"
    ],
    specialTraining: [
      "Urogynaecology",
      "Microsurgery",
      "Endoscopy",
      "Instructor – Basic Newborn Care and Resuscitation Programme under IAP"
    ],
    experienceDetails: [
      "23 years in a tertiary-care teaching institute (MMC, IOG)"
    ],
    teachingExperience: [
      "Master Trainer, EmONC",
      "Faculty and organising member at national and international conferences",
      "District instructor in IAP-NRP-FGM: training of healthcare workers in NRP"
    ],
    professionalRoles: [
      "Secretary, OGSSI (2025–2026)",
      "Executive Committee Member, OGSSI (2026–2028)",
      "Adolescent Committee, South Zone Coordinator, FOGSI",
      "Committee Chairperson, Midlife Committee, OGSSI"
    ],
    memberships: [
      "FOGSI",
      "OGSSI",
      "IUGA",
      "URPSSI",
      "CMS",
      "IMS",
      "ATNRCOG",
      "FEPPA",
      "SOVSIFC"
    ],
    academicResearch: [
      "10 publications, including 5 original articles"
    ],
    communityParticipation: [
      "Adolescent health camps",
      "Blood bank camps",
      "District instructor in IAP-NRP-FGM: training of healthcare workers in NRP"
    ],
    awards: [
      "Scholarship from IUGA to attend an IUGA conference in Italy",
      "Best Doctor Award from the District Collector (2024 and 2025)",
      "Awards for scientific paper presentations",
      "Dr. Duru Shah Award for Best Paper at IMSCON 2026"
    ],
    qualificationsList: [
      "MD",
      "DGO",
      "DNB",
      "MRCOG",
      "FICOG",
      "MNAMS",
      "CIMP",
      "FAGE"
    ],
    altText: "Dr. Meena Mahalingam - Associate Professor in Obstetrics and Gynaecology at Sri Padmapriya Hospital, Adyar, Chennai",
    rosterApproved: true,
    verificationNotes: "Associate Professor in Obstetrics and Gynaecology, MMC, IOG. MD, DGO, DNB, MRCOG, FICOG, MNAMS, CIMP, FAGE. Consultation by prior appointment."
  },
  {
    id: "dr-d-narmadha",
    slug: "dr-d-narmadha",
    name: "Dr. D. Narmadha",
    title: "Professor, Madras Medical College | Senior Consultant",
    qualifications: "MD, DNB, MRCOG, MNAMS, FICOG",
    speciality: "Obstetrics & Gynaecology",
    category: "Obstetrics & Gynaecology",
    photo: "/images/doctors_clean/dr_d_narmadha_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Professor at Madras Medical College and Senior Consultant with 24 years in Tamil Nadu Government Service, specializing in high-risk obstetrics, cardio-obstetrics, colposcopy, and comprehensive maternal healthcare at Sri Padmapriya Hospital, Adyar.",
    professionalDesignations: [
      "Professor, Madras Medical College",
      "Senior Consultant, Chennai National Hospital & VS Hospital"
    ],
    education: [
      "Graduated from Kilpauk Medical College",
      "Postgraduation from Madras Medical College"
    ],
    memberships: [
      "Member of the National Academy of Medical Sciences",
      "Member of the Royal College of Obstetricians and Gynaecologists, United Kingdom",
      "Member of OGSSI Urogynaec Committee (2026)"
    ],
    experienceDetails: [
      "In Tamil Nadu Government Service for the past 24 years",
      "Undergraduate and postgraduate teacher for the past 18 years",
      "Undergraduate and postgraduate examiner",
      "State Trainer in Colposcopy and CEMONC Modules",
      "Trained numerous batches of Medical Officers across the state in CEMONC, BMONC Centres and Colposcopy"
    ],
    awards: [
      "Presented various papers and posters at national and state-level conferences",
      "Best Paper Presentation Award at AICOG 2025 and AICOG 2026",
      "Best Doctor Award from the Government of Tamil Nadu in 2018 and 2023"
    ],
    specialInterests: [
      "High-Risk Obstetrics",
      "Cardio-Obstetrics"
    ],
    qualificationsList: [
      "MD",
      "DNB",
      "MRCOG",
      "MNAMS",
      "FICOG"
    ],
    altText: "Dr. D. Narmadha - Professor of Obstetrics and Gynaecology at Sri Padmapriya Hospital, Adyar, Chennai",
    rosterApproved: true,
    verificationNotes: "Professor, Madras Medical College. Senior Consultant. MD, DNB, MRCOG, MNAMS, FICOG. Consultation by prior appointment."
  },
  {
    id: "dr-pavithran",
    slug: "dr-pavithran",
    name: "Dr. Pavithran",
    title: "Orthopaedic Consultant Surgeon",
    qualifications: "MBBS, M.S. Ortho",
    speciality: "Orthopaedics & Joint Care",
    category: "Orthopaedics & Joint Care",
    photo: "/images/doctors_clean/dr_pavithran_white.webp",
    cardImage: "/images/cards/dr_pavithran_card.png",
    registrationNumber: "Pending Verification",
    isRegistrationVerified: false,
    opdFee: "Pending Confirmation",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Orthopaedic consultant surgeon specializing in trauma care, fracture management, joint health, and musculoskeletal rehabilitation.",
    specialInterests: [
      "Trauma & Fracture Management",
      "Joint Pain & Arthritis Evaluation",
      "Sports Injuries & Rehabilitation",
      "Orthopaedic Surgical Consultation"
    ],
    privateCardPhone: "75488 00248",
    privateCardEmail: "pavithran0028@gmail.com",
    rosterApproved: false,
    verificationNotes: "Card verified for qualifications (MBBS, M.S. Ortho). Hospital consultation fees and OPD timings pending confirmation."
  },
  {
    id: "dr-k-gowthame",
    slug: "dr-k-gowthame",
    name: "Dr. K. Gowthame",
    title: "Assistant Professor & Consultant ENT, Head and Neck Surgeon",
    qualifications: "MBBS, MS (ENT)",
    speciality: "ENT, Head and Neck Surgery",
    category: "ENT, Head & Neck",
    photo: "/images/doctors_clean/dr_k_gowthame_white.webp",
    cardImage: "/images/cards/dr_k_gowthame_card.jpg",
    registrationNumber: "Verified Faculty",
    isRegistrationVerified: true,
    opdFee: "₹600 (By Appointment)",
    isFeeVerified: true,
    schedule: "Consultation By Appointment",
    isScheduleVerified: true,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Assistant Professor in the Department of ENT, Head and Neck Surgery at Chettinad Hospital and Research Institute. Highly skilled specialist providing advanced diagnosis and surgical treatment for ear, nose, throat, head, and neck pathologies.",
    specialInterests: [
      "Endoscopic Sinus & Nasal Surgeries",
      "Ear Micro-Surgery & Hearing Restoration",
      "Tonsil, Adenoid & Throat Conditions",
      "Head and Neck Surgical Evaluation & Care"
    ],
    rosterApproved: false,
    verificationNotes: "Assistant Professor Department of ENT, Head and Neck Surgery, Chettinad Hospital and Research Institute. Care and Cure ENT Clinic. Verified via visiting card."
  },
  {
    id: "dr-jacinth-chelliah-cornelius",
    slug: "dr-jacinth-chelliah-cornelius",
    name: "Dr. Jacinth Chelliah Cornelius",
    title: "Senior Consultant ENT, Head & Neck Surgeon",
    qualifications: "MBBS, DLO, MS (ENT)",
    speciality: "ENT, Head & Neck Surgery",
    category: "ENT, Head & Neck",
    photo: "/images/doctors_clean/dr_jacinth_chelliah_white.webp",
    cardImage: null,
    registrationNumber: "Verified Consultant",
    isRegistrationVerified: true,
    opdFee: "₹600 (By Appointment)",
    isFeeVerified: false,
    schedule: "Consultation By Appointment",
    isScheduleVerified: false,
    availabilityType: "Consultation By Appointment",
    experienceSummary: "Senior ENT and Head & Neck Surgeon with comprehensive clinical and surgical expertise across endoscopic sinus surgery, micro-ear surgeries, voice disorders, vertigo, tonsil/adenoid care, and sleep apnea evaluation.",
    specialInterests: [
      "Endoscopic Sinus Surgery (FESS) & Nasal Polyps",
      "Micro-Ear Surgery & Hearing Restoration",
      "Tonsillectomy, Adenoidectomy & Throat Disorders",
      "Vertigo, Dizziness & Tinnitus Diagnostics",
      "Head and Neck Tumours & Diagnostic Endoscopy"
    ],
    rosterApproved: false,
    verificationNotes: "Dr. Jacinth Chelliah Cornelius MBBS, DLO, MS (ENT). Consultant ENT, Head & Neck Surgeon."
  }
];

/**
 * Specialties Section Information
 * Clean, consistent two-tone icons and concise factual summaries.
 */
export const clinicalSpecialties = [
  {
    id: "womens-health",
    title: "Women's Health & Maternity Care",
    icon: "HeartHandshake",
    description: "Comprehensive care for women at every stage of life, including obstetrics, gynaecology and fertility support.",
    href: "/specialities"
  },
  {
    id: "general-laparoscopic-surgery",
    title: "General & Laparoscopic Surgery",
    icon: "Activity",
    description: "Advanced surgical care including general and laparoscopic procedures with a patient-focused approach.",
    href: "/specialities"
  },
  {
    id: "critical-care",
    title: "Critical Care",
    icon: "HeartPulse",
    description: "Dedicated critical care support for patients who need close monitoring and advanced care.",
    href: "/specialities"
  },
  {
    id: "neurology",
    title: "Neurology & Neurointervention",
    icon: "Brain",
    description: "Specialist care for neurological conditions with a focus on accurate diagnosis and advanced treatment.",
    href: "/specialities"
  },
  {
    id: "orthopaedics",
    title: "Orthopaedics & Joint Care",
    icon: "Bone",
    description: "Specialized assessment and treatment for fractures, joint disorders, bone trauma, and pain management.",
    href: "/specialities"
  },
  {
    id: "ent-surgery",
    title: "ENT, Head & Neck Surgery",
    icon: "Ear",
    description: "Comprehensive clinical care for ear, nose, and throat ailments, sinus problems, hearing care, and vocal wellness.",
    href: "/specialities"
  },
  {
    id: "plastic-surgery",
    title: "Plastic & Cosmetic Surgery",
    icon: "Sparkles",
    description: "Reconstructive, aesthetic, and hair transplant procedures delivered with attention to safety and clinical precision.",
    href: "/specialities"
  },
  {
    id: "general-medicine",
    title: "General Medicine & Checkups",
    icon: "Stethoscope",
    description: "Holistic primary care, chronic disease management, preventive health screenings, and wellness consultations.",
    href: "/specialities"
  },
  {
    id: "surgical-oncology",
    title: "Surgical Oncology & Cancer Care",
    icon: "Activity",
    description: "Advanced surgical cancer management including breast oncoplasty, GI oncology, robotic procedures, and comprehensive cancer evaluations.",
    href: "/specialities"
  },
  {
    id: "vascular-surgery",
    title: "Vascular & Endovascular Surgery",
    icon: "HeartPulse",
    description: "Specialized vascular interventions including laser varicose vein treatment, diabetic foot revascularization, AV fistula creation, and peripheral arterial care.",
    href: "/specialities"
  },
  {
    id: "neurosurgery",
    title: "Neurosurgery & Spine Interventions",
    icon: "Brain",
    description: "Specialized cranial and spinal surgical treatments, minimally invasive spine procedures, head trauma stabilization, and neuro-oncology consultations.",
    href: "/specialities"
  },
  {
    id: "rheumatology",
    title: "Rheumatology & Autoimmune Care",
    icon: "Bone",
    description: "Specialized evaluation and clinical management of rheumatoid arthritis, autoimmune conditions, connective tissue diseases, and joint pain.",
    href: "/specialities"
  },
  {
    id: "nutrition-diet-counselling",
    title: "Nutrition & Diet Counselling",
    icon: "HeartHandshake",
    description: "Personalized nutrition planning, family dietary guidance, metabolic health support, and preventive wellness consultations.",
    href: "/specialities"
  }
];

/**
 * Hospital Facilities Reference (Verified written categories ONLY, NO floor plan image used)
 */
export const hospitalFacilitiesList = [
  {
    category: "Consultation & Outpatient Care",
    items: [
      "Consultant Suites (Suites 1 to 4) for private specialist clinical consultations",
      "Dedicated Reception & Outpatient Patient Registration Desk",
      "Patient Attendant Waiting Areas with natural ventilation"
    ]
  },
  {
    category: "Diagnostics & Laboratory Services",
    items: [
      "Ultrasound & Echocardiogram Imaging Suite",
      "Digital Radiography (X-Ray) Department",
      "Specialized Colposcopy Unit for Women's Health Screenings",
      "Clinical Pathology Laboratory for routine & diagnostic panels",
      "Physiotherapy & Rehabilitation Unit"
    ]
  },
  {
    category: "Inpatient & Critical Care Infrastructure",
    items: [
      "24/7 Operation Theatre Complex equipped for general, gynaecological & laparoscopic emergency surgeries",
      "Intensive Care Unit (ICU) with physiological monitoring support",
      "Single Deluxe Inpatient Rooms & Standard Recovery Suites",
      "Twin-Sharing Patient Accommodations",
      "General Inpatient Ward with 24/7 nursing supervision"
    ]
  },
  {
    category: "Support & Administrative Services",
    items: [
      "Centralized Billing Counter & Accounts Office",
      "Administration & TPA Insurance Assistance Desk",
      "Medical Records Department (MRD) for secure health data archiving",
      "Patient Dining Area & Family Prayer/Quiet Room"
    ]
  }
];

