import { MapPin } from 'lucide-react';
import { asset, christmasServiceStart, emailLink, shindenDirectionsUrl } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function ChristmasAnnouncement({ past }: { past: boolean }) {
  const { copy, language } = useLocale();
  const date = new Intl.DateTimeFormat(language, {
    dateStyle: 'full',
    timeZone: 'Asia/Tokyo',
  }).format(new Date(christmasServiceStart));

  return (
    <article className="announcement-card christmas-panel" id="christmas-service" aria-labelledby="christmas-title" tabIndex={-1}>
      <img src={asset('christmas-candlelight-service.jpg')} alt={copy.christmasPhoto} width={1368} height={1242} loading="lazy" />
      <div className="panel-copy">
        <p className="eyebrow">{past && `${copy.pastEvent} · `}<time dateTime={christmasServiceStart}>{date} · {copy.christmasTime}</time></p>
        <h3 id="christmas-title">{copy.christmasService}</h3>
        <p>{copy.christmasInvitation}</p>
        <div className="actions event-actions">
          <a className="button button-dark" href={shindenDirectionsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" size={17} /> {copy.shindenVenue}<span className="sr-only">{copy.newTab}</span>
          </a>
          <a className="text-link" href={emailLink('Christmas Candlelight Service')}>{copy.christmasInquiry}</a>
        </div>
      </div>
    </article>
  );
}
