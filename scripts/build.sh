#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
cd "$root"
rm -rf dist
mkdir -p dist/server
npx vite build
node scripts/build.mjs
echo "Built NexCraft Worker"
