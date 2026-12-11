import { useState } from 'react';
import { ArrowRight, Box, Cloud, Cpu, Layers, Terminal } from 'lucide-react';
import { SlideShell } from '../components/SlideShell';

interface ArchNode {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  command: string;
}

const NODES: Record<string, ArchNode> = {
  cli: {
    id: 'cli',
    title: 'Docker Client',
    subtitle: 'CLI (docker)',
    details:
      'The command-line interface you type into. It translates commands like docker build or docker run into REST API calls sent to the Docker Daemon.',
    command: 'docker run -d -p 8080:80 nginx:alpine',
  },
  daemon: {
    id: 'daemon',
    title: 'Docker Daemon',
    subtitle: 'dockerd',
    details:
      'The background service managing local images, containers, networks, and volumes. It delegates container execution to containerd and runc.',
    command: 'POST /v1.45/containers/create',
  },
  images: {
    id: 'images',
    title: 'Images',
    subtitle: 'Local image cache',
    details:
      'Read-only, layered templates stored locally by the daemon. Built from Dockerfiles or pulled from a registry.',
    command: 'docker images',
  },
  containers: {
    id: 'containers',
    title: 'Containers',
    subtitle: 'Running instances',
    details:
      'Isolated processes created from local images, each with its own writable layer, network interface, and process tree.',
    command: 'docker ps',
  },
  registry: {
    id: 'registry',
    title: 'Registry',
    subtitle: 'Docker Hub / GHCR',
    details:
      'A remote repository for storing and distributing versioned images. The daemon pulls from or pushes to the registry over HTTPS.',
    command: 'docker pull node:22-alpine',
  },
};

export function Slide06DockerArchitecture() {
  const [selectedId, setSelectedId] = useState<string>('cli');
  const active = NODES[selectedId] ?? NODES.cli;

  const nodeButton = (id: string, Icon: typeof Terminal) => {
    const node = NODES[id];
    const isSelected = id === selectedId;
    return (
      <button
        type="button"
        onClick={() => setSelectedId(id)}
        className={`glass-panel flex items-center gap-3 rounded-xl px-4 py-3 text-left transition flex-1 min-w-[160px] ${isSelected
          ? 'border-[#2496ED] bg-[#2496ED]/15 ring-1 ring-[#2496ED]/50'
          : 'hover:border-slate-500'
          }`}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2496ED]/15 text-[#2496ED]">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <div className="font-display text-sm font-semibold text-white">{node.title}</div>
          <div className="text-xs text-slate-400">{node.subtitle}</div>
        </div>
      </button>
    );
  };

  return (
    <SlideShell
      section="docker"
      sectionLabel="Docker Fundamentals · Architecture"
      title="Docker Architecture"
      subtitle="Click any component in the diagram to inspect how the client, daemon, and registry interact."
    >
      <div className="flex flex-col gap-6">
        {/* Single-Line Connected Architecture Diagram */}
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            {nodeButton('cli', Terminal)}
            <div className="flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
              <ArrowRight className="h-4 w-4 text-[#2496ED]" />
              <span>REST</span>
            </div>
            {nodeButton('daemon', Cpu)}
            <div className="flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
              <ArrowRight className="h-4 w-4 text-cyan-400" />
              <span>manages</span>
            </div>
            {nodeButton('images', Layers)}
            <div className="flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
              <ArrowRight className="h-4 w-4 text-cyan-400" />
              <span>runs</span>
            </div>
            {nodeButton('containers', Box)}
            <div className="flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
              <ArrowRight className="h-4 w-4 text-cyan-400" />
              <span>pull/push</span>
            </div>
            {nodeButton('registry', Cloud)}
          </div>
        </div>

        {/* Inspector Panel */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-medium text-[#2496ED]">{active.subtitle}</div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">
              {active.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {active.details}
            </p>
          </div>
          <div className="rounded-xl border border-slate-700/70 bg-slate-950/90 px-4 py-3 font-mono text-sm text-cyan-300 shrink-0">
            $ {active.command}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
