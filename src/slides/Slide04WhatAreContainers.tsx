import { Box, Cpu, HardDrive, Layers, Shield } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

const PILLARS = [
  {
    icon: Box,
    title: 'Standardized Unit of Software',
    desc: 'Packages your application code, runtime, system libraries, and configuration into one portable artifact.',
    accent: 'text-[#2496ED] bg-[#2496ED]/15',
  },
  {
    icon: Shield,
    title: 'Linux Namespaces (Isolation)',
    desc: 'Each container gets its own isolated view of processes (PID), network interfaces, mounts, and hostnames.',
    accent: 'text-emerald-400 bg-emerald-500/15',
  },
  {
    icon: Cpu,
    title: 'Control Groups / cgroups (Limits)',
    desc: 'The Linux kernel enforces CPU, memory, and I/O limits so one container cannot starve the host.',
    accent: 'text-amber-400 bg-amber-500/15',
  },
  {
    icon: Layers,
    title: 'Union Filesystem (Layers)',
    desc: 'Read-only image layers are shared across containers, with a thin copy-on-write layer on top.',
    accent: 'text-rose-400 bg-rose-500/15',
  },
];

export function Slide04WhatAreContainers() {
  return (
    <SlideShell
      section="fundamentals"
      sectionLabel="Container Fundamentals · Core Concept"
      title="What Are Containers?"
      subtitle="Containers are not mini virtual machines — they are isolated processes sharing the host Linux kernel."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="glass-panel rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 glass-card flex items-center gap-4 rounded-xl px-6 py-4">
        <HardDrive className="h-6 w-6 shrink-0 text-[#2496ED]" />
        <p className="text-sm text-slate-300">
          <strong className="text-white">Shipping Analogy:</strong> Just like
          standardized intermodal shipping containers let cranes move any cargo
          across ships, trains, and trucks, OCI containers let any cloud or
          laptop run your app identically.
        </p>
      </div>
    </SlideShell>
  );
}
