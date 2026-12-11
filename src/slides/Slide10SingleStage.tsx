import { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';
import { CodeBlock } from '../components/CodeBlock';

const SINGLE_STAGE_DOCKERFILE = `FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]`;

const STEPS = [
  {
    line: 1,
    title: 'FROM node:22',
    detail: 'Pulls the full Node.js 22 base image (includes OS, Node runtime, npm, and build tools).',
  },
  {
    line: 2,
    title: 'WORKDIR /app',
    detail: 'Creates /app inside the image and sets it as the working directory for subsequent steps.',
  },
  {
    line: 3,
    title: 'COPY package*.json ./',
    detail: 'Copies only package.json and package-lock.json first so npm install can be cached.',
  },
  {
    line: 4,
    title: 'RUN npm install',
    detail: 'Installs dependencies into /app/node_modules inside a new image layer.',
  },
  {
    line: 5,
    title: 'COPY . .',
    detail: 'Copies the rest of your application source code into /app.',
  },
  {
    line: 6,
    title: 'EXPOSE 3000',
    detail: 'Documents that the app listens on port 3000 (still requires -p 3000:3000 at runtime).',
  },
  {
    line: 7,
    title: 'CMD ["npm", "start"]',
    detail: 'Default startup command when a container is launched from this image.',
  },
];

export function Slide10SingleStage() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = STEPS[stepIndex];

  return (
    <SlideShell
      section="dockerfile"
      sectionLabel="Dockerfiles & Demos · Single-Stage"
      title="Single-Stage Dockerfile"
      subtitle="Simple and great for getting started — step through each instruction to see how the image is built."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CodeBlock
            code={SINGLE_STAGE_DOCKERFILE}
            language="dockerfile"
            filename="Dockerfile (single-stage)"
            highlightLines={[current.line]}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between glass-panel rounded-2xl p-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span>Build Step {stepIndex + 1} of {STEPS.length}</span>
              <span className="font-mono text-[#2496ED]">Line {current.line}</span>
            </div>
            <h3 className="mt-3 font-mono text-xl font-bold text-white">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {current.detail}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStepIndex((i) => (i + 1) % STEPS.length)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2496ED] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2496ED]/90"
            >
              <span>Next Instruction</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setStepIndex(0)}
              className="rounded-xl border border-slate-700 bg-slate-800/80 p-2.5 text-slate-300 transition hover:text-white"
              title="Reset"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
