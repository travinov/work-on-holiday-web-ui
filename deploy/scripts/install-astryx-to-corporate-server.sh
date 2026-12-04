#!/usr/bin/env bash
# Run on the workstation after extracting the Astryx release ZIP.
set -euo pipefail
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
  cat <<'HELP'
Install a second UI on the same corporate server, without sudo.
8081 remains production; Astryx uses 8082 and the EXISTING production DB/env.
Run from the extracted release: bash deploy/scripts/install-astryx-to-corporate-server.sh
Defaults (paths relative to the remote home, or absolute):
  DEPLOY_HOST=tsles-assai0001.esrt.sber.ru
  DEPLOY_USER=CI09479675-lnx-travinov
  DEPLOY_PORT=22
  REMOTE_PROD_APP=apps/work-on-holiday
  REMOTE_PROD_ENV=.config/work-on-holiday/work-on-holiday.env
  REMOTE_ASTRYX_APP=apps/work-on-holiday-astryx
  REMOTE_ASTRYX_STATE=.local/state/work-on-holiday-astryx
Uses production's existing Python environment without modifying it.
First install only: occupied port or existing destination stops installation.
HELP
  exit 0
fi
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd -P)"
cd "$ROOT"
for command in ssh tar; do command -v "$command" >/dev/null || { echo "Missing: $command" >&2; exit 1; }; done
[[ -f static/astryx/app.js && -f static/astryx/app.css ]] || { echo 'Extract the complete Astryx release first.' >&2; exit 1; }
SSH=(ssh -p "${DEPLOY_PORT:-22}")
TARGET="${DEPLOY_USER:-CI09479675-lnx-travinov}@${DEPLOY_HOST:-tsles-assai0001.esrt.sber.ru}"
quote() { printf "'%s'" "$(printf '%s' "$1" | sed "s/'/'\\\\''/g")"; }
ARGS=(--prod-app "${REMOTE_PROD_APP:-apps/work-on-holiday}" --prod-env "${REMOTE_PROD_ENV:-.config/work-on-holiday/work-on-holiday.env}" --app "${REMOTE_ASTRYX_APP:-apps/work-on-holiday-astryx}" --state "${REMOTE_ASTRYX_STATE:-.local/state/work-on-holiday-astryx}")
REMOTE='python3 -'
for arg in "${ARGS[@]}"; do REMOTE+=" $(quote "$arg")"; done
echo '[Astryx] Checking production configuration and port 8082; production stays running.'
"${SSH[@]}" "$TARGET" "$REMOTE --check" < deploy/scripts/install-astryx-server.py

PACKAGE="$(mktemp -t woh-astryx.XXXXXX)"
UPLOAD=''
cleanup() {
  rm -f "$PACKAGE"
  if [[ -n "$UPLOAD" ]]; then "${SSH[@]}" "$TARGET" "rm -f $(quote "$UPLOAD")" >/dev/null 2>&1 || true; fi
}
trap cleanup EXIT
# Explicit source roots; no local DB, environment, reports, node_modules or credentials.
COPYFILE_DISABLE=1 COPY_EXTENDED_ATTRIBUTES_DISABLE=1 tar --exclude='__pycache__' --exclude='*.pyc' --exclude='.DS_Store' \
  --exclude='*.db' --exclude='*.sqlite*' --exclude='.env*' \
  -czf "$PACKAGE" src templates static deploy/scripts requirements.txt deploy/ASTRYX_PSI.md
UPLOAD="$("${SSH[@]}" "$TARGET" 'umask 077; mktemp /tmp/woh-astryx.XXXXXXXX.tar.gz')"
[[ "$UPLOAD" == /tmp/woh-astryx.*.tar.gz && "$UPLOAD" != *$'\n'* ]] || { echo 'Unexpected remote upload path' >&2; exit 1; }
echo '[Astryx] Uploading code and compiled UI assets.'
"${SSH[@]}" "$TARGET" "cat > $(quote "$UPLOAD")" < "$PACKAGE"
"${SSH[@]}" "$TARGET" "$REMOTE --archive $(quote "$UPLOAD")" < deploy/scripts/install-astryx-server.py
echo "[Astryx] Ready: http://${DEPLOY_HOST:-tsles-assai0001.esrt.sber.ru}:8082/"
