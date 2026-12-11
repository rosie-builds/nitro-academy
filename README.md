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

### Home, Arabic (default, RTL)

![Home page in Arabic](screenshots/01-home-ar-desktop.png)
Arabic loads first: RTL layout, El Messiri headings over IBM Plex Sans Arabic body text, the instructor portrait as the lesson player.

### Home, English

![Home page in English](screenshots/02-home-en-desktop.png)
The toggle flips direction, swaps every string and persists in localStorage.

### Courses catalogue

![Courses catalogue](screenshots/03-courses-en-desktop.png)
Ten courses, live search, track chips, level and language filters, sorting.

![Courses filtered to the AI track](screenshots/04-courses-filter-en-desktop.png)
Filtering to "AI & automation" narrows the list to two courses and the count and reset control update.

### Course page

![Course page](screenshots/05-course-en-desktop.png)
Outcomes, facts, the free-preview control and a sticky price card with the demo enrolment note.

### Curriculum

![Curriculum accordion](screenshots/06-curriculum-en-desktop.png)
Four modules per course, lesson durations, a free-preview lesson and locked lessons.

### About

![About page in Arabic](screenshots/07-about-ar-desktop.png)
His story, the portrait he sent, and the work listed on his portfolio.

### Pricing

![Pricing page](screenshots/08-pricing-en-desktop.png)
Monthly and yearly toggle, three plans, FAQ below.

### Free lesson

![Free lesson page in Arabic](screenshots/09-free-ar-desktop.png)
A full free lesson plus the lead form with track interest and newsletter opt-in.

### Contact and booking

![Contact page](screenshots/10-contact-en-desktop.png)
Day and time chips pick a session; submitting returns a demo reference.

### Mobile

![Home on mobile in Arabic](screenshots/11-home-ar-mobile.png)
390px, Arabic: hero copy, 2x2 stats and the player card.

![Course page on mobile](screenshots/12-course-en-mobile.png)
390px, English: the course hero stacks and the price card follows.

![Offline page](screenshots/13-offline-en-mobile.png)
The service worker's offline fallback, cached and reachable without a connection.


## Notes

- All imagery except the instructor portrait is AI-generated for this build; the portrait is the photo Mohamed sent for the platform.
- Forms are simulated end to end and never send data anywhere.
