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

## Admin Panel (`/admin`)

Open `https://grow-up-five-dun.vercel.app/admin` and sign in with the passcode `growup2026` (change it by setting `VITE_ADMIN_PASSCODE` in Vercel → Settings → Environment Variables, then redeploy).

From the admin panel you can add, edit, delete and reorder:
- Learning Modules (with syllabus)
- Live Learning Sessions
- "What You Will Learn" outcomes
- Market Categories
- FAQs
- Ticker Strip items
- Site settings (Telegram URL, contact email, hero subtitle, golden CTA text, announcement bar, risk disclaimer)

Changes save immediately in your browser. To make them live for every visitor:
1. Open **Publish & Backup** in the admin panel.
2. Create a fine-grained GitHub token with **Contents: Read and write** for the `grow-up` repo and paste it in the admin panel.
3. Click **Publish Changes Now** — this updates `src/data/admin-content.json` in GitHub and Vercel automatically redeploys the site.
4. You can also **Download / Copy / Import JSON** to back up or restore your content.

> Note: This is a client-side admin for a static site (no server/database). The passcode only gates the UI in the browser; for private multi-user authentication, connect a backend such as Supabase or Firebase.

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
