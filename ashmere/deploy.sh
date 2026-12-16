#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="${ASHMERE_PAGES_REPO:-teacherrobcavill-crypto/ashmere}"
PUB="$DIR/.publish"

"$DIR/build.sh"

if ! gh repo view "$REPO" >/dev/null 2>&1; then
  gh repo create "$REPO" --public --description "Ashmere — Interactive Fiction Adventure"
fi

if [[ ! -d "$PUB/.git" ]]; then
  rm -rf "$PUB"
  git clone --depth 1 "https://github.com/$REPO.git" "$PUB" 2>/dev/null || {
    mkdir -p "$PUB"
    git -C "$PUB" init -b main >/dev/null
    git -C "$PUB" remote add origin "https://github.com/$REPO.git"
  }
fi

mkdir -p "$PUB/assets/audio/web" "$PUB/assets/audio/wyrmtithe/web" "$PUB/assets/audio/thornwinter/web" "$PUB/assets/audio/book4/web" "$PUB/assets/audio/book5/web" "$PUB/assets/data" "$PUB/assets/js"
cp "$DIR/dist/index.html" "$PUB/index.html"
rsync -a --delete "$DIR/assets/art/" "$PUB/assets/art/"
rsync -a --delete "$DIR/assets/audio/web/" "$PUB/assets/audio/web/"
rsync -a --delete "$DIR/assets/audio/wyrmtithe/web/" "$PUB/assets/audio/wyrmtithe/web/"
rsync -a --delete "$DIR/assets/audio/thornwinter/web/" "$PUB/assets/audio/thornwinter/web/"
rsync -a --delete "$DIR/assets/audio/book4/web/" "$PUB/assets/audio/book4/web/"
rsync -a --delete "$DIR/assets/audio/book5/web/" "$PUB/assets/audio/book5/web/"
rsync -a --delete "$DIR/assets/data/" "$PUB/assets/data/"
rsync -a --delete "$DIR/assets/js/" "$PUB/assets/js/"
touch "$PUB/.nojekyll"

git -C "$PUB" add -A
if ! git -C "$PUB" diff --cached --quiet; then
  git -C "$PUB" commit -m "Deploy Ashmere static build" >/dev/null
  git -C "$PUB" push origin main
else
  echo "No changes to deploy."
fi

# Ensure GitHub Pages is enabled on main /
gh api -X POST "repos/$REPO/pages" \
  -f build_type=legacy \
  -f "source[branch]=main" \
  -f "source[path]=/" >/dev/null 2>&1 || true

OWNER="${REPO%%/*}"
NAME="${REPO##*/}"
echo ""
echo "Deployed! URL: https://${OWNER}.github.io/${NAME}/"
