import importlib.util
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import MagicMock, patch


SPEC = importlib.util.spec_from_file_location('deploy_release', Path(__file__).resolve().parents[1] / 'deploy_release.py')
release = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(release)


class DeploySafetyTests(unittest.TestCase):
    def test_request_rejects_invalid_commit(self):
        with self.assertRaises(ValueError):
            release.parse_request(b'{"sha":"invalid","token":"12345678901234567890"}')

    def test_registry_token_accepts_printable_characters(self):
        import json
        payload = json.dumps({'sha': 'a' * 40, 'token': 'token-with.symbols_123456789'}).encode()
        self.assertEqual(release.parse_request(payload)[1], 'token-with.symbols_123456789')

    def test_update_images_preserves_other_configuration(self):
        result = release.update_images('DB_PASS=secret\nWEB_IMAGE=old\n', 'api:new', 'web:new')
        self.assertEqual(result, 'DB_PASS=secret\nAPI_IMAGE=api:new\nWEB_IMAGE=web:new\n')

    def test_outdated_commit_does_not_pull_or_modify_files(self):
        with patch.object(release, 'current_main', return_value='b' * 40), \
                patch.object(release.subprocess, 'run') as run:
            release.deploy('a' * 40, 'token_for_testing_only_123')
            run.assert_not_called()

    def test_health_check_verifies_domain_with_tls_and_local_resolution(self):
        response = MagicMock()
        response.__enter__.return_value.status = 200
        with patch.object(release.urllib.request, 'urlopen', return_value=response), \
                patch.object(release.subprocess, 'run', return_value=subprocess.CompletedProcess([], 0, stdout='200')) as run:
            self.assertTrue(release.healthy())
        self.assertEqual(run.call_count, 2)
        for call in run.call_args_list:
            self.assertIn('vanichlawhanoi.vn:443:127.0.0.1', call.args[0])

    def test_failed_start_restores_previous_configuration(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            old_config = 'DB_PASS=secret\nWEB_IMAGE=previous\n'
            (root / '.env').write_text(old_config, encoding='utf-8')
            calls = []

            def run(command, **kwargs):
                calls.append(command)
                if command[:2] == ['docker', 'compose'] and sum(c[:2] == ['docker', 'compose'] for c in calls) == 1:
                    raise subprocess.CalledProcessError(1, command)
                return subprocess.CompletedProcess(command, 0)

            with patch.object(release, 'ROOT', root), patch.object(release, 'current_main', return_value='a' * 40), \
                    patch.object(release.subprocess, 'run', side_effect=run), patch.object(release, 'healthy', return_value=True):
                with self.assertRaises(subprocess.CalledProcessError):
                    release.deploy('a' * 40, 'token_for_testing_only_123')
            self.assertEqual((root / '.env').read_text(encoding='utf-8'), old_config)
            self.assertEqual(sum(c[:2] == ['docker', 'compose'] for c in calls), 2)

    def test_failed_health_check_restores_previous_configuration(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            old_config = 'API_IMAGE=old-api\nWEB_IMAGE=old-web\n'
            (root / '.env').write_text(old_config, encoding='utf-8')

            def run(command, **kwargs):
                return subprocess.CompletedProcess(command, 0)

            with patch.object(release, 'ROOT', root), patch.object(release, 'current_main', return_value='a' * 40), \
                    patch.object(release.subprocess, 'run', side_effect=run), patch.object(release, 'healthy', side_effect=[False, True]):
                with self.assertRaisesRegex(RuntimeError, 'did not become healthy'):
                    release.deploy('a' * 40, 'token_for_testing_only_123')
            self.assertEqual((root / '.env').read_text(encoding='utf-8'), old_config)


if __name__ == '__main__':
    unittest.main()
