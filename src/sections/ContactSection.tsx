import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { chapelEmail, chapelPhone, chapelPhoneLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

type Field = 'name' | 'email' | 'message';
type FormState = 'idle' | 'requested' | 'error';
const subjectValues = ['General Inquiry', 'Visiting Us', 'Worship Services', 'Ministries', 'Prayer Request', 'Other'] as const;

export default function ContactSection() {
  const { copy } = useLocale();
  const [invalidFields, setInvalidFields] = useState<Field[]>([]);
  const [state, setState] = useState<FormState>('idle');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields: Field[] = ['name', 'email', 'message'];
    const invalid = fields.filter((field) => {
      const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#contact-${field}`);
      return !input?.value.trim() || !input.validity.valid || (field === 'message' && input.value.trim().length < 10);
    });
    setInvalidFields(invalid);
    setState('idle');
    if (invalid.length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`#contact-${invalid[0]}`)?.focus());
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? subjectValues[0]);
    const message = String(data.get('message') ?? '').trim();
    const body = `${copy.fullName}: ${name}\n${copy.emailAddress}: ${email}\n${copy.subject}: ${subject}\n\n${message}`;
    window.location.href = `mailto:${chapelEmail}?subject=${encodeURIComponent(`[Website] ${subject} - ${name}`)}&body=${encodeURIComponent(body)}`;
    setState('requested');
  }

  function feedback(field: Field) {
    const invalid = invalidFields.includes(field);
    return {
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? `contact-${field}-error` : undefined,
      onChange: () => {
        setInvalidFields((current) => current.filter((entry) => entry !== field));
        setState('idle');
      },
    };
  }

  const fieldError = (field: Field) => field === 'name' ? copy.nameError : field === 'email' ? copy.emailError : copy.messageError;

  return (
    <section tabIndex={-1} id="contact" className="section-space contact-section" aria-labelledby="contact-title">
      <div className="shell">
        <header className="contact-heading">
          <h2 id="contact-title">{copy.contactTitle}</h2>
          <span className="contact-heading-rule" aria-hidden="true" />
          <p>{copy.contactIntro}</p>
        </header>
        <div className="contact-layout">
          <div className="contact-form-column">
            <form className="contact-form" onSubmit={submit} noValidate aria-label={copy.contactTitle}>
              <div className="contact-fields">
                <div>
                  <label htmlFor="contact-name">{copy.fullName} <span aria-hidden="true">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" placeholder={copy.fullNamePlaceholder} required maxLength={100} {...feedback('name')} />
                  {invalidFields.includes('name') && <p className="field-error" id="contact-name-error">{fieldError('name')}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email">{copy.emailAddress} <span aria-hidden="true">*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="name@example.com" required maxLength={254} {...feedback('email')} />
                  {invalidFields.includes('email') && <p className="field-error" id="contact-email-error">{fieldError('email')}</p>}
                </div>
                <div>
                  <label htmlFor="contact-subject">{copy.subject}</label>
                  <select id="contact-subject" name="subject" defaultValue={subjectValues[0]}>
                    {subjectValues.map((value, index) => <option key={value} value={value}>{copy.subjectOptions[index]}</option>)}
                  </select>
                </div>
                <div className="contact-message-field">
                  <label htmlFor="contact-message">{copy.message} <span aria-hidden="true">*</span></label>
                  <textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={2000} placeholder={copy.messagePlaceholder} {...feedback('message')} />
                  {invalidFields.includes('message') && <p className="field-error" id="contact-message-error">{fieldError('message')}</p>}
                </div>
              </div>
              <p className="contact-privacy">{copy.contactPrivacy}</p>
              {state === 'requested' && <p className="contact-success" role="status" aria-live="polite">{copy.contactDraftReady}</p>}
              <button type="submit" className="button button-dark contact-submit">{copy.submitMessage}<ArrowRight aria-hidden="true" size={18} /></button>
              <p className="contact-direct-email">{copy.alternativeEmail} <a href={`mailto:${chapelEmail}?subject=${encodeURIComponent(copy.contactTitle)}`}>{copy.emailDirectly}</a>.</p>
            </form>
          </div>
          <aside className="contact-card" aria-label={copy.chapelContactDetails}>
            <h3>Riverside Chapel</h3>
            <p className="contact-card-service">{copy.serviceName}</p>
            <div className="contact-card-divider" />
            <dl className="contact-details">
              <div>
                <dt><Mail aria-hidden="true" /> {copy.emailLabel}</dt>
                <dd><a href={`mailto:${chapelEmail}`}>{chapelEmail}</a></dd>
              </div>
              <div>
                <dt><Phone aria-hidden="true" /> {copy.phoneLabel}</dt>
                <dd><a href={chapelPhoneLink}>{chapelPhone}</a></dd>
              </div>
              <div>
                <dt><MapPin aria-hidden="true" /> {copy.worshipServices}</dt>
                {/* TODO: Replace with confirmed weekly service time and venue. */}
                <dd>{copy.contactServicePlaceholder}</dd>
              </div>
            </dl>
            <div className="contact-card-divider" />
            <a className="contact-directions" href="#service-venues">{copy.viewVenues}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </aside>
        </div>
      </div>
    </section>
  );
}
