1111#!/usr/bin/env bash
# UMY Klussenbedrijf — start the website locally.
# Double-click or run:  ./run.sh
set -e

# Move into the folder this script lives in, so it works from anywhere.
cd "$(dirname "$0")"

# Install dependencies the first time (or if they're missing).
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies (first run only)..."
  npm install
fi

echo ""
echo "Starting the UMY website..."
echo "Open this in your browser:  http://localhost:5173"
echo "Press Ctrl+C in this window to stop."
echo ""

npm run dev
