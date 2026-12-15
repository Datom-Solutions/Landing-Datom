import { useLanguage } from '../../hooks/useLanguage';
import { BlurInText } from '../ui/BlurInText';
import './Solutions.css';

const SOLUTIONS = [
  {
    fromKey: 'sol_p1_from',
    toKey: 'sol_p1_to',
    frictionTag: 'DISJOINTED / MANUAL',
    flowTag: 'AUTOMATED ERP',
    stat: 'ONE OPERATIONS HUB',
  },
  {
    fromKey: 'sol_p2_from',
    toKey: 'sol_p2_to',
    frictionTag: 'SLOW / GENERIC',
    flowTag: 'FAST, MOBILE-FIRST',
    stat: 'MOBILE-FIRST DESIGN',
  },
  {
    fromKey: 'sol_p3_from',
    toKey: 'sol_p3_to',
    frictionTag: 'VENDOR LOCK-IN',
    flowTag: 'FULL CONTROL',
    stat: 'YOU OWN THE CODE',
  },
  {
    fromKey: 'sol_p4_from',
    toKey: 'sol_p4_to',
    frictionTag: 'SCATTERED METRICS',
    flowTag: 'UNIFIED TRUTH',
    stat: 'REAL-TIME SYNC',
  },
];

export function Solutions() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  // Scroll entrances are handled by the CSS data-reveal system.

  return (
    <section
      id="solutions"
      className="section section--light solutions"
      aria-labelledby="solutions-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono" data-reveal="fade">
              {t('sol_eyebrow')}
            </span>
            <h2 id="solutions-title" className="section-title">
              <BlurInText text={t('sol_h')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro" data-reveal style={{ '--reveal-delay': '120ms' }}>
            {t('sol_sub')}
          </p>
        </div>

        {/* ── High-Contrast Transformation Grid ── */}
        <div className="solutions__grid">
          {SOLUTIONS.map((solution, index) => (
            <article
              key={solution.fromKey}
              className="solution-card"
              data-reveal
              style={{ '--reveal-delay': `${index * 120}ms` }}
            >
              <div className="solution-card__index-col">
                <span className="solution-card__index font-mono">0{index + 1}</span>
              </div>

              {/* The Friction State */}
              <div className="solution-card__side solution-card__side--friction">
                <div className="solution-card__badge-row">
                  <span className="solution-card__badge solution-card__badge--friction font-mono">
                    <span className="solution-card__dot solution-card__dot--red" />
                    {isAr ? 'الوضع التقليدي' : solution.frictionTag}
                  </span>
                </div>
                <h3 className="solution-card__text solution-card__text--friction font-display">
                  {t(solution.fromKey)}
                </h3>
              </div>

              {/* The Transformation Bridge */}
              <div className="solution-card__bridge" aria-hidden="true">
                <span className="solution-card__arrow" />
              </div>

              {/* The Sovereign Flow State */}
              <div className="solution-card__side solution-card__side--flow">
                <div className="solution-card__badge-row">
                  <span className="solution-card__badge solution-card__badge--flow font-mono">
                    <span className="solution-card__dot solution-card__dot--green" />
                    {isAr ? 'مع داتوم' : solution.flowTag}
                  </span>
                  <span className="solution-card__stat font-mono">{solution.stat}</span>
                </div>
                <h4 className="solution-card__text solution-card__text--flow font-display">
                  {t(solution.toKey)}
                </h4>
              </div>
            </article>
          ))}

          <div className="section-cta" data-reveal>
            <p>{t('sol_cta')}</p>
            <a className="btn btn--primary" href="#contact">
              <span>{t('cta_start')}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
