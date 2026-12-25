#!/usr/bin/env bash
# Quick checks for this repo. Nothing to install.
cd "$(dirname "$0")/.." || exit 1
failed=0
for file in *.js cars-data/*.js; do
  node --check "$file" || failed=1
done
node .claude/check-data.js || failed=1
exit "$failed"
