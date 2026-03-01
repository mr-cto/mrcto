#!/bin/bash

# Rollback Script for mrcto Deployment
# Usage: ./rollback.sh <previous_commit_hash>

set -e

if [ -z "$1" ]; then
  echo "Error: Please provide the previous commit hash to roll back to."
  echo "Usage: ./rollback.sh <previous_commit_hash>"
  exit 1
fi

PREVIOUS_COMMIT=$1

# Step 1: Checkout the previous commit
git checkout $PREVIOUS_COMMIT

# Step 2: Rebuild the project
npm install
npm run build

# Step 3: Restart the application
npm start

# Step 4: Optional - Notify the team
# echo "Rollback completed to commit $PREVIOUS_COMMIT" | mail -s "Rollback Notice" team@example.com

# Note: Customize this rollback script as per your hosting/release policies.