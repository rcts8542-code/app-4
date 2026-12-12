import { CalendarPlus, Languages, UsersRound, Utensils } from 'lucide-react';
import { downloadSundayCalendar } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const serviceDetails = [
  { icon: Languages, title: 'tagalogWorship', description: 'tagalogWorshipDetails', href: undefined },
  { icon: UsersRound, title: 'childrenProgram', description: 'childrenProgramDetails', href: '#kids-ministry' },
  { icon: Utensils, title: 'fellowshipLunch', description: 'fellowshipLunchDetails', href: undefined },
] as const;

export default function ServiceTimesSection() {
  const { copy } = useLocale();
  return (
    <section tabIndex={-1} id="service-times" className="shell section-space" aria-labelledby="service-title">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">{copy.sundayService} · {copy.sundayTime} JST</p>
          <h2 id="service-title">{copy.sundayExpectations}</h2>
        </div>
        <div className="actions visit-actions">
          <a className="button button-dark" href="#service-venues">{copy.planYourVisit}</a>
          <button className="button button-outline" type="button" onClick={() => downloadSundayCalendar(copy)}>
            <CalendarPlus aria-hidden="true" size={19} /> {copy.addToCalendar}
          </button>
        </div>
      </div>
      <div className="three-grid">
        {serviceDetails.map(({ icon: Icon, title, description, href }) => (
          <article className="feature-card" key={title}>
            <span className="icon-tile"><Icon aria-hidden="true" /></span>
            <h3>{copy[title]}</h3><p>{copy[description]}</p>
            {href && <a className="text-link" href={href}>{copy.exploreKids}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
