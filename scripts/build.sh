#!/bin/bash

# Build script for production

# Set NODE_ENV to production
export NODE_ENV=production

# Build frontend assets
cd frontend
npm run build
cd ..

# Compile backend
npm run build:backend

# Notify build completion
echo "Build complete."
