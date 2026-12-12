import { ArrowRight, Clock3, MapPin, Play } from 'lucide-react';
import HeroBackdrop from '../components/HeroBackdrop';
import { useLocale } from '../lib/locale';

export default function HeroSection() {
  const { copy } = useLocale();
  return (
    <section tabIndex={-1} id="about" className="hero-section" aria-labelledby="hero-title">
      <div className="hero">
        <div className="shell hero-content">
          <p className="eyebrow hero-label">{copy.serviceName} <span aria-hidden="true">·</span> {copy.serviceArea}</p>
          <h1 id="hero-title">
            <span className="hero-title-line">{copy.heroLead}</span>{' '}
            <span className="hero-title-line">{copy.heroLine && <>{copy.heroLine}{' '}</>}<em>{copy.heroEmphasis}</em></span>
          </h1>
          <p className="hero-description">{copy.heroDescription}</p>
          <div className="actions">
            <a className="button button-accent" href="#service-times">{copy.planYourVisit}<ArrowRight aria-hidden="true" size={17} /></a>
            <a className="button button-outline" href="#livestream"><Play aria-hidden="true" size={16} /> {copy.watchOnline}</a>
          </div>
        </div>
        <HeroBackdrop />
      </div>

      <div className="shell visit-strip">
        <div className="visit-detail">
          <span className="icon-tile"><Clock3 aria-hidden="true" /></span>
          <div><span className="detail-label">{copy.sundayService}</span><strong>{copy.sundayTime} <span className="detail-secondary">JST</span></strong></div>
        </div>
        <div className="visit-detail">
          <span className="icon-tile"><MapPin aria-hidden="true" /></span>
          <div><span className="detail-label">{copy.serviceLocation}</span><strong>{copy.serviceArea}</strong></div>
        </div>
        <a className="visit-directions" href="#service-venues">
          {copy.directions} <ArrowRight aria-hidden="true" size={17} />
        </a>
      </div>
    </section>
  );
}
