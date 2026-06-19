# FCD Studio

Marketing site for FCD Studio — a brand design studio offering logo design, brand identity, poster design, social media creatives, and campaign systems. Built with Next.js (App Router) and Tailwind CSS.

## Project structure

```
.
├── client/              Next.js app (the entire frontend lives here)
│   ├── app/             Routes, layouts, and global styles
│   ├── components/      UI, layout, motion, and section components
│   ├── lib/              Brand constants, studio data, design-system tokens
│   ├── Dockerfile        Production container image for the client
│   └── vercel.json       Vercel build config
├── .github/workflows/   CI pipeline
└── docker-compose.yml   Local/production container orchestration
```

There is currently no backend/server — `client/` is the entire application.

## Getting started

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

See [client/README.md](client/README.md) for app-specific notes.

## Running with Docker

```bash
docker compose up --build
```

Serves the production build at [http://localhost:3000](http://localhost:3000).

## CI

`.github/workflows/ci.yml` runs on every push/PR to `main`:
- installs dependencies, lints, and builds `client/`
- builds the production Docker image to catch container-build regressions

## Deployment

Set the Vercel project's **Root Directory** to `client` in the dashboard. [client/vercel.json](client/vercel.json) then only needs to declare the framework — all paths are resolved relative to `client/`.
