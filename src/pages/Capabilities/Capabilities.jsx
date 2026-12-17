import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CinematicStory } from "../../components/cinematic/CinematicStory";
import "./Capabilities.css";

const CONTENT = {
  en: {
    kicker: "Capabilities",
    titleLines: ["One vision.", "Multiple", "possibilities."],
    lead: "Datom covers the technology a modern business depends on, from customer-facing products to the systems that run behind them.",
    scrollHint: "Scroll through the stack",
    chapters: [
      {
        label: "Web",
        title: "Web development",
        body: "Fast, accessible websites and web applications: marketing sites, product interfaces, portals and the APIs behind them.",
      },
      {
        label: "Business systems",
        title: "Business systems",
        body: "ERP, CRM and HRM platforms shaped around how your company actually operates, so teams stop fighting their tools.",
      },
      {
        label: "Commerce",
        title: "E-commerce",
        body: "Storefronts and checkout flows built for conversion, with catalog management, payments and order operations that hold up.",
      },
      {
        label: "SaaS",
        title: "SaaS products",
        body: "Multi-user products with accounts, subscriptions, permissions and the data model a real product needs to grow.",
      },
      {
        label: "Mobile",
        title: "Mobile applications",
        body: "Mobile-first experiences for the people who use your service away from a desk, connected to the same backend as the web.",
      },
      {
        label: "Portals",
        title: "Dashboards & portals",
        body: "Clear operational views: live figures, queues, approvals and the one number that matters, without dashboard noise.",
      },
      {
        label: "Automation",
        title: "Workflow automation",
        body: "We connect repetitive steps, documents and systems so work moves on its own and people handle the exceptions.",
      },
      {
        label: "AI",
        title: "AI-powered solutions",
        body: "Practical AI where it earns its place: search, classification, document handling and assistants wired into your data with clear limits.",
      },
    ],
    closing: {
      title: "Not sure where you fit?",
      body: "Describe the problem and we will suggest the smallest system that solves it.",
      cta: "Talk to us",
      href: "/start-project",
    },
  },
  ar: {
    kicker: "قدراتنا",
    titleLines: ["رؤية واحدة.", "احتمالات", "متعددة."],
    lead: "داتوم بتغطي التقنية اللي بيعتمد عليها شغل حديث، من المنتجات اللي بيشوفها العميل للأنظمة اللي بتشغّل الشغل من ورا.",
    scrollHint: "اسحب لتشوف الطبقات",
    chapters: [
      {
        label: "الويب",
        title: "تطوير الويب",
        body: "مواقع وتطبيقات ويب سريعة وسهلة الوصول: مواقع تعريفية، واجهات منتجات، بوابات، والـAPIs اللي وراها.",
      },
      {
        label: "أنظمة الأعمال",
        title: "أنظمة الأعمال",
        body: "أنظمة ERP وCRM وHRM مبنية على طريقة شغل شركتك الحقيقية، عشان الفريق يبطّل يحارب أدواته.",
      },
      {
        label: "التجارة",
        title: "التجارة الإلكترونية",
        body: "متاجر ومسار شراء مصمم للتحويل، مع إدارة المنتجات والمدفوعات والطلبات بشكل مستقر.",
      },
      {
        label: "SaaS",
        title: "منتجات SaaS",
        body: "منتجات متعددة المستخدمين بحسابات واشتراكات وصلاحيات ونموذج بيانات حقيقي يقدر ينمو.",
      },
      {
        label: "الموبايل",
        title: "تطبيقات الموبايل",
        body: "تجارب موبايل أولاً للناس اللي بتستخدم خدمتك بعيد عن المكتب، متصلة بنفس الباك إند بتاع الويب.",
      },
      {
        label: "البوابات",
        title: "لوحات البيانات والبوابات",
        body: "عرض تشغيلي واضح: أرقام حية، طوابير، موافقات، والرقم المهم الوحيد، بدون زحمة لوحات.",
      },
      {
        label: "الأتمتة",
        title: "أتمتة العمليات",
        body: "بنربط الخطوات المتكررة والمستندات والأنظمة عشان الشغل يمشي بنفسه والناس تتعامل مع الاستثناءات.",
      },
      {
        label: "الذكاء الاصطناعي",
        title: "حلول بالذكاء الاصطناعي",
        body: "ذكاء اصطناعي عملي لما يستحق مكانه: بحث وتصنيف ومعالجة مستندات ومساعدين متصلين ببياناتك بحدود واضحة.",
      },
    ],
    closing: {
      title: "مش عارف موقعك فين؟",
      body: "اوصف المشكلة وهنقترح أصغر نظام يحلها.",
      cta: "كلمنا",
      href: "/start-project",
    },
  },
};

export function Capabilities() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;

  usePageMeta({
    title: `${copy.kicker} — Datom`,
    description: copy.lead,
  });

  return (
    <div className="capabilities-page">
      <CinematicStory {...copy} />
    </div>
  );
}

export default Capabilities;
