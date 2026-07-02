FROM node:22-alpine

LABEL org.opencontainers.image.title="supply-chain-digital-project-tracker"
LABEL org.opencontainers.image.description="Virtual office prototype with shared project tracker persistence"

WORKDIR /app

ENV PORT=80
ENV DATA_DIR=/app/data
ENV DEFAULT_DATA_DIR=/app/default-data
ENV PROJECT_TRACKER_STORE=/app/data/project-tracker-data.json
ENV BUDGET_STORE=/app/data/budget-data.json
ENV ACADEMY_STORE=/app/data/academy-members-data.json
ENV DOCS_STORE=/app/data/docs-data.json
ENV HONOR_ROOM_STORE=/app/data/honor-room-data.json
ENV PLATFORM_ACTIVITY_STORE=/app/data/platform-activity-data.json
ENV PLATFORM_ACTIVITY_SOURCE_URL=http://bi.itg.it.org/#/de-link/tE5xGxv2
ENV PLATFORM_ACTIVITY_REFRESH_MS=86400000
ENV MAX_BODY_MB=200
ENV MAX_DOC_FILE_MB=100
ENV MAX_HONOR_FILE_MB=100

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
COPY server.js ./
COPY index.html app.js styles.css docs-room-overrides.css ./
COPY data/ ./data/
COPY data/ ./default-data/
COPY assets/ ./assets/
COPY integrations/ ./integrations/
COPY product-images/ ./product-images/

RUN test -f default-data/app-data.json \
  && test -f default-data/project-tracker-data.json \
  && test -f default-data/honor-room-data.json \
  && sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
  && chmod +x /usr/local/bin/docker-entrypoint.sh \
  && mkdir -p /app/data

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "const p = process.env.PORT || 80; Promise.all([fetch('http://127.0.0.1:' + p + '/api/health'), fetch('http://127.0.0.1:' + p + '/data/app-data.json')]).then((responses) => process.exit(responses.every((response) => response.ok) ? 0 : 1)).catch(() => process.exit(1))"

ENTRYPOINT ["/bin/sh", "/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "server.js"]
