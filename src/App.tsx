/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  APPOINTMENT_COPY,
  CONTACT_COPY,
  HOME_COPY,
  Language,
  PageRoute,
  SPECIALTIES_COPY,
  SpecialtyId,
} from './data/clinicData';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';

const VALID_SPECIALTIES: SpecialtyId[] = [
  'general',
  'pediatrics',
  'orthopedics',
  'dental',
  'surgery',
];

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'fr' || paramLang === 'ar') {
      return paramLang;
    }
    const saved = sessionStorage.getItem('niema_lang');
    if (saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage/URL access issues
  }
  return 'ar';
}

function parseRouteFromLocation(): { page: PageRoute; specialty?: SpecialtyId; hash?: string } {
  const rawHash = window.location.hash.replace(/^#/, '');
  const [hashPath, hashQuery] = rawHash.split('?');
  const searchParams = new URLSearchParams(hashQuery || window.location.search);
  const rawSpec = searchParams.get('specialty');
  const specialty = VALID_SPECIALTIES.includes(rawSpec as SpecialtyId)
    ? (rawSpec as SpecialtyId)
    : undefined;

  if (hashPath === 'specialties') return { page: 'specialties' };
  if (hashPath === 'appointment') return { page: 'appointment', specialty };
  if (hashPath === 'contact') return { page: 'contact' };
  if (hashPath === 'about') return { page: 'home', hash: 'about' };

  return { page: 'home', specialty };
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const initialRoute = parseRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId | ''>(
    initialRoute.specialty || ''
  );
  const [pendingScrollId, setPendingScrollId] = useState<string | undefined>(initialRoute.hash);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      sessionStorage.setItem('niema_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const titleMap: Record<PageRoute, string> = {
      home: HOME_COPY[lang].pageTitle,
      specialties: SPECIALTIES_COPY[lang].pageTitle,
      appointment: APPOINTMENT_COPY[lang].pageTitle,
      contact: CONTACT_COPY[lang].pageTitle,
    };
    document.title = titleMap[currentPage];
  }, [currentPage, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromLocation();
      setCurrentPage(next.page);
      setSelectedSpecialty(next.specialty || '');
      setPendingScrollId(next.hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (pendingScrollId) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingScrollId(undefined);
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPage, pendingScrollId]);

  const handleNavigate = (
    page: PageRoute,
    options?: { specialty?: SpecialtyId; hash?: string }
  ) => {
    setCurrentPage(page);
    setSelectedSpecialty(options?.specialty || '');
    setPendingScrollId(options?.hash);

    let nextHash = `#${page}`;
    if (page === 'home' && options?.hash) {
      nextHash = `#${options.hash}`;
    } else if (page === 'appointment' && options?.specialty) {
      nextHash = `#appointment?specialty=${options.specialty}`;
    }

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        lang={lang}
        currentPage={currentPage}
        onLanguageChange={setLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'specialties' && (
          <SpecialtiesPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'appointment' && (
          <AppointmentPage lang={lang} initialSpecialty={selectedSpecialty} />
        )}
        {currentPage === 'contact' && <ContactPage lang={lang} onNavigate={handleNavigate} />}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
