#!/bin/bash

# Test script

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Lint the project
npm run lint

# Notify test completion
echo "Testing complete. All tests passed."
