#!/usr/bin/env python3
"""Deploy a tested pair of GHCR images without changing the database."""

import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

ROOT = Path('/opt/luatvanich')
REPOSITORY = 'https://github.com/henruysun2511/luatvanich.git'
IMAGE_PREFIX = 'ghcr.io/henruysun2511/luatvanich'
PUBLIC_URL = 'https://103.109.187.180'
DOMAIN_URL = 'https://vanichlawhanoi.vn'
COMPOSE = ['docker', 'compose', '-f', 'docker-compose.yml', '-f', 'docker-compose.ip-https.yml']


def parse_request(raw):
    if len(raw) > 8192:
        raise ValueError('Request is too large')
    request = json.loads(raw)
    sha, token = request.get('sha'), request.get('token')
    if not isinstance(sha, str) or not re.fullmatch(r'[0-9a-f]{40}', sha):
        raise ValueError('Invalid commit SHA')
    if not isinstance(token, str) or not 20 <= len(token) <= 4096 or not token.isprintable():
        raise ValueError('Invalid registry token')
    return sha, token


def update_images(content, api, web):
    lines = content.splitlines(keepends=True)
    lines = [line for line in lines if not re.match(r'^\s*(?:API_IMAGE|WEB_IMAGE)\s*=', line)]
    result = ''.join(lines)
    if result and not result.endswith('\n'):
        result += '\n'
    return result + f'API_IMAGE={api}\nWEB_IMAGE={web}\n'


def write_env(content):
    fd, name = tempfile.mkstemp(prefix='.env-deploy-', dir=ROOT)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8', newline='') as stream:
            if hasattr(os, 'fchmod'):
                os.fchmod(stream.fileno(), 0o600)
            stream.write(content)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(name, ROOT / '.env')
    finally:
        if os.path.exists(name):
            os.unlink(name)


def current_main():
    result = subprocess.run(
        ['git', 'ls-remote', '--exit-code', REPOSITORY, 'refs/heads/main'],
        check=True, capture_output=True, text=True, timeout=30,
    )
    return result.stdout.split()[0]


def healthy():
    deadline = time.monotonic() + 90
    while time.monotonic() < deadline:
        try:
            for path in ('/vi', '/api/v1/seo/public'):
                with urllib.request.urlopen(PUBLIC_URL + path, timeout=8) as response:
                    if response.status != 200:
                        raise ValueError('Unexpected HTTP status')
                domain_check = subprocess.run(
                    ['curl', '--noproxy', '*', '--resolve', 'vanichlawhanoi.vn:443:127.0.0.1',
                     '--silent', '--show-error', '--max-time', '8', '--output', '/dev/null',
                     '--write-out', '%{http_code}', DOMAIN_URL + path],
                    capture_output=True, text=True, timeout=10,
                )
                if domain_check.returncode or domain_check.stdout.strip() != '200':
                    raise ValueError('Domain HTTPS health check failed')
            return True
        except (OSError, ValueError, urllib.error.URLError, subprocess.TimeoutExpired):
            time.sleep(3)
    return False


def deploy(sha, token):
    if sha != current_main():
        print('Commit is no longer the head of main; skipping deployment.')
        return
    api, web = f'{IMAGE_PREFIX}-api:{sha}', f'{IMAGE_PREFIX}-web:{sha}'
    with tempfile.TemporaryDirectory(prefix='luatvanich-ghcr-') as config:
        env = {**os.environ, 'DOCKER_CONFIG': config}
        login = subprocess.run(
            ['docker', 'login', 'ghcr.io', '--username', 'henruysun2511', '--password-stdin'],
            input=token + '\n', text=True, env=env, stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE, timeout=60,
        )
        if login.returncode:
            raise RuntimeError('Registry authentication failed')
        for image in (api, web):
            subprocess.run(['docker', 'pull', image], check=True, env=env, timeout=600)
    if sha != current_main():
        print('Main changed during image download; skipping deployment.')
        return
    env_file = ROOT / '.env'
    old_config = env_file.read_text(encoding='utf-8')
    new_config = update_images(old_config, api, web)
    write_env(new_config)
    try:
        subprocess.run(COMPOSE + ['up', '-d', '--no-build', '--no-deps', 'api', 'web'], cwd=ROOT, check=True, timeout=180)
        if not healthy():
            raise RuntimeError('Website or API did not become healthy')
    except Exception:
        print('Deploy failed; restoring previous image configuration.', file=sys.stderr)
        write_env(old_config)
        try:
            subprocess.run(COMPOSE + ['up', '-d', '--no-build', '--no-deps', 'api', 'web'], cwd=ROOT, check=True, timeout=180)
            if not healthy():
                print('Rollback started but health checks failed; inspect VPS logs.', file=sys.stderr)
        except Exception as error:
            print(f'Rollback failed; inspect VPS logs: {error}', file=sys.stderr)
        raise
    print(f'Deployed commit {sha}; website and API are healthy.')


def main():
    try:
        sha, token = parse_request(sys.stdin.buffer.read(8193))
        deploy(sha, token)
    except Exception as error:
        print(f'Deployment failed: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
