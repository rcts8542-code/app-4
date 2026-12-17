import { useEffect, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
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
import ChristmasPartyLocationPage from './sections/ChristmasPartyLocationPage';
import { chapelEmail, chapelPhone, chapelPhoneLink } from './lib/chapel';
import { LocaleContext, readLanguage, saveLanguage, translations, type Language } from './lib/locale';
import './App.css';

const revealTargets = [
  '.section-heading', '.introduction-copy', '.photo-frame', '.visit-strip', '.feature-card', '.venue-card',
  '.announcement-card', '.event-list', '.archived-camp', '.ministry-cover', '.ministry-copy', '.watch-feature', '.watch-card',
  '.prayer-panel', '.giving-panel', '.contact-form',
].join(', ');

export default function App() {
  const [language, setLanguage] = useState(readLanguage);
  const copy = translations[language];
  const isChristmasPartyLocation = window.location.pathname.replace(/\/+$/, '') === '/christmas-party-location';
  const homePrefix = isChristmasPartyLocation ? '/' : '';
  const pageTitle = isChristmasPartyLocation ? `${copy.kidsChristmasLocationPageTitle} | ${copy.serviceName}` : copy.pageTitle;
  const pageDescription = isChristmasPartyLocation ? copy.partyPageDescription : copy.pageDescription;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const baseUrl = canonical?.href ?? `${window.location.origin}/`;
    const pageUrl = new URL(isChristmasPartyLocation ? 'christmas-party-location' : '.', baseUrl).href;
    if (canonical) canonical.href = pageUrl;
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', pageUrl);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'ja' ? 'ja_JP' : 'en_US');
  }, [language, pageTitle, pageDescription, isChristmasPartyLocation]);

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
        {isChristmasPartyLocation ? <ChristmasPartyLocationPage /> : (
          <>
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
          </>
        )}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-about">
            <a className="brand" href={`${homePrefix}#about`}><SiteBrand /></a>
            <p>{copy.footerDescription}</p>
          </div>
          <nav className="footer-explore" aria-label={copy.footerExplore}>
            <h2 className="footer-column-title">{copy.footerExplore}</h2>
            <a href={`${homePrefix}#service-times`}>{copy.visit}</a>
            <a href={`${homePrefix}#livestream`}>{copy.watch}</a>
            <a href={`${homePrefix}#giving`}>{copy.giving}</a>
            <a href={`${homePrefix}#prayer-care`}>{copy.prayerCare}</a>
          </nav>
          <div className="footer-contact-column">
            <h2 className="footer-column-title">{copy.contact}</h2>
            <address className="footer-contact">
              <a href={`mailto:${chapelEmail}`}><Mail size={17} aria-hidden="true" />{chapelEmail}</a>
              <a href={chapelPhoneLink}><Phone size={17} aria-hidden="true" />{chapelPhone}</a>
            </address>
          </div>
          <small className="footer-copyright">© 2026 Riverside Chapel Tagalog Service. All rights reserved.</small>
        </div>
      </footer>
    </LocaleContext.Provider>
  );
}
