# Contributing & Deployment Workflow

This repository (`AndriesLeemisa/afri-fitters`) powers the live **AfriFitters** production website at [https://afri-fitters.vercel.app](https://afri-fitters.vercel.app) via Vercel.

## Branching & Release Model

- **`main`** — Protected production branch. Every merge into `main` by the repository owner (`AndriesLeemisa`) automatically builds and deploys to production on Vercel.
- **`dev`** — Shared integration/development branch for ongoing changes.
- **`feat/<short-name>` / `fix/<short-name>`** — Short-lived feature or bugfix branches created from `main` (or `dev`).

> **Why Pull Requests into `main` are required:**
> Production hosting runs on the owner's Vercel Hobby account connected to this private repository. Direct pushes to `main` by non-owner GitHub collaborators are blocked by Vercel from triggering automatic deployments, whereas merging a Pull Request as `AndriesLeemisa` automatically triggers a clean production build and gives a review checkpoint before changes go live.

## Developer Workflow

1. Sync your local `main` and start a branch:
   ```bash
   git fetch origin
   git checkout main
   git pull origin main
   git checkout -b feat/your-change
   ```
   *(Or push ongoing work to the shared `dev` branch.)*
2. Make changes and verify locally before pushing:
   ```bash
   npm run build
   ```
3. Push your branch and open a Pull Request into `main` on GitHub:
   ```bash
   git push -u origin feat/your-change
   ```
4. The repository owner (`AndriesLeemisa`) reviews and merges the PR into `main`, which automatically triggers the Vercel production deployment.
