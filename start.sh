#!/bin/sh
# Migrate DB
echo "Running migrations..."
npm run db:deploy

# Seed DB
echo "Seeding database..."
npm run db:seed

# Start App
echo "Starting Next.js..."
npm run dev
