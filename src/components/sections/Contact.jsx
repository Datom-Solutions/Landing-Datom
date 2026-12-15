import { useId, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import { WHATSAPP_NUMBER, WHATSAPP_RAW, EMAIL_ADDRESS } from '../../data/translations';
import './Contact.css';

// TODO(contact-protection): current mailto/WhatsApp links are kept by owner
// decision. If scraping becomes a problem, add Turnstile + a Pages Function
// with a relay env var (CONTACT_TO_EMAIL) and replace these direct links.

export function Contact({ contactName, onContactNameChange }) {
  const { lang, t, dir } = useLanguage();
  const [need, setNeed] = useState('site');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const isAr = lang === 'ar';

  const nameId = useId();
  const needId = useId();
  const noteId = useId();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const getNeedLabel = () => {
    switch (need) {
      case 'site':
        return t('n_site');
      case 'store':
        return t('n_store');
      case 'system':
        return t('n_system');
      default:
        return t('n_unsure');
    }
  };

  const compiledMessage = isAr
    ? `مرحباً داتوم،\nاسم مشروعي: ${contactName.trim() || 'مشروع جديد'}\nالمطلوب: ${getNeedLabel()}${note.trim() ? `\nملاحظات إضافية: ${note.trim()}` : ''}\n\nحابب أطلب معاينة تصميم واجهة للمشروع.`
    : `Hello Datom,\nCompany / Project: ${contactName.trim() || 'New Project'}\nRequirement: ${getNeedLabel()}${note.trim() ? `\nAdditional Notes: ${note.trim()}` : ''}\n\nI would like to request a UI design preview.`;

  const waUrl = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(compiledMessage)}`;
  const directWaUrl = `https://wa.me/${WHATSAPP_RAW}`;
  const arrowPath =
    dir === 'rtl' ? 'M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5' : 'M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head Reveal ──
      gsap.fromTo(
        '.contact .section-intro, .contact__hero-banner',
        { opacity: 0.5, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: '.contact .section-head',
            start: 'top 85%',
            once: true,
          },
        },
      );

      // ── Dual Panels Entrance ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.fromTo(
        '.contact__form-panel',
        { opacity: 0.5, y: 8 },
        { opacity: 1, y: 0, duration: 0.55, ease: ANIMATION_TOKENS.easings.smooth },
      ).fromTo(
        '.contact__quick-panel',
        { opacity: 0.5, y: 8 },
        { opacity: 1, y: 0, duration: 0.55, ease: ANIMATION_TOKENS.easings.smooth },
        '-=0.6',
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section section--light contact"
      dir={dir}
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono">{t('con_eyebrow')}</span>
            <h2 id="contact-title" className="section-title">
              <BlurInText text={t('con_h2')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro">{t('con_p')}</p>
        </div>

        {/* ── High-Impact Direct WhatsApp Fast-Track Banner ── */}
        <div className="contact__hero-banner">
          <div className="contact__hero-banner-content">
            <div className="contact__hero-banner-tag font-mono">
              <span className="pulse-dot pulse-dot--green" />
              <span>
                {isAr
                  ? 'المهندسون متاحون الآن للتواصل الفوري'
                  : 'ENGINEERS ONLINE · ALEXANDRIA (UTC+2)'}
              </span>
            </div>
            <h3 className="contact__hero-banner-title font-display">
              {isAr
                ? 'جاهز لتحويل فكرة مشروعك إلى برنامج حقيقي شغال؟'
                : 'Ready to engineer your digital platform?'}
            </h3>
            <p className="contact__hero-banner-sub">
              {isAr
                ? 'تواصل مباشرة مع مهندسينا على واتساب لمناقشة التفاصيل وطلب معاينة الواجهة، أو املأ النموذج المخصص بالأسفل.'
                : 'Connect directly with our lead architects on WhatsApp for rapid scoping, or build your custom brief below.'}
            </p>
          </div>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__hero-banner-btn"
          >
            <span>{isAr ? 'تواصل فوراً عبر واتساب' : 'Instant WhatsApp Channel'}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div ref={gridRef} className="contact__grid">
          {/* Left Panel: Custom Brief Builder */}
          <div className="contact__form-panel">
            <div className="contact__form-header">
              <span className="contact__form-badge font-mono">CONFIGURATOR</span>
              <h4 className="font-display">
                {isAr ? 'محدد تفاصيل المشروع' : 'Scope Your Platform'}
              </h4>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                // `noopener,noreferrer` prevents the new WhatsApp tab from
                // accessing `window.opener` or leaking the referrer.
                window.open(waUrl, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="form-group">
                <label htmlFor={nameId} className="form-label font-mono">
                  {t('f_name')}
                </label>
                <input
                  id={nameId}
                  type="text"
                  autoComplete="organization"
                  className="form-input"
                  maxLength={80}
                  placeholder={
                    isAr ? 'مثلاً: عيادة النيل، شركة لوجستيك' : 'e.g. Nile Logistics, Apex Dental'
                  }
                  value={contactName}
                  onChange={(event) => onContactNameChange(event.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor={needId} className="form-label font-mono">
                  {t('f_need')}
                </label>
                <select
                  id={needId}
                  className="form-select"
                  value={need}
                  onChange={(event) => setNeed(event.target.value)}
                >
                  <option value="site">{t('n_site')}</option>
                  <option value="store">{t('n_store')}</option>
                  <option value="system">{t('n_system')}</option>
                  <option value="unsure">{t('n_unsure')}</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor={noteId} className="form-label font-mono">
                  {t('f_note')}
                </label>
                <textarea
                  id={noteId}
                  className="form-textarea"
                  rows={3}
                  maxLength={600}
                  placeholder={t('f_note_ph')}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>

              <button type="submit" className="btn btn--primary form-submit">
                <span>{isAr ? 'طلب معاينة واجهة عبر واتساب' : 'Launch WhatsApp Brief'}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d={arrowPath}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="contact__guarantee font-mono">
                <span className="contact__guarantee-chk">✓</span>
                <span>
                  {isAr
                    ? 'معاينة تصميم واجهة بشروط متفق عليها وبدون التزام مالي مسبق'
                    : 'Bespoke UI preview prepared with zero upfront commitment'}
                </span>
              </div>
            </form>
          </div>

          {/* Right Panel: Direct Inquiries & Interactive Terminal Message */}
          <div className="contact__quick-panel">
            {/* Direct Channels Card */}
            <div className="contact__direct-card">
              <div className="contact__direct-header">
                <span className="contact__direct-label font-mono">{t('direct_inquiries')}</span>
                <span className="contact__status-pill font-mono">
                  <span className="contact__status-dot" />
                  {isAr ? 'استجابة سريعة' : 'LIVE DESK'}
                </span>
              </div>

              <div className="contact__direct-channels">
                <a
                  href={`https://wa.me/${WHATSAPP_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__channel-item contact__channel-item--wa"
                >
                  <div className="contact__channel-icon" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>
                  <div className="contact__channel-text">
                    <span className="contact__channel-value font-mono">{WHATSAPP_NUMBER}</span>
                    <span className="contact__channel-sub font-mono">{t('wa_instant')}</span>
                  </div>
                  <span className="contact__channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="contact__channel-item contact__channel-item--email"
                >
                  <div className="contact__channel-icon" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className="contact__channel-text">
                    <span className="contact__channel-value font-mono">{EMAIL_ADDRESS}</span>
                    <span className="contact__channel-sub font-mono">{t('r_mail')}</span>
                  </div>
                  <span className="contact__channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Interactive Terminal Message Preview Card */}
            <div className="contact__terminal-card">
              <div className="contact__terminal-head font-mono">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="terminal-dot terminal-dot--red" />
                  <span className="terminal-dot terminal-dot--yellow" />
                  <span className="terminal-dot terminal-dot--green" />
                </div>
                <span className="contact__terminal-title">{t('draft_preview')}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`contact__copy-btn ${copied ? 'contact__copy-btn--copied' : ''}`}
                  aria-label={copied ? t('copied') : t('copy')}
                >
                  {copied ? (
                    <>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{t('copied')}</span>
                    </>
                  ) : (
                    <>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                      <span>{t('copy')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact__terminal-body">
                <pre className="contact__terminal-pre font-mono">{compiledMessage}</pre>
              </div>

              <div className="contact__terminal-foot font-mono">
                <span className="terminal-beacon">
                  <span className="beacon-ring" />
                  <span className="beacon-dot" />
                </span>
                <span>{t('transmission_ready')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
