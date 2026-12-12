import {
  CLINIC_CONTACT,
  CONTACT_COPY,
  Language,
  PageRoute,
  SpecialtyId,
} from '../data/clinicData';

interface ContactPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { specialty?: SpecialtyId; hash?: string }) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const copy = CONTACT_COPY[lang];

  return (
    <>
      {/* Page Intro */}
      <section className="bg-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-md">
          <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full bg-soft-mint text-on-soft-mint">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              call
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

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section flex flex-col gap-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
          {/* Phone Card */}
          <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col justify-between gap-md h-full">
            <div className="flex flex-col gap-md">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  call
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">{copy.phoneTitle}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{copy.phoneNote}</p>
            </div>
            <div className="pt-md border-t border-outline-variant">
              <a
                href={CLINIC_CONTACT.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-sm font-headline text-headline-md text-primary hover:text-primary-hover tabular-nums"
              >
                <span>{CLINIC_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </article>

          {/* Address Card */}
          <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col justify-between gap-md h-full">
            <div className="flex flex-col gap-md">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  location_on
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">{copy.addressTitle}</h2>
              <p className="font-body text-body-md text-on-surface" dir="ltr">
                {CLINIC_CONTACT.addressFull}
              </p>
            </div>
            <div className="pt-md border-t border-outline-variant">
              <span className="font-body text-body-sm text-on-surface-variant">
                {copy.addressNote}
              </span>
            </div>
          </article>

          {/* Social Media Card */}
          <article className="bg-surface rounded-md border border-outline-variant p-lg shadow-sm flex flex-col justify-between gap-md h-full">
            <div className="flex flex-col gap-md">
              <div className="w-12 h-12 rounded bg-soft-mint text-on-soft-mint flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  share
                </span>
              </div>
              <h2 className="font-title text-title-lg text-on-surface">{copy.socialTitle}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{copy.socialDesc}</p>
            </div>
            <div className="pt-md border-t border-outline-variant flex flex-col gap-sm">
              <a
                href={CLINIC_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-md py-sm rounded bg-background border border-outline-variant hover:border-primary transition-colors duration-150 font-label text-label-md text-on-surface"
              >
                <span>Facebook — Clinique NIEMA</span>
                <span className="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              <a
                href={CLINIC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-md py-sm rounded bg-background border border-outline-variant hover:border-primary transition-colors duration-150 font-label text-label-md text-on-surface"
              >
                <span>Instagram — @clinique_niema_blida</span>
                <span className="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </article>
        </div>

        {/* Map Placeholder & Appointment CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
          <div className="lg:col-span-7 rounded-xl border border-outline-variant bg-surface-container p-xl min-h-[300px] flex flex-col items-center justify-center text-center gap-md">
            <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                map
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-lg text-on-surface">{copy.mapTitle}</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                {copy.mapSub}
              </p>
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

          <div className="lg:col-span-5 bg-soft-mint rounded-xl border border-outline-variant p-xl flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-on-soft-mint">{copy.ctaTitle}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{copy.ctaDesc}</p>
            </div>
            <a
              href="#appointment"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('appointment');
              }}
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span className="font-label text-label-lg">{copy.ctaBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
