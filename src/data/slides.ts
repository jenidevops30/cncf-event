import { lazy } from 'react';
import type { SlideDefinition } from '../types/presentation';

const Slide01Welcome = lazy(() => import('../slides/Slide01Welcome').then((m) => ({ default: m.Slide01Welcome })));
const Slide02AudiencePoll = lazy(() => import('../slides/Slide02AudiencePoll').then((m) => ({ default: m.Slide02AudiencePoll })));
const Slide03Problem = lazy(() => import('../slides/Slide03Problem').then((m) => ({ default: m.Slide03Problem })));
const Slide04WhatAreContainers = lazy(() => import('../slides/Slide04WhatAreContainers').then((m) => ({ default: m.Slide04WhatAreContainers })));
const Slide05ContainersVsVMs = lazy(() => import('../slides/Slide05ContainersVsVMs').then((m) => ({ default: m.Slide05ContainersVsVMs })));
const Slide06DockerArchitecture = lazy(() => import('../slides/Slide06DockerArchitecture').then((m) => ({ default: m.Slide06DockerArchitecture })));
const Slide07DockerTerminology = lazy(() => import('../slides/Slide07DockerTerminology').then((m) => ({ default: m.Slide07DockerTerminology })));
const Slide08EssentialCommands = lazy(() => import('../slides/Slide08EssentialCommands').then((m) => ({ default: m.Slide08EssentialCommands })));
const Slide09UnderstandingDockerfiles = lazy(() => import('../slides/Slide09UnderstandingDockerfiles').then((m) => ({ default: m.Slide09UnderstandingDockerfiles })));
const Slide10SingleStage = lazy(() => import('../slides/Slide10SingleStage').then((m) => ({ default: m.Slide10SingleStage })));
const Slide11MultiStage = lazy(() => import('../slides/Slide11MultiStage').then((m) => ({ default: m.Slide11MultiStage })));
const Slide12BuildComparison = lazy(() => import('../slides/Slide12BuildComparison').then((m) => ({ default: m.Slide12BuildComparison })));
const Slide13BestPractices = lazy(() => import('../slides/Slide13BestPractices').then((m) => ({ default: m.Slide13BestPractices })));
const Slide14CommonMistakes = lazy(() => import('../slides/Slide14CommonMistakes').then((m) => ({ default: m.Slide14CommonMistakes })));
const Slide15Quiz = lazy(() => import('../slides/Slide15Quiz').then((m) => ({ default: m.Slide15Quiz })));
const Slide16KeyTakeaways = lazy(() => import('../slides/Slide16KeyTakeaways').then((m) => ({ default: m.Slide16KeyTakeaways })));
const Slide18ThankYou = lazy(() => import('../slides/Slide18ThankYou').then((m) => ({ default: m.Slide18ThankYou })));

export const SLIDES: SlideDefinition[] = [
  {
    id: 'welcome',
    number: 1,
    title: 'Welcome & Introduction',
    section: 'intro',
    sectionLabel: 'Introduction',
    durationMinutes: 1.5,
    presenterNotes: [
      'Welcome everyone to the CNCF Community Session hosted by VideoSDK.',
      'Introduce yourself (Jeni Patel) and set expectations: 45 minutes, practical & interactive.',
    ],
    component: Slide01Welcome,
  },
  {
    id: 'audience-poll',
    number: 2,
    title: 'Audience Experience Poll',
    section: 'intro',
    sectionLabel: 'Introduction',
    durationMinutes: 1.5,
    presenterNotes: [
      'Ask for a quick show of hands or chat responses and click the cards live.',
      'Tailor your pacing based on how many beginners vs daily users are in the room.',
    ],
    component: Slide02AudiencePoll,
  },
  {
    id: 'the-problem',
    number: 3,
    title: 'The Problem: Works on My Machine',
    section: 'fundamentals',
    sectionLabel: 'Container Fundamentals',
    durationMinutes: 2,
    presenterNotes: [
      'Toggle between Without Containers and With Containers to show how drift happens.',
      'Emphasize that code is only one part of what runs in production.',
    ],
    component: Slide03Problem,
  },
  {
    id: 'what-are-containers',
    number: 4,
    title: 'What Are Containers?',
    section: 'fundamentals',
    sectionLabel: 'Container Fundamentals',
    durationMinutes: 2.5,
    presenterNotes: [
      'Explain that containers are isolated Linux processes, not mini VMs.',
      'Highlight namespaces (visibility) and cgroups (resource limits).',
    ],
    component: Slide04WhatAreContainers,
  },
  {
    id: 'containers-vs-vms',
    number: 5,
    title: 'Containers vs Virtual Machines',
    section: 'fundamentals',
    sectionLabel: 'Container Fundamentals',
    durationMinutes: 2.5,
    presenterNotes: [
      'Compare the Layer Stack view with the Key Trade-offs table.',
      'Point out that VMs and containers often work together in cloud environments.',
    ],
    component: Slide05ContainersVsVMs,
  },
  {
    id: 'docker-architecture',
    number: 6,
    title: 'Docker Architecture',
    section: 'docker',
    sectionLabel: 'Docker Fundamentals',
    durationMinutes: 3.5,
    presenterNotes: [
      'Click through CLI -> dockerd -> containerd + runc -> Registry.',
      'Explain that Docker CLI is just a client talking to the daemon API.',
    ],
    component: Slide06DockerArchitecture,
  },
  {
    id: 'docker-terminology',
    number: 7,
    title: 'Docker Terminology',
    section: 'docker',
    sectionLabel: 'Docker Fundamentals',
    durationMinutes: 3,
    presenterNotes: [
      'Click each card to clarify Image vs Container, and Volumes vs Networks.',
    ],
    component: Slide07DockerTerminology,
  },
  {
    id: 'essential-commands',
    number: 8,
    title: 'Essential Docker Commands',
    section: 'docker',
    sectionLabel: 'Docker Fundamentals',
    durationMinutes: 3.5,
    presenterNotes: [
      'Walk through build, run, ps, logs, exec, and system prune.',
    ],
    component: Slide08EssentialCommands,
  },
  {
    id: 'understanding-dockerfiles',
    number: 9,
    title: 'Understanding Dockerfiles',
    section: 'dockerfile',
    sectionLabel: 'Dockerfiles & Demos',
    durationMinutes: 3,
    presenterNotes: [
      'Explain how each instruction creates a cached layer.',
      'Highlight why ordering dependencies before source code matters.',
    ],
    component: Slide09UnderstandingDockerfiles,
  },
  {
    id: 'single-stage',
    number: 10,
    title: 'Single-Stage Dockerfile',
    section: 'dockerfile',
    sectionLabel: 'Dockerfiles & Demos',
    durationMinutes: 4,
    presenterNotes: [
      'Step through each line using Next Instruction.',
      'Note that node:22 includes build tools and devDependencies in the final image.',
    ],
    component: Slide10SingleStage,
  },
  {
    id: 'multi-stage',
    number: 11,
    title: 'Multi-Stage Dockerfile',
    section: 'dockerfile',
    sectionLabel: 'Dockerfiles & Demos',
    durationMinutes: 4,
    presenterNotes: [
      'Toggle between Builder Stage and Runtime Stage.',
      'Explicitly explain the dist/ static files assumption for frontend apps.',
    ],
    component: Slide11MultiStage,
  },
  {
    id: 'build-comparison',
    number: 12,
    title: 'Build Comparison & Live Demo',
    section: 'dockerfile',
    sectionLabel: 'Dockerfiles & Demos',
    durationMinutes: 4,
    presenterNotes: [
      'Switch to your terminal, run docker build for both Dockerfiles, and type the real measured sizes here.',
    ],
    component: Slide12BuildComparison,
  },
  {
    id: 'best-practices',
    number: 13,
    title: 'Docker Best Practices',
    section: 'best-practices',
    sectionLabel: 'Best Practices',
    durationMinutes: 2.5,
    presenterNotes: [
      'Emphasize .dockerignore, pinned tags, non-root USER, and image scanning.',
    ],
    component: Slide13BestPractices,
  },
  {
    id: 'common-mistakes',
    number: 14,
    title: 'Common Docker Mistakes',
    section: 'best-practices',
    sectionLabel: 'Best Practices',
    durationMinutes: 2.5,
    presenterNotes: [
      'Call out baking .env secrets into images and copying host node_modules.',
    ],
    component: Slide14CommonMistakes,
  },
  {
    id: 'quiz',
    number: 15,
    title: 'Interactive Docker Quiz',
    section: 'closing',
    sectionLabel: 'Closing',
    durationMinutes: 2,
    presenterNotes: [
      'Run through the 3 quick questions with the audience.',
    ],
    component: Slide15Quiz,
  },
  {
    id: 'key-takeaways',
    number: 16,
    title: 'Key Takeaways',
    section: 'closing',
    sectionLabel: 'Closing',
    durationMinutes: 1,
    presenterNotes: [
      'Recap the core mental model: kernel sharing, layered caching, and multi-stage builds.',
    ],
    component: Slide16KeyTakeaways,
  },
  {
    id: 'thank-you',
    number: 17,
    title: 'Thank You',
    section: 'closing',
    sectionLabel: 'Closing',
    durationMinutes: 0.5,
    presenterNotes: [
      'Thank VideoSDK and the CNCF community. Wish everyone happy holidays!',
    ],
    component: Slide18ThankYou,
  },
];
