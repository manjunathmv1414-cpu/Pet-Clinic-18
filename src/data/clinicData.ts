export type ServiceCategory =
  | 'Preventive & Wellness'
  | 'Diagnostics & Surgery'
  | 'Specialized Care';

export type IllustrationKey =
  | 'consultation'
  | 'vaccination'
  | 'surgery'
  | 'diagnostics'
  | 'dental'
  | 'dermatology'
  | 'nutrition'
  | 'preventive'
  | 'emergency'
  | 'puppy-kitten';

export interface VeterinaryService {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  fullOverview: string;
  clinicalHighlights: string[];
  whenToBook: string[];
  leadDoctorId: string;
  image: string;
  imageAlt: string;
  illustrationKey: IllustrationKey;
  faqs: { question: string; answer: string }[];
}

export interface VeterinaryDoctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  yearsExperience: number;
  areasOfExpertise: string[];
  availability: string;
  portrait: string;
  portraitAlt: string;
  clinicalPhilosophy: string;
  education: string;
}

export interface FacilitySpace {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export interface PetHealthArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  authorName: string;
  authorCredential: string;
  paragraphs: string[];
}

export const CLINIC_INFO = {
  brandShort: 'Veridian',
  brandFull: 'Veridian Veterinary Medical Center',
  tagline: 'HEALTHIER PETS. HAPPIER FAMILIES.',
  address: '742 Laurel Canyon Blvd, Suite 110, San Francisco, CA 94118',
  phoneDisplay: '+1 (415) 890-4210',
  phoneHref: 'tel:+14158904210',
  whatsappDisplay: '+1 (415) 890-4215',
  whatsappNumber: '14158904215',
  email: 'care@veridianvet.com',
  hours: [
    { days: 'Monday – Friday', hours: '08:00 AM – 08:00 PM' },
    { days: 'Saturday – Sunday', hours: '09:00 AM – 06:00 PM' },
    { days: 'Urgent Triage', hours: 'Daily during clinical hours' },
  ],
  coordinates: {
    lat: 37.7812,
    lng: -122.4638,
  },
} as const;

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
  alt: 'Compassionate veterinarian in forest-green scrubs gently examining a calm golden retriever inside Veridian Veterinary Medical Center',
};

export const CONVERSION_MEDIA = {
  image: '/src/assets/images/conversion_vet_pets_1794997161919.jpg',
  alt: 'Veterinarian interacting warmly with a healthy dog and an attentive cat in a sunlit botanical lounge',
};

export const EXPERTISE_PILLARS = [
  {
    number: '01',
    title: 'Preventive Healthcare',
    description:
      'Proactive wellness screenings, tailored immunization schedules, and parasite defense designed to detect subtle health changes before symptoms surface.',
    detail: 'Bi-annual baseline wellness & metabolic profiling',
  },
  {
    number: '02',
    title: 'Advanced Diagnostics',
    description:
      'In-house hematology, digital radiography, and high-resolution abdominal ultrasonography delivering accurate answers during your single visit.',
    detail: 'Rapid point-of-care pathology & imaging',
  },
  {
    number: '03',
    title: 'Expert Veterinary Consultation',
    description:
      'Unhurried 30-minute medical consultations in quiet, species-separated rooms where every clinical question receives thorough, unhurried guidance.',
    detail: 'Fear-free canine & feline acoustic suites',
  },
  {
    number: '04',
    title: 'Personalized Treatment',
    description:
      'Evidence-based care protocols calibrated to your companion’s breed genetics, age, lifestyle, and nutritional needs—never a generic template.',
    detail: 'Individualized longitudinal care records',
  },
] as const;

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    id: 'general-consultation',
    slug: 'general-veterinary-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    category: 'Preventive & Wellness',
    shortDescription:
      'Nose-to-tail physical exams, vital assessments, and individualized medical guidance in calm, stress-minimized consultation suites.',
    seoTitle: 'General Veterinary Consultation | Veridian Veterinary Medical Center',
    seoDescription:
      'Book an unhurried nose-to-tail general veterinary consultation for your dog or cat with board-trained clinicians.',
    fullOverview:
      'Every clinical relationship starts with an attentive, structured physical examination. Our veterinarians evaluate cardiovascular auscultation, lymph nodes, oral health, musculoskeletal mobility, coat condition, and behavioral cues without rushing.',
    clinicalHighlights: [
      '30-minute unhurried consultation blocks',
      'Separate feline and canine examination rooms to minimize sensory stress',
      'Comprehensive digital health record summary shared immediately after visit',
      'Clear, itemized diagnostic and treatment recommendations',
    ],
    whenToBook: [
      'Annual or semi-annual wellness baselines',
      'Subtle shifts in appetite, water intake, or energy levels',
      'New adoption health clearance and baseline screening',
      'Pre-travel veterinary health evaluations',
    ],
    leadDoctorId: 'dr-elena-vance',
    image: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
    imageAlt: 'Veterinarian conducting a gentle general physical examination on a golden retriever',
    illustrationKey: 'consultation',
    faqs: [
      {
        question: 'How long is a standard veterinary consultation?',
        answer:
          'Standard appointments are scheduled for 30 minutes so your veterinarian has ample time to examine your pet gently and answer every question thoroughly.',
      },
      {
        question: 'Do you separate dogs and cats during appointments?',
        answer:
          'Yes. Our clinic features dedicated feline-only consultation suites and calming pheromone diffusion so cats are never exposed to canine noise or scent.',
      },
    ],
  },
  {
    id: 'pet-vaccination',
    slug: 'pet-vaccination',
    number: '02',
    title: 'Pet Vaccination',
    category: 'Preventive & Wellness',
    shortDescription:
      'Evidence-based core and lifestyle immunization schedules with antibody titer options and calm handling protocols.',
    seoTitle: 'Pet Vaccination & Immunization | Veridian Veterinary Medical Center',
    seoDescription:
      'Tailored dog and cat vaccinations, lifestyle risk assessments, and safe immunization protocols at Veridian Veterinary Medical Center.',
    fullOverview:
      'Immunization is never one-size-fits-all. Before administering any vaccine, our veterinarians perform a full physical check and evaluate your pet’s age, travel habits, boarding exposure, and regional disease risks.',
    clinicalHighlights: [
      'Core canine (Rabies, DHPP) and feline (FVRCP, Rabies) immunizations',
      'Lifestyle vaccines including Bordetella, Leptospirosis, and FeLV when indicated',
      'Vaccine titer testing available for pets with medical sensitivities',
      'Cold-chain monitored biologic storage and reaction monitoring',
    ],
    whenToBook: [
      'Puppy and kitten primary immunization series (6–16 weeks)',
      'Annual or 3-year adult booster schedules',
      'Prior to boarding, grooming, or interstate travel',
    ],
    leadDoctorId: 'dr-priya-nair',
    image: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    imageAlt: 'Veterinarian holding a healthy puppy and kitten during vaccination wellness visit',
    illustrationKey: 'vaccination',
    faqs: [
      {
        question: 'Are vaccines tailored to indoor cats as well?',
        answer:
          'Yes. Indoor cats still require core protection such as FVRCP and Rabies per medical guidelines, while lifestyle boosters are adjusted based on actual exposure.',
      },
    ],
  },
  {
    id: 'veterinary-surgery',
    slug: 'veterinary-surgery',
    number: '03',
    title: 'Veterinary Surgery',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Soft-tissue, orthopedic, and minimally invasive surgical procedures performed under continuous multi-parameter anesthesia monitoring.',
    seoTitle: 'Veterinary Surgery & Soft Tissue Suite | Veridian Veterinary Medical Center',
    seoDescription:
      'Modern sterile veterinary surgical theatre with continuous ECG, capnography, and dedicated post-operative recovery nursing.',
    fullOverview:
      'Our positive-pressure surgical theatre is engineered to human-hospital sterility standards. Every patient receives pre-anesthetic bloodwork, individualized pain management, heated operating support, and one-on-one recovery supervision.',
    clinicalHighlights: [
      'Soft-tissue, mass removal, gastrointestinal, and reproductive procedures',
      'Continuous multiparameter monitoring: ECG, SpO2, EtCO2, and blood pressure',
      'Pre-operative laboratory screening and multimodal analgesia',
      'Dedicated heated recovery suite with direct nursing observation',
    ],
    whenToBook: [
      'Planned spay, neuter, or preventive gastropexy consultations',
      'Soft-tissue biopsies, lumpectomies, or foreign-body evaluation',
      'Second-opinion surgical planning and imaging review',
    ],
    leadDoctorId: 'dr-marcus-chen',
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Modern sterile veterinary surgical suite with patient monitoring screens',
    illustrationKey: 'surgery',
    faqs: [
      {
        question: 'What safety monitoring is used during anesthesia?',
        answer:
          'A dedicated surgical nurse continuously tracks heart rhythm, oxygen saturation, end-tidal CO2, respiratory rate, core temperature, and blood pressure from induction through full wake-up.',
      },
    ],
  },
  {
    id: 'diagnostic-laboratory',
    slug: 'diagnostic-laboratory',
    number: '04',
    title: 'Diagnostic Laboratory',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Rapid in-house blood chemistry, cytology, urinalysis, digital X-ray, and ultrasound imaging for swift, precise diagnoses.',
    seoTitle: 'Veterinary Diagnostic Laboratory & Imaging | Veridian Veterinary Medical Center',
    seoDescription:
      'In-house veterinary blood diagnostics, digital radiology, and ultrasound imaging with rapid same-day clinical turnaround.',
    fullOverview:
      'When your pet is unwell, waiting days for external lab reports creates unnecessary anxiety. Our integrated diagnostic laboratory delivers same-visit hematology, organ chemistry panels, digital radiographs, and point-of-care ultrasound.',
    clinicalHighlights: [
      'Same-visit CBC, comprehensive metabolic panels, and thyroid testing',
      'Low-dose digital radiography with board-certified radiologist review',
      'High-definition abdominal ultrasound and echocardiography',
      'Microscopic cytology, ear/skin swabs, and urinalysis',
    ],
    whenToBook: [
      'Pre-anesthetic safety panels prior to dental or surgical care',
      'Unexplained lethargy, vomiting, weight change, or persistent cough',
      'Annual senior organ function monitoring',
    ],
    leadDoctorId: 'dr-elena-vance',
    image: '/src/assets/images/service_diagnostics_cat_1794997157486.jpg',
    imageAlt: 'Veterinary specialist performing ultrasound diagnostics on a calm cat',
    illustrationKey: 'diagnostics',
    faqs: [
      {
        question: 'How quickly do in-house blood test results return?',
        answer:
          'Complete blood count and organ chemistry profiles are processed in our in-house analyzer within 15 to 20 minutes during your appointment.',
      },
    ],
  },
  {
    id: 'dental-care',
    slug: 'dental-care',
    number: '05',
    title: 'Dental Care',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Comprehensive oral exams, ultrasonic scaling, polishing, and full-mouth digital dental radiography to protect systemic health.',
    seoTitle: 'Veterinary Dental Care & Oral Surgery | Veridian Veterinary Medical Center',
    seoDescription:
      'Professional veterinary dentistry, digital dental X-rays, ultrasonic cleaning, and periodontal care for dogs and cats.',
    fullOverview:
      'Periodontal disease affects the majority of adult dogs and cats beneath the gumline. Our dental suite combines full-mouth intraoral digital X-rays with gentle ultrasonic scaling, enamel polishing, and targeted extractions when necessary.',
    clinicalHighlights: [
      'Full-mouth digital dental radiography to detect hidden root disease',
      'Ultrasonic periodontal scaling and subgingival curettage',
      'Safe nerve blocks and multimodal pain control for extractions',
      'Preventive home oral-hygiene coaching',
    ],
    whenToBook: [
      'Persistent bad breath, tartar buildup, or red inflamed gums',
      'Dropping kibble, chewing on one side, or pawing at the mouth',
      'Annual preventive oral assessment starting at age two',
    ],
    leadDoctorId: 'dr-marcus-chen',
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Sterile clinical suite equipped for veterinary dental radiography and oral care',
    illustrationKey: 'dental',
    faqs: [
      {
        question: 'Why is anesthesia required for veterinary dental cleaning?',
        answer:
          'Thorough subgingival cleaning and full-mouth dental X-rays cannot be safely or painlessly performed while an animal is awake. Controlled anesthesia protects the airway and eliminates stress.',
      },
    ],
  },
  {
    id: 'dermatology-and-skin-care',
    slug: 'dermatology-and-skin-care',
    number: '06',
    title: 'Dermatology & Skin Care',
    category: 'Specialized Care',
    shortDescription:
      'Targeted diagnostics and relief for chronic allergies, recurrent ear infections, coat thinning, and dermatologic flare-ups.',
    seoTitle: 'Veterinary Dermatology & Allergy Care | Veridian Veterinary Medical Center',
    seoDescription:
      'Evidence-based veterinary dermatology for itchy skin, food and environmental allergies, and chronic otitis in dogs and cats.',
    fullOverview:
      'Persistent scratching, paw licking, and recurring ear infections significantly diminish a pet’s quality of life. We pinpoint root causes using skin cytology, fungal cultures, allergy elimination trials, and targeted biologics.',
    clinicalHighlights: [
      'In-house skin scrapings, tape cytology, and otoscopic ear exams',
      'Targeted immunomodulatory therapies for atopic dermatitis',
      'Structured hypoallergenic diet elimination protocols',
      'Medicated dermatologic barrier repair regimens',
    ],
    whenToBook: [
      'Frequent paw chewing, facial rubbing, or seasonal itching',
      'Head shaking, dark ear discharge, or odor',
      'Hot spots, hair loss, or flaky patches on the coat',
    ],
    leadDoctorId: 'dr-priya-nair',
    image: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
    imageAlt: 'Veterinarian examining a golden retriever coat and skin health',
    illustrationKey: 'dermatology',
    faqs: [
      {
        question: 'Can you distinguish between food and environmental allergies?',
        answer:
          'Yes. Our dermatology workup evaluates symptom seasonality, skin cytology, and guided diet trials to isolate food sensitivities from environmental allergens.',
      },
    ],
  },
  {
    id: 'pet-nutrition',
    slug: 'pet-nutrition',
    number: '07',
    title: 'Pet Nutrition',
    category: 'Specialized Care',
    shortDescription:
      'Science-backed clinical nutrition planning for life-stage growth, healthy weight management, renal support, and digestive balance.',
    seoTitle: 'Veterinary Pet Nutrition Counseling | Veridian Veterinary Medical Center',
    seoDescription:
      'Personalized veterinary nutrition plans for weight management, digestive health, allergies, and therapeutic life-stage diets.',
    fullOverview:
      'Optimal nutrition underpins longevity, joint resilience, and immune vitality. Our doctors assess body condition scores, caloric requirements, and medical history to craft practical, balanced feeding plans.',
    clinicalHighlights: [
      'Caloric & macronutrient calculation for puppies, adults, and seniors',
      'Therapeutic diet formulation for renal, hepatic, or GI sensitivities',
      'Structured, safe weight-loss tracking without nutrient deficits',
      'Evidence-based review of commercial, fresh, or home-prepared diets',
    ],
    whenToBook: [
      'Gradual weight gain or unexplained weight loss',
      'Chronic soft stool, picky appetite, or food intolerance',
      'Transitioning from puppy/kitten food to adult or senior formulas',
    ],
    leadDoctorId: 'dr-elena-vance',
    image: '/src/assets/images/conversion_vet_pets_1794997161919.jpg',
    imageAlt: 'Healthy dog and cat resting peacefully with veterinarian in wellness lounge',
    illustrationKey: 'nutrition',
    faqs: [
      {
        question: 'Do you review homemade or raw feeding plans?',
        answer:
          'Yes. We evaluate nutritional completeness, calcium-to-phosphorus ratios, and micronutrient balance so any feeding approach safely supports your pet.',
      },
    ],
  },
  {
    id: 'preventive-healthcare',
    slug: 'preventive-healthcare',
    number: '08',
    title: 'Preventive Healthcare',
    category: 'Preventive & Wellness',
    shortDescription:
      'Year-round parasite prevention, senior metabolic screenings, blood pressure monitoring, and proactive longevity planning.',
    seoTitle: 'Preventive Pet Healthcare | Veridian Veterinary Medical Center',
    seoDescription:
      'Comprehensive preventive veterinary programs including parasite control, senior blood panels, and wellness exams.',
    fullOverview:
      'Animals instinctively mask discomfort until illness advances. Through structured annual and semi-annual wellness diagnostics, heartworm and tick defense, and senior mobility checks, we preserve years of comfortable companionship.',
    clinicalHighlights: [
      'Year-round flea, tick, heartworm, and intestinal parasite defense',
      'Early kidney, liver, and endocrine biomarker panels',
      'Feline and canine blood pressure & cardiac screenings',
      'Osteoarthritis early-detection and joint preservation plans',
    ],
    whenToBook: [
      'Every 12 months for healthy adult dogs and cats',
      'Every 6 months for senior companions (ages 7+)',
      'Seasonal parasite prevention updates',
    ],
    leadDoctorId: 'dr-elena-vance',
    image: '/src/assets/images/service_diagnostics_cat_1794997157486.jpg',
    imageAlt: 'Veterinarian performing preventive diagnostic screening on an adult cat',
    illustrationKey: 'preventive',
    faqs: [
      {
        question: 'At what age is my pet considered a senior?',
        answer:
          'Cats and small-to-medium dogs typically enter senior care around age 7, while giant-breed dogs benefit from senior screening starting at age 5 or 6.',
      },
    ],
  },
  {
    id: 'emergency-veterinary-care',
    slug: 'emergency-veterinary-care',
    number: '09',
    title: 'Emergency Veterinary Care',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Rapid triage, oxygen stabilization, intravenous fluid therapy, and urgent diagnostics during all clinical operating hours.',
    seoTitle: 'Urgent & Emergency Veterinary Care | Veridian Veterinary Medical Center',
    seoDescription:
      'Same-day urgent veterinary triage, stabilization, toxin intervention, and emergency diagnostics during clinic hours.',
    fullOverview:
      'When unexpected injuries, sudden collapse, toxin ingestion, or acute respiratory distress occur, minutes matter. Our clinical team prioritizes urgent arrivals immediately with oxygen therapy, IV stabilization, and rapid ultrasound triage.',
    clinicalHighlights: [
      'Immediate nursing triage upon arrival during operating hours',
      'Oxygen therapy, IV catheterization, and shock stabilization',
      'Acute toxin ingestion decontamination and antidote protocols',
      'Laceration repair and urgent pain management',
    ],
    whenToBook: [
      'Suspected ingestion of chocolate, grapes, lilies, or medications',
      'Labored breathing, pale gums, collapse, or repeated vomiting',
      'Acute lacerations, sudden lameness, or eye trauma',
    ],
    leadDoctorId: 'dr-marcus-chen',
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Emergency stabilization and monitoring suite ready for urgent veterinary triage',
    illustrationKey: 'emergency',
    faqs: [
      {
        question: 'Should I call ahead before arriving for urgent care?',
        answer:
          'Calling ahead allows our triage nurses to prepare oxygen, stabilization equipment, and an isolated exam room before you step through the door.',
      },
    ],
  },
  {
    id: 'puppy-and-kitten-healthcare',
    slug: 'puppy-and-kitten-healthcare',
    number: '10',
    title: 'Puppy & Kitten Healthcare',
    category: 'Specialized Care',
    shortDescription:
      'Foundational wellness visits, congenital screening, gentle socialization handling, deworming, and microchipping for young pets.',
    seoTitle: 'Puppy & Kitten Veterinary Care | Veridian Veterinary Medical Center',
    seoDescription:
      'First vet visits for puppies and kittens: gentle exams, vaccination series, deworming, microchipping, and nutrition guidance.',
    fullOverview:
      'A pet’s first clinic visits shape how they feel about veterinary care for life. We pair thorough congenital checks and structured immunization milestones with positive-reinforcement treats and unhurried handling.',
    clinicalHighlights: [
      'Complete congenital heart, palate, and orthopedic evaluations',
      'Staged puppy and kitten immunization & deworming calendar',
      'ISO-compliant painless microchip registration',
      'House-training, socialization, and nutrition milestones guide',
    ],
    whenToBook: [
      'Within 72 hours of bringing home a new puppy or kitten',
      'Every 3–4 weeks between ages 8 and 16 weeks for boosters',
      'Pre-spay/neuter developmental assessment',
    ],
    leadDoctorId: 'dr-priya-nair',
    image: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    imageAlt: 'Smiling veterinarian cradling a golden puppy and tabby kitten',
    illustrationKey: 'puppy-kitten',
    faqs: [
      {
        question: 'What should I bring to my puppy or kitten’s first visit?',
        answer:
          'Please bring any prior adoption or breeder vaccine records, a fresh stool sample if available, and a favorite small treat or blanket.',
      },
    ],
  },
];

export const VETERINARY_DOCTORS: VeterinaryDoctor[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    qualification: 'DVM, DACVIM (Small Animal Internal Medicine)',
    specialization: 'Medical Director & Internal Medicine Specialist',
    yearsExperience: 14,
    areasOfExpertise: [
      'Complex Internal Medicine',
      'Abdominal Ultrasonography',
      'Endocrine & Renal Disorders',
      'Geriatric Preventive Protocols',
    ],
    availability: 'Mon, Tue, Thu, Fri · 08:30 AM – 05:30 PM',
    portrait: '/src/assets/images/doctor_elena_portrait_1794997157832.jpg',
    portraitAlt: 'Portrait of Dr. Elena Vance in a dark forest green veterinary coat',
    clinicalPhilosophy:
      'Every diagnostic workup begins by listening carefully to the person who knows the patient best—their pet parent.',
    education: 'University of California, Davis School of Veterinary Medicine',
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen',
    qualification: 'DVM, MS, DACVS-SA',
    specialization: 'Lead Veterinary Surgeon & Dental Specialist',
    yearsExperience: 12,
    areasOfExpertise: [
      'Soft-Tissue & Minimally Invasive Surgery',
      'Veterinary Dentistry & Oral Surgery',
      'Orthopedic Stabilization',
      'Multimodal Pain Management',
    ],
    availability: 'Tue, Wed, Thu, Sat · 09:00 AM – 06:00 PM',
    portrait: '/src/assets/images/doctor_marcus_portrait_1794997186906.jpg',
    portraitAlt: 'Portrait of Dr. Marcus Chen wearing sage green surgical scrubs',
    clinicalPhilosophy:
      'Surgical precision must always be matched by gentle pre-operative calm and attentive post-operative recovery nursing.',
    education: 'Cornell University College of Veterinary Medicine',
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    qualification: 'DVM, DABVP (Feline Practice)',
    specialization: 'Feline Medicine, Dermatology & Pediatric Care',
    yearsExperience: 10,
    areasOfExpertise: [
      'Fear-Free Feline Healthcare',
      'Dermatology & Allergy Management',
      'Puppy & Kitten Wellness',
      'Preventive Immunology',
    ],
    availability: 'Mon, Wed, Fri, Sun · 09:00 AM – 06:00 PM',
    portrait: '/src/assets/images/doctor_priya_portrait_1794997161011.jpg',
    portraitAlt: 'Portrait of Dr. Priya Nair in a white clinical coat inside the botanical hospital',
    clinicalPhilosophy:
      'Low-stress handling is not an optional luxury—it produces more accurate vital signs and builds lifelong clinical trust.',
    education: 'University of Pennsylvania School of Veterinary Medicine',
  },
];

export const FACILITY_SPACES: FacilitySpace[] = [
  {
    id: 'consultation-rooms',
    number: '01',
    title: 'Veterinary Consultation Rooms',
    subtitle: 'Species-separated, acoustically calm suites',
    description:
      'Designed with warm architectural timber, non-slip examination tables, and dedicated feline-only suites free from canine scents.',
    specs: ['Acoustic wall dampening', 'Canine & Feline zone separation', 'Warm natural daylight'],
    image: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
    imageAlt: 'Calm sunlit veterinary consultation suite with examination table',
  },
  {
    id: 'diagnostic-lab',
    number: '02',
    title: 'Diagnostic Laboratory',
    subtitle: 'Same-visit hematology, ultrasound & digital X-ray',
    description:
      'Point-of-care hematology analyzers, high-resolution Doppler ultrasound, and low-dose digital radiography deliver clear answers within minutes.',
    specs: ['15-minute hematology panels', 'High-definition ultrasound', 'Digital radiology suite'],
    image: '/src/assets/images/service_diagnostics_cat_1794997157486.jpg',
    imageAlt: 'Veterinary diagnostic imaging and ultrasound laboratory',
  },
  {
    id: 'surgical-theatre',
    number: '03',
    title: 'Surgical Theatre',
    subtitle: 'Positive-pressure sterile operating environment',
    description:
      'Equipped with heated hydraulic operating tables, multi-parameter anesthesia monitors, and medical-grade HEPA air filtration.',
    specs: ['HEPA positive-pressure airflow', 'Continuous ECG & EtCO2', 'Dedicated dental radiography'],
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Sterile modern veterinary surgical theatre with monitoring equipment',
  },
  {
    id: 'recovery-area',
    number: '04',
    title: 'Pet Recovery Area',
    subtitle: 'Heated, glass-fronted post-operative suites',
    description:
      'Patients wake up gently on warmed bedding under direct line-of-sight observation from our nursing station.',
    specs: ['Radiant floor warmth', 'Oxygen-ready kennels', '1:1 post-op nursing visibility'],
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Quiet glass-fronted veterinary recovery kennels adjacent to nursing care',
  },
  {
    id: 'vaccination-facilities',
    number: '05',
    title: 'Vaccination Facilities',
    subtitle: 'Cold-chain biologic storage & quiet immunization care',
    description:
      'Dedicated wellness preparation room with continuously logged medical refrigeration and gentle distraction-assisted immunization.',
    specs: ['24/7 monitored cold chain', 'Single-use sterile biologics', 'Dedicated wellness bay'],
    image: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    imageAlt: 'Gentle puppy and kitten wellness and vaccination examination',
  },
  {
    id: 'observation-area',
    number: '06',
    title: 'Pet Observation Area',
    subtitle: 'Tranquil day-ward monitoring & lounge comfort',
    description:
      'Calm glass-enclosed day hospitalization suites with separate dog and cat wings for fluid therapy and steady clinical observation.',
    specs: ['Separate dog & cat wards', 'Infusion pump monitoring', 'Dimmed circadian lighting'],
    image: '/src/assets/images/conversion_vet_pets_1794997161919.jpg',
    imageAlt: 'Calm sunlit pet observation lounge with dog and cat',
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Qualified Veterinary Professionals',
    description:
      'Board-trained clinicians and credentialed veterinary nurses upholding rigorous international medical standards.',
  },
  {
    number: '02',
    title: 'Personalized Medical Attention',
    description:
      'Unhurried appointments designed around your companion’s temperament, breed history, and individual comfort.',
  },
  {
    number: '03',
    title: 'Modern Diagnostic Facilities',
    description:
      'On-site blood chemistry, digital X-ray, and ultrasound eliminate multi-day waiting when clarity matters most.',
  },
  {
    number: '04',
    title: 'Hygienic Clinical Environment',
    description:
      'Hospital-grade sterilization, HEPA-filtered air zones, and species-separated suites prevent cross-contamination.',
  },
  {
    number: '05',
    title: 'Transparent Treatment Guidance',
    description:
      'Clear explanations of every diagnostic option and upfront itemized care plans before any procedure proceeds.',
  },
  {
    number: '06',
    title: 'Compassionate Pet Handling',
    description:
      'Fear-free restraint techniques, warm towels, and calm voices ensure visits feel safe rather than overwhelming.',
  },
] as const;

export const CARE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Schedule an Appointment',
    description:
      'Choose your preferred doctor, service, and time window online or via WhatsApp in under two minutes.',
    note: 'Instant booking confirmation & pre-visit checklist',
  },
  {
    step: '02',
    title: 'Meet Our Veterinary Doctor',
    description:
      'Settle into a quiet canine or feline consultation room where your veterinarian listens to your observations and performs a gentle exam.',
    note: 'Unhurried 30-minute medical evaluation',
  },
  {
    step: '03',
    title: 'Get the Right Diagnosis',
    description:
      'When needed, in-house laboratory testing, digital imaging, or ultrasound provides clear answers during the same visit.',
    note: 'Evidence-based clarity without guesswork',
  },
  {
    step: '04',
    title: 'Follow a Personalized Care Plan',
    description:
      'Leave with a written care summary, tailored medication or nutrition schedule, and proactive follow-up check-ins.',
    note: 'Ongoing clinician support at home',
  },
] as const;

export const PET_HEALTH_ARTICLES: PetHealthArticle[] = [
  {
    id: 'essential-vaccinations-dogs',
    slug: 'essential-vaccinations-for-dogs',
    title: 'Essential Vaccinations for Dogs: Core vs. Lifestyle Protection',
    category: 'Preventive Medicine',
    publishedAt: 'November 12, 2026',
    readTime: '5 min read',
    excerpt:
      'Understanding how maternal antibodies fade in puppies and which core and lifestyle vaccines protect dogs throughout adulthood.',
    image: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    imageAlt: 'Puppy and kitten wellness checkup at Veridian Veterinary',
    authorName: 'Dr. Priya Nair, DVM',
    authorCredential: 'DABVP (Feline & Preventive Care)',
    paragraphs: [
      'Core canine vaccinations—including Rabies and the DHPP combination (Distemper, Adenovirus, Parvovirus, and Parainfluenza)—protect against severe, widespread, and potentially fatal viral diseases regardless of whether a dog lives in an urban apartment or rural home.',
      'Puppies require a carefully timed series every 3 to 4 weeks starting at 6 to 8 weeks of age until at least 16 weeks old. Because antibodies passed through mother’s milk gradually wear off on an unpredictable timeline, completing the final booster after 16 weeks is critical for lasting immunity.',
      'Beyond core immunizations, lifestyle vaccines such as Bordetella, Leptospirosis, and Canine Influenza are recommended based on real-world exposure—such as daycare visits, hiking near freshwater trails, or grooming salons.',
    ],
  },
  {
    id: 'common-cat-health-problems',
    slug: 'common-cat-health-problems',
    title: 'Common Cat Health Problems Every Feline Parent Should Spot Early',
    category: 'Feline Care',
    publishedAt: 'November 08, 2026',
    readTime: '6 min read',
    excerpt:
      'Cats instinctively conceal discomfort. Learn the quiet behavioral shifts that signal dental pain, urinary stress, or kidney changes.',
    image: '/src/assets/images/service_diagnostics_cat_1794997157486.jpg',
    imageAlt: 'Veterinary specialist performing a gentle ultrasound on an adult tabby cat',
    authorName: 'Dr. Priya Nair, DVM',
    authorCredential: 'Feline Specialist',
    paragraphs: [
      'Because domestic cats retain the survival instincts of solitary hunters, they rarely vocalize chronic discomfort. Instead, illness often appears as subtle changes in routine—sleeping in unusual corners, jumping lower onto counters, or grooming less along the lower back.',
      'Three conditions account for a large share of adult feline clinic visits: periodontal tooth resorption, feline lower urinary tract disease (FLUTD), and early chronic kidney disease (CKD). Frequent trips to the litter box with minimal output should always be treated as an urgent medical priority, especially in male cats.',
      'Routine annual blood pressure checks and symmetric dimethylarginine (SDMA) kidney screening allow us to support feline organ health years before outward symptoms become severe.',
    ],
  },
  {
    id: 'understanding-pet-nutrition',
    slug: 'understanding-pet-nutrition',
    title: 'Understanding Pet Nutrition: Reading Labels Beyond Marketing Claims',
    category: 'Nutrition',
    publishedAt: 'November 02, 2026',
    readTime: '5 min read',
    excerpt:
      'How to evaluate AAFCO nutritional adequacy statements, caloric density, and protein bioavailability for dogs and cats.',
    image: '/src/assets/images/conversion_vet_pets_1794997161919.jpg',
    imageAlt: 'Healthy golden retriever and cat resting beside a veterinarian',
    authorName: 'Dr. Elena Vance, DVM',
    authorCredential: 'DACVIM Internal Medicine',
    paragraphs: [
      'Front-of-bag buzzwords like "holistic" or "ancestral" are unregulated marketing terms. Instead, look straight to the Nutritional Adequacy Statement on the back panel confirming the diet meets complete and balanced standards for your pet’s specific life stage.',
      'Even a high-quality diet causes harm if portioned inaccurately. Measuring meals with a digital kitchen scale rather than a scoop—and accounting for training treats within 10% of daily calories—helps prevent osteoarthritis, diabetes, and cardiovascular strain.',
      'For pets managing sensitive digestion, chronic kidney changes, or food allergies, veterinary therapeutic formulations offer clinically tested nutrient profiles calibrated to ease organ workload.',
    ],
  },
  {
    id: 'early-signs-pet-needs-vet',
    slug: 'early-signs-your-pet-needs-a-vet',
    title: '7 Early Signs Your Pet Needs a Veterinary Evaluation',
    category: 'Clinical Guidance',
    publishedAt: 'October 26, 2026',
    readTime: '4 min read',
    excerpt:
      'From subtle increases in thirst to stiffness after naps, recognizing early clinical clues keeps minor concerns from escalating.',
    image: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
    imageAlt: 'Veterinarian examining a golden retriever in a sunlit clinic room',
    authorName: 'Dr. Elena Vance, DVM',
    authorCredential: 'Medical Director',
    paragraphs: [
      'Pet parents know their companions’ normal rhythms better than anyone else. When a dog suddenly drinks twice as much water or a cat begins hiding under the bed after meals, those shifts carry diagnostic value.',
      'Key early warning signs include: uncharacteristic lethargy lasting over 24 hours, persistent bad breath or reluctance to crunch dry food, increased water consumption, repeated vomiting or diarrhea, sudden lameness, changes in breathing rate at rest, and new lumps that grow or change texture.',
      'Bringing a brief timeline or short smartphone video of intermittent symptoms—like a subtle limp or reverse sneeze—helps our medical team pinpoint the cause far faster.',
    ],
  },
  {
    id: 'puppy-healthcare-guide',
    slug: 'puppy-healthcare-guide',
    title: 'The First 16 Weeks: A Practical Puppy Healthcare Guide',
    category: 'Puppy & Kitten',
    publishedAt: 'October 19, 2026',
    readTime: '6 min read',
    excerpt:
      'A milestone-by-milestone checklist covering first exams, parasite clearance, safe socialization windows, and dental eruption.',
    image: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    imageAlt: 'Veterinarian holding a young puppy and kitten',
    authorName: 'Dr. Marcus Chen, DVM',
    authorCredential: 'Lead Surgeon & Wellness Advisor',
    paragraphs: [
      'The first four months of a puppy’s life represent an extraordinary developmental window. Early veterinary checkups verify normal heart sounds, umbilical closure, bite alignment, and orthopedic hip and patella development.',
      'Safe socialization does not mean waiting in complete isolation until 16 weeks; it means pairing positive, controlled introductions to new surfaces, gentle sounds, and vaccinated adult dogs in clean environments while staying clear of high-traffic public dog parks until boosters are complete.',
      'Starting gentle paw, ear, and toothbrush handling at home during puppyhood builds lifelong confidence at the veterinary clinic.',
    ],
  },
  {
    id: 'preventive-pet-health-checkups',
    slug: 'preventive-pet-health-checkups',
    title: 'Why Preventive Pet Health Checkups Add Healthy Years',
    category: 'Longevity',
    publishedAt: 'October 11, 2026',
    readTime: '5 min read',
    excerpt:
      'How baseline blood chemistry, dental grading, and body condition tracking catch silent internal changes early.',
    image: '/src/assets/images/service_surgical_suite_1794997162651.jpg',
    imageAlt: 'Modern veterinary clinical care and monitoring environment',
    authorName: 'Dr. Marcus Chen, DVM',
    authorCredential: 'DACVS-SA',
    paragraphs: [
      'A single calendar year represents roughly five to seven physiological years for a dog or cat. Annual examinations for adults—and semi-annual visits for seniors—establish an individualized baseline for liver enzymes, kidney filtration, red blood cell counts, and dental tartar.',
      'When we compare this year’s lab values against your own pet’s healthy baseline rather than just broad population ranges, tiny upward trends become visible long before clinical illness sets in.',
      'Preventive care is almost always gentler on your pet, less invasive, and far more predictable financially than emergency intervention.',
    ],
  },
];

export const CLINIC_FAQS = [
  {
    question: 'Do you have separate waiting and exam spaces for cats and dogs?',
    answer:
      'Yes. Veridian Veterinary Medical Center was architecturally planned with acoustically separated canine and feline lounges and dedicated feline examination suites equipped with calming pheromone diffusers.',
  },
  {
    question: 'What happens if my pet needs bloodwork or an ultrasound during the visit?',
    answer:
      'Our on-site diagnostic laboratory runs complete blood chemistry, hematology, cytology, digital X-rays, and abdominal ultrasound during the same appointment—typically delivering lab results in 15 to 20 minutes.',
  },
  {
    question: 'Will I receive a clear cost estimate before any diagnostics or surgery?',
    answer:
      'Always. After your veterinarian completes the physical exam, we review every recommended step and provide a transparent written estimate for your approval before proceeding.',
  },
  {
    question: 'Can I request a specific veterinary doctor when booking?',
    answer:
      'Yes. You can select Dr. Elena Vance, Dr. Marcus Chen, or Dr. Priya Nair in our booking form or ask our care coordinator for continuity with your preferred clinician.',
  },
  {
    question: 'How do you handle urgent or same-day sick pet appointments?',
    answer:
      'We reserve dedicated daily triage slots during operating hours (Monday–Friday 8 AM–8 PM, Weekends 9 AM–6 PM). Call us ahead of arrival so our nursing team can prepare an exam room immediately.',
  },
];
