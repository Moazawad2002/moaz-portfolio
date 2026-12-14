import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Hi Moaz,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}`);
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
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

          {/* Right Column: Contact Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                className="form-textarea"
                placeholder="Tell me about your business system, dashboard, or automation goal..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn-pill-dark" style={{ width: '100%' }}>
              <Send size={15} />
              Send Message
            </button>

            {submitted && (
              <div className="form-success" role="status">
                Your email client has been opened with a prefilled draft to{' '}
                <strong>{PROFILE.contact.email}</strong>. You can also copy the email or message directly on WhatsApp.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
