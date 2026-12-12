import { FormEvent, useEffect, useState } from 'react';
import {
  APPOINTMENT_COPY,
  CLINIC_CONTACT,
  Language,
  SPECIALTIES,
  SpecialtyId,
} from '../data/clinicData';

interface AppointmentPageProps {
  lang: Language;
  initialSpecialty?: SpecialtyId | '';
}

type ErrorKey =
  | 'errNameRequired'
  | 'errPhoneRequired'
  | 'errPhoneInvalid'
  | 'errSpecRequired'
  | 'errDateRequired';

interface SubmittedRequest {
  fullName: string;
  phone: string;
  specialty: SpecialtyId;
  preferredDate: string;
  timePeriod: 'morning' | 'afternoon';
  message: string;
  submittedAt: string;
}

function isValidAlgerianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  return /^(0[567]\d{8}|\+213[567]\d{8}|00213[567]\d{8})$/.test(cleaned);
}

export function AppointmentPage({ lang, initialSpecialty = '' }: AppointmentPageProps) {
  const copy = APPOINTMENT_COPY[lang];
  const today = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState<SpecialtyId | ''>(initialSpecialty);
  const [preferredDate, setPreferredDate] = useState('');
  const [timePeriod, setTimePeriod] = useState<'morning' | 'afternoon'>('morning');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{
    fullName?: ErrorKey;
    phone?: ErrorKey;
    specialty?: ErrorKey;
    preferredDate?: ErrorKey;
  }>({});
  const [hasSubmittedError, setHasSubmittedError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    if (initialSpecialty) {
      setSpecialty(initialSpecialty);
    }
  }, [initialSpecialty]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: {
      fullName?: ErrorKey;
      phone?: ErrorKey;
      specialty?: ErrorKey;
      preferredDate?: ErrorKey;
    } = {};

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'errNameRequired';
    }
    if (!trimmedPhone) {
      nextErrors.phone = 'errPhoneRequired';
    } else if (!isValidAlgerianPhone(trimmedPhone)) {
      nextErrors.phone = 'errPhoneInvalid';
    }
    if (!specialty) {
      nextErrors.specialty = 'errSpecRequired';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'errDateRequired';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setHasSubmittedError(true);
      return;
    }

    setHasSubmittedError(false);
    setIsSubmitting(true);

    window.setTimeout(() => {
      const record: SubmittedRequest = {
        fullName: trimmedName,
        phone: trimmedPhone,
        specialty: specialty as SpecialtyId,
        preferredDate,
        timePeriod,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      };

      try {
        const raw = localStorage.getItem('niema_appointments');
        const list = raw ? (JSON.parse(raw) as SubmittedRequest[]) : [];
        list.unshift(record);
        localStorage.setItem('niema_appointments', JSON.stringify(list.slice(0, 10)));
      } catch {
        // Ignore storage errors in restricted environments
      }

      setIsSubmitting(false);
      setSubmittedRequest(record);
    }, 650);
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setFullName('');
    setPhone('');
    setSpecialty('');
    setPreferredDate('');
    setTimePeriod('morning');
    setMessage('');
    setErrors({});
    setHasSubmittedError(false);
  };

  const getSpecialtyLabel = (id: SpecialtyId) => {
    const found = SPECIALTIES.find((s) => s.id === id);
    if (!found) return id;
    return lang === 'ar'
      ? `${found.arTitle} — ${found.frTitle}`
      : `${found.frTitle} — ${found.arTitle}`;
  };

  return (
    <>
      {/* Page Intro */}
      <section className="bg-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-md">
          <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full bg-soft-mint text-on-soft-mint">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              calendar_month
            </span>
            <span className="font-label text-label-md">{copy.pageEyebrow}</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {copy.heading}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {copy.intro}
          </p>
        </div>
      </section>

      {/* Appointment Form + Info */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Main Form Card */}
          <div className="lg:col-span-8 bg-surface rounded-lg border border-outline-variant p-lg md:p-2xl shadow-sm">
            {submittedRequest ? (
              <div className="flex flex-col items-start gap-lg p-xl rounded-md bg-success-container border border-outline-variant">
                <div className="w-12 h-12 rounded-full bg-success text-on-success flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-sm w-full">
                  <h2 className="font-headline text-headline-md text-on-success-container">
                    {copy.successTitle}
                  </h2>
                  <p className="font-body text-body-lg text-on-success-container">
                    {copy.successMsg}
                  </p>
                  <div className="mt-sm p-md rounded bg-surface border border-outline-variant text-body-sm text-on-surface-variant flex flex-col gap-xs">
                    <div>
                      <strong>{copy.labelName}:</strong> {submittedRequest.fullName}
                    </div>
                    <div>
                      <strong>{copy.labelPhone}:</strong>{' '}
                      <span dir="ltr" className="tabular-nums">
                        {submittedRequest.phone}
                      </span>
                    </div>
                    <div>
                      <strong>{copy.labelSpecialty}:</strong>{' '}
                      {getSpecialtyLabel(submittedRequest.specialty)}
                    </div>
                    <div>
                      <strong>{copy.labelDate}:</strong>{' '}
                      <span dir="ltr" className="tabular-nums">
                        {submittedRequest.preferredDate}
                      </span>{' '}
                      (
                      {submittedRequest.timePeriod === 'morning'
                        ? copy.periodMorning
                        : copy.periodAfternoon}
                      )
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-sm px-lg py-sm rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-label-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    refresh
                  </span>
                  <span>{copy.newRequestBtn}</span>
                </button>
              </div>
            ) : (
              <>
                {hasSubmittedError && (
                  <div
                    className="mb-lg p-md rounded bg-error-container text-on-error-container border border-error flex items-start gap-sm"
                    role="alert"
                  >
                    <span
                      className="material-symbols-outlined text-title-lg shrink-0"
                      aria-hidden="true"
                    >
                      error
                    </span>
                    <div className="flex flex-col gap-xs">
                      <p className="font-label text-label-lg">{copy.errorBannerTitle}</p>
                      <p className="font-body text-body-sm">{copy.errorBannerDesc}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                    {/* Full Name */}
                    <label className="flex flex-col gap-xs w-full">
                      <span className="font-label text-label-md text-on-surface">
                        <span>{copy.labelName}</span>{' '}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </span>
                      <input
                        id="input-name"
                        name="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        required
                        placeholder={copy.placeholderName}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby="error-name"
                        className={`w-full rounded border bg-surface px-md py-sm text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-soft-mint focus:outline-none transition-colors duration-150 ${
                          errors.fullName ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.fullName && (
                        <span id="error-name" role="alert" className="font-body text-body-sm text-error">
                          {copy[errors.fullName]}
                        </span>
                      )}
                    </label>

                    {/* Phone Number */}
                    <label className="flex flex-col gap-xs w-full">
                      <span className="font-label text-label-md text-on-surface">
                        <span>{copy.labelPhone}</span>{' '}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </span>
                      <input
                        id="input-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        required
                        placeholder={CLINIC_CONTACT.phoneDisplay}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby="error-phone"
                        className={`w-full rounded border bg-surface px-md py-sm text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-soft-mint focus:outline-none transition-colors duration-150 tabular-nums ${
                          errors.phone ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.phone && (
                        <span id="error-phone" role="alert" className="font-body text-body-sm text-error">
                          {copy[errors.phone]}
                        </span>
                      )}
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                    {/* Specialty */}
                    <label className="flex flex-col gap-xs w-full">
                      <span className="font-label text-label-md text-on-surface">
                        <span>{copy.labelSpecialty}</span>{' '}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </span>
                      <select
                        id="input-specialty"
                        name="specialty"
                        value={specialty}
                        onChange={(e) => {
                          setSpecialty(e.target.value as SpecialtyId | '');
                          if (errors.specialty) {
                            setErrors((prev) => ({ ...prev, specialty: undefined }));
                          }
                        }}
                        required
                        aria-invalid={Boolean(errors.specialty)}
                        aria-describedby="error-specialty"
                        className={`w-full rounded border bg-surface px-md py-sm text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-soft-mint focus:outline-none transition-colors duration-150 ${
                          errors.specialty ? 'border-error' : 'border-outline-variant'
                        }`}
                      >
                        <option value="">{copy.optSelect}</option>
                        {SPECIALTIES.map((spec) => (
                          <option key={spec.id} value={spec.id}>
                            {getSpecialtyLabel(spec.id)}
                          </option>
                        ))}
                      </select>
                      {errors.specialty && (
                        <span
                          id="error-specialty"
                          role="alert"
                          className="font-body text-body-sm text-error"
                        >
                          {copy[errors.specialty]}
                        </span>
                      )}
                    </label>

                    {/* Preferred Date */}
                    <label className="flex flex-col gap-xs w-full">
                      <span className="font-label text-label-md text-on-surface">
                        <span>{copy.labelDate}</span>{' '}
                        <span className="text-error" aria-hidden="true">
                          *
                        </span>
                      </span>
                      <input
                        id="input-date"
                        name="preferredDate"
                        type="date"
                        min={today}
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          if (errors.preferredDate) {
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                          }
                        }}
                        required
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby="error-date"
                        className={`w-full rounded border bg-surface px-md py-sm text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-soft-mint focus:outline-none transition-colors duration-150 tabular-nums ${
                          errors.preferredDate ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.preferredDate && (
                        <span id="error-date" role="alert" className="font-body text-body-sm text-error">
                          {copy[errors.preferredDate]}
                        </span>
                      )}
                    </label>
                  </div>

                  {/* Preferred Time Period */}
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-on-surface">
                      <span>{copy.labelPeriod}</span>{' '}
                      <span className="text-error" aria-hidden="true">
                        *
                      </span>
                    </span>
                    <div className="grid grid-cols-2 gap-md">
                      <label
                        className={`flex items-center gap-sm p-md rounded border cursor-pointer transition-colors duration-150 ${
                          timePeriod === 'morning'
                            ? 'border-primary bg-soft-mint/40'
                            : 'border-outline-variant bg-background hover:border-primary'
                        }`}
                      >
                        <input
                          type="radio"
                          name="timePeriod"
                          value="morning"
                          checked={timePeriod === 'morning'}
                          onChange={() => setTimePeriod('morning')}
                          className="accent-primary focus:ring-primary"
                        />
                        <span
                          className="material-symbols-outlined text-title-md text-primary"
                          aria-hidden="true"
                        >
                          wb_sunny
                        </span>
                        <span className="font-label text-label-lg text-on-surface">
                          {copy.periodMorning}
                        </span>
                      </label>
                      <label
                        className={`flex items-center gap-sm p-md rounded border cursor-pointer transition-colors duration-150 ${
                          timePeriod === 'afternoon'
                            ? 'border-primary bg-soft-mint/40'
                            : 'border-outline-variant bg-background hover:border-primary'
                        }`}
                      >
                        <input
                          type="radio"
                          name="timePeriod"
                          value="afternoon"
                          checked={timePeriod === 'afternoon'}
                          onChange={() => setTimePeriod('afternoon')}
                          className="accent-primary focus:ring-primary"
                        />
                        <span
                          className="material-symbols-outlined text-title-md text-primary"
                          aria-hidden="true"
                        >
                          wb_twilight
                        </span>
                        <span className="font-label text-label-lg text-on-surface">
                          {copy.periodAfternoon}
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Optional Message */}
                  <label className="flex flex-col gap-xs w-full">
                    <span className="font-label text-label-md text-on-surface">
                      {copy.labelMessage}
                    </span>
                    <textarea
                      id="input-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={copy.placeholderMessage}
                      className="w-full rounded border border-outline-variant bg-surface px-md py-sm text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-soft-mint focus:outline-none transition-colors duration-150"
                    />
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {copy.messageHint}
                    </span>
                  </label>

                  {/* Privacy Note */}
                  <div className="flex items-start gap-sm p-md rounded bg-soft-mint border border-outline-variant">
                    <span
                      className="material-symbols-outlined text-title-md text-primary shrink-0"
                      aria-hidden="true"
                    >
                      verified_user
                    </span>
                    <p className="font-body text-body-sm text-on-soft-mint">{copy.privacyNote}</p>
                  </div>

                  {/* Submit Row */}
                  <div className="flex flex-wrap items-center justify-between gap-md pt-sm">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`inline-flex items-center justify-center gap-sm px-2xl py-md rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 ${
                        isSubmitting ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {isSubmitting ? 'hourglass_top' : 'send'}
                      </span>
                      <span className="font-label text-label-lg">
                        {isSubmitting ? copy.submittingBtn : copy.submitBtn}
                      </span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Side Info Column */}
          <aside className="lg:col-span-4 flex flex-col gap-lg">
            <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col gap-md">
              <div className="w-11 h-11 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">{copy.side1Title}</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                {copy.side1Desc}
              </p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col gap-md">
              <div className="w-11 h-11 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">{copy.side2Title}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{copy.side2Desc}</p>
              <a
                href={CLINIC_CONTACT.phoneHref}
                dir="ltr"
                className="font-headline text-title-lg text-primary hover:text-primary-hover tabular-nums self-start"
              >
                {CLINIC_CONTACT.phoneDisplay}
              </a>
            </article>
          </aside>
        </div>
      </section>
    </>
  );
}
