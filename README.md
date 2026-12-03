# Literary Hub

A static, read-only literary magazine and course portfolio for **SSE 313 · Topics in Literary Studies (Gasal 2026)**. Built with Astro, TypeScript, Tailwind CSS, Pagefind and Leaflet.

- Public reader: articles, reflections, a literary map and search.
- Academic reviewer: four signed reflections, four literary encounters, one featured editorial and a separate group conclusion.
- Contributors: content lives in Markdown and is validated before every build.

The requirement baseline is [`Literary_Hub_SRS.md`](Literary_Hub_SRS.md). The product brief is [`PRODUCT.md`](PRODUCT.md). The SRS review and launch checklist are in [`docs/srs-analysis.md`](docs/srs-analysis.md).

## Requirements

- Node.js **22.12+ and < 23** (Astro 6; do not use odd-numbered releases)
- npm

Astro 7 requires Node ≥ 22.23.4, so this project stays on Astro 6.4.8. Tailwind's Vite plugin is pinned to Vite 7 through the root `vite` dependency; removing that pin produces a build error.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321 — search index is unavailable in dev
npm run build      # validate content → Astro build → Pagefind index
npm run preview    # serve dist; search works here
npm run validate   # content / cross-reference gate only
npm run check      # astro check (TypeScript + Astro diagnostics)
```

The production build fails if content is invalid. There is no separate CMS or API.

## Structure

```
src/
  content.config.ts       # content collection schema (Zod)
  content/publications/   # one Markdown file per publication
  data/                   # site.json, authors, categories, locations
  lib/content.ts          # lookup helpers, sorting, URLs, date formatting
  layouts/BaseLayout.astro
  components/             # header, footer, rows, share control, icons
  pages/                  # routes
  styles/global.css       # design system and page styles
public/
  geo/world-110m.geojson  # Natural Earth 110m boundaries, quantized
  favicon.svg
scripts/validate-content.mjs
docs/srs-analysis.md
```

### Routes

`/` · `/articles` · `/articles/category/[category]` · `/articles/[slug]` · `/reflections` · `/reflections/[slug]` · `/literary-map` · `/about` · `/authors/[slug]` · `/search` · `/404`

## Add or edit a publication

Create a Markdown file in `src/content/publications/`. The filename becomes the slug.

```yaml
---
title: "Article title"
description: "One-sentence summary used in listings and metadata."
contentType: critical-analysis # critical-analysis | academic-reflection | literary-encounter | editorial | final-conclusion
authors: ["author-id"]
category: identity-society # required for critical analyses
courseModules: ["identity-society"]
tags: ["optional"]
publishedAt: 2026-12-10
draft: true
featured: false
locations: ["lorain-ohio"]
encounterOption: A # required only for literary-encounter
---

Body in Markdown. End critical analyses with an MLA `## Works Cited` section.
```

Rules enforced by `npm run validate`:

- unique slug, known author/category/location IDs, exactly one author for individual pieces
- critical analyses need a category and at least one course module
- literary encounters need option A or B
- future-dated published entries are rejected
- exactly one publication may be featured, and it must be an editorial
- no duplicate location references; coordinates must be in range

Drafts and future-dated entries are excluded from routes, listings, author pages, the map, search and the sitemap.

## Replace the demo content

The repo ships 15 synthetic publications so the design and build can be tested. While `demoMode` is `true` in `src/data/site.ts`:

- a red preview banner appears on every page,
- every page sends `noindex`,
- `robots.txt` disallows all crawlers,
- the sitemap is empty.

Before the 18 December 2026 submission:

1. Replace the four authors, names, student IDs and bios in `src/data/authors.json` (with consent for public IDs).
2. Replace or approve the 15 demo publications.
3. Set `demoMode: false` and update `url` in `src/data/site.ts`.
4. Run `npm run build` and deploy.

Student IDs are marked `data-pagefind-ignore` so Pagefind does not index them, per SRS BR-09. Do not remove those attributes.

## Data files

| File | Purpose |
|---|---|
| `src/data/site.ts` | Name, mission, course, term, citation style, URL, demo flag |
| `src/data/authors.json` | Four contributors: id, name, student ID, initials, bio, focus |
| `src/data/categories.json` | Five public categories mapped to course topics |
| `src/data/locations.json` | Verified literary locations, coordinates, context, source |

Map locations require a documented relation to a published text. Do not pin fictional or uncertain settings without labelling them.

## Map

Leaflet 1.9.4 renders local Natural Earth 110m boundaries from `public/geo/world-110m.geojson`. No tile server, geolocation permission or third-party request is used. The attribution appears in the map controls. The text list below the map is the accessible equivalent and works without JavaScript.

## Search

Pagefind indexes the generated HTML after `astro build`. Search therefore works in `npm run preview` and in production, not in the dev server. If the index is missing, the search page shows a fallback with links to the archive.

## Deploy

Vercel static hosting:

- Build command: `npm run build`
- Output directory: `dist`
- Node: 22.x
- Set the final URL in `src/data/site.ts`; canonical URLs, Open Graph URLs, sitemap and `robots.txt` derive from it.

Keep the previous deployment for rollback. Verify the deployed 404 status and HTTPS before submitting.

## Content and media

- Original writing and traceable citations only. Do not add fabricated citations or unlicensed images.
- Optional cover images need meaningful `alt` text and a credit when required.
- Citation baseline: MLA 9. Do not switch to Chicago until the instructor confirms it.
- No reading-time labels, course week numbers or profile photos.

## Known limitations

- The demo content is synthetic and must be replaced.
- No field performance, browser-matrix or full WCAG audit evidence is included.
- The site targets WCAG 2.2 AA; it does not claim certified conformance.
- The map shows five verified locations, not worldwide coverage.
- The visual identity is a proposed field-notebook/editorial direction, not a final brand decision.
