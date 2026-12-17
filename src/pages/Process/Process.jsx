import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CinematicStory } from "../../components/cinematic/CinematicStory";
import "./Process.css";

const CONTENT = {
  en: {
    kicker: "Process",
    titleLines: ["Every great", "product has", "a process."],
    lead: "A clear path from the first conversation to a system in production, with each stage signed off before the next one starts.",
    scrollHint: "Scroll through the stages",
    chapters: [
      {
        label: "01 · Discovery",
        title: "Discovery",
        body: "We listen first: your goals, your team, your current tools and the constraints you cannot move. No solution talk yet.",
      },
      {
        label: "02 · Strategy",
        title: "Strategy",
        body: "We turn what we heard into a plan: scope, architecture, priorities, risks and a realistic sequence of delivery.",
      },
      {
        label: "03 · Design",
        title: "Design",
        body: "You review a UI design preview before the build. It shows the structure and direction, and it changes based on your feedback.",
      },
      {
        label: "04 · Development",
        title: "Development",
        body: "We build in small, reviewable increments, keeping the data model, security and performance part of every step.",
      },
      {
        label: "05 · Testing",
        title: "Testing",
        body: "Flows are tested on real screens and real inputs, including the awkward cases: slow networks, empty states, and mistakes people make.",
      },
      {
        label: "06 · Launch",
        title: "Launch",
        body: "We deploy with monitoring in place, walk you through the system, and hand over access and documentation.",
      },
      {
        label: "07 · Support",
        title: "Support",
        body: "After launch you can run it yourself, or keep us close for fixes, security updates and the next set of features.",
      },
    ],
    closing: {
      title: "Ready to begin?",
      body: "The first step is a short conversation about what you need.",
      cta: "Start a project",
      href: "/start-project",
    },
  },
  ar: {
    kicker: "المنهجية",
    titleLines: ["كل منتج", "عظيم له", "منهجية."],
    lead: "طريق واضح من أول كلام لنظام شغال في الإنتاج، وكل مرحلة بتتعتمد قبل اللي بعدها.",
    scrollHint: "اسحب على المراحل",
    chapters: [
      {
        label: "٠١ · الاستكشاف",
        title: "الاستكشاف",
        body: "بنسمع الأول: أهدافك، فريقك، أدواتك الحالية، والقيود اللي مش قادر تتغيّر. مفيش كلام عن حلول لسه.",
      },
      {
        label: "٠٢ · الاستراتيجية",
        title: "الاستراتيجية",
        body: "بنحوّل اللي سمعناه لخطة: النطاق، البنية، الأولويات، المخاطر، وتسلسل تنفيذ واقعي.",
      },
      {
        label: "٠٣ · التصميم",
        title: "التصميم",
        body: "بتراجع معاينة تصميم واجهة قبل التنفيذ. بتوضح الهيكل والاتجاه، وبتتغير حسب ملاحظاتك.",
      },
      {
        label: "٠٤ · التطوير",
        title: "التطوير",
        body: "بنبني بخطوات صغيرة قابلة للمراجعة، وقاعدة البيانات والأمان والأداء جزء من كل خطوة.",
      },
      {
        label: "٠٥ · الاختبار",
        title: "الاختبار",
        body: "بنختبر المسارات على شاشات ومدخلات حقيقية، بما فيها الحالات الصعبة: شبكة بطيئة، صفحات فاضية، وأخطاء الناس.",
      },
      {
        label: "٠٦ · الإطلاق",
        title: "الإطلاق",
        body: "بننشر مع متابعة جاهزة، وبنمشي معاك في النظام، ونسلّم الوصول والتوثيق.",
      },
      {
        label: "٠٧ · الدعم",
        title: "الدعم",
        body: "بعد الإطلاق تقدر تشغّله بنفسك، أو تخلينا قريبين للإصلاحات وتحديثات الأمان والميزات الجاية.",
      },
    ],
    closing: {
      title: "جاهز نبدأ؟",
      body: "أول خطوة كلام قصير عن اللي محتاجه.",
      cta: "ابدأ مشروعك",
      href: "/start-project",
    },
  },
};

export function Process() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;

  usePageMeta({
    title: `${copy.kicker} — Datom`,
    description: copy.lead,
  });

  return (
    <div className="process-page">
      <CinematicStory {...copy} />
    </div>
  );
}

export default Process;
