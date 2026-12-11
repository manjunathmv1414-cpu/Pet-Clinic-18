import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShieldCheck, Plus, X, Check } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface PetParentExperienceEntry {
  id: string;
  isVerifiedSubmission: boolean;
  customerName: string;
  petDetails: string;
  platformAttribution: string;
  rating: number | null;
  reviewContent: string;
  petPhoto: string;
  petPhotoAlt: string;
}

const PET_PHOTO_OPTIONS = [
  {
    label: 'Golden Retriever',
    src: '/src/assets/images/hero_vet_exam_1794997154351.jpg',
    alt: 'Golden retriever companion at Veridian Veterinary',
  },
  {
    label: 'Tabby Cat',
    src: '/src/assets/images/service_diagnostics_cat_1794997157486.jpg',
    alt: 'Domestic shorthair tabby cat resting calmly',
  },
  {
    label: 'Puppy & Kitten',
    src: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    alt: 'Puppy and kitten in gentle veterinary care',
  },
];

// Founding clinical commitments & live review architecture without fabricated fake customer reviews
const INITIAL_EXPERIENCE_SLOTS: PetParentExperienceEntry[] = [
  {
    id: 'verified-transparency',
    isVerifiedSubmission: false,
    customerName: 'Veridian Verified Review Policy',
    petDetails: 'Opening Clinic Launch · Authentic Parent Feedback Only',
    platformAttribution: 'Google Business Profile & Clinic Care Portal',
    rating: null,
    reviewContent:
      'We never publish fabricated testimonials or unverified ratings. Once your companion visits Veridian Veterinary Medical Center, verified feedback submitted through our Google profile or Clinic Care Portal appears directly in this editorial showcase.',
    petPhoto: '/src/assets/images/conversion_vet_pets_1794997161919.jpg',
    petPhotoAlt: 'Healthy dog and cat in calm clinic lounge',
  },
  {
    id: 'fear-free-commitment',
    isVerifiedSubmission: false,
    customerName: 'Post-Visit Experience Record',
    petDetails: 'Canine & Feline Care · Open Founding Slot',
    platformAttribution: 'Verified Patient Portal',
    rating: null,
    reviewContent:
      'Have you already brought your dog or cat to our San Francisco medical center? Share your verified visit experience below—including your pet’s photo, comfort notes, and star rating—to help fellow pet parents choose care with confidence.',
    petPhoto: '/src/assets/images/service_puppy_kitten_1794997158367.jpg',
    petPhotoAlt: 'Happy puppy and kitten during gentle veterinary checkup',
  },
];

export const PetParentExperiences: React.FC = () => {
  const [entries, setEntries] = useState<PetParentExperienceEntry[]>(INITIAL_EXPERIENCE_SLOTS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [petName, setPetName] = useState('');
  const [platform, setPlatform] = useState('Google Review');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const current = entries[activeIndex] || entries[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? entries.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === entries.length - 1 ? 0 : prev + 1));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !petName.trim() || reviewText.trim().length < 15) {
      setFormError('Please provide your name, pet name, and a brief description of your visit.');
      return;
    }

    const chosenPhoto = PET_PHOTO_OPTIONS[selectedPhotoIdx] || PET_PHOTO_OPTIONS[0];
    const newEntry: PetParentExperienceEntry = {
      id: `review-${Date.now()}`,
      isVerifiedSubmission: true,
      customerName: customerName.trim(),
      petDetails: `Pet: ${petName.trim()}`,
      platformAttribution: platform,
      rating,
      reviewContent: reviewText.trim(),
      petPhoto: chosenPhoto.src,
      petPhotoAlt: chosenPhoto.alt,
    };

    const nextList = [newEntry, ...entries.filter((item) => item.isVerifiedSubmission), ...INITIAL_EXPERIENCE_SLOTS];
    setEntries(nextList);
    setActiveIndex(0);
    setShowForm(false);
    setFormError(null);
    setSubmittedNotice(true);
    setCustomerName('');
    setPetName('');
    setReviewText('');
    setTimeout(() => setSubmittedNotice(false), 4500);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#E8F0E6]/60 border-y border-[#E9E9E2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#164E43]/75 mb-3">
              Pet Parent Experiences
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#164E43] text-balance">
              TRUST BUILT ONE PAW AT A TIME.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#164E43] bg-white px-5 py-2.5 text-xs font-semibold text-[#164E43] hover:bg-[#164E43] hover:text-[#F8F6EF] transition-colors cursor-pointer whitespace-nowrap"
            >
              {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {showForm ? 'Close Feedback Form' : 'Share Your Clinic Experience'}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous experience slide"
                className="w-10 h-10 rounded-full border border-[#164E43]/25 bg-white flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-[#F8F6EF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next experience slide"
                className="w-10 h-10 rounded-full border border-[#164E43]/25 bg-white flex items-center justify-center text-[#164E43] hover:bg-[#164E43] hover:text-[#F8F6EF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {submittedNotice && (
          <div className="mb-8 rounded-2xl bg-[#164E43] text-[#F8F6EF] px-5 py-3.5 text-sm flex items-center gap-2.5">
            <Check className="w-4 h-4 text-[#D6E8A5] shrink-0" />
            <span>Your verified pet parent experience has been added to the editorial slider.</span>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-12 rounded-3xl bg-white border border-[#E9E9E2] p-6 md:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="font-display font-bold text-lg text-[#164E43]">
                  Submit Your Verified Visit Review
                </h3>
                <p className="text-xs text-[#252D2B]/70 mt-1">
                  Real experiences shared by pet parents appear directly in our clinic feed.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#164E43]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Pet Name & Breed *
                </label>
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="e.g., Milo (Golden Retriever)"
                  className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#164E43]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Review Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#164E43]"
                >
                  <option value="Google Review">Google Review</option>
                  <option value="Clinic Care Portal">Clinic Care Portal</option>
                  <option value="Yelp Verified Visit">Yelp Verified Visit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Star Rating
                </label>
                <div className="flex items-center gap-1.5 h-[42px]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? 'fill-[#164E43] text-[#164E43]'
                            : 'text-[#164E43]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Your Experience *
                </label>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share how our veterinary doctors cared for your companion..."
                  className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#164E43] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#164E43] mb-1.5">
                  Select Companion Photo
                </label>
                <div className="flex gap-2">
                  {PET_PHOTO_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedPhotoIdx(idx)}
                      className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer w-20 h-16 ${
                        selectedPhotoIdx === idx
                          ? 'border-[#164E43] ring-2 ring-[#D6E8A5]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={opt.src}
                        alt={opt.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {formError && <p className="mt-3 text-xs text-red-700">{formError}</p>}

            <div className="mt-5">
              <button
                type="submit"
                className="rounded-full bg-[#164E43] text-[#F8F6EF] px-6 py-2.5 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer"
              >
                Publish Experience
              </button>
            </div>
          </form>
        )}

        {/* Editorial Testimonial Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white rounded-[2rem] border border-[#E9E9E2] p-6 md:p-10">
          <div className="lg:col-span-5">
            <div className="h-72 sm:h-80 lg:h-full min-h-[300px] overflow-hidden organic-soft-mask bg-[#F8F6EF]">
              <ResilientImage
                src={current.petPhoto}
                alt={current.petPhotoAlt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E9E9E2]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#164E43]">
                  <ShieldCheck className="w-4 h-4 text-[#164E43]" />
                  <span>{current.platformAttribution}</span>
                </div>

                {current.rating !== null ? (
                  <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < current.rating!
                            ? 'fill-[#164E43] text-[#164E43]'
                            : 'text-[#E9E9E2]'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="text-xs font-medium text-[#252D2B]/65">
                    Verified Reviews Only Policy
                  </span>
                )}
              </div>

              <blockquote className="mt-8 font-display font-semibold text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.4] text-[#252D2B]">
                “{current.reviewContent}”
              </blockquote>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E9E9E2] flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display font-bold text-lg text-[#164E43]">
                  {current.customerName}
                </p>
                <p className="text-sm text-[#252D2B]/70 mt-0.5">{current.petDetails}</p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#252D2B]/60">
                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                <span>/</span>
                <span>{String(entries.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
