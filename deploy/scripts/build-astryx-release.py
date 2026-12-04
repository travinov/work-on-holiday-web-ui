#!/usr/bin/env python3
"""Package code and compiled assets only; never package runtime/private data."""
import argparse
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument('--version', default='2026.12.04')
args = parser.parse_args()
if not args.version or any(c not in '0123456789.-abcdefghijklmnopqrstuvwxyz' for c in args.version):
    parser.error('Invalid release version')
assets = ROOT / 'static/astryx'
for name in ('app.js', 'app.css'):
    if not (assets/name).is_file():
        raise SystemExit('Run npm ci && npm run build in frontend/astryx first')
package = json.loads((ROOT/'frontend/astryx/package.json').read_text())
(assets/'manifest.json').write_text(json.dumps({
    'interface': 'astryx', 'version': args.version,
    'packages': package['dependencies'],
    'sha256': {n:hashlib.sha256((assets/n).read_bytes()).hexdigest() for n in ('app.js','app.css')},
}, indent=2)+'\n')
files=[ROOT/'README.md',ROOT/'requirements.txt']
for directory in ('src','templates','static','deploy','docs','tests'):
    files.extend(p for p in (ROOT/directory).rglob('*') if p.is_file()
                 and '__pycache__' not in p.parts and p.suffix not in ('.pyc','.db','.sqlite','.sqlite3','.zip')
                 and not p.name.startswith('.') and not p.is_symlink())
for name in ('main.jsx','theme.css','vite.config.js','package.json','package-lock.json','THIRD_PARTY_NOTICES.txt'):
    files.append(ROOT/'frontend/astryx'/name)
output=ROOT/'dist'/f'work-on-holiday-astryx-psi-{args.version}.zip'
output.parent.mkdir(exist_ok=True)
with ZipFile(output,'w',ZIP_DEFLATED) as archive:
    for path in sorted(set(files)):
        archive.write(path, path.relative_to(ROOT))
    archive.writestr('START-HERE.txt',
        'Astryx PSI: 8081 = production, 8082 = PSI; SAME existing database.\n'
        'Unpack into a SEPARATE directory. Follow deploy/ASTRYX_PSI.md.\n'
        'From the workstation: bash deploy/scripts/install-astryx-to-corporate-server.sh\n'
        'For manual server launch use deploy/scripts/run-astryx.sh with WOH_BASE_ENV_FILE or an absolute\n'
        'WORK_ON_HOLIDAY_DB_PATH. Do not use install-production-* for this build.\n'
        'No database, passwords, employee records, reports or local preview data\n'
        'are included. Compiled UI assets are included; Node.js is not required.\n')
    if archive.testzip():raise SystemExit('Archive verification failed')
digest=hashlib.sha256(output.read_bytes()).hexdigest()
output.with_suffix('.zip.sha256').write_text(f'{digest}  {output.name}\n')
print(output)
print(f'{output.stat().st_size} bytes; sha256 {digest}')
