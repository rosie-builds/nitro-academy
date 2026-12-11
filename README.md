# Nitro Academy — أكاديمية نايترو

A bilingual (Arabic / English) teaching platform built as a demo for **Mohamed Nitro**, a freelance programmer in Egypt who teaches programming, SaaS, AI and vibe coding. Benchmark: [abdelwahabhegazy.com](https://abdelwahabhegazy.com/) — this build goes further with real course structure, filters, interactive pieces and full RTL support.

**Live:** https://rosie-builds.github.io/nitro-academy/

> Demo build. Every course, price, statistic and testimonial is sample content written for this portfolio piece. No real certificates, accreditations or client logos appear anywhere.

## What is in it

- **10 courses** across four tracks (programming, SaaS, AI and automation, vibe coding) with 160 lessons in a 4-module curriculum each.
- **Home:** hero with the instructor portrait, what he teaches, featured courses, an interactive three-question track finder, stats, how learning works, testimonials, newsletter CTA.
- **Courses:** live search, track chips, level and language filters, sorting, result count, empty state.
- **Course pages:** outcomes, accordion curriculum with a free-preview lesson, sticky price card, enrolment dialog with a demo reference, instructor card, course FAQ, related courses.
- **About:** his story, his portrait, what he has built, how he teaches.
- **Pricing:** monthly/yearly toggle, three plans, FAQ.
- **Free lesson:** lead form with track interest and newsletter opt-in.
- **Contact:** session booking with day and time chips, demo reference on submit.
- **404 and offline** pages, both bilingual.

## Stack

Next.js 15 App Router with `output: 'export'` (static, GitHub Pages ready), React 19, framer-motion animations gated on `prefers-reduced-motion`, hand-written CSS design system, self-hosted fonts (El Messiri + IBM Plex Sans Arabic for Arabic, Space Grotesk + Inter for Latin), PWA (manifest, maskable icons, service worker with an offline fallback), and a typed Arabic/English dictionary so both languages are complete rather than half-translated.

Arabic is the default language with `dir="rtl"`; the toggle in the header flips direction, swaps every string, and persists in `localStorage`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000/nitro-academy
npm run build   # static export into out/
```

`basePath` is `/nitro-academy` in `next.config.mjs`; change it if you deploy under another repository name.

## Deploy

```bash
npm run build
cd out && touch .nojekyll
git init -b gh-pages && git add -A && git commit -m "static export"
git push https://x-access-token:<TOKEN>@github.com/rosie-builds/nitro-academy.git gh-pages --force
```

GitHub Pages serves the `gh-pages` branch.

## Screenshots

Captured on the live URL at 1440 and 390 in both languages.

<!-- SCREENSHOTS -->

## Notes

- All imagery except the instructor portrait is AI-generated for this build; the portrait is the photo Mohamed sent for the platform.
- Forms are simulated end to end and never send data anywhere.
