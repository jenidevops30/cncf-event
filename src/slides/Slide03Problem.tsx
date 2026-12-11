import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Laptop, Server } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

const DRIFT_ITEMS = [
  {
    id: 'node',
    label: 'Node.js Version',
    dev: 'v22.11.0 (macOS)',
    prod: 'v18.19.0 (Ubuntu)',
    issue: 'Optional chaining or native fetch/test runner APIs fail in production.',
  },
  {
    id: 'os',
    label: 'OS & Native Libs',
    dev: 'macOS arm64 (Homebrew)',
    prod: 'Linux x86_64 (glibc)',
    issue: 'Native C++ addons or case-insensitive file paths break on Linux.',
  },
  {
    id: 'env',
    label: 'System Dependencies',
    dev: 'Global ffmpeg + Python 3.12',
    prod: 'Missing binary in $PATH',
    issue: 'Implicit host tools are never documented in package.json.',
  },
];

export function Slide03Problem() {
  const [containerized, setContainerized] = useState(false);

  return (
    <SlideShell
      section="fundamentals"
      sectionLabel="Container Fundamentals · The Problem"
      title={'The Classic Problem: "It Works on My Machine"'}
      subtitle="Applications rarely fail because of your code alone — they fail because of environment drift."
    >
      <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5">
        <div className="text-sm text-slate-300">
          Toggle to see how packaging the environment eliminates drift:
        </div>
        <button
          type="button"
          onClick={() => setContainerized((v) => !v)}
          className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
            containerized
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-[#2496ED] text-white hover:bg-[#2496ED]/90'
          }`}
        >
          {containerized ? 'With Containers (Consistent)' : 'Without Containers (Drift)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2496ED]/20 text-[#2496ED]">
              <Laptop className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-white">Developer Laptop</h3>
              <p className="text-xs text-slate-400">Local environment</p>
            </div>
          </div>
          <div className="space-y-2">
            {DRIFT_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5"
              >
                <div className="text-xs font-semibold text-slate-400">
                  {item.label}
                </div>
                <div className="mt-0.5 font-mono text-sm text-emerald-300">
                  {containerized ? 'Pinned inside Docker image' : item.dev}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                containerized
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-red-500/20 text-red-400'
              }`}
            >
              <Server className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-white">Production Server</h3>
              <p className="text-xs text-slate-400">Target runtime</p>
            </div>
          </div>
          <div className="space-y-2">
            {DRIFT_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-2.5 ${
                  containerized
                    ? 'border-emerald-500/30 bg-emerald-950/20'
                    : 'border-red-500/30 bg-red-950/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {item.label}
                  </span>
                  {containerized ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                  )}
                </div>
                <div
                  className={`mt-0.5 font-mono text-sm ${
                    containerized ? 'text-emerald-300' : 'text-red-300'
                  }`}
                >
                  {containerized ? 'Identical container runtime' : item.prod}
                </div>
                {!containerized && (
                  <p className="mt-0.5 text-xs text-slate-400">{item.issue}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
