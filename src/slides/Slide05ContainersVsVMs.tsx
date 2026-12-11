import { useState } from 'react';
import { SlideShell } from '../components/SlideShell';

type ViewMode = 'side-by-side' | 'metrics';

export function Slide05ContainersVsVMs() {
  const [view, setView] = useState<ViewMode>('side-by-side');

  return (
    <SlideShell
      section="fundamentals"
      sectionLabel="Container Fundamentals · Architecture"
      title="Containers vs Virtual Machines"
      subtitle="Virtual machines virtualize hardware; containers virtualize the operating system."
    >
      <div className="mb-5 flex gap-2">
        <button
          type="button"
          onClick={() => setView('side-by-side')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            view === 'side-by-side'
              ? 'bg-[#2496ED] text-white'
              : 'bg-slate-800/80 text-slate-300 hover:text-white'
          }`}
        >
          Layer Stack
        </button>
        <button
          type="button"
          onClick={() => setView('metrics')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            view === 'metrics'
              ? 'bg-[#2496ED] text-white'
              : 'bg-slate-800/80 text-slate-300 hover:text-white'
          }`}
        >
          Key Trade-offs
        </button>
      </div>

      {view === 'side-by-side' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* VMs */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="mb-4 font-display text-xl font-bold text-amber-300">
              Virtual Machines
            </h3>
            <div className="space-y-2.5 text-center text-sm font-medium">
              <div className="grid grid-cols-3 gap-2">
                {['App A + Bins', 'App B + Bins', 'App C + Bins'].map((app) => (
                  <div
                    key={app}
                    className="rounded-lg border border-amber-500/30 bg-amber-500/10 py-2.5 text-amber-200"
                  >
                    {app}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Guest OS', 'Guest OS', 'Guest OS'].map((os, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-red-500/30 bg-red-500/15 py-2.5 text-red-200"
                  >
                    {os}
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-600 bg-slate-800 py-2.5 text-slate-200">
                Hypervisor (KVM / VMware / Hyper-V)
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-900 py-2.5 text-slate-300">
                Physical Hardware
              </div>
            </div>
          </div>

          {/* Containers */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="mb-4 font-display text-xl font-bold text-emerald-300">
              Containers
            </h3>
            <div className="space-y-2.5 text-center text-sm font-medium">
              <div className="grid grid-cols-3 gap-2">
                {['App A + Bins', 'App B + Bins', 'App C + Bins'].map((app) => (
                  <div
                    key={app}
                    className="rounded-lg border border-[#2496ED]/40 bg-[#2496ED]/15 py-4 text-sky-200"
                  >
                    {app}
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-3 text-emerald-200">
                Container Runtime (containerd / runc)
              </div>
              <div className="rounded-lg border border-slate-600 bg-slate-800 py-2.5 text-slate-200">
                Host Operating System (Linux Kernel)
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-900 py-2.5 text-slate-300">
                Physical Hardware
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden rounded-2xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Dimension</th>
                <th className="px-6 py-4 text-amber-300">Virtual Machines</th>
                <th className="px-6 py-4 text-emerald-300">Containers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              <tr>
                <td className="px-6 py-4 font-semibold">Startup Time</td>
                <td className="px-6 py-4">Minutes (full OS boot)</td>
                <td className="px-6 py-4 text-emerald-300">Milliseconds to seconds</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-semibold">Disk &amp; RAM Overhead</td>
                <td className="px-6 py-4">Gigabytes per guest OS</td>
                <td className="px-6 py-4 text-emerald-300">Megabytes (shared kernel)</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-semibold">Isolation Boundary</td>
                <td className="px-6 py-4">Hardware-level (Hypervisor)</td>
                <td className="px-6 py-4">Kernel-level (Namespaces &amp; cgroups)</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-semibold">Best Used For</td>
                <td className="px-6 py-4">Multi-OS workloads, strong tenant isolation</td>
                <td className="px-6 py-4 text-emerald-300">Web apps, APIs, microservices, local dev</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </SlideShell>
  );
}
