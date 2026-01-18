#!/bin/bash
echo "Setting up project..."

# 1. Install dependencies if needed
# npm install

# 2. Generate Prisma Client
echo "Generating Prisma Client..."
npm run db:generate

# 3. Apply migrations
echo "Running migrations..."
npm run db:deploy

# 4. Seed Database
echo "Seeding Database..."
npm run db:seed

# 5. Build Project
echo "Building..."
npm run build

echo "Setup complete! Run 'npm start' to launch or 'docker-compose up' for containerized mode."
