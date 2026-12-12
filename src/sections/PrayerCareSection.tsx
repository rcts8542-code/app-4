import { HandHeart, Phone } from 'lucide-react';
import { asset, chapelEmail, chapelPhoneLink, emailLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const prayerPhotos = [
  { file: 'riverside-prayer-portrait.jpg', width: 1080, height: 1620, description: 'prayerPortrait' },
  { file: 'riverside-prayer-gathering.jpg', width: 794, height: 1552, description: 'prayerGatheringPhoto' },
  { file: 'riverside-prayer-congregation.jpg', width: 1080, height: 1620, description: 'prayerCongregationPhoto' },
] as const;

export default function PrayerCareSection() {
  const { copy } = useLocale();
  return (
    <section tabIndex={-1} id="prayer-care" className="shell section-space" aria-labelledby="care-title">
      <div className="prayer-panel">
        <div className="panel-copy">
          <p className="eyebrow">{copy.prayerCare}</p>
          <h2 id="care-title">{copy.prayerCareTitle}</h2>
          <p>{copy.prayerCareDescription}</p>
          <div className="actions">
            <a className="button button-accent" href={emailLink('Prayer request')}><HandHeart aria-hidden="true" size={19} /> {copy.prayerCareEmail}</a>
            <a className="button button-outline" href={chapelPhoneLink}><Phone aria-hidden="true" size={18} /> {copy.prayerCareCall}</a>
          </div>
          <p className="prayer-assurance">{copy.prayerCareConfidentiality}</p>
          <p className="prayer-email-line">
            {copy.prayerCareDirectEmail} <a className="prayer-email" href={`mailto:${chapelEmail}`}>{chapelEmail}</a>
          </p>
        </div>
        <div className="prayer-photos">
          {prayerPhotos.map(({ file, width, height, description }) => (
            <div className="photo-frame" key={file}>
              <img src={asset(file)} alt={copy[description]} width={width} height={height} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
