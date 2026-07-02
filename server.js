const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT || 80);
const PUBLIC_DIR = path.resolve(process.env.PUBLIC_DIR || __dirname);
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(PUBLIC_DIR, "data"));
const DEFAULT_DATA_DIR = path.resolve(process.env.DEFAULT_DATA_DIR || path.join(PUBLIC_DIR, "default-data"));
const DEFAULT_PROJECT_DATA_PATH = path.join(DATA_DIR, "project-tracker-data.json");
const DEFAULT_APP_DATA_PATH = path.join(DATA_DIR, "app-data.json");
const DEFAULT_HONOR_ROOM_DATA_PATH = path.join(DATA_DIR, "honor-room-data.json");
const PROJECT_STORE_PATH = path.resolve(
  process.env.PROJECT_TRACKER_STORE || DEFAULT_PROJECT_DATA_PATH
);
const BUDGET_STORE_PATH = path.resolve(
  process.env.BUDGET_STORE || path.join(DATA_DIR, "budget-data.json")
);
const ACADEMY_STORE_PATH = path.resolve(
  process.env.ACADEMY_STORE || path.join(DATA_DIR, "academy-members-data.json")
);
const DOCS_STORE_PATH = path.resolve(
  process.env.DOCS_STORE || path.join(DATA_DIR, "docs-data.json")
);
const HONOR_ROOM_STORE_PATH = path.resolve(
  process.env.HONOR_ROOM_STORE || DEFAULT_HONOR_ROOM_DATA_PATH
);
const DEFAULT_PLATFORM_ACTIVITY_SOURCE_URL = "http://bi.itg.it.org/#/de-link/tE5xGxv2";
const PLATFORM_ACTIVITY_STORE_PATH = path.resolve(
  process.env.PLATFORM_ACTIVITY_STORE || path.join(DATA_DIR, "platform-activity-data.json")
);
const PLATFORM_ACTIVITY_SOURCE_URL = process.env.PLATFORM_ACTIVITY_SOURCE_URL || DEFAULT_PLATFORM_ACTIVITY_SOURCE_URL;
const PLATFORM_ACTIVITY_BI_TOKEN = process.env.PLATFORM_ACTIVITY_BI_TOKEN || "";
const PLATFORM_ACTIVITY_REFRESH_MS = Math.max(0, Number(process.env.PLATFORM_ACTIVITY_REFRESH_MS || 24 * 60 * 60 * 1000));
const PLATFORM_ACTIVITY_IDS = ["zhixin", "zhiku", "shulaibao", "ops"];
const PLATFORM_ACTIVITY_TOTAL_USERS = {
  zhiku: 351,
  zhixin: 5052,
  ops: 2745,
  shulaibao: 2745,
};
const PLATFORM_ACTIVITY_VIEW_IDS = {
  zhiku: {
    monthlyActive: "7414965518441910272",
    dailyActive: "7463139940914696192",
    usageCount: "7412020279880192000",
  },
  shulaibao: {
    monthlyActive: "7414935019094806528",
    dailyActive: "7415202927767195648",
    usageCount: "7412024549102850048",
  },
  ops: {
    monthlyActive: "7417092554996322304",
    dailyActive: "7463142922964176896",
    usageCount: "7412027097335468032",
  },
  zhixin: {
    monthlyActive: "7463069253273391104",
    dailyActive: "7463122656636702720",
    usageCount: "7463069226471788544",
  },
};
const MAX_BODY_MB = Math.max(1, Number(process.env.MAX_BODY_MB || 200));
const MAX_BODY_BYTES = MAX_BODY_MB * 1024 * 1024;
const MAX_DOC_FILE_MB = Math.max(1, Number(process.env.MAX_DOC_FILE_MB || 100));
const MAX_DOC_FILE_BYTES = MAX_DOC_FILE_MB * 1024 * 1024;
const MAX_HONOR_FILE_MB = Math.max(1, Number(process.env.MAX_HONOR_FILE_MB || 100));
const MAX_HONOR_FILE_BYTES = MAX_HONOR_FILE_MB * 1024 * 1024;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".csv": "text/csv; charset=utf-8",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}

function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

function isValidDepartmentId(departmentId) {
  return /^[a-zA-Z0-9_-]{1,64}$/.test(departmentId || "");
}

async function pathExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readProjectData() {
  const sourcePath = (await pathExists(PROJECT_STORE_PATH)) ? PROJECT_STORE_PATH : DEFAULT_PROJECT_DATA_PATH;
  const raw = await fs.readFile(sourcePath, "utf8");
  const data = JSON.parse(raw);
  if (!data || typeof data !== "object") return { departments: {}, departmentVersions: {} };
  if (!data.departments || typeof data.departments !== "object") data.departments = {};
  if (!data.departmentVersions || typeof data.departmentVersions !== "object") data.departmentVersions = {};
  return data;
}

async function writeProjectData(data) {
  await fs.mkdir(path.dirname(PROJECT_STORE_PATH), { recursive: true });
  const tempPath = `${PROJECT_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await fs.rename(tempPath, PROJECT_STORE_PATH);
}

async function writeJsonFileAtomic(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await fs.rename(tempPath, filePath);
}

async function readDefaultAppData() {
  const raw = await fs.readFile(DEFAULT_APP_DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function readDefaultBudgetData() {
  const appData = await readDefaultAppData();
  const budget = appData.budget && typeof appData.budget === "object" ? appData.budget : {};
  return {
    records: Array.isArray(budget.records) ? budget.records : [],
    ledger: Array.isArray(budget.ledger) ? budget.ledger : [],
    updatedAt: appData.updatedAt || "",
  };
}

async function readBudgetData() {
  if (await pathExists(BUDGET_STORE_PATH)) {
    const raw = await fs.readFile(BUDGET_STORE_PATH, "utf8");
    const data = JSON.parse(raw);
    return {
      records: Array.isArray(data.records) ? data.records : [],
      ledger: Array.isArray(data.ledger) ? data.ledger : (Array.isArray(data.ledgerItems) ? data.ledgerItems : []),
      updatedAt: data.updatedAt || "",
    };
  }
  return readDefaultBudgetData();
}

async function writeBudgetData(data) {
  await writeJsonFileAtomic(BUDGET_STORE_PATH, {
    records: Array.isArray(data.records) ? data.records : [],
    ledger: Array.isArray(data.ledger) ? data.ledger : [],
    updatedAt: data.updatedAt || new Date().toISOString(),
  });
}

async function readDefaultAcademyData() {
  const appData = await readDefaultAppData();
  return {
    groups: {},
    defaultMembers: Array.isArray(appData.academyMembers) ? appData.academyMembers : [],
    updatedAt: appData.updatedAt || "",
  };
}

async function readAcademyData() {
  const defaults = await readDefaultAcademyData();
  if (await pathExists(ACADEMY_STORE_PATH)) {
    const raw = await fs.readFile(ACADEMY_STORE_PATH, "utf8");
    const data = JSON.parse(raw);
    return {
      groups: data.groups && typeof data.groups === "object" ? data.groups : {},
      defaultMembers: Array.isArray(data.defaultMembers) ? data.defaultMembers : defaults.defaultMembers,
      updatedAt: data.updatedAt || "",
    };
  }
  return defaults;
}

async function writeAcademyData(data) {
  await writeJsonFileAtomic(ACADEMY_STORE_PATH, {
    groups: data.groups && typeof data.groups === "object" ? data.groups : {},
    defaultMembers: Array.isArray(data.defaultMembers) ? data.defaultMembers : [],
    updatedAt: data.updatedAt || new Date().toISOString(),
  });
}

async function readDefaultHonorRoomData() {
  const raw = await fs.readFile(DEFAULT_HONOR_ROOM_DATA_PATH, "utf8");
  const data = JSON.parse(raw);
  return {
    awards: Array.isArray(data.awards) ? data.awards : [],
    updatedAt: data.updatedAt || "",
  };
}

async function readHonorRoomData() {
  if (await pathExists(HONOR_ROOM_STORE_PATH)) {
    const raw = await fs.readFile(HONOR_ROOM_STORE_PATH, "utf8");
    const data = JSON.parse(raw);
    return {
      awards: Array.isArray(data.awards) ? data.awards : [],
      updatedAt: data.updatedAt || "",
    };
  }
  return readDefaultHonorRoomData();
}

async function writeHonorRoomData(data) {
  await writeJsonFileAtomic(HONOR_ROOM_STORE_PATH, {
    awards: Array.isArray(data.awards) ? data.awards : [],
    updatedAt: data.updatedAt || new Date().toISOString(),
  });
}

async function readDefaultDocsData() {
  const appData = await readDefaultAppData();
  const docs = appData.docs && typeof appData.docs === "object" ? appData.docs : {};
  return {
    records: Array.isArray(docs.records) ? docs.records : [],
    updatedAt: appData.updatedAt || "",
  };
}

async function readDocsData() {
  if (await pathExists(DOCS_STORE_PATH)) {
    const raw = await fs.readFile(DOCS_STORE_PATH, "utf8");
    const data = JSON.parse(raw);
    return {
      records: Array.isArray(data.records) ? data.records : [],
      updatedAt: data.updatedAt || "",
    };
  }
  return readDefaultDocsData();
}

async function writeDocsData(data) {
  await fs.mkdir(path.dirname(DOCS_STORE_PATH), { recursive: true });
  const tempPath = `${DOCS_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await fs.rename(tempPath, DOCS_STORE_PATH);
}

function toFiniteNumber(value, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const numeric = Number(String(value ?? "").replace(/,/g, "").trim());
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizePlatformActivityRecord(record = {}) {
  const id = String(record.id || "").trim();
  const totalUsers = toFiniteNumber(record.totalUsers ?? PLATFORM_ACTIVITY_TOTAL_USERS[id], 0);
  const monthlyActive = toFiniteNumber(record.monthlyActive, 0);
  return {
    id,
    dailyActive: toFiniteNumber(record.dailyActive, 0),
    monthlyActive,
    usageCount: toFiniteNumber(record.usageCount, 0),
    totalUsers,
    usage: totalUsers > 0 ? (monthlyActive / totalUsers) * 100 : toFiniteNumber(record.usage, 0),
  };
}

function normalizePlatformActivityData(data = {}) {
  const records = Array.isArray(data.records) ? data.records : [];
  const byId = new Map(records.map((record) => [record.id, record]));
  return {
    updatedAt: data.updatedAt || "",
    sourceUrl: data.sourceUrl || PLATFORM_ACTIVITY_SOURCE_URL,
    syncStatus: data.syncStatus || "",
    syncMessage: data.syncMessage || "",
    records: PLATFORM_ACTIVITY_IDS.map((id) => normalizePlatformActivityRecord({
      id,
      ...(byId.get(id) || {}),
      totalUsers: PLATFORM_ACTIVITY_TOTAL_USERS[id],
    })),
  };
}

async function readDefaultPlatformActivityData() {
  const raw = await fs.readFile(DEFAULT_APP_DATA_PATH, "utf8");
  const appData = JSON.parse(raw);
  return normalizePlatformActivityData(appData.platformActivity || {});
}

async function readPlatformActivityData() {
  if (await pathExists(PLATFORM_ACTIVITY_STORE_PATH)) {
    const raw = await fs.readFile(PLATFORM_ACTIVITY_STORE_PATH, "utf8");
    return normalizePlatformActivityData(JSON.parse(raw));
  }
  return readDefaultPlatformActivityData();
}

async function writePlatformActivityData(data) {
  await fs.mkdir(path.dirname(PLATFORM_ACTIVITY_STORE_PATH), { recursive: true });
  const tempPath = `${PLATFORM_ACTIVITY_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(normalizePlatformActivityData(data), null, 2)}\n`, "utf8");
  await fs.rename(tempPath, PLATFORM_ACTIVITY_STORE_PATH);
}

function parseShareUuid(sourceUrl) {
  const parsed = new URL(sourceUrl);
  const match = parsed.hash.match(/\/de-link\/([^?/#,]+)/);
  if (!match) throw new Error("BI share url must include #/de-link/{uuid}");
  return {
    origin: `${parsed.protocol}//${parsed.host}`,
    uuid: decodeURIComponent(match[1]),
  };
}

function encodeDataEaseFields(view = {}) {
  const cloned = JSON.parse(JSON.stringify(view));
  const encodedKeys = ["xAxis", "xAxisExt", "yAxis", "yAxisExt", "extBubble", "extLabel", "extStack", "extTooltip", "extColor"];
  for (const key of encodedKeys) {
    if (Array.isArray(cloned[key])) cloned[key] = Buffer.from(JSON.stringify(cloned[key]), "utf8").toString("base64");
  }
  delete cloned.data;
  return cloned;
}

async function postDataEaseJson(origin, endpoint, body, token = "", tokenHeader = "X-DE-LINK-TOKEN") {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(`${origin}/de2api${endpoint}`, {
      method: "POST",
      headers: {
        accept: "application/json, text/plain, */*",
        "content-type": "application/json",
        ...(token ? { [tokenHeader]: token } : {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const responseText = await response.text();
    let payload;
    try {
      payload = JSON.parse(responseText);
    } catch {
      payload = { raw: responseText };
    }
    const nextToken = response.headers.get("x-de-link-token") || token;
    if (!response.ok || (payload && payload.code !== undefined && payload.code !== 0 && payload.code !== 50002)) {
      throw new Error(payload?.msg || payload?.message || `DataEase ${endpoint} failed with ${response.status}`);
    }
    return { payload, token: nextToken };
  } finally {
    clearTimeout(timeout);
  }
}

function collectNumericValues(value, numbers = []) {
  if (typeof value === "number" && Number.isFinite(value)) {
    numbers.push(value);
    return numbers;
  }
  if (typeof value === "string") {
    const text = value.replace(/,/g, "").trim();
    if (/^-?\d+(\.\d+)?$/.test(text)) numbers.push(Number(text));
    return numbers;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectNumericValues(item, numbers));
    return numbers;
  }
  if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => {
      if (/id|time|date|year|month|day/i.test(key)) return;
      collectNumericValues(item, numbers);
    });
  }
  return numbers;
}

function extractLatestChartNumber(payload) {
  const data = payload?.data ?? payload;
  const arrays = [];
  const visit = (value) => {
    if (Array.isArray(value)) {
      if (value.some((item) => item && typeof item === "object")) arrays.push(value);
      value.forEach(visit);
      return;
    }
    if (value && typeof value === "object") Object.values(value).forEach(visit);
  };
  visit(data);

  for (const rows of arrays) {
    for (let index = rows.length - 1; index >= 0; index -= 1) {
      const numbers = collectNumericValues(rows[index]).filter((item) => item >= 0 && item < 1000000000);
      if (numbers.length) return numbers[numbers.length - 1];
    }
  }

  const numbers = collectNumericValues(data).filter((item) => item >= 0 && item < 1000000000);
  return numbers.length ? numbers[numbers.length - 1] : NaN;
}

async function fetchPlatformMetric(origin, token, view) {
  const metricToken = PLATFORM_ACTIVITY_BI_TOKEN || token;
  const tokenHeader = PLATFORM_ACTIVITY_BI_TOKEN ? "X-DE-TOKEN" : "X-DE-LINK-TOKEN";
  const result = await postDataEaseJson(origin, "/chartData/getData", encodeDataEaseFields(view), metricToken, tokenHeader);
  return {
    value: extractLatestChartNumber(result.payload),
    token: result.token,
  };
}

async function refreshPlatformActivityFromBi(previousData = {}) {
  const { origin, uuid } = parseShareUuid(PLATFORM_ACTIVITY_SOURCE_URL);
  let token = "";
  const proxyResult = await postDataEaseJson(origin, "/share/proxyInfo", {
    uuid,
    ciphertext: null,
    inIframe: false,
    ticket: null,
  });
  token = proxyResult.token;

  const resourceId = proxyResult.payload?.data?.resourceId;
  if (!resourceId) throw new Error("BI share response did not include resourceId");

  const dashboardResult = await postDataEaseJson(origin, "/dataVisualization/findById", {
    id: resourceId,
    busiFlag: "dashboard",
    source: "main",
    resourceTable: "core",
  }, token);
  token = dashboardResult.token;

  const canvasViewInfo = dashboardResult.payload?.data?.canvasViewInfo || {};
  const previousById = new Map((previousData.records || []).map((record) => [record.id, record]));
  let fetchedMetricCount = 0;

  const records = [];
  for (const id of PLATFORM_ACTIVITY_IDS) {
    const ids = PLATFORM_ACTIVITY_VIEW_IDS[id];
    const previous = previousById.get(id) || {};
    const next = {
      id,
      dailyActive: previous.dailyActive,
      monthlyActive: previous.monthlyActive,
      usageCount: previous.usageCount,
      totalUsers: PLATFORM_ACTIVITY_TOTAL_USERS[id],
    };

    for (const metric of ["dailyActive", "monthlyActive", "usageCount"]) {
      const view = canvasViewInfo[ids[metric]];
      if (!view) continue;
      try {
        const result = await fetchPlatformMetric(origin, token, view);
        token = result.token || token;
        if (Number.isFinite(result.value)) {
          next[metric] = result.value;
          fetchedMetricCount += 1;
        }
      } catch (error) {
        console.warn(`Platform activity BI metric failed: ${id}.${metric}: ${error.message}`);
      }
    }

    records.push(next);
  }

  if (!fetchedMetricCount) {
    throw new Error("BI chart data returned no numeric platform activity metrics");
  }

  const data = normalizePlatformActivityData({
    records,
    sourceUrl: PLATFORM_ACTIVITY_SOURCE_URL,
    updatedAt: new Date().toISOString(),
    syncStatus: "ok",
    syncMessage: `updated ${fetchedMetricCount} metrics`,
  });
  await writePlatformActivityData(data);
  return data;
}

async function readRequestBuffer(req, maxBytes = MAX_BODY_BYTES) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      const limitMb = Math.round(maxBytes / 1024 / 1024);
      const error = new Error(`request body is too large; limit ${limitMb}MB`);
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readRequestBody(req) {
  return (await readRequestBuffer(req)).toString("utf8");
}

function sanitizeFileName(fileName = "document") {
  const baseName = path.basename(String(fileName || "document")).trim() || "document";
  return baseName.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 180) || "document";
}

function isSafeStoredDocFileName(fileName = "") {
  return /^[a-zA-Z0-9._-]{8,220}$/.test(fileName);
}

function docsFileUrl(storedName) {
  return `/api/docs/file/${encodeURIComponent(storedName)}`;
}

function bufferToDataUrl(buffer, mimeType = "application/octet-stream") {
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

function matchesApiPath(pathname, endpoint) {
  return pathname === endpoint || pathname.endsWith(endpoint);
}

function apiFilePathTail(pathname) {
  const marker = "/api/docs/file/";
  const index = pathname.indexOf(marker);
  return index >= 0 ? pathname.slice(index + marker.length) : "";
}

function apiHonorFilePathTail(pathname) {
  const marker = "/api/honor-room/file/";
  const index = pathname.indexOf(marker);
  return index >= 0 ? pathname.slice(index + marker.length) : "";
}

async function handleProjectsApi(req, res, url) {
  const departmentId = url.searchParams.get("department");
  if (!isValidDepartmentId(departmentId)) {
    sendError(res, 400, "invalid department");
    return;
  }

  if (req.method === "GET") {
    const persisted = await pathExists(PROJECT_STORE_PATH);
    const data = await readProjectData();
    sendJson(res, 200, {
      department: departmentId,
      projects: Array.isArray(data.departments[departmentId]) ? data.departments[departmentId] : [],
      updatedAt: data.updatedAt || "",
      departmentVersion: data.departmentVersions[departmentId] || "",
      persisted,
    });
    return;
  }

  if (req.method === "PUT") {
    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const projects = Array.isArray(payload) ? payload : payload.projects;
    if (!Array.isArray(projects)) {
      sendError(res, 400, "projects must be an array");
      return;
    }

    const data = await readProjectData();
    const now = new Date();
    data.departments[departmentId] = projects;
    data.departmentVersions[departmentId] = now.toISOString();
    data.updatedAt = now.toISOString().slice(0, 10);
    await writeProjectData(data);

    sendJson(res, 200, {
      department: departmentId,
      projects: data.departments[departmentId],
      updatedAt: data.updatedAt,
      departmentVersion: data.departmentVersions[departmentId],
      persisted: true,
    });
    return;
  }

  res.writeHead(405, { allow: "GET, PUT" });
  res.end();
}

async function handleBudgetApi(req, res) {
  if (req.method === "GET") {
    const persisted = await pathExists(BUDGET_STORE_PATH);
    const data = await readBudgetData();
    sendJson(res, 200, {
      ...data,
      persisted,
    });
    return;
  }

  if (req.method === "PUT") {
    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const records = Array.isArray(payload) ? payload : payload?.records;
    const ledger = Array.isArray(payload?.ledger) ? payload.ledger : payload?.ledgerItems;
    if (!Array.isArray(records)) {
      sendError(res, 400, "records must be an array");
      return;
    }
    if (!Array.isArray(ledger)) {
      sendError(res, 400, "ledger must be an array");
      return;
    }

    const data = {
      records,
      ledger,
      updatedAt: new Date().toISOString(),
    };
    await writeBudgetData(data);
    sendJson(res, 200, {
      ...data,
      persisted: true,
    });
    return;
  }

  res.writeHead(405, { allow: "GET, PUT" });
  res.end();
}

async function handleAcademyApi(req, res, url) {
  if (req.method === "GET") {
    const persisted = await pathExists(ACADEMY_STORE_PATH);
    const data = await readAcademyData();
    const groupId = url.searchParams.get("group");
    if (groupId) {
      if (!isValidDepartmentId(groupId)) {
        sendError(res, 400, "invalid group");
        return;
      }
      sendJson(res, 200, {
        group: groupId,
        members: Array.isArray(data.groups[groupId]) ? data.groups[groupId] : data.defaultMembers,
        updatedAt: data.updatedAt,
        persisted,
      });
      return;
    }

    sendJson(res, 200, {
      ...data,
      persisted,
    });
    return;
  }

  if (req.method === "PUT") {
    const groupId = url.searchParams.get("group");
    if (!isValidDepartmentId(groupId)) {
      sendError(res, 400, "invalid group");
      return;
    }

    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const members = Array.isArray(payload) ? payload : payload?.members;
    if (!Array.isArray(members)) {
      sendError(res, 400, "members must be an array");
      return;
    }

    const data = await readAcademyData();
    data.groups[groupId] = members;
    data.updatedAt = new Date().toISOString();
    await writeAcademyData(data);
    sendJson(res, 200, {
      group: groupId,
      members: data.groups[groupId],
      updatedAt: data.updatedAt,
      persisted: true,
    });
    return;
  }

  res.writeHead(405, { allow: "GET, PUT" });
  res.end();
}

async function handleHonorRoomApi(req, res) {
  if (req.method === "GET") {
    const persisted = await pathExists(HONOR_ROOM_STORE_PATH);
    const data = await readHonorRoomData();
    sendJson(res, 200, {
      ...data,
      persisted,
    });
    return;
  }

  if (req.method === "PUT") {
    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const awards = Array.isArray(payload) ? payload : payload?.awards;
    if (!Array.isArray(awards)) {
      sendError(res, 400, "awards must be an array");
      return;
    }

    const data = {
      awards,
      updatedAt: new Date().toISOString(),
    };
    await writeHonorRoomData(data);
    sendJson(res, 200, {
      ...data,
      persisted: true,
    });
    return;
  }

  res.writeHead(405, { allow: "GET, PUT" });
  res.end();
}

async function handleDocsApi(req, res) {
  if (req.method === "GET") {
    const persisted = await pathExists(DOCS_STORE_PATH);
    const data = await readDocsData();
    sendJson(res, 200, {
      records: data.records,
      updatedAt: data.updatedAt,
      persisted,
    });
    return;
  }

  if (req.method === "PUT") {
    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const records = Array.isArray(payload) ? payload : payload.records;
    if (!Array.isArray(records)) {
      sendError(res, 400, "records must be an array");
      return;
    }

    const data = {
      records,
      updatedAt: new Date().toISOString(),
    };
    await writeDocsData(data);

    sendJson(res, 200, {
      ...data,
      persisted: true,
    });
    return;
  }

  res.writeHead(405, { allow: "GET, PUT" });
  res.end();
}

async function handlePlatformActivityApi(req, res, url) {
  if (req.method === "GET") {
    const persisted = await pathExists(PLATFORM_ACTIVITY_STORE_PATH);
    let data = await readPlatformActivityData();
    if (url.searchParams.get("refresh") === "1") {
      try {
        data = await refreshPlatformActivityFromBi(data);
      } catch (error) {
        data = normalizePlatformActivityData({
          ...data,
          syncStatus: "error",
          syncMessage: error.message,
        });
        await writePlatformActivityData(data);
      }
    }
    sendJson(res, 200, {
      ...data,
      persisted: persisted || (await pathExists(PLATFORM_ACTIVITY_STORE_PATH)),
    });
    return;
  }

  if (req.method === "PUT") {
    let payload;
    try {
      payload = JSON.parse(await readRequestBody(req));
    } catch (error) {
      sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid json body");
      return;
    }

    const records = Array.isArray(payload) ? payload : payload.records;
    if (!Array.isArray(records)) {
      sendError(res, 400, "records must be an array");
      return;
    }

    const data = normalizePlatformActivityData({
      records,
      sourceUrl: payload.sourceUrl || PLATFORM_ACTIVITY_SOURCE_URL,
      updatedAt: new Date().toISOString(),
      syncStatus: payload.syncStatus || "manual",
      syncMessage: payload.syncMessage || "",
    });
    await writePlatformActivityData(data);
    sendJson(res, 200, {
      ...data,
      persisted: true,
    });
    return;
  }

  if (req.method === "POST") {
    const currentData = await readPlatformActivityData();
    try {
      const data = await refreshPlatformActivityFromBi(currentData);
      sendJson(res, 200, {
        ...data,
        persisted: true,
      });
    } catch (error) {
      sendError(res, 502, error.message);
    }
    return;
  }

  res.writeHead(405, { allow: "GET, PUT, POST" });
  res.end();
}

async function handleDocsFileUpload(req, res, url) {
  if (req.method !== "POST") {
    res.writeHead(405, { allow: "POST" });
    res.end();
    return;
  }

  let body;
  try {
    body = await readRequestBuffer(req, MAX_DOC_FILE_BYTES);
  } catch (error) {
    sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid file body");
    return;
  }

  if (!body.length) {
    sendError(res, 400, "empty file body");
    return;
  }

  const originalName = sanitizeFileName(url.searchParams.get("fileName") || "document");
  const extension = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "").slice(0, 16);
  const fileMime = req.headers["content-type"] || mimeTypes[extension] || "application/octet-stream";

  sendJson(res, 201, {
    fileData: bufferToDataUrl(body, fileMime),
    fileUrl: "",
    fileName: originalName,
    fileMime,
    fileSize: body.length,
  });
}

async function handleDocsFileRead(req, res, url) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD" });
    res.end();
    return;
  }

  let storedName;
  try {
    storedName = decodeURIComponent(apiFilePathTail(url.pathname));
  } catch {
    sendError(res, 400, "invalid file path");
    return;
  }

  if (!isSafeStoredDocFileName(storedName)) {
    sendError(res, 404, "not found");
    return;
  }

  const docsData = await readDocsData();
  const record = docsData.records.find((item) => item.storedName === storedName || item.fileUrl === docsFileUrl(storedName));
  if (!record?.fileData) {
    sendError(res, 404, "not found");
    return;
  }

  const match = String(record.fileData).match(/^data:([^;,]+)?(;base64)?,(.*)$/);
  if (!match) {
    sendError(res, 404, "not found");
    return;
  }

  const body = match[2] ? Buffer.from(match[3], "base64") : Buffer.from(decodeURIComponent(match[3]), "utf8");
  res.writeHead(200, {
    "content-type": match[1] || record.fileMime || "application/octet-stream",
    "cache-control": "private, max-age=0",
    "content-length": body.length,
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  res.end(body);
}

async function handleHonorRoomFileUpload(req, res, url) {
  if (req.method !== "POST") {
    res.writeHead(405, { allow: "POST" });
    res.end();
    return;
  }

  let body;
  try {
    body = await readRequestBuffer(req, MAX_HONOR_FILE_BYTES);
  } catch (error) {
    sendError(res, error.statusCode || 400, error.statusCode === 413 ? error.message : "invalid file body");
    return;
  }

  if (!body.length) {
    sendError(res, 400, "empty file body");
    return;
  }

  const storedName = sanitizeFileName(url.searchParams.get("key") || `${Date.now()}`);
  if (!isSafeStoredDocFileName(storedName)) {
    sendError(res, 400, "invalid file key");
    return;
  }

  const fileMime = req.headers["content-type"] || "application/octet-stream";
  sendJson(res, 201, {
    fileData: bufferToDataUrl(body, fileMime),
    fileUrl: "",
    storedName,
    fileMime,
    fileSize: body.length,
  });
}

async function handleHonorRoomFileRead(req, res, url) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD" });
    res.end();
    return;
  }

  let storedName;
  try {
    storedName = decodeURIComponent(apiHonorFilePathTail(url.pathname));
  } catch {
    sendError(res, 400, "invalid file path");
    return;
  }

  if (!isSafeStoredDocFileName(storedName)) {
    sendError(res, 404, "not found");
    return;
  }

  const honorData = await readHonorRoomData();
  const record = honorData.awards.find((item) => item.originalImageKey === storedName);
  if (!record?.originalImage) {
    sendError(res, 404, "not found");
    return;
  }

  const match = String(record.originalImage).match(/^data:([^;,]+)?(;base64)?,(.*)$/);
  if (!match) {
    sendError(res, 404, "not found");
    return;
  }

  const body = match[2] ? Buffer.from(match[3], "base64") : Buffer.from(decodeURIComponent(match[3]), "utf8");
  res.writeHead(200, {
    "content-type": match[1] || "application/octet-stream",
    "cache-control": "private, max-age=0",
    "content-length": body.length,
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  res.end(body);
}

function cacheControlFor(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  if (extension === ".html") return "no-cache";
  if (extension === ".json") return "no-store";
  if (extension === ".js" || extension === ".css") return "public, max-age=300";
  if ([".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".ico"].includes(extension)) {
    return "public, max-age=2592000, immutable";
  }
  return "no-cache";
}

async function handleStatic(req, res, url) {
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    sendError(res, 400, "invalid path");
    return;
  }

  let requestedPath = pathname === "/" ? "/index.html" : pathname;
  requestedPath = path.normalize(requestedPath).replace(/^([/\\])+/, "");
  const filePath = path.join(PUBLIC_DIR, requestedPath);
  const relativePath = path.relative(PUBLIC_DIR, filePath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    sendError(res, 403, "forbidden");
    return;
  }

  let resolvedFilePath = filePath;
  let stat;
  try {
    stat = await fs.stat(resolvedFilePath);
  } catch {
    if (requestedPath.startsWith("data/")) {
      resolvedFilePath = path.join(DEFAULT_DATA_DIR, requestedPath.slice("data/".length));
      const fallbackRelativePath = path.relative(PUBLIC_DIR, resolvedFilePath);
      if (fallbackRelativePath.startsWith("..") || path.isAbsolute(fallbackRelativePath)) {
        sendError(res, 403, "forbidden");
        return;
      }
      try {
        stat = await fs.stat(resolvedFilePath);
      } catch {
        sendError(res, 404, "not found");
        return;
      }
    } else {
      sendError(res, 404, "not found");
      return;
    }
  }

  if (stat.isDirectory()) {
    sendError(res, 404, "not found");
    return;
  }

  const body = await fs.readFile(resolvedFilePath);
  res.writeHead(200, {
    "content-type": mimeTypes[path.extname(resolvedFilePath).toLowerCase()] || "application/octet-stream",
    "cache-control": cacheControlFor(resolvedFilePath),
    "content-length": body.length,
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

    if (matchesApiPath(url.pathname, "/api/health")) {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (matchesApiPath(url.pathname, "/api/projects")) {
      await handleProjectsApi(req, res, url);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/budget")) {
      await handleBudgetApi(req, res);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/academy")) {
      await handleAcademyApi(req, res, url);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/platform-activity")) {
      await handlePlatformActivityApi(req, res, url);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/docs")) {
      await handleDocsApi(req, res);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/docs/file")) {
      await handleDocsFileUpload(req, res, url);
      return;
    }

    if (url.pathname.includes("/api/docs/file/")) {
      await handleDocsFileRead(req, res, url);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/honor-room/file")) {
      await handleHonorRoomFileUpload(req, res, url);
      return;
    }

    if (url.pathname.includes("/api/honor-room/file/")) {
      await handleHonorRoomFileRead(req, res, url);
      return;
    }

    if (matchesApiPath(url.pathname, "/api/honor-room")) {
      await handleHonorRoomApi(req, res);
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { allow: "GET, HEAD" });
      res.end();
      return;
    }

    await handleStatic(req, res, url);
  } catch (error) {
    console.error(error);
    sendError(res, 500, "internal server error");
  }
});

function schedulePlatformActivityRefresh() {
  if (!PLATFORM_ACTIVITY_REFRESH_MS) return;

  const run = async () => {
    try {
      const currentData = await readPlatformActivityData();
      const data = await refreshPlatformActivityFromBi(currentData);
      console.log(`Platform activity refreshed: ${data.syncMessage}`);
    } catch (error) {
      console.warn(`Platform activity refresh skipped: ${error.message}`);
    }
  };

  setTimeout(run, 10000);
  setInterval(run, PLATFORM_ACTIVITY_REFRESH_MS);
}

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Virtual office server listening on ${PORT}`);
  console.log(`Project tracker store: ${PROJECT_STORE_PATH}`);
  console.log(`Budget store: ${BUDGET_STORE_PATH}`);
  console.log(`Academy store: ${ACADEMY_STORE_PATH}`);
  console.log(`Docs store: ${DOCS_STORE_PATH}`);
  console.log(`Honor room store: ${HONOR_ROOM_STORE_PATH}`);
  console.log(`Data dir: ${DATA_DIR}`);
  console.log(`Default data dir: ${DEFAULT_DATA_DIR}`);
  console.log(`Platform activity store: ${PLATFORM_ACTIVITY_STORE_PATH}`);
  console.log(`Platform activity source: ${PLATFORM_ACTIVITY_SOURCE_URL}`);
  schedulePlatformActivityRefresh();
});
