"use strict";
/* ShiftSwap Board — guest demo. Synthetic data only.
   Production path on AWS Amplify:
   - Amplify Hosting serves this static frontend.
   - Amplify Auth (Cognito) would replace the "acting as" picker.
   - Amplify Data (AppSync + DynamoDB) would replace localStorage below:
     Shift and SwapRequest models with owner/manager authorization rules.
   - Amplify Functions + SES/SNS would send approval notifications.
   Conflict + overtime checks run client-side here; in production the same
   rules would be enforced server-side in an Amplify Function on approval. */

const STORE_KEY = "shiftswap-demo-v2";
const LANG_KEY = "shiftswap-lang";
const WEEKLY_HOURS_LIMIT = 48;   // Malaysia Employment Act normal-hours ceiling
const DAILY_HOURS_WARN = 12;

const I18N = {
  en: {
    tagline: "Shift swaps & leave cover for Malaysian SMEs",
    reset: "Reset demo",
    demoTitle: "Guest demo — no sign-up needed.",
    demoText: "All people, shifts and businesses below are synthetic demo data. Changes are saved only in this browser.",
    eyebrow: "Workplace efficiency · Malaysia",
    heroTitle: "Cover the shift, not the group chat.",
    heroText: "Post a shift you cannot work, offer to cover a teammate, and let a manager approve in one tap — in Bahasa Melayu, English or Chinese, from any phone.",
    postShift: "Post a shift",
    browseBoard: "Browse the board",
    point1: "Conflict checks stop double-covering before it happens",
    point2: "Overtime warnings when a week runs past 48 hours",
    point3: "One-tap roster export for payroll and the noticeboard",
    demoBusiness: "Demo business",
    demoBusinessText: "Shah Alam · 14 staff · 2 outlets",
    factOutlets: "Outlets", factDepts: "Departments",
    factDeptsVal: "Café, kitchen, delivery, retail", factLangs: "Languages",
    actingAs: "You are acting as",
    viewMode: "View",
    employeeView: "Employee",
    managerView: "Manager (approvals)",
    statShifts: "Shifts this week",
    statOpen: "Still need cover",
    statPending: "Pending approvals",
    statCoverage: "Coverage rate",
    approvalsTitle: "Manager approval queue",
    boardTitle: "Shift board",
    exportCsv: "Export roster (CSV)",
    printRoster: "Print roster",
    search: "Search name, role or note",
    department: "Department",
    allDepartments: "All departments",
    status: "Status",
    allStatuses: "All statuses",
    statusOpen: "Needs cover",
    statusSwap: "Swap requested",
    statusCovered: "Covered",
    statusApproved: "Swap approved",
    empty: "No shifts match your filters.",
    myRequests: "Requests & activity",
    howTitle: "How it works",
    how1t: "Post", how1: "An employee posts a shift they cannot work, with the reason.",
    how2t: "Offer", how2: "A teammate offers to cover, or requests a swap. Overlaps and overtime are flagged instantly.",
    how3t: "Approve", how3: "The manager approves or declines; everyone sees the final roster, ready to export.",
    footer: "ShiftSwap Board — built for the AWS Amplify Your Ideas hackathon. Synthetic demo data only; no real personal data is collected.",
    postShiftTitle: "Post a shift needing cover",
    employee: "Employee", role: "Role", date: "Date", start: "Start", end: "End",
    location: "Location", reason: "Reason / note",
    urgent: "Urgent — within 48 hours",
    cancel: "Cancel", publish: "Publish to board",
    offerCover: "Offer to cover",
    requestSwap: "Request swap",
    yourShift: "Your shift",
    alreadyRequested: "Request sent",
    coveredBy: "Covered by",
    urgentBadge: "Urgent",
    approve: "Approve", decline: "Decline",
    pending: "Pending", approved: "Approved", rejected: "Declined",
    wantsCover: "offers to cover",
    wantsSwap: "requests a swap for",
    noApprovals: "No pending requests. The roster is settled.",
    noRequests: "No requests yet. Offer to cover a shift above to see activity here.",
    toastPosted: "Shift posted to the board.",
    toastCover: "Cover offer sent for manager approval.",
    toastSwap: "Swap request sent for manager approval.",
    toastApproved: "Approved — roster updated.",
    toastDeclined: "Request declined.",
    toastReset: "Demo data reset.",
    toastOwn: "That is your own shift.",
    toastDuplicate: "You already have a pending request for this shift.",
    toastExported: "Roster exported as CSV.",
    pendingCount: "pending",
    at: "at",
    hoursShort: "hrs",
    conflictBadge: "Clashes with your other shift",
    overtimeBadge: "Overtime risk",
    conflictFlag: "Conflict: overlaps a shift this person already covers",
    overtimeFlag: "Overtime: would take this person past 48 hrs this week",
    toastConflict: "Blocked — this overlaps a shift you already cover. Nobody can be in two places at once.",
    toastConflictApprove: "Cannot approve — it overlaps a shift this person already covers.",
    toastOvertime: "Sent, with an overtime warning for the manager (past 48 hrs this week).",
    deptCafé: "Café", deptKitchen: "Kitchen", deptDelivery: "Delivery", deptRetail: "Retail"
  },
  bm: {
    tagline: "Tukar syif & ganti cuti untuk PKS Malaysia",
    reset: "Set semula demo",
    demoTitle: "Demo tetamu — tiada pendaftaran diperlukan.",
    demoText: "Semua orang, syif dan perniagaan di bawah ialah data demo sintetik. Perubahan disimpan dalam pelayar ini sahaja.",
    eyebrow: "Kecekapan tempat kerja · Malaysia",
    heroTitle: "Selesaikan syif, bukan grup chat.",
    heroText: "Siarkan syif yang anda tidak dapat bekerja, tawarkan diri untuk menggantikan rakan sekerja, dan pengurus meluluskan dengan satu ketikan — dalam Bahasa Melayu, English atau Bahasa Cina, dari mana-mana telefon.",
    postShift: "Siarkan syif",
    browseBoard: "Lihat papan syif",
    point1: "Semakan konflik menghalang penggantian berganda sebelum ia berlaku",
    point2: "Amaran kerja lebih masa apabila seminggu melebihi 48 jam",
    point3: "Eksport jadual satu ketikan untuk gaji dan papan notis",
    demoBusiness: "Perniagaan demo",
    demoBusinessText: "Shah Alam · 14 kakitangan · 2 cawangan",
    factOutlets: "Cawangan", factDepts: "Jabatan",
    factDeptsVal: "Kafe, dapur, penghantaran, runcit", factLangs: "Bahasa",
    actingAs: "Anda bertindak sebagai",
    viewMode: "Paparan",
    employeeView: "Pekerja",
    managerView: "Pengurus (kelulusan)",
    statShifts: "Syif minggu ini",
    statOpen: "Masih perlu pengganti",
    statPending: "Menunggu kelulusan",
    statCoverage: "Kadar liputan",
    approvalsTitle: "Barisan kelulusan pengurus",
    boardTitle: "Papan syif",
    exportCsv: "Eksport jadual (CSV)",
    printRoster: "Cetak jadual",
    search: "Cari nama, peranan atau nota",
    department: "Jabatan",
    allDepartments: "Semua jabatan",
    status: "Status",
    allStatuses: "Semua status",
    statusOpen: "Perlu pengganti",
    statusSwap: "Tukaran diminta",
    statusCovered: "Sudah diganti",
    statusApproved: "Tukaran diluluskan",
    empty: "Tiada syif sepadan dengan penapis anda.",
    myRequests: "Permintaan & aktiviti",
    howTitle: "Cara ia berfungsi",
    how1t: "Siarkan", how1: "Pekerja menyiarkan syif yang tidak dapat dihadiri, beserta sebab.",
    how2t: "Tawarkan", how2: "Rakan sekerja menawarkan diri untuk mengganti, atau meminta tukaran. Pertindihan dan kerja lebih masa ditanda serta-merta.",
    how3t: "Luluskan", how3: "Pengurus meluluskan atau menolak; semua orang melihat jadual akhir, sedia untuk dieksport.",
    footer: "ShiftSwap Board — dibina untuk hackathon AWS Amplify Your Ideas. Data demo sintetik sahaja; tiada data peribadi sebenar dikumpul.",
    postShiftTitle: "Siarkan syif yang perlu pengganti",
    employee: "Pekerja", role: "Peranan", date: "Tarikh", start: "Mula", end: "Tamat",
    location: "Lokasi", reason: "Sebab / nota",
    urgent: "Segera — dalam 48 jam",
    cancel: "Batal", publish: "Siarkan ke papan",
    offerCover: "Tawar ganti",
    requestSwap: "Minta tukar",
    yourShift: "Syif anda",
    alreadyRequested: "Permintaan dihantar",
    coveredBy: "Diganti oleh",
    urgentBadge: "Segera",
    approve: "Luluskan", decline: "Tolak",
    pending: "Menunggu", approved: "Diluluskan", rejected: "Ditolak",
    wantsCover: "menawarkan diri menggantikan",
    wantsSwap: "meminta tukaran untuk",
    noApprovals: "Tiada permintaan menunggu. Jadual telah ditetapkan.",
    noRequests: "Belum ada permintaan. Tawarkan diri menggantikan syif di atas untuk melihat aktiviti di sini.",
    toastPosted: "Syif disiarkan ke papan.",
    toastCover: "Tawaran ganti dihantar untuk kelulusan pengurus.",
    toastSwap: "Permintaan tukar dihantar untuk kelulusan pengurus.",
    toastApproved: "Diluluskan — jadual dikemas kini.",
    toastDeclined: "Permintaan ditolak.",
    toastReset: "Data demo diset semula.",
    toastOwn: "Itu syif anda sendiri.",
    toastDuplicate: "Anda sudah mempunyai permintaan menunggu untuk syif ini.",
    toastExported: "Jadual dieksport sebagai CSV.",
    pendingCount: "menunggu",
    at: "di",
    hoursShort: "jam",
    conflictBadge: "Bertindih dengan syif lain anda",
    overtimeBadge: "Risiko kerja lebih masa",
    conflictFlag: "Konflik: bertindih dengan syif yang sudah diganti oleh orang ini",
    overtimeFlag: "Kerja lebih masa: akan melebihi 48 jam minggu ini bagi orang ini",
    toastConflict: "Disekat — syif ini bertindih dengan syif yang sudah anda ganti. Tiada siapa boleh berada di dua tempat serentak.",
    toastConflictApprove: "Tidak boleh diluluskan — bertindih dengan syif yang sudah diganti oleh orang ini.",
    toastOvertime: "Dihantar, dengan amaran kerja lebih masa untuk pengurus (melebihi 48 jam minggu ini).",
    deptCafé: "Kafe", deptKitchen: "Dapur", deptDelivery: "Penghantaran", deptRetail: "Runcit"
  },
  zh: {
    tagline: "为马来西亚中小企业而设的换班与顶班板",
    reset: "重置演示",
    demoTitle: "访客演示 — 无需注册。",
    demoText: "以下所有人物、班次与商家均为合成演示数据。更改仅保存在此浏览器中。",
    eyebrow: "职场效率 · 马来西亚",
    heroTitle: "解决班次，而不是群聊。",
    heroText: "发布你无法上班的班次，主动为同事顶班，经理一键批准——支持马来语、英语和中文，任何手机都能用。",
    postShift: "发布班次",
    browseBoard: "浏览班次板",
    point1: "冲突检测提前阻止一人同时顶两个班",
    point2: "一周超过 48 小时即发出加班警告",
    point3: "一键导出排班表，用于发薪与张贴公告栏",
    demoBusiness: "演示商家",
    demoBusinessText: "莎阿南 · 14 名员工 · 2 家分店",
    factOutlets: "分店", factDepts: "部门",
    factDeptsVal: "咖啡馆、厨房、配送、零售", factLangs: "语言",
    actingAs: "你当前扮演",
    viewMode: "视图",
    employeeView: "员工",
    managerView: "经理（审批）",
    statShifts: "本周班次",
    statOpen: "仍需顶班",
    statPending: "待审批",
    statCoverage: "覆盖率",
    approvalsTitle: "经理审批队列",
    boardTitle: "班次板",
    exportCsv: "导出排班表 (CSV)",
    printRoster: "打印排班表",
    search: "搜索姓名、岗位或备注",
    department: "部门",
    allDepartments: "所有部门",
    status: "状态",
    allStatuses: "所有状态",
    statusOpen: "需要顶班",
    statusSwap: "已申请换班",
    statusCovered: "已有人顶班",
    statusApproved: "换班已批准",
    empty: "没有符合筛选条件的班次。",
    myRequests: "申请与动态",
    howTitle: "使用方式",
    how1t: "发布", how1: "员工发布自己无法上班的班次，并说明原因。",
    how2t: "顶班", how2: "同事主动顶班或申请换班。时间冲突与加班风险会即时标记。",
    how3t: "批准", how3: "经理批准或拒绝；所有人看到最终排班表，可直接导出。",
    footer: "ShiftSwap Board — 为 AWS Amplify Your Ideas 黑客松而建。仅使用合成演示数据，不收集任何真实个人资料。",
    postShiftTitle: "发布需要顶班的班次",
    employee: "员工", role: "岗位", date: "日期", start: "开始", end: "结束",
    location: "地点", reason: "原因 / 备注",
    urgent: "紧急 — 48 小时内",
    cancel: "取消", publish: "发布到班次板",
    offerCover: "主动顶班",
    requestSwap: "申请换班",
    yourShift: "你的班次",
    alreadyRequested: "已发送申请",
    coveredBy: "顶班人",
    urgentBadge: "紧急",
    approve: "批准", decline: "拒绝",
    pending: "待审批", approved: "已批准", rejected: "已拒绝",
    wantsCover: "主动为以下班次顶班",
    wantsSwap: "申请换以下班次",
    noApprovals: "没有待审批的申请。排班已定。",
    noRequests: "暂无申请。在上方主动顶班后，动态会显示在这里。",
    toastPosted: "班次已发布到班次板。",
    toastCover: "顶班申请已发送，等待经理批准。",
    toastSwap: "换班申请已发送，等待经理批准。",
    toastApproved: "已批准 — 排班表已更新。",
    toastDeclined: "申请已拒绝。",
    toastReset: "演示数据已重置。",
    toastOwn: "这是你自己的班次。",
    toastDuplicate: "你已为这个班次提交过待审批申请。",
    toastExported: "排班表已导出为 CSV。",
    pendingCount: "待审批",
    at: "于",
    hoursShort: "小时",
    conflictBadge: "与你的另一个班次冲突",
    overtimeBadge: "加班风险",
    conflictFlag: "冲突：与此人已顶的班次时间重叠",
    overtimeFlag: "加班：将使此人本周超过 48 小时",
    toastConflict: "已阻止 — 该班次与你已顶的班次时间重叠。一个人不能同时出现在两个地方。",
    toastConflictApprove: "无法批准 — 与此人已顶的班次时间重叠。",
    toastOvertime: "已发送，并附带给经理的加班警告（本周超过 48 小时）。",
    deptCafé: "咖啡馆", deptKitchen: "厨房", deptDelivery: "配送", deptRetail: "零售"
  }
};

const STAFF = [
  "Aina Rahman", "Wei Lun Tan", "Priya Nair", "Farid Hassan",
  "Mei Chen Lim", "Arun Kumar", "Siti Aminah", "Jason Wong",
  "Nurul Izzah", "Kavitha Raj", "Daniel Ong", "Hafiz Abdullah"
];

function isoOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function seedState() {
  const shifts = [
    { id: "s1", employee: "Aina Rahman", role: "Barista", dept: "Café", date: isoOffset(1), start: "07:00", end: "15:00", location: "Shah Alam outlet", note: "Clinic appointment in the morning.", status: "open", urgent: true, coveredBy: null },
    { id: "s2", employee: "Wei Lun Tan", role: "Kitchen assistant", dept: "Kitchen", date: isoOffset(2), start: "10:00", end: "18:00", location: "Shah Alam outlet", note: "Family kenduri in Klang.", status: "open", urgent: false, coveredBy: null },
    { id: "s3", employee: "Priya Nair", role: "Cashier", dept: "Retail", date: isoOffset(3), start: "09:00", end: "17:00", location: "Subang outlet", note: "Can swap for a weekend shift instead.", status: "swap_requested", urgent: false, coveredBy: null },
    { id: "s4", employee: "Farid Hassan", role: "Delivery rider", dept: "Delivery", date: isoOffset(1), start: "11:00", end: "19:00", location: "Shah Alam outlet", note: "Motorcycle in workshop.", status: "covered", urgent: true, coveredBy: "Hafiz Abdullah" },
    { id: "s5", employee: "Mei Chen Lim", role: "Barista", dept: "Café", date: isoOffset(4), start: "15:00", end: "23:00", location: "Subang outlet", note: "Evening class presentation.", status: "open", urgent: false, coveredBy: null },
    { id: "s6", employee: "Arun Kumar", role: "Cook", dept: "Kitchen", date: isoOffset(5), start: "07:00", end: "15:00", location: "Shah Alam outlet", note: "Annual leave — one day only.", status: "open", urgent: false, coveredBy: null },
    { id: "s7", employee: "Siti Aminah", role: "Cashier", dept: "Retail", date: isoOffset(6), start: "09:00", end: "17:00", location: "Subang outlet", note: "Child's school event.", status: "approved", urgent: false, coveredBy: "Nurul Izzah" },
    { id: "s8", employee: "Jason Wong", role: "Delivery rider", dept: "Delivery", date: isoOffset(2), start: "17:00", end: "23:00", location: "Subang outlet", note: "Happy to swap for a morning run.", status: "open", urgent: false, coveredBy: null },
    /* Overlaps s4 (Hafiz already covers 11:00–19:00 that day): demonstrates
       the double-cover block when acting as Hafiz Abdullah. */
    { id: "s9", employee: "Daniel Ong", role: "Cashier", dept: "Retail", date: isoOffset(1), start: "12:00", end: "20:00", location: "Subang outlet", note: "Driving test in the afternoon.", status: "open", urgent: false, coveredBy: null }
  ];
  const requests = [
    { id: "r1", shiftId: "s3", requester: "Kavitha Raj", type: "swap", status: "pending", created: isoOffset(0) },
    { id: "r2", shiftId: "s4", requester: "Hafiz Abdullah", type: "cover", status: "approved", created: isoOffset(-1) }
  ];
  return { shifts, requests };
}

const storage = typeof localStorage !== "undefined" ? localStorage : { getItem: () => null, setItem: () => {} };
let lang = ["en", "bm", "zh"].includes(storage.getItem(LANG_KEY)) ? storage.getItem(LANG_KEY) : "en";
let state = loadState();
let currentUser = STAFF[0];
let viewMode = "employee";

function loadState() {
  try {
    const raw = storage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.shifts) && Array.isArray(parsed.requests)) return parsed;
    }
  } catch (e) { /* fall through to seed */ }
  return seedState();
}
function saveState() { storage.setItem(STORE_KEY, JSON.stringify(state)); }
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  const locale = lang === "bm" ? "ms-MY" : lang === "zh" ? "zh-CN" : "en-MY";
  return d.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
}
function statusLabel(status) {
  return { open: t("statusOpen"), swap_requested: t("statusSwap"), covered: t("statusCovered"), approved: t("statusApproved") }[status] || status;
}
function deptLabel(dept) { return t("dept" + dept) !== "dept" + dept ? t("dept" + dept) : dept; }
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { el.hidden = true; }, 4200);
}

/* ---- Conflict & overtime engine ---- */
function toMinutes(hhmm) {
  const [h, m] = String(hhmm).split(":").map(Number);
  return h * 60 + (m || 0);
}
function shiftHours(s) {
  let mins = toMinutes(s.end) - toMinutes(s.start);
  if (mins <= 0) mins += 24 * 60; // overnight shift
  return mins / 60;
}
function overlaps(a, b) {
  if (a.date !== b.date) return false;
  return toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);
}
/* Shifts a person is committed to work: ones they cover / swapped into.
   Their own posted shift is excluded — they are trying to give it away. */
function commitments(person, excludeShiftId) {
  return state.shifts.filter(s =>
    s.id !== excludeShiftId && s.coveredBy === person &&
    (s.status === "covered" || s.status === "approved"));
}
function findConflict(person, shift) {
  return commitments(person, shift.id).find(s => overlaps(s, shift)) || null;
}
function weekKey(iso) {
  const d = new Date(iso + "T00:00:00");
  const day = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10);
}
function weeklyHours(person, aroundIso, excludeShiftId) {
  const wk = weekKey(aroundIso);
  return commitments(person, excludeShiftId)
    .filter(s => weekKey(s.date) === wk)
    .reduce((sum, s) => sum + shiftHours(s), 0);
}
function overtimeRisk(person, shift) {
  const projected = weeklyHours(person, shift.date, shift.id) + shiftHours(shift);
  const sameDay = commitments(person, shift.id)
    .filter(s => s.date === shift.date)
    .reduce((sum, s) => sum + shiftHours(s), 0) + shiftHours(shift);
  return projected > WEEKLY_HOURS_LIMIT || sameDay > DAILY_HOURS_WARN;
}

function applyI18n() {
  document.documentElement.lang = lang === "bm" ? "ms" : lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
    b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
  });
  const dept = document.getElementById("deptFilter");
  [...dept.options].forEach(o => {
    if (o.value !== "all") o.textContent = deptLabel(o.value);
  });
}

function renderStats() {
  const total = state.shifts.length;
  const open = state.shifts.filter(s => s.status === "open" || s.status === "swap_requested").length;
  const pending = state.requests.filter(r => r.status === "pending").length;
  const resolved = state.shifts.filter(s => s.status === "covered" || s.status === "approved").length;
  document.getElementById("statShifts").textContent = total;
  document.getElementById("statOpen").textContent = open;
  document.getElementById("statPending").textContent = pending;
  document.getElementById("statCoverage").textContent = total ? Math.round((resolved / total) * 100) + "%" : "–";
}

function hasPending(shiftId, requester) {
  return state.requests.some(r => r.shiftId === shiftId && r.requester === requester && r.status === "pending");
}

function renderBoard() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const dept = document.getElementById("deptFilter").value;
  const status = document.getElementById("statusFilter").value;
  const grid = document.getElementById("shiftGrid");
  const list = state.shifts
    .filter(s => dept === "all" || s.dept === dept)
    .filter(s => status === "all" || s.status === status)
    .filter(s => !q || (s.employee + " " + s.role + " " + s.note + " " + s.location).toLowerCase().includes(q))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

  document.getElementById("emptyState").hidden = list.length > 0;
  grid.innerHTML = list.map(s => {
    const mine = s.employee === currentUser;
    const requested = hasPending(s.id, currentUser);
    const actionable = (s.status === "open" || s.status === "swap_requested") && !mine && !requested;
    const conflict = actionable && findConflict(currentUser, s);
    const overtime = actionable && !conflict && overtimeRisk(currentUser, s);
    const flags = [
      s.urgent && s.status === "open" ? `<span class="badge urgent-badge">${esc(t("urgentBadge"))}</span>` : "",
      conflict ? `<span class="badge conflict-badge">${esc(t("conflictBadge"))}</span>` : "",
      overtime ? `<span class="badge overtime-badge">${esc(t("overtimeBadge"))}</span>` : ""
    ].join("");
    return `<article class="card${s.urgent && s.status === "open" ? " urgent" : ""}">
      <div class="card-top">
        <h3>${esc(s.role)}<span class="who">${esc(s.employee)}</span></h3>
        <span class="badge ${esc(s.status)}">${esc(statusLabel(s.status))}</span>
      </div>
      <div class="when">
        <span class="date">${esc(fmtDate(s.date))}</span>
        <span class="time">${esc(s.start)}–${esc(s.end)}</span>
        <span class="hours">${shiftHours(s)} ${esc(t("hoursShort"))}</span>
      </div>
      <p class="meta">${esc(s.location)} · ${esc(deptLabel(s.dept))}</p>
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}
      ${flags ? `<div class="card-flags">${flags}</div>` : ""}
      ${s.coveredBy ? `<p class="covered-by">${esc(t("coveredBy"))}: ${esc(s.coveredBy)}</p>` : ""}
      <div class="card-actions">
        ${mine ? `<button class="btn ghost small" disabled>${esc(t("yourShift"))}</button>` : ""}
        ${requested ? `<button class="btn ghost small" disabled>${esc(t("alreadyRequested"))}</button>` : ""}
        ${actionable ? `
          <button class="btn primary small" data-action="cover" data-id="${esc(s.id)}">${esc(t("offerCover"))}</button>
          <button class="btn secondary small" data-action="swap" data-id="${esc(s.id)}">${esc(t("requestSwap"))}</button>` : ""}
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", () => createRequest(btn.dataset.id, btn.dataset.action));
  });
}

function shiftSummary(s) {
  return `${s.role} · ${fmtDate(s.date)} ${s.start}–${s.end} ${t("at")} ${s.location} (${s.employee})`;
}

function renderApprovals() {
  const panel = document.getElementById("approvalsPanel");
  panel.hidden = viewMode !== "manager";
  const pending = state.requests.filter(r => r.status === "pending");
  document.getElementById("approvalCount").textContent = pending.length + " " + t("pendingCount");
  const list = document.getElementById("approvalsList");
  if (!pending.length) { list.innerHTML = `<p class="empty">${esc(t("noApprovals"))}</p>`; return; }
  list.innerHTML = pending.map(r => {
    const s = state.shifts.find(x => x.id === r.shiftId);
    if (!s) return "";
    const verb = r.type === "cover" ? t("wantsCover") : t("wantsSwap");
    const conflict = findConflict(r.requester, s);
    const overtime = !conflict && overtimeRisk(r.requester, s);
    return `<div class="approval">
      <div><strong>${esc(r.requester)}</strong> ${esc(verb)}<br><span class="meta">${esc(shiftSummary(s))}</span>
      ${conflict ? `<span class="flag-line conflict">${esc(t("conflictFlag"))} (${esc(fmtDate(conflict.date))} ${esc(conflict.start)}–${esc(conflict.end)})</span>` : ""}
      ${overtime ? `<span class="flag-line overtime">${esc(t("overtimeFlag"))}</span>` : ""}
      </div>
      <div class="actions">
        <button class="btn approve small" data-approve="${esc(r.id)}">${esc(t("approve"))}</button>
        <button class="btn decline small" data-decline="${esc(r.id)}">${esc(t("decline"))}</button>
      </div>
    </div>`;
  }).join("");
  list.querySelectorAll("[data-approve]").forEach(b => b.addEventListener("click", () => decide(b.dataset.approve, true)));
  list.querySelectorAll("[data-decline]").forEach(b => b.addEventListener("click", () => decide(b.dataset.decline, false)));
}

function renderRequests() {
  const list = document.getElementById("requestList");
  if (!state.requests.length) { list.innerHTML = `<p class="empty">${esc(t("noRequests"))}</p>`; return; }
  const sorted = [...state.requests].reverse();
  list.innerHTML = sorted.map(r => {
    const s = state.shifts.find(x => x.id === r.shiftId);
    if (!s) return "";
    const verb = r.type === "cover" ? t("wantsCover") : t("wantsSwap");
    return `<div class="request">
      <div><strong>${esc(r.requester)}</strong> ${esc(verb)}<br><span class="meta">${esc(shiftSummary(s))}</span></div>
      <span class="badge ${esc(r.status)}">${esc(t(r.status))}</span>
    </div>`;
  }).join("");
}

function render() {
  applyI18n();
  renderStats();
  renderApprovals();
  renderBoard();
  renderRequests();
}

function createRequest(shiftId, type) {
  const shift = state.shifts.find(s => s.id === shiftId);
  if (!shift) return;
  if (shift.employee === currentUser) { toast(t("toastOwn")); return; }
  if (hasPending(shiftId, currentUser)) { toast(t("toastDuplicate")); return; }
  if (findConflict(currentUser, shift)) { toast(t("toastConflict")); return; }
  const overtime = overtimeRisk(currentUser, shift);
  state.requests.push({
    id: "r" + Date.now().toString(36),
    shiftId, requester: currentUser, type,
    status: "pending", created: isoOffset(0)
  });
  if (type === "swap" && shift.status === "open") shift.status = "swap_requested";
  saveState();
  render();
  toast(overtime ? t("toastOvertime") : type === "cover" ? t("toastCover") : t("toastSwap"));
}

function decide(requestId, approve) {
  const req = state.requests.find(r => r.id === requestId);
  if (!req || req.status !== "pending") return;
  const shift = state.shifts.find(s => s.id === req.shiftId);
  if (approve && shift && findConflict(req.requester, shift)) {
    toast(t("toastConflictApprove"));
    return;
  }
  req.status = approve ? "approved" : "rejected";
  if (approve && shift) {
    shift.status = req.type === "cover" ? "covered" : "approved";
    shift.coveredBy = req.requester;
    state.requests.forEach(r => {
      if (r.shiftId === shift.id && r.id !== req.id && r.status === "pending") r.status = "rejected";
    });
  }
  if (!approve && shift && shift.status === "swap_requested" &&
      !state.requests.some(r => r.shiftId === shift.id && r.status === "pending")) {
    shift.status = "open";
  }
  saveState();
  render();
  toast(approve ? t("toastApproved") : t("toastDeclined"));
}

/* Final roster: who actually works each shift after approvals. */
function rosterRows() {
  return [...state.shifts]
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))
    .map(s => ({
      date: s.date, start: s.start, end: s.end, hours: shiftHours(s),
      role: s.role, department: s.dept, location: s.location,
      scheduled: s.employee,
      working: (s.status === "covered" || s.status === "approved") && s.coveredBy ? s.coveredBy : s.employee,
      status: s.status, note: s.note || ""
    }));
}

function exportCsv() {
  const header = ["date", "start", "end", "hours", "role", "department", "location", "scheduled_employee", "working_employee", "status", "note"];
  const rows = rosterRows().map(r => [r.date, r.start, r.end, r.hours, r.role, r.department, r.location, r.scheduled, r.working, r.status, r.note]);
  const csv = "﻿" + [header, ...rows]
    .map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(","))
    .join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "shiftswap-roster.csv";
  a.click();
  URL.revokeObjectURL(a.href);
  toast(t("toastExported"));
}

function init() {
  const userSelect = document.getElementById("currentUser");
  const empSelect = document.getElementById("fEmployee");
  STAFF.forEach(name => {
    userSelect.add(new Option(name, name));
    empSelect.add(new Option(name, name));
  });
  userSelect.value = currentUser;
  document.getElementById("fDate").value = isoOffset(1);
  document.getElementById("fDate").min = isoOffset(0);

  userSelect.addEventListener("change", () => { currentUser = userSelect.value; render(); });
  document.getElementById("viewMode").addEventListener("change", e => { viewMode = e.target.value; render(); });
  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      storage.setItem(LANG_KEY, lang);
      render();
    });
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    state = seedState();
    saveState();
    render();
    toast(t("toastReset"));
  });
  ["searchInput", "deptFilter", "statusFilter"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderBoard);
    document.getElementById(id).addEventListener("change", renderBoard);
  });
  document.getElementById("exportBtn").addEventListener("click", exportCsv);
  document.getElementById("printBtn").addEventListener("click", () => window.print());

  const dialog = document.getElementById("shiftDialog");
  document.getElementById("addShiftBtn").addEventListener("click", () => {
    empSelect.value = currentUser;
    dialog.showModal();
  });
  document.getElementById("cancelShift").addEventListener("click", () => dialog.close());
  document.getElementById("shiftForm").addEventListener("submit", e => {
    e.preventDefault();
    state.shifts.push({
      id: "s" + Date.now().toString(36),
      employee: empSelect.value,
      role: document.getElementById("fRole").value.trim(),
      dept: document.getElementById("fDept").value,
      date: document.getElementById("fDate").value,
      start: document.getElementById("fStart").value,
      end: document.getElementById("fEnd").value,
      location: document.getElementById("fLocation").value.trim(),
      note: document.getElementById("fNote").value.trim(),
      status: "open",
      urgent: document.getElementById("fUrgent").checked,
      coveredBy: null
    });
    saveState();
    dialog.close();
    e.target.reset();
    document.getElementById("fDate").value = isoOffset(1);
    render();
    toast(t("toastPosted"));
  });

  render();
}

if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", init);

/* Exported for local logic tests under Node; ignored in the browser. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { I18N, seedState, overlaps, shiftHours, findConflict, overtimeRisk, weeklyHours, rosterRows, _setState: s => { state = s; } };
}
