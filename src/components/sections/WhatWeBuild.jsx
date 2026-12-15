import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import './WhatWeBuild.css';

const PANELS_DATA = [
  {
    id: 'websites',
    titleKey: 'b1_h',
    descKey: 'b1_p',
    tags: {
      en: [
        'Landing Architectures',
        'E-Commerce Flagships',
        'Sub-Second Edge Delivery',
        'Arabic-First Responsive',
      ],
      ar: ['صفحات هبوط متطورة', 'متاجر إلكترونية', 'سرعة تحميل فائقة', 'تصميم عربي متكامل'],
    },
  },
  {
    id: 'systems',
    titleKey: 'b2_h',
    descKey: 'b2_p',
    tags: {
      en: [
        'Client Pipelines',
        'Custom Booking Engines',
        'Automated Dispatch',
        'Relational Database Logic',
      ],
      ar: ['إدارة مراحل العملاء', 'أنظمة حجز ذكية', 'توزيع مهام التشغيل', 'قواعد بيانات محكمة'],
    },
  },
  {
    id: 'ai',
    titleKey: 'b4_h',
    descKey: 'b4_p',
    tags: {
      en: [
        'Autonomous Workflow Agents',
        'Data Pipeline Sync',
        'Third-Party API Integration',
        'Intelligent Document Parsing',
      ],
      ar: [
        'وكلاء أتمتة العمليات',
        'مزامنة تدفقات البيانات',
        'ربط واجهات API',
        'معالجة ذكية للمستندات',
      ],
    },
  },
  {
    id: 'support',
    titleKey: 'b3_h',
    descKey: 'b3_p',
    tags: {
      en: [
        'Dedicated Engineering Pod',
        'Uptime & Security Support',
        'Bi-Weekly Feature Sprints',
        'Direct WhatsApp Channel',
      ],
      ar: [
        'فريق مهندسين مخصص',
        'ضمان حماية واستقرار',
        'تطوير مستمر كل أسبوعين',
        'قناة واتساب مباشرة',
      ],
    },
  },
];

export function WhatWeBuild() {
  const { t, dir, lang } = useLanguage();
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const cards = cardRefs.current.filter(Boolean);
      gsap.fromTo(
        cards,
        { opacity: 0.5, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="what-we-build"
      className="build-section"
      dir={dir}
      aria-labelledby="build-title"
      tabIndex={-1}
    >
      <div className="site-wrap">
        <div className="build-section__header">
          <h2 id="build-title" className="build-section__title font-display">
            <BlurInText text={t('build_h')} duration={0.6} stagger={0.05} />
          </h2>
          <p className="build-section__sub font-body">{t('build_sub')}</p>
        </div>

        <div className="build-cards-stack">
          {PANELS_DATA.map((panel, idx) => (
            <article
              key={panel.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="build-card"
            >
              <div className="build-card__body">
                <h3 className="build-card__title font-display">{t(panel.titleKey)}</h3>
                <p className="build-card__desc font-body">{t(panel.descKey)}</p>

                <div className="build-card__tags">
                  {panel.tags[lang].map((tag, tagIdx) => (
                    <span key={tagIdx} className="build-card__tag font-mono">
                      <span className="tag-dot" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a href="#contact" className="build-card__action font-mono">
                <span>{t('cta_start')}</span>
                <span className="action-arrow">{dir === 'rtl' ? '←' : '→'}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
