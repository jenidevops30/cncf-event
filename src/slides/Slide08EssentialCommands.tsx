import { useState } from 'react';
import { SlideShell } from '../components/SlideShell';
import { CodeBlock } from '../components/CodeBlock';

const CATEGORIES = [
  {
    id: 'images',
    label: 'Images & Build',
    commands: `# Download an image from a registry
docker pull nginx:alpine

# List locally available images
docker images

# Build an image from a Dockerfile in the current directory
docker build -t my-app:1.0 .`,
  },
  {
    id: 'containers',
    label: 'Run & Inspect',
    commands: `# Run a container in detached mode with port mapping
docker run -d --name web -p 3000:3000 my-app:1.0

# List running containers (add -a for stopped)
docker ps -a

# Stream container logs
docker logs -f web

# Open an interactive shell inside a running container
docker exec -it web /bin/sh`,
  },
  {
    id: 'cleanup',
    label: 'Stop & Remove',
    commands: `# Gracefully stop a running container
docker stop web

# Remove a stopped container
docker rm web`,
  },
];

export function Slide08EssentialCommands() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0].id);
  const current = CATEGORIES.find((c) => c.id === activeTab) ?? CATEGORIES[0];

  return (
    <SlideShell
      section="docker"
      sectionLabel="Docker Fundamentals · CLI"
      title="Essential Docker Commands"
      subtitle="The nine core commands you will use every day in your terminal."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveTab(cat.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              activeTab === cat.id
                ? 'bg-[#2496ED] text-white'
                : 'bg-slate-800/80 text-slate-300 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <CodeBlock
        code={current.commands}
        language="bash"
        filename={`terminal — ${current.label.toLowerCase()}`}
      />
    </SlideShell>
  );
}
