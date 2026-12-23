# SLEEP WITH SON — มานอนกับพี่สน (`SON WELLNESS`)

Flagship multi-page luxury sleep wellness web application for **Son Yuke Songpaisan** (`@sonyuke`), uniting the **10-Pillar SON Sleep Method**, 5-star hotel ballroom deep rest events, **SON Sleep Lab**, **Per-Device Health Telemetry (`/devices/[id]`)**, and **Sleep Nutrition Lab**.

## Multi-Page Architecture

Every section is a dedicated Next.js App Router page with shared Back (`← ย้อนกลับ`), Home (`หน้าแรก`), breadcrumb navigation, and a mobile quick-return dock:

| Route | Purpose |
| :--- | :--- |
| `/` | Decluttered flagship portal with frameless Son cutout Hero, sharp keywords & 6-page visual gateway |
| `/method` | All 10 SON Sleep Method disciplines with 10 unique 1-to-1 matched Son Yuke portraits & category filters |
| `/experience` | 4-Hour 5-Star Ballroom Sanctuary schedule (filterable by phase) & Private Sleep Kit breakdown |
| `/sleep-ai` | Interactive 24/7 AI Sleep Coach Chat, adaptive Tonight Routine + Web Audio Soundscape Player & Sleep Diary |
| `/sleep-lab` | Guided Breathing Studio (`4-7-8` / `4-4-4-4` + Tibetan Singing Bowl Web Audio), 1-Min Quiz & 7-Day Plan |
| `/devices` | Interactive Smartwatch & EEG Hub (Apple Watch, Garmin, Oura Ring, Fitbit, Muse/BrainCo EEG) |
| `/devices/[id]` | Device-tailored interactive health dashboard (4 clickable KPIs, hourly stage hypnogram, 7d/30d trends & EEG wave simulator) |
| `/nutrition` | Bedtime/Caffeine Cutoff Clock Calculator, filterable Sleep Food Explorer & Tonight's Meal Score Builder |
| `/packages` | Modular tabs for Flagship Passes (`฿4,590` / `฿39,900` / `฿59,000`), 8 Program Tiers & SON Sleep Collection |
| `/pitch` | Unlisted (`noindex`) executive pitch deck with live Event Revenue/Margin Calculator & 90-day roadmap |

## Running Locally & Deploying

```bash
npm install
npm run dev
```

Push to `main` on GitHub (`HOFFMANCORE/sleep-with-son`) for automatic production deployment on Vercel (`https://sleep-with-son.vercel.app`).
