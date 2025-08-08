#!/bin/bash

# Database seeding script

# Run Knex seed
knex seed:run --env $NODE_ENV

# Notify seeding completion
echo "Database seeding complete."
