# Repository Guidelines

## Project Structure & Module Organization

- `app/` holds Next.js App Router pages and layouts; routes live in folders with `page.tsx`, and API endpoints are under `app/api/*/route.ts`.
- `components/` contains shared React components; `components/ui/` is for UI primitives (buttons, inputs, cards).
- `lib/` hosts shared helpers and services (auth, Prisma client, AI service, static data).
- `prisma/` includes `schema.prisma`, migrations, and seed scripts; `dev.db` is the local SQLite database file.
- Styling is driven by `app/globals.css`, `tailwind.config.js`, and `postcss.config.js`.

## Build, Test, and Development Commands

Run scripts with `npm run <script>` (or `bun run <script>` if you prefer Bun).

- `dev` starts the Next.js dev server on `http://localhost:3000`.
- `build` creates a production build.
- `start` runs the production server after a build.
- `lint` runs Next.js ESLint checks.
- `db:generate` generates the Prisma client.
- `db:push` applies schema changes to the configured database.
- `db:seed` seeds data from `prisma/seed.js`.
- `docker-compose up` runs the app in a container with a local SQLite database.

## Coding Style & Naming Conventions

- TypeScript/React with semicolons; existing files use 4-space indentation.
- Component files use PascalCase; route folder names are lowercase or kebab-case (e.g., `app/how-it-works`).
- Use Tailwind CSS utility classes for styling; prefer existing `components/ui/` primitives.
- Linting uses `eslint-config-next` via `npm run lint`; no Prettier config is currently defined.

## Testing Guidelines

There is no automated test runner configured in this repo. If you add tests, use a `*.test.ts` or `*.test.tsx` naming pattern and document the runner you introduce. Until then, rely on `npm run lint` and manual smoke testing in `npm run dev`.

## Commit & Pull Request Guidelines

This checkout does not include Git history, so there is no established commit message convention. Use short, imperative messages (or Conventional Commits if your team adopts them). PRs should include a brief description, testing steps (e.g., `npm run lint`), and screenshots for UI changes.

## Configuration & Secrets

Local configuration lives in `.env` (for example, `DATABASE_URL` for SQLite). Keep real secrets out of the repo; use environment variables or docker-compose overrides for local values like `NEXTAUTH_SECRET`.
