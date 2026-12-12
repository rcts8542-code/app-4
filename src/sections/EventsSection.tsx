import { useEffect, useState } from 'react';
import { ArrowDown, BookOpen, CalendarDays, CalendarPlus, ChevronDown, Video } from 'lucide-react';
import { christmasServiceStart, decemberPrayerSchedule, downloadDecemberPrayerCalendar, emailLink, hasEventDayPassed, kidsChristmasPartyStart } from '../lib/chapel';
import { useLocale } from '../lib/locale';
import ChristmasAnnouncement from './ChristmasAnnouncement';
import KidsChristmasAnnouncement from './KidsChristmasAnnouncement';

const featuredEvents = [
  { start: kidsChristmasPartyStart, Card: KidsChristmasAnnouncement },
  { start: christmasServiceStart, Card: ChristmasAnnouncement },
];

const kidsChristmasPartyDate = kidsChristmasPartyStart.slice(0, 10);
const decemberWorshipSchedule = [
  { date: kidsChristmasPartyDate, assignment: 'LG-MARK' },
  { date: '2026-12-13', assignment: 'LG-JOHN' },
  { date: christmasServiceStart.slice(0, 10), assignment: null },
  { date: '2026-12-27', assignment: 'LG-LUKE' },
];

export default function EventsSection() {
  const { language, copy } = useLocale();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const updateDate = () => setNow(new Date());
    const timer = window.setInterval(updateDate, 60_000);
    window.addEventListener('focus', updateDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', updateDate);
    };
  }, []);

  const upcoming = featuredEvents.filter(({ start }) => !hasEventDayPassed(start, now));
  const archived = featuredEvents.filter(({ start }) => hasEventDayPassed(start, now));
  const shortDate = new Intl.DateTimeFormat(language, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  return (
    <section tabIndex={-1} id="events" className="shell section-space" aria-labelledby="events-title">
      <div className="section-heading section-heading-row">
        <h2 id="events-title">{copy.eventsTitle}</h2>
        <a className="text-link with-arrow" href="#event-schedule">{copy.viewEvents}<ArrowDown size={17} aria-hidden="true" /></a>
      </div>
      {upcoming.length > 0 && (
        <div className="featured-events">
          <p className="eyebrow">{copy.upcomingEvents}</p>
          <h3 className="subheading">{copy.christmasAtRiverside}</h3>
          <div className="announcements-grid">
            {upcoming.map(({ start, Card }) => <Card key={start} past={false} />)}
          </div>
        </div>
      )}
      <div className="event-list" id="event-schedule" tabIndex={-1}>
        <details>
          <summary>
            <span className="icon-tile"><CalendarDays aria-hidden="true" /></span>
            <span><strong>{copy.worshipEvent}</strong><small>{copy.worshipEventDetails}</small></span>
            <ChevronDown aria-hidden="true" className="event-chevron" />
          </summary>
          <div className="event-content">
            <table className="event-schedule">
              <caption>{copy.worshipSchedule}</caption>
              <thead>
                <tr><th scope="col">{copy.date}</th><th scope="col">{copy.assignment}</th></tr>
              </thead>
              <tbody>
                {decemberWorshipSchedule.map(({ date, assignment }) => (
                  <tr key={date}>
                    <th scope="row"><time dateTime={date}>{shortDate.format(new Date(date))}</time></th>
                    <td>
                      {assignment ?? (
                        <>
                          <a className="underline underline-offset-4" href="#christmas-service">{copy.christmasService}</a>
                          <br />
                          <time dateTime={christmasServiceStart}>{copy.christmasTime}</time>
                        </>
                      )}
                      {date === kidsChristmasPartyDate && (
                        <>
                          <br />
                          <a className="underline underline-offset-4" href="#kids-christmas-party">{copy.kidsChristmasTitle}</a>
                          <br />
                          <time dateTime={kidsChristmasPartyStart}>{copy.kidsChristmasTime}</time>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{copy.venueDetails}</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="icon-tile"><BookOpen aria-hidden="true" /></span>
            <span><strong>{copy.institute}</strong><small>{copy.instituteTime}</small></span>
            <ChevronDown aria-hidden="true" className="event-chevron" />
          </summary>
          <div className="event-content">
            <p>
              {copy.professor}<a className="underline underline-offset-4" href="https://www.facebook.com/ibes.palileo" target="_blank" rel="noreferrer">
                Ptr. Ibes Palileo<span className="sr-only">{copy.newTab}</span>
              </a>
            </p>
            <a className="text-link" href="https://www.facebook.com/ABMIjapan" target="_blank" rel="noreferrer">
              {copy.instituteLink}<span className="sr-only">{copy.newTab}</span>
            </a>
          </div>
        </details>
        <details>
          <summary>
            <span className="icon-tile"><Video aria-hidden="true" /></span>
            <span><strong>{copy.prayerMeeting}</strong><small>{copy.prayerMeetingTime}</small></span>
            <ChevronDown aria-hidden="true" className="event-chevron" />
          </summary>
          <div className="event-content">
            <table className="event-schedule">
              <caption>{copy.prayerSchedule}</caption>
              <thead>
                <tr><th scope="col">{copy.date}</th><th scope="col">{copy.devotionLeader}</th><th scope="col">{copy.worshipLeader}</th></tr>
              </thead>
              <tbody>
                {decemberPrayerSchedule.map(({ date, devotion, worship }) => (
                  <tr key={date}>
                    <th scope="row"><time dateTime={date}>{shortDate.format(new Date(date))}</time></th>
                    <td>{devotion}</td>
                    <td>{worship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="actions">
              <button className="button button-dark" type="button" onClick={() => downloadDecemberPrayerCalendar(copy)}>
                <CalendarPlus aria-hidden="true" size={18} /> {copy.addDecemberSchedule}
              </button>
              <a className="button button-outline" href={emailLink('Zoom link for the RCTS Online Prayer Meeting')}>{copy.zoomLink}</a>
            </div>
          </div>
        </details>
        <details>
          <summary>
            <span className="icon-tile"><Video aria-hidden="true" /></span>
            <span><strong>{copy.youthBibleStudy}</strong><small>{copy.youthBibleStudyTime}</small></span>
            <ChevronDown aria-hidden="true" className="event-chevron" />
          </summary>
          <div className="event-content">
            <p>{copy.youthBibleStudyHosts}</p>
            <a className="text-link" href={emailLink('Zoom link and time zone for Jp/Ph Youth Bible Study')}>{copy.youthBibleStudyLink}</a>
          </div>
        </details>
      </div>
      <section className="event-archive" id="event-archive" aria-labelledby="event-archive-title">
        <h3 className="subheading" id="event-archive-title">{copy.archiveTitle}</h3>
        {archived.length > 0 && (
          <div className="announcements-grid">
            {archived.map(({ start, Card }) => <Card key={start} past />)}
          </div>
        )}
        <article className="archived-camp">
          <p className="eyebrow">{copy.familyCampDates}</p>
          <h4>{copy.familyCamp}</h4>
          <p>{copy.familyCampDescription}</p>
          <a className="text-link" href={emailLink('Next Riverside Chapel Family Camp')}>{copy.familyCampLink}</a>
        </article>
      </section>
    </section>
  );
}
