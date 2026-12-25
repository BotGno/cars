#!/usr/bin/env bash
# Quick checks for this repo. Nothing to install.
cd "$(dirname "$0")/.." || exit 1
failed=0
for file in *.js; do
  node --check "$file" || failed=1
done
exit "$failed"
