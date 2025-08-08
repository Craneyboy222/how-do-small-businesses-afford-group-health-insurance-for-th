#!/bin/bash

# Deployment script

# Ensure we are in the correct directory
echo "Deploying application..."

# Pull the latest code
git pull origin main

# Install dependencies
npm install

# Build the application
./scripts/build.sh

# Run database migrations
./scripts/migrate.sh

# Restart application (assuming PM2 is used for process management)
pm2 restart ecosystem.config.js

# Notify deployment completion
echo "Deployment complete."
