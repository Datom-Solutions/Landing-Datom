import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { BlurInText } from '../ui/BlurInText';
import { WHATSAPP_RAW } from '../../config/contact.client';
import { useContactLinks } from '../../hooks/useContactLinks';
import './Contact.css';

// Contact protection: the email path posts to the Pages Function in
// `functions/api/contact.js` (Turnstile-verified server-side). It only
// activates when VITE_TURNSTILE_SITE_KEY is set at build time and the
// matching server secrets exist in Cloudflare Pages; until then the
// form keeps its WhatsApp brief flow unchanged.

export function Contact({ contactName, onContactNameChange }) {
  const { lang, t, dir } = useLanguage();
  const [need, setNeed] = useState('site');
  const [note, setNote] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [emailStatus, setEmailStatus] = useState(null);
  const [sendingEmail, setSendingEmail] = useState(false);
  const turnstileTokenRef = useRef('');
  const turnstileBoxRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [briefError, setBriefError] = useState('');
  const contact = useContactLinks();
  const isAr = lang === 'ar';

  const nameId = useId();
  const emailId = useId();
  const needId = useId();
  const noteId = useId();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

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

  const sanitize = (value, maxLength) =>
    String(value ?? '')
      .replace(/[^\P{C}\n\t]/gu, '')
      .trim()
      .slice(0, maxLength);

  const brief = useMemo(() => {
    const name = sanitize(contactName, 80);
    const emailValue = sanitize(email, 254).toLowerCase();
    const noteValue = sanitize(note, 600);
    const valid =
      name.length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue) &&
      ['site', 'store', 'system', 'unsure'].includes(need);

    return { name, email: emailValue, note: noteValue, need, valid };
  }, [contactName, email, need, note]);

  const compiledMessage = isAr
    ? `مرحباً داتوم،\nاسم مشروعي: ${brief.name || 'مشروع جديد'}\nالبريد الإلكتروني: ${brief.email || 'غير مقدَّم'}\nالمطلوب: ${getNeedLabel()}${brief.note ? `\nملاحظات إضافية: ${brief.note}` : ''}\n\nأرغب في بدء مشروع.`
    : `Hello Datom,\nCompany / Project: ${brief.name || 'New Project'}\nEmail: ${brief.email || 'not provided'}\nRequirement: ${getNeedLabel()}${brief.note ? `\nAdditional Notes: ${brief.note}` : ''}\n\nI would like to start a project.`;

  const waUrl = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(compiledMessage)}`;
  const arrowPath =
    dir === 'rtl' ? 'M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5' : 'M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5';

  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileBoxRef.current) return undefined;
    const renderWidget = () => {
      if (globalThis.turnstile) {
        globalThis.turnstile.render(turnstileBoxRef.current, {
          sitekey: turnstileSiteKey,
          callback: (token) => {
            turnstileTokenRef.current = token;
          },
        });
      }
    };
    if (globalThis.turnstile) {
      renderWidget();
      return undefined;
    }
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
    return () => script.remove();
  }, [turnstileSiteKey]);

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    if (!brief.valid) {
      setBriefError(
        isAr
          ? 'أكمل اسم المشروع والبريد الإلكتروني ليتمكن فريقنا من المتابعة.'
          : 'Add a project name and a valid email so our team can follow up.',
      );
      return;
    }
    setBriefError('');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = async () => {
    if (!brief.valid) {
      setBriefError(
        isAr
          ? 'أكمل اسم المشروع والبريد الإلكتروني ليتمكن فريقنا من المتابعة.'
          : 'Add a project name and a valid email so our team can follow up.',
      );
      setEmailStatus('invalid-brief');
      return;
    }
    if (!turnstileSiteKey) {
      // Runtime mailto fallback (no literal mailto in static HTML). Turnstile/API path is optional.
      if (contact?.mailHref) {
        const subject = encodeURIComponent(
          isAr ? `طلب مشروع — ${brief.name}` : `Project brief — ${brief.name}`,
        );
        window.location.href = `${contact.mailHref}?subject=${subject}&body=${encodeURIComponent(compiledMessage)}`;
        return;
      }
      setEmailStatus('not-configured');
      return;
    }
    setSendingEmail(true);
    setEmailStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: brief.name,
          email: brief.email,
          need: brief.need,
          note: brief.note,
          website: honeypot,
          turnstileToken: turnstileTokenRef.current,
        }),
      });
      setEmailStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setEmailStatus('failed');
    } finally {
      setSendingEmail(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  // Scroll entrances are handled by the CSS data-reveal system.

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
            <span className="section-eyebrow font-mono" data-reveal="fade">
              {t('con_eyebrow')}
            </span>
            <h2 id="contact-title" className="section-title">
              <BlurInText text={t('con_h2')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro" data-reveal style={{ '--reveal-delay': '120ms' }}>
            {t('con_p')}
          </p>
        </div>

        {/* ── High-Impact Direct WhatsApp Fast-Track Banner ── */}
        <div className="contact__hero-banner" data-reveal style={{ '--reveal-delay': '150ms' }}>
          <div className="contact__hero-banner-content">
            <div className="contact__hero-banner-tag font-mono">
              <span className="pulse-dot pulse-dot--green" />
              <span>
                {isAr ? 'المهندسون متاحون الآن للتواصل الفوري' : 'ENGINEERS ONLINE · WORLDWIDE'}
              </span>
            </div>
            <h3 className="contact__hero-banner-title font-display">
              {isAr
                ? 'جاهز لتحويل فكرة مشروعك إلى برنامج حقيقي شغال؟'
                : 'Ready to engineer your digital platform?'}
            </h3>
            <p className="contact__hero-banner-sub">
              {isAr
                ? 'تواصل مباشرة مع مهندسينا على واتساب لمناقشة التفاصيل، أو املأ النموذج المخصص بالأسفل.'
                : 'Connect directly with our lead architects on WhatsApp for rapid scoping, or build your custom brief below.'}
            </p>
          </div>
          <a
            href={contact?.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__hero-banner-btn"
          >
            <span>{isAr ? 'تواصل فوراً عبر واتساب' : 'Instant WhatsApp Channel'}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* What happens next: three concrete steps remove decision friction. */}
        <ol className="contact__next-steps" data-reveal>
          <li>
            <span className="contact__next-num font-mono" aria-hidden="true">
              1
            </span>
            <span>{t('con_next_1')}</span>
          </li>
          <li>
            <span className="contact__next-num font-mono" aria-hidden="true">
              2
            </span>
            <span>{t('con_next_2')}</span>
          </li>
          <li>
            <span className="contact__next-num font-mono" aria-hidden="true">
              3
            </span>
            <span>{t('con_next_3')}</span>
          </li>
        </ol>

        <div ref={gridRef} className="contact__grid">
          {/* Left Panel: Custom Brief Builder */}
          <div className="contact__form-panel" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <div className="contact__form-header">
              <span className="contact__form-badge font-mono">CONFIGURATOR</span>
              <h4 className="font-display">
                {isAr ? 'محدد تفاصيل المشروع' : 'Scope Your Platform'}
              </h4>
            </div>

            <form onSubmit={handleWhatsAppSubmit}>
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
                <label htmlFor={emailId} className="form-label font-mono">
                  {t('f_email')}
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  className="form-input"
                  maxLength={254}
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              {/* Honeypot: hidden from humans, traps naive bots. */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  top: 'auto',
                  width: 1,
                  height: 1,
                  overflow: 'hidden',
                }}
              >
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </label>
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
                <span>{isAr ? 'محادثة عبر واتساب' : 'Launch WhatsApp Brief'}</span>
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

              {turnstileSiteKey ? (
                <div ref={turnstileBoxRef} className="contact__turnstile" />
              ) : null}

              <button
                type="button"
                className="btn btn--secondary form-submit"
                onClick={handleEmailSubmit}
                disabled={sendingEmail}
              >
                <span>
                  {sendingEmail
                    ? isAr
                      ? 'جارٍ الإرسال…'
                      : 'Sending…'
                    : isAr
                      ? 'أرسل عبر البريد الإلكتروني'
                      : 'Send via Email'}
                </span>
              </button>

              {emailStatus ? (
                <p className="contact__email-status font-mono" role="status">
                  {emailStatus === 'sent'
                    ? isAr
                      ? '✓ تم استلام رسالتك، سنرد قريباً.'
                      : '✓ Message received — we will reply soon.'
                    : emailStatus === 'invalid-email'
                      ? isAr
                        ? 'من فضلك أدخل بريداً إلكترونياً صحيحاً.'
                        : 'Please enter a valid email address.'
                      : emailStatus === 'invalid-brief'
                        ? isAr
                          ? 'يرجى إكمال الحقول المطلوبة.'
                          : 'Please complete the required fields.'
                        : emailStatus === 'not-configured'
                          ? isAr
                            ? 'البريد غير مهيأ بعد — واتساب أسرع حالياً.'
                            : 'Email is not configured yet — WhatsApp above is fastest.'
                          : isAr
                            ? 'تعذر الإرسال الآن، جرّب واتساب بالأعلى.'
                            : 'Could not send right now — please use WhatsApp above.'}
                </p>
              ) : null}

              {briefError ? (
                <p
                  className="contact__email-status contact__email-status--error font-mono"
                  role="alert"
                >
                  {briefError}
                </p>
              ) : null}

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
          <div className="contact__quick-panel" data-reveal style={{ '--reveal-delay': '220ms' }}>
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
                  href={contact?.whatsappHref}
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
                    <span className="contact__channel-value font-mono">{contact?.whatsapp}</span>
                    <span className="contact__channel-sub font-mono">{t('wa_instant')}</span>
                  </div>
                  <span className="contact__channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>

                <a
                  href={contact?.mailHref}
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
                    <span className="contact__channel-value font-mono">{contact?.email}</span>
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
                      <span>{t('copied_short')}</span>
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
