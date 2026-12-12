import { asset } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function IntroductionSection() {
  const { copy } = useLocale();

  return (
    <section className="shell section-space introduction" id="introduction" aria-labelledby="introduction-title" tabIndex={-1}>
      <div className="introduction-copy">
        <div className="section-heading"><h2 id="introduction-title">{copy.introductionTitle}</h2></div>
        <p>{copy.introductionCopy}</p>
      </div>
      <div className="photo-frame">
        <img src={asset('riverside-community.jpg')} alt={copy.communityPhoto} width={1600} height={882} loading="lazy" />
      </div>
    </section>
  );
}
