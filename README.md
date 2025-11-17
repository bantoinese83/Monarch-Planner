<div align="center">

# Monarch Planner

Daily mission control for operators who want ruthless focus, consistent energy rituals, and accountable execution.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://www.prisma.io/)
[![Neon](https://img.shields.io/badge/Neon-Postgres-00E599?logo=postgresql)](https://neon.tech/)
[![License](https://img.shields.io/badge/License-MIT-0c111d.svg)](#)

</div>

---

## Table of Contents

1. [Stack](#stack)
2. [Features](#features)
3. [UI Preview](#ui-preview)
4. [Getting Started](#getting-started)
5. [Environment](#environment)
6. [Core Scripts](#core-scripts)
7. [Architecture](#architecture)
8. [API Surface](#api-surface)
9. [Data Model](#data-model)
10. [Quality Gates](#quality-gates)
11. [Deployment](#deployment)
12. [Roadmap](#roadmap)

---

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

Visit `http://localhost:3000`, sign in with the seeded credentials (`pilot@monarch.run` / `ChangeMe123!`), and start drafting plans.

## Environment

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Neon/Postgres pooler connection string (`sslmode=require`) |
| `JWT_SECRET` | ✅ | 64+ char secret for signing session tokens |
| `SESSION_TTL_HOURS` | ➖ | Defaults to `18`. Controls JWT + session expiry |
| `SEED_USER_*` | ➖ | Convenience credentials for `npm run prisma:seed` |

> The project uses `dotenv` via `prisma.config.ts` and `prisma/seed.ts`. Next.js loads `.env` automatically during `dev`/`build`.

## Core Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Turbopack dev server with hot reload and strict type checks |
| `npm run build` / `start` | Production build and runtime |
| `npm run prisma:migrate` | Applies schema changes to the configured database |
| `npm run prisma:seed` | Inserts Pilot Monarch plan/ritual/task data |
| `npm run prisma:generate` | Re-generates Prisma Client when schema changes |
| `npm run format` | Prettier repo sweep |
| `npm run lint` | ESLint (includes TypeScript + Next rules) |

## Architecture

```
src/
├── app/                 # Next.js App Router (SSR + API routes)
│   ├── api/             # REST endpoints (auth, plans, tasks, checkpoints)
│   ├── layout.tsx       # Root layout with providers + fonts
│   └── page.tsx         # Planner entry point
├── components/          # UI primitives and planner surface
├── context/             # Auth + Planner providers (React Context API)
├── hooks/               # Custom hooks (localStorage persistence, etc.)
├── lib/                 # Prisma client, auth helpers, validators
├── types/               # Centralized shared TypeScript types
└── generated/           # (none) uses `@prisma/client` directly
```

- **State**: Auth session stored in localStorage + React Context. Planner state persisted per-day using a custom hook.
- **API**: Each feature has an isolated route. Zod enforces payload shape before reaching Prisma.
- **Error Handling**: API routes throw `AppError` with HTTP status codes; client surfaces `react-hot-toast` feedback.
- **Styling**: Tailwind with custom theme tokens, glass panels, and animation utilities.

## API Surface

| Method | Route | Description |
| --- | --- | --- |
| `POST /api/auth/login` | Email/password auth, returns `{ user, session }` |
| `GET /api/auth/me` | Validates bearer token, returns fresh JWT + user |
| `GET /api/plans?date=ISO` | Fetch plan for a specific day |
| `POST /api/plans` | Upsert plan metadata (focus statement, vitals, status) |
| `POST /api/tasks` | Create task on a plan |
| `PATCH /api/tasks/:taskId` | Update task status or metadata |
| `DELETE /api/tasks/:taskId` | Remove task from plan |
| `POST /api/checkpoints` | Log AM/Midday/PM energy + reflection |

All endpoints require an `Authorization: Bearer <token>` header except `auth/login`.

## Data Model

```
User ─┬─< Plan ─┬─< PlanTask
      │         ├─< PlanCheckpoint (MORNING/MIDDAY/EVENING)
      │         └─< PlanRitual (MORNING/RESET/EVENING)
      └─< Session (JWT-backed server session)
```

- `Plan` is unique per `userId + planDate` and tracks focus statements, energy/ confidence sliders, status, etc.
- `PlanTask` stores cadenced work blocks (title, detail, timeline, priority, category, order).
- `PlanCheckpoint` captures energy/mood snapshots through the day.
- `PlanRitual` documents recurring rituals with completion timestamps.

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

Any modern provider works. Recommended steps:

1. Provision Neon/Postgres (pooler URL, `sslmode=require`).
2. Set `DATABASE_URL`, `JWT_SECRET`, and optional `SESSION_TTL_HOURS`.
3. Run `npm run prisma:migrate && npm run prisma:seed`.
4. Deploy via Vercel/Netlify/Fly/etc. (`npm run build` is production ready).

## Roadmap

- Web push + email nudges for missed checkpoints
- Team workspaces with RBAC + shared rituals
- Mobile-first gesture flows
- Insights feed (energy trends, blocker heatmaps)

---

PRs and ideas welcome. Keep it purposeful, pragmatic, and obsess over operator experience.
