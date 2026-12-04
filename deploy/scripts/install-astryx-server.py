#!/usr/bin/env python3
"""First installation only. Run via SSH from install-astryx-to-corporate-server.sh."""
import argparse
from datetime import datetime
import importlib.util
import json
import os
from pathlib import Path
import shlex
import shutil
import socket
import sqlite3
import subprocess
import tarfile
import tempfile
import time
import urllib.request
import uuid


def resolve(value):
    path = Path(value).expanduser()
    return (path if path.is_absolute() else Path.home() / path).resolve()


def load_env(path):
    # Existing, trusted production shell environment. Never log values or errors
    # from sourcing it: they may contain credentials.
    result = subprocess.run(['bash', '-c', 'set -ae; source "$1"; env -0', '_', str(path)],
                            capture_output=True)
    if result.returncode:
        raise RuntimeError('Cannot load production environment file')
    return dict(part.decode().split('=', 1) for part in result.stdout.split(b'\0') if b'=' in part)


def disjoint(a, b):
    return a != b and a not in b.parents and b not in a.parents


def verify_live_database(db, proc=Path('/proc')):
    """Check the DB setting of the Linux process actually listening on 8081."""
    inodes = set()
    for name in ('net/tcp', 'net/tcp6'):
        table = proc / name
        if table.exists():
            for line in table.read_text().splitlines()[1:]:
                columns = line.split()
                if len(columns) > 9 and columns[3] == '0A' and int(columns[1].split(':')[1], 16) == 8081:
                    inodes.add('socket:[' + columns[9] + ']')
    found = False
    for process in proc.glob('[0-9]*'):
        try:
            if not any(os.readlink(fd) in inodes for fd in (process / 'fd').iterdir()):
                continue
            environ = dict(part.decode().split('=', 1) for part in (process / 'environ').read_bytes().split(b'\0') if b'=' in part)
            value = environ.get('WORK_ON_HOLIDAY_DB_PATH')
            if not value:
                raise RuntimeError('Live production has no explicit database setting; refusing to guess its database')
            live_db = Path(value).expanduser()
            if not live_db.is_absolute():
                live_db = (process / 'cwd').resolve() / live_db
            if not live_db.samefile(db):
                raise RuntimeError('Production env DB differs from the live process on 8081; no files were installed')
            found = True
        except (PermissionError, FileNotFoundError, ProcessLookupError):
            continue
    if not found:
        raise RuntimeError('Cannot verify the database of the live 8081 process through Linux /proc. Run as the production OS user.')


def inspect(args):
    prod, envfile, app, state = map(resolve, (args.prod_app, args.prod_env, args.app, args.state))
    if not all(disjoint(a, b) for a, b in ((prod, app), (prod, state), (app, state))):
        raise RuntimeError('Production, Astryx and runtime directories must be separate, non-nested paths')
    if any(c in str(p) for p in (prod, envfile, app, state) for c in '\n\r%'):
        raise RuntimeError('Paths containing newline or % cannot be used in cron')
    if app.exists() or state.exists():
        raise RuntimeError('Astryx destination or state already exists. First install only; nothing overwritten.')
    for command in ('screen', 'crontab', 'bash'):
        if not shutil.which(command):
            raise RuntimeError('Required server command missing: ' + command)
    python = prod / 'venv/bin/python'
    if not python.is_file() or not envfile.is_file():
        raise RuntimeError('Production Python or environment file missing; check REMOTE_PROD_APP / REMOTE_PROD_ENV')
    env = load_env(envfile)
    db = Path(env.get('WORK_ON_HOLIDAY_DB_PATH', ''))
    if not db.is_absolute() or not db.is_file():
        raise RuntimeError('Production env must specify an existing absolute WORK_ON_HOLIDAY_DB_PATH')
    db = db.resolve()
    if not all(disjoint(db, p) for p in (app, state)):
        raise RuntimeError('Shared database cannot be within the new installation directories')
    if not env.get('WORK_ON_HOLIDAY_SUPERUSER_LOGIN') or not env.get('WORK_ON_HOLIDAY_SUPERUSER_PASSWORD'):
        raise RuntimeError('Production superuser credentials are missing in its environment')
    if not os.access(db, os.R_OK | os.W_OK) or not os.access(db.parent, os.W_OK):
        raise RuntimeError('Deployment user needs read/write access to the shared database and its directory')
    conn = sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)
    try:
        tables = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        if not {'survey_responses', 'app_employee_directory'} <= tables:
            raise RuntimeError('Configured database is not a Work on Holiday database')
    finally:
        conn.close()
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    try:
        with opener.open('http://127.0.0.1:8081/', timeout=5) as response:
            if response.status != 200 or response.headers.get('x-work-on-holiday-interface') == 'astryx':
                raise RuntimeError('Expected the classic production UI on 8081')
    except OSError as exc:
        raise RuntimeError('Production is not reachable on 8081; check server configuration') from exc
    verify_live_database(db)
    with socket.socket() as sock:
        try:
            sock.bind(('0.0.0.0', 8082))
        except OSError as exc:
            raise RuntimeError('8082 is occupied. Stop the existing PSI and its watchdog separately; production was not stopped.') from exc
    result = subprocess.run([str(python), '-c', 'import fastapi, uvicorn, jinja2, multipart, pandas, openpyxl'],
                            capture_output=True)
    if result.returncode:
        raise RuntimeError('Production Python dependencies are incomplete; environment was not modified')
    return dict(prod=str(prod), env=str(envfile), app=str(app), state=str(state), db=str(db),
                python=str(python), screen=shutil.which('screen'))


def extract(archive, target):
    with tarfile.open(archive, 'r:gz') as tar:
        members = tar.getmembers()
        for member in members:
            path = Path(member.name)
            if path.is_absolute() or '..' in path.parts or not (member.isfile() or member.isdir()):
                raise RuntimeError('Unsafe archive member: ' + member.name)
            if path.parts[0] not in {'src', 'templates', 'static', 'deploy', 'requirements.txt'}:
                raise RuntimeError('Unexpected archive root: ' + member.name)
            if path.suffix in {'.db', '.sqlite', '.sqlite3'} or path.name.startswith('.env'):
                raise RuntimeError('Runtime data found in release archive')
        for member in members:
            tar.extract(member, target)
    for name in ('src/astryx_ui.py', 'static/astryx/app.js', 'static/astryx/app.css',
                 'deploy/scripts/run-astryx.sh', 'deploy/scripts/astryx-service.py'):
        if not (target / name).is_file():
            raise RuntimeError('Incomplete release: ' + name)


def backup(db, state):
    path = state / ('shared-db-before-install-' + datetime.now().strftime('%Y%m%d-%H%M%S') + '.sqlite')
    src = sqlite3.connect(Path(db).as_uri() + '?mode=ro', uri=True)
    dest = sqlite3.connect(path)
    try:
        src.backup(dest)
        if dest.execute('PRAGMA integrity_check').fetchone()[0] != 'ok':
            raise RuntimeError('Database backup failed integrity check')
    finally:
        src.close()
        dest.close()
    path.chmod(0o600)
    return path


def read_cron():
    result = subprocess.run(['crontab', '-l'], capture_output=True, text=True,
                            env={**os.environ, 'LC_ALL': 'C'})
    if result.returncode and not (result.returncode == 1 and 'no crontab' in result.stderr.lower()):
        raise RuntimeError('Cannot read crontab; refusing to replace unknown scheduler contents')
    return result.stdout


def load_service(service):
    spec = importlib.util.spec_from_file_location('astryx_service', service)
    runtime = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(runtime)
    return runtime


def install(config, archive):
    app, state = Path(config['app']), Path(config['state'])
    # Validate/exercise extracted code on a temporary DB before any live startup.
    with tempfile.TemporaryDirectory(prefix='woh-astryx-') as temp:
        staged = Path(temp) / 'app'
        staged.mkdir()
        extract(archive, staged)
        probe = "from src import web_ui as u; from src.astryx_ui import app; u.ensure_app_tables_for_app(); assert u.templates.astryx.env.get_template('base.html')"
        result = subprocess.run([config['python'], '-c', probe], cwd=staged,
                                env={**os.environ, 'WORK_ON_HOLIDAY_DB_PATH': str(Path(temp) / 'probe.sqlite')},
                                capture_output=True)
        if result.returncode:
            raise RuntimeError('Release cannot run with production Python; production unchanged')
        previous_cron = read_cron()
        state.mkdir(parents=True, mode=0o700, exist_ok=False)
        snapshot = backup(config['db'], state)
        app.parent.mkdir(parents=True, exist_ok=True)
        shutil.copytree(staged, app)
    config.update(session='woh-astryx-8082-' + uuid.uuid4().hex[:10], launcher=str(state / 'launch.sh'))
    configfile = state / 'config.json'
    configfile.write_text(json.dumps(config, indent=2) + '\n')
    configfile.chmod(0o600)
    q = shlex.quote
    Path(config['launcher']).write_text(
        '#!/usr/bin/env bash\nset -euo pipefail\numask 077\n'
        + 'set -a\nsource ' + q(config['env']) + '\nset +a\n'
        + 'unset WOH_BASE_ENV_FILE\n'
        + '[[ "${WORK_ON_HOLIDAY_DB_PATH:-}" -ef ' + q(config['db'])
        + ' ]] || { echo "Production DB setting changed; review Astryx configuration." >&2; exit 1; }\n'
        + 'export PYTHON=' + q(config['python']) + '\n'
        + 'export HOST=0.0.0.0 PORT=8082\n'
        + 'exec bash ' + q(str(app / 'deploy/scripts/run-astryx.sh'))
        + ' >> ' + q(str(state / 'astryx.log')) + ' 2>&1\n')
    service = app / 'deploy/scripts/astryx-service.py'
    runtime = load_service(service)
    try:
        runtime.control(config, 'start')
        for _ in range(20):
            if runtime.healthy():
                break
            time.sleep(1)
        else:
            raise RuntimeError('Astryx health check failed. See ' + str(state / 'astryx.log'))
        # Re-read before writing; preserve production and every unrelated cron entry.
        current_cron = read_cron()
        if current_cron != previous_cron:
            raise RuntimeError('Crontab changed during installation; refusing to overwrite concurrent edits')
        command = q(config['python']) + ' ' + q(str(service)) + ' watchdog --config ' + q(str(configfile))
        command += ' >> ' + q(str(state / 'watchdog.log')) + ' 2>&1'
        new_cron = current_cron.rstrip('\n') + '\n@reboot ' + command + '\n* * * * * ' + command + '\n'
        subprocess.run(['crontab', '-'], input=new_cron, text=True, check=True, capture_output=True)
    except Exception:
        runtime.control(config, 'stop')
        raise
    print('Astryx installed on 8082; production on 8081 was not stopped or replaced.')
    print('Shared database: ' + config['db'])
    print('Verified backup: ' + str(snapshot))
    print('Status / stop / start: ' + q(config['python']) + ' ' + q(str(service))
          + ' {status|stop|start} --config ' + q(str(configfile)))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--prod-app', default='apps/work-on-holiday')
    parser.add_argument('--prod-env', default='.config/work-on-holiday/work-on-holiday.env')
    parser.add_argument('--app', default='apps/work-on-holiday-astryx')
    parser.add_argument('--state', default='.local/state/work-on-holiday-astryx')
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--archive')
    args = parser.parse_args()
    if not args.check and not args.archive:
        parser.error('--archive or --check is required')
    config = inspect(args)
    if args.check:
        print('Preflight OK: existing production env/DB, Python, separate paths, free port 8082.')
        return
    install(config, args.archive)


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError, subprocess.CalledProcessError, sqlite3.Error, tarfile.TarError) as exc:
        raise SystemExit('Astryx install failed: ' + str(exc))
