import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CinematicStory } from "../../components/cinematic/CinematicStory";
import "./Approach.css";

const CONTENT = {
  en: {
    kicker: "Approach",
    titleLines: ["Great software", "starts with", "understanding."],
    lead: "We do not start with a technology. We start with how your business actually works, what breaks, and what the people using the system need.",
    scrollHint: "Scroll to follow the thinking",
    chapters: [
      {
        label: "Listening",
        title: "We learn the business first",
        body: "Before a line of code, we map how work moves through your company: who does what, where information waits, and where people work around the system. The goal is a clear picture, not a feature list.",
      },
      {
        label: "Diagnosis",
        title: "We find the real problem",
        body: "The first ask is rarely the root cause. We trace the friction to where it starts, so the solution removes the problem instead of moving it somewhere else.",
      },
      {
        label: "Definition",
        title: "We define the right solution",
        body: "Together we choose the smallest system that solves the problem well: what is in scope, what is not, what success looks like, and what it costs. Everything is written down before work starts.",
      },
      {
        label: "Design",
        title: "We design the experience",
        body: "You see a UI preview of your product first. It shows structure, hierarchy and direction so you can react to something concrete before committing to the build.",
      },
      {
        label: "Engineering",
        title: "We engineer the product",
        body: "We build in small, reviewable steps with the data model, security and performance treated as part of the product, not as later cleanup.",
      },
      {
        label: "Long term",
        title: "We build for what comes next",
        body: "You can take full handover, or keep us close for monitoring, security updates and new features. The goal is a system your team can grow into.",
      },
    ],
    closing: {
      title: "Start with a conversation.",
      body: "Tell us what you are trying to build. We will tell you honestly what we would do first.",
      cta: "Start a project",
      href: "/start-project",
    },
  },
  ar: {
    kicker: "منهجنا",
    titleLines: ["البرمجيات الجيدة", "تبدأ من", "الفهم."],
    lead: "مش بنبدأ بالتقنية. بنبدأ بطريقة شغل شركتك الحقيقية، وإيه اللي متعطّل، وإيه اللي يحتاجه الناس اللي بيستخدموا النظام.",
    scrollHint: "اسحب لتتابع الفكرة",
    chapters: [
      {
        label: "الاستماع",
        title: "بنفهم الشغل الأول",
        body: "قبل أي سطر كود بنرسم خريطة لطريقة الشغل في شركتك: مين بيعمل إيه، وفين البيانات بتستنى، وفين الناس بتلف حول النظام. الهدف صورة واضحة، مش قائمة ميزات.",
      },
      {
        label: "التشخيص",
        title: "بنحدد المشكلة الحقيقية",
        body: "أول طلب نادراً ما يكون السبب الأساسي. بنتبع التعقيد لحد مصدره، عشان الحل يشيل المشكلة فعلاً بدل ما ينقلها مكان تاني.",
      },
      {
        label: "التحديد",
        title: "بنختار الحل المناسب",
        body: "مع بعض بنختار أصغر نظام يحل المشكلة بشكل مناسب: إيه داخل النطاق وإيه لأ، وإيه معنى النجاح، وبكام. كل حاجة بتتكتب قبل ما الشغل يبدأ.",
      },
      {
        label: "التصميم",
        title: "بنصمم التجربة",
        body: "بتشوف معاينة واجهة لمنتجك الأول. بتوضح الهيكل والأولوية والاتجاه عشان ترد على حاجة ملموسة قبل ما تلتزم بالتنفيذ.",
      },
      {
        label: "الهندسة",
        title: "بنبني المنتج",
        body: "بنشتغل بخطوات صغيرة قابلة للمراجعة، وقاعدة البيانات والأمان والأداء جزء من المنتج مش تنظيف بعدين.",
      },
      {
        label: "المدى الطويل",
        title: "بنبني للي جاي",
        body: "تقدر تستلم كل حاجة وتشغّلها بنفسك، أو تخلينا جنبك للمتابعة وتحديثات الأمان والميزات الجديدة. الهدف نظام فريقك يكبر معاه.",
      },
    ],
    closing: {
      title: "ابدأ بكلام.",
      body: "قولنا إيه اللي بتحاول تبنيه، وهنقولك بصراحة إيه أول خطوة بنشوفها.",
      cta: "ابدأ مشروعك",
      href: "/start-project",
    },
  },
};

export function Approach() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;

  usePageMeta({
    title: `${copy.kicker} — Datom`,
    description: copy.lead,
  });

  return (
    <div className="approach-page">
      <CinematicStory {...copy} />
    </div>
  );
}

export default Approach;
