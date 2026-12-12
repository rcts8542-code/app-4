import { ArrowUpRight } from 'lucide-react';
import { matsubaraDirectionsUrl, shindenDirectionsUrl } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function VenuesSection() {
  const { copy } = useLocale();
  const venues = [
    { name: copy.shindenVenue, address: copy.shindenAddress, directions: shindenDirectionsUrl },
    { name: copy.matsubaraVenue, address: copy.matsubaraAddress, directions: matsubaraDirectionsUrl },
  ];

  return (
    <section className="shell section-space" id="service-venues" aria-labelledby="venues-title" tabIndex={-1}>
      <div className="section-heading venue-heading">
        <div>
          <p className="eyebrow">{copy.serviceArea}</p>
          <h2 id="venues-title">{copy.serviceLocation}</h2>
        </div>
        <p>{copy.confirmVenue} <a className="text-link" href="#contact">{copy.contact}</a></p>
      </div>
      <div className="two-grid venue-grid">
        {venues.map(({ name, address, directions }) => (
          <article className="venue-card" key={directions}>
            <h3>{name}</h3>
            <address>{address}</address>
            <a className="button button-outline" href={directions} target="_blank" rel="noreferrer">
              {copy.openMaps}<ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only">{copy.newTab}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
