# Live Demo Guide — Single-Stage vs Multi-Stage Docker Builds

## Prerequisites
- Docker Desktop or Docker Engine running locally (`docker --version`)
- A sample frontend app with `package.json` and a `build` script outputting to `dist/`

## 1. Single-Stage Build
```dockerfile
FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```
Run in terminal:
```bash
docker build -f Dockerfile.single -t demo:single .
docker run -d --name demo-single -p 3000:3000 demo:single
```

## 2. Multi-Stage Build
```dockerfile
# Build stage
FROM node:22 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```
Run in terminal:
```bash
docker build -f Dockerfile.multi -t demo:multi .
docker run -d --name demo-multi -p 8080:80 demo:multi
```

## 3. Image Comparison
```bash
docker images demo
```
Record the actual measured image sizes and build times directly into **Slide 12 (Build Comparison & Live Demo)** during the session.

## 4. Backup Plan if Docker Fails Live
- Walk through the syntax-highlighted Dockerfiles on Slides 10 and 11.
- Explain `EXPOSE` (documentation) vs `-p` (host port publishing) and why `COPY --from=builder` excludes `node_modules` and source files.
