import { Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Maximize2,
  Minimize2,
  StickyNote,
  X,
} from 'lucide-react';
import { SLIDES } from './data/slides';
import { PollFormPage } from './components/PollFormPage';
import { QuizFormPage } from './components/QuizFormPage';
import { DockerLogo } from './components/DockerLogo';

function parseSlideHash(hash: string): number {
  const match = /^#slide-(\d+)$/i.exec(hash.trim());
  if (!match) return 0;
  const num = Number.parseInt(match[1], 10);
  if (Number.isNaN(num) || num < 1 || num > SLIDES.length) return 0;
  return num - 1;
}

export function App() {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;

  if (params?.get('reset') === '1' && typeof window !== 'undefined') {
    localStorage.removeItem('cncf_docker_poll_votes');
    localStorage.removeItem('cncf_docker_poll_entries');
    localStorage.removeItem('cncf_docker_quiz_submissions');
    window.history.replaceState(null, '', '/#slide-1');
  }

  if (params?.get('poll') === '1') {
    return <PollFormPage />;
  }

  if (params?.get('quiz') === '1') {
    return <QuizFormPage />;
  }

  const [currentIndex, setCurrentIndex] = useState(() =>
    typeof window !== 'undefined' ? parseSlideHash(window.location.hash) : 0
  );
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentSlide = SLIDES[currentIndex];
  const SlideComponent = currentSlide.component;
  const progressPct = ((currentIndex + 1) / SLIDES.length) * 100;

  const navigateToSlide = useCallback((nextIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
    if (clamped === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(clamped);
    window.setTimeout(() => setIsTransitioning(false), 220);
    const targetHash = `#slide-${clamped + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, [currentIndex]);

  const goNext = useCallback(() => {
    navigateToSlide(currentIndex + 1);
  }, [currentIndex, navigateToSlide]);

  const goPrev = useCallback(() => {
    navigateToSlide(currentIndex - 1);
  }, [currentIndex, navigateToSlide]);

  useEffect(() => {
    const expectedHash = `#slide-${currentIndex + 1}`;
    if (!window.location.hash || parseSlideHash(window.location.hash) !== currentIndex) {
      window.history.replaceState(null, '', expectedHash);
    }

    const syncFromHash = () => {
      setCurrentIndex(parseSlideHash(window.location.hash));
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, toggleFullscreen]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#060b19] text-slate-100 select-none">

      {/* Main Slide Viewport */}
      <div className="relative z-10 h-full w-full">
        {isTransitioning ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm text-slate-400">
            <DockerLogo className="h-14 w-16 animate-pulse" />
            <span>Loading slide...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="h-full w-full"
          >
            <Suspense
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm text-slate-400">
                  <DockerLogo className="h-14 w-16 animate-pulse" />
                  <span>Loading slide...</span>
                </div>
              }
            >
              <SlideComponent />
            </Suspense>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Presenter Notes Drawer */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass-panel fixed bottom-16 right-6 z-30 w-full max-w-md rounded-2xl p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <StickyNote className="h-4 w-4" />
                <span>Presenter Notes · Slide {currentSlide.number}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-2 text-sm text-slate-200 list-disc pl-4">
              {currentSlide.presenterNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
            <div className="mt-3 text-xs text-slate-400">
              Target pacing: ~{currentSlide.durationMinutes} min
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Slide Overview Modal */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/85 p-6 backdrop-blur-md"
          >
            <div className="glass-panel max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-white">
                  Slide Overview (17 Slides)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      navigateToSlide(idx);
                      setShowOverview(false);
                    }}
                    className={`rounded-xl border p-4 text-left transition ${
                      idx === currentIndex
                        ? 'border-[#2496ED] bg-[#2496ED]/15'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{s.sectionLabel}</span>
                      <span className="font-mono">#{s.number}</span>
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-white">
                      {s.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Presentation Control Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-800/80 bg-[#060b19]/90 backdrop-blur-md">
        <div className="h-0.5 w-full bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-[#2496ED] to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-2.5 text-xs text-slate-300">
          <div className="flex items-center gap-4">
            <span className="font-mono font-semibold text-white">
              {currentSlide.number} / {SLIDES.length}
            </span>
            <span className="hidden sm:inline text-slate-400">
              {currentSlide.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="rounded-lg border border-slate-800 bg-slate-900/80 p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white disabled:opacity-35"
              title="Previous slide (Left Arrow)"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === SLIDES.length - 1}
              className="rounded-lg border border-slate-800 bg-slate-900/80 p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white disabled:opacity-35"
              title="Next slide (Right Arrow / Space)"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`rounded-lg border p-1.5 transition ${
                showNotes
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                  : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:text-white'
              }`}
              title="Presenter notes (N)"
            >
              <StickyNote className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowOverview((v) => !v)}
              className={`rounded-lg border p-1.5 transition ${
                showOverview
                  ? 'border-[#2496ED] bg-[#2496ED]/20 text-sky-300'
                  : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:text-white'
              }`}
              title="Slide overview (O)"
            >
              <Grid className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-lg border border-slate-800 bg-slate-900/80 p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white"
              title="Toggle fullscreen (F)"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
