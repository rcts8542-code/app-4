import { Mail, MapPin } from 'lucide-react';
import { asset, emailLink, kidsChristmasPartyStart } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const photos = [
  { file: 'kids-christmas-party-1.jpg', width: 726 },
  { file: 'kids-christmas-party-2.jpg', width: 629 },
  { file: 'kids-christmas-party-3.jpg', width: 774 },
];

export default function KidsChristmasAnnouncement({ past }: { past: boolean }) {
  const { language, copy } = useLocale();
  const date = new Intl.DateTimeFormat(language, {
    dateStyle: 'full',
    timeZone: 'Asia/Tokyo',
  }).format(new Date(kidsChristmasPartyStart));

  return (
    <article className="announcement-card kids-christmas-panel" id="kids-christmas-party" aria-labelledby="kids-christmas-title" tabIndex={-1}>
      <figure className="kids-christmas-gallery">
        <div className="kids-christmas-photos">
          {photos.map(({ file, width }, index) => (
            <img key={file} src={asset(file)} alt={copy.kidsChristmasPhotos[index]} width={width} height={850} loading="lazy" />
          ))}
        </div>
        <figcaption>{copy.kidsChristmasCaption}</figcaption>
      </figure>
      <div className="panel-copy">
        <p className="eyebrow">{past && `${copy.pastEvent} · `}<time dateTime={kidsChristmasPartyStart}>{date} · {copy.kidsChristmasTime}</time></p>
        <h3 id="kids-christmas-title">{copy.kidsChristmasTitle}</h3>
        <p>{copy.kidsChristmasInvitation}</p>
        <div className="actions event-actions">
          <a className="button button-dark" href={emailLink('Kids’ Christmas Party details')}>
            <Mail aria-hidden="true" size={18} /> {copy.kidsChristmasLink}
          </a>
          <a className="button button-outline" href="/christmas-party-location">
            <MapPin aria-hidden="true" size={18} /> {copy.kidsChristmasLocationLink}
          </a>
        </div>
      </div>
    </article>
  );
}
