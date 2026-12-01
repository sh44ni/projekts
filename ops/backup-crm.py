"""Explicit-path SQLite online backup. Run on the VPS only when authorized."""
import argparse
from contextlib import closing
import json
import os
from pathlib import Path
import sqlite3


def backup(source: Path, destination: Path):
    source = source.resolve(strict=True)
    destination = destination.resolve()
    if source == destination:
        raise ValueError('Backup destination must differ from the source')
    if not destination.parent.is_dir():
        raise ValueError('Create a restricted backup directory before running this command')
    # Never replace an existing backup. Restrict access before any rows are copied.
    handle = os.open(destination, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
    os.close(handle)
    with closing(sqlite3.connect(source.as_uri() + '?mode=ro', uri=True, timeout=30)) as original:
        with closing(sqlite3.connect(destination, timeout=30)) as snapshot:
            original.backup(snapshot, pages=256, sleep=0.1)
            check = snapshot.execute('PRAGMA quick_check').fetchall()
            if check != [('ok',)]:
                raise RuntimeError('Backup integrity check failed; do not use this file for recovery')
    return {'destination': str(destination), 'bytes': destination.stat().st_size, 'quickCheck': 'ok', 'sourceModified': False}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True)
    parser.add_argument('--destination', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(backup(args.source, args.destination), indent=2))
