#!/bin/bash

# Setup script for environment initialization

# Install Node.js dependencies
npm install

# Install global dependencies
npm install -g knex

# Set environment variables
export NODE_ENV=development
export DATABASE_URL=postgres://username:password@localhost:5432/health_insurance_db
export AWS_ACCESS_KEY_ID=your_aws_access_key_id
export AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key

# Create necessary directories
mkdir -p logs uploads

# Run migrations and seed database
./scripts/migrate.sh
./scripts/seed.sh
