import { useId, useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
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
    formSub: "The more context you give, the more useful our first reply will be.",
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
    success: "Your inquiry has been sent. We will reply by email or WhatsApp.",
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
  },
  ar: {
    kicker: "ابدأ مشروعك",
    title: "كل مشروع حقيقي بيبدأ من مكان.",
    lead: "قولنا إيه اللي بتبنيه. بنقرأ كل رسالة وبنرد بخطوة تالية واضحة، غالباً خلال يوم عمل.",
    formTitle: "استفسار عن مشروع",
    formSub: "كل تفاصيل بتديها بتخلّي أول رد لينا أنفع.",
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
    success: "تم إرسال استفسارك. هنرد عليك على البريد أو واتساب.",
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
  },
};

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function StartProject() {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;
  const ids = {
    name: useId(),
    company: useId(),
    email: useId(),
    phone: useId(),
    type: useId(),
    budget: useId(),
    description: useId(),
  };

  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "web",
    budget: "medium",
    description: "",
    contactMethod: "whatsapp",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  const setField = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = copy.errors.name;
    if (!emailPattern.test(values.email.trim())) next.email = copy.errors.email;
    if (!values.phone.trim()) next.phone = copy.errors.phone;
    if (values.description.trim().length < 10) next.description = copy.errors.description;
    setErrors(next);
    return Object.keys(next).length === 0;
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      setStatus("error");
      setStatusMessage("");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    try {
      await submitInquiry(values);
      setStatus("success");
      setStatusMessage(copy.success);
    } catch (error) {
      setStatus("error");
      if (error?.code === "NOT_CONFIGURED") setStatusMessage(copy.notConfigured);
      else if (error?.code === "NETWORK") setStatusMessage(copy.networkError);
      else setStatusMessage(copy.serverError);
    }
  };

  const showWhatsAppFallback = status === "error";

  return (
    <div className="start-page">
      <section className="start-intro">
        <div className="start-intro__inner site-wrap">
          <span className="start-intro__kicker font-mono">{copy.kicker}</span>
          <h1 className="start-intro__title font-display">{copy.title}</h1>
          <p className="start-intro__lead">{copy.lead}</p>
        </div>
      </section>

      <section className="start-body">
        <div className="start-grid site-wrap">
          <form className="start-form" onSubmit={handleSubmit} noValidate>
            <div className="start-form__head">
              <h2 className="font-display">{copy.formTitle}</h2>
              <p>{copy.formSub}</p>
            </div>

            <div className="start-fields">
              <div className="sp-field" style={{ "--i": 0 }}>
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

              <div className="sp-field" style={{ "--i": 1 }}>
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

              <div className="sp-field" style={{ "--i": 2 }}>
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

              <div className="sp-field" style={{ "--i": 3 }}>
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

              <div className="sp-field" style={{ "--i": 4 }}>
                <label htmlFor={ids.type}>{copy.type}</label>
                <select
                  id={ids.type}
                  className="form-select"
                  value={values.type}
                  onChange={(e) => setField("type", e.target.value)}
                >
                  {PROJECT_TYPES.map((key) => (
                    <option key={key} value={key}>{copy.types[key]}</option>
                  ))}
                </select>
              </div>

              <div className="sp-field" style={{ "--i": 5 }}>
                <label htmlFor={ids.budget}>{copy.budget}</label>
                <select
                  id={ids.budget}
                  className="form-select"
                  value={values.budget}
                  onChange={(e) => setField("budget", e.target.value)}
                >
                  {BUDGETS.map((key) => (
                    <option key={key} value={key}>{copy.budgets[key]}</option>
                  ))}
                </select>
                <span className="sp-hint">{copy.budgetNote}</span>
              </div>

              <div className="sp-field sp-field--full" style={{ "--i": 6 }}>
                <label htmlFor={ids.description}>{copy.description}</label>
                <textarea
                  id={ids.description}
                  className="form-textarea"
                  rows={5}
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

              <fieldset className="sp-field sp-field--full sp-method" style={{ "--i": 7 }}>
                <legend>{copy.contactMethod}</legend>
                <label className="sp-radio">
                  <input
                    type="radio"
                    name="contactMethod"
                    value="whatsapp"
                    checked={values.contactMethod === "whatsapp"}
                    onChange={(e) => setField("contactMethod", e.target.value)}
                  />
                  <span>{copy.whatsapp}</span>
                </label>
                <label className="sp-radio">
                  <input
                    type="radio"
                    name="contactMethod"
                    value="email"
                    checked={values.contactMethod === "email"}
                    onChange={(e) => setField("contactMethod", e.target.value)}
                  />
                  <span>{copy.emailOption}</span>
                </label>
              </fieldset>
            </div>

            <div className="start-form__foot">
              <button type="submit" className="start-submit" disabled={status === "submitting"}>
                <span>{status === "submitting" ? copy.sending : copy.submit}</span>
                {status === "submitting" ? (
                  <span className="start-spinner" aria-hidden="true" />
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>

              <p className="start-privacy">
                {copy.privacyBefore} <Link to="/privacy-policy">{copy.privacyLink}</Link>
              </p>
            </div>

            {(status === "error" || status === "success") && (
              <div
                className={`start-status start-status--${status}`}
                role={status === "error" ? "alert" : "status"}
              >
                <p>{statusMessage}</p>
                {showWhatsAppFallback && (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    {copy.sendWhatsApp}
                  </a>
                )}
              </div>
            )}

            {!inquiryEndpointConfigured && status === "idle" && (
              <p className="start-config-note">
                {copy.notConfigured}{" "}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  {copy.sendWhatsApp}
                </a>
              </p>
            )}
          </form>

          <aside className="start-aside">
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
                {copy.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default StartProject;
