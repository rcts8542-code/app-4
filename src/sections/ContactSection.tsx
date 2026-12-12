import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { asset, chapelEmail, chapelPhone, chapelPhoneLink } from '../lib/chapel';
import { useLocale } from '../lib/locale';

const contactFields = ['name', 'email', 'message'] as const;
type ContactField = typeof contactFields[number];

export default function ContactSection() {
  const { copy } = useLocale();
  const [invalidFields, setInvalidFields] = useState<ContactField[]>([]);
  const [draft, setDraft] = useState<'idle' | 'requested' | 'error'>('idle');

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const values = Object.fromEntries(contactFields.map((field) => [field, String(fields.get(field) ?? '').trim()]));
    const invalid = contactFields.filter((field) => {
      const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#contact-${field}`);
      return !values[field] || !input?.validity.valid;
    });
    setInvalidFields(invalid);
    if (invalid.length) {
      setDraft('idle');
      window.requestAnimationFrame(() => form.querySelector<HTMLElement>(`#contact-${invalid[0]}`)?.focus());
      return;
    }
    try {
      const body = encodeURIComponent(`${values.message}\r\n\r\n${values.name}\r\n${values.email}`);
      window.location.href = `mailto:${chapelEmail}?subject=Riverside%20Chapel%20enquiry&body=${body}`;
      setDraft('requested');
    } catch {
      setDraft('error');
    }
  }

  function fieldFeedback(field: ContactField) {
    return {
      'aria-invalid': invalidFields.includes(field) || undefined,
      'aria-describedby': invalidFields.includes(field) ? `contact-${field}-error` : undefined,
      onChange: () => {
        setInvalidFields((current) => current.filter((invalid) => invalid !== field));
        setDraft('idle');
      },
    };
  }

  return (
    <section tabIndex={-1} id="contact" className="section-space contact-section" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section-heading contact-intro">
          <div>
            <p className="contact-location">{copy.serviceArea}</p>
            <h2 id="contact-title">{copy.contactTitle}</h2>
          </div>
          <p className="contact-intro-copy">{copy.contactIntro}</p>
        </div>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={openEmailDraft} noValidate aria-labelledby="contact-form-title" aria-describedby="email-help">
            <h3 id="contact-form-title">{copy.writeToChapel}</h3>
            <p id="email-help">{copy.emailHelp}</p>
            <div className="contact-fields">
              <div>
                <label htmlFor="contact-name">{copy.name}</label>
                <input id="contact-name" name="name" autoComplete="name" required maxLength={100} {...fieldFeedback('name')} />
                {invalidFields.includes('name') && <p className="field-error" id="contact-name-error">{copy.nameError}</p>}
              </div>
              <div>
                <label htmlFor="contact-email">{copy.email}</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} {...fieldFeedback('email')} />
                {invalidFields.includes('email') && <p className="field-error" id="contact-email-error">{copy.emailError}</p>}
              </div>
              <div className="contact-message-field">
                <label htmlFor="contact-message">{copy.message}</label>
                <textarea id="contact-message" name="message" rows={4} required maxLength={1000} {...fieldFeedback('message')} />
                {invalidFields.includes('message') && <p className="field-error" id="contact-message-error">{copy.messageError}</p>}
              </div>
            </div>
            <div className="contact-form-action">
              <button type="submit" className="button button-dark">{copy.openDraft}<ArrowRight aria-hidden="true" size={18} /></button>
            </div>
            <div role="status">{draft === 'requested' && <p className="form-status">{copy.draftReady}</p>}</div>
            {draft !== 'idle' && <p>{copy.draftHelp} <a className="text-link" href={`mailto:${chapelEmail}`}>{chapelEmail}</a></p>}
          </form>
          <div className="contact-card">
            <h3>Riverside Chapel</h3>
            <p>{copy.serviceName}</p>
            <address>
              <a href={`mailto:${chapelEmail}`}><Mail aria-hidden="true" /> {chapelEmail}</a>
              <a href={chapelPhoneLink}><Phone aria-hidden="true" /> {chapelPhone}</a>
            </address>
            <a className="contact-directions" href="#service-venues">{copy.directions}<ArrowUpRight size={17} aria-hidden="true" /></a>
            <div className="contact-photo">
              <img src={asset('riverside-worship-hero-small.jpg')} alt="" width={840} height={458} loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
