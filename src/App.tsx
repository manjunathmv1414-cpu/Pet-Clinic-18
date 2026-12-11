import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  Mail,
  Clock,
  MessageCircle,
  ChevronDown,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Check,
  Expand,
} from 'lucide-react';
import {
  CLINIC_INFO,
  HERO_MEDIA,
  CONVERSION_MEDIA,
  EXPERTISE_PILLARS,
  VETERINARY_SERVICES,
  VETERINARY_DOCTORS,
  FACILITY_SPACES,
  TRUST_PILLARS,
  CARE_PROCESS_STEPS,
  PET_HEALTH_ARTICLES,
  CLINIC_FAQS,
  type ServiceCategory,
  type VeterinaryDoctor,
  type PetHealthArticle,
} from './data/clinicData';
import {
  VeridianLogoMark,
  PawContourBackdrop,
  DogCatLineIllustration,
  ServiceLineArt,
} from './components/VetIllustrations';
import { ResilientImage } from './components/ResilientImage';
import { PetParentExperiences } from './components/PetParentExperiences';
import { ClinicMap } from './components/ClinicMap';
import { AppointmentForm } from './components/AppointmentForm';
import { ServiceLandingPage } from './components/ServiceLandingPage';
import {
  BookingModal,
  DoctorProfileModal,
  ArticleReaderModal,
  FacilityLightboxModal,
  LegalPolicyModal,
} from './components/ClinicModals';

const HOMEPAGE_SEO = {
  title: 'Veridian Veterinary Medical Center – Pet Healthcare',
  description:
    'Expert veterinary care, advanced diagnostics, surgery, and compassionate preventive treatment for dogs and cats at Veridian Veterinary Medical Center.',
};

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#facilities' },
  { label: 'Pet Health', href: '#resources' },
  { label: 'Contact', href: '#contact' },
] as const;

type ServiceFilter = 'All' | ServiceCategory;

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('All');
  const [activeFacilityIdx, setActiveFacilityIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  // Modal states
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDefaults, setBookingDefaults] = useState<{
    service?: string;
    doctor?: string;
  }>({});
  const [selectedDoctor, setSelectedDoctor] = useState<VeterinaryDoctor | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<PetHealthArticle | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Resolve dedicated SEO service landing page if URL matches /services/:slug
  const matchedServiceSlug = currentPath.startsWith('/services/')
    ? currentPath.replace('/services/', '').replace(/\/$/, '')
    : null;
  const activeServicePage = matchedServiceSlug
    ? VETERINARY_SERVICES.find((s) => s.slug === matchedServiceSlug) || null
    : null;

  useEffect(() => {
    if (!activeServicePage) {
      document.title = HOMEPAGE_SEO.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', HOMEPAGE_SEO.description);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', HOMEPAGE_SEO.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', HOMEPAGE_SEO.description);
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', window.location.origin + '/');
    }
  }, [activeServicePage]);

  const navigateToHomeSection = (hash: string) => {
    setMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToService = (slug: string) => {
    setMobileMenuOpen(false);
    const nextUrl = `/services/${slug}`;
    window.history.pushState({}, '', nextUrl);
    setCurrentPath(nextUrl);
  };

  const openBooking = (service?: string, doctor?: string) => {
    setBookingDefaults({ service, doctor });
    setBookingModalOpen(true);
  };

  const filteredServices =
    serviceFilter === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === serviceFilter);

  const activeFacility = FACILITY_SPACES[activeFacilityIdx] || FACILITY_SPACES[0];

  const isHeaderSolid = scrolled || Boolean(activeServicePage);

  return (
    <div className="min-h-screen bg-[#F8F6EF] text-[#252D2B] flex flex-col">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 01: PREMIUM FLOATING STICKY NAVIGATION                      */}
      {/* =================================================================== */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          gmpQuotaExceeded ? 'top-10' : 'top-0'
        } ${
          isHeaderSolid
            ? 'bg-[#F8F6EF]/95 backdrop-blur-md border-b border-[#E9E9E2] py-3.5 shadow-[0_6px_24px_-12px_rgba(22,78,67,0.12)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToHomeSection('#home');
            }}
            className="inline-flex items-center gap-2.5 text-[#164E43] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E43] rounded-lg"
          >
            <VeridianLogoMark className="w-8 h-8 text-[#164E43]" />
            <span className="font-display font-extrabold text-xl tracking-tight">
              Veridian
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#252D2B]/85"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHomeSection(item.href);
                }}
                className="relative py-1 hover:text-[#164E43] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#164E43] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Phone & Primary CTA */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E43] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-full bg-[#164E43] text-[#F8F6EF] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-[#164E43]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-[#164E43]/20 bg-white/80 backdrop-blur flex items-center justify-center text-[#164E43] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F8F6EF] border-b border-[#E9E9E2] px-6 py-6 shadow-lg">
            <nav className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToHomeSection(item.href);
                  }}
                  className="py-2 text-base font-display font-semibold text-[#164E43] border-b border-[#E9E9E2]/60"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#164E43]/25 bg-white py-3 text-sm font-semibold text-[#164E43]"
              >
                <Phone className="w-4 h-4" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking();
                }}
                className="rounded-full bg-[#164E43] text-[#F8F6EF] py-3 text-sm font-semibold cursor-pointer"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {activeServicePage ? (
          <ServiceLandingPage
            service={activeServicePage}
            onNavigateHome={() => navigateToHomeSection('#home')}
            onSelectService={navigateToService}
            onOpenBookingModal={openBooking}
          />
        ) : (
          <>
            {/* =============================================================== */}
            {/* SECTION 02: CINEMATIC ASYMMETRICAL HERO EXPERIENCE              */}
            {/* =============================================================== */}
            <section
              id="home"
              className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F6EF]"
            >
              {/* Subtle Organic Background Shapes & Paw Contour Line Art */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full bg-[#E8F0E6] blur-3xl opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 -left-24 w-[340px] h-[340px] rounded-full bg-[#F4C8B5]/35 blur-3xl"
              />
              <PawContourBackdrop className="pointer-events-none hidden lg:block absolute top-24 left-1/3 w-52 h-52 text-[#A8C5A0]" />

              <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
                  {/* Left Typographic Column (~42%) */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5 flex flex-col justify-center py-4 lg:pr-4"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span className="h-[1px] w-8 bg-[#164E43]/40" aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]">
                        COMPASSIONATE CARE FOR EVERY PAW
                      </p>
                    </div>

                    <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.45rem] leading-[1.05] tracking-tight text-[#164E43] text-balance">
                      BETTER CARE.
                      <br />
                      HEALTHIER PAWS.
                      <br />
                      HAPPIER LIVES.
                    </h1>

                    <p className="mt-6 text-base sm:text-lg text-[#252D2B]/80 leading-relaxed max-w-md">
                      Expert veterinary care, advanced diagnostics, and compassionate treatment for
                      every stage of your pet&apos;s life.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => openBooking()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#D6E8A5] text-[#164E43] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wide hover:bg-[#164E43] hover:text-[#F8F6EF] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        BOOK A CONSULTATION
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateToHomeSection('#services')}
                        className="inline-flex items-center gap-2 rounded-full border border-[#164E43]/25 bg-white/80 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#164E43] hover:bg-[#E8F0E6] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        EXPLORE OUR SERVICES
                      </button>
                    </div>

                    {/* Floating Direct Appointment Card */}
                    <div className="mt-10 rounded-3xl bg-white border border-[#E9E9E2] p-5 max-w-md flex items-center justify-between gap-4 shadow-[0_12px_36px_-18px_rgba(22,78,67,0.2)]">
                      <div>
                        <p className="text-xs font-semibold text-[#164E43]">
                          Same-Day Clinical Appointments
                        </p>
                        <p className="text-xs text-[#252D2B]/70 mt-0.5">
                          Dedicated canine &amp; feline care suites · Open 7 days
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking()}
                        className="rounded-full bg-[#164E43] text-[#F8F6EF] px-4 py-2 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Reserve Slot
                      </button>
                    </div>
                  </motion.div>

                  {/* Right Asymmetrical Full-Bleed Organic Photograph (~58-60%) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7 relative flex flex-col"
                  >
                    <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]">
                      {/* Soft Muted Peach & Sage framing accents */}
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-5 -left-5 w-44 h-44 rounded-[3rem] bg-[#F4C8B5]/55 -z-0"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -top-4 -right-4 w-56 h-56 rounded-full bg-[#A8C5A0]/35 -z-0"
                      />

                      <div className="relative z-10 w-full h-full overflow-hidden rounded-[2.5rem] rounded-tl-[7rem] rounded-br-[6rem] border border-[#E9E9E2] bg-[#E8F0E6]">
                        <ResilientImage
                          src={HERO_MEDIA.image}
                          alt={HERO_MEDIA.alt}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#164E43]/35 via-transparent to-transparent" />
                      </div>

                      {/* Floating Medical Information Card */}
                      <div className="relative sm:absolute sm:bottom-6 sm:right-6 z-20 mt-4 sm:mt-0 rounded-2xl bg-[#F8F6EF]/95 backdrop-blur-md border border-[#E9E9E2] p-4 sm:max-w-[260px] shadow-lg">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#E8F0E6] text-[#164E43] flex items-center justify-center shrink-0">
                            <Stethoscope className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-display font-bold text-xs text-[#164E43]">
                              In-House Diagnostics &amp; Imaging
                            </p>
                            <p className="text-xs text-[#252D2B]/75 mt-1 leading-relaxed">
                              Same-visit blood chemistry, ultrasound &amp; digital radiography.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 03: VETERINARY EXPERTISE & TRUST                        */}
            {/* =============================================================== */}
            <section id="about" className="py-24 lg:py-32 bg-white border-y border-[#E9E9E2]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                      Medical Philosophy
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                      MORE THAN A CLINIC. A PARTNER IN YOUR PET&apos;S HEALTH.
                    </h2>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base text-[#252D2B]/80 leading-relaxed">
                      Veridian Veterinary Medical Center pairs hospital-grade medical precision with
                      a calm, botanical clinical environment—designed so dogs and cats experience
                      attentive healthcare without sensory overwhelm.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E9E9E2] rounded-3xl overflow-hidden border border-[#E9E9E2]">
                  {EXPERTISE_PILLARS.map((pillar, idx) => (
                    <motion.div
                      key={pillar.number}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className="bg-[#F8F6EF] p-8 flex flex-col justify-between min-h-[270px] hover:bg-white transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-display font-extrabold text-4xl text-[#164E43]/25 tabular-nums">
                          {pillar.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-[#E8F0E6] text-[#164E43] flex items-center justify-center">
                          <ServiceLineArt
                            type={
                              idx === 0
                                ? 'preventive'
                                : idx === 1
                                  ? 'diagnostics'
                                  : idx === 2
                                    ? 'consultation'
                                    : 'nutrition'
                            }
                            className="w-6 h-6"
                          />
                        </div>
                      </div>

                      <div className="mt-8">
                        <h3 className="font-display font-bold text-xl text-[#164E43]">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#252D2B]/80 leading-relaxed">
                          {pillar.description}
                        </p>
                        <p className="mt-5 pt-4 border-t border-[#E9E9E2] text-xs font-medium text-[#164E43]/75">
                          {pillar.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 04: VETERINARY MEDICAL SERVICES (ASYMMETRIC SHOWCASE)   */}
            {/* =============================================================== */}
            <section id="services" className="py-24 lg:py-32 bg-[#F8F6EF]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                      Veterinary Medical Services
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                      COMPREHENSIVE CARE FOR EVERY STAGE OF LIFE.
                    </h2>
                  </div>

                  {/* Interactive Category Filter Tabs */}
                  <div
                    role="tablist"
                    aria-label="Filter veterinary services"
                    className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E8F0E6] rounded-2xl self-start lg:self-auto"
                  >
                    {(
                      [
                        'All',
                        'Preventive & Wellness',
                        'Diagnostics & Surgery',
                        'Specialized Care',
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={serviceFilter === tab}
                        onClick={() => setServiceFilter(tab)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          serviceFilter === tab
                            ? 'bg-[#164E43] text-[#F8F6EF]'
                            : 'text-[#164E43]/80 hover:text-[#164E43] hover:bg-white/60'
                        }`}
                      >
                        {tab === 'All' ? 'All Services (10)' : tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Asymmetrical Editorial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                  {filteredServices.map((service, idx) => {
                    // Asymmetrical Rhythm: First 2 items span 6 cols each on desktop; rest vary 4-col / 6-col
                    const isFeatured =
                      serviceFilter === 'All' && (idx === 0 || idx === 1 || idx === 8 || idx === 9);
                    const colSpan = isFeatured ? 'lg:col-span-6' : 'lg:col-span-4';

                    return (
                      <motion.article
                        key={service.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                        className={`${colSpan} group rounded-[2rem] bg-white border border-[#E9E9E2] overflow-hidden flex flex-col justify-between hover:border-[#164E43]/40 transition-colors`}
                      >
                        <div>
                          <div
                            className={`relative overflow-hidden bg-[#E8F0E6] ${
                              isFeatured ? 'h-64 sm:h-72' : 'h-52'
                            }`}
                          >
                            <ResilientImage
                              src={service.image}
                              alt={service.imageAlt}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 right-4 w-11 h-11 rounded-2xl bg-[#F8F6EF]/95 backdrop-blur-sm border border-[#E9E9E2] text-[#164E43] flex items-center justify-center">
                              <ServiceLineArt type={service.illustrationKey} className="w-7 h-7" />
                            </div>
                          </div>

                          <div className="p-6 sm:p-7">
                            <div className="flex items-center gap-2 text-xs text-[#252D2B]/65">
                              <span className="font-mono tabular-nums font-medium text-[#164E43]">
                                {service.number}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{service.category}</span>
                            </div>

                            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#164E43] mt-2">
                              {service.title}
                            </h3>

                            <p className="mt-2.5 text-sm text-[#252D2B]/80 leading-relaxed">
                              {service.shortDescription}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between border-t border-[#E9E9E2]/60 mt-auto">
                          <button
                            type="button"
                            onClick={() => navigateToService(service.slug)}
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#164E43] hover:opacity-75 transition-opacity cursor-pointer py-2"
                          >
                            Explore Service
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </button>

                          <button
                            type="button"
                            onClick={() => openBooking(service.title)}
                            className="text-xs font-medium text-[#252D2B]/70 hover:text-[#164E43] underline underline-offset-4 cursor-pointer"
                          >
                            Book
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 05: MEET OUR VETERINARY DOCTORS                         */}
            {/* =============================================================== */}
            <section id="doctors" className="py-24 lg:py-32 bg-[#E8F0E6]/55 border-y border-[#E9E9E2]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="max-w-2xl mb-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                    Medical Leadership
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                    THE PEOPLE BEHIND EVERY HEALTHY PAW.
                  </h2>
                  <p className="mt-4 text-base text-[#252D2B]/80 leading-relaxed">
                    Experienced, credentialed veterinary clinicians dedicated to clear diagnostic
                    thinking and unhurried bedside warmth.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {VETERINARY_DOCTORS.map((doc, idx) => (
                    <motion.article
                      key={doc.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className="group rounded-[2rem] bg-white border border-[#E9E9E2] overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-80 sm:h-96 overflow-hidden bg-[#F8F6EF]">
                          <ResilientImage
                            src={doc.portrait}
                            alt={doc.portraitAlt}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-6 sm:p-8">
                          <p className="text-xs font-semibold text-[#164E43]/75">
                            {doc.qualification}
                          </p>
                          <h3 className="font-display font-extrabold text-2xl text-[#164E43] mt-1">
                            {doc.name}
                          </h3>
                          <p className="text-sm font-medium text-[#252D2B]/85 mt-1">
                            {doc.specialization}
                          </p>

                          <div className="mt-4 flex items-center gap-2 text-xs text-[#252D2B]/70 pb-5 border-b border-[#E9E9E2]">
                            <span className="font-semibold text-[#164E43] tabular-nums">
                              {doc.yearsExperience} Years Clinical Experience
                            </span>
                          </div>

                          <div className="mt-5 space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#164E43]/65">
                              Areas of Expertise
                            </p>
                            <ul className="space-y-1.5">
                              {doc.areasOfExpertise.map((area) => (
                                <li
                                  key={area}
                                  className="text-xs text-[#252D2B]/85 flex items-center gap-2"
                                >
                                  <span className="w-1 h-1 rounded-full bg-[#164E43]" />
                                  <span>{area}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-5 pt-4 border-t border-[#E9E9E2] flex items-start gap-2 text-xs text-[#252D2B]/75">
                            <Clock className="w-3.5 h-3.5 text-[#164E43] shrink-0 mt-0.5" />
                            <span>{doc.availability}</span>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 sm:px-8 pb-7 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openBooking(undefined, doc.name)}
                          className="flex-1 rounded-full bg-[#164E43] text-[#F8F6EF] py-3 px-4 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Book with {doc.name.split(' ')[1]}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedDoctor(doc)}
                          className="rounded-full border border-[#164E43]/25 bg-[#F8F6EF] text-[#164E43] py-3 px-4 text-xs font-semibold hover:bg-[#E8F0E6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Full Bio
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 06: ADVANCED VETERINARY FACILITIES (IMMERSIVE GALLERY)  */}
            {/* =============================================================== */}
            <section id="facilities" className="py-24 lg:py-32 bg-[#F8F6EF]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                      Clinic Infrastructure &amp; Gallery
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                      MODERN FACILITIES. THOUGHTFUL CARE.
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(activeFacilityIdx)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#164E43]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer self-start lg:self-auto"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    Open Fullscreen Tour
                  </button>
                </div>

                {/* Overlapping Architectural Composition */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left: Facility Switcher List */}
                  <div className="lg:col-span-5 space-y-2.5">
                    {FACILITY_SPACES.map((space, idx) => {
                      const isActive = idx === activeFacilityIdx;
                      return (
                        <button
                          key={space.id}
                          type="button"
                          onClick={() => setActiveFacilityIdx(idx)}
                          className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex items-start gap-4 ${
                            isActive
                              ? 'bg-[#164E43] text-[#F8F6EF] border-[#164E43]'
                              : 'bg-white text-[#252D2B] border-[#E9E9E2] hover:border-[#164E43]/40'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs tabular-nums mt-1 ${
                              isActive ? 'text-[#D6E8A5]' : 'text-[#164E43]/60'
                            }`}
                          >
                            {space.number}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-display font-bold text-base sm:text-lg">
                              {space.title}
                            </h3>
                            <p
                              className={`text-xs mt-1 ${
                                isActive ? 'text-[#F8F6EF]/80' : 'text-[#252D2B]/70'
                              }`}
                            >
                              {space.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Overlapping Visual Composition */}
                  <div className="lg:col-span-7 relative pb-12 sm:pb-16">
                    <div className="relative rounded-[2.5rem] overflow-hidden border border-[#E9E9E2] bg-white aspect-[4/3] shadow-sm">
                      <ResilientImage
                        src={activeFacility.image}
                        alt={activeFacility.imageAlt}
                        className="w-full h-full object-cover transition-opacity duration-300"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(activeFacilityIdx)}
                        aria-label={`Inspect ${activeFacility.title} fullscreen`}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#164E43] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                      >
                        <Expand className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Overlapping Spec Card */}
                    <div className="sm:absolute sm:bottom-0 sm:left-6 sm:right-6 mt-4 sm:mt-0 rounded-3xl bg-white border border-[#E9E9E2] p-6 shadow-[0_18px_40px_-20px_rgba(22,78,67,0.22)]">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono tabular-nums text-[#164E43]/65">
                            Facility {activeFacility.number} of 06
                          </p>
                          <h4 className="font-display font-bold text-xl text-[#164E43] mt-0.5">
                            {activeFacility.title}
                          </h4>
                          <p className="text-sm text-[#252D2B]/80 mt-1.5 max-w-lg">
                            {activeFacility.description}
                          </p>
                        </div>

                        <div className="flex flex-col gap-1.5 shrink-0">
                          {activeFacility.specs.map((spec) => (
                            <span
                              key={spec}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#164E43]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#164E43]" />
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 07: WHY PET PARENTS TRUST US                            */}
            {/* =============================================================== */}
            <section className="py-24 lg:py-32 bg-white border-t border-[#E9E9E2]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Left: Custom Line Art & Editorial Thesis */}
                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                      Our Clinical Promise
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#164E43] text-balance">
                      YOUR PET IS FAMILY. WE TREAT THEM THAT WAY.
                    </h2>
                    <p className="mt-5 text-base text-[#252D2B]/80 leading-relaxed">
                      Every detail—from warm exam surfaces and separate feline waiting lounges to
                      clear itemized estimates—exists to honor the bond between you and your
                      companion.
                    </p>

                    <div className="mt-10 rounded-3xl bg-[#F8F6EF] border border-[#E9E9E2] p-6">
                      <DogCatLineIllustration className="w-full h-auto" />
                      <p className="mt-3 text-xs text-center text-[#164E43]/75 font-medium">
                        Canine &amp; Feline Dual-Species Architecture · Fear-Free Design
                      </p>
                    </div>
                  </div>

                  {/* Right: 6 Trust Pillars */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {TRUST_PILLARS.map((item) => (
                      <div
                        key={item.number}
                        className="rounded-3xl bg-[#F8F6EF]/75 border border-[#E9E9E2] p-6 hover:bg-[#E8F0E6]/45 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-xs font-semibold text-[#164E43]/60 tabular-nums">
                            {item.number}
                          </span>
                          <ShieldCheck className="w-5 h-5 text-[#164E43]" />
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#164E43]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#252D2B]/80 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 08: OUR HEALTHCARE PROCESS (TIMELINE)                   */}
            {/* =============================================================== */}
            <section className="py-24 lg:py-32 bg-[#F8F6EF]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="max-w-2xl mb-16">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                    How Your Visit Flows
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                    CARE THAT FEELS SIMPLE. EXPERTISE YOU CAN TRUST.
                  </h2>
                </div>

                {/* Connected Horizontal Timeline (Desktop) & Vertical Timeline (Mobile) */}
                <div className="relative">
                  {/* Horizontal connector line on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-8 left-8 right-8 h-[1px] bg-[#A8C5A0]"
                  />
                  {/* Vertical connector line on mobile */}
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute top-6 bottom-6 left-7 w-[1px] bg-[#A8C5A0]"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
                    {CARE_PROCESS_STEPS.map((step, idx) => (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        className="relative pl-16 lg:pl-0"
                      >
                        <div className="absolute left-0 top-0 lg:relative lg:mb-6 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#164E43] text-[#D6E8A5] font-display font-extrabold text-lg flex items-center justify-center border-4 border-[#F8F6EF] tabular-nums z-10">
                          {step.step}
                        </div>

                        <div className="rounded-3xl bg-white border border-[#E9E9E2] p-6 lg:min-h-[220px] flex flex-col justify-between">
                          <div>
                            <h3 className="font-display font-bold text-lg text-[#164E43]">
                              {step.title}
                            </h3>
                            <p className="mt-2.5 text-sm text-[#252D2B]/80 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                          <p className="mt-4 pt-3 border-t border-[#E9E9E2] text-xs font-medium text-[#164E43]/75">
                            {step.note}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 09: PET PARENT EXPERIENCES (NO FAKE REVIEWS)            */}
            {/* =============================================================== */}
            <PetParentExperiences />

            {/* =============================================================== */}
            {/* SECTION 10: PET HEALTH & EDUCATIONAL RESOURCES                  */}
            {/* =============================================================== */}
            <section id="resources" className="py-24 lg:py-32 bg-[#F8F6EF]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                      Pet Health Journal
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                      BETTER KNOWLEDGE. HEALTHIER PETS.
                    </h2>
                  </div>
                  <p className="text-sm text-[#252D2B]/75 max-w-sm">
                    Doctor-authored guides covering vaccination, feline wellness, nutrition, and
                    preventive longevity.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {PET_HEALTH_ARTICLES.map((article) => (
                    <article
                      key={article.id}
                      className="group rounded-[2rem] bg-white border border-[#E9E9E2] overflow-hidden flex flex-col justify-between hover:border-[#164E43]/40 transition-colors"
                    >
                      <div>
                        <div className="h-56 overflow-hidden bg-[#E8F0E6]">
                          <ResilientImage
                            src={article.image}
                            alt={article.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="p-6 sm:p-7">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#252D2B]/65">
                            <span className="font-semibold text-[#164E43]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedAt}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>

                          <h3 className="font-display font-bold text-xl text-[#164E43] mt-3 leading-snug">
                            {article.title}
                          </h3>

                          <p className="mt-2.5 text-sm text-[#252D2B]/80 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#E9E9E2]/60 flex items-center justify-between">
                        <span className="text-xs text-[#252D2B]/65">{article.authorName}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(article)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#164E43] hover:underline cursor-pointer"
                        >
                          Read More
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Interactive FAQ Accordion */}
                <div className="mt-24 pt-16 border-t border-[#E9E9E2] grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-2">
                      Clinical Clarity
                    </p>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#164E43]">
                      Frequently Asked Questions
                    </h3>
                    <p className="mt-3 text-sm text-[#252D2B]/75 leading-relaxed">
                      Practical answers regarding species-separated suites, same-day diagnostics,
                      pricing transparency, and urgent triage.
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    {CLINIC_FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div
                          key={faq.question}
                          className="rounded-2xl bg-white border border-[#E9E9E2] overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                          >
                            <span className="font-display font-semibold text-base text-[#164E43]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#164E43] shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-5 text-sm text-[#252D2B]/80 leading-relaxed border-t border-[#E9E9E2]/60 pt-4">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 11: HIGH-IMPACT APPOINTMENT CONVERSION SECTION          */}
            {/* =============================================================== */}
            <section className="py-20 lg:py-28 bg-[#164E43] text-[#F8F6EF] relative overflow-hidden">
              <PawContourBackdrop className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 text-[#A8C5A0]/20" />

              <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6E8A5] mb-4">
                      <Sparkles className="w-4 h-4" />
                      <span>Schedule Care Today</span>
                    </div>

                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-balance">
                      THEIR HEALTH CAN&apos;T WAIT. LET&apos;S TAKE CARE OF IT.
                    </h2>

                    <p className="mt-5 text-base sm:text-lg text-[#F8F6EF]/85 leading-relaxed max-w-xl">
                      Give your furry companion the professional attention, preventive care, and
                      medical support they deserve.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => openBooking()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#D6E8A5] text-[#164E43] px-7 py-4 text-xs sm:text-sm font-bold tracking-wide hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4" />
                        BOOK YOUR APPOINTMENT
                      </button>

                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                          'Hello Veridian Veterinary Medical Center, I would like to book an appointment for my pet.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#F8F6EF]/35 px-6 py-4 text-xs sm:text-sm font-semibold text-[#F8F6EF] hover:bg-white/10 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D6E8A5]" />
                        CONTACT US ON WHATSAPP
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="rounded-[2.5rem] overflow-hidden border border-white/15 aspect-[16/10] bg-[#164E43]">
                      <ResilientImage
                        src={CONVERSION_MEDIA.image}
                        alt={CONVERSION_MEDIA.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* SECTION 12: CONTACT, GOOGLE MAPS & APPOINTMENT ENQUIRY FORM     */}
            {/* =============================================================== */}
            <section id="contact" className="py-24 lg:py-32 bg-[#F8F6EF]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="max-w-2xl mb-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/70 mb-3">
                    Visit Our Medical Center
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
                    CONTACT &amp; CLINIC LOCATION
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left: Clinic Details & Google Maps */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="rounded-3xl bg-white border border-[#E9E9E2] p-6 sm:p-7 space-y-5">
                      <div className="flex items-start gap-3.5">
                        <MapPin className="w-5 h-5 text-[#164E43] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#164E43]/65">
                            Clinic Address
                          </p>
                          <p className="text-sm font-medium text-[#252D2B] mt-1">
                            {CLINIC_INFO.address}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E9E9E2]">
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-[#164E43] shrink-0 mt-1" />
                          <div>
                            <p className="text-xs font-semibold text-[#164E43]/65">Contact Number</p>
                            <a
                              href={CLINIC_INFO.phoneHref}
                              className="text-sm font-semibold text-[#164E43] hover:underline tabular-nums"
                            >
                              {CLINIC_INFO.phoneDisplay}
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MessageCircle className="w-4 h-4 text-[#164E43] shrink-0 mt-1" />
                          <div>
                            <p className="text-xs font-semibold text-[#164E43]/65">WhatsApp Care</p>
                            <a
                              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold text-[#164E43] hover:underline tabular-nums"
                            >
                              {CLINIC_INFO.whatsappDisplay}
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 pt-4 border-t border-[#E9E9E2]">
                        <Mail className="w-4 h-4 text-[#164E43] shrink-0 mt-1" />
                        <div>
                          <p className="text-xs font-semibold text-[#164E43]/65">Email Address</p>
                          <a
                            href={`mailto:${CLINIC_INFO.email}`}
                            className="text-sm font-semibold text-[#164E43] hover:underline"
                          >
                            {CLINIC_INFO.email}
                          </a>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E9E9E2]">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#164E43]/65 mb-2.5">
                          Opening Hours
                        </p>
                        <div className="space-y-2">
                          {CLINIC_INFO.hours.map((row) => (
                            <div
                              key={row.days}
                              className="flex items-center justify-between text-xs sm:text-sm"
                            >
                              <span className="text-[#252D2B]/80">{row.days}</span>
                              <span className="font-mono font-medium text-[#164E43] tabular-nums">
                                {row.hours}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <ClinicMap />
                  </div>

                  {/* Right: Appointment Enquiry Form */}
                  <div className="lg:col-span-7 rounded-[2rem] bg-white border border-[#E9E9E2] p-6 sm:p-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164E43]/70">
                      Appointment Enquiry Form
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#164E43] mt-1 mb-6">
                      Request Your Pet&apos;s Visit
                    </h3>
                    <AppointmentForm />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* =================================================================== */}
      {/* SECTION 13: PREMIUM DEEP FOREST-GREEN FOOTER                        */}
      {/* =================================================================== */}
      <footer className="bg-[#164E43] text-[#F8F6EF] pt-20 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/15">
            {/* Brand & About */}
            <div className="lg:col-span-4 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <VeridianLogoMark className="w-8 h-8 text-[#D6E8A5]" />
                <span className="font-display font-extrabold text-xl tracking-tight">
                  {CLINIC_INFO.brandFull}
                </span>
              </div>
              <p className="text-sm text-[#F8F6EF]/75 leading-relaxed max-w-sm">
                A modern companion animal medical center built on clinical rigor, fear-free patient
                comfort, and deep respect for the families who love them.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {['Instagram', 'Facebook', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#contact');
                    }}
                    className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-[#F8F6EF]/85 hover:bg-white/10 transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Navigation & Doctors */}
            <div className="lg:col-span-2">
              <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#D6E8A5] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F8F6EF]/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToHomeSection(item.href);
                      }}
                      className="hover:text-[#D6E8A5] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Veterinary Services SEO Links */}
            <div className="lg:col-span-3">
              <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#D6E8A5] mb-4">
                Veterinary Services
              </h4>
              <ul className="space-y-2 text-xs text-[#F8F6EF]/80">
                {VETERINARY_SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <a
                      href={`/services/${svc.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToService(svc.slug);
                      }}
                      className="hover:text-[#D6E8A5] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{svc.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Doctors & Contact */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#D6E8A5] mb-3">
                  Our Doctors
                </h4>
                <ul className="space-y-1.5 text-xs text-[#F8F6EF]/80">
                  {VETERINARY_DOCTORS.map((doc) => (
                    <li key={doc.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedDoctor(doc)}
                        className="hover:text-[#D6E8A5] transition-colors cursor-pointer text-left"
                      >
                        {doc.name} — {doc.qualification.split(' ')[0]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#D6E8A5] mb-3">
                  Contact &amp; Directions
                </h4>
                <p className="text-xs text-[#F8F6EF]/80 leading-relaxed">{CLINIC_INFO.address}</p>
                <p className="text-xs text-[#F8F6EF]/85 mt-1.5 tabular-nums">
                  {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.email}
                </p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#D6E8A5] hover:underline"
                >
                  Open in Google Maps
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Closing Brand Statement & Legal */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="font-display font-extrabold text-sm sm:text-base tracking-[0.14em] text-[#D6E8A5]">
              {CLINIC_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#F8F6EF]/70">
              <span>© {new Date().getFullYear()} {CLINIC_INFO.brandFull}</span>
              <button
                type="button"
                onClick={() => setLegalModalType('privacy')}
                className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModalType('terms')}
                className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* FLOATING DESKTOP WHATSAPP & COMPACT MOBILE STICKY CTA (<=15% VH)    */}
      {/* =================================================================== */}
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Veridian Veterinary, I have a question about booking a visit.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact clinic on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-5 py-3 text-xs font-semibold shadow-xl border border-[#D6E8A5]/40 hover:bg-[#164E43]/90 transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#D6E8A5]" />
        <span>WhatsApp Clinic</span>
      </a>

      {/* Mobile Sticky Bottom Bar (Compact 52px height to strictly preserve <= 15% mobile sticky cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-13 bg-[#F8F6EF]/95 backdrop-blur-md border-t border-[#E9E9E2] px-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex-1 h-9 rounded-full bg-[#164E43] text-[#F8F6EF] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#D6E8A5]" />
          Book Visit
        </button>
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-4 rounded-full border border-[#164E43]/25 bg-white text-[#164E43] text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp
        </a>
      </div>

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultService={bookingDefaults.service}
        defaultDoctor={bookingDefaults.doctor}
      />
      <DoctorProfileModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={(doctorName) => openBooking(undefined, doctorName)}
      />
      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookConsultation={() => openBooking('General Veterinary Consultation')}
      />
      <FacilityLightboxModal
        facilities={FACILITY_SPACES}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
      <LegalPolicyModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
