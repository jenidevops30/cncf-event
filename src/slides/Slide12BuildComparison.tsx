import { useState } from 'react';
import { Terminal } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { CodeBlock } from '../components/CodeBlock';

const DEMO_COMMANDS = `# 1. Build single-stage image
docker build -f Dockerfile.single -t demo:single .

# 2. Build multi-stage image
docker build -f Dockerfile.multi -t demo:multi .

# 3. Compare actual image sizes in your terminal
docker images demo`;

export function Slide12BuildComparison() {
  const [singleSize, setSingleSize] = useState('');
  const [multiSize, setMultiSize] = useState('');
  const [singleTime, setSingleTime] = useState('');
  const [multiTime, setMultiTime] = useState('');

  return (
    <SlideShell
      section="dockerfile"
      sectionLabel="Dockerfiles & Demos · Live Terminal"
      title="Build Comparison & Live Demo"
      subtitle="Run the builds in your terminal and record the actual measured results below."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <CodeBlock
            code={DEMO_COMMANDS}
            language="bash"
            filename="live-demo.sh"
          />
          <div className="mt-4 glass-card flex items-center gap-3 rounded-xl p-4 text-xs text-slate-300">
            <Terminal className="h-4 w-4 shrink-0 text-[#2496ED]" />
            <span>
              Live commands execute in your local terminal — enter the observed{' '}
              <code className="text-white">docker images</code> output on the right.
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 glass-panel rounded-2xl p-6">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            Measured Demo Results
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Single-Stage (demo:single)
              </div>
              <label className="mt-3 block text-xs text-slate-400">
                Image Size (e.g. 1.12GB)
                <input
                  type="text"
                  value={singleSize}
                  onChange={(e) => setSingleSize(e.target.value)}
                  placeholder="Enter measured size..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white placeholder:text-slate-600 focus:border-[#2496ED] focus:outline-none"
                />
              </label>
              <label className="mt-3 block text-xs text-slate-400">
                Build Time (e.g. 18.4s)
                <input
                  type="text"
                  value={singleTime}
                  onChange={(e) => setSingleTime(e.target.value)}
                  placeholder="Enter build time..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white placeholder:text-slate-600 focus:border-[#2496ED] focus:outline-none"
                />
              </label>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Multi-Stage (demo:multi)
              </div>
              <label className="mt-3 block text-xs text-slate-400">
                Image Size (e.g. 48.2MB)
                <input
                  type="text"
                  value={multiSize}
                  onChange={(e) => setMultiSize(e.target.value)}
                  placeholder="Enter measured size..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white placeholder:text-slate-600 focus:border-emerald-400 focus:outline-none"
                />
              </label>
              <label className="mt-3 block text-xs text-slate-400">
                Build Time (e.g. 14.2s)
                <input
                  type="text"
                  value={multiTime}
                  onChange={(e) => setMultiTime(e.target.value)}
                  placeholder="Enter build time..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white placeholder:text-slate-600 focus:border-emerald-400 focus:outline-none"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
