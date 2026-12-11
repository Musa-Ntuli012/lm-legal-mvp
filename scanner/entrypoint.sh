#!/bin/sh
set -eu
mkdir -p /run/clamav /var/lib/clamav
chown -R clamav:clamav /run/clamav /var/lib/clamav
if [ ! -s /var/lib/clamav/main.cvd ] && [ ! -s /var/lib/clamav/main.cld ]; then
  freshclam --stdout --quiet
fi
clamd --config-file=/etc/clamav/clamd.conf --foreground=true &
clamd_pid=$!
trap 'kill "$clamd_pid" 2>/dev/null || true' TERM INT
attempt=0
until nc -z 127.0.0.1 3310; do
  attempt=$((attempt+1))
  if [ "$attempt" -ge 60 ]; then echo "clamd did not become ready" >&2; exit 1; fi
  sleep 1
done
exec node /srv/gateway.mjs
