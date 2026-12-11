import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Calendar, Phone, ArrowRight } from 'lucide-react';
import {
  VETERINARY_SERVICES,
  VETERINARY_DOCTORS,
  CLINIC_INFO,
  type VeterinaryService,
} from '../data/clinicData';
import { ServiceLineArt } from './VetIllustrations';
import { ResilientImage } from './ResilientImage';
import { AppointmentForm } from './AppointmentForm';

interface ServiceLandingPageProps {
  service: VeterinaryService;
  onNavigateHome: () => void;
  onSelectService: (slug: string) => void;
  onOpenBookingModal: (serviceTitle?: string, doctorName?: string) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  service,
  onNavigateHome,
  onSelectService,
  onOpenBookingModal,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const leadDoctor =
    VETERINARY_DOCTORS.find((d) => d.id === service.leadDoctorId) || VETERINARY_DOCTORS[0];
  const adjacentServices = VETERINARY_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = service.seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', service.seoDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', service.seoTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', service.seoDescription);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}/services/${service.slug}`);
  }, [service]);

  return (
    <div className="pt-28 pb-24 bg-[#F8F6EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-xs text-[#252D2B]/70 mb-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 font-semibold text-[#164E43] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span>Veterinary Services</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#164E43] font-medium truncate">{service.title}</span>
        </nav>

        {/* Service Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#164E43]/75 mb-4">
              <span>{service.number}</span>
              <span aria-hidden="true">·</span>
              <span>{service.category}</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#164E43] text-balance">
              {service.title}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#252D2B]/85 leading-relaxed max-w-xl">
              {service.fullOverview}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBookingModal(service.title, leadDoctor.name)}
                className="inline-flex items-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-7 py-3.5 text-sm font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#D6E8A5]" />
                Book {service.title}
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#164E43]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#164E43] hover:bg-[#E8F0E6] transition-colors"
              >
                <Phone className="w-4 h-4" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[2.5rem] overflow-hidden border border-[#E9E9E2] bg-white aspect-[4/3]">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-2xl bg-[#F8F6EF]/95 backdrop-blur-md p-4 border border-[#E9E9E2] flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E8F0E6] text-[#164E43] flex items-center justify-center shrink-0">
                  <ServiceLineArt type={service.illustrationKey} className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#164E43]">Lead Clinician</p>
                  <p className="text-xs text-[#252D2B]/80">{leadDoctor.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Details & Indications */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div className="rounded-3xl bg-white border border-[#E9E9E2] p-8">
              <h2 className="font-display font-bold text-2xl text-[#164E43]">
                Clinical Scope & Protocol Highlights
              </h2>
              <ul className="mt-6 space-y-4">
                {service.clinicalHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#252D2B]">
                    <span className="w-6 h-6 rounded-full bg-[#E8F0E6] text-[#164E43] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#E8F0E6]/70 border border-[#A8C5A0]/40 p-8">
              <h2 className="font-display font-bold text-2xl text-[#164E43]">
                When to Schedule This Service
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.whenToBook.map((reason) => (
                  <li
                    key={reason}
                    className="rounded-2xl bg-white/85 p-4 text-sm text-[#252D2B] border border-[#E9E9E2]"
                  >
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-2xl text-[#164E43] mb-5">
                  Service Questions & Clinical Guidance
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        className="rounded-2xl bg-white border border-[#E9E9E2] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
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
                          <div className="px-6 pb-5 text-sm text-[#252D2B]/80 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Direct Booking Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl bg-white border border-[#E9E9E2] p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164E43]/70">
                Direct Scheduling
              </p>
              <h2 className="font-display font-bold text-2xl text-[#164E43] mt-1 mb-6">
                Book {service.title}
              </h2>
              <AppointmentForm
                compact
                defaultService={service.title}
                defaultDoctor={leadDoctor.name}
              />
            </div>
          </div>
        </div>

        {/* Internal Linking to Related Services */}
        <div className="mt-24 pt-14 border-t border-[#E9E9E2]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164E43]/70">
                Continue Exploring
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#164E43] mt-1">
                Related Veterinary Services
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {adjacentServices.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectService(rel.slug)}
                className="text-left group rounded-3xl bg-white border border-[#E9E9E2] p-6 hover:border-[#164E43]/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-[#164E43] mb-4">
                  <ServiceLineArt type={rel.illustrationKey} className="w-9 h-9" />
                  <span className="text-xs font-mono tabular-nums text-[#252D2B]/50">
                    {rel.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#164E43] group-hover:underline">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#252D2B]/75 mt-2 line-clamp-2">
                  {rel.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E43]">
                  Explore Service
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
