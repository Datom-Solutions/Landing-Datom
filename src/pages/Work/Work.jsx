import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CinematicStory } from "../../components/cinematic/CinematicStory";
import { PORTFOLIO } from "../../data/portfolio";
import "./Work.css";

const CONTENT = {
  en: {
    kicker: "Selected work",
    titleLines: ["From ideas", "to reality."],
    lead: "A selection of systems we have built, shared with the permission of the people who own them.",
    scrollHint: "Scroll through the work",
    closing: {
      title: "Your project could be next.",
      body: "Bring the problem. We will bring the team that builds it.",
      cta: "Start a project",
      href: "/start-project",
    },
  },
  ar: {
    kicker: "أعمال مختارة",
    titleLines: ["من الأفكار", "للواقع."],
    lead: "مجموعة من الأنظمة اللي بنيناها، معروضة بإذن أصحابها.",
    scrollHint: "اسحب لتشوف الشغل",
    closing: {
      title: "مشروعك ممكن يكون اللي بعده.",
      body: "هات المشكلة، واحنا نجيب الفريق اللي هيبنيها.",
      cta: "ابدأ مشروعك",
      href: "/start-project",
    },
  },
};

export function Work() {
  const { lang, t } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;

  usePageMeta({
    title: `${copy.kicker} — Datom`,
    description: copy.lead,
  });

  const chapters = PORTFOLIO.map((project) => ({
    label: t(project.tagKey),
    title: project.title,
    body: t(project.descKey),
    image: project.image,
  }));

  return (
    <div className="work-page">
      <CinematicStory {...copy} chapters={chapters} />
    </div>
  );
}

export default Work;
