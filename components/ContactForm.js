'use client';

import { useState } from 'react';
import { CONTACT_EMAIL } from '../data/contact';
import { useLanguage } from '../lang/LanguageProvider';
import { formatText } from './LocalizedText';

export default function ContactForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();
    const subject = `${t.contactForm.title} — ${name}`;
    const body = `${t.contactForm.name}: ${name}\n${t.contactForm.email}: ${email}\n\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="auth-form contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        {t.contactForm.name}
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder={t.contactForm.namePlaceholder}
          aria-required="true"
        />
      </label>
      <label>
        {t.contactForm.email}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t.contactForm.emailPlaceholder}
          aria-required="true"
        />
      </label>
      <label>
        {t.contactForm.message}
        <textarea
          name="message"
          rows={6}
          required
          placeholder={t.contactForm.messagePlaceholder}
          aria-required="true"
        />
      </label>
      <button className="auth-button" type="submit">
        {t.contactForm.send}
      </button>
      {sent && (
        <p className="auth-notice" role="status">
          {formatText(t.contactForm.sentNotice, { email: CONTACT_EMAIL })}
        </p>
      )}
    </form>
  );
}
