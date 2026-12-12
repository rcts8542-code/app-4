import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useBackgroundVideo } from '../hooks/use-background-video';
import { asset } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function HeroBackdrop() {
  const { copy } = useLocale();
  const [film] = useState(() => window.matchMedia('(max-width: 740px)').matches
    ? 'riverside-home-worship-mobile'
    : 'riverside-home-worship');
  const { videoProps, playing, unavailable, togglePlayback } = useBackgroundVideo(asset(film + '.mp4'));
  const label = playing ? copy.pauseBackgroundMotion : copy.playBackgroundMotion;

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <video className="hero-video" {...videoProps} poster={asset(film + '.jpg')} />
      </div>
      {!unavailable && (
        <button className="hero-motion-control" type="button" aria-label={label} title={label} onClick={togglePlayback}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
