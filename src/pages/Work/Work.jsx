import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Link } from "../../router/Router";
import { PORTFOLIO } from "../../data/portfolio";
import "./Work.css";

const CONTENT = {
  en: {
    kicker: "Selected work",
    title: "From ideas to reality.",
    lead: "Real systems we built, shared with permission from the people who own them.",
    open: "Open live site",
    featured: "Featured project",
    next: "Next project",
    closing: { title: "Your project could be next.", body: "Bring the problem. We will bring the team that builds it.", cta: "Start a project", href: "/start-project" },
  },
  ar: {
    kicker: "أعمال مختارة",
    title: "من الأفكار للواقع.",
    lead: "أنظمة حقيقية بنيناها، معروضة بإذن أصحابها.",
    open: "شاهد الموقع",
    featured: "مشروع مميز",
    next: "المشروع التالي",
    closing: { title: "مشروعك ممكن يكون اللي بعده.", body: "هات المشكلة، واحنا نجيب الفريق اللي هيبنيها.", cta: "ابدأ مشروعك", href: "/start-project" },
  },
};

function ProjectImage({ project, index, label, t }) {
  return (
    <a className="work-project__media" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — ${label}`}>
      <picture>
        <source srcSet={`${project.image.replace(".jpg", ".webp")} 900w, ${project.image.replace(".jpg", "-600.webp")} 600w`} sizes="(min-width: 900px) 64vw, 100vw" type="image/webp" />
        <img src={project.image} srcSet={`${project.image.replace(".jpg", "-600.jpg")} 600w, ${project.image} 900w`} sizes="(min-width: 900px) 64vw, 100vw" alt={t(project.altKey)} width="900" height="1200" loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} decoding={index === 0 ? "sync" : "async"} />
      </picture>
      <span className="work-project__media-action font-mono">{label} <span aria-hidden="true">↗</span></span>
    </a>
  );
}

function ProjectCopy({ project, index, copy, t, featured = false }) {
  return (
    <div className="work-project__copy">
      <div className="work-project__meta font-mono">
        <span>{featured ? copy.featured : `${copy.next} ${String(index + 1).padStart(2, "0")}`}</span>
        <span>{t(project.tagKey)}</span>
      </div>
      <h2 className="work-project__title font-display">{project.title}</h2>
      <p className="work-project__body">{t(project.descKey)}</p>
      <p className="work-project__domain font-mono">{project.domain}</p>
      <a className="work-project__link" href={project.url} target="_blank" rel="noopener noreferrer">
        {copy.open} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

export function Work() {
  const { lang, dir, t } = useLanguage();
  const copy = CONTENT[lang] ?? CONTENT.en;
  const rootRef = useRef(null);
  const reducedMotion = useReducedMotion();

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.utils.toArray(".work-project").forEach((project, index) => {
      gsap.fromTo(project, { opacity: 0, y: index === 0 ? 36 : 24 }, { opacity: 1, y: 0, duration: index === 0 ? 0.9 : 0.7, ease: "power3.out", scrollTrigger: { trigger: project, start: "top 88%", toggleActions: "play none none none" } });
    });
  }, { scope: rootRef, dependencies: [reducedMotion, dir], revertOnUpdate: true });

  const [featured, ...projects] = PORTFOLIO;

  return (
    <main ref={rootRef} className="work-page" dir={dir}>
      <header className="work-page__intro site-wrap">
        <h1 className="work-page__title font-display">{copy.title}</h1>
        <p className="work-page__lead">{copy.lead}</p>
      </header>

      <section className="work-page__projects site-wrap" aria-label={copy.kicker}>
        <article className="work-project work-project--featured">
          <ProjectImage project={featured} index={0} label={copy.open} t={t} />
          <ProjectCopy project={featured} index={0} copy={copy} t={t} featured />
        </article>

        <div className="work-page__list">
          {projects.map((project, index) => (
            <article className="work-project work-project--compact" key={project.id}>
              <ProjectImage project={project} index={index + 1} label={copy.open} t={t} />
              <ProjectCopy project={project} index={index + 1} copy={copy} t={t} />
            </article>
          ))}
        </div>
      </section>

      <section className="work-page__closing site-wrap" aria-labelledby="work-next-title">
        <span className="work-page__closing-rule" aria-hidden="true" />
        <h2 id="work-next-title" className="font-display">{copy.closing.title}</h2>
        <p>{copy.closing.body}</p>
        <Link to={copy.closing.href} className="work-page__cta">{copy.closing.cta} <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span></Link>
      </section>
    </main>
  );
}

export default Work;
