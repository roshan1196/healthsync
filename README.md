# HealthSync — Upgraded Demo (Multi-page, Animations + Charts)

This project is a ready-to-run React + Vite demo for HealthSync with mocked backend services (localStorage).
It includes Framer Motion animations and Recharts charts.

## Quick start

1. Unzip or open the project folder:
```bash
cd healthsync-upgraded
npm install
```

2. Run the dev server:
```bash
npm run dev
```
Open http://localhost:5173

## Build & Deploy to GitHub Pages

1. Unzip and edit `package.json` to set the homepage URL:
```
https://<your-github-username>.github.io/healthsync-upgraded
```

2. Then run:
```bash
npm install
npm run deploy
```

This publishes the `dist` folder to the `gh-pages` branch.

## Notes

- Backend is mocked. Replace `src/services/*` with real API integrations when ready.
- Logo is included at `src/assets/logo.png` (sourced from the uploaded image if available).
