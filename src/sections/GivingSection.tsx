import { emailLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

export default function GivingSection() {
  const { copy } = useLocale();
  return (
    <section tabIndex={-1} id="giving" className="shell section-space" aria-labelledby="giving-title">
      <div className="giving-panel">
        <div>
          <p className="eyebrow">{copy.giving}</p>
          <h2 id="giving-title">{copy.givingTitle}</h2>
          <p>{copy.givingDescription}</p>
        </div>
        <a className="button button-dark" href={emailLink('Giving to Riverside Chapel')}>{copy.givingLink}</a>
      </div>
    </section>
  );
}
