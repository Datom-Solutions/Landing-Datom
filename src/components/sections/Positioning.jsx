import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import './Positioning.css';

/* ─────────────────────────────────────────────────────────────
   Architectural Visual Micro-Components for Positioning
   Reinforces engineering discipline & sovereign systems
   ───────────────────────────────────────────────────────────── */

function ArchitectureVisual() {
  return (
    <div className="pos-visual pos-visual--arch" aria-hidden="true">
      <div className="pos-arch__code font-mono">
        <div className="pos-arch__line">
          <span className="pos-arch__kw">type</span>{' '}
          <span className="pos-arch__type">SovereignCore</span> = &#123;
        </div>
        <div className="pos-arch__line pos-arch__line--indent">
          <span className="pos-arch__prop">dataModel</span>:{' '}
          <span className="pos-arch__str">"Postgres + Timescale"</span>;
        </div>
        <div className="pos-arch__line pos-arch__line--indent">
          <span className="pos-arch__prop">edgeDelivery</span>:{' '}
          <span className="pos-arch__str">"Global Sub-50ms"</span>;
        </div>
        <div className="pos-arch__line pos-arch__line--indent">
          <span className="pos-arch__prop">vendorLockIn</span>:{' '}
          <span className="pos-arch__val">false</span>;
        </div>
        <div className="pos-arch__line">&#125;;</div>
      </div>
      <div className="pos-arch__flow">
        <div className="pos-arch__node">DB</div>
        <span className="pos-arch__arrow">→</span>
        <div className="pos-arch__node">API</div>
        <span className="pos-arch__arrow">→</span>
        <div className="pos-arch__node pos-arch__node--active">EDGE</div>
      </div>
    </div>
  );
}

function PreviewVisual({ isAr }) {
  return (
    <div className="pos-visual pos-visual--preview" aria-hidden="true">
      <div className="pos-prev__wireframe">
        <div className="pos-prev__bar">
          <span className="pos-prev__tag font-mono">
            {isAr ? 'معاينة تصميم مخصصة' : 'BESPOKE UI PREVIEW'}
          </span>
          <span className="pos-prev__free font-mono">
            {isAr ? 'قبل أي التزام' : 'BEFORE COMMITMENT'}
          </span>
        </div>
        <div className="pos-prev__canvas">
          <div className="pos-prev__block pos-prev__block--h" />
          <div className="pos-prev__row">
            <div className="pos-prev__block pos-prev__block--card" />
            <div className="pos-prev__block pos-prev__block--card" />
          </div>
          <div className="pos-prev__block pos-prev__block--btn" />
        </div>
      </div>
    </div>
  );
}

function DirectAccessVisual({ isAr }) {
  return (
    <div className="pos-visual pos-visual--access" aria-hidden="true">
      <div className="pos-acc__terminal font-mono">
        <div className="pos-acc__row">
          <span className="pos-acc__label">{isAr ? 'المسار الهندسي:' : 'CORE PIPELINE:'}</span>
          <span className="pos-acc__val">
            {isAr ? 'مباشر مع المؤسسين' : 'Founders & Lead Engineers'}
          </span>
        </div>
        <div className="pos-acc__row">
          <span className="pos-acc__label">{isAr ? 'وسطاء المبيعات:' : 'SALES MIDDLEMEN:'}</span>
          <span className="pos-acc__zero">0 (NONE)</span>
        </div>
        <div className="pos-acc__status">
          <span className="pos-acc__dot" />
          <span>
            {isAr
              ? 'تواصل مباشر عبر واتساب واجتماعات عمل'
              : 'Direct WhatsApp & Architecture Sessions'}
          </span>
        </div>
      </div>
    </div>
  );
}

function SecurityVisual({ isAr }) {
  const checks = isAr
    ? ['صلاحيات محدودة', 'نشر مراقَب', 'تحديثات مختبرة']
    : ['Least-privilege access', 'Monitored releases', 'Tested deployments'];
  return (
    <div className="pos-visual pos-visual--security" aria-hidden="true">
      <div className="pos-sec">
        <div className="pos-sec__head font-mono">
          <span className="pos-sec__dot" />
          <span>{isAr ? 'حالة النظام' : 'SYSTEM STATUS'}</span>
          <span className="pos-sec__state">{isAr ? 'محمي' : 'PROTECTED'}</span>
        </div>
        <ul className="pos-sec__list">
          {checks.map((item) => (
            <li key={item} className="pos-sec__item">
              <span className="pos-sec__check font-mono">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Positioning() {
  const { t, lang } = useLanguage();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isAr = lang === 'ar';

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head & Statement Reveal ──
      const headTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.positioning .section-head',
          start: 'top 85%',
          once: true,
        },
      });

      headTl
        .fromTo(
          '.positioning .section-intro',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, ease: ANIMATION_TOKENS.easings.smooth },
        )
        .fromTo(
          '.positioning__statement',
          { opacity: 0, y: 30, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: ANIMATION_TOKENS.easings.precision },
          '-=0.3',
        );

      // ── Methodology Pillar Cards Sequential Entrance ──
      const cards = gsap.utils.toArray('.positioning-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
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
      id="approach"
      className="section section--light positioning"
      aria-labelledby="positioning-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono">{t('pos_v2_eyebrow')}</span>
            <h2 id="positioning-title" className="section-title">
              <BlurInText text={t('why_h')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro">{t('pos_sub')}</p>
        </div>

        {/* Editorial Big Statement */}
        <div className="positioning__statement">
          <span className="positioning__quote font-display">“</span>
          <p className="font-display">{t('pos_h')}</p>
        </div>

        {/* Asymmetric 2x2 Architectural Grid with Visuals */}
        <div ref={gridRef} className="positioning__grid">
          {/* Pillar 01 */}
          <article className="positioning-card">
            <div className="positioning-card__head">
              <span className="positioning-card__number font-mono">01</span>
              <span className="positioning-card__pill font-mono">ARCHITECTURE</span>
            </div>
            <div className="positioning-card__body">
              <h3 className="font-display">{t('pos_f1_t')}</h3>
              <p>{t('pos_f1_d')}</p>
            </div>
            <div className="positioning-card__visual">
              <ArchitectureVisual />
            </div>
          </article>

          {/* Pillar 02 */}
          <article className="positioning-card">
            <div className="positioning-card__head">
              <span className="positioning-card__number font-mono">02</span>
              <span className="positioning-card__pill font-mono">TRANSPARENCY</span>
            </div>
            <div className="positioning-card__body">
              <h3 className="font-display">{t('pos_f3_t')}</h3>
              <p>{t('pos_f3_d')}</p>
            </div>
            <div className="positioning-card__visual">
              <PreviewVisual isAr={isAr} />
            </div>
          </article>

          {/* Pillar 03 */}
          <article className="positioning-card">
            <div className="positioning-card__head">
              <span className="positioning-card__number font-mono">03</span>
              <span className="positioning-card__pill font-mono">ENGINEERING</span>
            </div>
            <div className="positioning-card__body">
              <h3 className="font-display">{t('pos_f4_t')}</h3>
              <p>{t('pos_f4_d')}</p>
            </div>
            <div className="positioning-card__visual">
              <DirectAccessVisual isAr={isAr} />
            </div>
          </article>

          {/* Pillar 04 */}
          <article className="positioning-card">
            <div className="positioning-card__head">
              <span className="positioning-card__number font-mono">04</span>
              <span className="positioning-card__pill font-mono">RELIABILITY</span>
            </div>
            <div className="positioning-card__body">
              <h3 className="font-display">{t('pos_f2_t')}</h3>
              <p>{t('pos_f2_d')}</p>
            </div>
            <div className="positioning-card__visual">
              <SecurityVisual isAr={isAr} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
