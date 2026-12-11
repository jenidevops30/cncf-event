# Docker Live Demo Checklist

## Pre-Demo Verification
- [ ] Docker CLI available (`docker --version` — verified `29.10.1` on host)
- [ ] Pre-pull base images before going on stage:
  ```bash
  docker pull node:22
  docker pull nginx:alpine
  ```
- [ ] Sample frontend app ready with `Dockerfile.single` and `Dockerfile.multi`

## Demo 1: Single-Stage Build (VERIFIED BUILD)
```bash
docker build -t docker-cncf:single-stage -f Dockerfile .
docker run -d --rm --name cncf-single -p 3009:3000 docker-cncf:single-stage
```
- **Measured Image Size:** `1.96GB` disk usage (`500MB` content size)

## Demo 2: Multi-Stage Build (VERIFIED BUILD & HTTP 200)
```bash
docker build -t docker-cncf:multi-stage -f Dockerfile.multistage .
docker run -d --rm --name cncf-multi -p 8081:80 docker-cncf:multi-stage
```
- **Measured Image Size:** `103MB` disk usage (`29MB` content size)
- **HTTP Response:** `200 OK` on `http://localhost:8081`

## Backup Plan (Zero Internet Required)
- **If `docker build` fails:** Use the syntax-highlighted Dockerfiles on Slides 10 and 11 to walk through each instruction.
- **If container fails to start:** Show `docker logs <name>` as a live debugging example.
- **If projector/browser glitches:** Refresh (`F5`) — URL hash (`#slide-N`) restores the exact slide.
