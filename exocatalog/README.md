# ExoCatalog

Fast, accessible React + TypeScript catalog of confirmed exoplanets using NASA Exoplanet Archive (TAP, `ps` table).

## Tech
- Next.js App Router, TypeScript, TailwindCSS
- React Query for client caching
- 3D viz via `@react-three/fiber` with 2D SVG fallback
- Jest + RTL unit tests, Playwright E2E (+ axe a11y checks)
- GitHub Actions CI, deploy to Vercel

## Data
- Primary source: NASA Exoplanet Archive, Planetary Systems (`ps`) table.
- Ingestion: `npm run ingest` fetches TAP JSON, normalizes to `Planet` schema, computes analog and habitable-zone flag, writes `data/cache/planets.json`.
- Endpoints:
  - `GET /api/planets` returns cached JSON if present, else live TAP fetch (with citation object)
  - `GET /api/search` proxies ADQL with filters: `q`, `radiusEarthMin/Max`, `periodMin/Max`, `discoveryYearMin/Max`

## Habitable zone
- Conservative bounds approximated using stellar luminosity L (solar units): inner ≈ 0.95·√L AU; outer ≈ 1.67·√L AU.
- If `st_lum` missing, estimate L from `st_rad` and `st_teff`: L ≈ R^2·(T/5772)^4.
- Source: Kasting/Kopparapu approximations.

## Analog categories
- Configurable thresholds in `src/config/analogs.ts` (defaults):
  - Earth: R ≤ 1.5 R⊕
  - Neptune: 1.5–3.5 R⊕
  - Jupiter: R ≥ 6 R⊕

## Development
```
npm i
npm run dev
```
Run tests:
```
npm run test
npm run e2e
```
Run ingestion:
```
npm run ingest
```

## Deployment
- Vercel: standard Next.js build. Add a nightly cron job (Vercel Scheduled Functions or GitHub Actions + Vercel token) to run `npm run ingest` and commit/cache artifact as needed.

## Accessibility & performance
- Mobile-first, WCAG AA contrast, semantic labels and roles, keyboard focus states.
- Lighthouse-optimized: minimal client JS, React Query caching, server routes, CSV/JSON export.

## Citation
- NASA Exoplanet Archive, IPAC/Caltech. Include access date and the `ps` table in citations.
