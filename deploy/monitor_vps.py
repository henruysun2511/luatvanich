#!/usr/bin/env python3
"""Log VPS checks to systemd journal; no external notifications are configured."""

from pathlib import Path
import shutil
import subprocess
import time
import urllib.error
import urllib.request

PUBLIC_URL = 'https://103.109.187.180'
DOMAIN_URL = 'https://vanichlawhanoi.vn'
CERTIFICATES = {
    'ip': Path('/opt/luatvanich/certbot/conf/live/luatvanich-ip/fullchain.pem'),
    'domain': Path('/opt/luatvanich/certbot/conf/live/luatvanich-domain/fullchain.pem'),
}
BACKUP = Path('/opt/luatvanich/backups/postgres/last/luatvanich-latest.sql.gz')
SERVICES = ('luatvanich_postgres', 'luatvanich_postgres_backup', 'luatvanich_api', 'luatvanich_web', 'luatvanich_nginx')


def memory_available_percent(text):
    values = {}
    for line in text.splitlines():
        if ':' not in line:
            continue
        key, value = line.split(':', 1)
        if key in ('MemTotal', 'MemAvailable'):
            values[key] = int(value.split()[0])
    if values.get('MemTotal', 0) <= 0 or 'MemAvailable' not in values:
        raise ValueError('Cannot read MemTotal/MemAvailable')
    return values['MemAvailable'] * 100 / values['MemTotal']


def collect():
    details, warnings = [], []
    try:
        available = memory_available_percent(Path('/proc/meminfo').read_text())
        details.append(f'memory_available={available:.1f}%')
        if available < 15:
            warnings.append(f'Low available RAM: {available:.1f}%')
    except (OSError, ValueError, IndexError) as error:
        warnings.append(f'Cannot check RAM: {error}')
    try:
        disk = shutil.disk_usage('/')
        used = disk.used * 100 / disk.total
        details.append(f'disk_used={used:.1f}%')
        if used >= 85:
            warnings.append(f'Disk usage is high: {used:.1f}%')
    except (OSError, ZeroDivisionError) as error:
        warnings.append(f'Cannot check disk: {error}')
    try:
        age = max(0, time.time() - BACKUP.stat().st_mtime) / 3600
        details.append(f'backup_age={age:.1f}h')
        if age > 36:
            warnings.append(f'Latest backup is older than 36h: {age:.1f}h')
    except OSError:
        warnings.append('Latest local backup is missing or inaccessible')
    for name, path in CERTIFICATES.items():
        try:
            certificate = subprocess.run(
                ['openssl', 'x509', '-checkend', str(48 * 3600), '-noout', '-in', str(path)],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=10,
            )
            if certificate.returncode:
                warnings.append(f'{name} TLS certificate is invalid, inaccessible, or expires within 48h')
            else:
                details.append(f'{name}_certificate_valid_over_48h=yes')
        except (OSError, subprocess.TimeoutExpired):
            warnings.append(f'Could not check {name} TLS certificate expiration')
    try:
        timer = subprocess.run(
            ['systemctl', 'is-active', '--quiet', 'luatvanich-cert-renew.timer'], timeout=10,
        )
        if timer.returncode:
            warnings.append('TLS renewal timer is not active')
    except (OSError, subprocess.TimeoutExpired):
        warnings.append('Could not check TLS renewal timer')
    for name in SERVICES:
        try:
            result = subprocess.run(
                ['docker', 'inspect', '--format', '{{.State.Running}} {{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}', name],
                capture_output=True, text=True, timeout=10,
            )
            status = result.stdout.strip().split()
            if result.returncode or len(status) != 2 or status[0] != 'true' or status[1] == 'unhealthy':
                warnings.append(f'Container {name} is not running or is unhealthy')
        except (OSError, subprocess.TimeoutExpired):
            warnings.append(f'Could not check container {name}')
    for path in ('/vi', '/api/v1/seo/public'):
        try:
            with urllib.request.urlopen(PUBLIC_URL + path, timeout=8) as response:
                if response.status != 200:
                    warnings.append(f'HTTPS {path} returned HTTP {response.status}')
        except (OSError, ValueError, urllib.error.URLError) as error:
            warnings.append(f'HTTPS {path} failed: {type(error).__name__}')
        try:
            result = subprocess.run(
                ['curl', '--noproxy', '*', '--resolve', 'vanichlawhanoi.vn:443:127.0.0.1',
                 '--silent', '--show-error', '--max-time', '8', '--output', '/dev/null',
                 '--write-out', '%{http_code}', DOMAIN_URL + path],
                capture_output=True, text=True, timeout=10,
            )
            if result.returncode or result.stdout.strip() != '200':
                warnings.append(f'Domain HTTPS {path} failed')
        except (OSError, subprocess.TimeoutExpired):
            warnings.append(f'Could not check domain HTTPS {path}')
    return details, warnings


def main():
    details, warnings = collect()
    print('VPS check: ' + ', '.join(details), flush=True)
    if warnings:
        for warning in warnings:
            print('WARNING: ' + warning, flush=True)
        return 1
    print('VPS check OK', flush=True)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
