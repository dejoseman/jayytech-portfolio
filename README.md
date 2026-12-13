# JayyTech — Portfolio of Okechukwu Joseph

Personal portfolio of **Okechukwu Joseph** (JayyTech), full-stack developer and software engineer.

**Live:** https://jayytech-portfolio7.vercel.app/

![JayyTech portfolio social card](public/og-image.png)

## What's inside

- **Projects** taken from [github.com/dejoseman](https://github.com/dejoseman). Each description is written from the repository's source code. The site shows featured projects first, a "View all" collection, and an accessible case study for every project, with deep links (`/#project-<slug>`).
- **Certifications & Qualifications** with a keyboard-accessible certificate viewer. The section only appears once credentials have been verified and approved.
- **Skills** marked by evidence: used in public projects, or formal training.
- Deep-navy dark theme by default and an editorial light theme, with no flash on load, a saved preference, and support for reduced-motion settings.
- A dedicated phone layout (≤ 640px): projects as self-contained cards, compact lists, 44px touch targets and no sticky hover effects on touch screens.
- Original 3D hero artwork, rendered offline from `scripts/art` (no WebGL at runtime).
- Contact via EmailJS form, WhatsApp and email.
- SEO: canonical URL, Open Graph/Twitter cards, `ProfilePage` + `Person` and project `ItemList` structured data, sitemap and robots.

## Stack

React 19 · Vite 7 · CSS design tokens (Tailwind v4 base) · Geist + Geist Mono (self-hosted) · Lucide icons · EmailJS · Vercel

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint
npm run build        # production build → dist/
npm run preview
```

Copy `.env.example` to `.env` for local EmailJS and link settings. In production, set the same variables in Vercel.

## Content & maintenance

| Content | Where |
|---|---|
| Projects | `src/data/projects.js` |
| GitHub metadata (generated) | `src/data/github-metadata.json` ← `npm run sync:github` |
| Certifications | `src/data/certifications.js` + `public/certificates/` |
| About, skills, services, experience | `src/data/profile.js` |

See **[docs/MAINTAINING.md](docs/MAINTAINING.md)** for step-by-step guides: adding a project, choosing featured work, excluding a repository, adding a certificate with a privacy review, and deploying.

## Deployment

Vercel builds from this repository (`npm run build`, output `dist/`). `vercel.json` provides the single-page-app rewrite.

---

© Okechukwu Joseph · JayyTech. All rights reserved.
