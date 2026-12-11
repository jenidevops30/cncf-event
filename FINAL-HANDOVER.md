# Final Project Handover — Getting Started with Docker and Containers

## 1. Project Overview
A 45-minute interactive conference presentation for a CNCF community session hosted by VideoSDK, built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## 2. Repository Structure
- `public/`: `favicon.svg`, `sw.js` (production Service Worker)
- `src/`: `App.tsx`, `main.tsx`, `index.css`, `components/`, `data/`, `slides/` (18 slides), `types/`
- `tests/`: 6 Playwright E2E test suites (16 tests)
- `release/`: `README.md`, `DEMO-GUIDE.md`, `PRESENTATION-RUNBOOK.md`, `SPEAKER-NOTES.md`, `DOCKER-DEMO-CHECKLIST.md`, `CONFERENCE-READINESS-CHECKLIST.md`, `RELEASE-REPORT.md`, `FINAL-REHEARSAL-REPORT.md`

## 3. Setup, Build & Test
```powershell
npm ci
npm run build
npm run test:e2e
```

## 4. Known Limitations
- **QR Poll**: Uses `localStorage` + `BroadcastChannel` (same-browser/same-origin sync only; no cross-device backend).
- **Offline**: Requires one prior online load while controlled by the Service Worker.
- **Live Docker Demo**: Docker CLI `29.10.1` is installed on the host, but live `docker build` / `docker run` of a sample app was not executed in this session.
