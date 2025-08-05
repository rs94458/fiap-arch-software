#!/bin/bash
set -e

echo "Running migrations..."
npm run migration:up

echo "Starting application..."
exec node dist/src/main
