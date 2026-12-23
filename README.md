# SLEEP WITH SON — มานอนกับพี่สน (`SON WELLNESS`)

Flagship luxury sleep wellness web experience for **Son Yuke Songpaisan** (`@sonyuke`), uniting the **10-Pillar SON Sleep Method**, 5-star hotel ballroom deep rest events, and **SON Sleep AI** (powered by WOBR AI & DEEP PEACE).

## Features

- **Trilingual Experience (`TH` / `EN` / `中文`):** Instant switching between Thai (*มานอนกับพี่สน*), English (*Sleep with Son*), and Chinese (*与SON一起好好睡*).
- **10-Pillar SON Sleep Method Explorer:** Interactive curriculum overview across Sleep Science, Breathwork, Sound Relaxation, Sleep Meditation, Sleep Yoga, Aromatherapy, Self-Massage, Sleep Nutrition, Sleep Environment, and Sleep Tech/AI.
- **4-Hour Immersive Event Schedule (`13:00 – 17:00`):** Full ballroom itinerary highlighting the `16:20` collective Deep Rest climax.
- **Interactive SON Sleep AI Sanctuary:**
  - Live **4-7-8 Guided Breathwork Pacer** with smooth visual cadence and cycle counter.
  - **1-Minute Sleep Readiness Assessment Quiz** with personalized recommendations.
  - **SON Sleep AI App Concept Showcase** (Score 84, 7h 42m, 58 bpm, Awake/REM/Light/Deep stages).
- **Packages & Pre-Registration:** Flagship passes (`฿4,590` / `฿39,900` / `฿59,000`) plus expandable 8-tier full program menu and interactive Waitlist / Sponsor inquiry modal.
- **Unlisted Executive Pitch Deck (`/pitch`):** Separate `noindex` route featuring a live **Event Revenue & Margin Calculator**, **SON WELLNESS Business Ecosystem SVG**, **90-Day Launch Plan**, and **12 Sponsor Categories**.

## Routes

| Route | Audience | Purpose |
| :--- | :--- | :--- |
| `/` | Public guests, fans & sponsors | Flagship luxury wellness landing page & priority registration |
| `/pitch` | Executive team, Son & partners | Unlisted business model calculator, 90-day roadmap & sponsor pitch |

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Nocturnal sanctuary design tokens & responsive CSS
│   ├── layout.tsx           # Root layout, Google Fonts & OpenGraph metadata
│   ├── page.tsx             # Public landing page (/)
│   └── pitch/page.tsx       # Unlisted executive pitch page (/pitch)
├── components/              # Modular UI & interactive client components
└── data/                    # Trilingual copy, 10 pillars, packages & pitch data
public/images/               # Editorial imagery & portraits (easy 1-file swap)
```

## Swapping Official Portraits

To replace the hero or meditation portrait with raw official photos from `@sonyuke`:
- Replace `public/images/son-portrait.webp` (3:4 portrait)
- Replace `public/images/son-breathwork.webp` (4:3 landscape)

## Running Locally & Deploying to Vercel

```bash
npm install
npm run dev
```

To deploy on **Vercel** without purchasing a custom domain:
1. Sign in at [vercel.com](https://vercel.com) with GitHub (`HOFFMANCORE`).
2. Click **Add New → Project** and import `HOFFMANCORE/sleep-with-son`.
3. Click **Deploy** — Vercel builds Next.js automatically and provides a live `*.vercel.app` URL (and auto-redeploys on every `git push`).
