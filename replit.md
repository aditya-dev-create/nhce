# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, Tailwind CSS, Framer Motion, Recharts

## Artifacts

### Global Gig Payment System (`artifacts/gig-payments`)
- Full-stack fintech web app for blockchain-based cross-border payments
- Deployed at preview path: `/`
- Dark-themed, Stripe-inspired UI
- **Pages**: Landing, Dashboard, Wallet, Send Payment, Transactions, Identity, Settings

### API Server (`artifacts/api-server`)
- Express 5 REST API at path `/api`
- Routes: `/wallet`, `/transfer`, `/transactions`, `/rates`, `/dashboard/summary`, `/dashboard/earnings`, `/identity`
- Connects to PostgreSQL with Drizzle ORM

## DB Schema

- `wallets` — user balances in USD/INR/EUR + earnings stats
- `transactions` — cross-border payment records
- `identity_verifications` — KYC document status

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/gig-payments run dev` — run frontend locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
