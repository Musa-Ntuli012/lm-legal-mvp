#!/bin/sh
# Container entrypoint: run the API in the foreground and keep the email
# outbox worker alive beside it. If the API exits the container exits, and
# Cloudflare starts a fresh instance.
set -u

mail=""

if [ -n "${SMTP_HOST:-}" ] && [ -n "${EMAIL_FROM:-}" ] && [ -n "${PUBLIC_APP_URL:-}" ]; then
  node dist-server/email-worker.js &
  mail=$!
else
  echo "email_worker_disabled: SMTP_HOST, EMAIL_FROM and PUBLIC_APP_URL must all be set" >&2
fi

node dist-server/index.js &
api=$!

trap 'kill "$api" ${mail:+"$mail"} 2>/dev/null' TERM INT

wait "$api"
status=$?
if [ -n "$mail" ]; then kill "$mail" 2>/dev/null; fi
exit "$status"
