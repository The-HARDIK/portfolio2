'use client';

import { useState } from 'react';
import { CONTACT_SECTION, SITE } from '@/lib/content';
import Reveal from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { useToast } from '@/components/ui/Toast';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      showToast('Email copied.');
    } catch {
      const mailEl = document.getElementById('mail');
      if (mailEl) {
        const range = document.createRange();
        range.selectNodeContents(mailEl);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        showToast('Selected. Press Ctrl/⌘ + C.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      showToast('Please enter your name.', 'error');
      return;
    }
    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    if (trimmedMessage.length < 2) {
      showToast('Please enter a message.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        showToast(data.error || 'Could not send message. Try again.', 'error');
        return;
      }
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
      showToast('Message sent. I will get back to you soon.');
    } catch {
      showToast('Network error. Please try emailing directly.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="wrap">
        <div className="contact-grid">
          <Reveal>
            <p className="eyebrow">
              <span className="dot" /> {CONTACT_SECTION.eyebrow}
            </p>
            <h2 className="giant" style={{ marginTop: 18 }}>
              {CONTACT_SECTION.headingLead}{' '}
              <span>{CONTACT_SECTION.headingOutline}</span>
            </h2>
            <p
              className="sub"
              style={{
                marginTop: 20,
                maxWidth: '46ch',
                color: 'var(--mute)',
                fontSize: '1.0625rem',
              }}
            >
              {CONTACT_SECTION.sub}
            </p>
            <div className="tags" style={{ marginTop: 18 }}>
              {CONTACT_SECTION.chips.map((chip) => (
                <span
                  key={chip.label}
                  className={`chip${chip.highlight ? ' hl' : ''}`}
                >
                  {chip.label}
                </span>
              ))}
            </div>
            <div className="mailrow">
              <span className="mail" id="mail">
                {SITE.email}
              </span>
              <MagneticButton
                label={CONTACT_SECTION.copyButton.label}
                hoverLabel={CONTACT_SECTION.copyButton.hoverLabel}
                arrow="↗"
                primary
                magnetic
                onClick={copyEmail}
              />
            </div>
            <div className="socials">
              {CONTACT_SECTION.socials.map((social) => (
                <MagneticButton
                  key={social.label}
                  label={social.label}
                  hoverLabel={social.hoverLabel}
                  href={social.href}
                  arrow={social.arrow}
                  external={social.external}
                  small
                  magnetic
                />
              ))}
            </div>
          </Reveal>

          <Reveal>
            <form
              className="glass"
              id="form"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="fw">
                  Website
                  <input
                    id="fw"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>
              <label htmlFor="fn">
                {CONTACT_SECTION.form.nameLabel}
                <input
                  id="fn"
                  name="name"
                  placeholder={CONTACT_SECTION.form.namePlaceholder}
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label htmlFor="fe">
                {CONTACT_SECTION.form.emailLabel}
                <input
                  id="fe"
                  name="email"
                  type="email"
                  placeholder={CONTACT_SECTION.form.emailPlaceholder}
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label htmlFor="fm">
                {CONTACT_SECTION.form.messageLabel}
                <textarea
                  id="fm"
                  name="message"
                  rows={5}
                  placeholder={CONTACT_SECTION.form.messagePlaceholder}
                  required
                  maxLength={5000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              <MagneticButton
                type="submit"
                label={
                  submitting
                    ? CONTACT_SECTION.form.submittingLabel
                    : CONTACT_SECTION.form.submitLabel
                }
                hoverLabel={CONTACT_SECTION.form.submitHoverLabel}
                arrow="→"
                primary
                magnetic
                disabled={submitting}
                style={{ justifySelf: 'start' }}
              />
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="wrap">
        <span>{SITE.footer.copyright}</span>
        <span>{SITE.footer.hint}</span>
      </footer>
    </>
  );
}
