# Trackline — Multi-Sport Analytics Dashboard

A UI-focused, single-page dashboard covering **athletics, basketball, Formula 1 and
football**: upcoming fixtures, standings and analytics for each. There is no backend —
every page calls public REST APIs directly from the browser.

## Stack

- **React 19 + TypeScript**, built with **Vite**
- **React Router** for client-side routing (`/`, `/football`, `/basketball`, `/f1`, `/athletics`)
- **Recharts** for the analytics charts
- **Tailwind CSS** for styling, driven by a small custom design-token set (see `tailwind.config.js`)
- No backend, no server-side API keys — everything runs client-side against free, public REST APIs

## Data sources

| Sport | Provider | Base URL | Notes |
|---|---|---|---|
| Football (Premier League) | [TheSportsDB](https://www.thesportsdb.com/) | `thesportsdb.com/api/v1/json/{key}` | Free public test key `123` by default |
| Basketball (NBA) | TheSportsDB | same | Uses win/loss instead of a points table (NBA has no points system) |
| Athletics (Wanda Diamond League) | TheSportsDB | same | Meet-based; no traditional standings table, so analytics are calendar/venue based |
| Formula 1 | [Jolpica-F1](https://github.com/jolpica/jolpica-f1) | `api.jolpi.ca/ergast/f1` | Open-source, Ergast-compatible successor to the retired Ergast API |

TheSportsDB's free key (`123`) is shared and rate-limited. If you have a premium key,
drop it into `.env` (see `.env.example`) as `VITE_SPORTSDB_KEY` — no code changes needed.

## Architecture

```
src/
├── config/api.config.ts       # base URLs, league IDs, season strings — the one place
│                               # to edit when a season rolls over or a provider changes
├── types/                     # TypeScript shapes for both raw API payloads and the
│                               # app's own normalized models
├── services/                  # one file per sport (+ httpClient.ts), each a thin
│                               # wrapper around fetch() that returns typed data
├── utils/
│   ├── normalize.ts           # provider-specific shapes -> NormalizedFixture
│   ├── analytics.ts           # derives chart-ready datasets from standings/results
│   ├── date.ts                # date formatting helpers
│   └── sportMeta.ts           # per-sport labels, colors, routes
├── hooks/
│   ├── useAsync.ts            # generic load/error/data hook used by every page
│   └── useAllUpcomingFixtures.ts  # aggregates all four sports for the homepage
├── components/
│   ├── layout/                 # Navbar, Footer, PageContainer, SportPageHeader
│   ├── common/                 # Loader, ErrorState, EmptyState, SectionHeader, StatCard
│   ├── fixtures/                # FixtureCard, FixtureList, Ticker
│   ├── standings/                # StandingsTable (team sports), F1StandingsTable
│   └── analytics/                # BarChartCard, LineChartCard, PieChartCard, ChartPanel
├── pages/
│   ├── Home.tsx                 # ticker + cross-sport upcoming fixtures + sport preview cards
│   ├── Football.tsx / Basketball.tsx / Athletics.tsx / F1.tsx
│   └── NotFound.tsx
├── router.tsx                   # route table
└── App.tsx                      # shell: navbar + <Outlet /> + footer
```

**Why this shape:** every sport page follows the same three-part contract — fixtures,
standings, analytics — so `services/`, `utils/analytics.ts` and the `components/`
folders are organized by *that* contract rather than duplicated per sport. Swapping a
data provider only touches its one `services/*Service.ts` file, because pages consume
the normalized types (`NormalizedFixture`, chart-ready `BarDatum`/`PieDatum`), not raw
API responses.

## Design

Dark "broadcast scoreboard" theme: near-black base, hairline borders, a condensed
display face (Bebas Neue) for headlines/scores, Inter for body copy, and JetBrains Mono
for data/labels. Each sport gets a distinct accent color (coral red / amber / violet /
green) that runs through nav pills, card accent bars, stat cards and charts, so you can
tell which sport you're looking at at a glance even scrolling fast.

## Getting started

```bash
npm install
cp .env.example .env   # optional — only needed for a premium TheSportsDB key
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This repo is preconfigured to deploy at `https://kriith.github.io/Multi-Sport-Events-Analytics-Dashboard/`:

- `vite.config.ts` sets `base: '/Multi-Sport-Events-Analytics-Dashboard/'` so every built
  asset URL resolves under that subpath instead of the domain root.
- The router uses `createHashRouter` (URLs look like `/#/football`) instead of a plain
  browser router, because GitHub Pages is a static file host with no server-side rewrite
  rule — a direct load of `/football` would 404 before React Router ever saw it. Hash
  routing keeps all navigation client-side and needs zero server config.
- `.github/workflows/deploy.yml` builds the app and publishes `dist/` to GitHub Pages on
  every push to `main`.

**One-time setup**, after pushing this repo to `kriith/Multi-Sport-Events-Analytics-Dashboard`:

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). The site
   publishes at `https://kriith.github.io/Multi-Sport-Events-Analytics-Dashboard/`.

**If the repo is ever renamed**, update `base` in `vite.config.ts` (and `homepage` in
`package.json`) to match the new repo name — GitHub Pages project sites are always
served from `https://<user>.github.io/<repo-name>/`.

**Deploying somewhere else?** Root-domain hosts (Vercel, Netlify, a custom domain) don't
need a subpath, so set `base: '/'` in `vite.config.ts`, and you can switch back to
`createBrowserRouter` in `src/router.tsx` for clean URLs without the `#`.

## Extending

- **Add a sport:** add a `SportKey`, an entry in `utils/sportMeta.ts`, a service file, a
  page, and a route in `router.tsx`.
- **Swap a provider:** edit `config/api.config.ts` and the relevant `services/*.ts` file;
  as long as it still returns `NormalizedFixture[]` / the expected table shape, nothing
  else needs to change.
- **Rate limits / CORS:** both providers are free and public. If you hit rate limits,
  get a premium TheSportsDB key, or add simple client-side caching in `httpClient.ts`.
