import { useState } from 'react';
import { Box, Database, FileCode2, Globe, HardDrive, Network } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

const TERMS = [
  {
    id: 'dockerfile',
    term: 'Dockerfile',
    icon: FileCode2,
    short: 'The recipe',
    detail:
      'A plain-text file containing step-by-step instructions (FROM, COPY, RUN, CMD) used to assemble a Docker image.',
  },
  {
    id: 'image',
    term: 'Image',
    icon: Box,
    short: 'Read-only template',
    detail:
      'An immutable, layered package containing your app code, runtime, and dependencies. One image can spawn many containers.',
  },
  {
    id: 'container',
    term: 'Container',
    icon: Database,
    short: 'Running instance',
    detail:
      'A live, isolated process created from an image, with its own writable top layer, network interface, and process tree.',
  },
  {
    id: 'registry',
    term: 'Registry',
    icon: Globe,
    short: 'Image store',
    detail:
      'A remote repository (Docker Hub, GitHub Container Registry, Artifact Registry) for pushing and pulling versioned images.',
  },
  {
    id: 'volume',
    term: 'Volume',
    icon: HardDrive,
    short: 'Persistent storage',
    detail:
      'Managed storage outside the container lifecycle so databases and uploads survive container restarts and removals.',
  },
  {
    id: 'network',
    term: 'Network',
    icon: Network,
    short: 'Container DNS & routing',
    detail:
      'Virtual bridge/overlay networks that let containers discover and talk to each other by service name.',
  },
];

export function Slide07DockerTerminology() {
  const [activeId, setActiveId] = useState<string>('dockerfile');
  const active = TERMS.find((t) => t.id === activeId) ?? TERMS[0];

  return (
    <SlideShell
      section="docker"
      sectionLabel="Docker Fundamentals · Vocabulary"
      title="Essential Docker Terminology"
      subtitle="Click any card to explore how the core building blocks fit together."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {TERMS.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`glass-panel flex items-center gap-3.5 rounded-2xl p-4 text-left transition ${
                isSelected
                  ? 'border-emerald-400/70 bg-emerald-500/10 ring-1 ring-emerald-400/40'
                  : 'hover:border-slate-600'
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-[#2496ED]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {item.term}
                </div>
                <div className="text-xs text-slate-400">{item.short}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 glass-panel rounded-2xl border-l-4 border-l-[#2496ED] p-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          {active.short}
        </div>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">
          {active.term}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-slate-300">
          {active.detail}
        </p>
      </div>
    </SlideShell>
  );
}
