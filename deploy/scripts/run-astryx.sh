#!/usr/bin/env bash
# Run the separate PSI interface; never create or replace the shared database.
set -euo pipefail
if [[ "${1:-}" == "--help" ]]; then
  cat <<'HELP'
Run Astryx PSI on port 8082 against an EXISTING database.

WORK_ON_HOLIDAY_DB_PATH=/absolute/path/survey_results.db \
  deploy/scripts/run-astryx.sh

Or reuse the production environment (including its database and credentials):
WOH_BASE_ENV_FILE="$HOME/.config/work-on-holiday/work-on-holiday.env" \
  HOST=0.0.0.0 deploy/scripts/run-astryx.sh

Optional: PORT=8082, HOST=127.0.0.1, PYTHON=/path/to/venv/bin/python.
Run from a separate extracted directory. Does not stop any service, change
production files, initialize a blank database, or configure a watchdog.
HELP
  exit 0
fi
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd -P)"
cd "$PROJECT_ROOT"
if [[ -n "${WOH_BASE_ENV_FILE:-}" ]]; then
  [[ -f "$WOH_BASE_ENV_FILE" ]] || { echo 'Environment file not found' >&2; exit 1; }
  set -a
  # shellcheck disable=SC1090
  source "$WOH_BASE_ENV_FILE"
  set +a
fi
: "${WORK_ON_HOLIDAY_DB_PATH:?Set the EXISTING shared database path or WOH_BASE_ENV_FILE}"
export WORK_ON_HOLIDAY_DB_PATH
PYTHON="${PYTHON:-$PROJECT_ROOT/venv/bin/python}"
HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-8082}"
[[ -x "$PYTHON" ]] || { echo 'Python venv missing. Run: python3 -m venv venv && venv/bin/pip install -r requirements.txt' >&2; exit 1; }
"$PYTHON" - "$PROJECT_ROOT" "$HOST" "$PORT" <<'PY'
import os, sqlite3, socket, sys
from pathlib import Path
root=Path(sys.argv[1]); path=Path(os.environ['WORK_ON_HOLIDAY_DB_PATH']).expanduser()
if not path.is_absolute():
    raise SystemExit('Use an absolute shared database path to avoid connecting to the wrong instance.')
if not path.is_file():
    raise SystemExit('Shared database does not exist. No database was created.')
with sqlite3.connect(path.as_uri()+'?mode=rw',uri=True) as conn:
    names={r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    if not {'app_employee_directory','survey_responses'} <= names:
        raise SystemExit('Not a Work on Holiday database. Refusing to start.')
for asset in ['static/astryx/app.js','static/astryx/app.css']:
    if not (root/asset).is_file():raise SystemExit('Compiled Astryx assets missing: '+asset)
with socket.socket() as sock:
    try:sock.bind((sys.argv[2],int(sys.argv[3])))
    except OSError:raise SystemExit('Port unavailable. The existing process was not stopped.')
print('Astryx PSI: existing shared database verified; port '+sys.argv[3])
PY
exec "$PYTHON" -m uvicorn src.astryx_ui:app --host "$HOST" --port "$PORT"
