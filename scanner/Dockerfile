FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends clamav-daemon clamav-freshclam netcat-openbsd ca-certificates && rm -rf /var/lib/apt/lists/*
COPY scanner/clamd.conf /etc/clamav/clamd.conf
COPY scanner/entrypoint.sh /usr/local/bin/entrypoint.sh
COPY scanner/gateway.mjs /srv/gateway.mjs
RUN chmod 0555 /usr/local/bin/entrypoint.sh && mkdir -p /run/clamav /var/lib/clamav && chown -R clamav:clamav /run/clamav /var/lib/clamav
ENV PORT=8080 CLAMD_HOST=127.0.0.1 CLAMD_PORT=3310
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=4s --start-period=120s --retries=3 CMD node -e "fetch('http://127.0.0.1:8080/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))" || exit 1
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
