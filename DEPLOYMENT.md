# Docker shared data deployment

## Why edits were not visible to others

The old Docker image used nginx to serve static files only. Task card edits were saved in each browser's `localStorage`, so they were private to the device and browser that made the change.

The new image runs `server.js`. It still serves the same static files, and also exposes `/api/projects`, `/api/docs`, and `/api/platform-activity` so project tracker, document library, and platform activity data can be saved into shared JSON files.

## Build

```bash
docker build -t digital-virtual-office .
```

## Run with persistent storage

```bash
docker run -d \
  --name digital-virtual-office \
  -p 80:80 \
  -v digital-virtual-office-data:/app/runtime-data \
  digital-virtual-office
```

The volume mounted at `/app/runtime-data` is important. Without it, edits are shared only while the current container exists and may be lost when the container is recreated.

Runtime files created there:

- `project-tracker-data.json`: shared project and task cards.
- `docs-data.json`: shared 昭文馆 records, including uploaded file data.

- `platform-activity-data.json`: cached floor overview platform activity data from the BI share page.

The same volume also stores `docs-files/`, the uploaded source files used by preview and download.

Document uploads are saved as individual files in `docs-files/` instead of being embedded into `docs-data.json`. The default UI limit is 50 files per batch and 100 MB per file. The Docker image defaults to `MAX_DOC_FILE_MB=100`; increase it at `docker run` time if your document library needs larger single files.

Platform activity refresh defaults to once per day with `PLATFORM_ACTIVITY_REFRESH_MS=86400000`. The default source is `PLATFORM_ACTIVITY_SOURCE_URL=http://bi.itg.it.org/#/de-link/tE5xGxv2`; the server keeps the previous cached values if the BI page or chart-data API is unavailable.

If the DataEase share token cannot access chart data, configure `PLATFORM_ACTIVITY_BI_TOKEN` with a DataEase token that has access to the dashboard. Without it, the site still displays the cached values from `platform-activity-data.json`.

## Existing browser-only edits

If the shared runtime file has not been created yet, the page keeps using existing project data from the current browser's `localStorage`. Open the site in the browser that already has the desired edits, enter edit mode, and click "完成" once. That publishes the current browser data to `/app/runtime-data/project-tracker-data.json`, after which other users will read the shared data.

The same applies to 昭文馆. If the browser already has document edits or uploaded files that are not in the shared store yet, open 昭文馆 in that browser, enter edit mode, and click "完成" once. That publishes the browser's document library data to `/app/runtime-data/docs-data.json`.

## Multi-instance deployments

Run one replica, or make every replica use the same persistent storage. If multiple containers each have their own `/app/runtime-data`, users may still see different data depending on which replica serves the request.
