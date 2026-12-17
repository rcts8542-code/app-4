import type { SiteCopy } from './translations/en';

const mapsLink = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const shindenDirectionsUrl = mapsLink('新田ミニコミュニティセンター 埼玉県草加市金明町164-2');
export const matsubaraDirectionsUrl = mapsLink('松原ミニコミュニティセンター 埼玉県草加市旭町4-1-16');
export const sokaCentralDirectionsUrl = mapsLink('草加市中央公民館 埼玉県草加市住吉2-9-1');
export const sokaCentralMapEmbedUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=139.8068%2C35.8281%2C139.8134%2C35.833&layer=mapnik&marker=35.83047908%2C139.8100913';
export const chapelEmail = 'riversidechurchtagalogservice@gmail.com';
export const chapelPhone = '+81 80-4167-6930';
export const chapelPhoneLink = 'tel:+818041676930';
export const chapelFacebook = 'https://www.facebook.com/profile.php?id=61574137223090';
export const sermonFacebookVideo = 'https://www.facebook.com/61574137223090/videos/1486535196252758/';
export const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;
export const christmasServiceStart = '2026-12-20T15:00:00+09:00';
export const kidsChristmasPartyStart = '2026-12-06T15:00:00+09:00';
const millisecondsPerHour = 60 * 60 * 1000;
const japanOffset = 9 * millisecondsPerHour;

export function hasEventDayPassed(start: string, now: Date) {
  const todayInJapan = new Date(now.getTime() + japanOffset).toISOString().slice(0, 10);
  return start.slice(0, 10) < todayInJapan;
}
export const decemberPrayerSchedule = [
  { date: '2026-12-01', devotion: 'Sis. Sherry Ann', worship: 'Sis. Carine' },
  { date: '2026-12-08', devotion: 'Sis. Carine', worship: 'Sis. Manuela' },
  { date: '2026-12-15', devotion: 'Sis. KT', worship: 'Sis. Manuela' },
  { date: '2026-12-22', devotion: 'Ptra. Girlie', worship: 'Sis. Sherry Ann' },
  { date: '2026-12-29', devotion: 'Sis. Marcela', worship: 'Sis. Sherry Ann' },
];

export function emailLink(subject: string, recipient = chapelEmail) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}`;
}

export function facebookVideoPlayerUrl(videoUrl: string) {
  const player = new URL('https://www.facebook.com/plugins/video.php');
  player.search = new URLSearchParams({ href: videoUrl, show_text: 'false' }).toString();
  return player.href;
}

const calendarTimestamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
// Keep existing calendar UIDs stable so reimports can match prior entries.
const calendarUidDomain = 'riversidechapel.sg';
const sundayCalendarUid = `sunday-tagalog-service@${calendarUidDomain}`;
const sundayStartHour = 15;
const sundayEndHour = 21;

export function downloadSundayCalendar(copy: SiteCopy) {
  const christmasStart = new Date(christmasServiceStart);
  const christmasMidnight = new Date(`${christmasServiceStart.slice(0, 10)}T00:00:00+09:00`);
  const christmasRegularStart = new Date(christmasMidnight.getTime() + sundayStartHour * millisecondsPerHour);
  const now = new Date();
  const sunday = new Date(now.getTime() + japanOffset);
  sunday.setUTCDate(sunday.getUTCDate() + (7 - sunday.getUTCDay()) % 7);
  sunday.setUTCHours(sundayStartHour, 0, 0, 0);
  const regularStart = sunday.getTime() - japanOffset;
  const nextServiceStart = regularStart === christmasRegularStart.getTime() ? christmasStart.getTime() : regularStart;
  if (nextServiceStart < now.getTime()) {
    sunday.setUTCDate(sunday.getUTCDate() + 7);
  }

  const start = new Date(sunday.getTime() - japanOffset);
  const end = new Date(start.getTime() + (sundayEndHour - sundayStartHour) * millisecondsPerHour);
  const timestamp = calendarTimestamp(now);
  const events = [
    'BEGIN:VEVENT',
    `UID:${sundayCalendarUid}`,
    `DTSTAMP:${timestamp}`,
    `DTSTART:${calendarTimestamp(start)}`,
    `DTEND:${calendarTimestamp(end)}`,
    'RRULE:FREQ=WEEKLY;BYDAY=SU',
    calendarText('SUMMARY', copy.pageTitle),
    calendarText('LOCATION', copy.serviceVenues),
    calendarText('DESCRIPTION', `${copy.sundayCalendarDescription}\n${copy.confirmVenue}`),
    'END:VEVENT',
  ];
  if (start <= christmasRegularStart) {
    events.push(
      'BEGIN:VEVENT',
      `UID:${sundayCalendarUid}`,
      `DTSTAMP:${timestamp}`,
      `RECURRENCE-ID:${calendarTimestamp(christmasRegularStart)}`,
      `DTSTART:${calendarTimestamp(christmasStart)}`,
      calendarText('SUMMARY', copy.christmasService),
      calendarText('LOCATION', `${copy.christmasVenue}, ${copy.christmasAddress}`),
      'END:VEVENT',
    );
  }
  downloadCalendar('riverside-sunday-service.ics', events);
}

export function downloadDecemberPrayerCalendar(copy: SiteCopy) {
  const timestamp = calendarTimestamp(new Date());
  const events = decemberPrayerSchedule.flatMap(({ date, devotion, worship }) => [
    'BEGIN:VEVENT',
    `UID:rcts-online-prayer-${date}@${calendarUidDomain}`,
    `DTSTAMP:${timestamp}`,
    `DTSTART:${calendarTimestamp(new Date(`${date}T20:30:00+09:00`))}`,
    calendarText('SUMMARY', copy.prayerMeeting),
    calendarText('LOCATION', copy.zoomLocation),
    calendarText('DESCRIPTION', `${copy.devotionLeader}: ${devotion}\n${copy.worshipLeader}: ${worship}`),
    'END:VEVENT',
  ]);
  downloadCalendar('rcts-prayer-meetings-december-2026.ics', events);
}

function calendarText(property: string, value: string) {
  return property + ':' + value.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
}

function foldCalendarLine(line: string) {
  const encoder = new TextEncoder();
  let result = '';
  let bytes = 0;
  for (const character of line) {
    const length = encoder.encode(character).length;
    if (bytes + length > 75) {
      result += '\r\n ';
      bytes = 1;
    }
    result += character;
    bytes += length;
  }
  return result;
}

function downloadCalendar(filename: string, events: string[]) {
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Riverside Chapel//Tagalog Service//EN',
    ...events,
    'END:VCALENDAR',
    '',
  ].map(foldCalendarLine).join('\r\n');

  const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
