# Wedding Dress Showcase & Preview

Production-ready web service for a wedding dress gallery with an admin dashboard to manage inventory and homepage copy. Built for easy local development and low-cost deployment.

## Stack (Why This)

- **Next.js 14 (App Router)** for a unified frontend and backend API surface with server components.
- **Prisma + PostgreSQL** for a clean data model and reliable migrations.
- **NextAuth (Credentials)** for secure admin login and session handling.
- **Docker + docker-compose** for a single-command, reproducible environment.

## Quick Start (Docker)

```bash
docker-compose up -d --build
```

Then visit:
- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin`

Default admin credentials are seeded from `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).

## Local Development (Without Docker)

```bash
npm install
npm run db:deploy
npm run db:seed
npm run dev
```

You will need a local PostgreSQL instance and a `DATABASE_URL` pointing to it.

## Environment Variables

Required (see `.env` / `.env.example`):
- `DATABASE_URL` - Postgres connection string.
- `NEXTAUTH_SECRET` - Secret for session signing.
- `NEXTAUTH_URL` - Base URL (e.g. `http://localhost:3000`).
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` - Initial admin account.
- `RUN_MIGRATIONS`, `SEED_DATABASE` - Startup controls for the container.

## Content & Images

- Dresses include an image URL; admin can also upload images to `/public/uploads`.
- For production, point image URLs to S3/Cloudflare R2/CDN for scalable storage and caching.

## Deployment (Low-Cost Options)

- **Render** or **Railway**: deploy the Docker image + managed Postgres.
- **Fly.io**: app container + Postgres cluster.
- **Vercel + Neon**: deploy Next.js on Vercel and use Neon Postgres (set `DATABASE_URL`).

## Deploy to Render

1. Push this repo to GitHub.
2. In Render, choose **New +** -> **Blueprint**, and select the repo.
3. Render will read `render.yaml` and create both the web service and Postgres.
4. Set the following in the Render dashboard after the first deploy:
   - `NEXTAUTH_URL` = `https://<your-service>.onrender.com`
   - `ADMIN_PASSWORD` = a strong password
5. Redeploy the service.

Notes:
- File uploads are stored on the container filesystem; for production, use S3/R2 and paste CDN URLs into the admin image field.
- To stop reseeding on every deploy, set `SEED_DATABASE=false`.

## Admin Features

- Create, update, delete dresses (title, description, price, style, SKU, image).
- Manage homepage copy under the Admin Dashboard.

## Commands

```bash
npm run dev         # Next.js dev server
npm run build       # Production build
npm run start       # Production server
npm run lint        # ESLint
npm run db:migrate  # Create migrations (dev)
npm run db:deploy   # Apply migrations (prod)
npm run db:seed     # Seed initial data + admin
```
