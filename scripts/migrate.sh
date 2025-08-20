#!/bin/bash

# Run database migrations
npx sequelize-cli db:migrate

# Notify migration completion
echo "Database migration complete."