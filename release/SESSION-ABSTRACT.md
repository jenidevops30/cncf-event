# Session Abstract — Getting Started with Docker and Containers

## Abstract
"It works on my machine" is one of the oldest problems in software engineering. In this 45-minute introductory session, we demystify containers from first principles—comparing them to virtual machines, walking through Docker's client–daemon architecture, and building both single-stage and multi-stage Dockerfiles live. You will leave with a clear mental model of container packaging, essential CLI commands, and practical best practices for smaller, safer images.

## Learning Objectives
1. Understand what containers are and how they differ from virtual machines.
2. Explain Docker's architecture (Client, Daemon, Images, Containers, Registry).
3. Use essential Docker CLI commands (`pull`, `build`, `run`, `ps`, `logs`, `exec`, `stop`, `rm`).
4. Write single-stage and multi-stage Dockerfiles and apply image optimization best practices.

## Five Key Takeaways
1. Containers isolate processes on the host kernel using namespaces and cgroups.
2. Dockerfile instructions create cached layers—order dependencies before source code.
3. Multi-stage builds separate build-time tooling from minimal production runtimes.
4. Always use `.dockerignore` and pin specific base image tags.
5. `EXPOSE` documents a port; `-p` publishes it to the host.

## Short Event Announcement
Join **Jeni Patel** for a 45-minute hands-on community session: **Getting Started with Docker and Containers** (hosted by VideoSDK). Learn container fundamentals, Docker architecture, and how to optimize images with multi-stage builds.
