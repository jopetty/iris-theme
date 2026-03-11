#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCE_DIR="$ROOT_DIR/ghostty"
TARGET_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/ghostty/themes"

mkdir -p "$TARGET_DIR"
cp "$SOURCE_DIR"/* "$TARGET_DIR"/

echo "Installed Ghostty themes to $TARGET_DIR"
echo "Example:"
echo "  theme = iris-ocean"
echo "  theme = iris-ocean-dark"
echo "  theme = light:iris-ocean,dark:iris-ocean-dark"
