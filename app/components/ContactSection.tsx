'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import { EMAIL, SOCIALS, type Social } from '../lib/socials';

const LAUNCH_MS = 720;

interface Launch {
  social: Social;
  rect: { left: number; top: number; width: number; height: number };
}

function openSocial(social: Social) {
  if (social.mail) {
    window.location.href = social.url;
    return;
  }
  const opened = window.open(social.url, '_blank');
  if (opened) {
    opened.opener = null;
    return;
  }
  window.location.href = social.url;
}

export default function ContactSection() {
  const { t } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>(0.1);
  const [copied, setCopied] = useState(false);
  const [launch, setLaunch] = useState<Launch | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const launchSocial = useCallback((event: MouseEvent<HTMLAnchorElement>, social: Social) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const icon = event.currentTarget.querySelector<HTMLElement>('.social-icon');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!icon || reduced) return;

    event.preventDefault();
    const box = icon.getBoundingClientRect();
    setLaunch({
      social,
      rect: { left: box.left, top: box.top, width: box.width, height: box.height },
    });
    timerRef.current = window.setTimeout(() => {
      setLaunch(null);
      openSocial(social);
    }, LAUNCH_MS);
  }, []);

  const launchStyle = launch
    ? ({
        left: launch.rect.left,
        top: launch.rect.top,
        width: launch.rect.width,
        height: launch.rect.height,
        '--dx': `${window.innerWidth / 2 - (launch.rect.left + launch.rect.width / 2)}px`,
        '--dy': `${window.innerHeight / 2 - (launch.rect.top + launch.rect.height / 2)}px`,
      } as CSSProperties)
    : undefined;

  const LaunchIcon = launch?.social.icon;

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
                      onClick={(event) => launchSocial(event, social)}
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

      {launch &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="launch" aria-hidden="true">
            <div className="launch-fill" />
            <div className="launch-mark" style={launchStyle}>
              {LaunchIcon ? (
                <LaunchIcon />
              ) : (
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
                  <rect x="1.5" y="3" width="11" height="8" />
                  <path d="M1.5 3.5l5.5 4 5.5-4" />
                </svg>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
