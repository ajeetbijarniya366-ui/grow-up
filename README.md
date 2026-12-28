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

## Member Login / Sign Up

Visitors must sign up or log in once before viewing the website (`src/components/MemberGate.jsx`).
- `POST /api/auth/register` — creates an account (scrypt-hashed password) and sets a signed HttpOnly session cookie.
- `POST /api/auth/login` — verifies credentials and sets the cookie.
- `GET /api/auth/me` — checks the session; `POST /api/auth/logout` clears it.
- User accounts are stored in a separate file (`growup-users.json`) in the same private gist, alongside content (`growup-content.json`).
- Signed-in members can log out from the footer.

## Admin Panel (`/admin`) — Dynamic Backend

Open `https://grow-up-five-dun.vercel.app/admin` and sign in with the passcode `growup2026`.

Authentication and content storage are handled **server-side** by Vercel Functions in `api/`:
- `POST /api/login` verifies the passcode on the server and sets a signed `HttpOnly` session cookie.
- `GET /api/session` checks the session.
- `GET /api/content` returns the live content for all visitors.
- `PUT /api/content` (authenticated only) saves edits to a private GitHub Gist via `GITHUB_TOKEN`.

Server environment variables (already configured on Vercel):
- `ADMIN_PASSCODE` — admin login passcode (change in Vercel → Settings → Environment Variables)
- `SESSION_SECRET` — HMAC secret for session cookies
- `GITHUB_TOKEN` — server-only GitHub token with `gist` scope
- `CONTENT_GIST_ID` — ID of the private gist holding live content

From the admin panel you can add, edit, delete and reorder:
- Learning Modules (with syllabus)
- Live Learning Sessions
- "What You Will Learn" outcomes
- Market Categories
- FAQs
- Ticker Strip items
- Latest Updates & Notes (live learning feed shown on the home page)
- Site settings (Telegram URL, contact email, hero subtitle, golden CTA text, announcement bar, risk disclaimer)

Every edit auto-saves to the backend in ~1 second and appears immediately for all visitors — no redeploy needed. Visitor pages auto-sync with `/api/content` every 20 seconds and on tab focus, so changes show up live without refreshing. The page also shows live learner/module/session counts (`/api/stats`), an IST live pulse with rotating educational notes, personalized welcome for signed-in members, and live countdowns to the next session. **Live Backend & Backup** also offers manual sync, JSON download/copy/import and reset to defaults.

For local backend testing, run `npx vercel dev` with the same env vars in `.env.local`.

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
