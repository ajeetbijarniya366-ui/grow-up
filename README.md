# GROW UP — Stock Market Education Landing Page

A premium, responsive React + Vite + Tailwind CSS landing page for **GROW UP**, a stock market education brand.

## Quick start

```bash
cd grow
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Before publishing

1. Open `src/config/site.js` and replace:
   - `telegramUrl` → your real Telegram channel / invite link (used by every "Join Telegram" button)
   - `email` → your real contact email
   - `domain` → your real domain (also update canonical/OG URLs in `index.html`)
2. Update `index.html` meta tags and JSON-LD `sameAs` with your real social/community links.
3. The contact form validates input client-side and opens a prefilled email via `mailto:` on success. Connect a form backend (e.g. Formspree) if you want submissions stored on a server.

## Structure

```text
grow/
├── index.html                  SEO meta tags, fonts, favicon, JSON-LD
├── public/favicon.svg
├── public/images/         Local stock market photos (Unsplash, free license)
├── src/
│   ├── App.jsx                 Page composition
│   ├── index.css               Tailwind v4 theme, utilities, animations
│   ├── config/site.js          Brand config (Telegram link, email, disclaimer)
│   ├── data/content.js         All copy, modules, sessions, FAQs, legal docs
│   └── components/
│       ├── Navbar.jsx          Sticky responsive navigation
│       ├── Hero.jsx            Hero copy + CTAs
│       ├── MarketChartIllustration.jsx  Animated SVG chart + bull/bear visuals
│       ├── TickerStrip.jsx     Animated educational marquee
│       ├── MarketCategories.jsx
│       ├── WhatYouWillLearn.jsx
│       ├── About.jsx
│       ├── LearningModules.jsx Modules with syllabus modal
│       ├── LiveSessions.jsx
│       ├── HowItWorks.jsx
│       ├── TelegramCTA.jsx
│       ├── FAQ.jsx             Interactive accordion
│       ├── Contact.jsx         Validated contact form
│       ├── RiskDisclaimer.jsx
│       ├── Footer.jsx          Legal modals + navigation
│       ├── Logo.jsx
│       └── ui/                 Reusable Reveal, Button, Modal, Icon, SectionHeading
```

## Visuals & animation

- Local market photography in `public/images/` (sourced from Unsplash under the Unsplash License) keeps image loading fast with no external hotlinks.
- Framer Motion scroll reveals, staggered card grids, scroll progress bar, parallax showcase photo, animated counters, button sheen/glow and CSS marquee/float animations.
- `prefers-reduced-motion` is respected across CSS and Framer Motion animations.
- Fluid typography (`clamp`) and responsive breakpoints cover phone (320px+), tablet, laptop and desktop.

## Note

All charts and index figures shown are illustrative educational visuals, not live market data or trading signals. GROW UP provides educational information only and does not guarantee profits or returns.
