import React, { useState } from 'react';
import { copyTextToClipboard } from '../utils/storage';

const CONTACT_EMAIL = 'chamroeunnut7@gmail.com';
const CONTACT_PHONE = '+855 15 869 781';
const CONTACT_PHONE_RAW = '+85515869781';
const CONTACT_TELEGRAM = '@Nutchamroeun07';
const CONTACT_TELEGRAM_URL = 'https://t.me/Nutchamroeun07';
const CONTACT_FACEBOOK_URL = 'https://facebook.com/share/1DqfrrH8pw?mibextid=wwXIfr';

export default function ContactModal({ isOpen, onClose, onToast }) {
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, value, label) => {
    const ok = await copyTextToClipboard(value);
    onToast(ok ? `✓ ${label} copied: ${value}` : `${label}: ${value}`);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1600);
  };

  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button
          type="button"
          className="modal-close"
          aria-label="Close contact modal"
          onClick={onClose}
        >
          ✕
        </button>

        <span className="eyebrow">GET IN TOUCH</span>
        <h3 id="contactModalTitle" className="section-title" style={{ fontSize: '1.6rem' }}>
          LET&apos;S BUILD TOGETHER
        </h3>
        <p className="bento-desc" style={{ marginTop: '6px' }}>
          Have a backend API, Spring Boot / Laravel system, or Flutter app in mind? Reach out directly via Telegram, Email, Phone, or Facebook.
        </p>

        <div className="contact-channels">
          {/* Telegram */}
          <div className="contact-channel-card">
            <div className="contact-channel-left">
              <span className="contact-channel-icon icon-telegram" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                </svg>
              </span>
              <div className="contact-channel-info">
                <span className="contact-channel-label">TELEGRAM · FASTEST</span>
                <span className="contact-channel-val">{CONTACT_TELEGRAM}</span>
              </div>
            </div>
            <div className="contact-channel-actions">
              <a
                href={CONTACT_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '8px 14px', fontSize: '10px' }}
              >
                CHAT ↗
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="contact-channel-card">
            <div className="contact-channel-left">
              <span className="contact-channel-icon icon-email" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <div className="contact-channel-info">
                <span className="contact-channel-label">EMAIL</span>
                <span className="contact-channel-val">{CONTACT_EMAIL}</span>
              </div>
            </div>
            <div className="contact-channel-actions">
              <button
                type="button"
                className="copy-btn"
                style={copiedKey === 'email' ? { borderColor: '#10B981', color: '#10B981' } : undefined}
                onClick={() => handleCopy('email', CONTACT_EMAIL, 'Email')}
              >
                {copiedKey === 'email' ? '✓ COPIED' : 'COPY'}
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className="copy-btn">
                OPEN ↗
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-channel-card">
            <div className="contact-channel-left">
              <span className="contact-channel-icon icon-phone" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div className="contact-channel-info">
                <span className="contact-channel-label">PHONE</span>
                <span className="contact-channel-val">{CONTACT_PHONE}</span>
              </div>
            </div>
            <div className="contact-channel-actions">
              <button
                type="button"
                className="copy-btn"
                style={copiedKey === 'phone' ? { borderColor: '#10B981', color: '#10B981' } : undefined}
                onClick={() => handleCopy('phone', CONTACT_PHONE_RAW, 'Phone')}
              >
                {copiedKey === 'phone' ? '✓ COPIED' : 'COPY'}
              </button>
              <a href={`tel:${CONTACT_PHONE_RAW}`} className="copy-btn">
                CALL ↗
              </a>
            </div>
          </div>

          {/* Facebook */}
          <div className="contact-channel-card">
            <div className="contact-channel-left">
              <span className="contact-channel-icon icon-facebook" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <div className="contact-channel-info">
                <span className="contact-channel-label">FACEBOOK</span>
                <span className="contact-channel-val">Nut Chamroeun</span>
              </div>
            </div>
            <div className="contact-channel-actions">
              <a
                href={CONTACT_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-btn"
              >
                OPEN ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
