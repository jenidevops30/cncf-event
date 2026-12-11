# Architecture Overview

## Presentation Engine (`src/App.tsx`)
- Renders the active slide from `SLIDES` (`src/data/slides.ts`) inside a `<Suspense>` boundary.
- Synchronizes slide index with `window.location.hash` (`#slide-1` through `#slide-18`) using `pushState` for user navigation and `hashchange`/`popstate` listeners for browser Back/Forward.
- Routes `?poll=1` to `PollFormPage` (`src/components/PollFormPage.tsx`).

## Slide Registry (`src/data/slides.ts`)
- All 18 slides are lazy-loaded via `React.lazy()`.
- Slide metadata (`title`, `sectionLabel`, `durationMinutes`, `presenterNotes`) is exported synchronously so **Slide Overview** and **Presenter Notes** work without loading slide chunks.

## Poll & Quiz
- **Audience Poll (`src/data/pollStore.ts`)**: Uses `localStorage` + `BroadcastChannel` for same-browser/same-origin synchronization between `?poll=1` and Slide 2.
- **Knowledge Quiz (`src/slides/Slide15Quiz.tsx`)**: 5-question interactive quiz with immediate feedback and score tracking.

## Offline & Service Worker (`public/sw.js`)
- Registered only in production (`import.meta.env.PROD`) in `src/main.tsx`.
- Pre-caches `/`, `/index.html`, and `/favicon.svg` on install, and runtime-caches same-origin JS/CSS assets on fetch.
