#!/bin/bash

# Navigate to the frontend and build it
cd frontend
npm run build
cd ..

# Transpile and bundle backend code if necessary
echo "Building backend..."
# Example: Babel transpilation
npm run build-backend

# Notify build completion
echo "Build complete."