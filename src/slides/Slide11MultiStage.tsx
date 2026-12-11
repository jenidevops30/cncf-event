import { useState } from 'react';
import { Info, Layers } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { CodeBlock } from '../components/CodeBlock';

const MULTI_STAGE_DOCKERFILE = `# Build stage
FROM node:22 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`;

export function Slide11MultiStage() {
  const [stage, setStage] = useState<'builder' | 'runtime'>('builder');

  const highlightLines =
    stage === 'builder' ? [1, 2, 3, 4, 5, 6, 7] : [9, 10, 11, 12, 13];

  return (
    <SlideShell
      section="dockerfile"
      sectionLabel="Dockerfiles & Demos · Multi-Stage"
      title="Multi-Stage Dockerfile"
      subtitle="Separate build-time tooling from the minimal production runtime."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CodeBlock
            code={MULTI_STAGE_DOCKERFILE}
            language="dockerfile"
            filename="Dockerfile (multi-stage)"
            highlightLines={highlightLines}
            compact
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStage('builder')}
              className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                stage === 'builder'
                  ? 'bg-[#2496ED] text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              1. Builder Stage
            </button>
            <button
              type="button"
              onClick={() => setStage('runtime')}
              className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                stage === 'runtime'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              2. Runtime Stage
            </button>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            {stage === 'builder' ? (
              <>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2496ED]">
                  <Layers className="h-4 w-4" />
                  <span>FROM node:22 AS builder</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300 list-disc pl-4">
                  <li>Uses <code className="text-sky-300">npm ci</code> for reproducible installs.</li>
                  <li>Runs <code className="text-sky-300">npm run build</code> to compile assets.</li>
                  <li>Contains Node.js, devDependencies, and source code — none of which are needed in the final image.</li>
                </ul>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  <Layers className="h-4 w-4" />
                  <span>FROM nginx:alpine + COPY --from=builder</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300 list-disc pl-4">
                  <li>Starts fresh from lightweight <code className="text-emerald-300">nginx:alpine</code>.</li>
                  <li><code className="text-emerald-300">COPY --from=builder</code> grabs only the compiled <code className="text-emerald-300">/app/dist</code> output.</li>
                  <li>Discards Node.js, <code className="text-emerald-300">node_modules</code>, and build tools, reducing final image contents and attack surface.</li>
                </ul>
              </>
            )}
          </div>

          <div className="glass-card flex items-start gap-3 rounded-xl p-4 text-xs text-slate-300">
            <Info className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <strong className="text-amber-300">Important Assumption:</strong>{' '}
              This example assumes a frontend application (like Vite/React) that
              outputs static files into <code className="text-white">dist/</code>.
              Backend APIs would copy compiled binaries or production <code className="text-white">node_modules</code> instead.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
