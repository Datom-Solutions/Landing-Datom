# Implementation Prompt --- Redesign the Existing Datom Website

You are a senior product designer and senior front-end engineer working
on the existing Datom website.

## Required source of truth

Read and follow `DATOM-DESIGN-SYSTEM.md` completely before changing any
code. It is the authoritative specification for: - Brand direction and
visual language - Design tokens and component behaviour - Information
architecture and content integrity - User stories and acceptance
criteria - UX, accessibility, responsive, and RTL rules -
Scroll-triggered animation and reduced-motion behaviour

The uploaded `Datom _ Web & Software Studio.html` is the reference for
the current website's content, intent, copy, interactions, and
destinations. It is not proof that the live repository has the same
implementation.

## Phase 1 --- Inspect before editing

1.  Inspect the entire project: directory structure, framework, entry
    points, routes, components, styles, assets, package scripts, and
    existing dependencies.
2.  Read the relevant source files fully. Do not start by replacing the
    page or generating a new template.
3.  Identify the current implementation of every section and
    interaction.
4.  Create a concise internal map of:
    -   Existing page structure
    -   Existing design tokens and styles
    -   Existing interactive behaviours
    -   Existing localization strategy
    -   Existing asset availability
    -   Build and test commands
5.  Identify differences between the repository and the reference HTML.
6.  Do not ask for information that can be established by inspecting the
    repository.

## Phase 2 --- Preserve product meaning and functionality

Redesign the current site without losing its business purpose or
existing working behaviour.

Preserve and verify: - Datom identity and preview-first positioning:
"See your website before you pay anything." - Sticky header, navigation,
language toggle, and WhatsApp action. - Hero business preview builder:
business name input, business type selection, live preview updates, and
localized preview content. - Services: business websites, business
systems, and post-launch support. - Portfolio: Standard Catering and
Hagar CRM, with accurate descriptions and destinations. - Six-step
delivery process, in the same order. - Two post-launch options: build
and hand over; build and stay. - Team names and roles. - Contact form
fields, live WhatsApp message preview, and explicit WhatsApp handoff. -
Contact details, social links, and footer.

Do not invent or silently alter: - Client work, screenshots,
testimonials, metrics, awards, or results. - Pricing, delivery
timelines, guarantees, or service commitments. - Team names, roles,
email addresses, phone numbers, or external destinations.

If an image is missing, use a clearly intentional placeholder or an
available genuine asset. Never present fabricated interface imagery as
real client work.

## Phase 3 --- Apply the design system

Implement the visual system in `DATOM-DESIGN-SYSTEM.md` as a coherent
whole.

Priorities: 1. Establish the token layer for colour, typography,
spacing, layout, radius, borders, and motion. 2. Build a clear
typographic hierarchy and strong content composition. 3. Improve the
header and navigation, hero, live preview, service summaries, portfolio
cards, process, post-launch options, team, contact form, and footer. 4.
Make the visual language consistent across all components. 5. Keep the
harbour-blue technical/spec-sheet identity: calm canvas, precise grid,
thin rules, restrained blue accent, and one dominant interactive hero
preview. 6. Avoid generic AI-generated SaaS styling, gratuitous
gradients, glassmorphism, excessive shadows, random hover effects, and
decorative clutter.

Do not merely copy the current CSS values. Use the design system's
intent and rules to produce a visibly more refined, cohesive result.

## Phase 4 --- User stories to implement and verify

### Story A: Understand Datom quickly

As a business owner, I need to understand what Datom builds and why its
preview-first approach is useful, so I can decide whether to continue.

Verify: - The hero communicates the offer without requiring scrolling. -
The primary CTA is obvious. - The supporting text is readable and
concise.

### Story B: Try a business preview

As a business owner, I want to enter my business name and select a
business category, so I can see an illustrative direction for my own
business.

Verify: - Input and category selection update the preview immediately. -
The selected category exposes its state accessibly. - Preview content
updates correctly in English and Arabic. - Long names and narrow screens
do not break the preview. - The preview is clearly an illustration, not
a promised finished deliverable.

### Story C: Evaluate Datom's work

As a potential client, I want to inspect relevant projects, so I can
assess Datom's capabilities.

Verify: - Project information is accurate. - Real imagery is used only
when available and permitted. - Links work and have clear interaction
states.

### Story D: Understand the delivery process

As a potential client, I want to know what happens from the first call
through launch, so I understand the steps and expectations.

Verify: - All six steps remain present and ordered. - The sequence is
easy to scan on desktop and mobile.

### Story E: Choose post-launch support

As a client, I want to compare handover with ongoing support, so I can
choose the appropriate arrangement.

Verify: - Both options are clear and neutrally presented. - Written
scope and price transparency remains prominent. - No unsupported terms
are introduced.

### Story F: Contact Datom

As a potential client, I want to prepare a WhatsApp message from a short
form, so I can contact the team with the relevant context already
included.

Verify: - The live preview reflects the form values. - URL encoding
handles Arabic and punctuation correctly. - The visitor must explicitly
activate the WhatsApp handoff. - The site never claims a message was
sent automatically.

### Story G: Use the site in either language

As an Arabic- or English-speaking visitor, I want a complete language
switch, so I can comfortably use the whole site.

Verify: - All visible content, placeholders, controls, and relevant
accessibility labels are localized. - `lang` and `dir` are correct. -
RTL uses logical layout properties and is tested directly. -
Mixed-direction phone numbers, email addresses, and URLs remain
readable. - The selected language persists according to the existing
behaviour.

## Phase 5 --- UX and accessibility requirements

Apply every UX/accessibility rule in the design system. In particular: -
Semantic HTML and correct heading order. - Full keyboard operation and
visible focus. - WCAG 2.2 AA contrast targets. - Touch targets around
44×44 CSS px or larger. - Persistent form labels and clear validation. -
No horizontal overflow at 320px and above. - Correct RTL and LTR
behaviour. - No essential content hidden until an animation runs. -
`prefers-reduced-motion` support. - No motion-only state
communication. - No unnecessary tracking, persistence, backend
submission, or collection of form data.

## Phase 6 --- Scrolling animations and interaction motion

Implement the motion system from the design system. Scrolling animations
are required, but they must be restrained and purposeful.

Use: - `IntersectionObserver` for one-time section and component
reveals. - Opacity plus a small vertical translation (roughly
16--22px). - Approximately 450--600ms reveal duration. - Small stagger
intervals for related cards, with a restrained total stagger. - A subtle
initial hero entrance sequence that does not delay access to the CTA. -
Short transitions for button, link, selection, and live-preview state
changes.

Rules: - Keep all content visible by default; add reveal behaviour
progressively after JavaScript is available. - Never leave content
invisible if JavaScript fails. - Animate only `transform` and `opacity`
for scroll reveals. - Do not animate every text line. - Do not use
scroll-jacking, horizontal scroll hijacking, pinned scenes, excessive
parallax, cursor-follow effects, bouncing, or 3D card flips. - Avoid
adding animation libraries unless already present and clearly
justified. - Respect `prefers-reduced-motion: reduce`: disable reveal
transforms, stagger, parallax, and smooth scrolling; content must appear
immediately. - Do not add motion that causes layout shifts or interferes
with reading, navigation, or form use.

## Phase 7 --- Responsive implementation

Test and refine at: - 320, 360, 390, and 430px - 768 and 900px - 1024,
1280, and 1440px

Ensure: - Mobile navigation is functional, not simply hidden. - Hero
content stacks in a useful order. - Preview controls wrap cleanly. -
Cards and process steps remain readable. - Contact form controls fit the
viewport. - Long text, Arabic copy, emails, and URLs wrap safely. - No
fixed-height text containers clip content.

## Phase 8 --- Engineering constraints

-   Preserve the project's existing framework and architecture unless
    there is a compelling technical reason not to.
-   Do not migrate frameworks or rewrite the whole app unnecessarily.
-   Do not add dependencies for effects that can be implemented cleanly
    with CSS and browser APIs.
-   Avoid duplicated CSS and scattered magic values.
-   Keep components maintainable and appropriately reusable.
-   Preserve existing business logic and valid external URLs.
-   Do not replace functional behaviour with static mockups.
-   Do not introduce fake data to make the interface look populated.
-   Keep performance in mind: lazy-load below-the-fold media, set image
    dimensions/aspect ratios, and avoid expensive scroll listeners.

## Phase 9 --- Validation

After implementation: 1. Run the actual project build command. 2. Run
linting and tests if configured. 3. Fix all errors introduced by your
changes. 4. Test all interactive controls with mouse, keyboard, and
touch where possible. 5. Test English and Arabic end-to-end. 6. Test
reduced-motion mode. 7. Test all viewport widths listed above. 8. Check
browser console errors, broken links, overflow, clipping, and layout
shifts. 9. Verify the WhatsApp message is correctly composed and
encoded, but do not send a message. 10. Verify that the hero preview and
all original content remain functional.

## Final response format

When finished, report: - What was redesigned. - Which components and
interactions were changed. - How the user stories were satisfied. -
Which scroll animations were implemented and how reduced motion
behaves. - Build/test commands executed and their results. - Any
unresolved issues or missing assets.

Do not claim a test passed unless you actually ran it. Do not stop after
producing a plan: implement the changes in the existing project.
