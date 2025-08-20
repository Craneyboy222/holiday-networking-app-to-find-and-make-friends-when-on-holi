#!/bin/bash

# Ensure the latest code is pulled from the repository
git pull origin main

# Build the application
./scripts/build.sh

# Apply database migrations
./scripts/migrate.sh

# Restart the application
echo "Deploying application..."
# Assuming we use PM2 for process management
pm2 restart all

# Notify completion
echo "Deployment complete."