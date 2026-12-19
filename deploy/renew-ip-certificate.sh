#!/bin/sh
set -eu

docker run --rm \
  -v /opt/luatvanich/certbot/conf:/etc/letsencrypt \
  -v /opt/luatvanich/certbot/www:/var/www/certbot \
  certbot/certbot:v5.9.0 renew --cert-name luatvanich-ip --non-interactive --no-random-sleep-on-renew --quiet

docker exec luatvanich_nginx nginx -s reload
