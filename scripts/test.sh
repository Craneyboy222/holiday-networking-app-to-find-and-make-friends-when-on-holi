#!/bin/bash

# Run backend tests
npm run test

# Navigate and run frontend tests
cd frontend
npm run test
cd ..

# Notify test completion
echo "All tests completed."