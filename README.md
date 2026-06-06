# CS → Consulting

A field guide for **computer-science students breaking into consulting** — with two pathways
(Business and Technical/AI & Data), a path-chooser quiz, and guidance for the **GCC and abroad**.
Built as a fast static site with [Astro](https://astro.build), designed to be shared on LinkedIn.

## Quick start

```bash
npm install
npm run dev        # local dev server → http://localhost:4321
npm run build      # production build → ./dist
npm run preview    # preview the production build locally
```

Requires Node 18+ (developed on Node 26).

## How to edit the content

You almost never need to touch layout or design — **content lives in Markdown**:

```
src/content/
├── business/    # Business Consulting roadmap sections
├── technical/   # Technical Consulting roadmap sections
└── shared/      # Cross-cutting sections (meta-skill, GCC vs abroad, tools, glossary)
```

Each `.md` file is one section. The frontmatter controls ordering and presentation:

```yaml
---
title: The core skills to build
order: 2            # sections render in ascending order
icon: "🛠️"          # emoji shown next to the title
summary: One-line summary shown under the heading.
roleTags: ["AI", "Analytics", "Engineering"]   # optional, technical sections only
---
```

To add a section, drop in a new `.md` file with the next `order` number. To reorder, change the
numbers. The page picks it up automatically — no code changes.

### The bits to personalise

- **Your story callouts** — placeholder text lives directly in `src/pages/business.astro` and
  `src/pages/technical.astro` (search for `[Your story goes here.]`). Replace with your real
  CS-to-consulting story, GCC/abroad and all.
- **Your LinkedIn URL** — set `LINKEDIN` in `src/layouts/BaseLayout.astro`.
- **FAQ** — edit the `faqs` array in `src/pages/resources.astro`.
- **Comparison table** — edit the `rows` array in `src/components/ComparisonTable.astro`.
- **The quiz** — questions and scoring live in `src/components/PathQuiz.tsx`.

## Before you publish (important for LinkedIn)

1. Set `site` in `astro.config.mjs` to your final deployed URL — this makes the social-card image
   and links resolve absolutely.
2. The LinkedIn share card uses `public/og-image.png` (1200×630). A generated one is included;
   regenerate it by editing `public/og-image.svg` and re-exporting to PNG.
3. After deploying, validate the card with the
   [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Deploy (all free)

- **Vercel** — import the repo; framework auto-detected as Astro. Zero config.
- **Netlify** — build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — use `withastro/action`, and set `site` (+ `base` if served from a subpath)
  in `astro.config.mjs`.

## Structure

```
src/
├── layouts/BaseLayout.astro   # head, OG/meta tags, nav, footer
├── components/                # Hero, PathCard, StepTimeline, Step, CalloutStory,
│                              # ComparisonTable, FAQ, SkillBadge, PathQuiz (React island)
├── content/                   # all editable Markdown (see above)
├── pages/                     # index, business, technical, resources
└── styles/global.css          # design tokens & typography
```

Only the quiz ships JavaScript (hydrated on scroll); every other page is static HTML.
