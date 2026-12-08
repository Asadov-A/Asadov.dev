'use client';

import { useEffect, useState } from 'react';
import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import { EMAIL, SOCIALS } from '../lib/socials';

export default function ContactSection() {
  const { t } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>(0.1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" ref={revealRef} className="section">
      <div className="wrap">
        <div className="contact-panel reveal-item">
          <div className="contact-copy">
            <p className="kicker">05 / Contact</p>
            <h2 className="section-title">
              {t.contact.title} <span>{t.contact.titleAccent}</span>
            </h2>
            <p>{t.contact.subtitle}</p>
            <button type="button" className="contact-email" onClick={copyEmail}>
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                {copied ? (
                  <path d="M2 7l4 4 6-8" />
                ) : (
                  <>
                    <rect x="1.5" y="3" width="11" height="8" />
                    <path d="M1.5 3.5l5.5 4 5.5-4" />
                  </>
                )}
              </svg>
              {copied ? t.contact.copied : t.contact.emailCta}
            </button>
            <p className="contact-note">{EMAIL}</p>
          </div>

          <div>
            <p className="contact-note" style={{ marginTop: 0, marginBottom: 12 }}>
              {t.contact.note}
            </p>
            <ul className="social-list">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      className="social-row"
                      target={social.mail ? undefined : '_blank'}
                      rel="noreferrer"
                    >
                      <span className="social-icon" aria-hidden="true">
                        {Icon ? (
                          <Icon />
                        ) : (
                          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
                            <rect x="1.5" y="3" width="11" height="8" />
                            <path d="M1.5 3.5l5.5 4 5.5-4" />
                          </svg>
                        )}
                      </span>
                      <span className="social-name">{social.name}</span>
                      <span className="social-handle">{social.handle}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
