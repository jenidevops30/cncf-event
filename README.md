# Getting Started with Docker and Containers — CNCF Community Session

An interactive, 45-minute browser-based conference presentation built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Technology Stack
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4
- **UI & Diagrams**: Framer Motion, Lucide React, `prism-react-renderer`, `qrcode.react`
- **Testing**: Playwright (Chromium)
- **Offline**: Production-only Service Worker (`public/sw.js`) + system font fallbacks

## Quick Start
```powershell
npm ci
npm run dev          # Development server (http://localhost:5173)
npm run build        # Production build -> dist/
npm run preview      # Production preview (http://localhost:4173)
npm run test:e2e     # Run Playwright E2E suite
```

## Keyboard Shortcuts
- `ArrowRight` / `Space`: Next slide
- `ArrowLeft`: Previous slide
- `N`: Toggle Presenter Notes
- `O`: Toggle Slide Overview
- `F`: Toggle Fullscreen
- `Escape`: Close overlays

## Documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Presentation engine, hash sync, poll, and Service Worker
- [TESTING.md](./TESTING.md) — Playwright setup, suites, and offline testing
- [release/DEMO-GUIDE.md](./release/DEMO-GUIDE.md) — Live Docker single-stage & multi-stage demos
- [release/PRESENTATION-RUNBOOK.md](./release/PRESENTATION-RUNBOOK.md) — 45-minute speaker runbook
- [FINAL-HANDOVER.md](./FINAL-HANDOVER.md) — Final project handover report

## Attribution
- Design refinement workflow guided by **Unslop** (Damir Sokolovsky, CC BY 4.0).
"# cncf-event" 
