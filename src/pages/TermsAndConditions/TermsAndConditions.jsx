import { useRef } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { Link } from "../../router/Router";
import { EMAIL_ADDRESS, WHATSAPP_NUMBER } from "../../data/translations";
import "./TermsAndConditions.css";

const EFFECTIVE_DATE = "December 2026";

const CONTENT = {
  en: {
    kicker: "Terms & Conditions",
    title: "The terms, without the fog.",
    lead: "These terms describe how Datom works with clients. Project-specific details always come from the signed agreement.",
    effective: `Effective ${EFFECTIVE_DATE}`,
    notice:
      "This is a general document. Where a provision depends on company policy it is marked “Confirmation required” until Datom confirms it in a signed agreement.",
    toc: "On this page",
    privacyLink: "Read our Privacy Policy",
    sections: [
      {
        id: "introduction",
        title: "1. Introduction",
        body: [
          "Datom is a software engineering company based in Alexandria, Egypt. These terms apply to this website and to general use of our services.",
          "A specific project may have its own written agreement. Where the two differ, the signed project agreement governs.",
        ],
      },
      {
        id: "acceptance",
        title: "2. Acceptance of Terms",
        body: [
          "By using this website or contacting us, you accept these terms. If you do not agree, please do not use the site.",
          "If you contact us on behalf of a company, you confirm you are allowed to act for it.",
        ],
      },
      {
        id: "services",
        title: "3. Services",
        body: [
          "Datom designs and builds software: websites, web applications, business systems, e-commerce, SaaS products, mobile applications, dashboards, workflow automation and AI-assisted solutions.",
          "Descriptions on this website are general. The exact deliverables are those written in a project agreement.",
        ],
      },
      {
        id: "project-agreements",
        title: "4. Project Agreements and Scope",
        body: [
          "Work begins only after scope, timeline, deliverables and cost are agreed in writing.",
          "Changes outside the agreed scope are handled as a new or amended request. [Confirmation required: Datom's change-request and re-estimation process.]",
          "Design previews are illustrative. They show structure and direction, not a finished production system.",
        ],
      },
      {
        id: "payments",
        title: "5. Payments and Pricing",
        body: [
          "Prices are quoted per project. Currency, schedule and method of payment are stated in the project agreement or invoice.",
          "[Confirmation required: deposit percentage, milestone schedule, accepted payment methods, refund policy and applicable taxes.]",
          "Late or unpaid invoices may pause delivery. [Confirmation required: suspension and late-fee policy.]",
        ],
      },
      {
        id: "client-responsibilities",
        title: "6. Client Responsibilities",
        body: [
          "You provide timely feedback, accurate requirements, access to the people who can approve decisions, and any content, accounts or credentials the project needs.",
          "Delays caused by missing inputs may change the timeline. You are responsible for the accuracy of material you supply and for having the rights to use it.",
        ],
      },
      {
        id: "intellectual-property",
        title: "7. Intellectual Property",
        body: [
          "Ownership of delivered code, designs and content is defined in the project agreement. [Confirmation required: Datom's default ownership and license terms.]",
          "Third-party libraries, fonts and services remain under their own licenses.",
          "Datom may reuse general knowledge, techniques and non-confidential patterns developed during the work.",
        ],
      },
      {
        id: "confidentiality",
        title: "8. Confidentiality",
        body: [
          "Each side agrees to protect confidential information shared by the other and to use it only for the project.",
          "This does not cover information that is public, independently developed, or required to be disclosed by law.",
          "[Confirmation required: the standard confidentiality period.]",
        ],
      },
      {
        id: "liability",
        title: "9. Limitation of Liability",
        body: [
          "To the extent permitted by law, Datom is not liable for indirect or consequential loss, lost profits, or data loss caused by circumstances outside its reasonable control.",
          "Nothing here limits liability that cannot be limited by law.",
          "[Confirmation required: the agreed liability cap in each contract.]",
        ],
      },
      {
        id: "third-party-services",
        title: "10. Third-Party Services",
        body: [
          "Projects may rely on third-party services such as hosting, payment processors, messaging platforms or AI providers. Their availability, pricing and terms are set by those providers.",
          "Datom is not responsible for outages, policy changes or charges originating from third parties.",
        ],
      },
      {
        id: "service-availability",
        title: "11. Service Availability",
        body: [
          "The website is provided as available and may change without notice.",
          "Ongoing support or uptime commitments apply only where a separate SLA is agreed. [Confirmation required: uptime targets and response times.]",
        ],
      },
      {
        id: "termination",
        title: "12. Termination",
        body: [
          "Either side may end a project as described in its agreement.",
          "On termination, work completed to that point remains payable. Handover depends on the agreed terms. [Confirmation required: notice period and handover conditions.]",
        ],
      },
      {
        id: "changes",
        title: "13. Changes to These Terms",
        body: [
          "We may update these terms as our services change. The effective date above reflects the current version. Continued use of the site means you accept the updated version.",
        ],
      },
      {
        id: "contact",
        title: "14. Contact Information",
        body: [
          `Email: ${EMAIL_ADDRESS}`,
          `WhatsApp: ${WHATSAPP_NUMBER}`,
          "Location: Alexandria, Egypt.",
        ],
      },
    ],
  },
  ar: {
    kicker: "الشروط والأحكام",
    title: "الشروط، من غير ضباب.",
    lead: "الشروط دي بتوضح طريقة شغل داتوم مع العملاء. تفاصيل كل مشروع بتيجي من الاتفاق الموقع.",
    effective: `سارية من ${EFFECTIVE_DATE}`,
    notice:
      "المستند ده عام. أي بند يعتمد على سياسة الشركة بيتم وضع علامة “يحتاج تأكيد” لحد ما داتوم تؤكده في اتفاق موقع.",
    toc: "في الصفحة دي",
    privacyLink: "اقرأ سياسة الخصوصية",
    sections: [
      {
        id: "introduction",
        title: "١. مقدمة",
        body: [
          "داتوم شركة هندسة برمجيات في الإسكندرية، مصر. الشروط دي بتخص الموقع والاستخدام العام لخدماتنا.",
          "المشروع ممكن يكون له اتفاق مكتوب خاص. لو اختلفوا، الاتفاق الموقع هو اللي يحكم.",
        ],
      },
      {
        id: "acceptance",
        title: "٢. قبول الشروط",
        body: [
          "باستخدامك للموقع أو تواصلك معانا، أنت موافق على الشروط دي. لو مش موافق، متستخدمش الموقع.",
          "لو بتتواصل نيابة عن شركة، بتأكد إنك مخوّل تمثّلها.",
        ],
      },
      {
        id: "services",
        title: "٣. الخدمات",
        body: [
          "داتوم بتصمم وتبني برمجيات: مواقع، تطبيقات ويب، أنظمة أعمال، متاجر، منتجات SaaS، تطبيقات موبايل، لوحات بيانات، أتمتة، وحلول مدعومة بالذكاء الاصطناعي.",
          "الوصف على الموقع عام. المخرجات المحددة هي اللي في اتفاق المشروع.",
        ],
      },
      {
        id: "project-agreements",
        title: "٤. اتفاقات المشاريع والنطاق",
        body: [
          "الشغل بيبدأ بس بعد الاتفاق كتابةً على النطاق والجدول والمخرجات والتكلفة.",
          "التغييرات خارج النطاق بتتعامل كطلب جديد أو تعديل. [يحتاج تأكيد: عملية طلب التغيير وإعادة التسعير عند داتوم.]",
          "معاينات التصميم توضيحية. بتوضح الهيكل والاتجاه، مش نظام إنتاج نهائي.",
        ],
      },
      {
        id: "payments",
        title: "٥. المدفوعات والأسعار",
        body: [
          "الأسعار بتتحدد لكل مشروع. العملة وجدول وطريقة الدفع بتتكتب في الاتفاق أو الفاتورة.",
          "[يحتاج تأكيد: نسبة المقدم، جدول الدفعات، طرق الدفع المقبولة، سياسة الاسترداد، والضرائب.]",
          "الفواتير المتأخرة ممكن توقف التسليم. [يحتاج تأكيد: سياسة الإيقاف والغرامة التأخيرية.]",
        ],
      },
      {
        id: "client-responsibilities",
        title: "٦. مسؤوليات العميل",
        body: [
          "إنت المسؤول عن الرد في الوقت المناسب، وتقديم متطلبات دقيقة، والوصول للناس اللي بتقرر، وأي محتوى أو حسابات أو بيانات دخول يحتاجها المشروع.",
          "التأخير بسبب مدخلات ناقصة ممكن يغيّر الجدول. وإنت مسؤول عن دقة المحتوى اللي بتبعته وعن حقك في استخدامه.",
        ],
      },
      {
        id: "intellectual-property",
        title: "٧. الملكية الفكرية",
        body: [
          "ملكية الكود والتصميم والمحتوى المسلّم بتتحدد في اتفاق المشروع. [يحتاج تأكيد: شروط الملكية والترخيص الافتراضية لداتوم.]",
          "المكتبات والخطوط والخدمات الخارجية بتبقى تحت تراخيصها الخاصة.",
          "داتوم ممكن تعيد استخدام المعرفة العامة والتقنيات والأنماط غير السرية اللي اتطوّرت أثناء الشغل.",
        ],
      },
      {
        id: "confidentiality",
        title: "٨. السرية",
        body: [
          "كل طرف بيتفق يحمي المعلومات السرية اللي بيشاركها الطرف التاني ويستخدمها للمشروع بس.",
          "ده مش بيشمل المعلومات العامة أو المستقلة أو اللي القانون يطلب كشفها.",
          "[يحتاج تأكيد: مدة السرية المعتادة.]",
        ],
      },
      {
        id: "liability",
        title: "٩. حدود المسؤولية",
        body: [
          "بالقدر اللي يسمح به القانون، داتوم مش مسؤولة عن الخسائر غير المباشرة، أو الأرباح الضائعة، أو فقد البيانات بسبب ظروف خارج سيطرتها المعقولة.",
          "مفيش هنا حاجة بتحد من مسؤولية لا يمكن تحديدها قانوناً.",
          "[يحتاج تأكيد: سقف المسؤولية المتفق عليه في كل عقد.]",
        ],
      },
      {
        id: "third-party-services",
        title: "١٠. خدمات الطرف التالت",
        body: [
          "المشاريع ممكن تعتمد على خدمات خارجية زي الاستضافة، بوابات الدفع، منصات المراسلة، أو مزودي الذكاء الاصطناعي. توفّرها وأسعارها وشروطها بترجع لهم.",
          "داتوم مش مسؤولة عن انقطاع أو تغيير سياسات أو رسوم من طرف ثالث.",
        ],
      },
      {
        id: "service-availability",
        title: "١١. توفر الخدمة",
        body: [
          "الموقع متاح حسب الحالة وممكن يتغير بدون إشعار.",
          "الدعم المستمر أو التزامات التشغيل بتطبق بس لو في اتفاقية خدمة منفصلة. [يحتاج تأكيد: أهداف التشغيل وأوقات الاستجابة.]",
        ],
      },
      {
        id: "termination",
        title: "١٢. الإنهاء",
        body: [
          "أي طرف يقدر ينهي المشروع حسب اتفاقه.",
          "عند الإنهاء، الشغل اللي خلص لحد اللحظة دي بيفضل مستحق الدفع. التسليم بيعتمد على الشروط المتفق عليها. [يحتاج تأكيد: مدة الإشعار وشروط التسليم.]",
        ],
      },
      {
        id: "changes",
        title: "١٣. تغيير الشروط",
        body: [
          "ممكن نحدّث الشروط دي مع تغيّر خدماتنا. تاريخ السريان فوق بيعكس النسخة الحالية. الاستمرار في استخدام الموقع معناه موافقتك على النسخة المحدثة.",
        ],
      },
      {
        id: "contact",
        title: "١٤. معلومات التواصل",
        body: [
          `البريد الإلكتروني: ${EMAIL_ADDRESS}`,
          `واتساب: ${WHATSAPP_NUMBER}`,
          "الموقع: الإسكندرية، مصر.",
        ],
      },
    ],
  },
};

export function TermsAndConditions() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;
  const reducedMotion = useReducedMotion();
  const layoutRef = useRef(null);
  const tocRef = useRef(null);
  usePinSidebar(tocRef, layoutRef);

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  const jumpTo = (event, id) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="terms-page">
      <header className="terms-header site-wrap">
        <span className="terms-header__kicker font-mono">{copy.kicker}</span>
        <h1 className="terms-header__title font-display">{copy.title}</h1>
        <p className="terms-header__lead">{copy.lead}</p>
        <span className="terms-header__date font-mono">{copy.effective}</span>
      </header>

      <p className="terms-notice site-wrap">{copy.notice}</p>

      <div className="terms-layout site-wrap" ref={layoutRef}>
        <nav className="terms-toc" aria-label={copy.toc} ref={tocRef}>
          <span className="terms-toc__label font-mono">{copy.toc}</span>
          <ol>
            {copy.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} onClick={(event) => jumpTo(event, section.id)}>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
          <Link to="/privacy-policy" className="terms-toc__cross">
            {copy.privacyLink}
          </Link>
        </nav>

        <article className="terms-content">
          {copy.sections.map((section) => (
            <section key={section.id} id={section.id} className="terms-section">
              <h2 className="font-display">{section.title}</h2>
              {section.body.map((paragraph) =>
                paragraph.startsWith("[") ? (
                  <p key={paragraph} className="terms-flag">{paragraph}</p>
                ) : (
                  <p key={paragraph}>{paragraph}</p>
                )
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

export default TermsAndConditions;
