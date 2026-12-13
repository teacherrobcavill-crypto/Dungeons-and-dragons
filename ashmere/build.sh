#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ -z "${TWEEGO_BIN:-}" ]]; then
  if [[ -x "$DIR/.tools/tweego" ]]; then
    TWEEGO_BIN="$DIR/.tools/tweego"
  elif [[ -x "$DIR/../if-prototype/.tools/tweego" ]]; then
    TWEEGO_BIN="$DIR/../if-prototype/.tools/tweego"
  else
    TWEEGO_BIN="$(command -v tweego || true)"
  fi
fi

if [[ -z "${TWEEGO_PATH:-}" ]]; then
  if [[ -d "$DIR/.tools/storyformats" ]]; then
    FORMATS_DIR="$DIR/.tools/storyformats"
  elif [[ -d "$DIR/../if-prototype/.tools/storyformats" ]]; then
    FORMATS_DIR="$DIR/../if-prototype/.tools/storyformats"
  else
    FORMATS_DIR=""
  fi
else
  FORMATS_DIR="$TWEEGO_PATH"
fi

if [[ -z "$TWEEGO_BIN" || ! -x "$TWEEGO_BIN" ]]; then
  echo "Error: tweego binary not found. Set TWEEGO_BIN or place it in .tools/tweego" >&2
  exit 1
fi

mkdir -p "$DIR/dist"
ln -sfn "$DIR/assets" "$DIR/dist/assets"

node "$DIR/battlefield/scripts/validate-data.mjs"
(cd "$DIR/battlefield" && npm test && npm run build)

node "$DIR/lint-twee.mjs" "$DIR/src"
node --test "$DIR"/*.test.mjs
if command -v python3 >/dev/null 2>&1; then
  python3 -m unittest discover -s "$DIR/music-prompts" -p "test_*.py"
fi
TWEEGO_PATH="$FORMATS_DIR" "$TWEEGO_BIN" -f sugarcube-2 --head "$DIR/head.html" -o "$DIR/dist/index.html" "$DIR/src"
echo "Built $DIR/dist/index.html"
