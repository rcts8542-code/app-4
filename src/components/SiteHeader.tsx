import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { asset } from '../lib/chapel';
import { useLocale, type Language } from '../lib/locale';

const links = [
  ['#introduction', 'about'],
  ['#service-times', 'visit'],
  ['#ministries', 'ministries'],
  ['#events', 'events'],
  ['#livestream', 'watch'],
  ['#prayer-care', 'prayerCare'],
  ['#contact', 'contact'],
] as const;

const trackedSections = [
  ['about', '#introduction'],
  ['introduction', '#introduction'],
  ['service-times', '#service-times'],
  ['service-venues', '#service-times'],
  ['events', '#events'],
  ['ministries', '#ministries'],
  ['livestream', '#livestream'],
  ['prayer-care', '#prayer-care'],
  ['contact', '#contact'],
] as const;

export function SiteBrand() {
  const { copy } = useLocale();

  return (
    <>
      <img className="brand-mark" src={asset('riverside-mark.png')} alt="" width={192} height={188} />
      <span>Riverside Chapel<small>{copy.serviceName}</small></span>
    </>
  );
}

export default function SiteHeader({ onLanguageChange }: { onLanguageChange: (language: Language) => void }) {
  const { language, copy } = useLocale();
  const homePrefix = window.location.pathname.replace(/\/+$/, '') === '/christmas-party-location' ? '/' : '';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = trackedSections
      .map(([id, href]) => ({ element: document.getElementById(id), href }))
      .reverse();
    let frame = 0;
    function updateActiveSection() {
      frame = 0;
      setScrolled(window.scrollY > 32);
      const readingLine = Math.min(window.innerHeight * .28, 180);
      const current = sections.find(({ element }) => {
        const bounds = element?.getBoundingClientRect();
        return bounds && bounds.top <= readingLine && bounds.bottom > readingLine;
      });
      setActiveSection(current?.href);
    }
    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1201px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header
      className={scrolled || open ? 'site-header is-solid' : 'site-header'}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {open && <div className="mobile-menu-backdrop" aria-hidden="true" onClick={() => {
        setOpen(false);
        toggle.current?.focus();
      }} />}
      <a className="skip-link" href="#main-content">{copy.skipToContent}</a>
      <div className="shell header-inner">
        <a className="brand" href={`${homePrefix}#about`} onClick={() => setOpen(false)}><SiteBrand /></a>
        <div className="header-controls">
          <div className="language-control">
            <Globe2 size={16} aria-hidden="true" />
            <select
              className="language-select"
              aria-label={copy.language}
              value={language}
              onChange={(event) => onLanguageChange(event.currentTarget.value as Language)}
            >
              <option lang="en" value="en">English</option>
              <option lang="ja" value="ja">日本語</option>
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-controls="site-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span>{open ? copy.close : copy.menu}</span>
          </button>
        </div>
        <nav id="site-nav" aria-label={copy.mainNav} className={open ? 'site-nav is-open' : 'site-nav'}>
          {links.map(([href, label]) => (
            <a key={href} href={`${homePrefix}${href}`} aria-current={activeSection === href ? 'location' : undefined} onClick={() => setOpen(false)}>
              {copy[label]}
            </a>
          ))}
          <a className="button button-accent nav-cta" href={`${homePrefix}#service-times`} onClick={() => setOpen(false)}>
            {copy.planYourVisit}<ArrowRight aria-hidden="true" size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
