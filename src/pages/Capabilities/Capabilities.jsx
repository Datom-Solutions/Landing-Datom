import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { Link } from "../../router/Router";
import "./Capabilities.css";

const CONTENT = {
  en: {
    kicker: "Capabilities",
    title: "One vision. Multiple possibilities.",
    lead: "An ecosystem of connected skills. Pick a node to see how it fits your business.",
    hint: "Hover, focus or tap a node",
    cta: { title: "Not sure where you fit?", body: "Describe the problem and we will suggest the smallest system that solves it.", label: "Talk to us", href: "/start-project" },
    items: [
      { label: "Web", title: "Web development", body: "Fast, accessible websites and web applications: marketing sites, product interfaces, portals and the APIs behind them." },
      { label: "Business systems", title: "Business systems", body: "ERP, CRM and HRM platforms shaped around how your company actually operates, so teams stop fighting their tools." },
      { label: "Commerce", title: "E-commerce", body: "Storefronts and checkout flows built for conversion, with catalog management, payments and order operations that hold up." },
      { label: "SaaS", title: "SaaS products", body: "Multi-user products with accounts, subscriptions, permissions and a data model a real product can grow on." },
      { label: "Mobile", title: "Mobile applications", body: "Mobile-first experiences for the people who use your service away from a desk, connected to the same backend as the web." },
      { label: "Portals", title: "Dashboards & portals", body: "Clear operational views: live figures, queues, approvals and the one number that matters, without dashboard noise." },
      { label: "Automation", title: "Workflow automation", body: "We connect repetitive steps, documents and systems so work moves on its own and people handle the exceptions." },
      { label: "AI", title: "AI-powered solutions", body: "Practical AI where it earns its place: search, classification, document handling and assistants wired into your data with clear limits." },
    ],
  },
  ar: {
    kicker: "قدراتنا",
    title: "رؤية واحدة. احتمالات متعددة.",
    lead: "منظومة من القدرات المتصلة. اختار نقطة وشوف إزاي بتفيد شغلك.",
    hint: "مرّر أو اضغط على نقطة",
    cta: { title: "مش عارف موقعك فين؟", body: "اوصف المشكلة وهنقترح أصغر نظام يحلها.", label: "كلمنا", href: "/start-project" },
    items: [
      { label: "الويب", title: "تطوير الويب", body: "مواقع وتطبيقات ويب سريعة وسهلة الوصول: مواقع تعريفية، واجهات منتجات، بوابات، والـAPIs اللي وراها." },
      { label: "أنظمة الأعمال", title: "أنظمة الأعمال", body: "أنظمة ERP وCRM وHRM مبنية على طريقة شغل شركتك الحقيقية، عشان الفريق يبطّل يحارب أدواته." },
      { label: "التجارة", title: "التجارة الإلكترونية", body: "متاجر ومسار شراء مصمم للتحويل، مع إدارة المنتجات والمدفوعات والطلبات بشكل مستقر." },
      { label: "SaaS", title: "منتجات SaaS", body: "منتجات متعددة المستخدمين بحسابات واشتراكات وصلاحيات ونموذج بيانات حقيقي يقدر ينمو." },
      { label: "الموبايل", title: "تطبيقات الموبايل", body: "تجارب موبايل أولاً للناس اللي بتستخدم خدمتك بعيد عن المكتب، متصلة بنفس الباك إند بتاع الويب." },
      { label: "البوابات", title: "لوحات البيانات والبوابات", body: "عرض تشغيلي واضح: أرقام حية، طوابير، موافقات، والرقم المهم الوحيد، بدون زحمة لوحات." },
      { label: "الأتمتة", title: "أتمتة العمليات", body: "بنربط الخطوات المتكررة والمستندات والأنظمة عشان الشغل يمشي بنفسه والناس تتعامل مع الاستثناءات." },
      { label: "الذكاء الاصطناعي", title: "حلول بالذكاء الاصطناعي", body: "ذكاء اصطناعي عملي لما يستحق مكانه: بحث وتصنيف ومعالجة مستندات ومساعدين متصلين ببياناتك بحدود واضحة." },
    ],
  },
};

export function Capabilities() {
  const { lang, dir } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const detailRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const current = copy.items[active];
  usePinSidebar(detailRef, stageRef, { minWidth: 1024, start: 112 });

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        ".eco-node",
        { opacity: 0, scale: 0.7, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.05, ease: "back.out(1.6)" }
      );
      gsap.fromTo(
        ".eco-detail",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: "power2.out" }
      );
    },
    { scope: stageRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div className="cap-page">
      <header className="eco-intro site-wrap">
        <h1 className="eco-intro__title font-display">{copy.title}</h1>
        <p className="eco-intro__lead">{copy.lead}</p>
      </header>

      <section ref={stageRef} className="eco-stage site-wrap" aria-label={copy.kicker}>
        <div className="eco-core" aria-hidden="true">
          <span className="eco-core__ring" />
          <span className="eco-core__ring eco-core__ring--two" />
          <span className="eco-core__mark font-display">D</span>
        </div>

        <ul className="eco-nodes" role="list">
          {copy.items.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                className={`eco-node ${active === index ? "eco-node--active" : ""}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <span className="eco-node__num font-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="eco-node__label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div ref={detailRef} className="eco-detail" aria-live="polite">
          <span className="eco-detail__label font-mono">{current.label}</span>
          <h2 className="eco-detail__title font-display">{current.title}</h2>
          <p className="eco-detail__body">{current.body}</p>
          <span className="eco-detail__hint font-mono">{copy.hint}</span>
        </div>
      </section>

      <section className="eco-closing site-wrap">
        <h2 className="font-display">{copy.cta.title}</h2>
        <p>{copy.cta.body}</p>
        <Link to={copy.cta.href} className="eco-closing__cta">
          {copy.cta.label} <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>
        </Link>
      </section>
    </div>
  );
}

export default Capabilities;
