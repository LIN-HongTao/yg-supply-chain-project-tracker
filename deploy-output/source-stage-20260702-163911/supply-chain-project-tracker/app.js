const DATA_PACKAGE_URL = "./data/app-data.json";
const PROJECT_TRACKER_DATA_URL = "./data/project-tracker-data.json";
const HONOR_ROOM_DATA_URL = "./data/honor-room-data.json";
const BUDGET_API_URL = "/api/budget";
const ACADEMY_API_URL = "/api/academy";
const PLATFORM_ACTIVITY_API_URL = "/api/platform-activity";
const PLATFORM_ACTIVITY_IDS = ["zhixin", "zhiku", "shulaibao", "ops"];
const PLATFORM_ACTIVITY_TOTAL_USERS = {
  zhiku: 351,
  zhixin: 5052,
  ops: 2745,
  shulaibao: 2745,
};
const DOCS_UPLOAD_MAX_FILES = 50;
const DOCS_UPLOAD_MAX_FILE_BYTES = 100 * 1024 * 1024;

let groups = [];
let offices = [];
let floorOffices = [];
let platforms = [];
let groupById = {};
let officeById = {};
let platformById = {};
let assetVersion = "20260625";
let brandConfig = {
  mark: "ITG",
  title: "国贸数智化虚拟办公室",
  subtitle: "Digital Operations Office",
  defaultSpaceName: "总部数智中枢",
  valuePill: "链通产业 · 共创价值",
};
let aiAssistantConfig = {
  title: "智多星",
  subtitle: "AI 问数助手",
  messages: [
    { role: "ai", text: "可以问我项目进度、预算使用、平台日活和会议纪要。" },
    { role: "user", text: "本周有哪些风险需要优先处理？" },
    { role: "ai", text: "建议优先查看项目看板中的高优先级事项，并同步度支处预算阈值预警。" },
  ],
  placeholder: "输入问题，例如：本月平台日活变化？",
};
let aiOfficeConfig = {
  prompts: [],
  chart: [],
};
let portalOfficeLinks = [];
let trackerDepartmentByGroup = {};
let selectedPlatformId = "zhixin";
let platformActivityData = { records: [], updatedAt: "", sourceUrl: "" };
let platformActivityById = {};
let academyEditMode = false;
let academyDraftGroupId = null;
let academyDraftMembers = null;
let academyMembersByGroup = {};
let academyDraggingIndex = null;
let academyPointerDragState = null;

let defaultAcademyMembers = [];
let budgetStorageKey = "itg-budget-records";
let budgetLedgerStorageKey = "itg-budget-ledger";
let budgetScopes = [];
let budgetPageSize = 4;
let defaultBudgetRecords = [];
let defaultBudgetLedger = [];
let docsStorageKey = "itg-documents";
let docCategories = [];
let docsPageSize = 6;
let defaultDocs = [];

let budgetEditMode = false;
let budgetSaving = false;
let budgetRecords = [];
let budgetLedgerItems = [];
let budgetDraftRecords = null;
let budgetDraftLedgerItems = null;
let budgetLedgerEditing = false;
let selectedBudgetScope = "total";
let budgetUsagePage = 1;
let budgetLedgerPage = 1;
let docsEditMode = false;
let docsRecords = [];
let docsDraftRecords = null;
let selectedDocCategory = "weekly";
let docsPage = 1;
let docsSearchKeyword = "";
let docsUploadDrafts = [];
let docsUploadBatchId = 0;
let docsUploadPreparing = false;
let docsSaving = false;
let docsPendingUploadFiles = new Map();

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function requireDataArray(data, key) {
  const value = asArray(data[key]);
  if (!value.length) throw new Error(`数据包缺少 ${key}`);
  return value;
}

function applyAppData(data = {}) {
  groups = requireDataArray(data, "groups");
  offices = requireDataArray(data, "offices");
  platforms = requireDataArray(data, "platforms");
  floorOffices = offices.filter((office) => !["portal", "ai"].includes(office.id));
  groupById = Object.fromEntries(groups.map((item) => [item.id, item]));
  officeById = Object.fromEntries(offices.map((item) => [item.id, item]));
  platformById = Object.fromEntries(platforms.map((item) => [item.id, item]));
  assetVersion = data.assetVersion || data.updatedAt || assetVersion;
  applyPlatformActivityData(data.platformActivity || {});
  selectedPlatformId = getPlatformActivityItems().some((item) => item.id === selectedPlatformId)
    ? selectedPlatformId
    : (getPlatformActivityItems()[0]?.id || platforms[0].id);

  const ui = data.ui || {};
  brandConfig = { ...brandConfig, ...(ui.brand || {}) };
  aiAssistantConfig = { ...aiAssistantConfig, ...(ui.aiAssistant || {}) };
  aiAssistantConfig.messages = asArray(aiAssistantConfig.messages);
  aiOfficeConfig = { ...aiOfficeConfig, ...(ui.aiOffice || {}) };
  aiOfficeConfig.prompts = asArray(aiOfficeConfig.prompts);
  aiOfficeConfig.chart = asArray(aiOfficeConfig.chart);
  portalOfficeLinks = asArray(data.portalOfficeLinks);
  trackerDepartmentByGroup = { ...(data.trackerDepartmentByGroup || {}) };

  const storageKeys = data.storageKeys || {};
  budgetStorageKey = storageKeys.budgetRecords || budgetStorageKey;
  budgetLedgerStorageKey = storageKeys.budgetLedger || budgetLedgerStorageKey;
  docsStorageKey = storageKeys.docs || docsStorageKey;

  const pagination = data.pagination || {};
  budgetPageSize = Number(pagination.budget) || budgetPageSize;
  docsPageSize = Number(pagination.docs) || docsPageSize;

  defaultAcademyMembers = asArray(data.academyMembers);

  const budgetData = data.budget || {};
  budgetScopes = asArray(budgetData.scopes);
  defaultBudgetRecords = asArray(budgetData.records);
  defaultBudgetLedger = asArray(budgetData.ledger);

  const docsData = data.docs || {};
  docCategories = asArray(docsData.categories);
  defaultDocs = asArray(docsData.records);

  if (!floorOffices.length) throw new Error("数据包缺少楼层办公室配置");
  if (!defaultAcademyMembers.length) throw new Error("数据包缺少翰林院默认成员");
  if (!budgetScopes.length) throw new Error("数据包缺少预算筛选配置");
  if (!docCategories.length) throw new Error("数据包缺少文书类型配置");
}

async function fetchJsonData(url) {
  const response = await fetch(`${url}?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`加载 ${url} 失败：${response.status}`);
  return response.json();
}

async function loadRequiredAppData() {
  try {
    return await fetchJsonData(DATA_PACKAGE_URL);
  } catch (error) {
    if (window.ITG_APP_DATA) {
      console.warn("使用本地 app 数据包兜底。", error);
      return window.ITG_APP_DATA;
    }
    throw error;
  }
}

async function loadOptionalDataPackage(url, globalName) {
  try {
    const data = await fetchJsonData(url);
    if (data && typeof data === "object") window[globalName] = data;
  } catch (error) {
    if (!window[globalName]) console.warn(`未加载 ${url}。`, error);
  }
}

function renderDataLoadError(error) {
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = `
    <main style="min-height:100vh;display:grid;place-items:center;padding:32px;background:#eef4f8;color:#0b2239;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif;">
      <section style="width:min(720px,100%);border:1px solid #c6d8e2;border-radius:8px;background:#fff;box-shadow:0 20px 48px rgba(9,34,57,.12);padding:28px;">
        <strong style="display:block;font-size:24px;margin-bottom:10px;">数据包加载失败</strong>
        <p style="margin:0 0 12px;color:#5f7180;line-height:1.7;">页面已改为从 <code>data/app-data.json</code> 加载配置。请确认数据包存在，或通过本地静态服务 / 服务器访问。</p>
        <pre style="white-space:pre-wrap;border-radius:8px;background:#f3f7fa;padding:14px;color:#0b2239;">${escapeHtml(error?.message || error)}</pre>
      </section>
    </main>
  `;
}

async function bootstrapApp() {
  try {
    const data = await loadRequiredAppData();
    applyAppData(data);
    await Promise.all([
      loadOptionalDataPackage(PROJECT_TRACKER_DATA_URL, "PROJECT_TRACKER_INITIAL_DATA"),
      loadOptionalDataPackage(HONOR_ROOM_DATA_URL, "HONOR_ROOM_INITIAL_DATA"),
    ]);
    await loadSharedBudgetData();
    await loadSharedAcademyMembers();
    await loadSharedPlatformActivity();
    docsRecords = await loadSharedDocsRecords();
    render();
  } catch (error) {
    console.error(error);
    renderDataLoadError(error);
  }
}
function academyKey(groupId) {
  return `itg-academy-members:${groupId}`;
}

function hasLocalAcademyMembers(groupId) {
  try {
    return Boolean(localStorage.getItem(academyKey(groupId)));
  } catch {
    return false;
  }
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function versionedAsset(src) {
  return `${src}${src.includes("?") ? "&" : "?"}v=${assetVersion}`;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function toFiniteNumber(value, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const numeric = Number(String(value ?? "").replace(/,/g, "").trim());
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizePlatformActivityRecord(record = {}) {
  const id = String(record.id || "").trim();
  const platform = platformById[id] || {};
  const totalUsers = toFiniteNumber(record.totalUsers ?? PLATFORM_ACTIVITY_TOTAL_USERS[id] ?? platform.totalUsers, 0);
  const monthlyActive = toFiniteNumber(record.monthlyActive ?? platform.monthlyActive, 0);
  return {
    id,
    dailyActive: toFiniteNumber(record.dailyActive ?? platform.dailyActive, 0),
    monthlyActive,
    usageCount: toFiniteNumber(record.usageCount ?? platform.usageCount, 0),
    totalUsers,
    usage: totalUsers > 0 ? (monthlyActive / totalUsers) * 100 : toFiniteNumber(record.usage ?? platform.usage, 0),
  };
}

function applyPlatformActivityData(data = {}) {
  const records = Array.isArray(data) ? data : asArray(data.records);
  platformActivityData = {
    updatedAt: Array.isArray(data) ? "" : (data.updatedAt || ""),
    sourceUrl: Array.isArray(data) ? "" : (data.sourceUrl || ""),
    syncStatus: Array.isArray(data) ? "" : (data.syncStatus || ""),
    syncMessage: Array.isArray(data) ? "" : (data.syncMessage || ""),
    records: records.map(normalizePlatformActivityRecord).filter((record) => record.id),
  };
  platformActivityById = Object.fromEntries(platformActivityData.records.map((record) => [record.id, record]));
}

function getPlatformActivityItems() {
  return PLATFORM_ACTIVITY_IDS
    .map((id) => {
      const platform = platformById[id];
      if (!platform) return null;
      const activity = platformActivityById[id] || normalizePlatformActivityRecord({ id });
      const totalUsers = toFiniteNumber(PLATFORM_ACTIVITY_TOTAL_USERS[id] ?? activity.totalUsers, 0);
      const monthlyActive = toFiniteNumber(activity.monthlyActive, 0);
      return {
        ...platform,
        ...activity,
        totalUsers,
        usage: totalUsers > 0 ? (monthlyActive / totalUsers) * 100 : toFiniteNumber(activity.usage, 0),
      };
    })
    .filter(Boolean);
}

function formatInteger(value) {
  return Math.round(toFiniteNumber(value, 0)).toLocaleString();
}

function formatUsagePercent(value) {
  const numeric = Math.max(0, toFiniteNumber(value, 0));
  return `${Math.round(numeric)}%`;
}

async function loadSharedPlatformActivity() {
  if (!canUseSharedApi()) return;

  try {
    const response = await fetch(appApiUrl(PLATFORM_ACTIVITY_API_URL), { cache: "no-store" });
    if (!response.ok) throw new Error(`load platform activity failed: ${response.status}`);
    applyPlatformActivityData(await response.json());
  } catch (error) {
    console.warn("platform activity fallback", error);
  }
}

function toBudgetNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const text = String(value ?? "").replace(/,/g, "").trim();
  if (!text) return 0;
  const numeric = Number(text.replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(numeric)) return 0;
  return text.includes("万") ? numeric * 10000 : numeric;
}

function normalizeBudgetRecord(record = {}, index = 0) {
  const totalBudget = Math.max(0, toBudgetNumber(record.totalBudget));
  const usedBudget = Math.max(0, toBudgetNumber(record.usedBudget));
  const remainingBudget = record.remainingBudget === undefined || record.remainingBudget === null || record.remainingBudget === ""
    ? Math.max(0, totalBudget - usedBudget)
    : Math.max(0, toBudgetNumber(record.remainingBudget));
  return {
    id: record.id || `budget-${Date.now()}-${index}`,
    projectName: String(record.projectName || "未命名项目").trim(),
    budgetDept: String(record.budgetDept || "供应链运管部-运管").trim(),
    totalBudget,
    usedBudget,
    remainingBudget,
  };
}

function normalizeLedgerItem(item = {}, index = 0) {
  return {
    id: item.id || `ledger-${Date.now()}-${index}`,
    content: String(item.content || "新增降本事项").trim(),
    amount: Math.max(0, toBudgetNumber(item.amount)),
  };
}

function getFileTypeFromName(fileName = "") {
  const ext = String(fileName).split(".").pop().toLowerCase();
  const map = {
    pdf: "PDF",
    doc: "Word",
    docx: "Word",
    ppt: "PPT",
    pptx: "PPT",
    xls: "Excel",
    xlsx: "Excel",
    csv: "Excel",
    png: "PNG",
    jpg: "JPG",
    jpeg: "JPG",
  };
  return map[ext] || (ext ? ext.toUpperCase() : "其他");
}

function getDocTitleFromFileName(fileName = "") {
  return String(fileName || "未命名文书").replace(/\.[^.]+$/, "");
}

function getCurrentDateTime() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function updateFileNameTitle(fileName = "", title = "") {
  const original = String(fileName || "").trim();
  const cleanTitle = getDocTitleFromFileName(String(title || "").trim()) || getDocTitleFromFileName(original);
  const extension = original.match(/\.[^.]+$/)?.[0] || "";
  return extension ? `${cleanTitle}${extension}` : cleanTitle;
}

function normalizeDocRecord(record = {}, index = 0) {
  const category = docCategories.some((item) => item.id === record.docType)
    ? record.docType
    : docCategories[0].id;
  const fileName = String(record.fileName || record.title || "未命名文书").trim();
  const editedAt = String(record.editedAt || record.date || getCurrentDateTime()).trim();
  return {
    id: record.id || `doc-${Date.now()}-${index}`,
    title: String(record.title || getDocTitleFromFileName(fileName)).trim() || "未命名文书",
    docType: category,
    date: editedAt,
    editedAt,
    fileType: String(record.fileType || getFileTypeFromName(fileName)).trim(),
    fileName,
    fileMime: String(record.fileMime || "").trim(),
    fileSize: Number(record.fileSize || 0),
    fileData: String(record.fileData || ""),
    fileUrl: String(record.fileUrl || ""),
    pendingUploadId: String(record.pendingUploadId || ""),
  };
}

function loadBudgetRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(budgetStorageKey) || "null");
    if (Array.isArray(saved) && saved.length) return saved.map(normalizeBudgetRecord);
  } catch {
    // Use default prototype data when local data is missing or malformed.
  }
  return defaultBudgetRecords.map(normalizeBudgetRecord);
}

function loadBudgetLedger() {
  try {
    const saved = JSON.parse(localStorage.getItem(budgetLedgerStorageKey) || "null");
    if (Array.isArray(saved) && saved.length) return saved.map(normalizeLedgerItem);
  } catch {
    // Use default prototype data when local data is missing or malformed.
  }
  return defaultBudgetLedger.map(normalizeLedgerItem);
}

function hasLocalBudgetData() {
  try {
    return Boolean(localStorage.getItem(budgetStorageKey) || localStorage.getItem(budgetLedgerStorageKey));
  } catch {
    return false;
  }
}

function cacheBudgetData(records, ledger) {
  budgetRecords = records.map(normalizeBudgetRecord);
  budgetLedgerItems = ledger.map(normalizeLedgerItem);
  try {
    localStorage.setItem(budgetStorageKey, JSON.stringify(budgetRecords));
    localStorage.setItem(budgetLedgerStorageKey, JSON.stringify(budgetLedgerItems));
  } catch (error) {
    console.warn("budget local cache skipped", error);
  }
}

async function loadSharedBudgetData() {
  if (!canUseSharedApi()) {
    budgetRecords = loadBudgetRecords();
    budgetLedgerItems = loadBudgetLedger();
    return;
  }

  try {
    const response = await fetch(appApiUrl(BUDGET_API_URL), { cache: "no-store" });
    if (!response.ok) throw new Error(`load budget failed: ${response.status}`);
    const payload = await response.json();
    if (!payload.persisted && hasLocalBudgetData()) {
      budgetRecords = loadBudgetRecords();
      budgetLedgerItems = loadBudgetLedger();
      return;
    }
    const records = Array.isArray(payload.records) ? payload.records : defaultBudgetRecords;
    const ledger = Array.isArray(payload.ledger) ? payload.ledger : defaultBudgetLedger;
    cacheBudgetData(records, ledger);
  } catch (error) {
    console.warn("shared budget fallback", error);
    budgetRecords = loadBudgetRecords();
    budgetLedgerItems = loadBudgetLedger();
  }
}

function saveBudgetRecords(records) {
  budgetRecords = records.map(normalizeBudgetRecord);
  localStorage.setItem(budgetStorageKey, JSON.stringify(budgetRecords));
}

function saveBudgetLedger(items) {
  budgetLedgerItems = items.map(normalizeLedgerItem);
  localStorage.setItem(budgetLedgerStorageKey, JSON.stringify(budgetLedgerItems));
}

async function saveSharedBudgetData(records, ledger) {
  const normalizedRecords = records.map(normalizeBudgetRecord);
  const normalizedLedger = ledger.map(normalizeLedgerItem);
  if (!canUseSharedApi()) {
    saveBudgetRecords(normalizedRecords);
    saveBudgetLedger(normalizedLedger);
    return;
  }

  try {
    const response = await fetch(appApiUrl(BUDGET_API_URL), {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        records: normalizedRecords,
        ledger: normalizedLedger,
      }),
    });
    if (!response.ok) {
      let message = `save budget failed: ${response.status}`;
      try {
        message = (await response.json()).error || message;
      } catch {
        // Keep the status based error.
      }
      throw new Error(message);
    }
    const payload = await response.json();
    cacheBudgetData(
      Array.isArray(payload.records) ? payload.records : normalizedRecords,
      Array.isArray(payload.ledger) ? payload.ledger : normalizedLedger,
    );
  } catch (error) {
    console.warn("shared budget save fallback", error);
    saveBudgetRecords(normalizedRecords);
    saveBudgetLedger(normalizedLedger);
    alert("预算共享保存接口不可用，本次度支处修改只保存到了当前浏览器。请确认线上服务正在运行新版 server.js，并允许写入 data/budget-data.json。");
  }
}

function loadDocsRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(docsStorageKey) || "null");
    if (Array.isArray(saved) && saved.length) return saved.map(normalizeDocRecord);
  } catch {
    // Use default prototype data when local data is missing or malformed.
  }
  return defaultDocs.map(normalizeDocRecord);
}

function saveDocsRecords(records) {
  docsRecords = records.map(toPersistedDocRecord);
  localStorage.setItem(docsStorageKey, JSON.stringify(docsRecords));
}

function cacheDocsRecords(records) {
  docsRecords = records.map(toPersistedDocRecord);
  try {
    localStorage.setItem(docsStorageKey, JSON.stringify(docsRecords));
  } catch (error) {
    console.warn("docs local cache skipped", error);
  }
  return docsRecords;
}

function hasLocalDocsRecords() {
  try {
    return Boolean(localStorage.getItem(docsStorageKey));
  } catch {
    return false;
  }
}

function appApiUrl(path) {
  const pathname = window.location.pathname;
  if (pathname === "/") return path;
  if (pathname.endsWith("/index.html")) {
    const base = pathname.slice(0, -"index.html".length - 1);
    return `${base === "/" ? "" : base}${path}`;
  }
  return `${pathname.replace(/\/[^/]*$/, "")}${path}`;
}

function canUseSharedApi() {
  return window.location.protocol === "http:" || window.location.protocol === "https:";
}

function docsFromApiPayload(payload) {
  const records = Array.isArray(payload) ? payload : payload?.records;
  return Array.isArray(records) ? records.map(normalizeDocRecord) : loadDocsRecords();
}

function toPersistedDocRecord(record = {}, index = 0) {
  const normalized = normalizeDocRecord(record, index);
  if (normalized.fileUrl.startsWith("blob:")) normalized.fileUrl = "";
  delete normalized.pendingUploadId;
  return normalized;
}

async function uploadPendingDocFile(record) {
  const pending = docsPendingUploadFiles.get(record.pendingUploadId);
  if (!pending?.file) throw new Error("pending doc file missing");

  const uploadUrl = appApiUrl(`/api/docs/file?fileName=${encodeURIComponent(record.fileName || pending.file.name)}`);
  let response;
  try {
    response = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        "content-type": pending.file.type || record.fileMime || "application/octet-stream",
      },
      body: pending.file,
    });
  } catch (error) {
    throw new Error(`文件上传接口不可用：${error?.message || "网络请求失败"}。请确认线上已部署新版 server.js，并检查代理上传限制。`);
  }

  if (!response.ok) {
    let message = `upload file failed: ${response.status}`;
    try {
      const payload = await response.json();
        if (payload?.error) message = payload.error;
      } catch {
        // Keep the status-based message when the server did not return JSON.
      }
    if (response.status === 404 || response.status === 405) {
      message = `文件上传接口 ${uploadUrl} 不可用，当前线上服务可能还不是新版 server.js`;
    }
    throw new Error(message);
  }

  const payload = await response.json();
  return normalizeDocRecord({
    ...record,
    fileData: payload.fileData || "",
    fileUrl: payload.fileUrl || record.fileUrl,
    fileMime: payload.fileMime || record.fileMime,
    fileSize: payload.fileSize || record.fileSize,
    pendingUploadId: "",
  });
}

async function resolveDocsPendingUploads(records) {
  const resolved = [];
  for (const record of records) {
    if (!record?.pendingUploadId) {
      resolved.push(record);
      continue;
    }

    if (canUseSharedApi()) {
      resolved.push(await uploadPendingDocFile(record));
      continue;
    }

    const pending = docsPendingUploadFiles.get(record.pendingUploadId);
    if (!pending?.file) throw new Error("pending doc file missing");
    resolved.push(normalizeDocRecord({
      ...record,
      fileData: await fileToDataUrl(pending.file),
      fileUrl: "",
      pendingUploadId: "",
    }));
  }
  return resolved;
}

async function loadSharedDocsRecords() {
  if (!canUseSharedApi()) return loadDocsRecords();

  try {
    const response = await fetch(appApiUrl("/api/docs"), { cache: "no-store" });
    if (!response.ok) throw new Error(`load docs failed: ${response.status}`);
    const payload = await response.json();
    if (!payload.persisted && hasLocalDocsRecords()) {
      return loadDocsRecords();
    }
    const records = docsFromApiPayload(payload);
    if (payload.persisted) cacheDocsRecords(records);
    return records;
  } catch (error) {
    console.warn("shared docs fallback", error);
    return loadDocsRecords();
  }
}

async function saveSharedDocsRecords(records) {
  try {
    const normalizedRecords = (await resolveDocsPendingUploads(records)).map(toPersistedDocRecord);
    if (!canUseSharedApi()) {
      saveDocsRecords(normalizedRecords);
      return docsRecords;
    }

    const response = await fetch(appApiUrl("/api/docs"), {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ records: normalizedRecords }),
    });
    if (!response.ok) {
      let message = `save docs failed: ${response.status}`;
      try {
        const payload = await response.json();
        if (payload?.error) message = payload.error;
      } catch {
        // Keep the status-based message when the server did not return JSON.
      }
      throw new Error(message);
    }
    const savedRecords = docsFromApiPayload(await response.json());
    cacheDocsRecords(savedRecords);
    return docsRecords;
  } catch (error) {
    console.warn("shared docs save fallback", error);
    const message = String(error?.message || "");
    if (message.includes("too large") || message.includes("413")) {
      alert(`本次上传文件过大，未能同步到共享数据。上传限制：${getDocsUploadLimitText()}。如确需更大单文件，请在线上容器调大 MAX_DOC_FILE_MB。`);
      throw error;
    }
    if (message.includes("文件上传接口") || message.includes("/api/docs/file")) {
      alert(`${message}。请确认线上服务正在运行新版 server.js，昭文馆文件会以内嵌 data URL 写入 data/docs-data.json。`);
      throw error;
    }
    try {
      saveDocsRecords(records.map(toPersistedDocRecord));
      alert("共享保存接口不可用，本次昭文馆修改只保存到了当前浏览器。请确认线上镜像已使用新版 Dockerfile，并允许写入 data/docs-data.json。");
      return docsRecords;
    } catch (localError) {
      console.warn("docs local fallback failed", localError);
      throw new Error("local docs cache quota exceeded");
    }
  }
}

function getBudgetWorkingRecords() {
  return budgetEditMode && Array.isArray(budgetDraftRecords) ? budgetDraftRecords : budgetRecords;
}

function getLedgerWorkingItems() {
  return budgetEditMode && Array.isArray(budgetDraftLedgerItems) ? budgetDraftLedgerItems : budgetLedgerItems;
}

function getDocsWorkingRecords() {
  return docsEditMode && Array.isArray(docsDraftRecords) ? docsDraftRecords : docsRecords;
}

function getDocsDisplayRecords() {
  if (!docsEditMode || !Array.isArray(docsDraftRecords)) return docsRecords;
  const draftById = new Map(docsDraftRecords.map((item) => [item.id, item]));
  const deletedSavedRecords = docsRecords.filter((item) => !draftById.has(item.id));
  return [...docsDraftRecords, ...deletedSavedRecords];
}

function getDocCategory() {
  return docCategories.find((item) => item.id === selectedDocCategory) || docCategories[0];
}

function getFilteredDocs(records = getDocsDisplayRecords()) {
  const keyword = docsSearchKeyword.trim().toLowerCase();
  return records
    .filter((item) => item.docType === getDocCategory().id)
    .filter((item) => {
      if (!keyword) return true;
      return [item.title, item.fileName, item.fileType, item.editedAt, getDocCategory().name]
        .some((value) => String(value || "").toLowerCase().includes(keyword));
    })
    .sort((a, b) => String(b.editedAt || b.date).localeCompare(String(a.editedAt || a.date)));
}

function getDocCategoryCount(categoryId) {
  return getDocsDisplayRecords().filter((item) => item.docType === categoryId).length;
}

function getBudgetScope() {
  return budgetScopes.find((scope) => scope.id === selectedBudgetScope) || budgetScopes[0];
}

function getScopedBudgetRecords() {
  const scope = getBudgetScope();
  return getBudgetWorkingRecords().filter((record) => scope.departments.includes(record.budgetDept));
}

function getSortedBudgetRecords() {
  return getScopedBudgetRecords()
    .map((record) => ({
      ...record,
      usageRatio: record.totalBudget > 0 ? record.usedBudget / record.totalBudget : 0,
    }))
    .sort((a, b) => b.usageRatio - a.usageRatio || b.usedBudget - a.usedBudget);
}

function getBudgetSummary(records = getScopedBudgetRecords()) {
  const totalBudget = records.reduce((sum, item) => sum + item.totalBudget, 0);
  const usedBudget = records.reduce((sum, item) => sum + item.usedBudget, 0);
  const remainingBudget = records.reduce((sum, item) => sum + item.remainingBudget, 0);
  return {
    totalBudget,
    usedBudget,
    remainingBudget,
    usageRatio: totalBudget > 0 ? usedBudget / totalBudget : 0,
  };
}

function formatWan(value, digits = 1) {
  const amount = toBudgetNumber(value) / 10000;
  const formatted = amount.toLocaleString("zh-CN", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : digits,
    maximumFractionDigits: digits,
  });
  return `${formatted}万`;
}

function formatPercent(value) {
  return `${Math.round((Number.isFinite(value) ? value : 0) * 100)}%`;
}

function paginateItems(items, page, size = budgetPageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  return {
    currentPage,
    totalPages,
    items: items.slice((currentPage - 1) * size, currentPage * size),
  };
}

function renderPager(kind, currentPage, totalPages) {
  if (totalPages <= 1) return "";
  const prev = Math.max(1, currentPage - 1);
  const next = Math.min(totalPages, currentPage + 1);
  return `
    <div class="budget-pager">
      <button type="button" ${currentPage === 1 ? "disabled" : ""} onclick="setBudgetPage('${kind}', ${prev})">上一页</button>
      <span>${currentPage} / ${totalPages}</span>
      <button type="button" ${currentPage === totalPages ? "disabled" : ""} onclick="setBudgetPage('${kind}', ${next})">下一页</button>
    </div>
  `;
}

function normalizeAcademyMember(member, fallback = defaultAcademyMembers[0]) {
  const source = member || fallback;
  return {
    name: source.name || fallback.name,
    role: source.role || fallback.role,
    desc: source.desc || fallback.desc,
    phone: source.phone || fallback.phone || "",
    color: source.color || fallback.color,
    avatar: source.avatar || "",
  };
}

function getAcademyMembers(groupId) {
  const sharedMembers = academyMembersByGroup[groupId];
  if (Array.isArray(sharedMembers) && sharedMembers.length) {
    return sharedMembers.map((member, index) => normalizeAcademyMember(member, defaultAcademyMembers[index] || defaultAcademyMembers[0]));
  }
  return defaultAcademyMembers.map((member) => ({ ...member }));
}

function loadLocalAcademyMembers(groupId) {
  try {
    const saved = JSON.parse(localStorage.getItem(academyKey(groupId)) || "null");
    if (Array.isArray(saved) && saved.length) {
      return saved.map((member, index) => normalizeAcademyMember(member, defaultAcademyMembers[index] || defaultAcademyMembers[0]));
    }
  } catch {
    // Ignore malformed local data and fall back to the prototype defaults.
  }
  return defaultAcademyMembers.map((member) => ({ ...member }));
}

function cacheAcademyMembers(groupId, members) {
  const normalizedMembers = members.map((member, index) => normalizeAcademyMember(member, defaultAcademyMembers[index] || defaultAcademyMembers[0]));
  academyMembersByGroup[groupId] = normalizedMembers;
  try {
    localStorage.setItem(academyKey(groupId), JSON.stringify(normalizedMembers));
  } catch (error) {
    console.warn("academy local cache skipped", error);
  }
  return normalizedMembers;
}

async function loadSharedAcademyMembers() {
  academyMembersByGroup = {};
  if (!canUseSharedApi()) {
    groups.forEach((group) => {
      academyMembersByGroup[group.id] = loadLocalAcademyMembers(group.id);
    });
    return;
  }

  try {
    const response = await fetch(appApiUrl(ACADEMY_API_URL), { cache: "no-store" });
    if (!response.ok) throw new Error(`load academy members failed: ${response.status}`);
    const payload = await response.json();
    groups.forEach((group) => {
      if (!payload.persisted && hasLocalAcademyMembers(group.id)) {
        academyMembersByGroup[group.id] = loadLocalAcademyMembers(group.id);
        return;
      }
      const members = payload.groups && Array.isArray(payload.groups[group.id])
        ? payload.groups[group.id]
        : (Array.isArray(payload.defaultMembers) ? payload.defaultMembers : defaultAcademyMembers);
      cacheAcademyMembers(group.id, members);
    });
  } catch (error) {
    console.warn("shared academy fallback", error);
    groups.forEach((group) => {
      academyMembersByGroup[group.id] = loadLocalAcademyMembers(group.id);
    });
  }
}

async function saveAcademyMembers(groupId, members) {
  const normalizedMembers = cacheAcademyMembers(groupId, members);
  if (!canUseSharedApi()) return;

  try {
    const response = await fetch(appApiUrl(`${ACADEMY_API_URL}?group=${encodeURIComponent(groupId)}`), {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ members: normalizedMembers }),
    });
    if (!response.ok) {
      let message = `save academy members failed: ${response.status}`;
      try {
        message = (await response.json()).error || message;
      } catch {
        // Keep the status based error.
      }
      throw new Error(message);
    }
    const payload = await response.json();
    if (Array.isArray(payload.members)) cacheAcademyMembers(groupId, payload.members);
  } catch (error) {
    console.warn("shared academy save fallback", error);
    alert("翰林院共享保存接口不可用，本次成员修改只保存到了当前浏览器。请确认线上服务正在运行新版 server.js，并允许写入 data/academy-members-data.json。");
  }
}

function getAcademyWorkingMembers(groupId) {
  if (academyEditMode && academyDraftGroupId === groupId && academyDraftMembers) return academyDraftMembers;
  return getAcademyMembers(groupId);
}

function ensureAcademyDraft(groupId) {
  if (academyEditMode && academyDraftGroupId === groupId && academyDraftMembers) return;
  academyEditMode = true;
  academyDraftGroupId = groupId;
  academyDraftMembers = getAcademyMembers(groupId).map((member) => normalizeAcademyMember(member));
}

function clearAcademyDraft() {
  academyEditMode = false;
  academyDraftGroupId = null;
  academyDraftMembers = null;
  academyDraggingIndex = null;
  academyPointerDragState = null;
}

function renderAcademyAvatar(member) {
  const avatar = member.avatar || "";
  const isImage = /^(data:image\/|https?:\/\/|\.\/|\/)/i.test(avatar);
  if (isImage) return `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(member.name)}头像" />`;
  return escapeHtml(avatar || member.name.slice(0, 1));
}

function trackerUrl(group) {
  const department = trackerDepartmentByGroup[group.id] || "risk";
  return `./integrations/project-tracker.html?department=${encodeURIComponent(department)}&groupName=${encodeURIComponent(group.name)}`;
}

function seedProjectTrackerDepartment(department) {
  const data = window.PROJECT_TRACKER_INITIAL_DATA || {};
  const projects = data.departments?.[department];
  const version = data.departmentVersions?.[department] || data.updatedAt || "";
  if (!Array.isArray(projects) || !projects.length || !version) return;

  const prefix = "virtual-office-project-tracker";
  const versionKey = `${prefix}:seed-version:${department}`;
  const projectKey = `${prefix}:projects:${department}`;

  try {
    if (localStorage.getItem(versionKey) === version) return;
    localStorage.setItem(projectKey, JSON.stringify(projects));
    localStorage.setItem(versionKey, version);
  } catch (error) {
    console.warn("project tracker seed fallback", error);
  }
}

function getState() {
  const hash = decodeURIComponent(window.location.hash || "#floor/air").replace(/^#/, "");
  const parts = hash.split("/");
  if (parts[0] === "home") {
    return { view: "floor", group: groups[0] };
  }
  if (parts[0] === "floor") {
    return { view: "floor", group: groupById[parts[1]] || groups[0] };
  }
  if (parts[0] === "room") {
    return {
      view: "room",
      group: groupById[parts[1]] || groups[0],
      office: officeById[parts[2]] || offices[0],
    };
  }
  return { view: "floor", group: groups[0] };
}

function go(hash) {
  window.location.hash = hash === "home" ? `floor/${groups[0].id}` : hash;
}

function renderTopOfficeNav(group, office) {
  const currentName = office ? office.name : "楼层总览";
  return `
    <div class="office-dropdown" id="officeDropdown">
      <button class="office-dropdown-trigger" type="button" onclick="toggleOfficeDropdown(event)" aria-label="切换办公室">
        <span>当前办公室</span>
        <strong>${currentName}</strong>
        <i></i>
      </button>
      <div class="office-dropdown-menu" role="menu">
        <button class="${office ? "" : "active"}" type="button" onclick="go('floor/${group.id}')">
          <span>楼层总览</span><small>${group.floor}</small>
        </button>
        ${floorOffices
          .map(
            (item) => `
              <button class="${office && item.id === office.id ? "active" : ""}" type="button" onclick="go('room/${group.id}/${item.id}')">
                <span>${item.name}</span><small>${item.short}</small>
              </button>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function shell(content) {
  const state = getState();
  const groupLabel = state.group ? `${state.group.name} ${state.group.floor}` : brandConfig.defaultSpaceName;
  const showRoomNav = state.view === "room" && state.group && state.office;
  return `
    <main class="app-shell">
      <header class="topbar">
        <button class="brand" onclick="go('home')" aria-label="返回默认楼层">
          <span class="brand-mark">${escapeHtml(brandConfig.mark)}</span>
          <span>
            <p class="brand-title">${escapeHtml(brandConfig.title)}</p>
            <p class="brand-sub">${escapeHtml(brandConfig.subtitle)}</p>
          </span>
        </button>
        <div class="top-actions ${showRoomNav ? "room-top-actions" : ""}">
          <span class="status-pill">当前空间：${groupLabel}</span>
          ${showRoomNav ? renderTopOfficeNav(state.group, state.office) : `<span class="status-pill">${escapeHtml(brandConfig.valuePill)}</span>`}
          ${state.view === "room" ? `<button class="ghost-button" onclick="go('floor/${state.group.id}')">返回楼层</button>` : ""}
        </div>
      </header>
      ${content}
      ${renderAiAssistant()}
    </main>
  `;
}

function renderAiAssistant() {
  const messages = aiAssistantConfig.messages.length
    ? aiAssistantConfig.messages
    : [
        { role: "ai", text: "可以问我项目进度、预算使用、平台日活和会议纪要。" },
        { role: "user", text: "本周有哪些风险需要优先处理？" },
        { role: "ai", text: "建议优先查看项目看板中的高优先级事项，并同步度支处预算阈值预警。" },
      ];
  return `
    <button class="ai-fab" id="aiFab" aria-label="打开智多星 AI 助手" onpointerdown="startAiDrag(event)" onclick="openAiModal()">
      <span class="bot-head"><i></i></span>
      <span class="bot-glow"></span>
    </button>
    <div class="ai-modal" id="aiModal" aria-hidden="true">
      <div class="ai-dialog">
        <div class="ai-dialog-head">
          <div>
            <strong>${escapeHtml(aiAssistantConfig.title)}</strong>
            <span>${escapeHtml(aiAssistantConfig.subtitle)}</span>
          </div>
          <button class="icon-button" onclick="closeAiModal()" aria-label="关闭">×</button>
        </div>
        <div class="ai-dialog-body">
          ${messages.map((message) => `<div class="message ${message.role === "user" ? "user" : "ai"}">${escapeHtml(message.text)}</div>`).join("")}
        </div>
        <div class="ai-dialog-input">
          <input value="${escapeHtml(aiAssistantConfig.placeholder)}" aria-label="AI 提问" />
          <button class="solid-button gold">提问</button>
        </div>
      </div>
    </div>
  `;
}

function renderIsoRooms(group) {
  return floorOffices
    .map(
      (room) => `
        <button class="blueprint-room blueprint-${room.id}" style="--room-color: ${room.color}" onclick="go('room/${group.id}/${room.id}')" aria-label="进入${room.name}">
          <span class="blueprint-room-kicker">${room.short}</span>
          <strong>${room.name}</strong>
          <span>${room.desc}</span>
          <i></i>
        </button>
      `
    )
    .join("");
}

function renderGroupNav(group) {
  return groups
    .map(
      (item) => `
        <button class="${item.id === group.id ? "active" : ""}" onclick="go('floor/${item.id}')">
          <span>${item.name}</span>
          <strong>${item.floor}</strong>
        </button>
      `
    )
    .join("");
}

function renderOfficeNav(group, office) {
  return `
    <nav class="office-nav" aria-label="办公室导航">
      <button onclick="go('floor/${group.id}')">楼层总览</button>
      ${floorOffices
        .map(
          (item) => `
            <button class="${office && item.id === office.id ? "active" : ""}" onclick="go('room/${group.id}/${item.id}')">${item.name}</button>
          `
        )
        .join("")}
    </nav>
  `;
}

function renderPlatformPortal() {
  return `
    <section class="portal-rail-panel">
      <div class="panel-title">
        <h3>传送门</h3>
        <span>常用系统入口</span>
      </div>
      <div class="platform-entry-list">
        ${platforms
          .map(
            (platform) => `
              <a class="platform-entry platform-entry-${platform.id}" href="${platform.url}" target="_blank" rel="noopener noreferrer" style="--platform-color:${platform.color}">
                <span class="platform-logo"><img src="${versionedAsset(platform.icon)}" alt="${platform.name}" /></span>
                <span>
                  <strong>${platform.name}</strong>
                  <small>点击进入系统</small>
                </span>
              </a>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderPlatformActive() {
  const activityItems = getPlatformActivityItems();
  const active = activityItems.find((item) => item.id === selectedPlatformId) || activityItems[0] || platforms[0];
  const usage = Math.max(0, Math.min(100, toFiniteNumber(active.usage, 0)));
  return `
    <section class="portal-rail-panel platform-active-panel">
      <div class="panel-title">
        <h3>平台活跃度统计</h3>
        <span>查看平台使用率</span>
      </div>
      <div class="platform-active-layout">
        <div class="platform-picker">
          ${activityItems
            .map(
              (platform) => `
                <button class="${platform.id === active.id ? "active" : ""}" onclick="selectPlatform('${platform.id}')" style="--platform-color:${platform.color}">
                  ${platform.name}
                </button>
              `
            )
            .join("")}
        </div>
        <div class="liquid-gauge" style="--platform-color:${active.color}; --usage:${usage}%">
          <div class="liquid-fill"></div>
          <div class="liquid-value">
            <strong>${formatUsagePercent(usage)}</strong>
            <span>${active.name}</span>
          </div>
        </div>
      </div>
      <div class="usage-metrics">
        <div>
          <strong>${formatInteger(active.dailyActive)}</strong>
          <span>日活数</span>
        </div>
        <div>
          <strong>${formatInteger(active.monthlyActive)}</strong>
          <span>月活数</span>
        </div>
        <div>
          <strong>${formatInteger(active.usageCount)}</strong>
          <span>使用次数</span>
        </div>
        <div>
          <strong>${formatInteger(active.totalUsers)}</strong>
          <span>总用户数</span>
        </div>
      </div>
    </section>
  `;
}

function renderFloor() {
  const { group } = getState();
  return shell(`
    <section class="page section">
      <div class="section-header">
        <div class="section-title">
          <span class="eyebrow">${group.floor} · ${group.name}</span>
          <h1>进入${group.name}的运营楼层</h1>
          <p>${group.focus}。楼层采用玻璃蓝图导航，把七个业务场景整合在同一个运营空间里。</p>
        </div>
        ${renderOfficeNav(group)}
      </div>

      <div class="floor-shell floor-shell-compact">
        <aside class="side-nav">
          ${renderGroupNav(group)}
        </aside>
        <div class="floor-stage-wrap">
          <div class="blueprint-board">
            <div class="blueprint-badge">空间蓝图 · 28F</div>
            <div class="blueprint-grid-plane"></div>
            <div class="blueprint-halo"></div>
            <div class="blueprint-layout">
              ${renderIsoRooms(group)}
            </div>
            <div class="blueprint-floor-title">
              <div>
                <strong>${group.name} · ${group.floor}</strong>
                <span>统一运营空间导航</span>
              </div>
            </div>
          </div>
          <aside class="platform-rail">
            ${renderPlatformPortal()}
            ${renderPlatformActive()}
          </aside>
        </div>
      </div>
    </section>
  `);
}

function kpiTiles(items) {
  return `
    <div class="kpi-row" style="--kpi-count: ${Math.max(1, items.length)}">
      ${items
        .map(
          (item) => `
            <div class="kpi-tile" style="--tile-color: ${item.color}">
              <strong>${item.value}</strong>
              <span>${item.label}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderDashboard(group) {
  return `
    <section class="office-widget-host">
      <div id="projectTrackerHost" class="office-widget-shell" aria-label="${group.name}项目跟踪表"></div>
    </section>
  `;
}

function renderBudgetUsagePanel(group) {
  const scope = getBudgetScope();
  const summary = getBudgetSummary();
  const sortedRecords = getSortedBudgetRecords();
  const page = paginateItems(sortedRecords, budgetUsagePage);
  budgetUsagePage = page.currentPage;
  const usedPercent = Math.min(100, Math.max(0, summary.usageRatio * 100));
  return `
    <section class="office-panel budget-usage-panel">
      <div class="panel-title budget-panel-title">
        <div>
          <h2>预算使用情况</h2>
          <span>${group.name} · ${scope.name}</span>
        </div>
        ${
          budgetEditMode
            ? `<div class="budget-panel-actions">
                <label class="budget-action-button">
                  编辑/上传Excel
                  <input type="file" accept=".xlsx,.xls,.csv" onchange="handleBudgetExcelUpload(event)" hidden />
                </label>
                <button type="button" class="budget-action-button ghost" onclick="exportBudgetRecords()">导出Excel</button>
              </div>`
            : ""
        }
      </div>
      <div class="budget-scope-tabs" aria-label="预算部门切换">
        ${budgetScopes
          .map(
            (item) => `
              <button type="button" class="${item.id === selectedBudgetScope ? "active" : ""}" onclick="selectBudgetScope('${item.id}')">${item.name}</button>
            `
          )
          .join("")}
      </div>
      <div class="budget-usage-layout">
        <div class="budget-donut-wrap">
          <div class="budget-donut" style="--used-value: ${usedPercent}%">
            <div>
              <strong>${formatPercent(summary.usageRatio)}</strong>
              <span>已占用</span>
            </div>
          </div>
          <div class="budget-donut-legend">
            <span><i class="total"></i>预算总额 <b>${formatWan(summary.totalBudget)}</b></span>
            <span><i class="used"></i>项目占用 <b>${formatWan(summary.usedBudget)}</b></span>
            <span><i class="remain"></i>剩余预算 <b>${formatWan(summary.remainingBudget)}</b></span>
          </div>
        </div>
        <div class="budget-project-list">
          ${
            page.items.length
              ? page.items
                  .map(
                    (item) => `
                      <article class="budget-project-row">
                        <div>
                          <strong title="${escapeHtml(item.projectName)}">${escapeHtml(item.projectName)}</strong>
                          <span>${escapeHtml(item.budgetDept)} · 总额 ${formatWan(item.totalBudget)} · 剩余 ${formatWan(item.remainingBudget)}</span>
                        </div>
                        <b>${formatPercent(item.usageRatio)}</b>
                        <div class="bar"><i style="--value: ${Math.min(100, item.usageRatio * 100)}%; --bar-color: #24866f"></i></div>
                      </article>
                    `
                  )
                  .join("")
              : `<div class="empty-note">暂无预算数据，请在编辑模式上传预算总表。</div>`
          }
          ${renderPager("usage", page.currentPage, page.totalPages)}
        </div>
      </div>
    </section>
  `;
}

function renderBudgetLedgerPanel() {
  const sortedLedger = getLedgerWorkingItems().slice().sort((a, b) => b.amount - a.amount);
  const page = paginateItems(sortedLedger, budgetLedgerPage);
  budgetLedgerPage = page.currentPage;
  return `
    <aside class="office-panel budget-ledger-panel">
      <div class="panel-title budget-panel-title">
        <div>
          <h2>降本台账</h2>
          <span>${budgetLedgerEditing ? "编辑中" : "按金额排序"}</span>
        </div>
        ${
          budgetEditMode
            ? `<div class="budget-panel-actions">
                <button type="button" class="budget-action-button" onclick="toggleBudgetLedgerEdit()">${budgetLedgerEditing ? "收起编辑" : "编辑"}</button>
                ${budgetLedgerEditing ? `<button type="button" class="budget-action-button" onclick="addBudgetLedgerItem()">新增</button>` : ""}
                <button type="button" class="budget-action-button ghost" onclick="exportBudgetLedger()">导出Excel</button>
              </div>`
            : ""
        }
      </div>
      <div class="budget-ledger">
        ${
          page.items.length
            ? page.items
                .map((item) =>
                  budgetLedgerEditing
                    ? `<div class="ledger-row ledger-edit-row">
                        <input value="${escapeHtml(item.content)}" aria-label="降本内容" onchange="updateBudgetLedgerItem('${item.id}', 'content', this.value)" />
                        <label><span>金额/万</span><input type="number" min="0" step="0.1" value="${(item.amount / 10000).toFixed(1)}" onchange="updateBudgetLedgerItem('${item.id}', 'amountWan', this.value)" /></label>
                        <button type="button" onclick="deleteBudgetLedgerItem('${item.id}')">删除</button>
                      </div>`
                    : `<div class="ledger-row">
                        <span>${escapeHtml(item.content)}</span>
                        <strong>+${formatWan(item.amount)}</strong>
                      </div>`
                )
                .join("")
            : `<div class="empty-note">暂无降本台账，请在编辑模式新增。</div>`
        }
        ${renderPager("ledger", page.currentPage, page.totalPages)}
      </div>
    </aside>
  `;
}

function renderBudget(group) {
  const scopedRecords = getScopedBudgetRecords();
  const summary = getBudgetSummary(scopedRecords);
  const ledgerItems = getLedgerWorkingItems();
  const savingTotal = ledgerItems.reduce((sum, item) => sum + item.amount, 0);
  return `
    ${kpiTiles([
      { value: formatPercent(summary.usageRatio), label: "年度预算使用率", color: "#24866f" },
      { value: formatWan(savingTotal), label: "累计降本效果", color: "#bd8c37" },
      { value: String(ledgerItems.length), label: "降本措施", color: "#126d9b" },
    ])}
    <div class="office-grid budget-workbench">
      ${renderBudgetUsagePanel(group)}
      ${renderBudgetLedgerPanel()}
    </div>
  `;
}

function renderHonor() {
  return `
    <section class="office-widget-host">
      <div id="honorRoomHost" class="office-widget-shell" aria-label="荣誉室"></div>
    </section>
  `;
}

function renderDocsPager(currentPage, totalPages) {
  if (totalPages <= 1) return "";
  const prev = Math.max(1, currentPage - 1);
  const next = Math.min(totalPages, currentPage + 1);
  return `
    <div class="docs-pager">
      <button type="button" ${currentPage === 1 ? "disabled" : ""} onclick="setDocsPage(${prev})">上一页</button>
      <span>${currentPage} / ${totalPages}</span>
      <button type="button" ${currentPage === totalPages ? "disabled" : ""} onclick="setDocsPage(${next})">下一页</button>
    </div>
  `;
}

function getDocRecordFingerprint(record) {
  if (!record) return "";
  return JSON.stringify({
    title: record.title,
    docType: record.docType,
    editedAt: record.editedAt || record.date,
    fileType: record.fileType,
    fileName: record.fileName,
    fileMime: record.fileMime,
    fileSize: record.fileSize,
    fileData: record.fileData,
  });
}

function getDocsDraftRecord(id) {
  if (!docsEditMode || !Array.isArray(docsDraftRecords)) return null;
  return docsDraftRecords.find((item) => item.id === id) || null;
}

function getDocDraftState(record) {
  if (!docsEditMode || !Array.isArray(docsDraftRecords)) return "none";
  const saved = docsRecords.find((item) => item.id === record.id);
  const draft = getDocsDraftRecord(record.id);
  if (!saved && draft) return "added";
  if (saved && !draft) return "deleted";
  if (!saved || !draft) return "none";
  return getDocRecordFingerprint(saved) === getDocRecordFingerprint(draft) ? "none" : "updated";
}

function getDocsDraftChangeCount() {
  if (!docsEditMode || !Array.isArray(docsDraftRecords)) return 0;
  const savedById = new Map(docsRecords.map((item) => [item.id, item]));
  const draftById = new Map(docsDraftRecords.map((item) => [item.id, item]));
  let count = 0;

  draftById.forEach((draft, id) => {
    const saved = savedById.get(id);
    if (!saved || getDocRecordFingerprint(saved) !== getDocRecordFingerprint(draft)) count += 1;
  });

  savedById.forEach((_, id) => {
    if (!draftById.has(id)) count += 1;
  });

  return count;
}

function renderDocDraftBadge(record) {
  const state = getDocDraftState(record);
  if (state === "added") return `<span class="doc-pending-badge">待新增</span>`;
  if (state === "deleted") return `<span class="doc-pending-badge danger">待删除</span>`;
  if (state === "updated") return `<span class="doc-pending-badge">待更新</span>`;
  return "";
}

function renderDocRowActions(item) {
  const draftState = getDocDraftState(item);
  const editActions = docsEditMode
    ? draftState === "deleted"
      ? `<button class="doc-edit-button ghost" type="button" onclick="restoreDocDraftRecord('${item.id}')">撤销</button>`
      : `<button class="doc-edit-button" type="button" onclick="openDocEditor('${item.id}')">编辑</button>
         <button class="doc-delete-button" type="button" onclick="deleteDocRecord('${item.id}')">删除</button>`
    : "";

  return `
    <div class="doc-row-actions">
      <button class="doc-download-button" type="button" onclick="downloadDocRecord('${item.id}')">下载</button>
      ${editActions}
      ${renderDocDraftBadge(item)}
    </div>
  `;
}

function renderDocs() {
  const category = getDocCategory();
  const filteredDocs = getFilteredDocs();
  const page = paginateItems(filteredDocs, docsPage, docsPageSize);
  const categoryOptions = docCategories
    .map((item) => `<option value="${item.id}" ${item.id === category.id ? "selected" : ""}>${item.name}</option>`)
    .join("");
  docsPage = page.currentPage;
  return `
    <div class="doc-layout">
      <aside class="office-panel">
        <div class="panel-title">
          <h2>文书书架</h2>
        </div>
        <div class="shelf">
          ${docCategories
            .map(
              (item, index) => `
                <button type="button" class="${item.id === category.id ? "active" : ""}" onclick="selectDocCategory('${item.id}')">
                  <strong>${String(index + 1).padStart(2, "0")}</strong><span>${item.name}</span><em>${getDocCategoryCount(item.id)}</em>
                </button>
              `
            )
            .join("")}
        </div>
        <p class="shelf-tip">点击书架可以筛选对应类型文书</p>
      </aside>
      <section class="office-panel">
        <div class="panel-title docs-panel-title">
          <div>
            <h2>昭文馆档案库</h2>
            <span>当前书架：${category.name}${docsEditMode ? ` · ${docsSaving ? "正在保存" : `${getDocsDraftChangeCount()} 项变更待完成`}` : ""}</span>
          </div>
          ${
            docsEditMode
              ? `<div class="docs-upload-tools">
                  <button class="docs-upload-button" type="button" onclick="openDocsUpload()">上传新文件</button>
                </div>`
              : ""
          }
        </div>
        <div class="search-row">
          <input id="docsSearchInput" value="${escapeHtml(docsSearchKeyword)}" aria-label="搜索文档" placeholder="搜索文档名称、文件名或文件类型" onkeydown="if(event.key === 'Enter') searchDocs()" />
          <button class="solid-button" type="button" onclick="searchDocs()">检索</button>
        </div>
        <table class="doc-table">
          <thead>
            <tr>
              <th>文档名称</th>
              <th>类型</th>
              <th>编辑时间</th>
              <th>文件类型</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${
              page.items.length
                ? page.items
                    .map(
                      (item) => `
                        <tr>
                          <td>
                            <button class="doc-preview-link" type="button" onclick="openDocPreview('${item.id}')">
                              <strong>${escapeHtml(item.title)}</strong>
                              <span>${escapeHtml(item.fileName)}</span>
                            </button>
                          </td>
                          <td>${escapeHtml(docCategories.find((docType) => docType.id === item.docType)?.name || category.name)}</td>
                          <td>${escapeHtml(item.editedAt || item.date)}</td>
                          <td><span class="file-type-badge">${escapeHtml(item.fileType)}</span></td>
                          <td>${renderDocRowActions(item)}</td>
                        </tr>
                      `
                    )
                    .join("")
                : `<tr><td colspan="5" class="doc-empty">暂无${category.name}文书</td></tr>`
            }
          </tbody>
        </table>
        ${renderDocsPager(page.currentPage, page.totalPages)}
      </section>
    </div>
    <div class="docs-modal" id="docsModal" aria-hidden="true">
      <form class="docs-dialog" id="docsForm" onsubmit="saveDocEditor(event)">
        <div class="docs-dialog-head">
          <h2>编辑文书信息</h2>
          <button class="icon-button" type="button" onclick="closeDocEditor()" aria-label="关闭">×</button>
        </div>
        <input type="hidden" id="docsEditId" />
        <div class="docs-form-grid">
          <label>文件名称<input id="docsEditTitle" maxlength="80" required /></label>
          <label>文书类型<select id="docsEditType">${docCategories.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></label>
          <p id="docsEditMeta" class="docs-edit-meta"></p>
        </div>
        <div class="docs-dialog-actions">
          <button type="button" class="ghost-button" onclick="closeDocEditor()">取消</button>
          <button type="submit" class="solid-button">暂存修改</button>
        </div>
      </form>
    </div>
    <div class="docs-modal" id="docsUploadModal" aria-hidden="true">
      <form class="docs-dialog docs-upload-dialog" id="docsUploadForm" onsubmit="saveDocsUpload(event)">
        <div class="docs-dialog-head">
          <h2>上传新文件</h2>
          <button class="icon-button" type="button" onclick="closeDocsUpload()" aria-label="关闭">×</button>
        </div>
        <div class="docs-form-grid">
          <label>上传类型<select id="docsUploadType">${categoryOptions}</select></label>
          <label class="docs-file-picker">
            <span>选择文件</span>
            <strong>点击上传 PDF、Word、PPT、Excel、图片</strong>
            <small>${escapeHtml(getDocsUploadLimitText())}</small>
            <input type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.png,.jpg,.jpeg" onchange="prepareDocsUpload(event)" hidden />
          </label>
          <div class="docs-upload-list" id="docsUploadList">
            <p>请选择需要上传的文件，选择后可在这里修改文件名称。</p>
          </div>
        </div>
        <div class="docs-dialog-actions">
          <button type="button" class="ghost-button" onclick="closeDocsUpload()">取消</button>
          <button type="submit" class="solid-button" id="docsUploadSubmit" disabled>加入待上传</button>
        </div>
      </form>
    </div>
    <div class="docs-modal" id="docsPreviewModal" aria-hidden="true">
      <section class="docs-dialog docs-preview-dialog">
        <div class="docs-dialog-head">
          <h2 id="docsPreviewTitle">文书预览</h2>
          <button class="icon-button" type="button" onclick="closeDocPreview()" aria-label="关闭">×</button>
        </div>
        <div class="docs-preview-body" id="docsPreviewBody"></div>
      </section>
    </div>
  `;
}

function renderAcademy(group) {
  const team = getAcademyWorkingMembers(group.id);
  const isEditing = academyEditMode && academyDraftGroupId === group.id;
  return `
    <section class="office-panel">
      <div class="panel-title academy-panel-title">
        <h2>${group.name}翰林院</h2>
        <div class="academy-toolbar">
          ${
            isEditing
              ? `
                <button class="academy-action-button add" type="button" onclick="addAcademyMember()"><i></i>新增</button>
                <button class="academy-action-button done" type="button" onclick="finishAcademyEdit()"><i></i>完成</button>
                <button class="academy-action-button cancel" type="button" onclick="cancelAcademyEdit()"><i></i>取消</button>
              `
              : `<button class="academy-main-edit" type="button" onclick="startAcademyEdit()">编辑</button>`
          }
        </div>
      </div>
      <div class="team-grid">
        ${team
          .map(
            (member, index) => `
              <article
                class="profile-card${isEditing ? " academy-draggable-card" : ""}"
                style="--profile-color: ${escapeHtml(member.color)}"
                data-academy-index="${index}"
                ${isEditing ? `draggable="true" onpointerdown="startAcademyPointerDrag(event, ${index})" ondragstart="handleAcademyDragStart(event, ${index})" ondragover="handleAcademyDragOver(event, ${index})" ondragleave="handleAcademyDragLeave(event)" ondrop="handleAcademyDrop(event, ${index})" ondragend="handleAcademyDragEnd(event)"` : ""}
              >
                ${
                  isEditing
                    ? `<div class="profile-card-actions">
                        <span class="academy-drag-handle" aria-label="拖动排序" title="拖动排序"></span>
                        <button class="profile-edit-button" type="button" onclick="editAcademyMember(${index})">编辑</button>
                        <button class="profile-delete-button" type="button" onclick="deleteAcademyMember(${index})">删除</button>
                      </div>`
                    : ""
                }
                <div class="avatar">${renderAcademyAvatar(member)}</div>
                <h3>${escapeHtml(member.name)} · ${escapeHtml(member.role)}</h3>
                <p class="profile-desc">${escapeHtml(member.desc)}</p>
                <p class="profile-phone">联系电话：${escapeHtml(member.phone || "未填写")}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
    <div class="academy-modal" id="academyModal" aria-hidden="true">
      <form class="academy-dialog" id="academyForm" onsubmit="saveAcademyMember(event)">
        <div class="academy-dialog-head">
          <h2 id="academyDialogTitle">编辑团队成员</h2>
          <button class="icon-button" type="button" onclick="closeAcademyEditor()" aria-label="关闭">×</button>
        </div>
        <input type="hidden" id="academyIndex" />
        <input type="hidden" id="academyAvatarValue" />
        <div class="academy-form-grid">
          <div class="academy-avatar-editor">
            <div class="academy-avatar-preview" id="academyAvatarPreview">员</div>
            <label class="solid-button">
              上传头像
              <input type="file" accept="image/*" onchange="handleAcademyAvatarUpload(event)" hidden />
            </label>
            <p>头像支持本地图片上传；未上传时默认显示姓名首字。</p>
          </div>
          <div class="academy-fields">
            <label>人员名称<input id="academyName" maxlength="20" required /></label>
            <label>职责标签<input id="academyRole" maxlength="24" required /></label>
            <label>成员描述<textarea id="academyDesc" maxlength="140" required></textarea></label>
            <label>联系电话<input id="academyPhone" maxlength="24" placeholder="例如：13800000000" /></label>
            <label>头像色彩<input id="academyColor" type="color" /></label>
          </div>
        </div>
        <div class="academy-dialog-actions">
          <button type="button" class="ghost-button" onclick="closeAcademyEditor()">取消</button>
          <button type="submit" class="solid-button">保存</button>
        </div>
      </form>
    </div>
  `;
}

function renderPortal() {
  const links = portalOfficeLinks.length
    ? portalOfficeLinks
    : platforms.map((platform) => ({
        name: platform.name,
        desc: "常用系统快捷入口",
        color: platform.color,
        url: platform.url,
      }));
  return `
    <div class="office-grid">
      <section class="office-panel">
        <div class="panel-title">
          <h2>运管传送门</h2>
          <span>常用系统快捷入口</span>
        </div>
        <div class="portal-grid">
          ${links
            .map(
              (link) => `
                <article class="portal-card" style="--portal-color: ${escapeHtml(link.color || "#126d9b")}">
                  <strong>${escapeHtml(link.name)}</strong>
                  <span>${escapeHtml(link.desc || "")}</span>
                  <a class="solid-button" href="${escapeHtml(link.url || "#")}" target="_blank" rel="noopener noreferrer">打开</a>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
      <aside class="office-panel">
        <div class="panel-title">
          <h2>访问热度</h2>
          <span>近 30 天</span>
        </div>
        <div class="heatmap">
          ${Array.from({ length: 35 })
            .map((_, i) => `<i style="--p: ${20 + ((i * 17) % 75)}%"></i>`)
            .join("")}
        </div>
        <div class="empty-note" style="margin-top:18px">设计意图：传送门不是普通链接列表，而是带访问热度、权限提示和业务分类的门户入口。</div>
      </aside>
    </div>
  `;
}

function renderAI(group) {
  const chart = aiOfficeConfig.chart.length ? aiOfficeConfig.chart : ["36%", "45%", "52%", "48%", "57%", "62%", "59%", "66%"];
  const prompts = aiOfficeConfig.prompts.length
    ? aiOfficeConfig.prompts
    : ["本周有哪些项目风险需要我处理？", "哪个组别降本效果最好，原因是什么？", "帮我生成一段月度会议纪要摘要。", "预算接近阈值的项目按责任人排序。"];
  return `
    <div class="chat-shell">
      <section class="chat-window">
        <div class="panel-title">
          <h2>${escapeHtml(aiAssistantConfig.title)} AI 问数</h2>
          <span>${escapeHtml(group.name)}数据助手</span>
        </div>
        <div class="message user">${escapeHtml(aiOfficeConfig.question || "本月预算使用率为什么上升？有没有异常项目？")}</div>
        <div class="message ai">${escapeHtml(aiOfficeConfig.answer || "本月预算使用率为 62%，较上月上升 8 个百分点，主要由数字化工具续费和专项咨询付款驱动。系统识别 4 个接近阈值项目，建议优先复核“预算占用接近阈值”和“合同审批超期提醒”。")}</div>
        <div class="office-panel" style="box-shadow:none; margin:12px 0">
          <div class="panel-title">
            <h3>${escapeHtml(aiOfficeConfig.chartTitle || "预算走势解释")}</h3>
            <span>${escapeHtml(aiOfficeConfig.chartSubtitle || "AI 自动生成")}</span>
          </div>
          <div class="chart-bars">
            ${chart.map((h) => `<i style="--h:${escapeHtml(h)}"></i>`).join("")}
          </div>
        </div>
        <div class="askbar">
          <input value="${escapeHtml(aiOfficeConfig.placeholder || "输入问题，例如：哪些项目可能延期？")}" aria-label="AI 提问" />
          <button class="solid-button gold">提问</button>
        </div>
      </section>
      <aside class="office-panel">
        <div class="panel-title">
          <h2>推荐问法</h2>
        </div>
        <div class="prompt-list">
          ${prompts.map((prompt) => `<button>${escapeHtml(prompt)}</button>`).join("")}
        </div>
        <div class="empty-note" style="margin-top:18px">${escapeHtml(aiOfficeConfig.note || "后续可接入真实数据表、知识库和权限体系，让 AI 只回答当前用户可见范围内的数据。")}</div>
      </aside>
    </div>
  `;
}

function renderBudgetRoomActions() {
  if (!budgetEditMode) {
    return `<div class="budget-room-actions"><button type="button" class="budget-main-edit" onclick="startBudgetEdit()">编辑</button></div>`;
  }
  return `
    <div class="budget-room-actions">
      <button type="button" class="budget-action-button done" onclick="finishBudgetEdit()" ${budgetSaving ? "disabled" : ""}>${budgetSaving ? "保存中..." : "完成"}</button>
      <button type="button" class="budget-action-button danger" onclick="cancelBudgetEdit()" ${budgetSaving ? "disabled" : ""}>取消</button>
    </div>
  `;
}

function renderDocsRoomActions() {
  if (!docsEditMode) {
    return `<div class="docs-room-actions"><button type="button" class="docs-main-edit" onclick="startDocsEdit()">编辑</button></div>`;
  }
  return `
    <div class="docs-room-actions">
      <button type="button" class="docs-action-button done" onclick="finishDocsEdit()" ${docsSaving ? "disabled" : ""}>${docsSaving ? "保存中..." : "完成"}</button>
      <button type="button" class="docs-action-button danger" onclick="cancelDocsEdit()" ${docsSaving ? "disabled" : ""}>取消</button>
    </div>
  `;
}

function renderRoom() {
  const { group, office } = getState();
  const bodyByOffice = {
    dashboard: renderDashboard,
    budget: renderBudget,
    honor: renderHonor,
    docs: renderDocs,
    academy: renderAcademy,
    portal: renderPortal,
    ai: renderAI,
  };
  const body = bodyByOffice[office.id](group);
  const usesEmbeddedApp = ["dashboard", "honor"].includes(office.id);
  const roomActions = office.id === "budget" ? renderBudgetRoomActions() : office.id === "docs" ? renderDocsRoomActions() : "";
  return shell(`
    <section class="page room-page room-dashboard-skin room-${office.id}-page ${usesEmbeddedApp ? "room-page-inline" : ""}" style="--office-color: ${office.color}">
      <div class="room-atmosphere"></div>
      ${
        usesEmbeddedApp
          ? ""
          : `<div class="room-head command-head">
              <div>
                <span class="eyebrow">${group.name} · ${group.floor}</span>
                <h1>${office.name}</h1>
                <p>${office.desc}</p>
              </div>
              ${roomActions}
            </div>`
      }
      ${body}
    </section>
  `);
}

const scriptLoaders = {};

function loadScriptOnce(src) {
  if (scriptLoaders[src]) return scriptLoaders[src];
  scriptLoaders[src] = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.dataset.loaded = "false";
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = reject;
    document.body.appendChild(script);
  });
  return scriptLoaders[src];
}

function mountActiveRoomWidgets(state) {
  if (state.view !== "room") return;

  if (state.office.id === "dashboard") {
    const host = document.getElementById("projectTrackerHost");
    if (!host) return;
    loadScriptOnce("./integrations/project-tracker-widget.js").then(() => {
      const department = trackerDepartmentByGroup[state.group.id] || "risk";
      if (department === "risk") seedProjectTrackerDepartment(department);
      window.mountProjectTracker?.(host, { department, groupName: state.group.name });
    });
  }

  if (state.office.id === "honor") {
    const host = document.getElementById("honorRoomHost");
    if (!host) return;
    loadScriptOnce("./integrations/honor-room.js").then(() => {
      window.mountHonorRoom?.(host);
    });
  }
}

function selectPlatform(id) {
  if (!getPlatformActivityItems().some((item) => item.id === id)) return;
  selectedPlatformId = id;
  render();
}

let aiDragState = null;
let aiJustDragged = false;

function startAiDrag(event) {
  const fab = event.currentTarget;
  const rect = fab.getBoundingClientRect();
  aiDragState = {
    target: fab,
    startX: event.clientX,
    startY: event.clientY,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    moved: false,
  };
  window.addEventListener("pointermove", moveAiDrag);
  window.addEventListener("pointerup", endAiDrag, { once: true });
}

function moveAiDrag(event) {
  if (!aiDragState) return;
  const dx = Math.abs(event.clientX - aiDragState.startX);
  const dy = Math.abs(event.clientY - aiDragState.startY);
  if (dx + dy > 4) aiDragState.moved = true;
  const x = Math.min(window.innerWidth - 76, Math.max(12, event.clientX - aiDragState.offsetX));
  const y = Math.min(window.innerHeight - 76, Math.max(12, event.clientY - aiDragState.offsetY));
  aiDragState.target.style.left = `${x}px`;
  aiDragState.target.style.top = `${y}px`;
  aiDragState.target.style.right = "auto";
  aiDragState.target.style.bottom = "auto";
}

function endAiDrag() {
  if (aiDragState?.moved) {
    aiJustDragged = true;
    window.setTimeout(() => {
      aiJustDragged = false;
    }, 120);
  }
  aiDragState = null;
  window.removeEventListener("pointermove", moveAiDrag);
}

function openAiModal() {
  if (aiJustDragged) return;
  const modal = document.querySelector("#aiModal");
  if (modal) modal.classList.add("open");
}

function closeAiModal() {
  const modal = document.querySelector("#aiModal");
  if (modal) modal.classList.remove("open");
}

function updateAcademyAvatarPreview() {
  const preview = document.getElementById("academyAvatarPreview");
  if (!preview) return;

  const avatar = document.getElementById("academyAvatarValue")?.value || "";
  const name = document.getElementById("academyName")?.value || "员";
  const color = document.getElementById("academyColor")?.value || "#126d9b";
  const isImage = /^(data:image\/|https?:\/\/|\.\/|\/)/i.test(avatar);
  preview.style.setProperty("--profile-color", color);
  preview.innerHTML = isImage
    ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(name)}头像" />`
    : escapeHtml(avatar || name.slice(0, 1) || "员");
}

function startAcademyEdit() {
  const state = getState();
  ensureAcademyDraft(state.group.id);
  render();
}

async function finishAcademyEdit() {
  if (academyDraftGroupId && academyDraftMembers) {
    await saveAcademyMembers(academyDraftGroupId, academyDraftMembers);
  }
  clearAcademyDraft();
  closeAcademyEditor();
  render();
}

function cancelAcademyEdit() {
  clearAcademyDraft();
  closeAcademyEditor();
  render();
}

function canReorderAcademyMembers() {
  const state = getState();
  return Boolean(
    state.view === "room" &&
    state.office.id === "academy" &&
    academyEditMode &&
    academyDraftGroupId === state.group.id &&
    Array.isArray(academyDraftMembers)
  );
}

function moveAcademyMember(fromIndex, toIndex) {
  if (!canReorderAcademyMembers()) return false;
  const members = academyDraftMembers;
  if (
    !Number.isInteger(fromIndex) ||
    !Number.isInteger(toIndex) ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= members.length ||
    toIndex >= members.length ||
    fromIndex === toIndex
  ) {
    return false;
  }

  const [member] = members.splice(fromIndex, 1);
  members.splice(toIndex, 0, member);
  academyDraftMembers = members;
  return true;
}

function handleAcademyDragStart(event, index) {
  if (!canReorderAcademyMembers() || event.target.closest("button, input, textarea, select")) {
    event.preventDefault();
    return;
  }

  academyDraggingIndex = index;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(index));
  event.currentTarget.classList.add("dragging");
}

function handleAcademyDragOver(event, index) {
  if (!canReorderAcademyMembers() || academyDraggingIndex === null || academyDraggingIndex === index) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  event.currentTarget.classList.add("drag-over");
}

function handleAcademyDragLeave(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    event.currentTarget.classList.remove("drag-over");
  }
}

function handleAcademyDrop(event, index) {
  if (!canReorderAcademyMembers()) return;
  event.preventDefault();
  const fromIndex = Number(event.dataTransfer.getData("text/plain") || academyDraggingIndex);
  const moved = moveAcademyMember(fromIndex, index);
  academyDraggingIndex = null;
  document.querySelectorAll(".academy-draggable-card").forEach((card) => {
    card.classList.remove("dragging", "drag-over");
  });
  if (moved) render();
}

function handleAcademyDragEnd(event) {
  academyDraggingIndex = null;
  event.currentTarget.classList.remove("dragging", "drag-over");
  document.querySelectorAll(".academy-draggable-card.drag-over").forEach((card) => {
    card.classList.remove("drag-over");
  });
}

function getAcademyCardIndexAtPoint(clientX, clientY) {
  const target = document.elementFromPoint(clientX, clientY)?.closest(".academy-draggable-card");
  if (!target) return -1;
  const index = Number(target.dataset.academyIndex);
  return Number.isInteger(index) ? index : -1;
}

function clearAcademyPointerDragClasses() {
  document.body.classList.remove("academy-pointer-dragging");
  document.querySelectorAll(".academy-draggable-card").forEach((card) => {
    card.classList.remove("dragging", "drag-over");
  });
}

function startAcademyPointerDrag(event, index) {
  if (!canReorderAcademyMembers() || event.target.closest("button, input, textarea, select")) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;

  academyPointerDragState = {
    fromIndex: index,
    currentIndex: index,
    startX: event.clientX,
    startY: event.clientY,
    source: event.currentTarget,
    dragging: false,
  };

  document.addEventListener("pointermove", moveAcademyPointerDrag);
  document.addEventListener("pointerup", finishAcademyPointerDrag);
  document.addEventListener("pointercancel", cancelAcademyPointerDrag);
}

function moveAcademyPointerDrag(event) {
  const dragState = academyPointerDragState;
  if (!dragState || !canReorderAcademyMembers()) return;

  const distance = Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY);
  if (!dragState.dragging && distance < 8) return;

  event.preventDefault();
  if (!dragState.dragging) {
    dragState.dragging = true;
    dragState.source.classList.add("dragging");
    document.body.classList.add("academy-pointer-dragging");
  }

  const hoverIndex = getAcademyCardIndexAtPoint(event.clientX, event.clientY);
  document.querySelectorAll(".academy-draggable-card.drag-over").forEach((card) => {
    card.classList.remove("drag-over");
  });
  if (hoverIndex >= 0 && hoverIndex !== dragState.fromIndex) {
    document.querySelector(`.academy-draggable-card[data-academy-index="${hoverIndex}"]`)?.classList.add("drag-over");
    dragState.currentIndex = hoverIndex;
  }
}

function finishAcademyPointerDrag(event) {
  document.removeEventListener("pointermove", moveAcademyPointerDrag);
  document.removeEventListener("pointerup", finishAcademyPointerDrag);
  document.removeEventListener("pointercancel", cancelAcademyPointerDrag);

  const dragState = academyPointerDragState;
  academyPointerDragState = null;
  if (!dragState) return;

  const dropIndex = getAcademyCardIndexAtPoint(event.clientX, event.clientY);
  const targetIndex = dropIndex >= 0 ? dropIndex : dragState.currentIndex;
  const moved = dragState.dragging && moveAcademyMember(dragState.fromIndex, targetIndex);
  clearAcademyPointerDragClasses();
  if (moved) render();
}

function cancelAcademyPointerDrag() {
  document.removeEventListener("pointermove", moveAcademyPointerDrag);
  document.removeEventListener("pointerup", finishAcademyPointerDrag);
  document.removeEventListener("pointercancel", cancelAcademyPointerDrag);
  academyPointerDragState = null;
  clearAcademyPointerDragClasses();
}

function openAcademyEditor(index, member, title) {
  const modal = document.getElementById("academyModal");
  if (!modal) return;

  document.getElementById("academyDialogTitle").textContent = title;
  document.getElementById("academyIndex").value = String(index);
  document.getElementById("academyAvatarValue").value = member.avatar || "";
  document.getElementById("academyName").value = member.name;
  document.getElementById("academyRole").value = member.role;
  document.getElementById("academyDesc").value = member.desc;
  document.getElementById("academyPhone").value = member.phone || "";
  document.getElementById("academyColor").value = member.color;
  updateAcademyAvatarPreview();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function addAcademyMember() {
  const state = getState();
  ensureAcademyDraft(state.group.id);
  openAcademyEditor(
    -1,
    normalizeAcademyMember({
      name: "新成员",
      role: "职责标签",
      desc: "请输入成员描述。",
      phone: "",
      color: "#126d9b",
      avatar: "",
    }),
    "新增团队成员"
  );
}

function editAcademyMember(index) {
  const state = getState();
  ensureAcademyDraft(state.group.id);
  const members = getAcademyWorkingMembers(state.group.id);
  const member = normalizeAcademyMember(members[index], defaultAcademyMembers[index] || defaultAcademyMembers[0]);
  openAcademyEditor(index, member, "编辑团队成员");
}

function deleteAcademyMember(index) {
  const state = getState();
  ensureAcademyDraft(state.group.id);
  const members = getAcademyWorkingMembers(state.group.id);
  if (!Number.isInteger(index) || index < 0 || index >= members.length) return;
  members.splice(index, 1);
  academyDraftMembers = members;
  render();
}

function closeAcademyEditor() {
  const modal = document.getElementById("academyModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function handleAcademyAvatarUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const value = String(reader.result || "");
    document.getElementById("academyAvatarValue").value = value;
    updateAcademyAvatarPreview();
  };
  reader.readAsDataURL(file);
}

function saveAcademyMember(event) {
  event.preventDefault();
  const state = getState();
  ensureAcademyDraft(state.group.id);
  const members = getAcademyWorkingMembers(state.group.id);
  const index = Number(document.getElementById("academyIndex").value);

  const member = normalizeAcademyMember({
    name: document.getElementById("academyName").value.trim(),
    role: document.getElementById("academyRole").value.trim(),
    avatar: document.getElementById("academyAvatarValue").value.trim(),
    desc: document.getElementById("academyDesc").value.trim(),
    phone: document.getElementById("academyPhone").value.trim(),
    color: document.getElementById("academyColor").value,
  }, index >= 0 ? members[index] : defaultAcademyMembers[0]);

  if (Number.isInteger(index) && index >= 0 && index < members.length) {
    members[index] = member;
  } else {
    members.push(member);
  }

  academyDraftMembers = members;
  closeAcademyEditor();
  render();
}

function ensureBudgetDraft() {
  if (!budgetEditMode) {
    budgetEditMode = true;
    budgetDraftRecords = cloneData(budgetRecords);
    budgetDraftLedgerItems = cloneData(budgetLedgerItems);
  }
  if (!Array.isArray(budgetDraftRecords)) budgetDraftRecords = cloneData(budgetRecords);
  if (!Array.isArray(budgetDraftLedgerItems)) budgetDraftLedgerItems = cloneData(budgetLedgerItems);
}

function startBudgetEdit() {
  budgetEditMode = true;
  budgetDraftRecords = cloneData(budgetRecords);
  budgetDraftLedgerItems = cloneData(budgetLedgerItems);
  budgetLedgerEditing = false;
  render();
}

async function finishBudgetEdit() {
  if (budgetSaving) return;
  budgetSaving = true;
  render();
  try {
    await saveSharedBudgetData(
      Array.isArray(budgetDraftRecords) ? budgetDraftRecords : budgetRecords,
      Array.isArray(budgetDraftLedgerItems) ? budgetDraftLedgerItems : budgetLedgerItems,
    );
    budgetEditMode = false;
    budgetDraftRecords = null;
    budgetDraftLedgerItems = null;
    budgetLedgerEditing = false;
  } finally {
    budgetSaving = false;
    render();
  }
}

function cancelBudgetEdit() {
  budgetEditMode = false;
  budgetDraftRecords = null;
  budgetDraftLedgerItems = null;
  budgetLedgerEditing = false;
  render();
}

function selectBudgetScope(scopeId) {
  if (budgetScopes.some((scope) => scope.id === scopeId)) {
    selectedBudgetScope = scopeId;
    budgetUsagePage = 1;
    render();
  }
}

function setBudgetPage(kind, page) {
  if (kind === "usage") budgetUsagePage = page;
  if (kind === "ledger") budgetLedgerPage = page;
  render();
}

function getBudgetColumn(row, aliases) {
  const entries = Object.entries(row);
  const normalizedAliases = aliases.map((item) => item.replace(/\s/g, "").toLowerCase());
  const found = entries.find(([key]) => normalizedAliases.includes(String(key).replace(/\s/g, "").toLowerCase()));
  return found ? found[1] : "";
}

function parseBudgetWorkbook(file) {
  return new Promise((resolve, reject) => {
    if (!window.XLSX) {
      reject(new Error("Excel解析库未加载，请检查网络或刷新页面后重试。"));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("文件读取失败。"));
    reader.onload = () => {
      try {
        const workbook = window.XLSX.read(reader.result, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rows = window.XLSX.utils.sheet_to_json(sheet, { defval: "", raw: false });
        const records = rows
          .map((row, index) =>
            normalizeBudgetRecord(
              {
                id: `upload-${Date.now()}-${index}`,
                projectName: getBudgetColumn(row, ["项目明细", "项目名称", "项目"]),
                budgetDept: getBudgetColumn(row, ["预算部门", "部门"]),
                totalBudget: getBudgetColumn(row, ["预算总额", "预算金额", "总预算"]),
                usedBudget: getBudgetColumn(row, ["项目占用", "已占用", "占用金额"]),
                remainingBudget: getBudgetColumn(row, ["剩余预算", "预算余额", "剩余金额"]),
              },
              index
            )
          )
          .filter((item) => item.projectName && item.projectName !== "未命名项目" && item.totalBudget > 0);
        resolve(records);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

function handleBudgetExcelUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  ensureBudgetDraft();
  parseBudgetWorkbook(file)
    .then((records) => {
      if (!records.length) {
        window.alert("未识别到有效预算数据，请确认表内包含：项目明细、预算部门、预算总额、项目占用、剩余预算。");
        return;
      }
      budgetDraftRecords = records;
      selectedBudgetScope = "total";
      budgetUsagePage = 1;
      render();
    })
    .catch((error) => {
      window.alert(error.message || "Excel解析失败，请检查文件格式。");
    })
    .finally(() => {
      event.target.value = "";
    });
}

function toggleBudgetLedgerEdit() {
  ensureBudgetDraft();
  budgetLedgerEditing = !budgetLedgerEditing;
  render();
}

function addBudgetLedgerItem() {
  ensureBudgetDraft();
  budgetDraftLedgerItems.push(normalizeLedgerItem({ content: "新增降本事项", amount: 0 }, budgetDraftLedgerItems.length));
  budgetLedgerEditing = true;
  budgetLedgerPage = Math.max(1, Math.ceil(budgetDraftLedgerItems.length / budgetPageSize));
  render();
}

function updateBudgetLedgerItem(id, field, value) {
  ensureBudgetDraft();
  const item = budgetDraftLedgerItems.find((entry) => entry.id === id);
  if (!item) return;
  if (field === "content") item.content = String(value || "").trim() || "未命名降本事项";
  if (field === "amountWan") item.amount = Math.max(0, toBudgetNumber(value) * 10000);
  render();
}

function deleteBudgetLedgerItem(id) {
  ensureBudgetDraft();
  budgetDraftLedgerItems = budgetDraftLedgerItems.filter((item) => item.id !== id);
  render();
}

function downloadCsv(filename, rows) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) => {
          const text = String(row[header] ?? "").replace(/"/g, '""');
          return `"${text}"`;
        })
        .join(",")
    ),
  ].join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename.replace(/\.xlsx$/i, ".csv");
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportRows(filename, sheetName, rows) {
  if (!rows.length) {
    window.alert("暂无可导出的数据。");
    return;
  }
  if (window.XLSX) {
    const worksheet = window.XLSX.utils.json_to_sheet(rows);
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    window.XLSX.writeFile(workbook, filename);
    return;
  }
  downloadCsv(filename, rows);
}

function exportBudgetRecords() {
  const rows = getSortedBudgetRecords().map((item) => ({
    项目明细: item.projectName,
    预算部门: item.budgetDept,
    预算总额: item.totalBudget,
    项目占用: item.usedBudget,
    剩余预算: item.remainingBudget,
    使用比例: formatPercent(item.usageRatio),
  }));
  exportRows(`预算使用情况-${getBudgetScope().name}.xlsx`, "预算使用情况", rows);
}

function exportBudgetLedger() {
  const rows = getLedgerWorkingItems()
    .slice()
    .sort((a, b) => b.amount - a.amount)
    .map((item) => ({
      降本台账内容: item.content,
      金额: item.amount,
      金额万元: Number((item.amount / 10000).toFixed(2)),
    }));
  exportRows("降本台账.xlsx", "降本台账", rows);
}

function ensureDocsDraft() {
  if (!docsEditMode) {
    docsEditMode = true;
    docsDraftRecords = cloneData(docsRecords);
  }
  if (!Array.isArray(docsDraftRecords)) docsDraftRecords = cloneData(docsRecords);
}

function startDocsEdit() {
  clearDocsPendingUploads();
  clearDocsUploadDrafts();
  docsEditMode = true;
  docsDraftRecords = cloneData(docsRecords);
  render();
}

async function finishDocsEdit() {
  if (docsSaving) return;
  docsSaving = true;
  closeDocEditor();
  closeDocsUpload();
  closeDocPreview();
  render();
  try {
    if (Array.isArray(docsDraftRecords)) await saveSharedDocsRecords(docsDraftRecords);
    docsEditMode = false;
    docsDraftRecords = null;
    clearDocsPendingUploads();
  } catch (error) {
    console.warn("finish docs edit failed", error);
    const message = String(error?.message || "");
    if (message.includes("local docs cache quota")) {
      alert(`昭文馆本地缓存空间不足，批量文件未能保存到当前浏览器。上传限制：${getDocsUploadLimitText()}。请使用新版 Docker 服务端并确认 /api/docs 可访问。`);
    } else if (!message.includes("too large") && !message.includes("413")) {
      alert(`昭文馆保存失败：${message || "未知错误"}。请检查网络或服务端运行状态后重试。上传限制：${getDocsUploadLimitText()}。`);
    }
  } finally {
    docsSaving = false;
    closeDocEditor();
    closeDocsUpload();
    closeDocPreview();
    render();
  }
}

function cancelDocsEdit() {
  if (docsSaving) return;
  docsEditMode = false;
  docsDraftRecords = null;
  clearDocsPendingUploads();
  closeDocEditor();
  closeDocsUpload();
  closeDocPreview();
  render();
}

function selectDocCategory(categoryId) {
  if (!docCategories.some((item) => item.id === categoryId)) return;
  selectedDocCategory = categoryId;
  docsPage = 1;
  render();
}

function setDocsPage(page) {
  docsPage = page;
  render();
}

function searchDocs() {
  const input = document.getElementById("docsSearchInput");
  docsSearchKeyword = input ? input.value.trim() : "";
  docsPage = 1;
  render();
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result || "");
      if (value) resolve(value);
      else reject(new Error("文件内容为空或读取失败。"));
    };
    reader.onerror = () => reject(new Error("文件读取失败。"));
    reader.onabort = () => reject(new Error("文件读取已取消。"));
    reader.readAsDataURL(file);
  });
}

function getDocsUploadLimitText() {
  return `单次最多 ${DOCS_UPLOAD_MAX_FILES} 个文件，单个文件不超过 ${formatFileSize(DOCS_UPLOAD_MAX_FILE_BYTES)}，点击完成后逐个保存`;
}

function createDocsUploadDraft(file, index, status = "ready", error = "") {
  const isReady = status === "ready";
  return {
    uploadIndex: index,
    tempId: `pending-doc-${Date.now()}-${index}`,
    originalName: file.name,
    title: getDocTitleFromFileName(file.name),
    fileName: file.name,
    fileType: getFileTypeFromName(file.name),
    fileMime: file.type || "",
    fileSize: file.size || 0,
    fileData: "",
    fileRef: isReady ? file : null,
    fileObjectUrl: isReady ? URL.createObjectURL(file) : "",
    status,
    error,
  };
}

function getDocsUploadReadyDrafts() {
  return docsUploadDrafts.filter((item) => item.status === "ready" && item.fileRef);
}

function revokeObjectUrl(url) {
  if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
}

function clearDocsUploadDrafts({ preserveReadyUrls = false } = {}) {
  docsUploadDrafts.forEach((item) => {
    if (!preserveReadyUrls || item.status !== "ready") revokeObjectUrl(item.fileObjectUrl);
  });
  docsUploadDrafts = [];
}

function clearDocsPendingUploads() {
  docsPendingUploadFiles.forEach((item) => revokeObjectUrl(item.objectUrl));
  docsPendingUploadFiles.clear();
}

function renderDocsUploadList() {
  const host = document.getElementById("docsUploadList");
  const submit = document.getElementById("docsUploadSubmit");
  const readyCount = getDocsUploadReadyDrafts().length;
  const failedCount = docsUploadDrafts.filter((item) => item.status === "failed").length;

  if (submit) {
    submit.disabled = docsUploadPreparing || readyCount === 0;
    submit.textContent = readyCount ? `加入 ${readyCount} 个文件` : "加入待上传";
  }

  if (!host) return;
  if (!docsUploadDrafts.length) {
    host.innerHTML = `<p>请选择需要上传的文件，选择后可在这里修改文件名称。${escapeHtml(getDocsUploadLimitText())}。</p>`;
    return;
  }

  const summaryText = failedCount
      ? `${readyCount} 个可加入，${failedCount} 个失败`
      : `已就绪 ${readyCount} 个文件`;
  const summaryClass = failedCount ? "warn" : "ready";
  const totalSize = docsUploadDrafts.reduce((sum, item) => sum + Number(item.fileSize || 0), 0);
  const itemsHtml = docsUploadDrafts
    .map((item) => {
      const statusText = item.status === "ready" ? "待上传" : "不可上传";
      return `
        <div class="docs-upload-item ${escapeHtml(item.status || "reading")}">
          <div class="docs-upload-item-head">
            <span>${escapeHtml(item.fileType)} · ${escapeHtml(item.originalName)}</span>
            <em>${escapeHtml(statusText)} · ${escapeHtml(formatFileSize(item.fileSize))}</em>
          </div>
          ${
            item.status === "ready"
              ? `<input data-upload-index="${item.uploadIndex}" value="${escapeHtml(item.fileName)}" maxlength="100" aria-label="文件名称" />`
              : `<p class="docs-upload-error">${escapeHtml(item.error || "正在读取文件内容")}</p>`
          }
        </div>
      `
    })
    .join("");
  host.innerHTML = `
    <div class="docs-upload-summary ${summaryClass}">
      <strong>${escapeHtml(summaryText)}</strong>
      <span>${escapeHtml(formatFileSize(totalSize))} / ${escapeHtml(getDocsUploadLimitText())}</span>
    </div>
    ${itemsHtml}
  `;
}

function openDocsUpload() {
  ensureDocsDraft();
  docsUploadBatchId += 1;
  clearDocsUploadDrafts();
  docsUploadPreparing = false;
  const modal = document.getElementById("docsUploadModal");
  if (!modal) return;
  const typeSelect = document.getElementById("docsUploadType");
  if (typeSelect) typeSelect.value = getDocCategory().id;
  const fileInput = modal.querySelector("input[type='file']");
  if (fileInput) fileInput.value = "";
  renderDocsUploadList();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDocsUpload(preserveDraftUrls = false) {
  const modal = document.getElementById("docsUploadModal");
  if (!modal) return;
  docsUploadBatchId += 1;
  docsUploadPreparing = false;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  clearDocsUploadDrafts({ preserveReadyUrls: preserveDraftUrls });
}

async function prepareDocsUpload(event) {
  const files = Array.from(event.target.files || []);
  const batchId = docsUploadBatchId + 1;
  docsUploadBatchId = batchId;
  clearDocsUploadDrafts();
  docsUploadDrafts = files.map((file, index) => {
    if (index >= DOCS_UPLOAD_MAX_FILES) {
      return createDocsUploadDraft(file, index, "failed", `单次最多上传 ${DOCS_UPLOAD_MAX_FILES} 个文件，请分批上传。`);
    }
    if ((file.size || 0) > DOCS_UPLOAD_MAX_FILE_BYTES) {
      return createDocsUploadDraft(
        file,
        index,
        "failed",
        `单个文件最大 ${formatFileSize(DOCS_UPLOAD_MAX_FILE_BYTES)}，当前文件 ${formatFileSize(file.size)}。`
      );
    }
    return createDocsUploadDraft(file, index);
  });
  docsUploadPreparing = false;
  renderDocsUploadList();

  if (batchId !== docsUploadBatchId) return;
  renderDocsUploadList();
}

function saveDocsUpload(event) {
  event.preventDefault();
  if (docsUploadPreparing) {
    window.alert("文件仍在读取中，请等待读取完成。");
    return;
  }
  const readyDrafts = getDocsUploadReadyDrafts();
  if (!readyDrafts.length) {
    window.alert(`没有读取成功的文件，请重新选择文件。${getDocsUploadLimitText()}。`);
    return;
  }
  ensureDocsDraft();
  const uploadType = document.getElementById("docsUploadType")?.value;
  const categoryId = docCategories.some((item) => item.id === uploadType) ? uploadType : getDocCategory().id;
  const editedAt = getCurrentDateTime();
  const uploadSeed = Date.now();
  const additions = readyDrafts.map((item, index) => {
    const input = document.querySelector(`[data-upload-index="${item.uploadIndex}"]`);
    const title = getDocTitleFromFileName(input?.value.trim()) || item.title;
    const fileName = updateFileNameTitle(item.fileName, title);
    const pendingUploadId = `pending-upload-${uploadSeed}-${index}`;
    docsPendingUploadFiles.set(pendingUploadId, {
      file: item.fileRef,
      objectUrl: item.fileObjectUrl,
    });
    return normalizeDocRecord(
      {
        id: `upload-doc-${uploadSeed}-${index}`,
        title,
        docType: categoryId,
        editedAt,
        fileType: getFileTypeFromName(fileName),
        fileName,
        fileMime: item.fileMime,
        fileSize: item.fileSize,
        fileData: "",
        fileUrl: item.fileObjectUrl,
        pendingUploadId,
      },
      index
    );
  });
  docsDraftRecords = [...additions, ...docsDraftRecords];
  selectedDocCategory = categoryId;
  docsPage = 1;
  docsSearchKeyword = "";
  closeDocsUpload(true);
  render();
}

function handleDocsUpload(event) {
  prepareDocsUpload(event);
}

function openDocEditor(id) {
  ensureDocsDraft();
  const record = docsDraftRecords.find((item) => item.id === id);
  const modal = document.getElementById("docsModal");
  if (!record || !modal) return;
  document.getElementById("docsEditId").value = record.id;
  document.getElementById("docsEditTitle").value = record.fileName || record.title;
  document.getElementById("docsEditType").value = record.docType;
  document.getElementById("docsEditMeta").textContent = `文件格式：${record.fileType} · 最近编辑：${record.editedAt || record.date}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDocEditor() {
  const modal = document.getElementById("docsModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function saveDocEditor(event) {
  event.preventDefault();
  ensureDocsDraft();
  const id = document.getElementById("docsEditId")?.value;
  const title = getDocTitleFromFileName(document.getElementById("docsEditTitle")?.value.trim());
  const docType = document.getElementById("docsEditType")?.value;
  const index = docsDraftRecords.findIndex((item) => item.id === id);
  if (index < 0 || !title || !docCategories.some((item) => item.id === docType)) return;
  const current = docsDraftRecords[index];
  const fileName = updateFileNameTitle(current.fileName, title);
  docsDraftRecords[index] = normalizeDocRecord({
    ...current,
    title,
    docType,
    editedAt: getCurrentDateTime(),
    fileName,
    fileType: getFileTypeFromName(fileName),
  });
  closeDocEditor();
  render();
}

function formatFileSize(size = 0) {
  const value = Number(size || 0);
  if (!value) return "未记录";
  if (value < 1024 * 1024) return `${Math.max(1, Math.round(value / 1024))} KB`;
  return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function getDocFileSource(record = {}) {
  return record.fileData || record.fileUrl || "";
}

function findDocDisplayRecord(id) {
  return getDocsDisplayRecords().find((item) => item.id === id) || null;
}

function isDocImage(record = {}) {
  const fileType = String(record.fileType || "").toLowerCase();
  const mime = String(record.fileMime || "").toLowerCase();
  return Boolean(mime.startsWith("image/") || ["png", "jpg", "jpeg", "gif", "webp"].some((type) => fileType.includes(type)));
}

function isDocPdf(record = {}) {
  const fileType = String(record.fileType || "").toLowerCase();
  const mime = String(record.fileMime || "").toLowerCase();
  return Boolean(mime === "application/pdf" || fileType.includes("pdf"));
}

function isDocOffice(record = {}) {
  const fileType = String(record.fileType || "").toLowerCase();
  return ["word", "excel", "ppt", "csv"].some((type) => fileType.includes(type));
}

function renderDocPreviewActions(record) {
  return `
    <div class="docs-preview-actions">
      <button class="doc-download-button" type="button" onclick="downloadDocRecord('${record.id}')">下载</button>
      <button class="doc-open-button" type="button" onclick="openDocFullPreview('${record.id}')">全屏查看</button>
    </div>
  `;
}

function downloadDocRecord(id) {
  const record = findDocDisplayRecord(id);
  if (!record) return;
  const source = getDocFileSource(record);
  if (!source) {
    alert("该档案目前只有登记信息，没有可下载的源文件。请上传实际文件后再下载。");
    return;
  }

  const link = document.createElement("a");
  link.href = source;
  link.download = record.fileName || `${record.title || "文书"}.${String(record.fileType || "file").toLowerCase()}`;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function openDocFullPreview(id) {
  const record = findDocDisplayRecord(id);
  if (!record) return;
  const token = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  try {
    localStorage.setItem(`itg-doc-preview:${token}`, JSON.stringify({ ...record, previewCachedAt: Date.now() }));
  } catch (error) {
    console.warn("doc preview cache fallback", error);
    alert("文件内容较大，无法写入预览缓存。请先下载后在本地打开。");
    return;
  }
  window.open(`./integrations/doc-viewer.html?token=${encodeURIComponent(token)}`, "_blank", "noopener");
}

function restoreDocDraftRecord(id) {
  ensureDocsDraft();
  const saved = docsRecords.find((item) => item.id === id);
  if (!saved) return;
  const index = docsDraftRecords.findIndex((item) => item.id === id);
  if (index >= 0) docsDraftRecords[index] = cloneData(saved);
  else docsDraftRecords.push(cloneData(saved));
  render();
}

function openDocPreview(id) {
  const record = findDocDisplayRecord(id);
  const modal = document.getElementById("docsPreviewModal");
  const title = document.getElementById("docsPreviewTitle");
  const body = document.getElementById("docsPreviewBody");
  if (!record || !modal || !title || !body) return;
  const fileSource = getDocFileSource(record);
  const categoryName = docCategories.find((item) => item.id === record.docType)?.name || "文书";

  title.textContent = record.title;
  if (fileSource && isDocImage(record)) {
    body.innerHTML = `
      <img class="docs-preview-image" src="${escapeHtml(fileSource)}" alt="${escapeHtml(record.title)}" />
      <div class="docs-preview-meta">
        <strong>${escapeHtml(record.title)}</strong>
        <span>${escapeHtml(categoryName)} · ${escapeHtml(record.fileType)} · ${escapeHtml(record.editedAt || record.date)}</span>
        ${renderDocPreviewActions(record)}
      </div>
    `;
  } else if (fileSource && isDocPdf(record)) {
    body.innerHTML = `
      <iframe class="docs-preview-frame" src="${escapeHtml(fileSource)}" title="${escapeHtml(record.title)}"></iframe>
      <div class="docs-preview-meta">
        <strong>${escapeHtml(record.title)}</strong>
        <span>${escapeHtml(categoryName)} · PDF · ${escapeHtml(record.editedAt || record.date)}</span>
        ${renderDocPreviewActions(record)}
      </div>
    `;
  } else if (isDocOffice(record)) {
    body.innerHTML = `
      <div class="docs-preview-card docs-office-preview-card">
        <span class="file-type-badge">${escapeHtml(record.fileType)}</span>
        <h3>${escapeHtml(record.title)}</h3>
        <p>${escapeHtml(record.fileName)}</p>
        <dl>
          <div><dt>文书类型</dt><dd>${escapeHtml(categoryName)}</dd></div>
          <div><dt>文件类型</dt><dd>${escapeHtml(record.fileType)}</dd></div>
          <div><dt>编辑时间</dt><dd>${escapeHtml(record.editedAt || record.date)}</dd></div>
          <div><dt>文件大小</dt><dd>${escapeHtml(formatFileSize(record.fileSize))}</dd></div>
        </dl>
        <small>Word、Excel 与 PPT 文件可打开全屏页面查看内容，查看页也支持下载。</small>
        ${renderDocPreviewActions(record)}
      </div>
    `;
  } else {
    body.innerHTML = `
      <div class="docs-preview-card">
        <span class="file-type-badge">${escapeHtml(record.fileType)}</span>
        <h3>${escapeHtml(record.title)}</h3>
        <p>${escapeHtml(record.fileName)}</p>
        <dl>
          <div><dt>文书类型</dt><dd>${escapeHtml(categoryName)}</dd></div>
          <div><dt>文件类型</dt><dd>${escapeHtml(record.fileType)}</dd></div>
          <div><dt>编辑时间</dt><dd>${escapeHtml(record.editedAt || record.date)}</dd></div>
          <div><dt>文件大小</dt><dd>${escapeHtml(formatFileSize(record.fileSize))}</dd></div>
        </dl>
        <small>该格式在原型中以信息卡预览；上传的图片、PDF 与 Office 文件可打开全屏页面查看。</small>
        ${renderDocPreviewActions(record)}
      </div>
    `;
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDocPreview() {
  const modal = document.getElementById("docsPreviewModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function deleteDocRecord(id) {
  ensureDocsDraft();
  docsDraftRecords = docsDraftRecords.filter((item) => item.id !== id);
  const page = paginateItems(getFilteredDocs(), docsPage, docsPageSize);
  docsPage = page.currentPage;
  render();
}

function toggleOfficeDropdown(event) {
  event.stopPropagation();
  const dropdown = event.currentTarget.closest(".office-dropdown");
  if (!dropdown) return;
  document.querySelectorAll(".office-dropdown.open").forEach((item) => {
    if (item !== dropdown) item.classList.remove("open");
  });
  dropdown.classList.toggle("open");
}

function render() {
  const state = getState();
  if (state.view !== "room" || state.office.id !== "academy") {
    clearAcademyDraft();
  }
  if (state.view !== "room" || state.office.id !== "budget") {
    budgetEditMode = false;
    budgetDraftRecords = null;
    budgetDraftLedgerItems = null;
    budgetLedgerEditing = false;
  }
  if (state.view !== "room" || state.office.id !== "docs") {
    docsEditMode = false;
    docsDraftRecords = null;
    clearDocsPendingUploads();
    clearDocsUploadDrafts();
  }
  const app = document.querySelector("#app");
  if (state.view === "floor") app.innerHTML = renderFloor();
  else if (state.view === "room") app.innerHTML = renderRoom();
  else app.innerHTML = renderFloor();
  mountActiveRoomWidgets(state);
}

window.addEventListener("hashchange", render);
window.go = go;
window.selectPlatform = selectPlatform;
window.startAiDrag = startAiDrag;
window.openAiModal = openAiModal;
window.closeAiModal = closeAiModal;
window.toggleOfficeDropdown = toggleOfficeDropdown;
window.startAcademyEdit = startAcademyEdit;
window.addAcademyMember = addAcademyMember;
window.finishAcademyEdit = finishAcademyEdit;
window.cancelAcademyEdit = cancelAcademyEdit;
window.handleAcademyDragStart = handleAcademyDragStart;
window.handleAcademyDragOver = handleAcademyDragOver;
window.handleAcademyDragLeave = handleAcademyDragLeave;
window.handleAcademyDrop = handleAcademyDrop;
window.handleAcademyDragEnd = handleAcademyDragEnd;
window.startAcademyPointerDrag = startAcademyPointerDrag;
window.editAcademyMember = editAcademyMember;
window.deleteAcademyMember = deleteAcademyMember;
window.closeAcademyEditor = closeAcademyEditor;
window.handleAcademyAvatarUpload = handleAcademyAvatarUpload;
window.saveAcademyMember = saveAcademyMember;
window.startDocsEdit = startDocsEdit;
window.finishDocsEdit = finishDocsEdit;
window.cancelDocsEdit = cancelDocsEdit;
window.selectDocCategory = selectDocCategory;
window.setDocsPage = setDocsPage;
window.searchDocs = searchDocs;
window.handleDocsUpload = handleDocsUpload;
window.openDocsUpload = openDocsUpload;
window.closeDocsUpload = closeDocsUpload;
window.prepareDocsUpload = prepareDocsUpload;
window.saveDocsUpload = saveDocsUpload;
window.openDocEditor = openDocEditor;
window.closeDocEditor = closeDocEditor;
window.saveDocEditor = saveDocEditor;
window.openDocPreview = openDocPreview;
window.closeDocPreview = closeDocPreview;
window.openDocFullPreview = openDocFullPreview;
window.downloadDocRecord = downloadDocRecord;
window.deleteDocRecord = deleteDocRecord;
window.restoreDocDraftRecord = restoreDocDraftRecord;
window.startBudgetEdit = startBudgetEdit;
window.finishBudgetEdit = finishBudgetEdit;
window.cancelBudgetEdit = cancelBudgetEdit;
window.selectBudgetScope = selectBudgetScope;
window.setBudgetPage = setBudgetPage;
window.handleBudgetExcelUpload = handleBudgetExcelUpload;
window.toggleBudgetLedgerEdit = toggleBudgetLedgerEdit;
window.addBudgetLedgerItem = addBudgetLedgerItem;
window.updateBudgetLedgerItem = updateBudgetLedgerItem;
window.deleteBudgetLedgerItem = deleteBudgetLedgerItem;
window.exportBudgetRecords = exportBudgetRecords;
window.exportBudgetLedger = exportBudgetLedger;
document.addEventListener("click", () => {
  document.querySelectorAll(".office-dropdown.open").forEach((item) => item.classList.remove("open"));
});
bootstrapApp();


