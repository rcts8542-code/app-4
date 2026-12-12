import { asset, emailLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function GivingSection() {
  const { copy } = useLocale();
  return (
    <section tabIndex={-1} id="giving" className="shell section-space" aria-labelledby="giving-title">
      <div className="giving-panel">
        <div className="giving-copy">
          <p className="eyebrow">{copy.giving}</p>
          <h2 id="giving-title">{copy.givingTitle}</h2>
          <p>{copy.givingDescription}</p>
          <p className="giving-closing">{copy.givingClosing}</p>
          <a className="button button-dark" href={emailLink('Giving to Riverside Chapel')}>{copy.givingLink}</a>
        </div>
        <div className="giving-image-frame">
          <img src={asset('giving-offering.jpg')} alt={copy.givingImageAlt} width={3024} height={4032} loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  );
}
