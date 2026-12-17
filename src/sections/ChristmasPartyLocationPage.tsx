import { ArrowLeft, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { asset, christmasServiceStart, sokaCentralDirectionsUrl, sokaCentralMapEmbedUrl } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function ChristmasPartyLocationPage() {
  const { language, copy } = useLocale();
  const serviceDate = new Intl.DateTimeFormat(language, {
    dateStyle: 'full',
    timeZone: 'Asia/Tokyo',
  }).format(new Date(christmasServiceStart));

  return (
    <section className="shell section-space party-location-section" aria-labelledby="party-location-title">
      <div className="party-location-content">
        <a className="text-link party-back-link" href="/#events"><ArrowLeft size={17} aria-hidden="true" /> {copy.partyBackToEvents}</a>
        <header className="party-location-heading">
          <h1 id="party-location-title">{copy.kidsChristmasLocationPageTitle}</h1>
        </header>
        <section className="party-service-feature" aria-labelledby="party-service-title">
          <img src={asset('christmas-candlelight-service.jpg')} alt={copy.christmasPhoto} width={1368} height={1242} />
          <div>
            <p className="eyebrow"><time dateTime={christmasServiceStart}>{serviceDate} · {copy.christmasTime}</time></p>
            <h2 id="party-service-title">{copy.christmasService}</h2>
            <p>{copy.christmasInvitation}</p>
          </div>
        </section>
        <div className="party-location-grid">
          <section className="party-venue-details" aria-labelledby="party-venue-name">
            <MapPin aria-hidden="true" className="party-location-icon" size={25} />
            <h2 id="party-venue-name">{copy.partyVenueName}</h2>
            <address>{copy.partyVenueAddress}</address>
            <a className="party-phone-link" href="tel:+81489225344" aria-label={`${copy.partyVenuePhoneLabel}: ${copy.partyVenuePhone}`}>
              <Phone aria-hidden="true" size={17} /> {copy.partyVenuePhone}
            </a>
            <p className="party-venue-access">{copy.partyVenueAccess}</p>
            <a className="button button-dark party-directions" href={sokaCentralDirectionsUrl} target="_blank" rel="noreferrer">
              {copy.partyDirections}<ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only">{copy.newTab}</span>
            </a>
          </section>
          <section className="party-map-section" aria-labelledby="party-map-heading">
            <h2 id="party-map-heading">{copy.partyMapHeading}</h2>
            <div className="party-map-frame">
              <iframe
                src={sokaCentralMapEmbedUrl}
                title={copy.partyMapTitle}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="party-map-attribution"><a href="https://www.openstreetmap.org/?mlat=35.83047908&mlon=139.8100913#map=16/35.83047908/139.8100913" target="_blank" rel="noreferrer">OpenStreetMap</a> · {copy.mapDataAttribution}</p>
          </section>
        </div>
        <section className="christmas-contact-card" aria-labelledby="christmas-contact-title">
          <p className="eyebrow" id="christmas-contact-title">{copy.christmasContactIntro}</p>
          <h2>{copy.christmasContactName}</h2>
          <a className="christmas-contact-phone" href="tel:+818048754836">
            <Phone aria-hidden="true" size={18} />
            <span>080-4875-4836</span>
          </a>
        </section>
      </div>
    </section>
  );
}
