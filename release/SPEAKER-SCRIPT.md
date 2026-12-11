# Speaker Script — Getting Started with Docker and Containers (45 Minutes)

## Opening Remarks (Slides 1–2 · 3 min)
- **Speaker Intro:** "Hi everyone, I'm Jeni Patel. Welcome to our CNCF community session hosted by VideoSDK."
- **Session Intro:** "Over the next 45 minutes, we'll go from 'it works on my machine' to building clean, production-ready multi-stage Docker images."
- **Slide 2 Transition:** "Before we dive in, let's do a quick show of hands—or scan the QR code—to see where everyone is on their Docker journey."

## Section 2: Container Fundamentals (Slides 3–5 · 7 min)
- **Slide 3:** "We've all hit environment drift—different Node versions, OS libraries, or missing tools. Containers package the runtime with the app."
- **Slide 4:** "A container isn't a mini VM. It's an isolated Linux process using namespaces for visibility and cgroups for resource limits."
- **Slide 5 (Diagram):** "On the left, VMs virtualize hardware and run a full Guest OS per app. On the right, containers share the Host OS kernel through a container runtime."

## Section 3: Docker Fundamentals (Slides 6–8 · 10 min)
- **Slide 6 (Diagram):** "When you type `docker run`, the Docker Client sends a REST API request to the Docker Daemon (`dockerd`), which manages local Images, runs Containers, and pulls/pushes from an external Registry."
- **Slide 7:** "Let's lock down the 6 core terms: Dockerfile, Image, Container, Registry, Volume, and Network."
- **Slide 8:** "These 9 commands—`pull`, `images`, `build`, `run`, `ps`, `logs`, `exec`, `stop`, `rm`—cover 90% of daily Docker work."

## Section 4: Dockerfiles & Live Demos (Slides 9–12 · 15 min)
- **Slide 9:** "Every Dockerfile instruction creates a cached layer. Put dependencies before source code so rebuilds stay fast."
- **Slide 10 & Demo A (Single-Stage):** "Let's build `Dockerfile.single` (`FROM node:22`, `WORKDIR /app`, `COPY package*.json ./`, `RUN npm install`, `COPY . .`, `EXPOSE 3000`, `CMD [\"npm\", \"start\"]`). Notice it ships Node and devDependencies."
- **Slide 11 & Demo B (Multi-Stage):** "Now `Dockerfile.multi` compiles in `FROM node:22 AS builder` and copies only `/app/dist` into `FROM nginx:alpine` using `COPY --from=builder`. Note: this assumes a frontend app outputting static files to `dist/`."
- **Slide 12:** "Let's run `docker images demo` in the terminal and record the actual measured sizes on the slide."
- **Backup:** If Docker fails live, walk through the highlighted lines on Slides 10 and 11.

## Section 5: Best Practices (Slides 13–14 · 5 min)
- **Slides 13–14:** "Always use `.dockerignore`, pin base image tags instead of `:latest`, run as a non-root `USER`, and remember `EXPOSE` only documents a port—`-p` publishes it."

## Section 6: Closing (Slides 15–18 · 5 min)
- **Slide 15:** "Let's test what we learned with 5 quick quiz questions."
- **Slides 16–18:** "Recap: kernel sharing, layer caching, and multi-stage builds. Let's open the floor for Q&A. Thank you!"
