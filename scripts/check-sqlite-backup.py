"""Exercise backup with an open WAL writer using disposable local fixtures."""
import importlib.util
from contextlib import closing
from pathlib import Path
import sqlite3
import tempfile

root = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('crm_backup', root / 'ops/backup-crm.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
with tempfile.TemporaryDirectory(prefix='projekts-backup-') as directory:
    source = Path(directory) / 'fixture.sqlite'
    destination = Path(directory) / 'snapshot.sqlite'
    with closing(sqlite3.connect(source)) as live:
        assert live.execute('PRAGMA journal_mode=WAL').fetchone()[0] == 'wal'
        live.execute('CREATE TABLE enquiries (id INTEGER PRIMARY KEY, label TEXT)')
        live.execute("INSERT INTO enquiries(label) VALUES ('before snapshot')")
        live.commit()
        result = module.backup(source, destination)
        assert result['quickCheck'] == 'ok'
        live.execute("INSERT INTO enquiries(label) VALUES ('after snapshot')")
        live.commit()
        with closing(sqlite3.connect(destination)) as snapshot:
            assert snapshot.execute('SELECT count(*) FROM enquiries').fetchone()[0] == 1
        assert live.execute('SELECT count(*) FROM enquiries').fetchone()[0] == 2
        try:
            module.backup(source, destination)
        except FileExistsError:
            pass
        else:
            raise AssertionError('An existing snapshot must never be overwritten')
print('SQLite backup passed open-WAL snapshot, integrity, continued writes and overwrite refusal with local fixtures.')
