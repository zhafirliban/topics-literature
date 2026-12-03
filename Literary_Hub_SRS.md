# Software Requirements Specification

**Literary Hub — working title**  
Digital Literary Magazine & Academic Portfolio

Version 1.0 | Proposed requirements baseline | 30 November 2026

Topics in Literary Studies (SSE 313) — Gasal 2026

**Document status:** Ready for team review; unresolved decisions are recorded in Section 12. This specification is not evidence of instructor approval or completed implementation.

**Release:** Initial public release by 18 December 2026, before 23:59 WIB (HEBAT deadline).  
**Audience:** Four-person project team, maintainer, reviewers and implementation agents.  
**Language:** English.

## Document map

| Section | Contents |
|---|---|
| 1 | Introduction and product objectives |
| 2 | Overall description, actors and scope |
| 3 | Information architecture and interfaces |
| 4 | Functional requirements and acceptance criteria |
| 5 | Content and logical data requirements |
| 6 | Business and editorial rules |
| 7 | Non-functional requirements |
| 8 | Use case specifications |
| 9 | Technical constraints and delivery architecture |
| 10 | Requirements traceability and verification |
| 11 | Release acceptance and maintenance |
| 12 | Open decisions, change control and references |

This document uses “shall” for verifiable requirements. Must (M) is a release gate; Should (S) is a committed target that may be deferred only by a recorded team decision; Could (C) is optional. Academic obligations may not be waived by the development team. Requirements marked as proposed engineering targets are subject to team review.

<!-- PAGE -->
# 1. Introduction

## 1.1 Purpose

This SRS defines the functional behavior, content obligations, quality targets, interfaces and release conditions for a public English-language literary magazine and academic portfolio. It provides a shared baseline for design, implementation, testing and long-term maintenance. It specifies what the product must achieve; visual design details and low-level implementation remain separate deliverables.

## 1.2 Product vision

Create an accessible digital literary magazine that examines contemporary social issues through literary criticism, original reflections and geographically grounded storytelling, while preserving the contributors’ academic journey and supporting future publications.

## 1.3 Objectives and success indicators

| ID | Objective | Observable outcome |
|---|---|---|
| OBJ-01 | Satisfy SSE 313 final project | Every required section and academic output is publicly reachable; the submission package is complete. |
| OBJ-02 | Communicate literature to a general audience | English articles connect literary evidence, theory and contemporary social issues in an understandable format. |
| OBJ-03 | Support content discovery | Readers can browse, filter, search, follow author links and explore relevant locations. |
| OBJ-04 | Preserve a long-term portfolio | New publications can be added without creating individual routes or editing shared templates. |
| OBJ-05 | Provide an inclusive, low-cost experience | Responsive pages, accessibility target, static hosting, and no paid service dependency at launch. |

## 1.4 Source hierarchy

The course handout [R1] governs academic requirements. The completed elicitation (Q01–Q36) governs product decisions where compatible with that handout. Research references [R2–R11] support technical and UX targets. Proposed details such as route naming, test fixtures and release milestones are engineering decisions, not instructor mandates. Any conflict with the handout must be resolved with the instructor rather than silently overridden.

## 1.5 Definitions

| Term | Meaning |
|---|---|
| Publication | A critical analysis, editorial, academic reflection, literary encounter or final conclusion. |
| Course portfolio | Selected, revised and organized coursework covering the specified modules. |
| Editorial | A group-authored public-facing synthesis article, distinct from the written conclusion. |
| SSG / WCAG / RTM | Static Site Generation / Web Content Accessibility Guidelines / Requirements Traceability Matrix. |
| Maintainer | The designated contributor responsible for review, production deployment and ongoing maintenance. |

<!-- PAGE -->
# 2. Overall description

## 2.1 Product perspective and stakeholders

The product is a standalone, read-only public website. Content is authored in version-controlled files and rendered as static HTML; selected client-side features add interaction. No reader account is required. The same four-person Digital Journal group is expected under the handout; membership is to be verified before publication.

| Actor | Needs and responsibilities |
|---|---|
| Public reader | Discover social issues, read accessible articles, share links and explore literary geography. |
| Literature student | Find theoretical perspectives, textual evidence, references and academic reflections. |
| Instructor / reviewer | Locate all required coursework, four contributors, individual reflections and group synthesis. |
| Contributor (4 members) | Research, write, cite, revise and submit content through the repository or maintainer. |
| Maintainer (one contributor) | Validate content, review changes, deploy, maintain documentation and resolve defects. |

## 2.2 Scope baseline

| In scope | Out of scope for initial release |
|---|---|
| Public editorial website; article listing, details, search and category filters; author pages. | Reader authentication, registration, admin dashboard or browser-based CMS. |
| Course portfolio, individual reflections and encounters, editorial and final conclusion. | Database server, application API, real-time features, comments, payments and subscriptions. |
| Global literary map, sharing, moderate scroll animation and accessible alternatives. | Podcast production (editorial selected), multilingual interface, location tracking and route planning. |
| Git-based content publishing, static hosting, SEO and accessibility. | Commercial operation, custom domain, paid services and automated content generation. |

## 2.3 Constraints and dependencies

English only; four contributors; public access; neutral/classical editorial design; desktop and mobile equal priority; zero recurring cost target; Vercel-hosted subdomain; Astro stack approved. Source content, names, IDs, bios, map evidence and final brand name are not yet supplied. The team will research UI/UX separately. Hosting eligibility and quotas remain external dependencies [R8].

## 2.4 Assumptions

The team can provide original English writing and legally usable media; the maintainer has a Vercel account and repository access. Content is updated by rebuilding, not in real time. Exact initial article count is flexible; academic coverage is mandatory. No assumption is made that external articles alone satisfy coursework requirements.

<!-- PAGE -->
# 3. Information architecture and interfaces

## 3.1 Public routes

Primary navigation consists of five direct links: Home, Articles, Reflections, Literary Map and About. Search is a separate utility link or labeled control. No desktop dropdown is required; a compact accessible mobile menu may expose the same destinations. Topic filters belong inside Articles, not the primary navbar. This is consistent with clear, visible and descriptive navigation guidance [R2].

| Route | Required contents / behavior |
|---|---|
| / | Site and group name, mission and theme, names and student IDs of all four members, featured editorial, recent articles and topic links. |
| /articles | Published critical analyses and editorials; all/category filters, empty state and article links. |
| /articles/[slug] | Article title, description, author links, publication date, body, optional credited image, references, sharing. |
| /reflections | Separate Academic Reflections and Literary Encounters groups; four individually attributed pieces in each. |
| /reflections/[slug] | Individual reflection or encounter, author and body; references when applicable. |
| /literary-map | Global map, location context, linked articles, category filter and equivalent text list. |
| /about | Mission, contributor directory and visible Academic Journey / Final Conclusion section. |
| /authors/[slug] | Name, short bio, and published contributions; no profile photo. |
| /search | Article search input, results, clear/reset and no-result/error state. |
| /404 | Helpful not-found page, links to Home and Articles; actual 404 response on hosting. |

## 3.2 Interface conventions

Shared header, footer, semantic landmarks and active navigation state. Use plain-English labels, descriptive links, readable content width, consistent hierarchy and keyboard-operable interactions. Do not display course week numbers or estimated reading time on article cards/details. Course module names may be available as academic labels or a coverage index without week labels.

## 3.3 External interfaces

Browser: standard HTTPS, HTML, CSS and JavaScript; no user API or account interface. Content input: local Markdown plus structured metadata. Search: generated local Pagefind index. Map: local licensed GeoJSON and location records; no location permission. Hosting: Git-based or maintainer-triggered Vercel static deployment. Sharing: native share where available, copy-link fallback and optional external share URLs. No embedded tracking scripts by default.

<!-- PAGE -->
# 4. Functional requirements

Each row is normative at its assigned priority. Acceptance criteria are initial verification conditions, not completed test results. The identifiers remain stable through revisions.

## 4.1 Navigation, discovery and reading

| ID / priority | System shall | Acceptance criteria |
|---|---|---|
| FR-001 / M | Render a homepage with product and group identity, purpose, overarching theme and all four members’ names and student IDs. | Home loads publicly; reviewer can locate all identity fields and theme without login. |
| FR-002 / M | Expose the agreed five direct navigation destinations and Search utility consistently. | Every destination is reachable from each normal page; Home is a direct link; mobile menu can open, close and be operated by keyboard. |
| FR-003 / M | List all published critical analyses and editorials, newest publication date first, with deterministic tie-breaking. | Each eligible entry appears once with title, description, category if applicable, byline and date; drafts are absent. |
| FR-004 / M | Render a stable detail page for each published article. | Direct URL displays full content, authors, dates, citations and optional credited image. No week or reading-time label appears. Unknown slug returns 404. |
| FR-005 / M | Filter the article list by its primary category and provide an All option. | Selecting a category displays only matching articles; All restores the full list; empty category has an informative message. |
| FR-006 / M | Provide full-text search over published articles, matching title and body, with category metadata available. | A known title term and a unique body term each find the intended article; results link to details; empty query, no match and index failure have clear states. |
| FR-007 / M | Feature the designated group editorial on Home and expose it in Articles. | One designated launch editorial is linked from Home and appears once in Articles; editorial detail is publicly readable. |
| FR-008 / M | Show the academic reflections of each of the four contributors. | Reflections index exposes four signed academic reflections with author identity and full text. |
| FR-009 / M | Show each contributor’s individual literary encounter separately from academic reflections. | Four independently attributed encounters are reachable; each records its chosen option and complete text. |

<!-- PAGE -->
# 4. Functional requirements (continued)

## 4.2 Academic synthesis, authors and interaction

| ID / priority | System shall | Acceptance criteria |
|---|---|---|
| FR-010 / M | Publish a distinct final written conclusion in the About academic journey section. | Visible heading and stable anchor lead to the group conclusion; it is not substituted by the editorial. |
| FR-011 / M | Present a contributor directory and author detail pages. | Four names and bios appear; each article byline links to the correct author page; all published contributions are discoverable; no profile photo required or shown. |
| FR-012 / M | Render scholarly citations and source lists in content where applicable. | Every sourced claim in reviewed samples has a traceable citation; MLA Works Cited is rendered correctly unless an alternative is approved. |
| FR-013 / S | Enable article sharing using the canonical public article URL. | Native share or copy link works; on supported browsers the copied URL opens the same article; unsupported sharing has a fallback. |
| FR-014 / S | Present an interactive world map with pan, zoom and selectable markers for verified literary locations. | Map loads on its own route; controls function; selecting a marker reveals location name and literary context. |
| FR-015 / S | Connect map locations with associated published articles and allow category filtering. | Each marker has at least one valid published article link; filter updates eligible markers and equivalent list; All resets the view. |
| FR-016 / S* | Provide a non-map text list with equivalent location context and article links. | With JavaScript disabled or map initialization failing, the list remains usable; keyboard readers can access the same information. |
| FR-017 / S | Apply restrained scroll-reveal animation to nonessential presentation elements. | Content remains visible with JS disabled; reduced-motion preference suppresses nonessential movement; no scroll trapping or forced scroll. |
| FR-018 / M | Handle invalid routes with a usable not-found page. | Invalid publication and random URL show 404 status and recovery links. |

* FR-016 is conditionally mandatory whenever the interactive map is released. FR-014–016 are a single release bundle; do not publish an inaccessible map. If the map is deferred, document the decision, remove broken navigation and provide another suitable academic multimodal element, subject to course requirements.

<!-- PAGE -->
# 4. Functional requirements (continued)

## 4.3 Publishing and academic coverage

| ID / priority | System or workflow shall | Acceptance criteria |
|---|---|---|
| FR-019 / M | Allow the maintainer to add and revise publications using version-controlled content files without editing shared routes/templates. | Adding a valid new Markdown entry and rebuilding produces the appropriate route, listing and author links automatically. |
| FR-020 / M | Exclude draft and future-dated entries from public output. | A draft and future-dated fixture are absent from generated routes, listings, author pages, search index, map links and sitemap. |
| FR-021 / M | Validate content schemas and cross-references before deployment. | Invalid metadata, duplicate slug, missing author/category/location reference and invalid coordinate cause build/CI failure; prior production stays intact. |
| FR-022 / M | Make the four specified course portfolio categories and all five theoretical topics discoverable. | Reviewer can locate selected material covering the course categories A–D and identify the five topics through category/module labels or an academic coverage index. |
| FR-023 / M | Ensure initial release includes academic multimodal integration beyond plain text. | At least one relevant, credited visual or interactive element supports literary interpretation and has an accessible alternative; reviewer confirms academic relevance. |
| FR-024 / M | Generate navigable links only to valid public publications and associated entities. | Automated internal-link check and manual route review find no broken internal links; unpublish actions resolve dependent references. |
| FR-025 / C | Support optional social promotion of the website. | If chosen, a group-created social post includes a working public website URL; evidence is retained for possible bonus credit. |

## 4.4 State and failure handling

Article filtering with no matching content shows an empty-state explanation and reset control; no fictional or dummy publications are exposed. Search index failure offers a link to Articles. If map assets fail, the text list still provides all information. Missing optional cover art does not create an empty image placeholder. Failed builds block promotion; invalid references are reported to the maintainer. Core reading and direct navigation remain functional without JavaScript.

## 4.5 Feature priority rationale

FR-013–017 are selected user features, not discarded scope. Their Should priority is a proposed delivery safeguard; any deferral must be explicitly approved and recorded. Search is Must because public discovery and long-term content growth are core goals. Academic content and accessibility obligations take precedence over ornamental interaction.

<!-- PAGE -->
# 5. Content and logical data requirements

## 5.1 Taxonomy and initial content inventory

| Public category / slug | Course topic mapping |
|---|---|
| Identity & Society / identity-society | A: Intersectionality and Identity (Weeks 4–5). |
| Culture & Globalization / culture-globalization | B: Global and Transnational Literature (Weeks 6–7). |
| Environment & Justice / environment-justice | C: Environmental and Ecocritical Approaches (Weeks 9–10). |
| Media & Adaptation / media-adaptation | D: Adaptation and Media Studies (Weeks 11–14). |
| Technology & Humanities / technology-humanities | D: Digital Humanities (Weeks 11–14). |

| Content type | Launch quantity and length |
|---|---|
| critical-analysis | Flexible count; selected work covering A–D and five topics. Category A selected summary/response: 250 words. Other lengths unspecified. |
| academic-reflection | Exactly four required individual pieces at launch; suggested 150–250 words each. |
| literary-encounter | Exactly four required individual pieces at launch; suggested 300–500 words each. |
| editorial | One group-authored featured blog editorial; no mandated length in handout. |
| final-conclusion | One separate group text, 300–600 words. |

A publication may address more than one theoretical topic while retaining one primary public category. Five separate critical analyses are a practical recommendation, not a prescribed minimum. Content must be selected and revised as instructed; lack of completed journals is an open academic dependency (OD-02).

## 5.2 Logical relationships

Author (many) ↔ Publication (many); Category (one) → Publication (many, optional for non-analysis types); Publication (many) ↔ Tag (many, optional); Publication (many) ↔ Location (many, optional). All relations use stable IDs; references resolve at build time. A course module list maps academic coverage without changing public navigation. This is a file-based logical model, not a database schema.

<!-- PAGE -->
# 5. Content and logical data requirements (continued)

## 5.3 Publication schema

| Field | Type / validation |
|---|---|
| slug | Required stable, unique lowercase hyphenated identifier; used in route; no collisions. |
| title, description, body | Required nonempty English strings; body in Markdown (MDX only when justified). |
| contentType | Required enum: critical-analysis, academic-reflection, literary-encounter, editorial, final-conclusion. |
| authors | Required nonempty array of valid author IDs; individual content exactly one author; group pieces collectively attributed. |
| category, tags | Category ID required for critical analysis, optional for other types; tags optional unique normalized strings. |
| courseModules | Required for critical analysis; array of approved topic IDs; optional elsewhere. |
| publishedAt, updatedAt | Publication date required; updated date optional and not earlier than publication. Use consistent ISO dates. |
| draft, featured | Required booleans; default draft true for new entries; only editorial featured at launch. |
| coverImage, alt, credit | Optional image; meaningful alt required if informative; license/source/credit when applicable. |
| locations | Optional array of valid location IDs; no duplicate references. |
| encounterOption | A or B, required only for literary encounters. |
| citations | In-text citations and Works Cited in body; optional structured source metadata for reuse; avoid duplicate source lists. |

## 5.4 Other entities and configuration

| Entity | Required data and rules |
|---|---|
| Author | id/slug, name, studentId (string), bio. Four real contributors at launch. Student IDs shown on Home as required; no photo or extra personal details. |
| Category | id, English label, description and mapped course topic; five seeded categories. |
| Location | id, name, country/region, latitude [-90,90], longitude [-180,180], literary context, relation type, evidence/source. GeoJSON positions use longitude then latitude. |
| Site config | Official site name, group name, mission, public origin, language, featured editorial slug and agreed citation style. |

Location links are derived from publications’ location references to avoid inconsistent duplicate relations. Fictional or uncertain settings must be labeled as such; only defensibly locatable places receive coordinates. Build checks enforce reference integrity; editors verify claims and media rights manually.

<!-- PAGE -->
# 6. Business and editorial rules

| ID | Rule / verification obligation |
|---|---|
| BR-01 | All public content and navigation are in English. Retain original titles or quotations where academically necessary and explain them in English. |
| BR-02 | The course portfolio curates, revises and organizes selected SSE 313 coursework. External articles are references, not replacements for original critical engagement. Confirm with instructor if new analyses may substitute for missing earlier work. |
| BR-03 | Each of the four students writes and signs their own academic reflection: shift from traditional reading to theory, most challenging/surprising lens and connection to future thesis/profession. Suggested 150–250 words. |
| BR-04 | Each student writes their own encounter (suggested 300–500 words), choosing A: spatial/ecological politics in a studied text, or B: adaptation/world-building guided by theory. A working game is not required. |
| BR-05 | The 300–600-word group conclusion answers “How Does Literature Help Us Interpret Our Changing World?” and synthesizes theory, global movements and critical reading in the digital era. |
| BR-06 | A separate featured group blog editorial communicates the site’s theme to general readers. It replaces the podcast option only, not the conclusion. |
| BR-07 | Use MLA at baseline because the handout explicitly names MLA/APA and Q32 selected MLA. Chicago is the team’s customary style; switch only after instructor confirmation, then choose notes/bibliography or author-date and update the baseline. Do not mix styles within a publication. |
| BR-08 | Original interpretation, accurate citations and textual evidence are required. AI is a supporting tool, not a substitute for student analysis/reflection; source and AI acknowledgment follow instructor policy. No fabricated citations or unlicensed republication. |
| BR-09 | Confirm contributor identity and awareness of public student-ID disclosure before launch. Do not collect extra personal data or place IDs in share metadata, search index, author URL or filenames. Public Home may still be indexed. Any withholding requires instructor approval. |
| BR-10 | Every map location must have a meaningful, documented relation to a published literary analysis (e.g., setting, cultural context or real social issue); avoid unsupported geographical claims. |
| BR-11 | Content is reviewed for academic accuracy, citation integrity, rights, grammar and accessibility before setting draft to false. Word-count guidance is manually reviewed, distinguishing suggested lengths from required handout quantities. |
| BR-12 | Submission includes website URL and separate PDF listing URL, all names/student IDs and division of work; upload through HEBAT by 18 December 2026 at 23:59 WIB. Social promotion is optional bonus work. |

Source: course handout [R1], elicitation and proposed publishing safeguards. BR-07 is explicitly provisional due to conflicting citation preferences.

<!-- PAGE -->
# 7. Non-functional requirements

All quality thresholds below are proposed engineering acceptance targets except the explicit course requirements for responsiveness, navigation, consistency and scholarly presentation. M indicates a release gate; field metrics are post-launch targets, not a claim of achieved performance.

| ID / priority | Requirement and verification |
|---|---|
| NFR-001 / M | Responsive: test widths 320, 375, 768, 1024 and 1440 CSS px; no unintended horizontal scrolling, clipped text or inaccessible controls; mobile and desktop equal priority. |
| NFR-002 / M | Performance: median of three Lighthouse mobile production-build runs ≥90 on Home, Articles and a representative detail page; record tool version and network/device settings. |
| NFR-003 / M | Lab loading/stability target LCP ≤2.5 s and CLS ≤0.1 on representative core pages. Post-launch field targets at p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1, where sufficient data exists [R7]. No field data is not a pre-launch failure. |
| NFR-004 / M | Target WCAG 2.2 AA [R6]: keyboard access, visible/unobscured focus, skip link, logical headings, text contrast ≥4.5:1 (normal), ≥3:1 (large), meaningful alt, labeled controls, 24 CSS px target size or applicable exception; test manually plus automated checks. No full conformance claim without complete assessment. |
| NFR-005 / M | SEO: published indexable routes have unique titles, descriptions, canonical URLs, sitemap and robots.txt; article links crawlable; accurate Open Graph and applicable Article/BlogPosting metadata. No guarantee of search ranking [R9]. |
| NFR-006 / M | Compatibility: verify latest stable Chrome, Firefox, Safari and Edge at test time; record versions, including mobile Safari/Chrome where available. |
| NFR-007 / M | HTTPS only in production; no mixed content, secrets in repository/client bundles or unsafe raw HTML from untrusted content. No required user tracking. |
| NFR-008 / M | Maintainable code: reusable layouts, typed schemas, locked dependencies, documented setup/build/publish instructions; fresh checkout builds successfully. |
| NFR-009 / M | Images: responsive dimensions, appropriate formats and compression; lazy-load offscreen images, not primary above-fold LCP image; provide necessary alt and attribution. |
| NFR-010 / M | Respect prefers-reduced-motion; core content available without JavaScript; semantic HTML landmarks, heading order, accessible statuses and form labels. |
| NFR-011 / M | Cost: initial release runs on eligible Vercel Hobby with no paid dependencies; monitor quotas and avoid unnecessary deployments; no guaranteed free capacity or SLA. |
| NFR-012 / M | Public UI uses lang="en", consistent date formatting and clear English messages. Recovery: retain last known good production deployment and source revision. |

<!-- PAGE -->
# 8. Use case specifications

Each use case assumes the public production site is available unless specified. No authentication is required for readers.

| ID / actor | Trigger and normal flow | Alternate flow / outcome |
|---|---|---|
| UC-01 / Reader | Open Home → select Articles → browse → choose a category → open article. | Empty category shows reset. Outcome: selected article and sources readable. FR-001–005, 012. |
| UC-02 / Reader | Open Search → enter term → inspect matching titles/snippets → open result. | Empty query prompts input; no matches shows reset/browse; failed index links to Articles. FR-006. |
| UC-03 / Reader | Open article → select byline → view author bio and contributions → open another publication. | Invalid author route returns 404; no contributions shows clear empty state. FR-004, 011, 018. |
| UC-04 / Reader | Open article → activate share → choose native share or copy canonical URL. | If native share unavailable/canceled, retain copy-link option; report copy failure and allow manual selection. FR-013. |
| UC-05 / Reader | Open Literary Map → pan/zoom or choose location from list → read literary context → open linked article. | Filter/reset available; map failure or keyboard-only use retains equivalent list. FR-014–016. |
| UC-06 / Instructor | Open Home → inspect identities → Articles/Reflections → check module coverage and eight individual pieces → About conclusion → featured editorial. | Missing content fails academic release gate; reviewer can navigate directly using public links. FR-001, 007–012, 022–023. |
| UC-07 / Contributor + maintainer | Prepare original content and metadata → commit/submit PR → validate and review → approve publication → merge → build and deploy. | Invalid schema or review failure blocks publish; keep draft; fix and rerun. FR-019–021, 024. |
| UC-08 / Maintainer | Correct or withdraw content → review references → rebuild → verify public routes, index and sitemap. | Build/deploy failure preserves last known good release; rollback if regression occurs. FR-020–024, NFR-008, 012. |

Postconditions for UC-07/08: the deployed content version, search index, links and sitemap reflect the same approved source revision. Drafts and future-dated entries must not enter public output. A repository is not a confidential draft store if it is public.

<!-- PAGE -->
# 9. Technical constraints and delivery architecture

## 9.1 Approved stack and rationale

| Component | Technology / rationale |
|---|---|
| Framework | Astro SSG + TypeScript; build-time Content Collections for validated content and static routes [R3]. |
| Presentation | Tailwind CSS + semantic Astro components; neutral classical editorial direction; no fixed palette, fonts or final layout yet. |
| Content | Markdown by default; optional MDX for justified interactive content; local metadata and licensed GeoJSON. |
| Search | Pagefind indexes generated public HTML after Astro build; no backend or database [R4]. |
| Map | Stable Leaflet release with locally hosted simplified world GeoJSON; source attribution and accessible list [R5]. |
| Animation | CSS and Intersection Observer; avoid a heavyweight animation framework. |
| Collaboration | Git + GitHub, feature/content branches and pull requests; maintain author attribution. |
| Hosting | Vercel static output, .vercel.app, HTTPS; maintainer-owned deployment; free tier subject to terms [R8]. |

## 9.2 Build and runtime flow

Content files + assets → schema/reference validation → Astro static HTML build → Pagefind indexing of published articles → link/quality checks → Vercel static deployment → public browser. Browser loads only the client scripts required for search, category filters, map and motion. Use Astro’s selective client interactivity rather than site-wide hydration [R3]. Keep map and search payloads off unrelated reading pages.

## 9.3 Proposed repository organization

`src/pages/` routes; `src/layouts/` article and site layouts; `src/components/` reusable components; `src/content/` publication files; `src/content.config.ts` collection schemas; `src/data/` authors/categories/locations/site configuration; `src/assets/` optimized source media; `public/` static map assets; `tests/` verification; `docs/` SRS and editorial guide. Exact directories may evolve without changing public behavior.

## 9.4 Deployment and collaboration controls

Use supported stable package versions and pin the lockfile/runtime version. Build must include content validation and Pagefind indexing (e.g., Astro build followed by indexing dist). Validate production origin for canonical URLs. Test private-repository collaboration restrictions early: Hobby limits deployment from private repositories; maintainer may deploy an approved checkout through a supported workflow without changing contributor identities. Use a private repo for drafts/IDs where practical; confirm terms and plan limits. No database, API server, Docker or external geolocation service is required.

<!-- PAGE -->
# 10. Requirements traceability and verification

## 10.1 Academic requirements traceability matrix

| Source obligation [R1] | Requirement IDs | Verification / evidence |
|---|---|---|
| Home Page (p. 1) | FR-001, 002; BR-09 | T01: homepage identity, theme and menu review. |
| Course Portfolio A–D (pp. 1–2) | FR-003–005, 012, 022; BR-02 | T02: coverage checklist, source and article review. |
| Group Reflection (p. 2) | FR-008, 011; BR-03 | T03: four signed pieces and three reflection prompts. |
| Individual Literary Encounter (p. 2) | FR-009, 011; BR-04 | T04: four distinct pieces, option A/B and theory review. |
| Final Conclusion (p. 2) | FR-010; BR-05 | T05: separate conclusion, length and synthesis review. |
| Podcast or Featured Blog (p. 2) | FR-007; BR-06 | T06: separate group editorial accessible from Home. |
| Content, independence, documentation (p. 2–3) | FR-012; BR-07, 08, 11 | T07: instructor-aligned style, source/originality review. |
| Digital Humanities design (p. 2) | FR-002, 014–017, 023; NFR-001, 004, 010 | T08/T11: responsive and accessible multimodal review. |
| Submission (p. 3) | BR-12 | T09: HEBAT URL and PDF package checklist. |
| Bonus social promotion (p. 3) | FR-025; BR-12 | T10: optional post with working URL. |

## 10.2 Product feature and quality verification matrix

| Test | Requirements | Evidence expected |
|---|---|---|
| T11 Navigation / accessibility | FR-002, 016–018; NFR-001, 004, 006, 010, 012 | Viewport/browser matrix; keyboard and automated a11y results; manual WCAG review; reduced-motion test. |
| T12 Discovery and sharing | FR-003–006, 011, 013 | Known-query, category, author, empty/error and share tests. |
| T13 Map | FR-014–016; BR-10 | Verified location data; marker/list parity; filter and failure test. |
| T14 Build integrity | FR-019–021, 024; NFR-008 | Valid/invalid fixture logs; draft/future exclusions; link scan; clean checkout. |
| T15 Performance / SEO | NFR-002, 003, 005, 009 | Lighthouse runs, metrics, rendered metadata and sitemap/robots checks. |
| T16 Deployment | FR-018; NFR-007, 011, 012 | Public HTTPS URL, 404 status, quota review and rollback record. |

All tests are planned, not executed. Keep results with date, environment, tester, pass/fail and defect references.

<!-- PAGE -->
# 11. Release acceptance and maintenance

## 11.1 Release gate

The maintainer and team shall review all Must requirements and academic business rules before launch. All Must tests pass, or unresolved defects block release; academic requirements cannot be waived internally. No known critical security, accessibility or content-integrity defect may remain. Should features are delivered unless explicitly deferred with rationale and academic impact assessment. If the map is released, FR-016 is mandatory.

## 11.2 Definition of done

- Reviewed original content covers categories A–D and the five topics; all four members’ identities, four academic reflections, four encounters, conclusion and editorial are present.
- Citation policy is resolved; sources, media rights, location evidence and public ID disclosure are checked. No placeholders or fictitious citations in production.
- Production build succeeds, routes and search are consistent, accessibility and quality test evidence is recorded, and website is publicly accessible without login.
- Repository contains SRS, content-authoring guide, build/deploy steps and known limitations. Submission PDF contains website URL, all names/IDs and work division; HEBAT submission is verified by the team.

## 11.3 Suggested delivery milestones

| Date (WIB) | Milestone / owner |
|---|---|
| 30 Nov–2 Dec | Confirm baseline, academic questions and content inventory; all contributors. |
| 1–5 Dec | UI/UX research and content planning; team. |
| 4–10 Dec | Implement static routes, content collections and core layout; development team. |
| 8–13 Dec | Search, map, sharing and motion; development team; parallel original writing. |
| 11–15 Dec | Integrate content, peer review, accessibility and citation review; all. |
| 16 Dec | Proposed production release candidate; maintainer. |
| 16–18 Dec | Final QA, fixes, PDF and HEBAT submission before 23:59 on 18 Dec. |

## 11.4 Post-launch operations

Maintainer reviews pull requests, performs reproducible builds, checks links and content schemas, and retains release tags for rollback. Update dependencies periodically, preserve stable publication URLs, correct sources transparently, monitor free-tier usage and revisit accessibility when templates change. No ongoing uptime guarantee is assumed. Long-term changes (CMS, new language, newsletter) require a separate scope review.

<!-- PAGE -->
# 12. Open decisions, change control and references

## 12.1 Decision register

| ID | Open decision / temporary baseline |
|---|---|
| OD-01 | Brand name, group name, final URL and real author identity/bios/IDs: TBD; team supplies before publication. “Literary Hub” is a working title. |
| OD-02 | No prior Digital Journal content supplied. Confirm with instructor whether newly authored analyses can meet the selected coursework archive requirement; recover existing work if required. Do not assume external article copying is allowed. |
| OD-03 | Citation conflict: Q32 MLA; additional note Chicago customary; handout MLA/APA. Baseline MLA until instructor authorizes Chicago and its variant. |
| OD-04 | Course handout jumps from section 2 to 4 and lists five topics in four portfolio categories. Confirm no omitted section 3; cover all five topics without imposing a fixed article count. |
| OD-05 | Visual identity (palette values, fonts, spacing and final design) reserved for user’s research. Neutral/classical direction is agreed, not final design. |
| OD-06 | Map source/asset license, verified locations, exact article inventory and work division: team to supply. Map scope global, not a guarantee of worldwide coverage. |
| OD-07 | Verify Vercel Hobby eligibility, quota and deployment workflow; actual hosting URL, browser coverage and quality results pending implementation. |

## 12.2 Change control

Maintain this SRS in the repository with version history. A change request records ID, requester, rationale, affected requirements/tests, academic impact, owner and decision. The maintainer coordinates team approval; instructor approval is necessary for deviations from the handout. Update RTM, content schemas and tests together. Version 1.0 is proposed; record approval date when confirmed.

## 12.3 References

[R1] SSE 313. “Final Project: Literary Studies Digital Portfolio and Critical Hub Website.” Gasal 2026, 3 pp. Course handout (final project gasal26.docx).

[R2] Nielsen Norman Group. “Menu-Design Checklist: 17 UX Guidelines.” https://www.nngroup.com/articles/menu-design/

[R3] Astro Docs. “Content Collections”; “Islands Architecture.” https://docs.astro.build/en/guides/content-collections/ ; https://docs.astro.build/en/concepts/islands/

[R4] Pagefind. “Getting Started.” https://pagefind.app/docs/

[R5] Leaflet. “API Reference.” https://leafletjs.com/reference.html (use the stable release documentation, not a prerelease API).

<!-- PAGE -->
# 12. References (continued)

[R6] W3C. Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/

[R7] Google, web.dev. “Web Vitals.” https://web.dev/articles/vitals

[R8] Vercel. “Hobby Plan”; “Troubleshoot Project Collaboration.” https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/deployments/troubleshoot-project-collaboration

[R9] Google Search Central. “SEO Starter Guide”; “Build and Submit a Sitemap”; “Article Structured Data.” https://developers.google.com/search/docs/fundamentals/seo-starter-guide ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/appearance/structured-data/article

[R10] MLA Style Center. “In-Text Citations: An Overview.” https://style.mla.org/in-text-citations-overview/

[R11] The Chicago Manual of Style. “Chicago-Style Citation Quick Guide.” https://www.chicagomanualofstyle.org/tools_citationguide.html

External references verified 30 November 2026. Reference labels are for SRS traceability; publication citation style is governed separately by BR-07.

## 12.4 Baseline review record

| Role | Approval status |
|---|---|
| Maintainer / product owner | Pending review of this document. |
| Other three contributors | Pending confirmation of scope, content ownership and schedule. |
| Instructor | Required only for academic ambiguities or deviations; no approval assumed. |

**End of specification.**
