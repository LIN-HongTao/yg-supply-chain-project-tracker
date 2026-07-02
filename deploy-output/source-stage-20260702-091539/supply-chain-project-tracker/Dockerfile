FROM node:22-alpine

LABEL org.opencontainers.image.title="supply-chain-digital-project-tracker"
LABEL org.opencontainers.image.description="Virtual office prototype with shared project tracker persistence"

WORKDIR /app

ENV PORT=80
ENV PROJECT_TRACKER_STORE=/app/runtime-data/project-tracker-data.json
ENV DOCS_STORE=/app/runtime-data/docs-data.json
ENV DOCS_FILE_DIR=/app/runtime-data/docs-files
ENV PLATFORM_ACTIVITY_STORE=/app/runtime-data/platform-activity-data.json
ENV PLATFORM_ACTIVITY_SOURCE_URL=http://bi.itg.it.org/#/de-link/tE5xGxv2
ENV PLATFORM_ACTIVITY_REFRESH_MS=86400000
ENV MAX_BODY_MB=200
ENV MAX_DOC_FILE_MB=100

COPY server.js ./
COPY index.html app.js styles.css docs-room-overrides.css ./
COPY data/ ./public-data/
COPY assets/ ./assets/
COPY integrations/ ./integrations/
COPY product-images/ ./product-images/

RUN test -f public-data/app-data.json \
  && test -f public-data/project-tracker-data.json \
  && test -f public-data/honor-room-data.json \
  && mkdir -p /app/runtime-data

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "const p = process.env.PORT || 80; Promise.all([fetch('http://127.0.0.1:' + p + '/api/health'), fetch('http://127.0.0.1:' + p + '/public-data/app-data.json'), fetch('http://127.0.0.1:' + p + '/data/app-data.json')]).then((responses) => process.exit(responses.every((response) => response.ok) ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
