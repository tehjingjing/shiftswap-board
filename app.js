"use strict";
/* ShiftSwap Board — guest demo. Synthetic data only.
   Production path on AWS Amplify:
   - Amplify Hosting serves this static frontend.
   - Amplify Auth (Cognito) would replace the "acting as" picker.
   - Amplify Data (AppSync + DynamoDB) would replace localStorage below:
     Shift and SwapRequest models with owner/manager authorization rules.
   - Amplify Functions + SES/SNS would send approval notifications. */

const STORE_KEY = "shiftswap-demo-v1";
const LANG_KEY = "shiftswap-lang";

const I18N = {
  en: {
    tagline: "Shift swaps & leave cover for Malaysian SMEs",
    reset: "Reset demo",
    demoTitle: "Guest demo — no sign-up needed.",
    demoText: "All people, shifts and businesses below are synthetic demo data. Changes are saved only in this browser.",
    eyebrow: "Workplace efficiency · Malaysia",
    heroTitle: "Cover the shift, not the group chat.",
    heroText: "Post a shift you cannot work, offer to cover a teammate, and let a manager approve in one tap — in Bahasa Melayu or English, from any phone.",
    postShift: "+ Post a shift",
    browseBoard: "Browse the board",
    demoBusiness: "Demo business",
    demoBusinessText: "14 staff · 2 outlets · café, kitchen & delivery shifts",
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
    exportCsv: "Export CSV",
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
    how1t: "Post", how1: " — an employee posts a shift they cannot work, with the reason.",
    how2t: "Offer", how2: " — a teammate offers to cover, or requests a swap.",
    how3t: "Approve", how3: " — the manager approves or declines; everyone sees the final roster.",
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
    noApprovals: "No pending requests. 🎉",
    noRequests: "No requests yet. Offer to cover a shift above to see activity here.",
    toastPosted: "Shift posted to the board.",
    toastCover: "Cover offer sent for manager approval.",
    toastSwap: "Swap request sent for manager approval.",
    toastApproved: "Approved — roster updated.",
    toastDeclined: "Request declined.",
    toastReset: "Demo data reset.",
    toastOwn: "That is your own shift.",
    toastDuplicate: "You already have a pending request for this shift.",
    pendingCount: "pending",
    at: "at"
  },
  bm: {
    tagline: "Tukar syif & ganti cuti untuk PKS Malaysia",
    reset: "Set semula demo",
    demoTitle: "Demo tetamu — tiada pendaftaran diperlukan.",
    demoText: "Semua orang, syif dan perniagaan di bawah ialah data demo sintetik. Perubahan disimpan dalam pelayar ini sahaja.",
    eyebrow: "Kecekapan tempat kerja · Malaysia",
    heroTitle: "Selesaikan syif, bukan grup chat.",
    heroText: "Siarkan syif yang anda tidak dapat bekerja, tawarkan diri untuk menggantikan rakan sekerja, dan pengurus meluluskan dengan satu ketikan — dalam Bahasa Melayu atau English, dari mana-mana telefon.",
    postShift: "+ Siarkan syif",
    browseBoard: "Lihat papan syif",
    demoBusiness: "Perniagaan demo",
    demoBusinessText: "14 kakitangan · 2 cawangan · syif kafe, dapur & penghantaran",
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
    exportCsv: "Eksport CSV",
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
    how1t: "Siarkan", how1: " — pekerja menyiarkan syif yang tidak dapat dihadiri, beserta sebab.",
    how2t: "Tawarkan", how2: " — rakan sekerja menawarkan diri untuk mengganti, atau meminta tukaran.",
    how3t: "Luluskan", how3: " — pengurus meluluskan atau menolak; semua orang melihat jadual akhir.",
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
    noApprovals: "Tiada permintaan menunggu. 🎉",
    noRequests: "Belum ada permintaan. Tawarkan diri menggantikan syif di atas untuk melihat aktiviti di sini.",
    toastPosted: "Syif disiarkan ke papan.",
    toastCover: "Tawaran ganti dihantar untuk kelulusan pengurus.",
    toastSwap: "Permintaan tukar dihantar untuk kelulusan pengurus.",
    toastApproved: "Diluluskan — jadual dikemas kini.",
    toastDeclined: "Permintaan ditolak.",
    toastReset: "Data demo diset semula.",
    toastOwn: "Itu syif anda sendiri.",
    toastDuplicate: "Anda sudah mempunyai permintaan menunggu untuk syif ini.",
    pendingCount: "menunggu",
    at: "di"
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
    { id: "s8", employee: "Jason Wong", role: "Delivery rider", dept: "Delivery", date: isoOffset(2), start: "17:00", end: "23:00", location: "Subang outlet", note: "Happy to swap for a morning run.", status: "open", urgent: false, coveredBy: null }
  ];
  const requests = [
    { id: "r1", shiftId: "s3", requester: "Kavitha Raj", type: "swap", status: "pending", created: isoOffset(0) },
    { id: "r2", shiftId: "s4", requester: "Hafiz Abdullah", type: "cover", status: "approved", created: isoOffset(-1) }
  ];
  return { shifts, requests };
}

let lang = localStorage.getItem(LANG_KEY) || "en";
let state = loadState();
let currentUser = STAFF[0];
let viewMode = "employee";

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.shifts) && Array.isArray(parsed.requests)) return parsed;
    }
  } catch (e) { /* fall through to seed */ }
  return seedState();
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(lang === "bm" ? "ms-MY" : "en-MY", { weekday: "short", day: "numeric", month: "short" });
}
function statusLabel(status) {
  return { open: t("statusOpen"), swap_requested: t("statusSwap"), covered: t("statusCovered"), approved: t("statusApproved") }[status] || status;
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { el.hidden = true; }, 3200);
}

function applyI18n() {
  document.documentElement.lang = lang === "bm" ? "ms" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.getElementById("langToggle").textContent = lang === "en" ? "BM" : "EN";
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
    return `<article class="card${s.urgent && s.status === "open" ? " urgent" : ""}">
      <div class="card-top">
        <h3>${esc(s.role)} · ${esc(s.employee)}</h3>
        <span class="badge ${esc(s.status)}">${esc(statusLabel(s.status))}</span>
      </div>
      <p class="meta">📅 ${esc(fmtDate(s.date))} · 🕘 ${esc(s.start)}–${esc(s.end)}<br>📍 ${esc(s.location)} · ${esc(s.dept)}</p>
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}
      ${s.urgent && s.status === "open" ? `<span class="badge urgent-badge">${esc(t("urgentBadge"))}</span>` : ""}
      ${s.coveredBy ? `<p class="covered-by">✓ ${esc(t("coveredBy"))} ${esc(s.coveredBy)}</p>` : ""}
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
    return `<div class="approval">
      <div><strong>${esc(r.requester)}</strong> ${esc(verb)}<br><span class="meta">${esc(shiftSummary(s))}</span></div>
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
  state.requests.push({
    id: "r" + Date.now().toString(36),
    shiftId, requester: currentUser, type,
    status: "pending", created: isoOffset(0)
  });
  if (type === "swap" && shift.status === "open") shift.status = "swap_requested";
  saveState();
  render();
  toast(type === "cover" ? t("toastCover") : t("toastSwap"));
}

function decide(requestId, approve) {
  const req = state.requests.find(r => r.id === requestId);
  if (!req || req.status !== "pending") return;
  const shift = state.shifts.find(s => s.id === req.shiftId);
  req.status = approve ? "approved" : "rejected";
  if (approve && shift) {
    shift.status = req.type === "cover" ? "covered" : "approved";
    shift.coveredBy = req.requester;
    // Other pending requests for this shift are no longer needed.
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

function exportCsv() {
  const rows = [["employee", "role", "department", "date", "start", "end", "location", "status", "covered_by", "note"]];
  state.shifts.forEach(s => rows.push([s.employee, s.role, s.dept, s.date, s.start, s.end, s.location, s.status, s.coveredBy || "", s.note || ""]));
  const csv = rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "shiftswap-board.csv";
  a.click();
  URL.revokeObjectURL(a.href);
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
  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "bm" : "en";
    localStorage.setItem(LANG_KEY, lang);
    render();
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

document.addEventListener("DOMContentLoaded", init);
