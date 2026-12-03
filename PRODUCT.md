# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro SSG + TypeScript with build-time Content Collections; Tailwind CSS + semantic Astro components; Markdown content; Pagefind for local search; Leaflet with locally hosted GeoJSON; Git/GitHub; Vercel static hosting on a `.vercel.app` subdomain. Approved by the team in `Literary_Hub_SRS.md` §9.1.

## Users

- **Public reader:** discovering social issues through literary criticism, reading accessible articles, sharing links, exploring literary geography.
- **Literature student:** finding theoretical perspectives, textual evidence, references and academic reflections.
- **Instructor / reviewer:** locating all required coursework, the four contributors, individual reflections and the group synthesis.
- **Contributor (4 members):** researching, writing, citing, revising and submitting content via the repository or maintainer.
- **Maintainer (one contributor):** validating content, reviewing changes, deploying, maintaining docs and resolving defects.

## Product Purpose

A standalone, read-only public English-language literary magazine and academic portfolio for the SSE 313 *Topics in Literary Studies* final project (Gasal 2026). It examines contemporary social issues through literary criticism, original reflections and geographically grounded storytelling while preserving the contributors' academic journey. Success: every required section and academic output is publicly reachable, the site communicates literature to a general audience, and the 18 Dec 2026 HEBAT submission package is complete.

## Positioning

A course-grounded literary hub rather than a generic magazine: it pairs public-facing criticism on five assigned theoretical topics with a required academic portfolio (reflections, encounters, conclusion) and a geographically linked literary map, all served as a zero-cost static site with no reader accounts, database, or API.

## Operating Context

Content is authored in version-controlled Markdown with structured metadata and rendered as static HTML by rebuilding, not in real time. Publication follows a contributor → PR → review → merge → build/deploy flow. The initial release is due 18 December 2026, 23:59 WIB, submitted through HEBAT with a separate PDF listing URL, names/student IDs and work division. English only; no authentication; no admin CMS in the browser. The course handout governs academic requirements; the SRS is the proposed engineering baseline (v1.0, pending team/instructor review).

## Capabilities and Constraints

In scope: Home, Articles (listing/detail/search/category filters), Reflections (academic reflections + literary encounters), global Literary Map with equivalent text list, About (mission, contributor directory, Academic Journey / Final Conclusion), Author pages, Search, 404; sharing via canonical URL; restrained scroll-reveal honoring reduced motion; SEO metadata, sitemap and robots.

Out of scope for launch: reader accounts, admin dashboard/browser CMS, database/API, real-time features, comments, payments, podcast production, multilingual UI, location tracking/route planning, paid services, custom domain, automated content generation.

Five public categories / course topics: Identity & Society (A), Culture & Globalization (B), Environment & Justice (C), Media & Adaptation (D), Technology & Humanities (D). Launch content: exactly four academic reflections and four literary encounters; one featured group editorial; one separate 300–600-word group conclusion; critical analyses covering topics A–D. Publication schema is defined in SRS §5.3; content validation and reference integrity are build gates.

Constraints: four contributors, desktop and mobile equal priority, zero recurring cost, WCAG 2.2 AA target, Lighthouse mobile ≥90, LCP ≤2.5 s and CLS ≤0.1. Open decisions OD-01..OD-07 in SRS §12.1 remain undecided, notably brand/group name, real author identity/bios/IDs, prior coursework availability, and final visual identity.

## Brand Commitments

**Working title:** "Literary Hub"; official brand name, group name and final URL are TBD (OD-01). English-language voice, academically credible but readable by a general audience. Citation style baseline is MLA; Chicago only after instructor confirmation (OD-03). Stated design direction is neutral/classical editorial; palette, fonts, spacing and final design are undecided and reserved for the team's UI/UX research (OD-05).

## Evidence on Hand

- `Literary_Hub_SRS.md` — full requirements baseline (v1.0, 30 Nov 2026) covering scope, requirements, schemas, rules and open decisions.
- No launch content, author identities/bios/student IDs, brand assets, licenses, verified map locations or prior coursework supplied yet. Do not fabricate testimonials, metrics, citations, locations or identities.

## Product Principles

1. Academic requirements are release gates, not optional polish; they cannot be waived by the development team.
2. Reading and direct navigation work without JavaScript; interaction enhances, never gates, the content.
3. Add publications by adding validated content files, not by editing routes or templates.
4. Accessibility and inclusive access are acceptance criteria from the start, not a post-launch audit.
5. Keep the public experience zero-cost and maintainable: static output, no backend, no required accounts.

## Accessibility & Inclusion

Target WCAG 2.2 AA: keyboard access, visible focus, skip link, logical heading order, text contrast ≥4.5:1 (normal) / ≥3:1 (large), meaningful alt text, labeled controls, 24 CSS px target size or applicable exception, reduced-motion support, and a non-map text alternative wherever the interactive map is released. Responsive at 320, 375, 768, 1024 and 1440 CSS px without unintended horizontal scrolling or clipped content.
