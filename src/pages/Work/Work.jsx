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
    visit: "Visit live site",
    closing: {
      title: "Your project could be next.",
      body: "Bring the problem. We will bring the team that builds it.",
      cta: "Start a project",
      href: "/start-project",
    },
  },
  ar: {
    kicker: "أعمال مختارة",
    title: "من الأفكار للواقع.",
    lead: "أنظمة حقيقية بنيناها، معروضة بإذن أصحابها.",
    visit: "زيارة الموقع",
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
  const rootRef = useRef(null);
  const reducedMotion = useReducedMotion();

  usePageMeta({ title: `${copy.kicker} — Datom`, description: copy.lead });

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.utils.toArray(".work-scene").forEach((scene) => {
        const media = scene.querySelector(".work-scene__media img");
        const copyEl = scene.querySelector(".work-scene__copy");

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (copyEl) {
          gsap.fromTo(
            copyEl,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: scene, start: "top 60%", once: true },
            }
          );
        }
      });

      gsap.fromTo(
        ".work-cine__intro > *",
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" }
      );
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div ref={rootRef} className="work-cine">
      <header className="work-cine__intro site-wrap">
        <span className="work-cine__kicker font-mono">{copy.kicker}</span>
        <h1 className="work-cine__title font-display">{copy.title}</h1>
        <p className="work-cine__lead">{copy.lead}</p>
      </header>

      <div className="work-cine__scenes">
        {PORTFOLIO.map((project, index) => (
          <article
            className={`work-scene ${index % 2 === 1 ? "work-scene--flip" : ""}`}
            key={project.id}
          >
            <div className="work-scene__media">
              <img
                src={project.image}
                alt=""
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
            <div className="work-scene__veil" aria-hidden="true" />

            <div className="work-scene__copy">
              <div className="work-scene__meta font-mono">
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(PORTFOLIO.length).padStart(2, "0")}
                </span>
                <span>{t(project.tagKey)}</span>
              </div>
              <h2 className="work-scene__title font-display">{project.title}</h2>
              <p className="work-scene__body">{t(project.descKey)}</p>
              <a
                className="work-scene__link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.visit} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="work-cine__closing site-wrap">
        <h2 className="font-display">{copy.closing.title}</h2>
        <p>{copy.closing.body}</p>
        <Link to={copy.closing.href} className="work-cine__cta">
          {copy.closing.cta} <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}

export default Work;
