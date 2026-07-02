# Docker shared data deployment

## Why edits were not visible to others

The old static-only deployment saved edits in each browser's `localStorage`, so changes were private to the device and browser that made them.

The server version runs `server.js`. It serves the same static files and exposes `/api/projects`, `/api/budget`, `/api/academy`, `/api/docs`, `/api/honor-room`, and `/api/platform-activity` so editable data is saved into JSON files under `data/`.

## Build

```bash
docker build -t digital-virtual-office .
```

## Run with persistent data

```bash
docker run -d \
  --name digital-virtual-office \
  -p 80:80 \
  -v digital-virtual-office-data:/app/data \
  digital-virtual-office
```

The volume mounted at `/app/data` is important. It stores both default JSON data and later edits.

Shared JSON files in `/app/data`:

- `project-tracker-data.json`: 项目看板项目和任务卡片。
- `budget-data.json`: 度支处预算记录和降本台账。
- `academy-members-data.json`: 翰林院各组成员。
- `docs-data.json`: 昭文馆记录，上传文件以内嵌 data URL 保存在 JSON 中。
- `honor-room-data.json`: 荣誉室奖项，原图以内嵌 data URL 保存在 JSON 中。
- `platform-activity-data.json`: 楼层总览平台日活缓存。

Document uploads are embedded in `docs-data.json`. The default UI limit is 50 files per batch and 100 MB per file. The Docker image defaults to `MAX_DOC_FILE_MB=100`.

Platform activity refresh defaults to once per day with `PLATFORM_ACTIVITY_REFRESH_MS=86400000`. The default source is `PLATFORM_ACTIVITY_SOURCE_URL=http://bi.itg.it.org/#/de-link/tE5xGxv2`; the server keeps previous cached values if the BI page or chart-data API is unavailable.

If the DataEase share token cannot access chart data, configure `PLATFORM_ACTIVITY_BI_TOKEN` with a DataEase token that has access to the dashboard. Without it, the site still displays cached values from `platform-activity-data.json`.

## Existing browser-only edits

If a shared JSON file has not been created yet, the page may keep using existing data from the current browser's `localStorage`. Open the site in the browser that already has the desired edits, enter the matching room's edit mode, and click "完成" once. That publishes the browser's current data into the corresponding JSON file in `/app/data`.

## Multi-instance deployments

Run one replica, or make every replica use the same `/app/data` storage. If multiple containers each have their own data directory, users may still see different data depending on which replica serves the request.
