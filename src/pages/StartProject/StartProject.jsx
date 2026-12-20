import { useId, useRef, useState } from "react";
import { scrollToTarget } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Link } from "../../router/Router";
import {
  inquiryEndpointConfigured,
  submitInquiry,
} from "../../lib/inquiries";
import { EMAIL_ADDRESS, WHATSAPP_NUMBER, WHATSAPP_RAW } from "../../data/translations";
import "./StartProject.css";

const PROJECT_TYPES = ["web", "business", "commerce", "saas", "mobile", "portal", "automation", "ai", "other"];
const BUDGETS = ["small", "medium", "large", "unsure"];

const COPY = {
  en: {
    kicker: "Start a project",
    title: "Every meaningful project starts somewhere.",
    lead: "Tell us what you are building. We read every message and reply with an honest next step, usually within one business day.",
    formTitle: "Project inquiry",
    formSub: "Three short steps so we can understand your project clearly.",
    stepOf: "Step",
    of: "of",
    step1Title: "Your details",
    step2Title: "Scope & investment",
    step3Title: "Project brief",
    back: "Back",
    next: "Continue",
    summaryTitle: "Brief snapshot",
    name: "Full name",
    namePlaceholder: "Your name",
    company: "Company name",
    companyOptional: "Optional",
    companyPlaceholder: "Your company",
    email: "Email",
    emailPlaceholder: "you@company.com",
    phone: "Phone / WhatsApp",
    phonePlaceholder: "+20 ...",
    type: "Project type",
    budget: "Estimated budget",
    description: "Project description",
    descriptionPlaceholder: "What are you building, who is it for, and what problem should it solve?",
    charMinimum: "Min. 10 characters",
    charReady: "Brief looks clear",
    contactMethod: "Preferred contact method",
    whatsapp: "WhatsApp",
    emailOption: "Email",
    submit: "Send inquiry",
    sending: "Sending…",
    privacyBefore: "By sending you agree to our",
    privacyLink: "Privacy Policy",
    types: {
      web: "Website or web app",
      business: "Business system (ERP / CRM / HRM)",
      commerce: "E-commerce",
      saas: "SaaS product",
      mobile: "Mobile application",
      portal: "Dashboard or portal",
      automation: "Workflow automation",
      ai: "AI-powered solution",
      other: "Something else",
    },
    budgets: {
      small: "Small scope",
      medium: "Medium scope",
      large: "Large scope",
      unsure: "Not sure yet",
    },
    budgetNote: "Exact numbers are agreed in writing after we scope the work.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      phone: "Please enter a phone or WhatsApp number.",
      description: "Please describe the project in at least a sentence.",
    },
    notConfigured: "Online submission is not connected yet. Send the same details directly on WhatsApp instead.",
    networkError: "We could not reach the server. Check your connection and try again, or send it on WhatsApp.",
    serverError: "Something went wrong while sending. Please try again or send it on WhatsApp.",
    sendWhatsApp: "Send on WhatsApp",
    asideTitle: "Talk to a human",
    asideBody: "Prefer to skip the form? Reach the team directly.",
    asideResponse: "We reply in English or Arabic.",
    nextTitle: "What happens next",
    nextSteps: [
      "We read your inquiry and check the scope.",
      "We reply with questions or a first direction.",
      "If it fits, we agree on a preview and a written scope.",
    ],
    waMessage: "Hello Datom, I would like to start a project.",
    successPage: {
      badge: "Inquiry received",
      badgeWa: "WhatsApp brief ready",
      heading: "Thank you. We've received your brief.",
      headingWa: "Your brief is ready in WhatsApp.",
      body: "Our engineering leads are reviewing your scope and will reply within one business day via your preferred channel.",
      bodyWa: "Send the pre-filled message in WhatsApp to start a direct conversation with our engineering leads.",
      summaryTitle: "Submitted brief",
      backHome: "Back to home",
      newInquiry: "Start another inquiry",
    },
  },
  ar: {
    kicker: "ابدأ مشروعك",
    title: "كل مشروع حقيقي بيبدأ من مكان.",
    lead: "قولنا إيه اللي بتبنيه. بنقرأ كل رسالة وبنرد بخطوة تالية واضحة، غالباً خلال يوم عمل.",
    formTitle: "استفسار عن مشروع",
    formSub: "٣ خطوات بسيطة عشان نفهم مشروعك بوضوح.",
    stepOf: "الخطوة",
    of: "من",
    step1Title: "بياناتك",
    step2Title: "النطاق والميزانية",
    step3Title: "تفاصيل المشروع",
    back: "السابق",
    next: "متابعة",
    summaryTitle: "ملخص سريع",
    name: "الاسم الكامل",
    namePlaceholder: "اسمك",
    company: "اسم الشركة",
    companyOptional: "اختياري",
    companyPlaceholder: "شركتك",
    email: "البريد الإلكتروني",
    emailPlaceholder: "you@company.com",
    phone: "الهاتف / واتساب",
    phonePlaceholder: "+20 ...",
    type: "نوع المشروع",
    budget: "الميزانية التقديرية",
    description: "وصف المشروع",
    descriptionPlaceholder: "بتبني إيه، ولمين، وأي مشكلة المفروض يحلها؟",
    charMinimum: "١٠ أحرف على الأقل",
    charReady: "الوصف واضح",
    contactMethod: "طريقة التواصل المفضلة",
    whatsapp: "واتساب",
    emailOption: "البريد الإلكتروني",
    submit: "إرسال الاستفسار",
    sending: "جاري الإرسال…",
    privacyBefore: "بالإرسال أنت موافق على",
    privacyLink: "سياسة الخصوصية",
    types: {
      web: "موقع أو تطبيق ويب",
      business: "نظام أعمال (ERP / CRM / HRM)",
      commerce: "متجر إلكتروني",
      saas: "منتج SaaS",
      mobile: "تطبيق موبايل",
      portal: "لوحة بيانات أو بوابة",
      automation: "أتمتة عمليات",
      ai: "حل بالذكاء الاصطناعي",
      other: "حاجة تانية",
    },
    budgets: {
      small: "نطاق صغير",
      medium: "نطاق متوسط",
      large: "نطاق كبير",
      unsure: "مش متأكد لسه",
    },
    budgetNote: "الأرقام الدقيقة بتتفق كتابةً بعد ما نحدد نطاق الشغل.",
    errors: {
      name: "اكتب اسمك.",
      email: "اكتب بريد إلكتروني صحيح.",
      phone: "اكتب رقم هاتف أو واتساب.",
      description: "اوصف المشروع بجملة على الأقل.",
    },
    notConfigured: "الإرسال المباشر مش متاح لسه. ابعت نفس التفاصيل على واتساب.",
    networkError: "مش قادرين نوصل للسيرفر. اتأكد من الاتصال وحاول تاني، أو ابعت على واتساب.",
    serverError: "حصلت مشكلة أثناء الإرسال. حاول تاني أو ابعت على واتساب.",
    sendWhatsApp: "ابعت على واتساب",
    asideTitle: "كلم حد من الفريق",
    asideBody: "مش عايز تملأ الفورم؟ تواصل معانا مباشرة.",
    asideResponse: "بنرد بالعربي أو الإنجليزي.",
    nextTitle: "إيه اللي هيحصل بعد كده",
    nextSteps: [
      "بنقرأ استفسارك وبنراجع النطاق.",
      "بنرد بأسئلة أو اتجاه أولي.",
      "لو مناسب، بنتفق على معاينة ونطاق مكتوب.",
    ],
    waMessage: "مرحباً داتوم، حابب أبدأ مشروع.",
    successPage: {
      badge: "تم استلام الاستفسار",
      badgeWa: "الرسالة جاهزة على واتساب",
      heading: "شكراً لك. استلمنا تفاصيل مشروعك.",
      headingWa: "ملخص مشروعك جاهز على واتساب.",
      body: "فريقنا الهندسي بيراجع النطاق وهنرد عليك خلال يوم عمل على وسيلة التواصل اللي اخترتها.",
      bodyWa: "ابعت الرسالة المجهزة في واتساب عشان تبدأ المحادثة مباشرة مع فريقنا الهندسي.",
      summaryTitle: "ملخص الاستفسار",
      backHome: "العودة للرئيسية",
      newInquiry: "إرسال استفسار جديد",
    },
  },
};

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function StartProjectSuccess({ copy, dir, values, mode, onReset }) {
  const isWa = mode === "whatsapp";

  return (
    <div className="start-success site-wrap" role="status" aria-live="polite">
      <div className="start-success__card">
        <div className="start-success__icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5L9.5 17L19 7.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span className="start-success__badge font-mono">
          {isWa ? copy.successPage.badgeWa : copy.successPage.badge}
        </span>

        <h2 className="start-success__title font-display">
          {isWa ? copy.successPage.headingWa : copy.successPage.heading}
        </h2>

        <p className="start-success__body">
          {isWa ? copy.successPage.bodyWa : copy.successPage.body}
        </p>

        <div className="start-success__panels">
          <div className="start-success__summary">
            <span className="start-aside__eyebrow font-mono">{copy.successPage.summaryTitle}</span>
            <dl className="start-summary">
              {values.name.trim() && (
                <div className="start-summary__row">
                  <dt>{copy.name}</dt>
                  <dd>{values.name.trim()}</dd>
                </div>
              )}
              {values.company.trim() && (
                <div className="start-summary__row">
                  <dt>{copy.company}</dt>
                  <dd>{values.company.trim()}</dd>
                </div>
              )}
              <div className="start-summary__row">
                <dt>{copy.type}</dt>
                <dd>{copy.types[values.type]}</dd>
              </div>
              <div className="start-summary__row">
                <dt>{copy.budget}</dt>
                <dd>{copy.budgets[values.budget]}</dd>
              </div>
              <div className="start-summary__row">
                <dt>{copy.contactMethod}</dt>
                <dd>{values.contactMethod === "whatsapp" ? copy.whatsapp : copy.emailOption}</dd>
              </div>
            </dl>
          </div>

          <div className="start-success__next">
            <span className="start-aside__eyebrow font-mono">{copy.nextTitle}</span>
            <ol className="start-aside__steps">
              {copy.nextSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="start-success__actions">
          <Link to="/" className="start-submit">
            <span>{copy.successPage.backHome}</span>
            <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
          </Link>
          <button type="button" className="start-wa-secondary" onClick={onReset}>
            {copy.successPage.newInquiry}
          </button>
        </div>
      </div>
    </div>
  );
}

function StartProjectWizard({
  copy,
  dir,
  values,
  errors,
  status,
  statusMessage,
  step,
  maxStepReached,
  setField,
  goToStep,
  handleNext,
  handleBack,
  handleSubmit,
  handleWhatsAppOpen,
  whatsappHref,
}) {
  const gridRef = useRef(null);
  const asideRef = useRef(null);
  usePinSidebar(asideRef, gridRef, { minWidth: 1024, start: 104 });

  const ids = {
    name: useId(),
    company: useId(),
    email: useId(),
    phone: useId(),
    typeLabel: useId(),
    budgetLabel: useId(),
    description: useId(),
  };

  const stepsMeta = [
    { num: "01", title: copy.step1Title },
    { num: "02", title: copy.step2Title },
    { num: "03", title: copy.step3Title },
  ];

  const descLen = values.description.trim().length;
  const showWhatsAppFallback = status === "error" && Boolean(statusMessage);

  return (
    <div ref={gridRef} className="start-grid site-wrap">
      <form className="start-form" onSubmit={handleSubmit} noValidate>
        <div className="start-form__head">
          <div>
            <h2 className="font-display">{copy.formTitle}</h2>
            <p>{copy.formSub}</p>
          </div>
          <span className="start-form__step-counter font-mono">
            {copy.stepOf} 0{step} {copy.of} 03
          </span>
        </div>

        <nav className="sp-stepper" aria-label={copy.formTitle}>
          <div className="sp-stepper__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${step / 3})` }} />
          </div>
          <ol className="sp-stepper__list">
            {stepsMeta.map((item, idx) => {
              const stepNumber = idx + 1;
              const isActive = step === stepNumber;
              const isCompleted = step > stepNumber;
              const canJump = stepNumber <= maxStepReached;

              return (
                <li key={item.num} className="sp-stepper__item">
                  <button
                    type="button"
                    className={`sp-stepper__btn ${isActive ? "is-active" : ""} ${isCompleted ? "is-completed" : ""}`}
                    aria-current={isActive ? "step" : undefined}
                    disabled={!canJump && !isActive}
                    onClick={() => goToStep(stepNumber)}
                  >
                    <span className="sp-stepper__node font-mono" aria-hidden="true">
                      {isCompleted ? "✓" : item.num}
                    </span>
                    <span className="sp-stepper__label">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div key={step} className="sp-step-pane">
          {step === 1 && (
            <div className="start-fields">
              <div className="sp-field">
                <label htmlFor={ids.name}>{copy.name}</label>
                <input
                  id={ids.name}
                  className="form-input"
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder={copy.namePlaceholder}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                />
                {errors.name && <span id={`${ids.name}-error`} className="sp-error">{errors.name}</span>}
              </div>

              <div className="sp-field">
                <label htmlFor={ids.company}>
                  {copy.company} <span className="sp-optional">{copy.companyOptional}</span>
                </label>
                <input
                  id={ids.company}
                  className="form-input"
                  value={values.company}
                  onChange={(e) => setField("company", e.target.value)}
                  placeholder={copy.companyPlaceholder}
                  autoComplete="organization"
                />
              </div>

              <div className="sp-field">
                <label htmlFor={ids.email}>{copy.email}</label>
                <input
                  id={ids.email}
                  type="email"
                  className="form-input"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                />
                {errors.email && <span id={`${ids.email}-error`} className="sp-error">{errors.email}</span>}
              </div>

              <div className="sp-field">
                <label htmlFor={ids.phone}>{copy.phone}</label>
                <input
                  id={ids.phone}
                  type="tel"
                  className="form-input"
                  value={values.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  autoComplete="tel"
                  dir="ltr"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
                />
                {errors.phone && <span id={`${ids.phone}-error`} className="sp-error">{errors.phone}</span>}
              </div>

              <fieldset className="sp-field sp-field--full sp-method">
                <legend>{copy.contactMethod}</legend>
                <div className="sp-segmented">
                  <label
                    className={`sp-segment ${values.contactMethod === "whatsapp" ? "is-selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="contactMethod"
                      value="whatsapp"
                      className="sr-only"
                      checked={values.contactMethod === "whatsapp"}
                      onChange={(e) => setField("contactMethod", e.target.value)}
                    />
                    <span className="sp-segment__dot" aria-hidden="true" />
                    <span>{copy.whatsapp}</span>
                  </label>
                  <label
                    className={`sp-segment ${values.contactMethod === "email" ? "is-selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      className="sr-only"
                      checked={values.contactMethod === "email"}
                      onChange={(e) => setField("contactMethod", e.target.value)}
                    />
                    <span className="sp-segment__dot" aria-hidden="true" />
                    <span>{copy.emailOption}</span>
                  </label>
                </div>
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <div className="sp-stack">
              <div className="sp-field" role="group" aria-labelledby={ids.typeLabel}>
                <span id={ids.typeLabel} className="sp-group-label">{copy.type}</span>
                <div className="sp-chips">
                  {PROJECT_TYPES.map((key) => {
                    const selected = values.type === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`sp-chip ${selected ? "is-selected" : ""}`}
                        aria-pressed={selected}
                        onClick={() => setField("type", key)}
                      >
                        <span className="sp-chip__dot" aria-hidden="true" />
                        <span>{copy.types[key]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sp-field" role="group" aria-labelledby={ids.budgetLabel}>
                <span id={ids.budgetLabel} className="sp-group-label">{copy.budget}</span>
                <div className="sp-budgets">
                  {BUDGETS.map((key, idx) => {
                    const selected = values.budget === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`sp-budget ${selected ? "is-selected" : ""}`}
                        aria-pressed={selected}
                        onClick={() => setField("budget", key)}
                      >
                        <span className="sp-budget__index font-mono">0{idx + 1}</span>
                        <span className="sp-budget__label">{copy.budgets[key]}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="sp-hint">{copy.budgetNote}</span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="sp-stack">
              <div className="sp-field">
                <div className="sp-label-row">
                  <label htmlFor={ids.description}>{copy.description}</label>
                  <span className={`sp-char-state font-mono ${descLen >= 10 ? "is-ready" : ""}`}>
                    {descLen >= 10 ? copy.charReady : `${descLen}/10 · ${copy.charMinimum}`}
                  </span>
                </div>
                <textarea
                  id={ids.description}
                  className="form-textarea"
                  rows={6}
                  value={values.description}
                  onChange={(e) => setField("description", e.target.value)}
                  placeholder={copy.descriptionPlaceholder}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? `${ids.description}-error` : undefined}
                />
                {errors.description && (
                  <span id={`${ids.description}-error`} className="sp-error">{errors.description}</span>
                )}
              </div>

              <div className="sp-review-box">
                <span className="sp-review-box__label font-mono">{copy.summaryTitle}</span>
                <p className="sp-review-box__line">
                  {values.name.trim() || "—"} · {copy.types[values.type]} · {copy.budgets[values.budget]}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="start-form__foot">
          {step < 3 ? (
            <div className={`start-form__nav ${step === 1 ? "start-form__nav--single" : ""}`}>
              {step > 1 && (
                <button type="button" className="start-nav-back" onClick={handleBack}>
                  <span aria-hidden="true">{dir === "rtl" ? "→" : "←"}</span>
                  <span>{copy.back}</span>
                </button>
              )}
              <button type="button" className="start-submit" onClick={handleNext}>
                <span>{copy.next}</span>
                <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
              </button>
            </div>
          ) : (
            <>
              <div className="start-form__actions">
                <button type="button" className="start-nav-back" onClick={handleBack}>
                  <span aria-hidden="true">{dir === "rtl" ? "→" : "←"}</span>
                  <span>{copy.back}</span>
                </button>

                <button type="submit" className="start-submit" disabled={status === "submitting"}>
                  <span>{status === "submitting" ? copy.sending : copy.submit}</span>
                  {status === "submitting" ? (
                    <span className="start-spinner" aria-hidden="true" />
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d={
                          dir === "rtl"
                            ? "M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5"
                            : "M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
                        }
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="start-wa-secondary"
                  onClick={handleWhatsAppOpen}
                >
                  <span>{copy.sendWhatsApp}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <p className="start-privacy">
                {copy.privacyBefore} <Link to="/privacy-policy">{copy.privacyLink}</Link>
              </p>
            </>
          )}
        </div>

        {showWhatsAppFallback && (
          <div className="start-status start-status--error" role="alert">
            <p>{statusMessage}</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppOpen}
            >
              {copy.sendWhatsApp}
            </a>
          </div>
        )}

        {step === 3 && !inquiryEndpointConfigured && status === "idle" && (
          <p className="start-config-note">
            {copy.notConfigured}{" "}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppOpen}
            >
              {copy.sendWhatsApp}
            </a>
          </p>
        )}
      </form>

      <aside ref={asideRef} className="start-aside">
        <div className="start-aside__card start-aside__card--summary">
          <span className="start-aside__eyebrow font-mono">{copy.summaryTitle}</span>
          <dl className="start-summary">
            <div className="start-summary__row">
              <dt>{copy.type}</dt>
              <dd>{copy.types[values.type]}</dd>
            </div>
            <div className="start-summary__row">
              <dt>{copy.budget}</dt>
              <dd>{copy.budgets[values.budget]}</dd>
            </div>
            <div className="start-summary__row">
              <dt>{copy.contactMethod}</dt>
              <dd>{values.contactMethod === "whatsapp" ? copy.whatsapp : copy.emailOption}</dd>
            </div>
          </dl>
        </div>

        <div className="start-aside__card">
          <h2 className="font-display">{copy.asideTitle}</h2>
          <p>{copy.asideBody}</p>
          <a
            className="start-aside__link"
            href={`https://wa.me/${WHATSAPP_RAW}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="font-mono" dir="ltr">{WHATSAPP_NUMBER}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="start-aside__link" href={`mailto:${EMAIL_ADDRESS}`}>
            <span className="font-mono" dir="ltr">{EMAIL_ADDRESS}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <span className="start-aside__meta">{copy.asideResponse}</span>
        </div>

        <div className="start-aside__card">
          <h2 className="font-display">{copy.nextTitle}</h2>
          <ol className="start-aside__steps">
            {copy.nextSteps.map((stepItem) => (
              <li key={stepItem}>{stepItem}</li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}

const INITIAL_VALUES = {
  name: "",
  company: "",
  email: "",
  phone: "",
  type: "web",
  budget: "medium",
  description: "",
  contactMethod: "whatsapp",
};

export function StartProject() {
  const { lang, dir } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;
  const bodyRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [maxStepReached, setMaxStepReached] = useState(1);
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [successMode, setSuccessMode] = useState(null);

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  const setField = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));
  };

  const validateStep1 = () => {
    const next = {};
    if (!values.name.trim()) next.name = copy.errors.name;
    if (!emailPattern.test(values.email.trim())) next.email = copy.errors.email;
    if (!values.phone.trim()) next.phone = copy.errors.phone;
    setErrors((prev) => ({ ...prev, ...next }));
    return Object.keys(next).length === 0;
  };

  const validateAll = () => {
    const next = {};
    if (!values.name.trim()) next.name = copy.errors.name;
    if (!emailPattern.test(values.email.trim())) next.email = copy.errors.email;
    if (!values.phone.trim()) next.phone = copy.errors.phone;
    if (values.description.trim().length < 10) next.description = copy.errors.description;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToStep = (targetStep) => {
    if (targetStep === step) return;
    if (targetStep > step && step === 1 && !validateStep1()) return;
    setStep(targetStep);
    setMaxStepReached((prev) => Math.max(prev, targetStep));
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    const nextStep = Math.min(3, step + 1);
    setStep(nextStep);
    setMaxStepReached((prev) => Math.max(prev, nextStep));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const whatsappMessage = [
    copy.waMessage,
    `${copy.name}: ${values.name.trim() || "—"}`,
    values.company.trim() ? `${copy.company}: ${values.company.trim()}` : null,
    `${copy.type}: ${copy.types[values.type]}`,
    `${copy.budget}: ${copy.budgets[values.budget]}`,
    values.description.trim() ? `${copy.description}: ${values.description.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(whatsappMessage)}`;

  const showSuccessPage = (mode) => {
    setSuccessMode(mode);
    setStatus("success");
    if (bodyRef.current) {
      scrollToTarget(bodyRef.current, { smooth: !reducedMotion, offset: 96 });
    }
  };

  const handleWhatsAppOpen = () => {
    showSuccessPage("whatsapp");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }

    if (!validateAll()) {
      setStatus("error");
      setStatusMessage("");
      if (!values.name.trim() || !emailPattern.test(values.email.trim()) || !values.phone.trim()) {
        setStep(1);
      }
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    try {
      await submitInquiry(values);
      showSuccessPage("api");
    } catch (error) {
      setStatus("error");
      if (error?.code === "NOT_CONFIGURED") setStatusMessage(copy.notConfigured);
      else if (error?.code === "NETWORK") setStatusMessage(copy.networkError);
      else setStatusMessage(copy.serverError);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStep(1);
    setMaxStepReached(1);
    setStatus("idle");
    setStatusMessage("");
    setSuccessMode(null);
  };

  const isDone = status === "success" && successMode !== null;

  return (
    <div className="start-page">
      <section className="start-intro">
        <div className="start-intro__inner site-wrap">
          <h1 className="start-intro__title font-display">{copy.title}</h1>
          <p className="start-intro__lead">{copy.lead}</p>
        </div>
      </section>

      <section ref={bodyRef} className="start-body">
        {isDone ? (
          <StartProjectSuccess
            copy={copy}
            dir={dir}
            values={values}
            mode={successMode}
            onReset={handleReset}
          />
        ) : (
          <StartProjectWizard
            copy={copy}
            dir={dir}
            values={values}
            errors={errors}
            status={status}
            statusMessage={statusMessage}
            step={step}
            maxStepReached={maxStepReached}
            setField={setField}
            goToStep={goToStep}
            handleNext={handleNext}
            handleBack={handleBack}
            handleSubmit={handleSubmit}
            handleWhatsAppOpen={handleWhatsAppOpen}
            whatsappHref={whatsappHref}
          />
        )}
      </section>
    </div>
  );
}

export default StartProject;
