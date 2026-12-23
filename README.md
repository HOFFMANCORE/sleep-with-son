# SLEEP WITH SON — มานอนกับพี่สน (`SON WELLNESS`)

Flagship luxury sleep wellness web experience for **Son Yuke Songpaisan** (`@sonyuke`), uniting the **10-Pillar SON Sleep Method**, 5-star hotel ballroom deep rest events, **SON Sleep Lab**, **Sleep Nutrition Lab**, and **SON Sleep AI** (powered by WOBR AI & DEEP PEACE).

## Features

- **Dimensional Cutout Hero & Sharp Keywords:** Frameless transparent cutout of Son Yuke layered over oversized editorial typography with K2D Thin (`200`) × Bold (`700`) contrast across desktop and mobile.
- **Trilingual Experience (`TH` / `EN` / `中文`):** Persistent switching via shared `LocaleContext` across all public routes.
- **Multi-Portrait Editorial Showcase:** Six cohesive, unbranded editorial images of Son Yuke integrated across Hero, Philosophy, 10 Pillars, 4-Hour Event, Content Series, Sleep Lab, and Nutrition Lab.
- **Interactive Smartwatch & Health Wearable Mockup:** Simulated pairing flow for Apple Watch, Garmin, Oura Ring, Fitbit, and EEG Headband (Muse / BrainCo) with live SON Sleep AI biometric updates persisted across `/` and `/sleep-lab`.
- **Dedicated SON Sleep Lab (`/sleep-lab`):** Inline Wearable Sync Mockup, dual-mode Guided Breathing Studio (`4-7-8 Deep Sleep` & `4-4-4-4 Box Calm`) with optional Web Audio Tibetan Singing Bowl chime, 1-Min Sleep Quiz, and persistent **7-Day Sleep Blueprint** checklist.
- **Dedicated Sleep Nutrition Lab (`/nutrition`):** Interactive **Bedtime & Caffeine Cutoff Clock Calculator**, filterable **Sleep Food & Drink Explorer**, and live **Tonight's Sleep Meal Readiness Score**.
- **Unlisted Executive Pitch Deck (`/pitch`):** Separate `noindex` route featuring a live Event Revenue & Margin Calculator, Business Ecosystem SVG, 90-Day Roadmap, and 12 Sponsor Categories.

## Routes

| Route | Audience | Purpose |
| :--- | :--- | :--- |
| `/` | Public guests, fans & sponsors | Flagship landing page, 10 Pillars, Smartwatch demo & priority registration |
| `/sleep-lab` | Public interactive users | Smartwatch/EEG sync mockup, breathing & sound bowl studio, quiz & 7-day tracker |
| `/nutrition` | Public interactive users | Bedtime/caffeine cutoff calculator, sleep food guide & tonight's meal checker |
| `/pitch` | Executive team, Son & partners | Unlisted business model calculator, 90-day roadmap & sponsor pitch |

## Swapping Official Portraits

All editorial portraits live in `public/images/` as compact `.webp` assets for one-file swapping:
- `son-hero-cutout.webp` — Transparent studio cutout for Hero
- `son-portrait.webp` — Formal sanctuary portrait
- `son-breathwork.webp` — Breathwork & Sleep Lab hero
- `son-sound-bath.webp` — Tibetan singing bowl session
- `son-tea-ritual.webp` — Chamomile tea & Sleep Nutrition hero
- `son-sleep-yoga.webp` — Gentle bedtime stretching

## Running Locally & Deploying to Vercel

```bash
npm install
npm run dev
```

Push to `main` on GitHub (`HOFFMANCORE/sleep-with-son`) to trigger automatic production deployment on Vercel (`https://sleep-with-son.vercel.app`).
