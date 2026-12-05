import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import './Capabilities.css';

/* ─────────────────────────────────────────────────────────────
   Besposke HTML/CSS Interface Mockup Sub-Components
   Pure CSS/HTML, high performance, zero external image latency,
   fully accessible with aria-hidden="true".
   ───────────────────────────────────────────────────────────── */

function ErpCrmMockup() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <div className="cap-mockup cap-mockup--erp" aria-hidden="true">
      {/* Top Bar */}
      <div className="cap-mockup__bar">
        <div className="cap-mockup__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <div className="cap-mockup__title-bar font-mono">
          <span>erp.datom.network/dispatch</span>
        </div>
        <div className="cap-mockup__badge font-mono">
          <span className="pulse-dot" />
          <span>{isAr ? 'نظام تشغيل حي' : 'LIVE OPS'}</span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="cap-erp__metrics">
        <div className="cap-erp__metric">
          <span className="cap-erp__metric-label font-mono">
            {isAr ? 'الطلبات النشطة' : 'ACTIVE ORDERS'}
          </span>
          <span className="cap-erp__metric-val font-display">1,482</span>
          <span className="cap-erp__metric-trend font-mono">↑ +14.2%</span>
        </div>
        <div className="cap-erp__metric">
          <span className="cap-erp__metric-label font-mono">
            {isAr ? 'وقت الاستجابة' : 'DISPATCH LATENCY'}
          </span>
          <span className="cap-erp__metric-val font-display">1.8s</span>
          <span className="cap-erp__metric-trend font-mono">⚡ 99.9%</span>
        </div>
        <div className="cap-erp__metric cap-erp__metric--hide-mobile">
          <span className="cap-erp__metric-label font-mono">
            {isAr ? 'حالة الأسطول' : 'FLEET STATUS'}
          </span>
          <span className="cap-erp__metric-val font-display">98.4%</span>
          <span className="cap-erp__metric-tag font-mono">{isAr ? 'يعمل بكفاءة' : 'OPTIMAL'}</span>
        </div>
      </div>

      {/* Operational Table */}
      <div className="cap-erp__table-wrap">
        <div className="cap-erp__table-header font-mono">
          <span>{isAr ? 'المعرّف' : 'REF ID'}</span>
          <span>{isAr ? 'العميل / الوجهة' : 'CLIENT / ROUTE'}</span>
          <span>{isAr ? 'الحالة' : 'STATUS'}</span>
          <span>{isAr ? 'التوقيت' : 'TIME'}</span>
        </div>
        <div className="cap-erp__table-rows">
          <div className="cap-erp__table-row font-mono">
            <span className="cap-erp__ref">#DX-802</span>
            <span className="cap-erp__dest">
              {isAr ? 'الإسكندرية — شاحنة 04' : 'Alex Fleet · Unit 04'}
            </span>
            <span className="cap-erp__status cap-erp__status--success">
              {isAr ? 'مكتمل' : 'DISPATCHED'}
            </span>
            <span className="cap-erp__time">14:02:11</span>
          </div>
          <div className="cap-erp__table-row font-mono">
            <span className="cap-erp__ref">#DX-803</span>
            <span className="cap-erp__dest">
              {isAr ? 'القاهرة — مركز لوجستي' : 'Cairo Hub · Routing'}
            </span>
            <span className="cap-erp__status cap-erp__status--active">
              {isAr ? 'جاري التجهيز' : 'PROCESSING'}
            </span>
            <span className="cap-erp__time">14:02:45</span>
          </div>
          <div className="cap-erp__table-row font-mono">
            <span className="cap-erp__ref">#DX-804</span>
            <span className="cap-erp__dest">
              {isAr ? 'الساحل — حجز سريع' : 'Coastline · Express'}
            </span>
            <span className="cap-erp__status cap-erp__status--queued">
              {isAr ? 'في الانتظار' : 'QUEUED'}
            </span>
            <span className="cap-erp__time">14:03:02</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebMobileMockup() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <div className="cap-mockup cap-mockup--dual" aria-hidden="true">
      {/* Desktop Browser Mockup */}
      <div className="cap-dual__desktop">
        <div className="cap-mockup__bar">
          <div className="cap-mockup__dots">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
          </div>
          <div className="cap-mockup__title-bar font-mono">
            <span>app.standard.eg</span>
          </div>
        </div>
        <div className="cap-dual__desktop-body">
          <div className="cap-dual__nav">
            <div className="cap-dual__logo-mock" />
            <div className="cap-dual__nav-links">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="cap-dual__hero-mock">
            <div className="cap-dual__heading-line" />
            <div className="cap-dual__sub-line" />
            <div className="cap-dual__cta-mock">
              <span>{isAr ? 'طلب فوري' : 'Configure Quote'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Phone Mockup */}
      <div className="cap-dual__mobile">
        <div className="cap-mobile__notch">
          <span className="cap-mobile__speaker" />
          <span className="cap-mobile__lens" />
        </div>
        <div className="cap-mobile__screen">
          <div className="cap-mobile__header">
            <span className="cap-mobile__time font-mono">09:41</span>
            <span className="cap-mobile__battery font-mono">100%</span>
          </div>
          <div className="cap-mobile__card">
            <span className="cap-mobile__badge font-mono">
              {isAr ? 'تطبيق مخصص' : 'BESPOKE APP'}
            </span>
            <h5 className="font-display">{isAr ? 'تجربة مستخدم فورية' : 'Sub-second UX'}</h5>
            <div className="cap-mobile__bar-fill">
              <span style={{ width: '88%' }} />
            </div>
          </div>
          <div className="cap-mobile__tabbar">
            <span className="active" />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommerceMockup() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <div className="cap-mockup cap-mockup--ecom" aria-hidden="true">
      <div className="cap-mockup__bar">
        <div className="cap-mockup__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="cap-mockup__title-bar font-mono">store.varna.com/cart</span>
        <span className="cap-ecom__badge font-mono">0.32s SPEED</span>
      </div>

      <div className="cap-ecom__content">
        <div className="cap-ecom__product-card">
          <div className="cap-ecom__product-img">
            <div className="cap-ecom__shoe-silhouette" />
            <span className="cap-ecom__tag font-mono">{isAr ? 'جديد' : 'FLAGSHIP'}</span>
          </div>
          <div className="cap-ecom__product-info">
            <span className="cap-ecom__cat font-mono">
              {isAr ? 'أحذية حصرية' : 'PREMIUM FOOTWEAR'}
            </span>
            <h5 className="font-display">
              {isAr ? 'فارنا كوتور — أسود إيطالي' : 'Varna Noir Edition'}
            </h5>
            <div className="cap-ecom__pricing font-mono">
              <span className="cap-ecom__price">EGP 2,450</span>
              <span className="cap-ecom__stock">● {isAr ? 'متوفر للشحن' : 'In Stock'}</span>
            </div>
          </div>
        </div>

        <div className="cap-ecom__checkout-panel font-mono">
          <div className="cap-ecom__summary-line">
            <span>{isAr ? 'بوابة الدفع' : 'GATEWAY'}</span>
            <span className="cap-ecom__highlight">INSTAPAY / CARD</span>
          </div>
          <div className="cap-ecom__summary-line">
            <span>{isAr ? 'معدل التحويل' : 'CONVERSION RATE'}</span>
            <span className="cap-ecom__highlight">4.8% (HIGH)</span>
          </div>
          <button type="button" tabIndex={-1} className="cap-ecom__btn">
            {isAr ? 'إتمام الشراء السريع ↗' : 'Instant Checkout ↗'}
          </button>
        </div>
      </div>
    </div>
  );
}

function AiAutomationMockup() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <div className="cap-mockup cap-mockup--ai" aria-hidden="true">
      <div className="cap-mockup__bar">
        <div className="cap-mockup__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="cap-mockup__title-bar font-mono">agent.datom.ai/pipeline</span>
        <span className="cap-ai__status font-mono">
          <span className="pulse-dot pulse-dot--sky" />
          {isAr ? 'المحرك نشط' : 'PIPELINE RUNNING'}
        </span>
      </div>

      <div className="cap-ai__chat">
        {/* User prompt */}
        <div className="cap-ai__bubble cap-ai__bubble--user">
          <span className="cap-ai__bubble-author font-mono">{isAr ? 'العميل' : 'CLIENT'}</span>
          <p>
            {isAr
              ? 'عايز أحجز ميعاد استشارة يوم التلات الساعة ٤ العصر.'
              : 'Book an alignment meeting for Tuesday at 4:00 PM.'}
          </p>
        </div>

        {/* AI Action */}
        <div className="cap-ai__bubble cap-ai__bubble--agent">
          <div className="cap-ai__bubble-head">
            <span className="cap-ai__bubble-author font-mono">
              {isAr ? 'وكيل داتوم الذكي' : 'DATOM AI AGENT'}
            </span>
            <span className="cap-ai__latency font-mono">140ms</span>
          </div>
          <p>
            {isAr
              ? 'تم التحقق من المواعيد المتاحة وتأكيد الحجز. تم إرسال رسالة واتساب للعميل وتحديث جدول المهام في الـ CRM تلقائياً.'
              : 'Slot confirmed. Calendar synchronized, WhatsApp confirmation dispatched, and CRM record updated.'}
          </p>
        </div>

        {/* Automation Event Chain */}
        <div className="cap-ai__event-chain font-mono">
          <div className="cap-ai__event">
            <span className="cap-ai__event-icon">✓</span>
            <span>
              {isAr ? 'ربط الـ Webhook مع قاعدة البيانات' : 'Webhook Trigger -> Postgres Sync'}
            </span>
          </div>
          <div className="cap-ai__event">
            <span className="cap-ai__event-icon">✓</span>
            <span>
              {isAr
                ? 'إرسال إشعار WhatsApp عبر API'
                : 'WhatsApp Cloud API Notification (Delivered)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudApiMockup() {
  return (
    <div className="cap-mockup cap-mockup--cloud" aria-hidden="true">
      <div className="cap-mockup__bar">
        <div className="cap-mockup__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="cap-mockup__title-bar font-mono">edge.infrastructure.log</span>
        <span className="cap-cloud__latency-pill font-mono">18ms AVG</span>
      </div>

      <div className="cap-cloud__body font-mono">
        <div className="cap-cloud__json">
          <span className="cap-cloud__key">"region_edge"</span>:{' '}
          <span className="cap-cloud__val">"EG-ALEX-01"</span>,<br />
          <span className="cap-cloud__key">"cdn_delivery"</span>:{' '}
          <span className="cap-cloud__val">"Cloudflare Workers"</span>,<br />
          <span className="cap-cloud__key">"ssl_transport"</span>:{' '}
          <span className="cap-cloud__val">"TLS 1.3 / ChaCha20"</span>,<br />
          <span className="cap-cloud__key">"cache_hit_ratio"</span>:{' '}
          <span className="cap-cloud__num">0.968</span>,<br />
          <span className="cap-cloud__key">"sovereignty"</span>:{' '}
          <span className="cap-cloud__bool">true</span>
        </div>

        <div className="cap-cloud__nodes">
          <div className="cap-cloud__node">
            <span className="pulse-dot pulse-dot--green" />
            <span>ALEXANDRIA</span>
            <span className="cap-cloud__ms">12ms</span>
          </div>
          <div className="cap-cloud__node">
            <span className="pulse-dot pulse-dot--green" />
            <span>CAIRO</span>
            <span className="cap-cloud__ms">18ms</span>
          </div>
          <div className="cap-cloud__node">
            <span className="pulse-dot pulse-dot--green" />
            <span>FRANKFURT</span>
            <span className="cap-cloud__ms">46ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContinuousEngineeringMockup() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <div className="cap-mockup cap-mockup--sla" aria-hidden="true">
      <div className="cap-mockup__bar">
        <div className="cap-mockup__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="cap-mockup__title-bar font-mono">sla.monitoring.datom</span>
        <span className="cap-sla__uptime-badge font-mono">99.98% SLA</span>
      </div>

      <div className="cap-sla__body">
        <div className="cap-sla__uptime-row">
          <div className="cap-sla__uptime-header font-mono">
            <span>{isAr ? 'استقرار النظام خلال ٩٠ يوماً' : '90-Day Continuous Health'}</span>
            <span className="cap-sla__uptime-num">100% OPERATIONAL</span>
          </div>
          {/* Uptime bars grid */}
          <div className="cap-sla__bars" aria-hidden="true">
            {Array.from({ length: 32 }).map((_, i) => (
              <span key={i} className="cap-sla__bar" />
            ))}
          </div>
        </div>

        <div className="cap-sla__cards">
          <div className="cap-sla__card">
            <span className="cap-sla__card-label font-mono">
              {isAr ? 'فريق الهندسة المباشر' : 'DIRECT ACCESS'}
            </span>
            <p className="font-display">{isAr ? 'مهندسون بدون وسطاء' : 'Engineers on Call'}</p>
            <span className="cap-sla__card-sub font-mono">
              {isAr ? 'قناة تواصل خاصة' : 'Priority Slack / WhatsApp'}
            </span>
          </div>
          <div className="cap-sla__card">
            <span className="cap-sla__card-label font-mono">
              {isAr ? 'تحديثات الأمان' : 'PATCH FREQUENCY'}
            </span>
            <p className="font-display">
              {isAr ? 'ترقيات استباقية' : 'Continuous'} <span className="cap-sla__check">✓</span>
            </p>
            <span className="cap-sla__card-sub font-mono">
              {isAr ? 'حماية مستمرة' : 'Zero-Day Hardened'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main Capabilities Section Component
   ───────────────────────────────────────────────────────────── */

export function Capabilities() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Section Header Reveal ──
      gsap.fromTo(
        '.capabilities .section-intro',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: '.capabilities .section-head',
            start: 'top 85%',
            once: true,
          },
        },
      );

      // ── Asymmetric Showcase Cards Staggered Entrance ──
      const cards = gsap.utils.toArray('.cap-feature');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 45, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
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
      id="capabilities"
      className="section section--dark capabilities"
      aria-labelledby="capabilities-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono">{t('cap_eyebrow')}</span>
            <h2 id="capabilities-title" className="section-title">
              <BlurInText text={t('cap_h')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro">{t('cap_sub')}</p>
        </div>

        {/* ── EventBeds-Inspired Asymmetric Bento Feature Showcase ── */}
        <div ref={gridRef} className="capabilities__showcase">
          {/* Card 1: Enterprise Business Systems (Heroic Wide Card) */}
          <article className="cap-feature cap-feature--wide cap-feature--erp">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">01</span>
                <span className="cap-feature__pill font-mono">ERP · CRM · DISPATCH</span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap4_t')}</h3>
              <p className="cap-feature__desc">{t('cap4_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <ErpCrmMockup />
            </div>
          </article>

          {/* Card 2: Custom Web & Mobile Platforms */}
          <article className="cap-feature cap-feature--half cap-feature--software">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">02</span>
                <span className="cap-feature__pill font-mono">WEB · MOBILE · APIS</span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap1_t')}</h3>
              <p className="cap-feature__desc">{t('cap1_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <WebMobileMockup />
            </div>
          </article>

          {/* Card 3: Digital Products & E-Commerce */}
          <article className="cap-feature cap-feature--half cap-feature--products">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">03</span>
                <span className="cap-feature__pill font-mono">SAAS · COMMERCE · UX</span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap2_t')}</h3>
              <p className="cap-feature__desc">{t('cap2_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <EcommerceMockup />
            </div>
          </article>

          {/* Card 4: AI Solutions & Automation */}
          <article className="cap-feature cap-feature--half cap-feature--ai">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">04</span>
                <span className="cap-feature__pill font-mono">AI · AGENTS · WORKFLOWS</span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap3_t')}</h3>
              <p className="cap-feature__desc">{t('cap3_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <AiAutomationMockup />
            </div>
          </article>

          {/* Card 5: Cloud Architecture & High-Scale Infrastructure */}
          <article className="cap-feature cap-feature--half cap-feature--cloud">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">05</span>
                <span className="cap-feature__pill font-mono">CLOUD · EDGE · SOVEREIGNTY</span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap5_t')}</h3>
              <p className="cap-feature__desc">{t('cap5_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <CloudApiMockup />
            </div>
          </article>

          {/* Card 6: Continuous Engineering & Dedicated SLAs (Full Width Anchoring) */}
          <article className="cap-feature cap-feature--wide cap-feature--sla">
            <div className="cap-feature__meta">
              <div className="cap-feature__tag-row">
                <span className="cap-feature__num font-mono">06</span>
                <span className="cap-feature__pill font-mono">
                  MONITORING · SECURITY · PARTNERSHIP
                </span>
              </div>
              <h3 className="cap-feature__title font-display">{t('cap6_t')}</h3>
              <p className="cap-feature__desc">{t('cap6_p')}</p>
            </div>
            <div className="cap-feature__canvas">
              <ContinuousEngineeringMockup />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
