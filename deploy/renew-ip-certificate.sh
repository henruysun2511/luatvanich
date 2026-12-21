#!/bin/sh
set -eu

status=0
for cert in luatvanich-domain luatvanich-ip; do
  docker run --rm \
    -v /opt/luatvanich/certbot/conf:/etc/letsencrypt \
    -v /opt/luatvanich/certbot/www:/var/www/certbot \
    certbot/certbot:v5.9.0 renew --cert-name "$cert" --non-interactive --no-random-sleep-on-renew --quiet || status=1
done

docker exec luatvanich_nginx nginx -s reload || status=1
exit "$status"
