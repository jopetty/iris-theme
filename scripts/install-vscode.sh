#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if ! command -v code >/dev/null 2>&1; then
  echo "VS Code CLI 'code' not found in PATH." >&2
  exit 1
fi

cd "$ROOT_DIR"
npx @vscode/vsce package

VSIX_PATH="$(ls -t "$ROOT_DIR"/*.vsix | head -n 1)"
code --install-extension "$VSIX_PATH" --force

echo "Installed VS Code extension: $VSIX_PATH"
