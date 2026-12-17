import { useRef } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { EMAIL_ADDRESS, WHATSAPP_NUMBER } from "../../data/translations";
import { Link } from "../../router/Router";
import "./PrivacyPolicy.css";

const EFFECTIVE_DATE = "December 2026";

const CONTENT = {
  en: {
    kicker: "Privacy Policy",
    title: "Your data, in plain language.",
    lead: "This policy explains what Datom collects through this website, why, and what you can do about it.",
    effective: `Effective ${EFFECTIVE_DATE}`,
    toc: "On this page",
    sections: [
      {
        id: "introduction",
        title: "1. Introduction",
        body: [
          "Datom (\"we\", \"us\") is a software engineering company based in Alexandria, Egypt. This policy applies to datom's website and the inquiries you send through it.",
          "We keep this short: we collect what you choose to send us, plus the minimum needed to remember your language preference.",
        ],
      },
      {
        id: "information-we-collect",
        title: "2. Information We Collect",
        body: [
          "Inquiry details you submit: your name, company name if you provide it, email address, phone or WhatsApp number, project type, budget range, project description and preferred contact method.",
          "Technical basics: the pages you request and standard server information handled by our hosting provider. Your language choice is stored locally in your browser under the key \"datom-lang\".",
        ],
      },
      {
        id: "how-we-use-information",
        title: "3. How We Use Information",
        body: [
          "We use your inquiry details to reply to you, understand your project, prepare a scope or preview, and keep a record of our conversation.",
          "We do not sell your information or use it for advertising.",
        ],
      },
      {
        id: "information-sharing",
        title: "4. Information Sharing",
        body: [
          "We share information only with the people who need it to answer you, or with service providers that keep the website running (such as hosting).",
          "If you contact us through WhatsApp or email, those services process the message under their own terms and privacy policies.",
          "We may disclose information if the law requires it.",
        ],
      },
      {
        id: "data-storage-and-security",
        title: "5. Data Storage and Security",
        body: [
          "Inquiries are stored in the tools we use to communicate (email and WhatsApp) and in any project management system our team uses to follow up.",
          "We apply reasonable technical and organizational safeguards. No system is perfectly secure, so please avoid sending sensitive documents such as medical or financial records before we agree on a secure channel.",
        ],
      },
      {
        id: "data-retention",
        title: "6. Data Retention",
        body: [
          "We keep inquiries for as long as needed to answer them and maintain a record of the relationship, then delete or anonymize them when they are no longer useful.",
          "You can ask us to delete your inquiry earlier.",
        ],
      },
      {
        id: "cookies",
        title: "7. Cookies",
        body: [
          "This website does not use advertising or tracking cookies. The language toggle stores your preference in localStorage, not in a cookie.",
          "Our hosting provider may process standard request data as part of serving the site.",
        ],
      },
      {
        id: "third-party-services",
        title: "8. Third-Party Services",
        body: [
          "The website is hosted on Cloudflare. We also use Google Fonts to load typefaces and may link to WhatsApp, LinkedIn, Instagram and Facebook.",
          "Each of those services has its own privacy policy. We do not control their data practices.",
        ],
      },
      {
        id: "user-rights",
        title: "9. Your Rights",
        body: [
          "You can ask us what we hold about you, request a correction, or ask us to delete it. Write to us at the contact address below and we will respond.",
          "Depending on where you live, local data protection law may give you additional rights.",
        ],
      },
      {
        id: "childrens-privacy",
        title: "10. Children's Privacy",
        body: [
          "Our services are intended for businesses and adults. We do not knowingly collect information from children. If you believe a child sent us information, contact us and we will delete it.",
        ],
      },
      {
        id: "policy-updates",
        title: "11. Policy Updates",
        body: [
          "We may update this policy as the website or our tools change. The effective date at the top of this page always reflects the current version.",
        ],
      },
      {
        id: "contact-information",
        title: "12. Contact Information",
        body: [
          `Email: ${EMAIL_ADDRESS}`,
          `WhatsApp: ${WHATSAPP_NUMBER}`,
          "Location: Alexandria, Egypt.",
        ],
      },
    ],
  },
  ar: {
    kicker: "سياسة الخصوصية",
    title: "بياناتك، بكلام واضح.",
    lead: "السياسة دي بتوضح إيه اللي داتوم بتجمعه من الموقع ده، وليه، وإيه اللي تقدر تعمله بشأنه.",
    effective: `سارية من ${EFFECTIVE_DATE}`,
    toc: "في الصفحة دي",
    sections: [
      {
        id: "introduction",
        title: "١. مقدمة",
        body: [
          "داتوم (\"إحنا\") شركة هندسة برمجيات في الإسكندرية، مصر. السياسة دي بتخص موقع داتوم والاستفسارات اللي بتبعتها من خلاله.",
          "بنحاول نكون مختصرين: بنجمع اللي تختار تبعته لينا، وأقل قدر ممكن عشان نتذكر لغتك المفضلة.",
        ],
      },
      {
        id: "information-we-collect",
        title: "٢. المعلومات اللي بنجمعها",
        body: [
          "بيانات الاستفسار اللي بتبعتها: اسمك، واسم الشركة لو كتبته، والبريد الإلكتروني، ورقم الهاتف أو واتساب، ونوع المشروع، ونطاق الميزانية، ووصف المشروع، وطريقة التواصل المفضلة.",
          "أساسيات تقنية: الصفحات اللي بتطلبها ومعلومات السيرفر العادية اللي بيتعامل معاها مزود الاستضافة. اختيار اللغة بيتخزن محلياً في المتصفح باسم \"datom-lang\".",
        ],
      },
      {
        id: "how-we-use-information",
        title: "٣. إزاي بنستخدم المعلومات",
        body: [
          "بنستخدم بيانات استفسارك عشان نرد عليك، ونفهم مشروعك، ونجهز النطاق أو المعاينة، ونحتفظ بسجل لكلامنا.",
          "مش بنبيع بياناتك ولا بنستخدمها في الإعلانات.",
        ],
      },
      {
        id: "information-sharing",
        title: "٤. مشاركة المعلومات",
        body: [
          "بنشارك المعلومات بس مع الناس اللي محتاجاها عشان ترد عليك، أو مع مزودي الخدمة اللي بيشغلوا الموقع (زي الاستضافة).",
          "لو تواصلت معانا عبر واتساب أو البريد، الخدمات دي بتمعّلج الرسالة حسب شروطها وسياسة خصوصيتها.",
          "ممكن نكشف المعلومات لو القانون يطلب كده.",
        ],
      },
      {
        id: "data-storage-and-security",
        title: "٥. تخزين البيانات وأمانها",
        body: [
          "الاستفسارات بتتخزن في الأدوات اللي بنتواصل بيها (البريد وواتساب) وفي أي نظام إدارة مشاريع بيستخدمه الفريق للمتابعة.",
          "بنطبّق إجراءات تقنية وتنظيمية معقولة. لكن مفيش نظام آمن بنسبة ١٠٠٪، فمن فضلك متبعتش مستندات حساسة زي السجلات الطبية أو المالية قبل ما نتفق على قناة آمنة.",
        ],
      },
      {
        id: "data-retention",
        title: "٦. مدة الاحتفاظ",
        body: [
          "بنحتفظ بالاستفسارات للفترة اللي نحتاجها للرد وتوثيق العلاقة، وبعدين بنمسحها أو بنخفي هويتها لما ميبقاش ليها فايدة.",
          "تقدر تطلب حذف استفسارك قبل كده.",
        ],
      },
      {
        id: "cookies",
        title: "٧. الكوكيز",
        body: [
          "الموقع ده مش بيستخدم كوكيز إعلانات أو تتبّع. زرار اللغة بيحفظ اختيارك في localStorage مش في كوكي.",
          "مزود الاستضافة ممكن يمعالج بيانات الطلبات العادية كجزء من تشغيل الموقع.",
        ],
      },
      {
        id: "third-party-services",
        title: "٨. خدمات الطرف التالت",
        body: [
          "الموقع مستضاف على Cloudflare. بنستخدم كمان Google Fonts لتحميل الخطوط، وممكن نوصّل لواتساب ولينكدإن وإنستجرام وفيسبوك.",
          "كل خدمة من دي عندها سياسة خصوصية خاصة بيها، وإحنا مش متحكمين في ممارساتها.",
        ],
      },
      {
        id: "user-rights",
        title: "٩. حقوقك",
        body: [
          "تقدر تسأل إيه اللي محتفظين بيه عنك، أو تطلب تصحيحه، أو تطلب مسحه. ابعت لنا على وسيلة التواصل تحت وهنرد.",
          "حسب مكانك، قانون حماية البيانات المحلي ممكن يديك حقوق إضافية.",
        ],
      },
      {
        id: "childrens-privacy",
        title: "١٠. خصوصية الأطفال",
        body: [
          "الخدمات موجهة للشركات والبالغين. مش بنجمع معلومات من الأطفال عن قصد. لو شايف إن طفل بعت لينا معلومات، كلمنا وهنمسحها.",
        ],
      },
      {
        id: "policy-updates",
        title: "١١. تحديثات السياسة",
        body: [
          "ممكن نحدّث السياسة دي مع تغيّر الموقع أو أدواتنا. تاريخ السريان فوق دايماً بيعكس النسخة الحالية.",
        ],
      },
      {
        id: "contact-information",
        title: "١٢. معلومات التواصل",
        body: [
          `البريد الإلكتروني: ${EMAIL_ADDRESS}`,
          `واتساب: ${WHATSAPP_NUMBER}`,
          "الموقع: الإسكندرية، مصر.",
        ],
      },
    ],
  },
};

export function PrivacyPolicy() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;
  const reducedMotion = useReducedMotion();
  const layoutRef = useRef(null);
  const tocRef = useRef(null);
  usePinSidebar(tocRef, layoutRef);

  const jumpTo = (event, id) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  usePageMeta({
    title: `${copy.kicker} — Datom`,
    description: copy.lead,
  });

  return (
    <div className="privacy-page">
      <header className="privacy-header site-wrap">
        <span className="privacy-header__kicker font-mono">{copy.kicker}</span>
        <h1 className="privacy-header__title font-display">{copy.title}</h1>
        <p className="privacy-header__lead">{copy.lead}</p>
        <span className="privacy-header__date font-mono">{copy.effective}</span>
      </header>

      <div className="privacy-layout site-wrap" ref={layoutRef}>
        <nav className="privacy-toc" aria-label={copy.toc} ref={tocRef}>
          <span className="privacy-toc__label font-mono">{copy.toc}</span>
          <ol>
            {copy.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => jumpTo(event, section.id)}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="privacy-content">
          {copy.sections.map((section) => (
            <section key={section.id} id={section.id} className="privacy-section">
              <h2 className="font-display">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <p className="privacy-crosslink">
            <Link to="/terms-and-conditions">
              {lang === "ar" ? "اقرأ الشروط والأحكام" : "Read our Terms & Conditions"}
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
