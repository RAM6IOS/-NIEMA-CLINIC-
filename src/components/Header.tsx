import { useState } from 'react';
import { CLINIC_LOGO, Language, PageRoute, SHARED_COPY, SpecialtyId } from '../data/clinicData';

interface HeaderProps {
  lang: Language;
  currentPage: PageRoute;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageRoute, options?: { specialty?: SpecialtyId; hash?: string }) => void;
}

export function Header({
  lang,
  currentPage,
  onLanguageChange,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = SHARED_COPY[lang];

  const handleNav = (page: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, { hash });
  };

  return (
    <header className="bg-surface border-b border-outline-variant sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-md md:px-xl h-20 flex items-center justify-between gap-md">
        {/* Brand & Official Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-md shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <div className="w-12 h-12 rounded-sm border border-outline-variant bg-surface overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={CLINIC_LOGO}
              alt={copy.brandName}
              className="w-full h-full object-contain scale-[1.55]"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-on-surface leading-tight whitespace-nowrap">
              {copy.brandName}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tracking-wide whitespace-nowrap">
              {copy.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-xl"
          aria-label="التنقل الرئيسي / Navigation principale"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className={`font-label text-label-lg py-xs whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'home'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navHome}
          </a>
          <a
            href="#specialties"
            onClick={(e) => {
              e.preventDefault();
              handleNav('specialties');
            }}
            className={`font-label text-label-lg py-xs whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'specialties'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navSpecialties}
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'about');
            }}
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 py-xs whitespace-nowrap shrink-0"
          >
            {copy.navAbout}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className={`font-label text-label-lg py-xs whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'contact'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {copy.navContact}
          </a>
        </nav>

        {/* Actions: Language Switcher & Primary CTA */}
        <div className="flex items-center gap-sm md:gap-md shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-surface-container p-xs border border-outline-variant"
            role="group"
            aria-label="اختيار اللغة / Choix de la langue"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-md py-xs rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-md py-xs rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'fr'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              FR
            </button>
          </div>

          <a
            href="#appointment"
            onClick={(e) => {
              e.preventDefault();
              handleNav('appointment');
            }}
            className="hidden sm:inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">{copy.navCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={copy.menuLabel}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface text-on-surface border border-outline-variant hover:bg-soft-mint transition-colors duration-150 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-md py-lg">
          <nav className="flex flex-col gap-md">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              className={`font-label text-label-lg py-xs ${
                currentPage === 'home' ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {copy.navHome}
            </a>
            <a
              href="#specialties"
              onClick={(e) => {
                e.preventDefault();
                handleNav('specialties');
              }}
              className={`font-label text-label-lg py-xs ${
                currentPage === 'specialties' ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {copy.navSpecialties}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'about');
              }}
              className="font-label text-label-lg text-on-surface-variant py-xs"
            >
              {copy.navAbout}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className={`font-label text-label-lg py-xs ${
                currentPage === 'contact' ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {copy.navContact}
            </a>
            <a
              href="#appointment"
              onClick={(e) => {
                e.preventDefault();
                handleNav('appointment');
              }}
              className="inline-flex items-center justify-center px-lg py-md rounded bg-primary text-on-primary font-label text-label-lg mt-sm"
            >
              {copy.navCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
