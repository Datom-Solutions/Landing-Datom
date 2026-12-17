import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { Link } from "../../router/Router";
import "./Process.css";

const CONTENT = {
  en: {
    kicker: "Process",
    title: "Every great product has a process.",
    lead: "Follow the lifecycle. The stage on the left changes as you move through it.",
    closing: {
      title: "Ready to begin?",
      body: "The first step is a short conversation about what you need.",
      cta: "Start a project",
      href: "/start-project",
    },
    stages: [
      { label: "Discovery", title: "Discovery", body: "We listen first: your goals, your team, your current tools and the constraints you cannot move. No solution talk yet." },
      { label: "Strategy", title: "Strategy", body: "We turn what we heard into a plan: scope, architecture, priorities, risks and a realistic sequence of delivery." },
      { label: "Design", title: "Design", body: "You review a UI design preview before the build. It shows the structure and direction, and it changes based on your feedback." },
      { label: "Development", title: "Development", body: "We build in small, reviewable increments, keeping the data model, security and performance part of every step." },
      { label: "Testing", title: "Testing", body: "Flows are tested on real screens and real inputs, including the awkward cases: slow networks, empty states and mistakes people make." },
      { label: "Launch", title: "Launch", body: "We deploy with monitoring in place, walk you through the system, and hand over access and documentation." },
      { label: "Support", title: "Support", body: "After launch you can run it yourself, or keep us close for fixes, security updates and the next set of features." },
    ],
  },
  ar: {
    kicker: "المنهجية",
    title: "كل منتج عظيم له منهجية.",
    lead: "تابع دورة التطوير. المرحلة على اليسار بتتغير وإنت بتنزل.",
    closing: {
      title: "جاهز نبدأ؟",
      body: "أول خطوة كلام قصير عن اللي محتاجه.",
      cta: "ابدأ مشروعك",
      href: "/start-project",
    },
    stages: [
      { label: "الاستكشاف", title: "الاستكشاف", body: "بنسمع الأول: أهدافك، فريقك، أدواتك الحالية، والقيود اللي مش قادر تتغيّر. مفيش كلام عن حلول لسه." },
      { label: "الاستراتيجية", title: "الاستراتيجية", body: "بنحوّل اللي سمعناه لخطة: النطاق، البنية، الأولويات، المخاطر، وتسلسل تنفيذ واقعي." },
      { label: "التصميم", title: "التصميم", body: "بتراجع معاينة تصميم واجهة قبل التنفيذ. بتوضح الهيكل والاتجاه، وبتتغير حسب ملاحظاتك." },
      { label: "التطوير", title: "التطوير", body: "بنبني بخطوات صغيرة قابلة للمراجعة، وقاعدة البيانات والأمان والأداء جزء من كل خطوة." },
      { label: "الاختبار", title: "الاختبار", body: "بنختبر المسارات على شاشات ومدخلات حقيقية، بما فيها الحالات الصعبة: شبكة بطيئة، صفحات فاضية، وأخطاء الناس." },
      { label: "الإطلاق", title: "الإطلاق", body: "بننشر مع متابعة جاهزة، وبنمشي معاك في النظام، ونسلّم الوصول والتوثيق." },
      { label: "الدعم", title: "الدعم", body: "بعد الإطلاق تقدر تشغّله بنفسك، أو تخلينا قريبين للإصلاحات وتحديثات الأمان والميزات الجاية." },
    ],
  },
};

export function Process() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const stepsRef = useRef(null);
  const lastStepRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const current = copy.stages[active];
  usePinSidebar(stageRef, stepsRef, {
    endRef: lastStepRef,
    end: "top 120px",
    // On phones the tall stage would cover the steps it is pinning over.
    minWidth: 900,
  });

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  useGSAP(
    () => {
      const steps = gsap.utils.toArray(".journey-step");

      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });

        if (!reducedMotion) {
          gsap.fromTo(
            step,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: step, start: "top 82%", once: true },
            }
          );
        }
      });

      if (!reducedMotion) {
        gsap.to(".journey__fill", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".journey__steps",
            start: "top 70%",
            end: "bottom 70%",
            scrub: true,
          },
        });
      }
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div ref={rootRef} className="journey">
      <header className="journey__intro site-wrap">
        <span className="journey__kicker font-mono">{copy.kicker}</span>
        <h1 className="journey__title font-display">{copy.title}</h1>
        <p className="journey__lead">{copy.lead}</p>
      </header>

      <div className="journey__body site-wrap">
        <aside className="journey__stage" aria-live="polite" ref={stageRef}>
          <span className="journey__count font-mono">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(copy.stages.length).padStart(2, "0")}
          </span>
          <h2 className="journey__stage-title font-display">{current.title}</h2>
          <span className="journey__stage-label font-mono">{current.label}</span>
          <div className="journey__track" aria-hidden="true">
            <span className="journey__fill" />
          </div>
        </aside>

        <div className="journey__steps" ref={stepsRef}>
          {copy.stages.map((stage, index) => (
            <article
              className="journey-step"
              key={stage.title}
              ref={index === copy.stages.length - 1 ? lastStepRef : undefined}
            >
              <div className="journey-step__top font-mono">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{stage.label}</span>
              </div>
              <h3 className="font-display">{stage.title}</h3>
              <p>{stage.body}</p>
            </article>
          ))}
        </div>
      </div>

      <section className="journey__closing site-wrap">
        <h2 className="font-display">{copy.closing.title}</h2>
        <p>{copy.closing.body}</p>
        <Link to={copy.closing.href} className="journey__cta">
          {copy.closing.cta} <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}

export default Process;
