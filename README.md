# Ruta: MVP scaffold

Next.js App Router, React, TypeScript, Tailwind CSS and a shadcn/ui foundation. Routes follow the [page map](outputs/PAGES.md); colors follow the [MVP design](outputs/DESIGN_THEME.md).

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. `npm run typecheck`, `npm run lint` and `npm run build` check the scaffold.

## Status

Staff and guest screens are currently placeholders. The guest preview is `/t/preview`; it is not a working QR code. Sign-in, permissions, menu data, orders, payment, the API and a database seed are not implemented yet. Access to staff routes is not protected yet, so the scaffold is for local development only.

The Prisma schema and two SQL migrations (`init` and `guest_ux`) are drafted in `prisma/`, but have not been applied to a database. `prisma.config.ts` points to `prisma/seed.ts`, which does not exist yet. Set `DATABASE_URL` (see `.env.example`) before running any Prisma command that touches the database.

Prisma, Better Auth and Zod dependencies are installed for the next stage. Before implementing sign-in, resolve the open question about the technical email field in the [brief](outputs/PRODUCT_BRIEF.md). Business logic for the future `orders`, `tables`, `menu`, `payments` modules must stay outside the UI and Next.js handlers.
