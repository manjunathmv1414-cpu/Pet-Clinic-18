import React, { useState } from 'react';
import { CheckCircle2, Calendar, MessageCircle, AlertCircle } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES, VETERINARY_DOCTORS } from '../data/clinicData';

interface AppointmentFormProps {
  defaultService?: string;
  defaultDoctor?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormState {
  petParentName: string;
  phone: string;
  petType: 'Dog' | 'Cat' | 'Other Companion';
  petName: string;
  preferredDate: string;
  requiredService: string;
  preferredDoctor: string;
  message: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  defaultService = 'General Veterinary Consultation',
  defaultDoctor = 'First Available Veterinarian',
  compact = false,
  onSuccess,
}) => {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<FormState>({
    petParentName: '',
    phone: '',
    petType: 'Dog',
    petName: '',
    preferredDate: '',
    requiredService: defaultService,
    preferredDoctor: defaultDoctor,
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.petParentName.trim()) {
      nextErrors.petParentName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.petName.trim()) {
      nextErrors.petName = 'Please share your pet’s name.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `VRD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    if (onSuccess) {
      onSuccess();
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Veridian Veterinary, I would like to book ${form.requiredService} for ${form.petName || 'my pet'} (${form.petType}) on ${form.preferredDate || 'an upcoming date'}.`
  );

  if (submittedRef) {
    return (
      <div className="rounded-2xl bg-[#E8F0E6] border border-[#A8C5A0] p-6 md:p-8 text-[#164E43]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#164E43] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#164E43]/75">
              Appointment Request Received
            </p>
            <h4 className="font-display font-bold text-xl mt-1">
              Thank you, {form.petParentName}
            </h4>
            <p className="text-sm text-[#252D2B] mt-2 leading-relaxed">
              We have logged your appointment enquiry for <strong>{form.petName}</strong> ({form.petType}) —{' '}
              <strong>{form.requiredService}</strong> on{' '}
              <span className="tabular-nums font-medium">{form.preferredDate}</span>.
            </p>
            <p className="text-xs text-[#252D2B]/80 mt-3 font-mono tabular-nums">
              Reference Code: {submittedRef} · Coordinator call-back within 30 minutes during clinic hours
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setForm((prev) => ({ ...prev, petName: '', message: '' }));
                }}
                className="rounded-full bg-[#164E43] text-[#F8F6EF] px-5 py-2.5 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors cursor-pointer"
              >
                Book Another Visit
              </button>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#164E43]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#164E43] hover:bg-[#F8F6EF] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Confirm via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="parent-name" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Pet Parent Name *
          </label>
          <input
            id="parent-name"
            type="text"
            value={form.petParentName}
            onChange={(e) => setForm({ ...form, petParentName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] placeholder:text-[#252D2B]/40 focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
          />
          {errors.petParentName && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.petParentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone-number" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Phone Number *
          </label>
          <input
            id="phone-number"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 (415) 000-0000"
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] placeholder:text-[#252D2B]/40 focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-type" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Pet Type *
          </label>
          <select
            id="pet-type"
            value={form.petType}
            onChange={(e) =>
              setForm({
                ...form,
                petType: e.target.value as FormState['petType'],
              })
            }
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
          >
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Other Companion">Other Companion</option>
          </select>
        </div>

        <div>
          <label htmlFor="pet-name" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Pet Name *
          </label>
          <input
            id="pet-name"
            type="text"
            value={form.petName}
            onChange={(e) => setForm({ ...form, petName: e.target.value })}
            placeholder="e.g., Charlie or Willow"
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] placeholder:text-[#252D2B]/40 focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
          />
          {errors.petName && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.petName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="preferred-date" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Preferred Appointment Date *
          </label>
          <input
            id="preferred-date"
            type="date"
            min={todayIso}
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors tabular-nums"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="required-service" className="block text-xs font-semibold text-[#164E43] mb-1.5">
            Required Service
          </label>
          <select
            id="required-service"
            value={form.requiredService}
            onChange={(e) => setForm({ ...form, requiredService: e.target.value })}
            className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
          >
            {VETERINARY_SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="preferred-doctor" className="block text-xs font-semibold text-[#164E43] mb-1.5">
          Preferred Veterinarian (Optional)
        </label>
        <select
          id="preferred-doctor"
          value={form.preferredDoctor}
          onChange={(e) => setForm({ ...form, preferredDoctor: e.target.value })}
          className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors"
        >
          <option value="First Available Veterinarian">First Available Veterinarian</option>
          {VETERINARY_DOCTORS.map((doc) => (
            <option key={doc.id} value={doc.name}>
              {doc.name} — {doc.specialization}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="visit-message" className="block text-xs font-semibold text-[#164E43] mb-1.5">
          Message / Symptoms or Questions
        </label>
        <textarea
          id="visit-message"
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your companion’s age, symptoms, or comfort preferences..."
          className="w-full rounded-xl border border-[#E9E9E2] bg-[#F8F6EF]/60 px-4 py-3 text-sm text-[#252D2B] placeholder:text-[#252D2B]/40 focus:outline-none focus:border-[#164E43] focus:bg-white transition-colors resize-none"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#164E43]/90 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Calendar className="w-4 h-4 text-[#D6E8A5]" />
          Request Appointment
        </button>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#164E43]/25 bg-[#F8F6EF] px-5 py-3.5 text-sm font-semibold text-[#164E43] hover:bg-[#E8F0E6] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Triage
        </a>
      </div>
    </form>
  );
};
