# Finance Dashboard (Frontend-Only)

A lightweight, frontend-only Finance Dashboard inspired by SAP Fiori and S/4HANA Finance. It showcases KPI tiles, a revenue vs. expense chart, and a drill‑down transactions page with search and filtering. All data is simulated via mock JSON files so the app runs without any backend.

Live Preview and deployment are supported in v0/Vercel with zero config.

## Highlights

- Fiori-style KPI tiles for AP, AR, and Cash
- Revenue vs. Expense visualization
- Drill‑down transactions table with search and filters (Type, Status, Category)
- Responsive top navigation (sticky Navbar with active link highlighting)
- Fully client-side: data from `/public/data/*.json`
- Clean, accessible UI with Tailwind CSS
- Recharts for charts (first-class supported here)

## Tech

- Next.js (App Router)
- Tailwind CSS (v4)
- Recharts
- SWR for fetching/caching mock data

## Getting Started

Option A — v0/Vercel (recommended for interview):
- Open the project preview in v0.
- Click Publish to deploy to Vercel.
- The app uses frontend-only JSON files; no environment variables or backend services needed.

Option B — Local Next.js:
1. Clone the repo
2. Install deps: `pnpm install` (or `npm install` / `yarn`)
3. Run: `pnpm dev` and open http://localhost:3000

If you see empty data locally, ensure the JSON files exist under `public/data/`.

## Project Structure

- `app/layout.tsx` — App shell with global Navbar and layout container
- `app/page.tsx` — Dashboard with KPI tiles and the Revenue vs Expense chart
- `app/transactions/page.tsx` — Transactions drill‑down
- `components/navbar.tsx` — Responsive, accessible Navbar
- `components/kpi-tile.tsx` — KPI tile component
- `components/revenue-expense-chart.tsx` — Chart component using Recharts
- `components/transactions-table.tsx` — Search and filterable table
- `public/data/*.json` — Mock data (KPIs, chart data, and transactions)

## Design Notes

Color palette (3–5 colors):
- Primary: Blue (buttons, data series)
- Neutrals: White, Slate (backgrounds, text)
- Accents: Green (positive), Red (negative)

Typography:
- Geist Sans and Mono via Next Fonts
- Use `font-sans`, generous spacing, accessible contrast

## What This Demonstrates

- Recreating SAP Fiori design principles (clean, tile-based UI)
- Implementing finance KPIs and dashboard visualizations
- Working with mock datasets to simulate S/4HANA workflows
- Building scalable frontend UIs with drill‑down navigation
