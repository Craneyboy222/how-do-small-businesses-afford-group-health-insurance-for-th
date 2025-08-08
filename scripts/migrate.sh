#!/bin/bash

# Database migration script

# Run Knex migrations
knex migrate:latest --env $NODE_ENV

# Notify migration completion
echo "Database migrations applied."
