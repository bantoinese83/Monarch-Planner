<div align="center">

# Monarch Planner

Daily mission control for operators who want ruthless focus, consistent energy rituals, and accountable execution.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://www.prisma.io/)
[![Neon](https://img.shields.io/badge/Neon-Postgres-00E599?logo=postgresql)](https://neon.tech/)
[![License](https://img.shields.io/badge/License-MIT-0c111d.svg)](#)

</div>

## Stack

- **Next.js 16 (App Router + Turbopack)**
- **TypeScript strict** + ESLint/Prettier
- **TailwindCSS 3.4** (custom design tokens + glassmorphism theme)
- **Prisma 6** ↔ **Neon Postgres**
- **React Context + Hooks** for auth, planner state, and persisted selections
- **Zod** validation, **bcrypt/jose** auth, **react-hot-toast** feedback

## Features

- Role-aware auth with session JWTs and rotating tokens
- Day-level planner with rituals, focus statements, vitals, and tactical blocks
- Energy checkpoints (AM/Midday/PM) and end-of-day summaries
- Skeleton loaders, empty states, and toasts for every async flow
- API routes for plans, tasks, checkpoints, and auth (REST, typed payloads)

## UI Preview

| Login | Planner Shell |
| --- | --- |
| ![Login](public/screenshots/login.png) | ![Planner](public/screenshots/planner.png) |

## Getting Started

```bash
cp .env.example .env        # configure DATABASE_URL + JWT_SECRET
npm install
npm run prisma:migrate
npm run prisma:seed         # seeds Pilot Monarch demo account
npm run dev
```

Visit `http://localhost:3000`, sign in with the seeded credentials (see `.env`/`prisma/seed.ts`), and start drafting plans.

## Quality Gates

| Command | Purpose |
| --- | --- |
| `npx tsc --noEmit --strict` | Type safety (no implicit anys, full strictness) |
| `npm run build` | Next.js production build (SSR + static routes) |
| `npm run lint` | ESLint (Next config + custom rules) |
| `npm run format` | Prettier (repo-wide formatting) |
| `npx knip` | Dead code + dependency analysis |

CI should mirror this sequence to guarantee a 100/100 cleanliness score.

## Deployment

Any modern provider works. For best DX:

1. Provision Neon/Postgres (pooler URL, `sslmode=require`).
2. Set `DATABASE_URL`, `JWT_SECRET`, and optional `SESSION_TTL_HOURS`.
3. Run `npm run prisma:migrate && npm run prisma:seed`.
4. Deploy via Vercel/Netlify/Fly/etc. (`npm run build` is production ready).

## Roadmap

- Web push + email nudges for missed checkpoints
- Team workspaces with RBAC + shared rituals
- Mobile-first gesture flows
- Insights feed (energy trends, blocker heatmaps)

PRs and ideas welcome. Keep it purposeful, pragmatic, and obsess over operator experience.
