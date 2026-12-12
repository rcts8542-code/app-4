import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useBackgroundVideo } from '../hooks/use-background-video';
import { asset, emailLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const communityCoverVideo = asset('riverside-community-cover.mp4');

const ministries = [
  { id: 'youth-ministry', name: 'youth', audience: 'youthDescription', details: 'youthDetails', photo: 'bible_journaling.jpg', alt: undefined, subject: 'Joining the Youth ministry', action: 'ministryInquiry' },
  { id: 'women-ministry', name: 'women', audience: 'womenDescription', details: 'womenDetails', photo: 'riverside-women-ministry.jpg', alt: 'womenPhoto', subject: 'Joining the Women ministry', action: 'ministryInquiry' },
  { id: 'men-ministry', name: 'men', audience: 'menDescription', details: 'menDetails', photo: 'giving_hands.jpg', alt: undefined, subject: 'Joining the Men ministry', action: 'ministryInquiry' },
  { id: 'music-ministry', name: 'music', audience: 'musicDescription', details: 'musicDetails', photo: 'christmas-candlelight-service.jpg', alt: 'christmasPhoto', subject: 'Joining the Music ministry', action: 'ministryInquiry' },
  { id: 'kids-ministry', name: 'kidsTitle', audience: undefined, details: 'kidsDescription', photo: 'kids-ministry.jpg', alt: 'kidsPhoto', subject: 'Visiting Kids Ministry', action: 'kidsLink' },
  { id: 'volunteers', name: 'volunteerTitle', audience: undefined, details: 'volunteerDescription', photo: 'unity_hands.jpg', alt: undefined, subject: 'Volunteering at Riverside Chapel', action: 'volunteerLink' },
] as const;

export default function MinistriesSection() {
  const { copy } = useLocale();
  const { videoProps, playing, unavailable, togglePlayback } = useBackgroundVideo(communityCoverVideo);
  const motionLabel = playing ? copy.pauseBackgroundMotion : copy.playBackgroundMotion;
  return (
    <section tabIndex={-1} id="ministries" className="section-space ministry-section" aria-labelledby="ministries-title">
      <div className="shell">
        <div className="ministry-cover">
          <video className="ministry-cover-video" aria-hidden="true" {...videoProps} poster={asset('riverside-community-cover.jpg')} />
          <div className="ministry-cover-copy">
            <p className="eyebrow">{copy.ministries}</p>
            <h2 id="ministries-title">{copy.communityTitle}</h2>
            <a className="button button-glass" href="#community-groups">{copy.exploreMinistries}<ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          {!unavailable && (
            <button className="ministry-motion-control" type="button" aria-label={motionLabel} title={motionLabel} onClick={togglePlayback}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
          )}
        </div>
        <div className="ministry-directory" id="community-groups" tabIndex={-1}>
          <p>{copy.communityIntro}</p>
          <nav aria-label={copy.ministries}>
            {ministries.map(({ id, name }) => (
              <a href={`#${id}`} key={id}>{copy[name]}<ArrowDown size={15} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
        <div className="ministry-list">
          {ministries.map(({ id, name, audience, details, photo, alt, subject, action }) => (
            <article className="ministry-card" key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
              <div className="photo-frame">
                <img src={asset(photo)} alt={alt ? copy[alt] : ''} loading="lazy" decoding="async" />
              </div>
              <div className="ministry-copy">
                <h3 id={`${id}-title`}>{copy[name]}</h3>
                {audience && <p className="ministry-audience">{copy[audience]}</p>}
                <p>{copy[details]}</p>
                <a className="ministry-inquiry" href={emailLink(subject)}>
                  {copy[action]}{action === 'ministryInquiry' && <span className="sr-only"> · {copy[name]}</span>}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
