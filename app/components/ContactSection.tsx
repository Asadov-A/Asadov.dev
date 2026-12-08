'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import { EMAIL, SOCIALS, type Social } from '../lib/socials';
import LaunchOverlay, { type LaunchRect } from './LaunchOverlay';

const LAUNCH_MS = 760;
const HOLD_MS = 2800;

interface Launch {
  social: Social;
  rect: LaunchRect;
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
  const launchTimer = useRef<number | null>(null);
  const holdTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  // The mark stays on screen while the destination loads; it is only taken away
  // once our tab is hidden by the new page, or after a short grace period.
  useEffect(() => {
    if (!launch) return;
    const onVisibility = () => {
      if (document.hidden) setLaunch(null);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [launch]);

  useEffect(
    () => () => {
      if (launchTimer.current) window.clearTimeout(launchTimer.current);
      if (holdTimer.current) window.clearTimeout(holdTimer.current);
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

    launchTimer.current = window.setTimeout(() => {
      openSocial(social);
      holdTimer.current = window.setTimeout(() => setLaunch(null), HOLD_MS);
    }, LAUNCH_MS);
  }, []);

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

      {launch && (
        <LaunchOverlay rect={launch.rect}>
          {LaunchIcon ? (
            <LaunchIcon />
          ) : (
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
              <rect x="1.5" y="3" width="11" height="8" />
              <path d="M1.5 3.5l5.5 4 5.5-4" />
            </svg>
          )}
        </LaunchOverlay>
      )}
    </section>
  );
}
