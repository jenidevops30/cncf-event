import { Layers, Zap, FileCode } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

const INSTRUCTIONS = [
  { cmd: 'FROM', desc: 'Sets the base image (e.g. node:22 or nginx:alpine).' },
  { cmd: 'WORKDIR', desc: 'Sets the working directory inside the container.' },
  { cmd: 'COPY', desc: 'Copies files from your host build context into the image.' },
  { cmd: 'RUN', desc: 'Executes a command at build time and commits a new layer.' },
  { cmd: 'EXPOSE', desc: 'Documents the port the container listens on at runtime.' },
  { cmd: 'CMD', desc: 'Defines the default command executed when the container starts.' },
];

export function Slide09UnderstandingDockerfiles() {
  return (
    <SlideShell
      section="dockerfile"
      sectionLabel="Dockerfiles & Demos · Anatomy"
      title="Understanding Dockerfiles"
      subtitle="Every instruction creates a cached, read-only layer stacked from top to bottom."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {INSTRUCTIONS.map((item) => (
            <div key={item.cmd} className="glass-panel rounded-xl p-4">
              <div className="font-mono text-base font-bold text-[#2496ED]">
                {item.cmd}
              </div>
              <p className="mt-1.5 text-sm text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Layer Caching Rule
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              If a layer&apos;s inputs haven&apos;t changed, Docker reuses it from cache.
              If a layer changes, every layer <strong>below it</strong> is rebuilt.
            </p>
          </div>
          <div className="mt-5 rounded-xl border border-slate-700/70 bg-slate-950/70 p-3.5 text-xs text-slate-300 flex items-center gap-2.5">
            <Layers className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Put rarely-changing steps (dependencies) before frequently-changing steps (source code).</span>
          </div>
          <div className="mt-3 rounded-xl border border-slate-700/70 bg-slate-950/70 p-3.5 text-xs text-slate-300 flex items-center gap-2.5">
            <FileCode className="h-4 w-4 shrink-0 text-[#2496ED]" />
            <span>Build context is sent to dockerd — use .dockerignore!</span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
