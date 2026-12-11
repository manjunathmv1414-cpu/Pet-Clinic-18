import React from 'react';
import {
  X,
  Calendar,
  Clock,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import {
  type VeterinaryDoctor,
  type PetHealthArticle,
  type FacilitySpace,
  CLINIC_INFO,
} from '../data/clinicData';
import { AppointmentForm } from './AppointmentForm';
import { ResilientImage } from './ResilientImage';

/* -------------------------------------------------------------------------- */
/* 1. Booking Modal                                                           */
/* -------------------------------------------------------------------------- */
export const BookingModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultDoctor?: string;
}> = ({ isOpen, onClose, defaultService, defaultDoctor }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252D2B]/65 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-[2rem] bg-[#F8F6EF] border border-[#E9E9E2] p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E9E9E2]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164E43]/70">
              Schedule Consultation
            </p>
            <h3 id="booking-modal-title" className="font-display font-extrabold text-2xl text-[#164E43] mt-1">
              Book an Appointment
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-10 h-10 rounded-full border border-[#E9E9E2] bg-white flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6">
          <AppointmentForm
            compact
            defaultService={defaultService}
            defaultDoctor={defaultDoctor}
          />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Doctor Profile Modal                                                    */
/* -------------------------------------------------------------------------- */
export const DoctorProfileModal: React.FC<{
  doctor: VeterinaryDoctor | null;
  onClose: () => void;
  onBookDoctor: (doctorName: string) => void;
}> = ({ doctor, onClose, onBookDoctor }) => {
  if (!doctor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252D2B]/65 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-[2rem] bg-[#F8F6EF] border border-[#E9E9E2] overflow-hidden shadow-2xl my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close doctor profile"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 border border-[#E9E9E2] flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#E8F0E6]">
            <div className="h-72 md:h-full">
              <ResilientImage
                src={doctor.portrait}
                alt={doctor.portraitAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#164E43]/70">
                {doctor.qualification}
              </p>
              <h3 id="doctor-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl text-[#164E43] mt-1">
                {doctor.name}
              </h3>
              <p className="text-sm font-medium text-[#252D2B]/80 mt-1">
                {doctor.specialization} · {doctor.yearsExperience} Years Experience
              </p>

              <p className="mt-5 text-sm text-[#252D2B]/85 leading-relaxed italic border-t border-[#E9E9E2] pt-4">
                “{doctor.clinicalPhilosophy}”
              </p>

              <div className="mt-5 space-y-2.5 text-xs text-[#252D2B]/80">
                <div className="flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
                  <span>{doctor.education}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
                  <span>{doctor.availability}</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#164E43]/70 mb-2.5">
                  Clinical Focus Areas
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {doctor.areasOfExpertise.map((area) => (
                    <div key={area} className="flex items-center gap-2 text-xs text-[#252D2B]">
                      <Check className="w-3.5 h-3.5 text-[#164E43] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E9E9E2]">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookDoctor(doctor.name);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-6 py-3 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#D6E8A5]" />
                Book Consultation with {doctor.name}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Article Reader Modal                                                    */
/* -------------------------------------------------------------------------- */
export const ArticleReaderModal: React.FC<{
  article: PetHealthArticle | null;
  onClose: () => void;
  onBookConsultation: () => void;
}> = ({ article, onClose, onBookConsultation }) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252D2B]/65 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-[2rem] bg-[#F8F6EF] border border-[#E9E9E2] overflow-hidden shadow-2xl my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article reader"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#E9E9E2] flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="h-56 sm:h-72 w-full overflow-hidden">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#252D2B]/70">
            <span className="font-semibold text-[#164E43]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 id="article-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl text-[#164E43] mt-3 leading-tight text-balance">
            {article.title}
          </h3>

          <p className="text-xs text-[#252D2B]/70 mt-3 pb-5 border-b border-[#E9E9E2]">
            Reviewed by <strong className="text-[#164E43]">{article.authorName}</strong> ·{' '}
            {article.authorCredential}
          </p>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-[#252D2B]/90 leading-relaxed">
            {article.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#E9E9E2] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#252D2B]/70">
              Questions about your companion’s health? Speak directly with our veterinary team.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-6 py-3 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D6E8A5]" />
              Schedule Wellness Checkup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Facility Gallery Lightbox Modal                                         */
/* -------------------------------------------------------------------------- */
export const FacilityLightboxModal: React.FC<{
  facilities: FacilitySpace[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}> = ({ facilities, activeIndex, onChangeIndex }) => {
  if (activeIndex === null) return null;
  const item = facilities[activeIndex];
  if (!item) return null;

  const prev = () =>
    onChangeIndex(activeIndex === 0 ? facilities.length - 1 : activeIndex - 1);
  const next = () =>
    onChangeIndex(activeIndex === facilities.length - 1 ? 0 : activeIndex + 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#164E43]/90 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Clinic facility gallery"
    >
      <div className="relative w-full max-w-4xl rounded-[2rem] bg-[#F8F6EF] overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={() => onChangeIndex(null)}
          aria-label="Close gallery"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative h-72 sm:h-[420px] bg-[#252D2B]">
          <ResilientImage
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={prev}
            aria-label="Previous facility"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#164E43] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next facility"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#164E43] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono tabular-nums text-[#164E43]/70">
              {item.number} · {item.subtitle}
            </p>
            <h3 className="font-display font-bold text-2xl text-[#164E43] mt-1">
              {item.title}
            </h3>
            <p className="text-sm text-[#252D2B]/80 mt-2 max-w-xl">{item.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {item.specs.map((spec) => (
              <span
                key={spec}
                className="text-xs font-medium text-[#164E43] bg-[#E8F0E6] px-3 py-1.5 rounded-lg"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Legal Policy Modal (Privacy & Terms)                                    */
/* -------------------------------------------------------------------------- */
export const LegalPolicyModal: React.FC<{
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252D2B]/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-[2rem] bg-[#F8F6EF] border border-[#E9E9E2] p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E9E9E2]">
          <div className="flex items-center gap-2 text-[#164E43]">
            <ShieldCheck className="w-5 h-5" />
            <h3 id="legal-modal-title" className="font-display font-bold text-xl">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal policy"
            className="w-9 h-9 rounded-full border border-[#E9E9E2] bg-white flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#252D2B]/85 leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>{CLINIC_INFO.brandFull}</strong> respects the privacy of every pet parent
                and patient. Information submitted through appointment enquiry forms—such as your
                name, phone number, and companion’s medical notes—is used strictly to coordinate
                veterinary care and clinic communication.
              </p>
              <p>
                We never sell or rent client contact details to third parties. Location mapping
                features integrate Google Maps Platform and are governed by Google’s Privacy Policy
                and Google Maps End User Additional Terms of Service.
              </p>
              <p>
                For record access or deletion inquiries, contact our clinical coordinator at{' '}
                <a href={`mailto:${CLINIC_INFO.email}`} className="underline text-[#164E43]">
                  {CLINIC_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Appointment requests submitted online represent preferred scheduling windows and are
                confirmed by our clinical coordination desk. For urgent medical emergencies during
                operating hours, please call {CLINIC_INFO.phoneDisplay} prior to arrival.
              </p>
              <p>
                Educational articles published under Pet Health Resources are intended for general
                preventive awareness and do not replace an individualized physical examination by a
                licensed veterinarian.
              </p>
              <p>
                Interactive clinic location maps displayed on this site incorporate Google Maps
                features and are subject to Google Maps Platform Terms of Service.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
