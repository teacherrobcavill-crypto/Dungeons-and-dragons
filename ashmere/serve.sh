#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-4178}"

"$DIR/build.sh"

LAN_IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || true)"
TS_IP="$(command -v tailscale >/dev/null 2>&1 && tailscale ip -4 2>/dev/null | head -n 1 || true)"

echo ""
echo "Serving Ashmere (bound to 0.0.0.0:$PORT):"
echo "  Local:     http://127.0.0.1:$PORT"
if [[ -n "$LAN_IP" ]]; then
  echo "  LAN:       http://$LAN_IP:$PORT"
fi
if [[ -n "$TS_IP" ]]; then
  echo "  Tailscale: http://$TS_IP:$PORT"
fi
echo ""

exec python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIR/dist"
