#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

for tool in git node npm; do
  command -v "$tool" >/dev/null || { echo "Missing dependency: $tool" >&2; exit 1; }
done
git lfs version >/dev/null || { echo "Install Git LFS before continuing." >&2; exit 1; }
git lfs install --local
git submodule update --init -- upstream/simulator
git -C upstream/simulator lfs install --local
git -C upstream/simulator lfs pull
cd upstream/simulator/app
npm ci
echo "Setup complete. Run: bash scripts/run-simulator.sh (from lab root)"
