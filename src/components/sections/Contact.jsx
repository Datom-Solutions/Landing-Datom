import { useId, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import {
  WHATSAPP_NUMBER,
  WHATSAPP_RAW,
  EMAIL_ADDRESS,
} from "../../data/translations";
import "./Contact.css";

export function Contact({ contactName, onContactNameChange }) {
  const { lang, t, dir } = useLanguage();
  const [need, setNeed] = useState("site");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const isAr = lang === "ar";

  const nameId = useId();
  const needId = useId();
  const noteId = useId();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const getNeedLabel = () => {
    switch (need) {
      case "site": return t("n_site");
      case "store": return t("n_store");
      case "system": return t("n_system");
      default: return t("n_unsure");
    }
  };

  const compiledMessage = isAr
    ? `مرحباً داتوم،\nاسم مشروعي: ${contactName.trim() || "مشروع جديد"}\nالمطلوب: ${getNeedLabel()}${note.trim() ? `\nملاحظات إضافية: ${note.trim()}` : ""}\n\nحابب أطلب معاينة تصميم واجهة للمشروع.`
    : `Hello Datom,\nCompany / Project: ${contactName.trim() || "New Project"}\nRequirement: ${getNeedLabel()}${note.trim() ? `\nAdditional Notes: ${note.trim()}` : ""}\n\nI would like to request a UI design preview.`;

  const waUrl = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(compiledMessage)}`;
  const directWaUrl = `https://wa.me/${WHATSAPP_RAW}`;
  const arrowPath = dir === "rtl"
    ? "M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5"
    : "M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5";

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

      gsap.fromTo(
        ".contact__intro > *",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: ".contact__intro",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact__panel",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true }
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
        <div className="contact__intro">
          <h2 id="contact-title" className="contact__title font-display">
            <BlurInText text={t("con_h2")} by="words" duration={0.65} stagger={0.045} />
          </h2>
          <p className="contact__intro-text">{t("con_p")}</p>
        </div>

        <div ref={gridRef} className="contact__grid">
          {/* Brief builder */}
          <div className="contact__panel contact__panel--form">
            <div className="contact__panel-head">
              <h3 className="font-display">
                {isAr ? "حدّد تفاصيل مشروعك" : "Tell us about the project"}
              </h3>
              <p>
                {isAr
                  ? "املأ الحقول وسنجهّز لك مسودة رسالة جاهزة على واتساب."
                  : "Fill the fields and we'll prepare a ready-to-send WhatsApp brief."}
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                window.open(waUrl, "_blank");
              }}
            >
              <div className="form-group">
                <label htmlFor={nameId} className="form-label">
                  {t("f_name")}
                </label>
                <input
                  id={nameId}
                  type="text"
                  autoComplete="organization"
                  className="form-input"
                  placeholder={isAr ? "مثلاً: عيادة النيل، شركة لوجستيك" : "e.g. Nile Logistics, Apex Dental"}
                  value={contactName}
                  onChange={(event) => onContactNameChange(event.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor={needId} className="form-label">
                  {t("f_need")}
                </label>
                <select
                  id={needId}
                  className="form-select"
                  value={need}
                  onChange={(event) => setNeed(event.target.value)}
                >
                  <option value="site">{t("n_site")}</option>
                  <option value="store">{t("n_store")}</option>
                  <option value="system">{t("n_system")}</option>
                  <option value="unsure">{t("n_unsure")}</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor={noteId} className="form-label">
                  {t("f_note")}
                </label>
                <textarea
                  id={noteId}
                  className="form-textarea"
                  rows={3}
                  placeholder={t("f_note_ph")}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>

              <button type="submit" className="contact__submit">
                <span>{t("f_send")}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d={arrowPath} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <p className="contact__fine">
                {isAr
                  ? "معاينة تصميم واجهة بشروط متفق عليها وبدون التزام مالي مسبق."
                  : "Bespoke UI preview prepared with zero upfront commitment."}
              </p>
            </form>
          </div>

          {/* Direct channels + draft */}
          <div className="contact__panel contact__panel--side">
            <div className="contact__channels">
              <h3 className="font-display">
                {isAr ? "تواصل مباشر" : "Talk to us directly"}
              </h3>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </span>
                <span className="contact__channel-text">
                  <span className="contact__channel-value" dir="ltr">
                    {WHATSAPP_NUMBER}
                  </span>
                  <span className="contact__channel-sub">{t("wa_instant")}</span>
                </span>
                <span className="contact__channel-arrow" aria-hidden="true">↗</span>
              </a>

              <a href={`mailto:${EMAIL_ADDRESS}`} className="contact__channel">
                <span className="contact__channel-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="contact__channel-text">
                  <span className="contact__channel-value">{EMAIL_ADDRESS}</span>
                  <span className="contact__channel-sub">{t("r_mail")}</span>
                </span>
                <span className="contact__channel-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact__draft">
              <div className="contact__draft-head">
                <span className="contact__draft-title">{t("draft_preview")}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`contact__copy-btn ${copied ? "contact__copy-btn--copied" : ""}`}
                >
                  {copied ? t("copied") : t("copy")}
                </button>
              </div>

              <pre className="contact__draft-pre">{compiledMessage}</pre>

              <p className="contact__draft-note">{t("wa_disclaimer")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
