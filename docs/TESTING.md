# Testing Guide

## Setup
Playwright (`@playwright/test`) is configured in `playwright.config.ts` targeting Chromium against `npm run preview -- --port 4173`.

## Commands
```powershell
npm run test:e2e         # Run all 16 E2E tests
npm run test:e2e:ui      # Open Playwright interactive UI
npm run test:e2e:report  # View HTML test report
```

## Test Suites (`tests/`)
- `presentation.spec.ts`: All 18 slides render, keyboard/button navigation, 0 page errors.
- `navigation.spec.ts`: URL hash (`#slide-1`, `#slide-10`, `#slide-18`), reload preservation, Back/Forward, `?poll=1`.
- `presenter.spec.ts`: Presenter notes (`N`), Slide Overview (`O`), `Escape`, timer/control buttons.
- `interactions.spec.ts`: 2-page `BroadcastChannel`/`localStorage` poll sync, 5-question quiz, code blocks.
- `responsive.spec.ts`: `1920×1080`, `1366×768`, `1024×768` viewports with 0 horizontal overflow.
- `offline.spec.ts`: Service Worker activation, offline reload, offline presenter notes.
