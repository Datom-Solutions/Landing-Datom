# DATOM --- Website Design System

**Version:** 1.0\
**Source:** `Datom _ Web & Software Studio.html`\
**Purpose:** A production-ready visual, interaction, content,
accessibility, and motion specification for the Datom marketing website.

------------------------------------------------------------------------

## 1. Product and brand foundation

### Brand positioning

Datom is a web and software studio based in Alexandria, Egypt. It builds
business websites, online stores, and custom business systems, with
optional post-launch maintenance.

### Core promise

**"See your website before you pay anything."**

The site should make this promise tangible: visitors can enter a
business name, choose a business category, and immediately see a small
illustrative website preview. The experience should communicate
transparency, practical capability, and low-friction collaboration.

### Brand character

-   **Confident, not loud:** communicate competence without exaggerated
    claims.
-   **Technical, not cold:** use precise structure and restrained
    technical details, balanced by clear human language.
-   **Transparent:** show process, scope, pricing principles, and what
    happens after launch.
-   **Approachable:** make the first contact feel easy and low-risk.
-   **Locally grounded, remotely capable:** Alexandria identity should
    be present without limiting the business to local clients.

### Design concept

Retain the source design's **harbour-blue spec-sheet** concept: - A
calm, pale technical canvas. - Strong typographic hierarchy. - Thin
ruled dividers and deliberate grid structure. - One dominant interactive
visual: the live business-site sketch in the hero. - Restrained use of
the blue accent. - No generic startup gradients, glassmorphism,
decorative blobs, or excessive shadows.

The visual system should feel like a carefully engineered studio
document brought to life as a polished digital experience.

------------------------------------------------------------------------

## 2. Experience goals and success criteria

1.  A first-time visitor understands what Datom builds and the
    preview-first offer within the first screen.
2.  The visitor can test the hero preview without needing an account or
    submitting data.
3.  The visitor can inspect credible work and understand what each
    project demonstrates.
4.  The visitor understands the six-step delivery process and the two
    post-launch engagement options.
5.  The visitor can identify the people behind the work.
6.  The visitor can start a WhatsApp conversation with a correctly
    prefilled message and remains in control of sending it.
7.  Arabic and English feel equally intentional, with correct
    directionality and no layout regressions.
8.  The experience remains fast, readable, keyboard accessible, and
    usable with reduced motion.

------------------------------------------------------------------------

## 3. Information architecture

Preserve the existing content model and section intent:

1.  **Sticky header**
    -   Datom wordmark
    -   Work, Process, Team, Contact navigation
    -   Language toggle
    -   WhatsApp primary action
2.  **Hero**
    -   Alexandria / studio eyebrow
    -   Preview-first headline
    -   Short explanatory paragraph
    -   Primary contact CTA and secondary work CTA
    -   Interactive business preview builder
3.  **What we build**
    -   Business websites
    -   Business systems
    -   Support after launch
4.  **Selected work**
    -   Standard Catering
    -   Hagar CRM
    -   Real project imagery or clearly marked placeholders; never
        fabricate screenshots, outcomes, metrics, or client claims.
5.  **Process**
    -   Short call
    -   Book a meeting
    -   Build preview
    -   Present preview
    -   Agree in writing
    -   Launch
6.  **After launch**
    -   Build and hand over
    -   Build and stay
    -   Written scope and price note
7.  **Team**
    -   Baraa Hesham --- CEO & Business Lead
    -   Mahmoud Awaad --- CTO
    -   Mohab Raafat --- Senior Developer & Front-End Designer
    -   Mohamed Ayman --- Full-Stack Developer
8.  **Contact**
    -   Business name
    -   Requirement selector
    -   Optional note
    -   Live message preview
    -   Explicit WhatsApp handoff
    -   Contact details and social links
9.  **Footer**
    -   Copyright
    -   Short positioning line

Do not remove, silently rewrite, or invent business facts. Existing
content can be reorganized visually, but preserve its meaning and all
working destinations.

------------------------------------------------------------------------

## 4. Design principles

### 4.1 Hierarchy before decoration

Every section needs one clear heading, a concise supporting message
where the source provides one, and a visually obvious next action where
appropriate.

### 4.2 One focal point at a time

The hero preview is the primary visual feature. Other sections should
use layout, typography, borders, and spacing---not competing visual
effects.

### 4.3 Use real evidence

Project cards must distinguish real assets from placeholders. Do not
present draft labels or sample data as completed portfolio imagery.

### 4.4 Functional clarity

Interactive controls must look interactive, expose their state, and
provide visible feedback. Avoid controls that are merely decorative.

### 4.5 Consistency across languages

The Arabic version is a first-class layout, not a mirrored afterthought.
Support `dir="rtl"` and `dir="ltr"` at the document level and use
logical CSS properties.

### 4.6 Responsive by design

Build fluid layouts that adapt to content and viewport width. Do not
simply shrink desktop components.

------------------------------------------------------------------------

## 5. Design tokens

Use CSS custom properties as the single source of truth. The values
below establish the intended visual direction; refine only when
implementation testing demonstrates a concrete need.

### 5.1 Colour --- light theme

  Token                         Value Usage
  ----------------------- ----------- ----------------------------------
  `--color-canvas`          `#F2F5F4` Main page background
  `--color-surface`         `#FFFFFF` Cards, forms, preview surfaces
  `--color-ink`             `#0D1B2A` Primary text and strong rules
  `--color-muted`           `#52616F` Secondary text
  `--color-line`            `#D5DDE0` Borders and separators
  `--color-accent`          `#1746D1` Primary actions, links, emphasis
  `--color-accent-ink`      `#FFFFFF` Text on accent surfaces
  `--color-accent-soft`     `#E3EAFB` Soft accent backgrounds
  `--color-success`         `#167A55` Success feedback only
  `--color-danger`          `#B42318` Error feedback only
  `--color-focus`           `#1746D1` Keyboard focus indicator

### 5.2 Colour --- dark theme

  Token                         Value Usage
  ----------------------- ----------- ---------------------------
  `--color-canvas`          `#0A131E` Main page background
  `--color-surface`         `#111D2B` Cards and form surfaces
  `--color-ink`             `#E9EEF1` Primary text
  `--color-muted`           `#9AA9B6` Secondary text
  `--color-line`            `#243445` Borders and separators
  `--color-accent`          `#7C9CFF` Primary actions and links
  `--color-accent-ink`      `#06101F` Text on accent surfaces
  `--color-accent-soft`     `#17263F` Soft accent backgrounds

Dark mode must preserve contrast and hierarchy. Do not apply CSS filters
to invert photographs, screenshots, or the live preview. The preview
itself may retain its own intentionally designed light canvas.

### 5.3 Typography

Preferred font stack: - **Display:** `Alexandria`, with
`IBM Plex Sans Arabic` fallback. - **Body/UI:** `IBM Plex Sans`, with
`IBM Plex Sans Arabic` fallback. - **Technical labels:**
`IBM Plex Mono`.

Recommended scale (fluid where appropriate):

  -----------------------------------------------------------------------------------------
  Token                                           Size               Weight Use
  ------------------ --------------------------------- -------------------- ---------------
  `--text-xs`                                  0.75rem             400--500 Metadata,
                                                                            compact labels

  `--text-sm`                                 0.875rem             400--500 Supporting UI

  `--text-base`                        1rem--1.0625rem                  400 Body copy

  `--text-lg`                        1.125rem--1.25rem             400--500 Lead copy

  `--text-xl`                          1.25rem--1.5rem                  600 Card headings

  `--text-2xl`                         1.75rem--2.5rem             700--800 Section
                                                                            headings

  `--text-display`     `clamp(2.5rem, 5.6vw, 4.25rem)`                  800 Hero heading
  -----------------------------------------------------------------------------------------

Typography rules: - Body line-height: 1.55--1.7. - Headings line-height:
1.08--1.2 in LTR; approximately 1.25--1.4 in Arabic as needed. - Keep
paragraph measure around 55--70 characters where possible. - Use
`text-wrap: balance` for large headings. - Avoid overly tight tracking
in Arabic. - Do not use the mono font for long body copy.

### 5.4 Spacing

Use a consistent 4px-based scale:

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120px`

Suggested tokens: - `--space-1: 4px` - `--space-2: 8px` -
`--space-3: 12px` - `--space-4: 16px` - `--space-5: 20px` -
`--space-6: 24px` - `--space-8: 32px` - `--space-10: 40px` -
`--space-12: 48px` - `--space-16: 64px` - `--space-20: 80px` -
`--space-24: 96px`

Section padding: - Desktop: 64--88px block spacing. - Tablet:
52--68px. - Mobile: 44--56px. - Hero: slightly more compact than a
full-screen splash; keep the preview visible early.

### 5.5 Layout and grid

-   `--content-max: 1120px` (may expand to 1200px only if the redesign
    genuinely benefits).
-   `--page-gutter`: 20--24px desktop, 16--20px mobile.
-   Use a 12-column mental grid for desktop composition.
-   Hero: two-column layout, text and interactive preview; approximately
    1.05fr / 0.95fr.
-   Services: three columns on wide screens, two on tablet, one on
    narrow mobile.
-   Portfolio: two columns on desktop, one on mobile.
-   Process: three columns on desktop, two on tablet, one on mobile if
    six steps become cramped.
-   Team: four columns on wide screens, two on tablet/mobile; preserve
    readable card widths.
-   Contact: two columns on desktop, stacked on mobile.
-   Prevent horizontal overflow at every breakpoint.

### 5.6 Shape, borders, and elevation

  Token                    Value Usage
  ------------------- ---------- -----------------------------------
  `--radius-sm`              8px Inputs, compact controls
  `--radius-md`         10--12px Small cards
  `--radius-lg`             14px Main cards and preview
  `--radius-pill`          999px Buttons and chips
  `--border-width`           1px Standard dividers
  `--border-strong`       2--3px Intentional section/card emphasis

Prefer borders and tonal contrast over shadows. If elevation is needed,
use one subtle, consistent shadow token; do not add shadows to every
component.

------------------------------------------------------------------------

## 6. Component specifications

### 6.1 Header and navigation

-   Sticky, compact, and visually quiet.
-   Wordmark remains legible and links to the page top.
-   Desktop navigation uses clear text links and a visible active/hover
    state.
-   On mobile, replace hidden navigation with an accessible menu button
    and a compact menu. Do not leave navigation inaccessible.
-   Language toggle must retain its current function and communicate the
    destination language.
-   WhatsApp CTA remains the primary header action.
-   Header height should not consume excessive mobile viewport space.
-   Anchor navigation must account for sticky-header offset using
    `scroll-margin-top`.

### 6.2 Buttons and links

Variants: - **Primary:** accent background, high-contrast label, pill
shape. - **Secondary/outline:** transparent surface, visible border. -
**Text link:** accent or ink text with clear hover/focus state.

States: - Default, hover, active/pressed, focus-visible, disabled,
loading (only where relevant). - Minimum target size: 44×44 CSS px where
practical. - Do not communicate state using colour alone. - Use
meaningful labels; avoid vague labels such as "Click here".

### 6.3 Hero

-   The headline is the strongest typographic element.
-   Emphasize the preview-first promise using the accent, not an
    oversized decorative effect.
-   Keep supporting copy short and readable.
-   Primary CTA: start a conversation.
-   Secondary CTA: view work.
-   The live preview should be visually dominant but must not overpower
    the headline or obscure the CTA.

### 6.4 Interactive business preview

This is a key differentiator and must remain functional.

Inputs and behaviour: - Business name input, maximum 40 characters. -
Business type options: dental clinic, gym, restaurant, shop. - Selected
type has a programmatically exposed state (`aria-pressed`). - Preview
updates immediately when the business name or category changes. -
Localize all preview copy when language changes. - Do not send or
persist the business name unless explicitly required by existing
functionality. - Keep the preview clearly illustrative; do not imply it
is a completed proposal or a live website. - Ensure long business names
wrap or truncate gracefully without breaking layout. - Provide a visible
keyboard focus state for category buttons.

### 6.5 Service summaries

-   Three clear service categories.
-   Use typographic hierarchy and restrained visual markers.
-   Avoid inventing feature lists, guarantees, or service commitments
    absent from the source.
-   Maintain consistent card alignment and text measure.

### 6.6 Portfolio cards

-   Use real project screenshots only when available and approved.
-   Preserve project names, descriptions, categories, and destinations.
-   For missing imagery, use an honest designed placeholder; do not
    generate fake interface screenshots and present them as client work.
-   Each card should communicate project type, client/project name,
    scope, and a relevant action where a real destination exists.
-   Ensure card heights and actions align without clipping content.

### 6.7 Process steps

-   Preserve all six stages and their order.
-   Use numbered steps with clear progression.
-   Desktop can use a structured grid or timeline; mobile must remain
    linear and easy to scan.
-   Do not add artificial progress indicators suggesting a visitor is
    currently in the process.

### 6.8 Post-launch choices

-   Present the two options as equally legitimate choices.
-   Explain the distinction in plain language.
-   Keep the written scope/price note visually prominent.
-   Do not make one option look like a hidden upsell.

### 6.9 Team cards

-   Preserve names and roles exactly unless the owner supplies
    corrections.
-   Use portraits only if real approved assets are provided.
-   Initials are an acceptable fallback; do not fabricate headshots.
-   Keep role text readable and avoid arbitrary decorative badges.

### 6.10 Contact form and WhatsApp handoff

Fields: - Business name - Requirement selector - Optional note

Behaviour: - Update the message preview as fields change. - Encode the
final message safely for the WhatsApp URL. - Open WhatsApp only after
the visitor activates the CTA. - Make it explicit that the message is
not sent automatically; the visitor reviews and sends it in WhatsApp. -
Preserve the existing WhatsApp destination and contact details. - Add
clear labels, keyboard support, sensible validation, and error
messaging. - Do not introduce a backend submission or claim that form
data is stored. - The preview region should use an appropriate
live-region strategy without announcing every keystroke excessively.

### 6.11 Footer

-   Keep it concise.
-   Preserve copyright and the existing positioning statement.
-   Ensure language and direction remain correct.

------------------------------------------------------------------------

## 7. User stories and acceptance criteria

### Visitor discovery

**As a business owner**, I want to understand what Datom does
immediately, so I can decide whether it is relevant to my business.

Acceptance: - Hero explains websites/business software and the
preview-first offer. - Primary and secondary actions are
distinguishable. - No essential explanation is hidden behind hover or
animation.

### Try the preview

**As a business owner**, I want to enter my business name and choose my
business type, so I can see how a tailored website direction might look.

Acceptance: - Name and category update the preview in real time. - The
selected category is visually and programmatically clear. - The preview
remains illustrative and responsive. - The feature works with keyboard
and touch input.

### Evaluate credibility

**As a potential client**, I want to inspect relevant work, so I can
assess whether Datom can deliver a project like mine.

Acceptance: - Portfolio projects are clearly identified. - Claims and
imagery are accurate and permission-safe. - External links work and
indicate external navigation where appropriate.

### Understand delivery

**As a potential client**, I want to know what happens from first
contact to launch, so I can understand the commitment and next steps.

Acceptance: - All six process stages are visible in order. - Copy is
concise and unambiguous. - Mobile reading order matches the intended
sequence.

### Choose post-launch support

**As a client**, I want to compare handover with ongoing support, so I
can choose the relationship that fits my needs.

Acceptance: - Both choices are presented neutrally. - Scope and pricing
transparency is explicit. - No unsupported recurring-cost or service
promises are added.

### Contact Datom

**As a potential client**, I want to prepare a WhatsApp message from a
short form, so I can contact Datom without composing everything from
scratch.

Acceptance: - Message preview reflects current field values. - The final
WhatsApp URL is correctly encoded. - No message is sent without the
user's explicit action in WhatsApp. - Contact details are selectable and
usable on mobile.

### Switch language

**As an Arabic- or English-speaking visitor**, I want to switch
languages, so I can use the site comfortably.

Acceptance: - Language choice updates all localized text, placeholders,
document `lang`, and `dir`. - The choice persists as the current
implementation intends. - No text is clipped, reversed incorrectly, or
left untranslated in visible interface elements.

------------------------------------------------------------------------

## 8. UX and accessibility rules

1.  **Semantic HTML:** use header, nav, main, section, article, form,
    label, button, and footer according to meaning.
2.  **Keyboard access:** all actions must be reachable and operable
    without a pointer.
3.  **Focus visibility:** never remove outlines without an equally
    visible replacement.
4.  **Contrast:** meet WCAG 2.2 AA contrast targets for text and
    interactive controls.
5.  **Touch targets:** aim for at least 44×44 CSS px.
6.  **Reduced motion:** respect `prefers-reduced-motion: reduce`; remove
    non-essential movement and disable parallax.
7.  **No motion-only meaning:** do not hide content or communicate state
    only through animation.
8.  **Responsive content:** no clipped text, overlapping controls, or
    horizontal page scrolling at 320px and above.
9.  **RTL correctness:** use logical properties (`margin-inline`,
    `padding-inline`, `inset-inline`, `border-inline`) and test Arabic
    layouts directly.
10. **Form clarity:** every field has a persistent label; placeholders
    are not labels.
11. **Error prevention:** explain what is required before the visitor
    submits or hands off.
12. **External destinations:** preserve valid URLs and make external
    navigation predictable.
13. **No fabricated trust signals:** no invented testimonials, client
    logos, ratings, numbers, awards, or conversion claims.
14. **Performance:** avoid large animation libraries for simple reveals;
    lazy-load below-the-fold imagery and reserve image dimensions to
    prevent layout shift.
15. **Content integrity:** do not silently change team details, contact
    information, service scope, process, or project claims.
16. **Privacy:** do not add tracking, storage, or network submission for
    form values without an explicit product requirement.

------------------------------------------------------------------------

## 9. Motion and scrolling animation system

### Motion philosophy

Motion should clarify hierarchy, reveal content at the right moment, and
provide feedback. It must not turn the site into a motion demo. Keep
movement subtle, quick, and consistent.

### Timing and easing tokens

  -----------------------------------------------------------------------------------
  Token                   Value                               Use
  ----------------------- ----------------------------------- -----------------------
  `--motion-fast`         140ms                               Hover and pressed
                                                              feedback

  `--motion-base`         220ms                               Small state changes

  `--motion-reveal`       520ms                               Scroll entrance

  `--motion-slow`         700ms                               One-off hero
                                                              composition only

  `--ease-standard`       `cubic-bezier(0.2, 0. a, 0.2, 1)`   Standard easing;
                                                              replace `0. a` with
                                                              `0.8` in implementation

  `--ease-enter`          `cubic-bezier(0.16, 1, 0.3, 1)`     Soft entrance
  -----------------------------------------------------------------------------------


### Scroll reveal behaviour

Use `IntersectionObserver` for lightweight, viewport-triggered reveals.

Recommended pattern: - Initial state: opacity 0 and
translateY(16--22px). - Revealed state: opacity 1 and translateY(0). -
Duration: 450--600ms. - Stagger related children by 60--100ms, with a
maximum total stagger of approximately 300ms. - Trigger once per
element; do not repeatedly animate when scrolling up and down. - Use a
conservative threshold (approximately 0.12--0.2) and a root margin that
starts the reveal shortly before the element enters the viewport. - Do
not hide essential content if JavaScript fails. The default/no-JS state
must remain readable. - Avoid animating large blocks of text line by
line. - Avoid simultaneous reveals across the entire viewport.

### Section-specific motion

-   **Header:** no entrance animation on every scroll. If adding a
    compact-on-scroll state, keep it subtle and avoid layout jumps.
-   **Hero:** one restrained entrance sequence on initial load: eyebrow,
    heading/copy, CTA, then preview. Do not delay access to the CTA.
-   **Live preview:** animate only meaningful content changes (short
    opacity/colour transition); do not make the whole card continuously
    move.
-   **Services:** reveal each service column with a small stagger.
-   **Portfolio:** reveal cards as a group with a modest stagger; no 3D
    flips or tilt.
-   **Process:** reveal the sequence in reading order. A line-draw
    effect is optional only if it remains subtle and does not imply
    false progress.
-   **After-launch options:** small fade/translate reveal; no competing
    scale effects.
-   **Team:** restrained card reveal; no bouncing portraits or rotating
    cards.
-   **Contact:** reveal form and contact details without delaying form
    interaction.
-   **Buttons/cards:** subtle colour, border, or 1--2px movement
    feedback only. Avoid scaling that changes layout or causes jitter.

### Reduced motion

When `prefers-reduced-motion: reduce`: - Make all content visible
immediately. - Disable scroll-triggered transforms, parallax, stagger,
and smooth scrolling. - Keep essential state feedback instantaneous or
use a short opacity change only if appropriate. - Do not rely on
JavaScript to reveal content.

### Technical constraints

-   Prefer CSS transitions and `IntersectionObserver`.
-   Do not add GSAP, Framer Motion, or another animation dependency
    unless the project already uses it and there is a specific justified
    requirement.
-   Animate `transform` and `opacity` rather than layout properties.
-   Avoid scroll event handlers that perform expensive DOM work.
-   Avoid sticky/pinned scroll scenes, horizontal scroll hijacking,
    cursor-follow effects, and scroll-jacking.
-   Prevent cumulative layout shift by reserving space for media and
    animated components.

------------------------------------------------------------------------

## 10. Responsive behaviour

Test at minimum: - 320px, 360px, 390px, 430px - 768px, 900px - 1024px,
1280px, 1440px

Rules: - At narrow widths, stack the hero with the headline and CTA
before the preview. - Make the preview controls wrap without clipping. -
Convert desktop navigation into a functional mobile menu. - Use
one-column layouts where two columns create cramped text. - Keep form
controls full width on mobile. - Ensure long email addresses, URLs, and
Arabic text wrap safely. - Do not use fixed heights for text-heavy cards
or sections. - Avoid content order changes that make keyboard and
screen-reader order confusing.

------------------------------------------------------------------------

## 11. Content and localization rules

-   Preserve the source's direct, plain-language tone.
-   Keep the core offer and preview-first message prominent.
-   Do not add unsupported guarantees such as "guaranteed sales,"
    "number one," or "100% results."
-   Do not invent pricing or timelines.
-   Keep English and Egyptian Arabic copy natural, not literal
    word-for-word translations.
-   Use `lang` attributes for language-specific fragments when needed.
-   Use `dir="auto"` for user-entered text where appropriate.
-   Keep phone numbers, email addresses, and URLs in LTR-isolated spans
    inside RTL content.
-   Ensure the language toggle updates all relevant UI, not only
    headings.

------------------------------------------------------------------------

## 12. Implementation checklist

### Before editing

-   Inspect the entire repository, framework, routes, components,
    styles, assets, and package scripts.
-   Identify the actual current implementation; do not assume the
    uploaded HTML is the deployed code.
-   Map existing functionality and data flows before changing structure.
-   Identify any missing assets and distinguish them from intentional
    placeholders.

### During implementation

-   Centralize tokens and avoid duplicated arbitrary values.
-   Build reusable components only where they improve consistency.
-   Preserve working behaviour and valid destinations.
-   Implement the responsive and RTL states as part of the design, not
    as later patches.
-   Implement scroll reveals progressively and safely.
-   Keep the page usable when motion is disabled or JavaScript is
    unavailable.

### Before completion

-   Run the project's available lint, type, build, and test commands.
-   Test all breakpoints listed above.
-   Test Arabic and English end-to-end.
-   Test keyboard navigation and visible focus.
-   Test reduced-motion mode.
-   Test hero preview interactions and WhatsApp message generation.
-   Check console errors, broken links, overflow, and layout shift.
-   Report exactly what changed, what was tested, and any remaining
    limitations.

------------------------------------------------------------------------

## 13. Non-goals and anti-patterns

Do not: - Replace the brand direction with a generic SaaS template. -
Add gratuitous gradients, glass panels, glowing borders, neon accents,
or oversized shadows. - Animate every element. - Add parallax or
pinned-scroll storytelling for decoration. - use fake client
screenshots, testimonials, statistics, or logos. - Remove the preview
builder or simplify away its behaviour. - hide desktop navigation on
mobile without replacing it. - treat Arabic as a mirrored English layout
without testing. - introduce a new framework, dependency, backend,
analytics, or data collection without necessity. - sacrifice content
clarity for visual novelty.

**Final design test:** The result should look deliberate and premium
because of its hierarchy, typography, composition, spacing, and
interaction quality---not because it contains more effects.
