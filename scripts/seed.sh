#!/bin/bash

# Run database seeds
npx sequelize-cli db:seed:all

# Notify seeding completion
echo "Database seeding complete."