# 20 Potential Audience Questions & Answers

1. **What is a container in simple terms?**
   - *Beginner:* A lightweight box holding your app and everything it needs to run.
   - *Technical:* An isolated Linux process constrained by namespaces and cgroups, backed by a layered filesystem.
2. **Are containers just lightweight virtual machines?**
   - *Beginner:* No—VMs run a full OS per app; containers share the host OS kernel.
   - *Technical:* VMs virtualize hardware via a hypervisor; containers use kernel-level isolation.
3. **Why do I need Docker if I already have `nvm` or `venv`?**
   - *Beginner:* Those only manage one language; Docker packages OS libraries, binaries, and config too.
   - *Technical:* Containers standardize the entire user-space filesystem, not just language runtimes.
4. **What is the difference between an Image and a Container?**
   - *Beginner:* An image is the recipe/template; a container is a running instance of it.
   - *Technical:* Images are immutable read-only layers; containers add a thin writable copy-on-write layer.
5. **What does the Docker Daemon (`dockerd`) do?**
   - *Beginner:* It's the background worker that builds, runs, and manages containers.
   - *Technical:* It exposes a REST API to the CLI and delegates container lifecycle to `containerd` and `runc`.
6. **What is a Container Registry?**
   - *Beginner:* Like GitHub, but for Docker images (e.g., Docker Hub).
   - *Technical:* An OCI-compliant HTTP store for versioned image manifests and layer blobs.
7. **Why copy `package*.json` before `COPY . .`?**
   - *Beginner:* So Docker doesn't reinstall all packages every time you edit a source file.
   - *Technical:* Preserves the `RUN npm install` layer cache when only application source changes.
8. **What happens if I don't use `.dockerignore`?**
   - *Beginner:* Slow builds and huge images because `node_modules` and `.git` get sent to Docker.
   - *Technical:* Unfiltered build context increases daemon transfer time and risks baking secrets into layers.
9. **What is the difference between `npm install` and `npm ci`?**
   - *Beginner:* `npm ci` installs the exact versions from `package-lock.json` cleanly.
   - *Technical:* `npm ci` is deterministic, faster in clean environments, and removes existing `node_modules`.
10. **Does `EXPOSE 3000` publish the port to my laptop?**
    - *Beginner:* No, it's just a note saying the app listens on 3000. You still need `-p 3000:3000`.
    - *Technical:* `EXPOSE` adds metadata to the image config; `-p` configures host port forwarding.
11. **Why did `localhost` inside my container not work from my browser?**
    - *Beginner:* `localhost` inside the container means the container itself, not your laptop.
    - *Technical:* Bind the server to `0.0.0.0` inside the container so traffic forwarded via `-p` reaches it.
12. **What is a multi-stage build?**
    - *Beginner:* Building your app in one stage, then copying only the finished files into a tiny final stage.
    - *Technical:* Multiple `FROM` statements in one Dockerfile; `COPY --from=builder` transfers artifacts while discarding build tools.
13. **Why use `nginx:alpine` in the multi-stage example?**
    - *Beginner:* It's a tiny, fast web server for serving static `dist/` files.
    - *Technical:* Alpine Linux + Nginx provides a minimal runtime footprint compared to a full `node:22` image.
14. **Can I use multi-stage builds for backend APIs too?**
    - *Beginner:* Yes—you copy compiled binaries or production dependencies instead of `dist/`.
    - *Technical:* Works for Go, Rust, Java, TypeScript, and Python wheels.
15. **Why shouldn't I use the `:latest` tag in production?**
    - *Beginner:* `:latest` changes over time, so your build might break unexpectedly next month.
    - *Technical:* Pinning major/minor tags or SHA256 digests guarantees reproducible builds.
16. **Where does database data go when a container is removed?**
    - *Beginner:* Unless you use a Docker Volume, it disappears with the container.
    - *Technical:* Container writable layers are ephemeral; Volumes persist data on the host outside the container lifecycle.
17. **Why is running as `root` inside a container a risk?**
    - *Beginner:* If someone compromises the app, they have admin rights inside the container.
    - *Technical:* Use `USER node` (or a dedicated non-root UID) to follow least-privilege principles.
18. **How do I see why a container crashed?**
    - *Beginner:* Run `docker logs <container-name>`.
    - *Technical:* `docker logs` reads stdout/stderr captured by the container logging driver.
19. **How do I get a shell inside a running container?**
    - *Beginner:* Run `docker exec -it <name> /bin/sh`.
    - *Technical:* Executes a new process inside the container's existing namespaces.
20. **How do I clean up unused images and stopped containers?**
    - *Beginner:* Run `docker system prune`.
    - *Technical:* Removes stopped containers, unused networks, dangling images, and build cache.
