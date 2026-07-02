(() => {
  const trackerStyles = `
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: linear-gradient(135deg, #eef4ff 0%, #f8f5ff 48%, #fff7ec 100%);
  color: #1f2937;
}

button,
input,
select {
  height: 40px;
  border: 1px solid #d9e2ef;
  border-radius: 14px;
  padding: 0 12px;
  font-size: 14px;
  outline: none;
  background: #fff;
}

button {
  border: none;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}

button:disabled,
input:disabled,
select:disabled {
  cursor: not-allowed;
  opacity: .58;
}

.secondary { background: #172033; }
.danger { background: #dc2626; }
.success { background: #16a34a; }
.ghost { background: #e8eef7; color: #26364d; }
.small { height: 32px; padding: 0 10px; font-size: 13px; }
.app {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px 80px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}

h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 900;
}

.subtle {
  margin: 8px 0 0;
  color: #667085;
  font-size: 14px;
}

.home-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  width: 100%;
}

.department-card,
.panel,
.project-card {
  background: rgba(255,255,255,.96);
  border: 1px solid rgba(255,255,255,.8);
  border-radius: 24px;
  box-shadow: 0 16px 42px rgba(15,23,42,.08);
}

.department-card {
  min-height: 210px;
  position: relative;
  overflow: hidden;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  isolation: isolate;
  transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}

.department-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 6px;
  background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 30%, #ffffff));
}

.department-card::after {
  content: "";
  position: absolute;
  right: -34px;
  top: 26px;
  width: 118px;
  height: 118px;
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
  transform: rotate(18deg);
  z-index: -1;
}

.department-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 32%, #ffffff);
  box-shadow: 0 22px 52px rgba(15,23,42,.12);
}

.department-card-head {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: flex-start;
}

.department-kicker {
  color: #7b8798;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0;
}

.department-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
  font-size: 13px;
  font-weight: 900;
}

.department-name {
  margin-top: 10px;
  font-size: 28px;
  font-weight: 900;
  color: #111827;
}

.department-card .subtle {
  max-width: 210px;
  margin-top: 12px;
  line-height: 1.55;
}

.department-card button {
  width: 100%;
  height: 44px;
}

.mode-area {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.mode-chip {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 12px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #fff;
  font-size: 13px;
  font-weight: 900;
}

.mode-action {
  min-width: 88px;
}

.search-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 10px;
  margin-bottom: 16px;
}

.workspace {
  display: block;
}

.sidebar-toggle {
  position: fixed;
  left: 0;
  top: 24px;
  z-index: 35;
  width: 58px;
  height: 46px;
  border-radius: 0 16px 16px 0;
  box-shadow: 0 12px 28px rgba(15,23,42,.12);
}

.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 280px;
  height: 100vh;
  padding: 72px 14px 16px;
  border-radius: 0;
  box-shadow: 18px 0 48px rgba(15,23,42,.12);
  z-index: 30;
  opacity: 0;
  pointer-events: none;
  transform: translateX(-100%);
  transition: transform .2s ease, opacity .2s ease;
  overflow-y: auto;
}

.sidebar.open {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(0);
}

.sidebar-close {
  position: absolute;
  left: 14px;
  top: 14px;
  min-width: 70px;
}


.toc-link {
  width: 100%;
  height: auto;
  min-height: 38px;
  margin-bottom: 6px;
  padding: 7px 9px;
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 8px;
  align-items: center;
  background: #eef2f7;
  color: #243044;
  text-align: left;
  font-weight: 800;
  word-break: break-word;
}

.toc-link[draggable="true"] { cursor: grab; }
.toc-link.selected { background: #dbeafe; color: #1d4ed8; }
.toc-link.dragging { opacity: .58; }

.toc-order {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: #ffffff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 900;
}

.toc-name { min-width: 0; }

.project-list {
  display: grid;
  gap: 16px;
  width: 100%;
  max-width: none;
  margin: 0;
}

.project-card {
  padding: 18px;
  scroll-margin-top: 16px;
}

.project-card[draggable="true"] {
  cursor: grab;
}

.project-card.dragging {
  opacity: .58;
  transform: scale(.995);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid #e7eef8;
}

.project-title {
  font-size: 22px;
  font-weight: 900;
  color: #111827;
  cursor: default;
}

.project-title.editable {
  cursor: text;
}

.project-title-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.edit-title-button {
  height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
}

.project-section {
  display: grid;
  gap: 14px;
}

.project-section + .project-section {
  margin-top: 22px;
}

.project-section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #111827;
  font-size: 18px;
  font-weight: 900;
}

.sidebar-tip {
  margin: 12px 0 0;
  color: #8a97a8;
  font-size: 12px;
  line-height: 1.45;
}

.toc-section-title {
  margin: 12px 0 6px;
  color: #475569;
  font-size: 12px;
  font-weight: 900;
}

.meta {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  color: #667085;
  font-size: 13px;
}

.inline-date,
.inline-select {
  height: 32px;
  border-radius: 999px;
  font-size: 13px;
}

.status-未开始 { background: #f1f5f9; color: #475569; }
.status-进行中 { background: #dbeafe; color: #1d4ed8; }
.status-已完成 { background: #dcfce7; color: #15803d; }
.status-有风险 { background: #fee2e2; color: #dc2626; }

.history-actions {
  display: flex;
  gap: 8px;
}

.task-board {
  min-height: 180px;
  padding: 14px;
  border: 1px solid #e6edf6;
  border-radius: 22px;
  background: #f8fafc;
  margin-top: 16px;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.view-switch {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.column-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.column-title {
  font-size: 15px;
  font-weight: 900;
}

.complete-filter {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.complete-filter input {
  width: 132px;
  height: 32px;
  font-size: 13px;
}

.note {
  padding: 16px;
  min-width: 0;
  height: 100%;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,.86);
  box-shadow: 0 12px 28px rgba(15,23,42,.10);
}

.note-未开始 { background: #f1f5f9; }
.note-进行中 { background: #dbeafe; }
.note-已完成 { background: #dcfce7; }
.note-有风险 { background: #fee2e2; }

.note-top {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
  margin-bottom: 10px;
}

.priority {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(255,255,255,.75);
  font-size: 12px;
  font-weight: 900;
  white-space: nowrap;
}

.note-tags {
  display: flex;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.priority-P0 { color: #ffffff; background: #dc2626; }
.priority-P1 { color: #ffffff; background: #ef4444; }
.priority-P2 { color: #ffffff; background: #f97316; }
.priority-P3 { color: #ffffff; background: #f59e0b; }
.priority-P4 { color: #92400e; background: #fde68a; }
.priority-P5 { color: #166534; background: #bbf7d0; }
.priority-P6 { color: #075985; background: #bae6fd; }
.priority-P7 { color: #1d4ed8; background: #dbeafe; }
.priority-P8 { color: #475569; background: #e2e8f0; }
.priority-P9 { color: #64748b; background: #f1f5f9; }

.overdue-tag {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 8px;
  border-radius: 999px;
  color: #fff;
  background: #dc2626;
  font-size: 12px;
  font-weight: 900;
  white-space: nowrap;
}

.note-content {
  line-height: 1.55;
  font-weight: 750;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.note-footer {
  margin-top: 8px;
  color: #667085;
  font-size: 13px;
}

.actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.task-form {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 14px;
}

.empty {
  color: #8a97a8;
  font-size: 14px;
  padding: 12px 0;
}

.readonly-note {
  margin-top: 14px;
  color: #667085;
  font-size: 14px;
  font-weight: 750;
}

.modal {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(15,23,42,.42);
}

.modal[hidden] {
  display: none;
}

.modal-dialog {
  width: min(460px, 100%);
  padding: 20px;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 24px 60px rgba(15,23,42,.2);
}

.modal-title {
  font-size: 18px;
  font-weight: 900;
}

.modal-text {
  margin: 8px 0 16px;
  color: #667085;
  font-size: 13px;
  line-height: 1.5;
}

.modal-grid {
  display: grid;
  gap: 10px;
}

.modal-grid label {
  display: grid;
  gap: 6px;
  color: #526173;
  font-size: 13px;
  font-weight: 900;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}

.to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 40;
  width: 48px;
  height: 48px;
  padding: 0;
  border-radius: 50%;
  box-shadow: 0 12px 24px rgba(20,31,48,.18);
}

@media (max-width: 1100px) {
  .home-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sidebar { width: 260px; }
}

@media (max-width: 680px) {
  .app { padding: 22px 12px 76px; }
  .topbar { flex-direction: column; }
  h1 { font-size: 24px; }
  .home-grid,
  .search-row,
  .task-form { grid-template-columns: 1fr; }
  .workspace { margin-left: 0; }
  .sidebar { border-left: 1px solid #e6edf6; width: min(84vw, 280px); }
  .sidebar-toggle { top: 18px; }
  .card-head { flex-direction: column; }
  .mode-area { justify-content: flex-start; }
}
`;
  const trackerOfficeStyles = `:host {
  display: block;
  width: 100%;
  min-width: 0;
  color: #0b2239;
}

* {
  letter-spacing: 0;
}

.app {
  width: 100%;
  max-width: none;
  min-height: auto;
  padding: 0;
  color: #0b2239;
  background: transparent;
}

.topbar,
.panel,
.project-card {
  color: #0b2239;
  background: rgba(255, 255, 255, .94);
  border: 1px solid rgba(195, 211, 219, .78);
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(9, 34, 57, .07);
  backdrop-filter: blur(10px);
}

.topbar {
  align-items: center;
  margin-bottom: 14px;
  padding: 18px 20px;
}

h1,
h2,
.project-card h2,
.project-section-title,
.toc-section-title,
.task-card strong {
  color: #0b2239;
}

.subtle,
.project-meta,
.sidebar-tip,
.task-meta,
.empty,
.project-card label {
  color: #6c7c86;
}

.mode-chip,
button {
  border-radius: 8px;
}

.workspace {
  display: block;
  width: 100%;
  min-width: 0;
}

.search-row {
  margin: 0 0 16px;
}

.project-list,
.project-section,
.project-card {
  width: 100%;
  max-width: none;
  min-width: 0;
}

input,
select,
textarea,
.inline-select,
.ghost {
  color: #0b2239;
  background: #fff;
  border-color: #d8e1e5;
}

input::placeholder,
textarea::placeholder {
  color: #7b8798;
}

.project-section {
  display: grid;
  gap: 14px;
  margin-bottom: 18px;
}

.project-card {
  border-radius: 8px;
}

.task-card,
.task-lane {
  color: #0b2239;
  background: rgba(248, 250, 252, .9);
  border-color: rgba(195, 211, 219, .78);
}

.edit-title-button {
  min-height: 30px;
  color: #0a6f9f;
  background: #e9f8fc;
  border: 1px solid #b9dce5;
  font-size: 12px;
  font-weight: 900;
}

.history-actions .small.ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 38px;
  height: 34px;
  padding: 0 12px;
  color: #0a6f9f;
  background: #e9f8fc;
  border: 1px solid #b9dce5;
  box-shadow: 0 8px 18px rgba(9, 34, 57, .08);
  font-size: 18px;
  line-height: 1;
}

.history-actions .small.ghost:disabled {
  color: #91a8b5;
  background: #f4f8fa;
  border-color: #d8e5ea;
  box-shadow: none;
  opacity: .72;
}

.note-top .inline-select {
  min-width: 78px;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 14px;
  line-height: 32px;
  vertical-align: middle;
}

.note-top span.inline-select {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.note-top .status-已完成 {
  color: #0b2239;
  background: rgba(255, 255, 255, .92);
  border: 1px solid rgba(195, 211, 219, .86);
  box-shadow: 0 8px 18px rgba(9, 34, 57, .08);
}

.sidebar-toggle {
  top: 96px;
}

.modal-dialog {
  color: #1f2937;
}

@media (max-width: 980px) {
  .home-grid {
    grid-template-columns: 1fr;
  }
}`;
  const trackerTemplate = `<div class="app" id="app"></div>
<button type="button" class="to-top" data-action="scroll-top" title="回到顶部">↑</button>

<div class="modal" id="authModal" hidden>
  <div class="modal-dialog">
    <div class="modal-title" id="authTitle">输入密码</div>
    <div class="modal-text" id="authText">请输入密码。</div>
    <input id="authPassword" type="password" autocomplete="current-password" />
    <div class="modal-actions">
      <button type="button" class="secondary" data-action="close-auth">取消</button>
      <button type="button" data-action="submit-auth">确认</button>
    </div>
  </div>
</div>

<div class="modal" id="projectModal" hidden>
  <div class="modal-dialog">
    <div class="modal-title">新建项目</div>
    <div class="modal-text">请输入项目名称、负责人和项目时间范围。</div>
    <div class="modal-grid">
      <label>项目名称<input id="newProjectName" /></label>
      <label>负责人<input id="newProjectOwner" /></label>
      <label>开始时间<input id="newProjectStart" type="date" /></label>
      <label>结束时间<input id="newProjectEnd" type="date" /></label>
    </div>
    <div class="modal-actions">
      <button type="button" class="secondary" data-action="close-project-modal">取消</button>
      <button type="button" data-action="create-project">创建</button>
    </div>
  </div>
</div>

<div class="modal" id="textModal" hidden>
  <div class="modal-dialog">
    <div class="modal-title" id="textModalTitle">修改内容</div>
    <div class="modal-text" id="textModalText">请输入新的内容。</div>
    <input id="textModalInput" />
    <div class="modal-actions">
      <button type="button" class="secondary" data-action="close-text-modal">取消</button>
      <button type="button" data-action="submit-text-modal">确认</button>
    </div>
  </div>
</div>

<div class="modal" id="taskModal" hidden>
  <div class="modal-dialog">
    <div class="modal-title" id="taskModalTitle">添加贴纸</div>
    <div class="modal-text" id="taskModalText">请填写贴纸任务内容、优先级、负责人和完成时间。</div>
    <div class="modal-grid">
      <label>贴纸任务内容<input id="taskModalContent" /></label>
      <label>优先级<select id="taskModalPriority"></select></label>
      <label>负责人<input id="taskModalOwner" /></label>
      <label>完成时间<input id="taskModalDueDate" type="date" /></label>
    </div>
    <div class="modal-actions">
      <button type="button" class="secondary" data-action="close-task-modal">取消</button>
      <button type="button" data-action="submit-task-modal">确认</button>
    </div>
  </div>
</div>

<div class="modal" id="completeModal" hidden>
  <div class="modal-dialog">
    <div class="modal-title">完成贴纸任务</div>
    <div class="modal-text">请选择完成时间，确认后任务会进入“已完成”栏目。</div>
    <input id="completeDate" type="date" />
    <div class="modal-actions">
      <button type="button" class="secondary" data-action="close-complete-modal">取消</button>
      <button type="button" data-action="confirm-complete-task">确认完成</button>
    </div>
  </div>
</div>`;

  window.mountProjectTracker = function mountProjectTracker(host, options = {}) {
    const root = host.shadowRoot || host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + trackerStyles + trackerOfficeStyles + "</style>" + trackerTemplate;
    const getById = (id) => root.querySelector("#" + id);
    const queryAll = (selector) => root.querySelectorAll(selector);
const departments = [
    { id: "risk", name: "风控组" },
    { id: "term", name: "期现组" },
    { id: "property", name: "物管组" },
    { id: "trade", name: "贸管组" },
    { id: "info", name: "信管组" },
    { id: "insurance", name: "保险组" },
  ];
  const embeddedDepartmentId = options.department || "risk";
  const embeddedGroupName = options.groupName || "";
  const STORAGE_PREFIX = "virtual-office-project-tracker";
  const DEFAULT_PASSWORD = "600755";
  const APP_BASE = (() => {
    const pathname = window.location.pathname;
    const integrationIndex = pathname.indexOf("/integrations/");
    if (integrationIndex >= 0) return pathname.slice(0, integrationIndex);
    if (pathname === "/") return "";
    if (pathname.endsWith("/index.html")) {
      const base = pathname.slice(0, -"index.html".length - 1);
      return base === "/" ? "" : base;
    }
    return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname.replace(/\/[^/]*$/, "");
  })();
  const statusList = ["未开始", "进行中", "有风险"];
  const allProjectStatuses = ["未开始", "进行中", "已完成", "有风险"];
  const priorityList = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9"];
  const legacyPriorityMap = { "高": "P1", "中": "P4", "低": "P7" };
  const priorityRank = Object.fromEntries(priorityList.map((priority, index) => [priority, index]));
  const state = {
    currentDepartment: null,
    departmentToken: "",
    editToken: "",
    isEditMode: false,
    projects: [],
    savedProjectsSnapshot: [],
    searchInput: "",
    appliedSearch: "",
    histories: {},
    completedFilters: {},
    taskViews: {},
    sidebarOpen: false,
    authMode: "department",
    authDepartmentId: "",
    textTarget: null,
    completingTask: null,
    taskModalTarget: null,
    selectedOrderProjectId: "",
    sharedApiAvailable: false,
  };

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function storageKey(departmentId) {
    return `${STORAGE_PREFIX}:projects:${departmentId}`;
  }

  function passwordKey(departmentId) {
    return `${STORAGE_PREFIX}:password:${departmentId}`;
  }

  function defaultDepartmentProjects(departmentId) {
    const data = window.PROJECT_TRACKER_INITIAL_DATA || {};
    const departmentsData = data.departments || {};
    return clone(departmentsData[departmentId] || []);
  }

  function readLocalProjects(departmentId) {
    try {
      const stored = localStorage.getItem(storageKey(departmentId));
      return stored ? JSON.parse(stored) : defaultDepartmentProjects(departmentId);
    } catch (error) {
      console.warn("local projects fallback", error);
      return defaultDepartmentProjects(departmentId);
    }
  }

  function writeLocalProjects(departmentId, projects) {
    try {
      localStorage.setItem(storageKey(departmentId), JSON.stringify(projects));
    } catch (error) {
      console.warn("local projects save fallback", error);
    }
  }

  function hasLocalProjects(departmentId) {
    try {
      return Boolean(localStorage.getItem(storageKey(departmentId)));
    } catch {
      return false;
    }
  }

  function canUseSharedApi() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function projectsFromApiPayload(payload, departmentId) {
    const projects = Array.isArray(payload) ? payload : payload?.projects;
    return Array.isArray(projects) ? projects : defaultDepartmentProjects(departmentId);
  }

  async function readSharedProjects(departmentId) {
    if (!canUseSharedApi()) return readLocalProjects(departmentId);

    try {
      const response = await fetch(apiUrl(`/api/projects?department=${encodeURIComponent(departmentId)}`), {
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`load projects failed: ${response.status}`);
      const payload = await response.json();
      state.sharedApiAvailable = true;
      if (!payload.persisted && hasLocalProjects(departmentId)) {
        return readLocalProjects(departmentId);
      }
      const projects = projectsFromApiPayload(payload, departmentId);
      if (payload.persisted) writeLocalProjects(departmentId, projects);
      return projects;
    } catch (error) {
      state.sharedApiAvailable = false;
      console.warn("shared projects fallback", error);
      return readLocalProjects(departmentId);
    }
  }

  async function writeSharedProjects(departmentId, projects) {
    if (!canUseSharedApi()) {
      writeLocalProjects(departmentId, projects);
      return readLocalProjects(departmentId);
    }

    try {
      const response = await fetch(apiUrl(`/api/projects?department=${encodeURIComponent(departmentId)}`), {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ projects }),
      });
      if (!response.ok) throw new Error(`save projects failed: ${response.status}`);
      const savedProjects = projectsFromApiPayload(await response.json(), departmentId);
      state.sharedApiAvailable = true;
      writeLocalProjects(departmentId, savedProjects);
      return savedProjects;
    } catch (error) {
      state.sharedApiAvailable = false;
      console.warn("shared projects save fallback", error);
      writeLocalProjects(departmentId, projects);
      alert("共享保存接口不可用，本次修改只保存到了当前浏览器。请确认线上镜像已使用新版 Dockerfile，并挂载运行期数据目录。");
      return readLocalProjects(departmentId);
    }
  }

  function readLocalPassword(departmentId) {
    return localStorage.getItem(passwordKey(departmentId)) || DEFAULT_PASSWORD;
  }

  function writeLocalPassword(departmentId, password) {
    localStorage.setItem(passwordKey(departmentId), password);
  }

  function createId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function normalizePriority(priority) {
    return legacyPriorityMap[priority] || (priorityList.includes(priority) ? priority : "P4");
  }

  function priorityOptions(currentPriority) {
    const normalized = normalizePriority(currentPriority);
    return priorityList.map((priority) => `<option value="${priority}" ${priority === normalized ? "selected" : ""}>${priority}</option>`).join("");
  }

  function isOverdue(task) {
    return Boolean(!task.done && task.dueDate && task.dueDate < today());
  }

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function showError(message, error) {
    console.error(error);
    alert(message);
  }

  function apiUrl(path) {
    return `${APP_BASE}${path}`;
  }

  function canEdit() {
    return state.isEditMode;
  }

  function ensureCanEdit() {
    if (canEdit()) return true;
    alert("当前为只读模式，请点击右上角“编辑模式”并输入密码后再修改。");
    return false;
  }

  function normalizeTask(task) {
    const normalized = {
      id: task.id || createId("task"),
      content: task.content || "",
      status: task.status || "未开始",
      originalStatus: task.originalStatus || task.status || "未开始",
      priority: normalizePriority(task.priority),
      owner: task.owner || "",
      dueDate: task.dueDate || task.deadline || "",
      done: Boolean(task.done || task.status === "已完成"),
      completedAt: task.completedAt || "",
    };

    if (normalized.done) {
      normalized.status = "已完成";
    }

    return normalized;
  }

  function normalizeProject(project) {
    return {
      id: project.id || createId("project"),
      name: project.name || "未命名项目",
      owner: project.owner || "",
      status: project.status || "未开始",
      startDate: project.startDate || "",
      endDate: project.endDate || project.deadline || "",
      tasks: (project.tasks || []).map(normalizeTask),
      restoreSnapshot: project.restoreSnapshot || null,
    };
  }

  function isProjectCompleted(project) {
    return project.status === "已完成";
  }

  function splitProjects(projects) {
    return {
      ongoing: projects.filter((project) => !isProjectCompleted(project)),
      completed: projects.filter(isProjectCompleted),
    };
  }

  function prepareProjects(projects) {
    state.projects = projects.map(normalizeProject);
    state.savedProjectsSnapshot = clone(state.projects);
    state.histories = {};
    state.projects.forEach((project) => {
      state.histories[project.id] = { past: [], future: [] };
      if (!state.taskViews[project.id]) state.taskViews[project.id] = "ongoing";
    });
  }

  function headers(includeEdit) {
    const nextHeaders = {
      "content-type": "application/json",
      "x-department-token": state.departmentToken,
    };
    if (includeEdit) nextHeaders["x-edit-token"] = state.editToken;
    return nextHeaders;
  }

  function currentDepartmentName() {
    return state.currentDepartment ? state.currentDepartment.name : "";
  }

  function projectUrl() {
    return apiUrl(`/api/projects?department=${encodeURIComponent(state.currentDepartment.id)}`);
  }

  function filteredProjects() {
    const keyword = state.appliedSearch.trim().toLowerCase();
    if (!keyword) return state.projects;
    return state.projects.filter((project) => {
      return [project.name, project.owner, project.status]
        .concat((project.tasks || []).map((task) => `${task.content} ${task.owner}`))
        .some((value) => String(value || "").toLowerCase().includes(keyword));
    });
  }

  function ensureHistory(projectId) {
    if (!state.histories[projectId]) {
      state.histories[projectId] = { past: [], future: [] };
    }
    return state.histories[projectId];
  }

  function recordHistory(projectId) {
    const project = state.projects.find((item) => item.id === projectId);
    if (!project) return;
    const history = ensureHistory(projectId);
    history.past.push(clone(project));
    if (history.past.length > 30) history.past.shift();
    history.future = [];
  }

  function updateProject(projectId, mutator) {
    if (!ensureCanEdit()) return;
    const project = state.projects.find((item) => item.id === projectId);
    if (!project) return;
    recordHistory(projectId);
    mutator(project);
    render();
  }

  function undoProject(projectId) {
    if (!ensureCanEdit()) return;
    const index = state.projects.findIndex((item) => item.id === projectId);
    const history = ensureHistory(projectId);
    if (index < 0 || !history.past.length) return;
    history.future.push(clone(state.projects[index]));
    state.projects[index] = history.past.pop();
    render();
  }

  function redoProject(projectId) {
    if (!ensureCanEdit()) return;
    const index = state.projects.findIndex((item) => item.id === projectId);
    const history = ensureHistory(projectId);
    if (index < 0 || !history.future.length) return;
    history.past.push(clone(state.projects[index]));
    state.projects[index] = history.future.pop();
    render();
  }

  function renderHome() {
    const accents = ["#2563eb", "#0f766e", "#7c3aed", "#d97706", "#dc2626"];
    return `
      <section class="topbar">
        <div>
          <h1>供应链运管部数字化项目跟踪表</h1>
          <p class="subtle">请选择部门进入项目看板。</p>
        </div>
      </section>
      <section class="home-grid">
        ${departments.map((department, index) => `
          <div class="department-card" style="--accent: ${accents[index % accents.length]}">
            <div class="department-card-head">
              <div>
                <div class="department-kicker">项目看板</div>
                <div class="department-name">${escapeHtml(department.name)}</div>
                <p class="subtle">进入后默认只读，编辑需再次输入密码。</p>
              </div>
              <span class="department-index">${String(index + 1).padStart(2, "0")}</span>
            </div>
            <button type="button" data-action="enter-department" data-department-id="${department.id}">进入</button>
          </div>
        `).join("")}
      </section>
    `;
  }

  function renderModeArea() {
    if (!canEdit()) {
      return `
        <button type="button" class="mode-action secondary" data-action="open-edit-mode">编辑模式</button>
      `;
    }

    return `
      <button type="button" class="mode-action success" data-action="finish-edit">完成</button>
      <button type="button" class="mode-action danger" data-action="cancel-edit">取消</button>
      <button type="button" class="mode-action secondary" data-action="change-password">修改密码</button>
    `;
  }

  function renderTocSection(title, projects) {
    return `
      <div class="toc-section-title">${title}</div>
      ${projects.length ? projects.map((project, index) => {
        const order = index + 1;
        const selected = state.selectedOrderProjectId === project.id;
        return `
          <button type="button" class="toc-link ${selected ? "selected" : ""}" data-action="jump-project" data-project-id="${project.id}" draggable="${canEdit() ? "true" : "false"}">
            <span class="toc-order" data-action="select-project-order" data-project-id="${project.id}" title="点击两个序号可互换顺序">${order}</span>
            <span class="toc-name">${escapeHtml(project.name)}</span>
          </button>
        `;
      }).join("") : `<div class="empty">暂无项目</div>`}
    `;
  }

  function renderProjectSection(title, projects) {
    return `
      <section class="project-section">
        <div class="project-section-title">${title}</div>
        ${projects.length ? projects.map(renderProjectCard).join("") : `<div class="project-card"><div class="empty">暂无${title}。</div></div>`}
      </section>
    `;
  }

  function renderWorkspace() {
    const projects = filteredProjects();
    const groupedProjects = splitProjects(projects);
    return `
      <section class="topbar">
        <div>
          <h1>${escapeHtml(currentDepartmentName())}项目看板 <span class="mode-chip">${canEdit() ? "编辑模式" : "只读模式"}</span></h1>
          <p class="subtle">默认只读。进入编辑模式后的修改会先保存在本页，点击“完成”后保存。</p>
        </div>
        <div class="mode-area">
          ${renderModeArea()}
        </div>
      </section>

      <section class="search-row">
        <input id="projectSearch" placeholder="搜索项目名称、负责人或贴纸内容" value="${escapeHtml(state.searchInput)}" />
        <button type="button" data-action="search-projects">搜索</button>
        <button type="button" data-action="open-new-project" ${canEdit() ? "" : "disabled"}>新建项目</button>
      </section>

      <section class="workspace">
        ${state.sidebarOpen ? "" : `
          <button type="button" class="sidebar-toggle" data-action="toggle-sidebar" aria-expanded="false">
            目录
          </button>
        `}
        <aside class="panel sidebar ${state.sidebarOpen ? "open" : ""}" aria-hidden="${state.sidebarOpen ? "false" : "true"}">
          <button type="button" class="small secondary sidebar-close" data-action="toggle-sidebar">收起</button>
          ${projects.length ? `
            ${renderTocSection("在建项目", groupedProjects.ongoing)}
            ${renderTocSection("完成项目", groupedProjects.completed)}
            <div class="sidebar-tip">拖拉项目名可实现项目重新排序</div>
          ` : `<div class="empty">暂无匹配项目</div>`}
        </aside>

        <main class="project-list">
          ${projects.length ? `
            ${renderProjectSection("在建项目", groupedProjects.ongoing)}
            ${renderProjectSection("完成项目", groupedProjects.completed)}
          ` : `<div class="project-card"><div class="empty">暂无匹配项目。</div></div>`}
        </main>
      </section>
    `;
  }

  function statusOptions(currentStatus, values) {
    return values.map((status) => `<option value="${status}" ${status === currentStatus ? "selected" : ""}>${status}</option>`).join("");
  }

  function renderProjectCard(project) {
    const editable = canEdit();
    const history = ensureHistory(project.id);
    const completedProject = isProjectCompleted(project);
    const taskView = completedProject ? "completed" : (state.taskViews[project.id] || "ongoing");
    const ongoingTasks = project.tasks
      .filter((task) => !task.done)
      .sort((a, b) => (priorityRank[normalizePriority(a.priority)] ?? 99) - (priorityRank[normalizePriority(b.priority)] ?? 99));
    const filters = state.completedFilters[project.id] || { from: "", to: "" };
    const completedTasks = project.tasks
      .filter((task) => task.done)
      .filter((task) => {
        if (filters.from && (!task.completedAt || task.completedAt < filters.from)) return false;
        if (filters.to && (!task.completedAt || task.completedAt > filters.to)) return false;
        return true;
      })
      .sort((a, b) => String(b.completedAt || "").localeCompare(String(a.completedAt || "")));
    const visibleTasks = taskView === "completed" ? completedTasks : ongoingTasks;

    return `
      <article class="project-card" id="project-${project.id}"
        data-project-id="${project.id}"
        draggable="${editable ? "true" : "false"}">
        <div class="card-head">
          <div>
            <div class="project-title-row">
              <div class="project-title ${editable && !completedProject ? "editable" : ""}">
                ${escapeHtml(project.name)}
              </div>
              ${editable && !completedProject ? `<button type="button" class="small ghost edit-title-button" data-action="edit-project-title" data-project-id="${project.id}">编辑</button>` : ""}
            </div>
            <div class="meta">
              <span>负责人：${escapeHtml(project.owner) || "未填写"}</span>
              <select class="inline-select status-${escapeHtml(project.status)}"
                data-action="update-project-status"
                data-project-id="${project.id}" ${editable && !completedProject ? "" : "disabled"}>
                ${statusOptions(project.status, allProjectStatuses)}
              </select>
              <span>时间：</span>
              <input class="inline-date" type="date" value="${escapeHtml(project.startDate)}"
                data-action="update-project-start"
                data-project-id="${project.id}" ${editable && !completedProject ? "" : "disabled"} />
              <span>至</span>
              <input class="inline-date" type="date" value="${escapeHtml(project.endDate)}"
                data-action="update-project-end"
                data-project-id="${project.id}" ${editable && !completedProject ? "" : "disabled"} />
            </div>
          </div>
          ${editable ? `
            <div class="history-actions">
              ${completedProject ? `
                <button type="button" class="small success" data-action="restore-project" data-project-id="${project.id}">恢复项目</button>
              ` : `
                <button type="button" class="small ghost" title="撤回一步"
                  data-action="undo-project" data-project-id="${project.id}" ${history.past.length ? "" : "disabled"}>←</button>
                <button type="button" class="small ghost" title="前进一步"
                  data-action="redo-project" data-project-id="${project.id}" ${history.future.length ? "" : "disabled"}>→</button>
                <button type="button" class="small success" data-action="complete-project" data-project-id="${project.id}">项目完成</button>
                <button type="button" class="small danger" data-action="delete-project" data-project-id="${project.id}">删除项目</button>
              `}
            </div>
          ` : ""}
        </div>

        <section class="task-board">
          <div class="column-head">
            <div class="view-switch">
              <button type="button" class="small ${taskView === "ongoing" ? "" : "secondary"}"
                data-action="show-task-view" data-project-id="${project.id}" data-task-view="ongoing" ${completedProject ? "disabled" : ""}>进行中</button>
              <button type="button" class="small ${taskView === "completed" ? "" : "secondary"}"
                data-action="show-task-view" data-project-id="${project.id}" data-task-view="completed">已完成</button>
            </div>
            ${taskView === "completed" ? `
              <div class="complete-filter">
                <input type="date" value="${escapeHtml(filters.from)}"
                  data-action="filter-completed-from" data-project-id="${project.id}" />
                <input type="date" value="${escapeHtml(filters.to)}"
                  data-action="filter-completed-to" data-project-id="${project.id}" />
              </div>
            ` : ""}
          </div>
          ${visibleTasks.length ? `
            <div class="task-grid">
              ${visibleTasks.map((task) => renderTask(project, task)).join("")}
            </div>
          ` : `<div class="empty">${taskView === "completed" ? "暂无符合条件的已完成贴纸。" : "暂无进行中贴纸。"}</div>`}
        </section>

        ${editable && !completedProject ? `
          <div class="task-form compact">
            <button type="button" data-action="open-task-modal" data-project-id="${project.id}">添加贴纸</button>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderTask(project, task) {
    const editable = canEdit() && !isProjectCompleted(project);
    const overdue = isOverdue(task);
    return `
      <div class="note note-${escapeHtml(task.status)} priority-card-${escapeHtml(task.priority)}">
        <div class="note-top">
          ${task.done ? `<span class="inline-select status-已完成">已完成</span>` : `
            <select class="inline-select status-${escapeHtml(task.status)}"
              data-action="update-task-status"
              data-project-id="${project.id}"
              data-task-id="${task.id}" ${editable ? "" : "disabled"}>
              ${statusOptions(task.status, statusList)}
            </select>
          `}
          <div class="note-tags">
            ${overdue ? `<span class="overdue-tag">超期</span>` : ""}
            <span class="priority priority-${escapeHtml(task.priority)}">${escapeHtml(task.priority)}</span>
          </div>
        </div>
        <div class="note-content">${escapeHtml(task.content)}</div>
        <div class="note-footer">
          负责人：${escapeHtml(task.owner) || "未填写"}${task.dueDate ? ` · 完成时间：${escapeHtml(task.dueDate)}` : ""}${task.done ? ` · 实际完成：${escapeHtml(task.completedAt) || "未填写"}` : ""}
        </div>
        ${editable ? `
          <div class="actions">
            <button type="button" class="small secondary" data-action="edit-task" data-project-id="${project.id}" data-task-id="${task.id}">编辑</button>
            ${task.done ? `
              <button type="button" class="small secondary" data-action="restore-task" data-project-id="${project.id}" data-task-id="${task.id}">恢复</button>
            ` : `
              <button type="button" class="small success" data-action="start-complete-task" data-project-id="${project.id}" data-task-id="${task.id}">完成</button>
            `}
            <button type="button" class="small danger" data-action="delete-task" data-project-id="${project.id}" data-task-id="${task.id}">删除贴纸</button>
          </div>
        ` : ""}
      </div>
    `;
  }

  function render() {
    getById("app").innerHTML = state.currentDepartment ? renderWorkspace() : renderHome();
  }

  function openAuthModal(mode, departmentId) {
    state.authMode = mode;
    state.authDepartmentId = departmentId || (state.currentDepartment && state.currentDepartment.id) || "";
    const department = departments.find((item) => item.id === state.authDepartmentId);
    const modal = getById("authModal");
    const title = getById("authTitle");
    const text = getById("authText");
    const input = getById("authPassword");

    if (mode === "department") {
      title.textContent = `进入${department ? department.name : "部门"}`;
      text.textContent = "请输入部门密码。默认密码为 600755。";
      input.autocomplete = "current-password";
    } else if (mode === "edit") {
      title.textContent = "进入编辑模式";
      text.textContent = "请输入编辑密码。进入后修改内容需点击“完成”才会同步。";
      input.autocomplete = "current-password";
    } else {
      title.textContent = "修改密码";
      text.textContent = "请输入新密码。修改后部门进入和编辑模式都使用新密码。";
      input.autocomplete = "new-password";
    }

    input.value = "";
    modal.hidden = false;
    input.focus();
  }

  function closeAuthModal() {
    getById("authModal").hidden = true;
  }

  async function submitAuthModal() {
    const password = getById("authPassword").value.trim();
    if (!password) {
      alert("请输入密码。");
      return;
    }

    try {
      if (state.authMode === "department") {
        await enterDepartment(state.authDepartmentId, password);
      } else if (state.authMode === "edit") {
        await enterEditMode(password);
      } else {
        await changePassword(password);
      }
      closeAuthModal();
    } catch (error) {
      showError("密码校验失败，请确认后重试。", error);
    }
  }

  async function enterDepartment(departmentId) {
    const department = departments.find((item) => item.id === departmentId) || departments[0];
    state.currentDepartment = {
      ...department,
      name: embeddedGroupName || department.name,
    };
    state.departmentToken = "";
    state.editToken = "";
    state.isEditMode = false;
    state.sidebarOpen = false;
    state.searchInput = "";
    state.appliedSearch = "";
    await loadProjects();
  }

  async function loadProjects() {
    prepareProjects(await readSharedProjects(state.currentDepartment.id));
    render();
  }

  async function enterEditMode(password) {
    if (String(password || "") !== readLocalPassword(state.currentDepartment.id)) {
      throw new Error("edit auth failed");
    }
    state.editToken = createId("edit");
    state.isEditMode = true;
    state.savedProjectsSnapshot = clone(state.projects);
    render();
  }

  async function finishEdit() {
    if (!ensureCanEdit()) return;
    prepareProjects(await writeSharedProjects(state.currentDepartment.id, state.projects));
    state.editToken = "";
    state.isEditMode = false;
    render();
  }

  function cancelEdit() {
    if (!ensureCanEdit()) return;
    if (!confirm("确认取消当前未同步的编辑内容吗？")) return;
    state.projects = clone(state.savedProjectsSnapshot);
    state.histories = {};
    state.projects.forEach((project) => {
      state.histories[project.id] = { past: [], future: [] };
      if (!state.taskViews[project.id]) state.taskViews[project.id] = "ongoing";
    });
    state.editToken = "";
    state.isEditMode = false;
    render();
  }

  async function changePassword(newPassword) {
    if (!ensureCanEdit()) return;
    writeLocalPassword(state.currentDepartment.id, newPassword);
    alert("密码已修改。");
  }

  function openProjectModal() {
    if (!ensureCanEdit()) return;
    getById("newProjectName").value = "";
    getById("newProjectOwner").value = "";
    getById("newProjectStart").value = "";
    getById("newProjectEnd").value = "";
    getById("projectModal").hidden = false;
    getById("newProjectName").focus();
  }

  function createProject() {
    if (!ensureCanEdit()) return;
    const name = getById("newProjectName").value.trim();
    if (!name) {
      alert("请输入项目名称。");
      return;
    }

    const project = normalizeProject({
      id: createId("project"),
      name,
      owner: getById("newProjectOwner").value.trim(),
      startDate: getById("newProjectStart").value,
      endDate: getById("newProjectEnd").value,
      status: "未开始",
      tasks: [],
    });
    state.projects.unshift(project);
    state.histories[project.id] = { past: [], future: [] };
    getById("projectModal").hidden = true;
    render();
  }

  function openTextModal(target, title, text, value) {
    state.textTarget = target;
    getById("textModalTitle").textContent = title;
    getById("textModalText").textContent = text;
    getById("textModalInput").value = value || "";
    getById("textModal").hidden = false;
    getById("textModalInput").focus();
  }

  function submitTextModal() {
    const value = getById("textModalInput").value.trim();
    if (!value) {
      alert("内容不能为空。");
      return;
    }

    if (state.textTarget && state.textTarget.type === "project-title") {
      updateProject(state.textTarget.projectId, (project) => {
        project.name = value;
      });
    }
    getById("textModal").hidden = true;
  }

  function findProject(projectId) {
    return state.projects.find((project) => project.id === projectId);
  }

  function openTaskModal(projectId, taskId) {
    if (!ensureCanEdit()) return;
    const project = findProject(projectId);
    if (!project) return;
    const task = taskId ? project.tasks.find((item) => item.id === taskId) : null;
    state.taskModalTarget = { mode: task ? "edit" : "create", projectId, taskId: task ? task.id : "" };
    getById("taskModalTitle").textContent = task ? "编辑贴纸" : "添加贴纸";
    getById("taskModalText").textContent = task ? "可修改贴纸任务内容、优先级、负责人和完成时间。" : "请填写贴纸任务内容、优先级、负责人和完成时间。";
    getById("taskModalContent").value = task ? task.content : "";
    getById("taskModalPriority").innerHTML = priorityOptions(task ? task.priority : "P4");
    getById("taskModalOwner").value = task ? task.owner : "";
    getById("taskModalDueDate").value = task ? task.dueDate : "";
    getById("taskModal").hidden = false;
    getById("taskModalContent").focus();
  }

  function closeTaskModal() {
    state.taskModalTarget = null;
    getById("taskModal").hidden = true;
  }

  function insertTaskByPriority(project, task) {
    const samePriorityIndex = project.tasks.findIndex((item) => !item.done && normalizePriority(item.priority) === task.priority);
    if (samePriorityIndex >= 0) {
      project.tasks.splice(samePriorityIndex, 0, task);
      return;
    }

    const nextLowerIndex = project.tasks.findIndex((item) => !item.done && (priorityRank[normalizePriority(item.priority)] ?? 99) > (priorityRank[task.priority] ?? 99));
    if (nextLowerIndex >= 0) {
      project.tasks.splice(nextLowerIndex, 0, task);
      return;
    }

    project.tasks.push(task);
  }

  function submitTaskModal() {
    if (!ensureCanEdit()) return;
    const target = state.taskModalTarget;
    if (!target) return;
    const content = getById("taskModalContent").value.trim();
    if (!content) {
      alert("请输入贴纸任务内容。");
      return;
    }

    const priority = normalizePriority(getById("taskModalPriority").value);
    const owner = getById("taskModalOwner").value.trim();
    const dueDate = getById("taskModalDueDate").value;
    if (!owner) {
      alert("请输入负责人。");
      return;
    }
    if (!dueDate) {
      alert("请选择完成时间。");
      return;
    }

    updateProject(target.projectId, (project) => {
      if (target.mode === "edit") {
        const task = project.tasks.find((item) => item.id === target.taskId);
        if (!task) return;
        task.content = content;
        task.priority = priority;
        task.owner = owner;
        task.dueDate = dueDate;
        return;
      }

      insertTaskByPriority(project, normalizeTask({
        id: createId("task"),
        content,
        priority,
        owner,
        dueDate,
        status: "进行中",
        done: false,
      }));
    });
    closeTaskModal();
  }

  function deleteProject(projectId) {
    if (!ensureCanEdit()) return;
    if (!confirm("确认删除该项目吗？")) return;
    state.projects = state.projects.filter((project) => project.id !== projectId);
    render();
  }

  function completeProject(projectId) {
    if (!ensureCanEdit()) return;
    updateProject(projectId, (project) => {
      project.restoreSnapshot = {
        status: project.status,
        tasks: clone(project.tasks),
      };
      project.status = "已完成";
      project.tasks.forEach((task) => {
        task.originalStatus = task.status === "已完成" ? (task.originalStatus || "进行中") : task.status;
        task.status = "已完成";
        task.done = true;
        if (!task.completedAt) task.completedAt = today();
      });
      state.taskViews[project.id] = "completed";
    });
  }

  function restoreProject(projectId) {
    if (!ensureCanEdit()) return;
    updateProject(projectId, (project) => {
      const snapshot = project.restoreSnapshot;
      if (snapshot) {
        project.status = snapshot.status || "进行中";
        project.tasks = (snapshot.tasks || []).map(normalizeTask);
        project.restoreSnapshot = null;
      } else {
        project.status = "进行中";
        project.tasks.forEach((task) => {
          task.done = false;
          task.completedAt = "";
          task.status = task.originalStatus && task.originalStatus !== "已完成" ? task.originalStatus : "进行中";
        });
      }
      state.taskViews[project.id] = "ongoing";
    });
  }

  function deleteTask(projectId, taskId) {
    updateProject(projectId, (project) => {
      project.tasks = project.tasks.filter((task) => task.id !== taskId);
    });
  }

  function restoreTask(projectId, taskId) {
    updateProject(projectId, (project) => {
      const task = project.tasks.find((item) => item.id === taskId);
      if (!task) return;
      task.done = false;
      task.completedAt = "";
      task.status = task.originalStatus && task.originalStatus !== "已完成" ? task.originalStatus : "进行中";
    });
  }

  function openCompleteModal(projectId, taskId) {
    if (!ensureCanEdit()) return;
    state.completingTask = { projectId, taskId };
    getById("completeDate").value = today();
    getById("completeModal").hidden = false;
  }

  function confirmCompleteTask() {
    const completedAt = getById("completeDate").value;
    if (!completedAt) {
      alert("请选择完成时间。");
      return;
    }
    const target = state.completingTask;
    if (!target) return;
    updateProject(target.projectId, (project) => {
      const task = project.tasks.find((item) => item.id === target.taskId);
      if (!task) return;
      task.originalStatus = task.status === "已完成" ? "进行中" : task.status;
      task.status = "已完成";
      task.done = true;
      task.completedAt = completedAt;
    });
    state.completingTask = null;
    getById("completeModal").hidden = true;
  }

  function updateCompletedFilter(projectId, key, value) {
    state.completedFilters[projectId] = {
      ...(state.completedFilters[projectId] || { from: "", to: "" }),
      [key]: value,
    };
    render();
  }

  function moveProject(draggedId, targetId) {
    if (!canEdit() || draggedId === targetId) return;

    const fromIndex = state.projects.findIndex((project) => project.id === draggedId);
    const toIndex = state.projects.findIndex((project) => project.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return;

    const [project] = state.projects.splice(fromIndex, 1);
    state.projects.splice(toIndex, 0, project);
    render();
  }

  function swapProjects(firstId, secondId) {
    if (!canEdit() || !firstId || !secondId || firstId === secondId) return;
    const firstIndex = state.projects.findIndex((project) => project.id === firstId);
    const secondIndex = state.projects.findIndex((project) => project.id === secondId);
    if (firstIndex < 0 || secondIndex < 0) return;
    [state.projects[firstIndex], state.projects[secondIndex]] = [state.projects[secondIndex], state.projects[firstIndex]];
    state.selectedOrderProjectId = "";
    render();
  }

  function selectProjectOrder(projectId) {
    if (!ensureCanEdit()) return;
    if (!state.selectedOrderProjectId) {
      state.selectedOrderProjectId = projectId;
      render();
      return;
    }
    if (state.selectedOrderProjectId === projectId) {
      state.selectedOrderProjectId = "";
      render();
      return;
    }
    swapProjects(state.selectedOrderProjectId, projectId);
  }

  root.addEventListener("click", function (event) {
    if (
      state.sidebarOpen &&
      !event.target.closest(".sidebar") &&
      !event.target.closest('[data-action="toggle-sidebar"]')
    ) {
      state.sidebarOpen = false;
      render();
      return;
    }

    const orderTarget = event.target.closest(".toc-order");
    if (orderTarget) {
      selectProjectOrder(orderTarget.dataset.projectId);
      return;
    }

    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const projectId = button.dataset.projectId;
    const taskId = button.dataset.taskId;

    if (action === "enter-department") enterDepartment(button.dataset.departmentId);
    if (action === "back-home") {
      state.currentDepartment = null;
      state.departmentToken = "";
      state.editToken = "";
      state.isEditMode = false;
      state.sidebarOpen = false;
      render();
    }
    if (action === "toggle-sidebar") {
      state.sidebarOpen = !state.sidebarOpen;
      render();
    }
    if (action === "open-edit-mode") openAuthModal("edit");
    if (action === "finish-edit") finishEdit();
    if (action === "cancel-edit") cancelEdit();
    if (action === "change-password") openAuthModal("change-password");
    if (action === "close-auth") closeAuthModal();
    if (action === "submit-auth") submitAuthModal();
    if (action === "search-projects") {
      state.searchInput = getById("projectSearch").value;
      state.appliedSearch = state.searchInput;
      render();
    }
    if (action === "open-new-project") openProjectModal();
    if (action === "close-project-modal") getById("projectModal").hidden = true;
    if (action === "create-project") createProject();
    if (action === "jump-project") {
      if (event.target.closest(".toc-order")) return;
      state.sidebarOpen = false;
      render();
      requestAnimationFrame(() => {
        getById(`project-${projectId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (action === "select-project-order") selectProjectOrder(projectId);
    if (action === "show-task-view") {
      state.taskViews[projectId] = button.dataset.taskView || "ongoing";
      render();
    }
    if (action === "edit-project-title") {
      const project = findProject(projectId);
      if (project && ensureCanEdit()) {
        openTextModal({ type: "project-title", projectId: project.id }, "修改项目名称", "请输入新的项目名称。", project.name);
      }
    }
    if (action === "undo-project") undoProject(projectId);
    if (action === "redo-project") redoProject(projectId);
    if (action === "delete-project") deleteProject(projectId);
    if (action === "complete-project") completeProject(projectId);
    if (action === "restore-project") restoreProject(projectId);
    if (action === "open-task-modal") openTaskModal(projectId);
    if (action === "edit-task") openTaskModal(projectId, taskId);
    if (action === "close-task-modal") closeTaskModal();
    if (action === "submit-task-modal") submitTaskModal();
    if (action === "delete-task") deleteTask(projectId, taskId);
    if (action === "restore-task") restoreTask(projectId, taskId);
    if (action === "start-complete-task") openCompleteModal(projectId, taskId);
    if (action === "close-complete-modal") getById("completeModal").hidden = true;
    if (action === "confirm-complete-task") confirmCompleteTask();
    if (action === "close-text-modal") getById("textModal").hidden = true;
    if (action === "submit-text-modal") submitTextModal();
    if (action === "scroll-top") window.scrollTo({ top: 0, behavior: "smooth" });
  });

  root.addEventListener("dblclick", function (event) {
    const title = event.target.closest('[data-action="edit-project-title"]');
    if (!title || !ensureCanEdit()) return;
    const project = findProject(title.dataset.projectId);
    if (!project) return;
    openTextModal({ type: "project-title", projectId: project.id }, "修改项目名称", "请输入新的项目名称。", project.name);
  });

  root.addEventListener("dragstart", function (event) {
    const draggable = event.target.closest(".project-card, .toc-link");
    if (!draggable || !canEdit()) {
      event.preventDefault();
      return;
    }
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggable.dataset.projectId);
    draggable.classList.add("dragging");
  });

  root.addEventListener("dragend", function (event) {
    const draggable = event.target.closest(".project-card, .toc-link");
    if (draggable) draggable.classList.remove("dragging");
  });

  root.addEventListener("dragover", function (event) {
    const target = event.target.closest(".project-card, .toc-link");
    if (!target || !canEdit()) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });

  root.addEventListener("drop", function (event) {
    const target = event.target.closest(".project-card, .toc-link");
    if (!target || !canEdit()) return;
    event.preventDefault();
    moveProject(event.dataTransfer.getData("text/plain"), target.dataset.projectId);
  });

  root.addEventListener("change", function (event) {
    const target = event.target;
    const action = target.dataset.action;
    const projectId = target.dataset.projectId;
    const taskId = target.dataset.taskId;

    if (action === "update-project-status") {
      updateProject(projectId, (project) => { project.status = target.value; });
    }
    if (action === "update-project-start") {
      updateProject(projectId, (project) => { project.startDate = target.value; });
    }
    if (action === "update-project-end") {
      updateProject(projectId, (project) => { project.endDate = target.value; });
    }
    if (action === "update-task-status") {
      updateProject(projectId, (project) => {
        const task = project.tasks.find((item) => item.id === taskId);
        if (task) task.status = target.value;
      });
    }
    if (action === "filter-completed-from") updateCompletedFilter(projectId, "from", target.value);
    if (action === "filter-completed-to") updateCompletedFilter(projectId, "to", target.value);
  });

  root.addEventListener("input", function (event) {
    if (event.target.id === "projectSearch") {
      state.searchInput = event.target.value;
    }
  });

  root.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      if (!getById("authModal").hidden) submitAuthModal();
      if (!getById("textModal").hidden) submitTextModal();
      if (!getById("taskModal").hidden) submitTaskModal();
      if (!getById("projectModal").hidden) createProject();
    }
    if (event.key === "Escape") {
      queryAll(".modal").forEach((modal) => { modal.hidden = true; });
    }
  });

  enterDepartment(embeddedDepartmentId);
  };
})();

