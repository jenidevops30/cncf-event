import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';
import { DockerLogo } from '../components/DockerLogo';

export function Slide01Welcome() {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-8 pb-16 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 max-w-4xl"
      >
        <div className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-md border border-[#2496ED]/30 bg-[#2496ED]/10 px-3.5 py-1.5 text-sm font-medium text-sky-300">
          <span>CNCF Community Session · Hosted by VideoSDK</span>
          <span className="text-slate-600">|</span>
          <span className="text-cyan-300">Cloud-Native Fundamentals</span>
        </div>

        <h1 className="font-display text-5xl font-semibold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl leading-[1.08]">
          Getting Started with{' '}
          <span className="text-[#2496ED]">Docker &amp; Containers</span>
        </h1>

        <p className="mt-6 max-w-2xl text-xl text-slate-300 leading-relaxed">
          From &ldquo;it works on my machine&rdquo; to production-ready multi-stage
          containers — a hands-on introduction to container packaging.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-2xl">
          <div className="glass-card flex items-center gap-3.5 rounded-xl p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2496ED]/15 text-[#2496ED]">
              <User className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Presenter</div>
              <div className="font-medium text-slate-100">Jeni Patel</div>
            </div>
          </div>

          <div className="glass-card flex items-center gap-3.5 rounded-xl p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-teal-400">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Format</div>
              <div className="font-medium text-slate-100">Keynote + Live CLI</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Crisp terminal/container badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.1 },
          scale: { duration: 0.5, delay: 0.1 },
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none absolute right-14 top-1/2 hidden -translate-y-1/2 xl:flex flex-col items-center"
      >
        <div className="glass-panel flex h-60 w-64 flex-col items-center justify-center rounded-2xl border border-[#2496ED]/25 p-6 text-center">
          <DockerLogo className="h-24 w-28" />
        </div>
      </motion.div>
    </div>
  );
}
