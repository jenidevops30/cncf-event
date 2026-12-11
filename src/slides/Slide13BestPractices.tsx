import { SlideShell } from '../components/SlideShell';

const PRACTICES = [
  {
    title: 'Always Use .dockerignore',
    desc: 'Exclude node_modules, .git, .env, and build artifacts so they never enter the build context.',
  },
  {
    title: 'Pin Specific Base Image Tags',
    desc: 'Use node:22-alpine or digests instead of :latest so builds remain reproducible over time.',
  },
  {
    title: 'Order Instructions for Cache',
    desc: 'Copy package*.json and install dependencies before copying application source code.',
  },
  {
    title: 'Run as a Non-Root User',
    desc: 'Use USER node or create a dedicated non-root user in production containers.',
  },
  {
    title: 'Use Multi-Stage Builds',
    desc: 'Keep compilers, devDependencies, and source files out of your final runtime image.',
  },
  {
    title: 'Keep Images Minimal',
    desc: 'Use slim or alpine base images and remove temporary build caches.',
  },
];

export function Slide13BestPractices() {
  return (
    <SlideShell
      section="best-practices"
      sectionLabel="Best Practices · Production Ready"
      title="Docker Best Practices"
      subtitle="Six habits that make your containers faster, smaller, and safer."
    >
      <div className="glass-panel rounded-2xl p-6">
        <ol className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
          {PRACTICES.map((item, idx) => (
            <li key={item.title} className="flex items-start gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#2496ED]/40 bg-[#2496ED]/15 font-mono text-xs font-semibold text-sky-300">
                {idx + 1}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SlideShell>
  );
}
