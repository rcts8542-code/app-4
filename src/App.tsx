import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import SiteHeader, { SiteBrand } from './components/SiteHeader';
import HeroSection from './sections/HeroSection';
import IntroductionSection from './sections/IntroductionSection';
import ServiceTimesSection from './sections/ServiceTimesSection';
import VenuesSection from './sections/VenuesSection';
import LivestreamSection from './sections/LivestreamSection';
import MinistriesSection from './sections/MinistriesSection';
import PrayerCareSection from './sections/PrayerCareSection';
import EventsSection from './sections/EventsSection';
import GivingSection from './sections/GivingSection';
import ContactSection from './sections/ContactSection';
import { chapelEmail, chapelPhone, chapelPhoneLink } from './lib/chapel';
import { LocaleContext, readLanguage, saveLanguage, translations, type Language } from './lib/locale';
import './App.css';

const revealTargets = [
  '.section-heading', '.introduction-copy', '.photo-frame', '.visit-strip', '.feature-card', '.venue-card',
  '.announcement-card', '.event-list', '.archived-camp', '.ministry-cover', '.ministry-copy', '.watch-feature', '.watch-card',
  '.prayer-panel', '.giving-panel', '.contact-form', '.contact-card',
].join(', ');

export default function App() {
  const [language, setLanguage] = useState(readLanguage);
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.pageDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'ja' ? 'ja_JP' : 'en_US');
  }, [language, copy]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('has-entered');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelector('main')?.querySelectorAll(revealTargets).forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  }

  return (
    <LocaleContext.Provider value={language}>
      <SiteHeader onLanguageChange={changeLanguage} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <IntroductionSection />
        <ServiceTimesSection />
        <VenuesSection />
        <EventsSection />
        <MinistriesSection />
        <LivestreamSection />
        <PrayerCareSection />
        <GivingSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand" href="#about"><SiteBrand /></a>
          <nav aria-label={copy.footerNav}>
            <a href="#service-times">{copy.visit}</a>
            <a href="#livestream">{copy.watch}</a>
            <a href="#giving">{copy.giving}</a>
          </nav>
          <address className="footer-contact">
            <a href={`mailto:${chapelEmail}`}>{chapelEmail}</a>
            <a href={chapelPhoneLink}>{chapelPhone}</a>
          </address>
          <a className="footer-top" href="#about">{copy.backToTop}<ArrowUp size={17} aria-hidden="true" /></a>
          <small>© 2026 Riverside Chapel</small>
        </div>
      </footer>
    </LocaleContext.Provider>
  );
}
