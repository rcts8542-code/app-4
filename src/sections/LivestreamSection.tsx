import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, CalendarPlus, Play, Search } from 'lucide-react';
import { asset, chapelFacebook, downloadSundayCalendar, facebookVideoPlayerUrl, sermonFacebookVideo } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const recordings = [
  {
    url: sermonFacebookVideo,
    title: 'sermonTitle',
    date: '2026-12-06',
    speaker: 'watchPastorName',
    photo: 'december-6-sermon-cover.jpg',
  },
  {
    url: 'https://www.facebook.com/61574137223090/videos/1182838134209471',
    title: 'hearingSermonTitle',
    date: '2026-11-29',
    speaker: 'pastorRollyMata',
    photo: 'riverside-home-worship.jpg',
  },
] as const;

type Recording = (typeof recordings)[number];

function RecordingPlayer({ recording, close }: { recording: Recording; close: () => void }) {
  const { copy } = useLocale();
  const [loading, setLoading] = useState(true);
  const focusPlayer = useCallback((frame: HTMLIFrameElement | null) => frame?.focus({ preventScroll: true }), []);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 8000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="watch-player">
      <div className="watch-player-frame">
        <iframe
          src={facebookVideoPlayerUrl(recording.url)}
          title={copy[recording.title]}
          ref={focusPlayer}
          onLoad={() => setLoading(false)}
          onError={() => setLoading(false)}
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="watch-player-details">
        <h3>{copy[recording.title]}</h3>
        <p className="watch-player-status" role="status">{loading ? copy.playerLoading : copy.playerFallback}</p>
        <div className="actions">
          <a className="text-link" href={recording.url} target="_blank" rel="noreferrer">
            {copy.watchOnFacebook}<span className="sr-only">{copy.newTab}</span>
          </a>
          <button className="button button-outline" type="button" onClick={close}>{copy.closeRecording}</button>
        </div>
      </div>
    </div>
  );
}

export default function LivestreamSection() {
  const { copy, language } = useLocale();
  const [activeRecording, setActiveRecording] = useState<Recording | null>(null);
  const [search, setSearch] = useState('');
  const section = useRef<HTMLElement>(null);
  const featuredButton = useRef<HTMLButtonElement>(null);
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' });
  const formatDate = (date: string) => dateFormat.format(new Date(date));
  const query = search.trim().normalize('NFKC').toLocaleLowerCase(language);
  const results = recordings.filter(({ title, date, speaker }) =>
    [copy[title], formatDate(date), date, speaker ? copy[speaker] : '']
      .join(' ').normalize('NFKC').toLocaleLowerCase(language).includes(query),
  );

  function openRecording(recording: Recording) {
    setActiveRecording(recording);
    section.current?.scrollIntoView();
  }

  function closeRecording() {
    setActiveRecording(null);
    featuredButton.current?.focus({ preventScroll: true });
  }

  return (
    <section ref={section} tabIndex={-1} id="livestream" className="shell section-space" aria-labelledby="livestream-title">
      <div className="watch-feature">
        <div className="watch-feature-copy">
          <p className="eyebrow">{copy.serviceName}</p>
          <h2 id="livestream-title">{copy.livestreamTitle}</h2>
          <p className="watch-feature-description">{copy.livestreamDescription}</p>
          <div className="actions">
            <button ref={featuredButton} className="button button-dark" type="button" onClick={() => openRecording(recordings[0])}>
              <Play aria-hidden="true" size={18} />{copy.watchFeatured}
            </button>
            <a className="button button-outline" href="#sunday-recordings">
              {copy.browseRecordings}<ArrowDown aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
        {activeRecording ? (
          <RecordingPlayer key={activeRecording.url} recording={activeRecording} close={closeRecording} />
        ) : (
          <div className="photo-frame watch-photo">
            <img src={asset('riverside-watch-portrait.jpg')} width={2688} height={2150} alt={copy.watchPhotoAlt} loading="lazy" />
          </div>
        )}
      </div>
      <section id="sunday-recordings" className="watch-library" tabIndex={-1} aria-labelledby="watch-library-title">
        <div className="section-heading section-heading-row">
          <h3 id="watch-library-title" className="subheading">{copy.watchLibraryTitle}</h3>
          <a className="text-link with-arrow" href={chapelFacebook} target="_blank" rel="noreferrer">
            {copy.chapelFacebook}<span className="sr-only">{copy.newTab}</span><ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="watch-library-layout">
          <div className="watch-library-tools">
            <div className="watch-search" role="search" aria-label={copy.searchRecordings}>
              <label htmlFor="recording-search" className="sr-only">{copy.searchRecordings}</label>
              <Search aria-hidden="true" size={18} />
              <input id="recording-search" placeholder={copy.searchRecordings} type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <button type="button" className="button button-outline" onClick={() => downloadSundayCalendar(copy)}>
              <CalendarPlus aria-hidden="true" size={18} /> {copy.addToCalendar}
            </button>
          </div>
          <div className="watch-recordings">
            <p className="watch-search-status" role="status">{results.length === 0 ? copy.noRecordingsFound : ''}</p>
            {results.map((recording) => (
              <article className="watch-card" key={recording.url}>
                <div className="photo-frame"><img src={asset(recording.photo)} alt="" loading="lazy" /></div>
                <div className="watch-card-copy">
                  <time dateTime={recording.date}>{formatDate(recording.date)}</time>
                  <h4>{copy[recording.title]}</h4>
                  {recording.date === '2026-12-06' && <p>{copy.sermonBibleVerse}</p>}
                  {recording.date === '2026-11-29' && <p>{copy.hearingSermonBibleVerse}</p>}
                  {recording.speaker && <p>{copy[recording.speaker]}</p>}
                  {recording.date === '2026-12-06' && <p>{copy.sermonEncouragement}</p>}
                  {recording.date === '2026-11-29' && <p>{copy.hearingSermonEncouragement}</p>}
                  {recording.date === '2026-11-29' && <p><strong>{copy.sundayRecordingTitle}</strong></p>}
                  <div className="actions">
                    <button className="button button-outline" type="button" onClick={() => openRecording(recording)}>
                      <Play aria-hidden="true" size={16} />{copy.playRecording}<span className="sr-only"> · {copy[recording.title]}</span>
                    </button>
                    <a className="text-link" href={recording.url} target="_blank" rel="noreferrer">
                      {copy.watchOnFacebook}<span className="sr-only"> · {copy[recording.title]}{copy.newTab}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
