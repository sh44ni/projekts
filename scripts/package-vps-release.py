"""Create a source-only review artifact; never contact or alter a server."""
import hashlib
import json
import re
from pathlib import Path
import zipfile
import os

ROOT = Path(__file__).resolve().parent.parent
DIRECTORIES = ('apps', 'packages', 'components', 'content', 'lib', 'scripts', 'ops')
ROOT_FILES = ('package.json', 'package-lock.json', 'AGENTS.md', 'SEO-SINGLE-LAUNCH-MANIFEST.json')
files = []
for directory in DIRECTORIES:
    base = ROOT / directory
    if not base.is_dir():
        raise SystemExit(f'Missing required source directory: {directory}')
    candidates = []
    for folder, dirs, names in os.walk(base):
        dirs[:] = [d for d in dirs if d not in {'.next', 'node_modules', '__pycache__', 'data', 'uploads', '.vercel'}]
        candidates.extend(Path(folder) / name for name in names if not name.startswith('.env'))
    for file in candidates:
        relative = file.relative_to(ROOT)
        if relative.parts[:2] == ('public', 'uploads') or '__pycache__' in relative.parts:
            continue
        if file.is_symlink():
            raise SystemExit(f'Refusing symlink in source package: {relative.as_posix()}')
        if file.is_file():
            if file.name.startswith('.env') or re.search(r'\.(?:sqlite|db)(?:-(?:wal|shm))?$', file.name) or file.suffix in {'.pem', '.key', '.pfx', '.p12'}:
                raise SystemExit(f'Refusing private/persistent file: {relative.as_posix()}')
            files.append(relative)
files.extend(Path(file) for file in ROOT_FILES)
records = []
digest = hashlib.sha256()
for relative in sorted(files, key=lambda p: p.as_posix()):
    name = relative.as_posix()
    data = (ROOT / relative).read_bytes()
    digest.update(name.encode() + b'\0' + data)
    records.append({'path': name, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()})
source_hash = digest.hexdigest()
destination = ROOT / '.local-seo' / 'release'
destination.mkdir(parents=True, exist_ok=True)
archive = destination / f'projektsvision-source-{source_hash[:16]}.zip'
with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as output:
    for record in records:
        # Stable timestamps make repeated artifacts byte-identical.
        info = zipfile.ZipInfo(record['path'], date_time=(2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        output.writestr(info, (ROOT / record['path']).read_bytes())
    manifest_info = zipfile.ZipInfo('RELEASE-SOURCE-MANIFEST.json', date_time=(2026, 1, 1, 0, 0, 0))
    manifest_info.compress_type = zipfile.ZIP_DEFLATED
    manifest_info.external_attr = 0o100644 << 16
    output.writestr(manifest_info, json.dumps({'sourceSha256': source_hash, 'files': records}, indent=2))
with zipfile.ZipFile(archive) as check:
    if check.testzip():
        raise SystemExit('Archive integrity check failed')
    if 'apps/website/clients/glitzandglamour.svg' not in check.namelist():
        raise SystemExit('Required runtime client logo source missing')
report = {'archive': archive.name, 'bytes': archive.stat().st_size, 'archiveSha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'sourceSha256': source_hash, 'sourceFiles': len(records), 'deploymentPerformed': False, 'linuxBuildRequired': True, 'excludes': ['environment files', 'persistent data', 'uploads', 'node_modules', '.next', 'neighbouring projects']}
(destination / 'package-report.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
