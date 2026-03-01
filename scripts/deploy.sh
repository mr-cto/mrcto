#!/bin/bash

# Deployment Script for Next.js project - mrcto
# Usage: ./deploy.sh

set -e

# Step 1: Build the project
npm install
npm run build

# Step 2: Set environment variables (example for Vercel runtime; modify as needed)
export NODE_ENV=production

# Step 3: Start the server
npm start

# Note: Customize this deployment script based on your needs and hosting provider.