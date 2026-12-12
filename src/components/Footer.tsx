import { CLINIC_CONTACT, CLINIC_LOGO, Language, PageRoute, SHARED_COPY, SpecialtyId } from '../data/clinicData';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { specialty?: SpecialtyId; hash?: string }) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const copy = SHARED_COPY[lang];

  return (
    <footer className="bg-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-md md:px-xl py-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl pb-xl border-b border-outline-variant">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <div className="w-10 h-10 rounded-sm border border-outline-variant bg-surface overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={CLINIC_LOGO}
                  alt={copy.brandName}
                  className="w-full h-full object-contain scale-[1.55]"
                />
              </div>
              <span className="font-headline text-title-md text-on-surface">{copy.brandName}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">{copy.footerDesc}</p>
          </div>

          {/* Col 2: Navigation */}
          <div className="flex flex-col gap-sm">
            <h3 className="font-title text-title-md text-on-surface mb-xs">{copy.footerNavTitle}</h3>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
            >
              {copy.navHome}
            </a>
            <a
              href="#specialties"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('specialties');
              }}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
            >
              {copy.navSpecialties}
            </a>
            <a
              href="#appointment"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('appointment');
              }}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
            >
              {copy.navCta}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
            >
              {copy.navContact}
            </a>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="flex flex-col gap-sm">
            <h3 className="font-title text-title-md text-on-surface mb-xs">{copy.footerContactTitle}</h3>
            <p className="font-body text-body-sm text-on-surface-variant flex items-center gap-xs">
              <span className="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">
                call
              </span>
              <a href={CLINIC_CONTACT.phoneHref} className="hover:text-primary tabular-nums" dir="ltr">
                {CLINIC_CONTACT.phoneDisplay}
              </a>
            </p>
            <p className="font-body text-body-sm text-on-surface-variant flex items-center gap-xs">
              <span
                className="material-symbols-outlined text-label-lg text-primary shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span dir="ltr">{CLINIC_CONTACT.addressShort}</span>
            </p>
            <span className="font-label text-label-sm text-on-surface-variant">{copy.footerPrelim}</span>
          </div>

          {/* Col 4: Social */}
          <div className="flex flex-col gap-sm">
            <h3 className="font-title text-title-md text-on-surface mb-xs">{copy.footerSocialTitle}</h3>
            <div className="flex flex-col gap-sm">
              <a
                href={CLINIC_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">
                  public
                </span>
                <span>Facebook — Clinique NIEMA</span>
              </a>
              <a
                href={CLINIC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">
                  photo_camera
                </span>
                <span>Instagram — @clinique_niema_blida</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-sm text-center sm:text-start">
          <p className="font-body text-body-sm text-on-surface-variant">{copy.footerCopy}</p>
          <p className="font-label text-label-sm text-on-surface-variant">{copy.footerAgency}</p>
        </div>
      </div>
    </footer>
  );
}
