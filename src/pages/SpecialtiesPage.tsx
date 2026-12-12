import { ClinicImage } from '../components/ClinicImage';
import {
  Language,
  PageRoute,
  SPECIALTIES,
  SPECIALTIES_COPY,
  SpecialtyId,
} from '../data/clinicData';

interface SpecialtiesPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { specialty?: SpecialtyId; hash?: string }) => void;
}

export function SpecialtiesPage({ lang, onNavigate }: SpecialtiesPageProps) {
  const copy = SPECIALTIES_COPY[lang];

  return (
    <>
      {/* Page Intro */}
      <section className="bg-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-md md:px-xl flex flex-col gap-md">
          <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full bg-soft-mint text-on-soft-mint">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              medical_services
            </span>
            <span className="font-label text-label-md">{copy.pageEyebrow}</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {copy.heading}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {copy.intro}
          </p>
          <div className="inline-flex items-center gap-sm px-md py-sm rounded bg-background border border-outline-variant self-start">
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              info
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {copy.draftNotice}
            </span>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="max-w-7xl mx-auto px-md md:px-xl py-2xl md:py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
          {SPECIALTIES.map((spec) => {
            const title = lang === 'ar' ? spec.arTitle : spec.frTitle;
            const subtitle = lang === 'ar' ? spec.frTitle : spec.arTitle;
            const desc = lang === 'ar' ? spec.detailDescAr : spec.detailDescFr;
            const alt = lang === 'ar' ? spec.altAr : spec.altFr;

            return (
              <article
                key={spec.id}
                className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <ClinicImage src={spec.image} alt={alt} fallbackIcon={spec.icon} />
                </div>
                <div className="p-lg flex flex-col flex-1 gap-md">
                  <header className="flex flex-col gap-xs">
                    <h2 className="font-title text-title-lg text-on-surface">{title}</h2>
                    <p className="font-label text-label-md text-primary">{subtitle}</p>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant flex-1">{desc}</p>
                  <footer className="pt-md border-t border-outline-variant">
                    <a
                      href={`#appointment?specialty=${spec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('appointment', { specialty: spec.id });
                      }}
                      className="inline-flex items-center justify-center gap-sm w-full px-lg py-sm rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 ease-out"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        calendar_month
                      </span>
                      <span className="font-label text-label-lg">{copy.bookBtn}</span>
                    </a>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
