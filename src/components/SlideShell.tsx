import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { SectionId } from '../types/presentation';

const SECTION_COLORS: Record<SectionId, string> = {
  intro: 'border-[#2496ED]/40 bg-[#2496ED]/10 text-[#60B5FF]',
  fundamentals: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  docker: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  dockerfile: 'border-[#2496ED]/40 bg-[#2496ED]/10 text-sky-300',
  'best-practices': 'border-red-500/40 bg-red-500/10 text-red-300',
  closing: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
};

interface SlideShellProps {
  section: SectionId;
  sectionLabel: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function SlideShell({
  section,
  sectionLabel,
  title,
  subtitle,
  children,
}: SlideShellProps) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-6 pt-6 pb-16 sm:px-8 sm:pt-8 lg:px-14">
      <header className="mb-4 sm:mb-6 shrink-0">
        <div className="mb-2 flex items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${SECTION_COLORS[section]}`}
          >
            {sectionLabel}
          </span>
        </div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 max-w-3xl text-sm text-slate-400 sm:text-base lg:text-lg">
            {subtitle}
          </p>
        )}
      </header>

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.06 }}
        className="flex-1 min-h-0 overflow-y-auto flex flex-col justify-start lg:justify-center pr-1"
      >
        {children}
      </motion.main>
    </div>
  );
}
