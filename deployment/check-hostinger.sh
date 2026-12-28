#!/usr/bin/env bash
# Read-only checks. No redirects, insecure TLS, or attempts to repair server files.
set -euo pipefail
case "${1:-}" in
  before|after) phase="$1" ;;
  *) exit 2 ;;
esac
[[ "$HOSTINGER_DOMAIN" == europeairporttaxi.com ]] || exit 2
body="$(mktemp)"
headers="$(mktemp)"
trap 'rm -f "$body" "$headers"' EXIT

check_page() {
  local path="$1" code
  code="$(curl -sS --max-time 20 -H 'Cache-Control: no-cache' -D "$headers" \
    -o "$body" -w '%{http_code}' "https://${HOSTINGER_DOMAIN}${path}?release=${GITHUB_SHA}")" || return 1
  [[ "$code" == 200 ]] || return 1
  grep -Eiq '^x-robots-tag:[[:space:]]*noindex,[[:space:]]*nofollow[[:space:]]*$' "$headers" || return 1
  grep -Fq "rel=\"canonical\" href=\"https://${HOSTINGER_DOMAIN}${path}\"" "$body" || return 1
  if [[ "$phase" == after && "$path" != / ]]; then
    grep -aEo '<h1[^>]*>.*</h1>' "$body" | sed -E 's/<[^>]*>//g' | grep -F 'Airport Taxi &amp; Chauffeur Service' >/dev/null || return 1
    grep -Fq 'name="robots" content="noindex, nofollow"' "$body" || return 1
  fi
  echo "Verified $path ($phase)"
}

for path in / /airports/{frankfurt,paris-cdg,amsterdam-schiphol,barcelona,rome-fiumicino,london-heathrow}-airport-transfer/; do
  for attempt in 1 2 3; do
    if check_page "$path"; then break; fi
    if [[ "$attempt" == 3 ]]; then
      echo "::error::Failed $phase check on $path. Verify HTTP, canonical, header and release markup."
      exit 1
    fi
    sleep 10
  done
done
