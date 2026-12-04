#!/usr/bin/env python3
"""Own screen session and cron watchdog only; never kill a process by port."""
import argparse
import fcntl
import json
import os
from pathlib import Path
import socket
import subprocess
import urllib.request


def healthy(port=8082):
    try:
        with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(
            'http://127.0.0.1:%d/' % port, timeout=4
        ) as response:
            return response.status == 200 and response.headers.get('x-work-on-holiday-interface') == 'astryx'
    except Exception:
        return False


def port_free():
    with socket.socket() as sock:
        try:
            sock.bind(('0.0.0.0', 8082))
            return True
        except OSError:
            return False


def control(config, action):
    state = Path(config['state'])
    screen = config.get('screen', 'screen')
    disabled = state / 'disabled'
    with (state / 'service.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if action == 'stop':
            disabled.touch(mode=0o600)
            subprocess.run([screen, '-S', config['session'], '-X', 'quit'],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return
        if action == 'watchdog' and disabled.exists():
            return
        if action == 'start':
            disabled.unlink(missing_ok=True)
        sessions = subprocess.run([screen, '-ls'], capture_output=True, text=True).stdout
        owned = any(line.split()[0].endswith('.' + config['session'])
                    for line in sessions.splitlines() if line.split())
        if healthy() and owned:
            return
        if not port_free():
            raise RuntimeError('8082 is occupied without a healthy owned session. No process was stopped.')
        if owned:
            raise RuntimeError('Astryx screen exists but is unhealthy; inspect the log, then use stop/start.')
        subprocess.run([screen, '-dmS', config['session'], 'bash', config['launcher']], check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['start', 'stop', 'watchdog', 'status'])
    parser.add_argument('--config', required=True)
    args = parser.parse_args()
    config = json.loads(Path(args.config).read_text())
    if args.action == 'status':
        ok = healthy()
        print('Astryx 8082: ' + ('healthy' if ok else 'unavailable'))
        return 0 if ok else 1
    control(config, args.action)
    return 0


if __name__ == '__main__':
    try:
        raise SystemExit(main())
    except (RuntimeError, OSError, subprocess.CalledProcessError) as exc:
        raise SystemExit(str(exc))
