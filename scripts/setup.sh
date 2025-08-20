#!/bin/bash

# Update package lists
sudo apt-get update -y

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
sudo apt-get install -y awscli

# Install and configure Firebase CLI
curl -sL https://firebase.tools | bash

# Clone the repository
if [ ! -d "my-enterprise-app" ]; then
  git clone https://github.com/username/my-enterprise-app.git
fi

# Navigate into the project directory
cd my-enterprise-app

# Install backend and frontend dependencies
npm install
cd frontend && npm install && cd ..

# Create environment variables file
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Please configure your .env file with appropriate values."
fi

# Generate JWT secret
SECRET=$(openssl rand -base64 32)
echo "JWT_SECRET=$SECRET" >> .env

# Set up PostgreSQL database
sudo -u postgres psql -c "CREATE DATABASE enterprise_app_db;"
sudo -u postgres psql -c "CREATE USER enterprise_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE enterprise_app_db TO enterprise_user;"

# Finished setup
echo "Setup complete. Please configure any remaining settings in .env."