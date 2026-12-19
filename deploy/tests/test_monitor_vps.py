import importlib.util
from pathlib import Path
import unittest


SPEC = importlib.util.spec_from_file_location('monitor_vps', Path(__file__).resolve().parents[1] / 'monitor_vps.py')
monitor = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(monitor)


class MonitorTests(unittest.TestCase):
    def test_memory_available_uses_available_not_free(self):
        self.assertEqual(monitor.memory_available_percent('MemTotal: 1000 kB\nMemFree: 50 kB\nMemAvailable: 300 kB\n'), 30)

    def test_missing_memory_fields_are_rejected(self):
        with self.assertRaises(ValueError):
            monitor.memory_available_percent('MemTotal: 1000 kB\n')


if __name__ == '__main__':
    unittest.main()
