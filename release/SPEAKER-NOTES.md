# 45-Minute Speaker Notes — Getting Started with Docker and Containers

## Pacing Overview (45 Minutes Total)
- **Welcome & Poll (3 min):** Slides 1–2
- **Container Fundamentals (7 min):** Slides 3–5
- **Docker Fundamentals (10 min):** Slides 6–8
- **Dockerfiles & Live Demos (15 min):** Slides 9–12
- **Best Practices (5 min):** Slides 13–14
- **Quiz, Q&A & Closing (5 min):** Slides 15–18

---

## Slide-by-Slide Guide
1. **Slide 1 — Welcome (1.5 min):** Introduce yourself (Jeni Patel), CNCF & VideoSDK, and the goal: practical container packaging in 45 minutes. *Transition:* "Before we dive in, let's see who's in the room."
2. **Slide 2 — Audience Poll (1.5 min):** Click cards live or have attendees open `?poll=1` locally. *Transition:* "Regardless of your level, we've all hit the same problem..."
3. **Slide 3 — Works on My Machine (2 min):** Toggle between drift and container consistency. *Transition:* "So how do containers solve this?"
4. **Slide 4 — What Are Containers? (2.5 min):** Explain namespaces (isolation), cgroups (limits), and union filesystems. *Transition:* "People often compare containers to VMs—let's look at the difference."
5. **Slide 5 — Containers vs VMs (2.5 min):** Walk through Hardware → Hypervisor → Guest OS vs Hardware → Host OS → Container Runtime. *Transition:* "Now let's see how Docker implements this."
6. **Slide 6 — Docker Architecture (3.5 min):** Click `Docker Client` → `Docker Daemon` → `Images` / `Containers` / `Registry`. *Transition:* "Let's lock down the 6 core terms you'll hear."
7. **Slide 7 — Docker Terminology (3 min):** Click each card (`Dockerfile`, `Image`, `Container`, `Registry`, `Volume`, `Network`). *Transition:* "Here are the 9 commands you'll use every day."
8. **Slide 8 — Essential Commands (3.5 min):** Walk through `pull`, `images`, `build`, `run`, `ps`, `logs`, `exec`, `stop`, `rm`. *Transition:* "Now let's write our own Dockerfile."
9. **Slide 9 — Understanding Dockerfiles (3 min):** Explain `FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, `CMD` and layer caching. *Transition:* "Let's see a complete single-stage Dockerfile."
10. **Slide 10 — Single-Stage Dockerfile (4 min):** Step through lines 1–7. *Transition:* "This works, but it ships Node and devDependencies. Let's optimize it."
11. **Slide 11 — Multi-Stage Dockerfile (4 min):** Toggle Builder vs Runtime stage; explain `COPY --from=builder` and the `dist/` static-files assumption. *Transition:* "Let's build both in the terminal and compare."
12. **Slide 12 — Build Comparison & Live Demo (4 min):** Run `docker build` for both, then enter actual `docker images` sizes. *Transition:* "Here are 6 habits to keep your images fast and safe."
13. **Slide 13 — Best Practices (2.5 min):** Cover `.dockerignore`, pinned tags, cache order, non-root `USER`, multi-stage, minimal images. *Transition:* "And here are the common traps to avoid."
14. **Slide 14 — Common Mistakes (2.5 min):** Highlight `EXPOSE` vs `-p`, `:latest`, missing `.dockerignore`, and build context. *Transition:* "Let's test what we learned with 5 quick questions."
15. **Slide 15 — Interactive Quiz (2 min):** Run through the 5 questions with the audience. *Transition:* "To wrap up, here are the 4 key takeaways."
16. **Slide 16 — Key Takeaways (1 min):** Reinforce kernel sharing, layer caching, and multi-stage builds. *Transition:* "Let's open the floor for questions."
17. **Slide 17 — Q&A (1.5 min):** Use the prompt topics if the room is quiet. *Transition:* "Thank you for joining!"
18. **Slide 18 — Thank You (0.5 min):** Thank CNCF & VideoSDK.

## 5 Beginner-Friendly Audience Questions
1. "Who has ever had an app work locally and break on a teammate's laptop or server?"
2. "If an image is like a class, what is a container?"
3. "Why do we copy `package*.json` before `COPY . .`?"
4. "Does `EXPOSE 3000` publish the port to your host machine?"
5. "What's the biggest thing you'd like to containerize first?"
