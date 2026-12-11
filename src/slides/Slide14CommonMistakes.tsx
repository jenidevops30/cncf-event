import { AlertOctagon } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

const MISTAKES = [
  {
    mistake: 'Incorrect build context',
    fix: 'Run docker build from the project root and avoid passing parent directories.',
  },
  {
    mistake: 'Missing .dockerignore',
    fix: 'Exclude node_modules, .git, and .env so they are never sent to dockerd.',
  },
  {
    mistake: 'Incorrect port assumptions',
    fix: 'Ensure your app listens on 0.0.0.0 (not localhost) inside the container.',
  },
  {
    mistake: 'Using :latest indiscriminately',
    fix: 'Pin specific version tags (e.g. node:22-alpine) for reproducible builds.',
  },
  {
    mistake: 'Including unnecessary files',
    fix: 'Use multi-stage builds so devDependencies and source files stay out of production.',
  },
  {
    mistake: 'Confusing EXPOSE with publishing a host port',
    fix: 'EXPOSE is documentation only — always pass -p host:container to docker run.',
  },
];

export function Slide14CommonMistakes() {
  return (
    <SlideShell
      section="best-practices"
      sectionLabel="Best Practices · Pitfalls"
      title="Common Docker Mistakes"
      subtitle="Avoid these frequent traps when moving from local dev to production."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MISTAKES.map((item) => (
          <div
            key={item.mistake}
            className="glass-panel rounded-2xl border-l-4 border-l-red-500 p-5"
          >
            <div className="flex items-start gap-3">
              <AlertOctagon className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {item.mistake}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-300">
                  <strong className="text-emerald-400">Fix:</strong> {item.fix}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}
