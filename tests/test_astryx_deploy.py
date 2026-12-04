import importlib.util
from contextlib import closing
import io
from pathlib import Path
import sqlite3
import subprocess
import sys
import tarfile
import tempfile
import unittest
from unittest.mock import patch, Mock

ROOT = Path(__file__).resolve().parents[1]


def module(name, filename):
    spec = importlib.util.spec_from_file_location(name, ROOT / 'deploy/scripts' / filename)
    result = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(result)
    return result


installer = module('astryx_installer', 'install-astryx-server.py')
service = module('astryx_service_tests', 'astryx-service.py')


class AstryxDeployTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def test_live_listener_must_use_same_database(self):
        db = self.root / 'shared.sqlite'; db.touch()
        other = self.root / 'other.sqlite'; other.touch()
        proc = self.root / 'proc'; (proc / 'net').mkdir(parents=True)
        (proc / 'net/tcp').write_text('header\n0: 00000000:1F91 00000000:0000 0A 0 0 0 1000 0 12345\n')
        process = proc / '123'; (process / 'fd').mkdir(parents=True)
        (process / 'fd/5').symlink_to('socket:[12345]')
        env = process / 'environ'
        env.write_bytes(('WORK_ON_HOLIDAY_DB_PATH=' + str(db) + '\0').encode())
        installer.verify_live_database(db, proc)
        with self.assertRaisesRegex(RuntimeError, 'differs'):
            installer.verify_live_database(other, proc)
        env.write_bytes(b'OTHER=1\0')
        with self.assertRaisesRegex(RuntimeError, 'no explicit'):
            installer.verify_live_database(db, proc)

    def test_unverifiable_listener_is_rejected(self):
        with self.assertRaisesRegex(RuntimeError, 'Cannot verify'):
            installer.verify_live_database(self.root / 'db', self.root)

    def test_database_backup_is_valid_and_does_not_modify_source(self):
        db = self.root / 'shared.sqlite'
        with closing(sqlite3.connect(db)) as conn, conn:
            conn.execute('create table items (value text)')
            conn.execute('insert into items values (?)', ('unchanged',))
        before = db.read_bytes()
        snapshot = installer.backup(str(db), self.root)
        with closing(sqlite3.connect(snapshot)) as conn:
            self.assertEqual(conn.execute('select value from items').fetchone()[0], 'unchanged')
        self.assertEqual(before, db.read_bytes())

    def test_archive_traversal_symlink_and_database_rejected(self):
        for name, link in [('../outside', False), ('src/link', True), ('src/private.sqlite', False)]:
            with self.subTest(name=name):
                archive = self.root / 'release.tar.gz'
                with tarfile.open(archive, 'w:gz') as tar:
                    info = tarfile.TarInfo(name)
                    if link:
                        info.type = tarfile.SYMTYPE; info.linkname = '/tmp/outside'
                        tar.addfile(info)
                    else:
                        info.size = 1; tar.addfile(info, io.BytesIO(b'x'))
                with self.assertRaises(RuntimeError):
                    installer.extract(archive, self.root / 'extract')
        self.assertFalse((self.root.parent / 'outside').exists())

    def test_unknown_crontab_read_failure_is_not_treated_as_empty(self):
        denied = subprocess.CompletedProcess([], 1, '', 'permission denied')
        with patch.object(installer.subprocess, 'run', return_value=denied):
            with self.assertRaisesRegex(RuntimeError, 'Cannot read crontab'):
                installer.read_cron()
        empty = subprocess.CompletedProcess([], 1, '', 'no crontab for user')
        with patch.object(installer.subprocess, 'run', return_value=empty):
            self.assertEqual(installer.read_cron(), '')

    def config(self):
        return {'state': str(self.root), 'session': 'woh-astryx-8082-test', 'launcher': str(self.root / 'launch.sh')}

    def test_watchdog_preserves_foreign_listener_even_if_astryx(self):
        result = subprocess.CompletedProcess([], 0, '123.work-on-holiday (Detached)\n', '')
        with patch.object(service, 'healthy', return_value=True), patch.object(service, 'port_free', return_value=False), patch.object(service.subprocess, 'run', return_value=result) as run:
            with self.assertRaisesRegex(RuntimeError, 'occupied'):
                service.control(self.config(), 'watchdog')
            self.assertEqual([c.args[0] for c in run.call_args_list], [['screen', '-ls']])

    def test_stop_targets_only_own_session_and_disables_watchdog(self):
        config = self.config()
        with patch.object(service.subprocess, 'run') as run:
            service.control(config, 'stop')
            self.assertEqual(run.call_args.args[0], ['screen', '-S', config['session'], '-X', 'quit'])
            run.reset_mock()
            service.control(config, 'watchdog')
            run.assert_not_called()

    def test_watchdog_starts_once_without_stopping_production(self):
        result = subprocess.CompletedProcess([], 1, 'No Sockets found.', '')
        config = self.config()
        with patch.object(service, 'healthy', return_value=False), patch.object(service, 'port_free', return_value=True), patch.object(service.subprocess, 'run', return_value=result) as run:
            service.control(config, 'watchdog')
            self.assertEqual(run.call_args.args[0], ['screen', '-dmS', config['session'], 'bash', config['launcher']])
            self.assertFalse(any('-X' in c.args[0] for c in run.call_args_list))

    def test_parent_paths_cannot_overlap_production(self):
        a = self.root / 'prod'
        self.assertFalse(installer.disjoint(a, a))
        self.assertFalse(installer.disjoint(a, a / 'astryx'))
        self.assertFalse(installer.disjoint(a, self.root))
        self.assertTrue(installer.disjoint(a, self.root / 'astryx'))

    def install_fixture(self):
        archive = self.root / 'release.tar.gz'
        def exclude_cache(info):
            return None if '__pycache__' in info.name or info.name.endswith('.pyc') else info
        with tarfile.open(archive, 'w:gz') as tar:
            for name in ('src', 'templates', 'static', 'deploy/scripts'):
                tar.add(ROOT / name, arcname=name, filter=exclude_cache)
        db = self.root / 'production.sqlite'
        with closing(sqlite3.connect(db)) as conn, conn:
            conn.execute('create table sentinel (value text)')
            conn.execute("insert into sentinel values ('production preserved')")
        env = self.root / 'production.env'
        env.write_text('WORK_ON_HOLIDAY_SUPERUSER_PASSWORD=secret-sentinel\n')
        config = dict(app=str(self.root / 'app'), state=str(self.root / 'state'),
                      db=str(db), env=str(env), python=sys.executable)
        return archive, config

    def test_install_preserves_production_cron_and_env_and_uses_shared_db(self):
        archive, config = self.install_fixture()
        old_cron = '# production\n* * * * * /prod/watchdog.sh\n'
        runtime = Mock(); runtime.healthy.return_value = True
        calls = []
        real_run = subprocess.run
        def run(command, **kwargs):
            if command[0] == 'crontab':
                calls.append(kwargs['input'])
                return subprocess.CompletedProcess(command, 0, '', '')
            return real_run(command, **kwargs)
        db_before = Path(config['db']).read_bytes()
        env_before = Path(config['env']).read_bytes()
        with patch.object(installer, 'read_cron', return_value=old_cron), patch.object(installer, 'load_service', return_value=runtime), patch.object(installer.subprocess, 'run', side_effect=run):
            installer.install(config, archive)
        self.assertEqual(Path(config['db']).read_bytes(), db_before)
        self.assertEqual(Path(config['env']).read_bytes(), env_before)
        self.assertTrue(calls[0].startswith(old_cron))
        self.assertEqual(calls[0].count('@reboot'), 1)
        launcher = Path(config['launcher']).read_text()
        self.assertIn(config['db'], launcher)
        self.assertIn('PORT=8082', launcher)
        self.assertNotIn('secret-sentinel', launcher + calls[0])
        self.assertFalse((Path(config['app']) / 'survey_results.db').exists())
        runtime.control.assert_called_once_with(config, 'start')

    def test_concurrent_cron_change_stops_only_new_service_without_overwrite(self):
        archive, config = self.install_fixture()
        runtime = Mock(); runtime.healthy.return_value = True
        with patch.object(installer, 'read_cron', side_effect=['# production\n', '# production\n# new job\n']), patch.object(installer, 'load_service', return_value=runtime):
            with self.assertRaisesRegex(RuntimeError, 'changed during installation'):
                installer.install(config, archive)
        self.assertEqual([c.args[1] for c in runtime.control.call_args_list], ['start', 'stop'])


if __name__ == '__main__':
    unittest.main()
