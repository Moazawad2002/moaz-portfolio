import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.contact.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === 'sending') return;

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) nextErrors.name = 'Please enter your name.';
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitState('sending');
    try {
      const response = await fetch(PROFILE.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `New Portfolio Inquiry from ${trimmedName}`,
          _replyto: trimmedEmail,
          _honey: honeypot,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const ok = response.ok && (data.success === true || data.success === 'true');

      if (!ok) {
        setSubmitState('error');
        return;
      }

      setSubmitState('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section id="contact" className="section section-divider">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Get in touch</h2>
            <p className="section-lead">
              Have a business system, interactive dashboard, automation workflow, or analytics project in mind? Reach out directly.
            </p>
          </div>
        </div>

        <div className="contact-wrapper">
          {/* Left Column: Direct Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="contact-item-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Mail size={18} style={{ flexShrink: 0, color: '#111111' }} />
                <div style={{ minWidth: 0 }}>
                  <div className="meta-label" style={{ marginBottom: 2 }}>Email</div>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    style={{ fontSize: 15, fontWeight: 600, wordBreak: 'break-all' }}
                  >
                    {PROFILE.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn-pill-outline"
                style={{ padding: '7px 14px', fontSize: 13 }}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <a
              href={PROFILE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item-card"
              style={{ transition: 'border-color 0.2s ease' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <MessageCircle size={18} style={{ flexShrink: 0, color: '#111111' }} />
                <div>
                  <div className="meta-label" style={{ marginBottom: 2 }}>WhatsApp</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{PROFILE.contact.whatsappDisplay}</div>
                </div>
              </div>
              <ArrowUpRight size={16} color="#6B7280" />
            </a>

            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item-card"
            >
              <div>
                <div className="meta-label" style={{ marginBottom: 2 }}>LinkedIn</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>linkedin.com/in/moaz-awad-649911376</div>
              </div>
              <ArrowUpRight size={16} color="#6B7280" />
            </a>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
                style={{ fontSize: 13, padding: '8px 16px' }}
              >
                GitHub
                <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.contact.fiverrDashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
                style={{ fontSize: 13, padding: '8px 16px' }}
              >
                Fiverr — Dashboards
                <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.contact.fiverrAutomationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
                style={{ fontSize: 13, padding: '8px 16px' }}
              >
                Fiverr — Automation
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form with Real Delivery */}
          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={name}
                disabled={submitState === 'sending'}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@company.com"
                value={email}
                disabled={submitState === 'sending'}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Tell me about your business system, dashboard, or automation goal..."
                value={message}
                disabled={submitState === 'sending'}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="btn-pill-dark"
              style={{ width: '100%', opacity: submitState === 'sending' ? 0.7 : 1 }}
              disabled={submitState === 'sending'}
            >
              {submitState === 'sending' ? (
                <>
                  <Loader2 size={15} className="spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>

            {submitState === 'success' && (
              <div className="form-success" role="status">
                Message sent successfully. Thank you — I will reply to your email shortly.
              </div>
            )}

            {submitState === 'error' && (
              <div className="form-error-banner" role="alert">
                Failed to send. Please try again, or reach out directly via{' '}
                <a href={`mailto:${PROFILE.contact.email}`} style={{ textDecoration: 'underline' }}>
                  email
                </a>{' '}
                or{' '}
                <a
                  href={PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  WhatsApp
                </a>
                .
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
