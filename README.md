# 🏁 Trackline

A multi-sport analytics dashboard for **athletics, basketball, Formula 1, and football**
(Premier League, La Liga, Bundesliga, Serie A, Ligue 1, and the Champions League).

Fixtures, standings, and analytics — all fetched live from public REST APIs, straight
from the browser. No backend.

**[Live demo →](https://kriith.github.io/Multi-Sport-Events-Analytics-Dashboard/)**

![Stack](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Stack](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![Stack](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Stack](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- 🏟️ Upcoming fixtures across every sport, plus a live-style ticker on the homepage
- 🏆 Full league standings for all six football competitions, the NBA form guide, and F1 driver/constructor championships
- 📊 Season analytics — points, goals, wins, results breakdowns — powered by Recharts
- 🔗 Everything is clickable: fixtures and teams link through to their own detail pages
- 🌗 Light & dark mode
- ♿ Built with WCAG 2.2 in mind: keyboard navigation, skip link, screen-reader chart summaries, reduced-motion support

## Quick start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Data sources

| Sport | Source |
|---|---|
| Football, Basketball, Athletics | [TheSportsDB](https://www.thesportsdb.com/) (free public API) |
| Formula 1 | [Jolpica-F1](https://github.com/jolpica/jolpica-f1) (Ergast-compatible) |

## Tech stack

React 19 · TypeScript · Vite · React Router · Recharts · Tailwind CSS

## Deployment

Deploys automatically to GitHub Pages via `.github/workflows/deploy.yml` on every
push to `main`/`master`. To set it up on your own fork:

1. **Settings → Pages → Source** → choose **GitHub Actions**
2. Push to `main` — the workflow builds and publishes the site
3. Update `base` in `vite.config.ts` (and `homepage` in `package.json`) if your repo
   name differs from `Multi-Sport-Events-Analytics-Dashboard`

Site blank after deploying? Check the **Actions** tab for a failed run first — that's
almost always the real error.

## Project structure

```
src/
├── config/        API base URLs, league IDs
├── types/         TypeScript models
├── services/      One file per sport — all REST calls live here
├── utils/         Normalization, analytics, formatting helpers
├── hooks/         Shared data-fetching hooks
├── context/       Theme (light/dark) provider
├── components/    layout · common · fixtures · standings · analytics
├── pages/         One file per route
└── router.tsx     Route table (lazy-loaded per page)
```

---

Built with Claude.
