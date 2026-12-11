# Getting Started with Docker and Containers — CNCF Community Session

An interactive, 45-minute browser-based conference presentation built for a CNCF community session hosted by VideoSDK.

## Technology Stack
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4
- **UI & Motion**: Framer Motion, Lucide React, `prism-react-renderer`, `qrcode.react`
- **Testing**: Playwright (Chromium)
- **Offline**: Production-only Service Worker (`public/sw.js`) + system font fallbacks

## Prerequisites
- Node.js 20+ and npm

## Installation & Commands
```powershell
npm install
npm run dev          # Local development server (http://localhost:5173)
npm run build        # Production static build -> dist/
npm run preview      # Production preview server (http://localhost:4173)
npm run test:e2e     # Run Playwright E2E suite
npm run test:e2e:ui  # Run Playwright UI mode
```

## Keyboard Shortcuts
- `ArrowRight` / `Space`: Next slide
- `ArrowLeft`: Previous slide
- `N`: Toggle Presenter Notes
- `O`: Toggle Slide Overview
- `F`: Toggle Fullscreen
- `Escape`: Close Presenter Notes or Slide Overview

## Offline Usage
1. Build and serve the production app (`npm run build && npm run preview`).
2. Open the presentation while online and visit the slides you plan to present so the Service Worker caches their lazy chunks.
3. Subsequent reloads and visited slides work offline.

## Poll Limitations
- The Audience Poll (`?poll=1`) uses `localStorage` and `BroadcastChannel` for same-browser/same-origin synchronization.
- Cross-device voting from audience phones is not supported without a backend or network relay.

## Troubleshooting
- **Blank slide offline**: Ensure the slide was visited once while online after the Service Worker activated.
- **Port 4173 in use**: Pass `-- --port 4174` to `npm run preview`.
