# Getting Started with Docker and Containers — Cloud Native Community Surat

An interactive, browser-based conference presentation built for **Cloud Native Community Surat**, presented by **Jeni Patel**.

## Features
- **17 Interactive Slides** covering Container Fundamentals, Docker Architecture, Essential CLI Commands, Single-Stage vs. Multi-Stage Dockerfiles, Best Practices, Common Mistakes, Knowledge Check, and Thank You (with LinkedIn QR code).
- **Live Audience Poll (`?poll=1`) & Quiz (`?quiz=1`)** with scannable QR codes and same-browser/same-origin `BroadcastChannel` + `localStorage` sync (`?reset=1` clears saved data).
- **Presenter Tools**: Presenter Notes (`N`), Slide Overview (`O`), Fullscreen (`F`), URL hash sync (`#slide-1` – `#slide-17`), and keyboard navigation (`ArrowRight` / `Space` / `ArrowLeft`).
- **Offline Support**: Production-only Service Worker (`public/sw.js`) caches the app shell and visited slide chunks.

## Technology Stack
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4
- **UI & Diagrams**: Framer Motion, Lucide React, `prism-react-renderer`, `qrcode.react`
- **Testing**: Playwright (Chromium)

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
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Presentation engine, hash sync, poll, and Service Worker
- [docs/TESTING.md](./docs/TESTING.md) — Playwright setup, suites, and offline testing

## Attribution
- Design refinement workflow guided by **Unslop** (Damir Sokolovsky, CC BY 4.0).
