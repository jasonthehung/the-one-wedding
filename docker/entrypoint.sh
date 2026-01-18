#!/bin/sh
set -e

if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    echo "Running Prisma migrations..."
    npx prisma migrate deploy
fi

if [ "${SEED_DATABASE:-true}" = "true" ]; then
    echo "Seeding database..."
    node prisma/seed.js
fi

echo "Starting Next.js..."
exec npm run start
