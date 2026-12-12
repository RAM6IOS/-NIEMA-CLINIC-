import { ClinicImage } from '../components/ClinicImage';
import {
  CLINIC_CONTACT,
  CLINIC_IMAGES,
  HOME_COPY,
  Language,
  PageRoute,
  SPECIALTIES,
  SpecialtyId,
} from '../data/clinicData';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { specialty?: SpecialtyId; hash?: string }) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const copy = HOME_COPY[lang];

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full bg-soft-mint text-on-soft-mint">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-md">{copy.heroBadge}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {copy.heroTitle}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {copy.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-md pt-sm">
              <a
                href="#appointment"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('appointment');
                }}
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span className="font-label text-label-lg">{copy.heroPrimaryBtn}</span>
              </a>

              <a
                href="#specialties"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('specialties');
                }}
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-soft-mint text-on-soft-mint border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
              >
                <span className="font-label text-label-lg">{copy.heroSecondaryBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-surface-container aspect-[16/10] lg:aspect-[4/3]">
              <ClinicImage
                src={CLINIC_IMAGES.heroReception}
                alt={copy.heroImgAlt}
                fallbackIcon="local_hospital"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Preview Section */}
      <section className="bg-surface border-y border-outline-variant py-2xl md:py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div className="flex flex-col gap-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {copy.specSectionTitle}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {copy.specSectionSub}
              </p>
            </div>
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-background border border-outline-variant font-label text-label-sm text-on-surface-variant self-start md:self-auto">
              {copy.draftBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {SPECIALTIES.map((spec) => {
              const title = lang === 'ar' ? spec.arTitle : spec.frTitle;
              const subtitle = lang === 'ar' ? spec.frTitle : spec.arTitle;
              const desc = lang === 'ar' ? spec.homeDescAr : spec.homeDescFr;
              const alt = lang === 'ar' ? spec.altAr : spec.altFr;

              return (
                <a
                  key={spec.id}
                  href={`#appointment?specialty=${spec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment', { specialty: spec.id });
                  }}
                  className="group bg-background rounded-md border border-outline-variant p-lg shadow-sm hover:border-primary transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] flex flex-col gap-md h-full"
                >
                  <div className="aspect-[4/3] w-full rounded overflow-hidden bg-surface-container">
                    <ClinicImage src={spec.image} alt={alt} fallbackIcon={spec.icon} />
                  </div>
                  <header className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                      {title}
                    </h3>
                    <p className="font-label text-label-sm text-on-surface-variant">{subtitle}</p>
                  </header>
                  <p className="font-body text-body-sm text-on-surface-variant flex-1">{desc}</p>
                  <div className="inline-flex items-center gap-xs text-primary pt-xs">
                    <span className="font-label text-label-md">{copy.learnMore}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl-flip"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </div>
                </a>
              );
            })}

            {/* View All Card */}
            <a
              href="#specialties"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('specialties');
              }}
              className="bg-soft-mint rounded-md border border-outline-variant p-lg hover:border-primary transition-colors duration-200 flex flex-col justify-between gap-lg h-full"
            >
              <div className="w-12 h-12 rounded bg-surface text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  medical_services
                </span>
              </div>
              <div className="flex flex-col gap-sm">
                <h3 className="font-title text-title-lg text-on-soft-mint">
                  {copy.viewAllSpecTitle}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {copy.viewAllSpecDesc}
                </p>
              </div>
              <div className="inline-flex items-center gap-xs text-primary font-label text-label-lg">
                <span>{copy.viewAllSpecBtn}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl-flip"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section">
        <div className="flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              {copy.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col gap-md h-full">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  diversity_1
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{copy.why1Title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{copy.why1Desc}</p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col gap-md h-full">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  event_available
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{copy.why2Title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{copy.why2Desc}</p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col gap-md h-full">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  near_me
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{copy.why3Title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{copy.why3Desc}</p>
            </article>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-surface border-y border-outline-variant py-2xl md:py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-surface aspect-[4/3] flex flex-col items-center justify-center p-xl relative">
                <div className="w-full max-w-sm aspect-square flex items-center justify-center">
                  <ClinicImage
                    src={CLINIC_IMAGES.aboutLounge}
                    alt={copy.aboutImgAlt}
                    fallbackIcon="local_hospital"
                    className="w-full h-full object-contain scale-[1.25]"
                  />
                </div>
                <div className="mt-md pt-md border-t border-outline-variant w-full flex items-center justify-between text-label-sm text-on-surface-variant font-label">
                  <span>{copy.heroBadge}</span>
                  <span dir="ltr">Montpensier · Blida</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {copy.aboutTitle}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                {copy.aboutP1}
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                {copy.aboutP2}
              </p>
              <div className="pt-xs">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-150"
                >
                  <span>{copy.aboutLink}</span>
                  <span
                    className="material-symbols-outlined text-title-md rtl-flip"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section">
        <div className="bg-soft-mint rounded-xl border border-outline-variant p-xl md:p-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-soft-mint text-balance">
              {copy.ctaTitle}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {copy.ctaDesc}
            </p>
          </div>
          <a
            href="#appointment"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('appointment');
            }}
            className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 shrink-0 self-start lg:self-auto"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span className="font-label text-label-lg">{copy.ctaBtn}</span>
          </a>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-surface border-t border-outline-variant py-2xl md:py-section">
        <div className="max-w-7xl mx-auto px-md md:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {copy.locTitle}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant" dir="ltr">
                {CLINIC_CONTACT.addressFull}
              </p>
              <div className="inline-flex items-start gap-sm p-md rounded bg-background border border-outline-variant">
                <span
                  className="material-symbols-outlined text-title-md text-primary shrink-0"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">{copy.locNote}</p>
              </div>
              <div className="pt-sm">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-sm px-lg py-sm rounded bg-soft-mint text-on-soft-mint border border-outline-variant hover:bg-surface-container transition-colors duration-150 font-label text-label-lg"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>{copy.locBtn}</span>
                </a>
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-outline-variant bg-surface-container p-xl min-h-[280px] flex flex-col items-center justify-center text-center gap-md">
                <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <p className="font-title text-title-md text-on-surface">{copy.mapTitle}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{copy.mapSub}</p>
                </div>
                <a
                  href={CLINIC_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-outline-variant font-label text-label-md text-primary hover:border-primary transition-colors duration-150"
                >
                  <span>{copy.mapOpen}</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
