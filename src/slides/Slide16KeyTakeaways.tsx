import { SlideShell } from '../components/SlideShell';

const TAKEAWAYS = [
  {
    title: 'Containers Share the Host Kernel',
    desc: 'Lightweight process isolation with namespaces and cgroups — fast startup, consistent everywhere.',
  },
  {
    title: 'Dockerfiles Are Layered Recipes',
    desc: 'Order instructions from least-frequently changed to most-frequently changed for fast cached builds.',
  },
  {
    title: 'Multi-Stage Builds for Production',
    desc: 'Compile in a builder stage, copy only runtime artifacts into a minimal image.',
  },
  {
    title: 'Next Steps with Docker',
    desc: 'Practice writing Dockerfiles for your own projects and explore Docker Compose for multi-container apps.',
  },
];

export function Slide16KeyTakeaways() {
  return (
    <SlideShell
      section="closing"
      sectionLabel="Closing · Summary"
      title="Key Takeaways"
      subtitle="Everything you need to start containerizing your projects today."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6">
          <div className="text-xs font-medium text-cyan-300">Core Principle</div>
          <p className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
            Package the runtime with the application once, and run it reliably everywhere.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {TAKEAWAYS.map((item, idx) => (
            <div
              key={item.title}
              className="glass-card flex items-start gap-4 rounded-xl px-5 py-4"
            >
              <span className="font-mono text-sm font-semibold text-[#2496ED]">
                0{idx + 1}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
