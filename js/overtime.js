/* ==========================================================================
   NexusOST — Overtime (OT) Management Interactive Module
   ========================================================================== */
(function () {
  "use strict";

  const MONTHLY_CAP_HOURS = 40;
  const YEARLY_CAP_HOURS = 200;
  const WARNING_RATIO = 0.85; // 34h / 40h
  const VN_HOLIDAYS_MMDD = ["01-01", "04-30", "05-01", "09-02"];

  /* ------------------------------------------------------------------------
     1. Reference Employees & Initial Realistic OT Dataset
     ------------------------------------------------------------------------ */
  const EMPLOYEES = [
    {
      id: "EMP-101",
      name: "Minh Quan Nguyen",
      dept: "Engineering",
      role: "Senior Backend Engineer",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 118.5,
      priorMonthBase: 26.0,
    },
    {
      id: "EMP-104",
      name: "Hoang Nam Pham",
      dept: "Engineering",
      role: "DevOps Lead",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 152.0,
      priorMonthBase: 28.0,
    },
    {
      id: "EMP-108",
      name: "Thu Ha Tran",
      dept: "Product & QA",
      role: "QA Automation Lead",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 64.0,
      priorMonthBase: 8.0,
    },
    {
      id: "EMP-112",
      name: "Gia Bao Le",
      dept: "Engineering",
      role: "Frontend Architect",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 82.0,
      priorMonthBase: 14.0,
    },
    {
      id: "EMP-119",
      name: "Ngoc Anh Vo",
      dept: "Finance",
      role: "Senior Payroll Specialist",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 48.0,
      priorMonthBase: 6.0,
    },
    {
      id: "EMP-123",
      name: "Quoc Huy Dang",
      dept: "Operations",
      role: "Infrastructure Engineer",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 95.0,
      priorMonthBase: 18.0,
    },
    {
      id: "EMP-127",
      name: "Khanh Linh Bui",
      dept: "Sales",
      role: "Enterprise Account Exec",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 32.0,
      priorMonthBase: 4.0,
    },
    {
      id: "EMP-131",
      name: "Duc Anh Hoang",
      dept: "Product & QA",
      role: "Release Manager",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 71.0,
      priorMonthBase: 10.0,
    },
    {
      id: "EMP-135",
      name: "Thanh Tung Do",
      dept: "Engineering",
      role: "Mobile Engineer",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 58.0,
      priorMonthBase: 12.0,
    },
    {
      id: "EMP-139",
      name: "Mai Phuong Ly",
      dept: "Finance",
      role: "Financial Analyst",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 44.0,
      priorMonthBase: 8.0,
    },
    {
      id: "EMP-142",
      name: "Tuan Kiet Ngo",
      dept: "Operations",
      role: "Site Reliability Engineer",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 104.0,
      priorMonthBase: 22.0,
    },
    {
      id: "EMP-146",
      name: "Lan Anh Truong",
      dept: "Sales",
      role: "Solutions Consultant",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 29.0,
      priorMonthBase: 5.0,
    },
    {
      id: "EMP-150",
      name: "Bao Long Vu",
      dept: "Engineering",
      role: "Data Platform Engineer",
      avatar: "../assets/avatar-male.jpg",
      priorYearOt: 88.0,
      priorMonthBase: 16.0,
    },
    {
      id: "EMP-154",
      name: "Thao Vy Phan",
      dept: "Product & QA",
      role: "Senior Product Designer",
      avatar: "../assets/avatar-female.jpg",
      priorYearOt: 39.0,
      priorMonthBase: 6.0,
    },
  ];

  let nextIdCounter = 521;

  let otRequests = [
    {
      id: "OT-2025-0501",
      empId: "EMP-104",
      date: "2025-05-01",
      startTime: "09:00",
      endTime: "15:30",
      breakMins: 30,
      isHoliday: true,
      compMode: "Paid",
      project: "Core DB Failover Drill",
      reason: "Holiday maintenance window for primary database cluster failover validation.",
      status: "Approved",
      submittedAt: "2025-04-29 16:10",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-04-30 09:20",
      rejectReason: "",
    },
    {
      id: "OT-2025-0502",
      empId: "EMP-101",
      date: "2025-05-03",
      startTime: "09:00",
      endTime: "14:00",
      breakMins: 30,
      isHoliday: false,
      compMode: "Paid",
      project: "NexusOS v2.4 API Cutover",
      reason: "Weekend API gateway migration and regression verification.",
      status: "Approved",
      submittedAt: "2025-05-02 14:40",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-02 17:15",
      rejectReason: "",
    },
    {
      id: "OT-2025-0503",
      empId: "EMP-104",
      date: "2025-05-08",
      startTime: "18:30",
      endTime: "23:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "Zero-Downtime K8s Upgrade",
      reason: "Night production cluster rolling upgrade outside business hours.",
      status: "Approved",
      submittedAt: "2025-05-07 11:05",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-07 15:30",
      rejectReason: "",
    },
    {
      id: "OT-2025-0504",
      empId: "EMP-101",
      date: "2025-05-10",
      startTime: "13:00",
      endTime: "18:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Comp-off",
      project: "NexusOS v2.4 API Cutover",
      reason: "Post-release latency tuning and Redis cache warm-up.",
      status: "Pending",
      submittedAt: "2025-05-09 17:30",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0505",
      empId: "EMP-108",
      date: "2025-05-12",
      startTime: "18:00",
      endTime: "21:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Comp-off",
      project: "Payroll Module Regression",
      reason: "Automated E2E regression run before Q2 payroll freeze.",
      status: "Pending",
      submittedAt: "2025-05-12 15:10",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0506",
      empId: "EMP-112",
      date: "2025-05-14",
      startTime: "18:30",
      endTime: "22:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "Design System Mono Theme",
      reason: "Dark/Mono token polish and cross-browser QA before demo.",
      status: "Approved",
      submittedAt: "2025-05-13 16:45",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-14 09:10",
      rejectReason: "",
    },
    {
      id: "OT-2025-0507",
      empId: "EMP-119",
      date: "2025-05-15",
      startTime: "18:00",
      endTime: "21:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "May Payroll Reconciliation",
      reason: "Tax withholding audit and overtime allowance verification.",
      status: "Approved",
      submittedAt: "2025-05-14 10:20",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-14 14:00",
      rejectReason: "",
    },
    {
      id: "OT-2025-0508",
      empId: "EMP-104",
      date: "2025-05-17",
      startTime: "10:00",
      endTime: "13:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "DR Backup Verification",
      reason: "Weekend disaster recovery snapshot restore drill.",
      status: "Pending",
      submittedAt: "2025-05-16 14:22",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0509",
      empId: "EMP-101",
      date: "2025-05-19",
      startTime: "18:00",
      endTime: "21:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "SSO Token Hardening",
      reason: "Security patch deployment for OAuth refresh token rotation.",
      status: "Pending",
      submittedAt: "2025-05-19 13:45",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0510",
      empId: "EMP-123",
      date: "2025-05-20",
      startTime: "21:00",
      endTime: "01:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "Network Firewall Cutover",
      reason: "Overnight core switch and firewall firmware update.",
      status: "Pending",
      submittedAt: "2025-05-19 16:00",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0511",
      empId: "EMP-127",
      date: "2025-05-21",
      startTime: "18:00",
      endTime: "20:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Comp-off",
      project: "Enterprise RFP Submission",
      reason: "Finalizing pricing deck for APAC enterprise bid.",
      status: "Rejected",
      submittedAt: "2025-05-20 17:15",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-21 09:05",
      rejectReason: "RFP deadline moved to Friday; please complete during standard hours.",
    },
    {
      id: "OT-2025-0512",
      empId: "EMP-131",
      date: "2025-05-24",
      startTime: "09:30",
      endTime: "15:00",
      breakMins: 30,
      isHoliday: false,
      compMode: "Comp-off",
      project: "Release v2.4 Go-Live",
      reason: "Coordinating Saturday production go-live and smoke test sign-off.",
      status: "Pending",
      submittedAt: "2025-05-22 11:30",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0513",
      empId: "EMP-112",
      date: "2025-05-24",
      startTime: "09:30",
      endTime: "14:00",
      breakMins: 30,
      isHoliday: false,
      compMode: "Paid",
      project: "Release v2.4 Go-Live",
      reason: "Frontend bundle verification and CDN cache invalidation.",
      status: "Approved",
      submittedAt: "2025-05-22 11:35",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-22 15:40",
      rejectReason: "",
    },
    {
      id: "OT-2025-0514",
      empId: "EMP-123",
      date: "2025-05-26",
      startTime: "18:00",
      endTime: "22:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "SIEM Log Pipeline",
      reason: "Migrating audit log ingestion to high-throughput cluster.",
      status: "Approved",
      submittedAt: "2025-05-25 18:00",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-26 08:50",
      rejectReason: "",
    },
    {
      id: "OT-2025-0515",
      empId: "EMP-135",
      date: "2025-05-09",
      startTime: "18:30",
      endTime: "21:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "iOS Biometric Hotfix",
      reason: "Resolving FaceID login regression before App Store submission.",
      status: "Approved",
      submittedAt: "2025-05-09 14:15",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-09 16:40",
      rejectReason: "",
    },
    {
      id: "OT-2025-0516",
      empId: "EMP-142",
      date: "2025-05-11",
      startTime: "09:00",
      endTime: "16:00",
      breakMins: 30,
      isHoliday: false,
      compMode: "Paid",
      project: "Multi-Region Failover",
      reason: "Sunday live traffic failover test between SG and VN regions.",
      status: "Approved",
      submittedAt: "2025-05-10 11:00",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-10 15:20",
      rejectReason: "",
    },
    {
      id: "OT-2025-0517",
      empId: "EMP-150",
      date: "2025-05-16",
      startTime: "18:00",
      endTime: "22:30",
      breakMins: 0,
      isHoliday: false,
      compMode: "Comp-off",
      project: "ETL Warehouse Backfill",
      reason: "Backfilling Q1 payroll analytics partitions overnight.",
      status: "Pending",
      submittedAt: "2025-05-16 15:00",
      reviewedBy: "",
      reviewedAt: "",
      rejectReason: "",
    },
    {
      id: "OT-2025-0518",
      empId: "EMP-139",
      date: "2025-05-23",
      startTime: "18:00",
      endTime: "20:00",
      breakMins: 0,
      isHoliday: false,
      compMode: "Paid",
      project: "Q2 Audit Prep",
      reason: "Preparing overtime accrual reconciliation workbook.",
      status: "Approved",
      submittedAt: "2025-05-23 11:20",
      reviewedBy: "Tristan Nguyen",
      reviewedAt: "2025-05-23 14:10",
      rejectReason: "",
    },
  ];

  /* ------------------------------------------------------------------------
     2. UI State
     ------------------------------------------------------------------------ */
  const state = {
    view: "heatmap", // 'heatmap' | 'list'
    search: "",
    rate: "",
    status: "",
    compMode: "",
    dept: "",
    month: "2025-05",
    capAlertOnly: false,
    page: 1,
    pageSize: 10,
    selectedIds: new Set(),
    formMode: "single", // 'single' | 'group'
    groupSelectedEmpIds: new Set(),
    activeDetailId: null,
    rejectTargetIds: [],
  };

  /* ------------------------------------------------------------------------
     3. Pure Helper & OT Calculation Engine
     ------------------------------------------------------------------------ */
  function getEmployee(empId) {
    return EMPLOYEES.find((e) => e.id === empId) || EMPLOYEES[0];
  }

  function parseTimeToMinutes(timeStr) {
    if (!timeStr || !timeStr.includes(":")) return 0;
    const [h, m] = timeStr.split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  }

  function isKnownHoliday(dateStr) {
    if (!dateStr || dateStr.length < 10) return false;
    return VN_HOLIDAYS_MMDD.includes(dateStr.slice(5, 10));
  }

  function isWeekendDate(dateStr) {
    if (!dateStr) return false;
    const d = new Date(dateStr + "T00:00:00");
    const day = d.getDay();
    return day === 0 || day === 6;
  }

  function hasNightOverlap(startMin, endMin) {
    // Night window: 22:00 (1320) to 06:00 next day (1800), or 00:00 to 06:00 (0..360)
    const nightWindow1 = Math.max(0, Math.min(endMin, 1800) - Math.max(startMin, 1320));
    const nightWindow2 = Math.max(0, Math.min(endMin, 360) - Math.max(startMin, 0));
    return nightWindow1 + nightWindow2 > 0;
  }

  function calculateOtMetrics({ date, startTime, endTime, breakMins = 0, isHoliday = false }) {
    const startMin = parseTimeToMinutes(startTime);
    let endMin = parseTimeToMinutes(endTime);
    if (endMin <= startMin) {
      endMin += 1440; // Overnight shift
    }
    const netMinutes = Math.max(0, endMin - startMin - (Number(breakMins) || 0));
    const rawHours = Math.round((netMinutes / 60) * 100) / 100;

    let baseRate = 150;
    let rateLabel = "Weekday";
    if (isHoliday) {
      baseRate = 300;
      rateLabel = "Holiday";
    } else if (isWeekendDate(date)) {
      baseRate = 200;
      rateLabel = "Weekend";
    }

    const isNight = hasNightOverlap(startMin, endMin);
    const totalPercent = baseRate + (isNight ? 30 : 0);
    const payableHours = Math.round(rawHours * (totalPercent / 100) * 100) / 100;

    return {
      rawHours,
      baseRate,
      rateLabel,
      isNight,
      totalPercent,
      payableHours,
    };
  }

  function getEmployeeMonthlyHours(empId, monthStr, excludeRequestId = null) {
    const emp = getEmployee(empId);
    const base = monthStr === "2025-05" ? emp.priorMonthBase : 0;
    const reqHours = otRequests
      .filter(
        (r) =>
          r.empId === empId &&
          r.date.startsWith(monthStr) &&
          r.status !== "Rejected" &&
          r.id !== excludeRequestId
      )
      .reduce((sum, r) => sum + calculateOtMetrics(r).rawHours, 0);
    return Math.round((base + reqHours) * 100) / 100;
  }

  function getEmployeeYearlyHours(empId, excludeRequestId = null) {
    const emp = getEmployee(empId);
    const allReqHours = otRequests
      .filter((r) => r.empId === empId && r.status !== "Rejected" && r.id !== excludeRequestId)
      .reduce((sum, r) => sum + calculateOtMetrics(r).rawHours, 0);
    return Math.round((emp.priorYearOt + allReqHours) * 100) / 100;
  }

  function getCapLevel(hours, cap = MONTHLY_CAP_HOURS) {
    if (hours > cap) return "exceeded";
    if (hours >= cap * WARNING_RATIO) return "warning";
    return "normal";
  }

  function formatMonthLabel(monthStr) {
    if (!monthStr) return "All Months";
    const [y, m] = monthStr.split("-").map(Number);
    const d = new Date(y, (m || 1) - 1, 1);
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  function formatShortDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function notify(title, message, type = "success") {
    if (typeof window.showToast === "function") {
      window.showToast({ title, message, type });
    }
  }

  /* ------------------------------------------------------------------------
     4. Filtering & KPI Computation
     ------------------------------------------------------------------------ */
  function getFilteredRequests() {
    const q = state.search.trim().toLowerCase();
    return otRequests.filter((req) => {
      const emp = getEmployee(req.empId);
      const metrics = calculateOtMetrics(req);

      if (state.month && !req.date.startsWith(state.month)) return false;
      if (state.status && req.status !== state.status) return false;
      if (state.compMode && req.compMode !== state.compMode) return false;
      if (state.dept && emp.dept !== state.dept) return false;

      if (state.rate) {
        if (state.rate === "night" && !metrics.isNight) return false;
        if (state.rate !== "night" && String(metrics.baseRate) !== state.rate) return false;
      }

      if (state.capAlertOnly) {
        const monthHours = getEmployeeMonthlyHours(req.empId, req.date.slice(0, 7));
        if (getCapLevel(monthHours) === "normal") return false;
      }

      if (q) {
        const hay = `${req.id} ${emp.name} ${emp.id} ${emp.dept} ${req.project} ${req.reason}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }

  function renderKpis() {
    const activeMonth = state.month || "2025-05";
    const monthReqs = otRequests.filter((r) => r.date.startsWith(activeMonth) && r.status !== "Rejected");

    let totalRaw = 0;
    let paidRaw = 0;
    let compOffRaw = 0;
    let totalPayable = 0;
    let pendingCount = 0;

    monthReqs.forEach((r) => {
      const m = calculateOtMetrics(r);
      totalRaw += m.rawHours;
      totalPayable += m.payableHours;
      if (r.compMode === "Paid") paidRaw += m.rawHours;
      else compOffRaw += m.rawHours;
      if (r.status === "Pending") pendingCount++;
    });

    const avgMult = totalRaw > 0 ? (totalPayable / totalRaw).toFixed(2) : "1.50";

    let warningStaff = 0;
    let exceededStaff = 0;
    EMPLOYEES.forEach((emp) => {
      const hrs = getEmployeeMonthlyHours(emp.id, activeMonth);
      const lvl = getCapLevel(hrs);
      if (lvl === "exceeded") exceededStaff++;
      else if (lvl === "warning") warningStaff++;
    });
    const totalAlerts = warningStaff + exceededStaff;

    document.getElementById("kpiMonthTag").textContent = formatMonthLabel(activeMonth);
    document.getElementById("kpiTotalHours").textContent = `${totalRaw.toFixed(1)} hrs`;
    document.getElementById("kpiHoursSplit").innerHTML =
      `<i class="fa-solid fa-wallet text-primary me-1"></i>${paidRaw.toFixed(1)}h Paid &bull; ${compOffRaw.toFixed(1)}h Comp-off`;

    document.getElementById("kpiPendingCount").textContent =
      `${pendingCount} ${pendingCount === 1 ? "Request" : "Requests"}`;
    document.getElementById("kpiPayableHours").textContent = `${totalPayable.toFixed(1)} hrs`;
    document.getElementById("kpiAvgMultiplier").innerHTML =
      `<i class="fa-solid fa-percent text-success me-1"></i>Avg multiplier ${avgMult}x`;

    document.getElementById("kpiCapAlertCount").textContent =
      `${totalAlerts} ${totalAlerts === 1 ? "Staff" : "Staff"}`;
    document.getElementById("kpiCapAlertSub").innerHTML =
      `<i class="fa-solid fa-triangle-exclamation text-danger me-1"></i>${exceededStaff} exceeded &bull; ${warningStaff} near limit`;

    document.getElementById("kpiPendingCard").classList.toggle("is-kpi-active", state.status === "Pending");
    document.getElementById("kpiCapAlertCard").classList.toggle("is-kpi-active", state.capAlertOnly);
  }

  /* ------------------------------------------------------------------------
     5. Active Filter Chips & Bulk Bar
     ------------------------------------------------------------------------ */
  function renderActiveChips() {
    const bar = document.getElementById("otActiveChipsBar");
    const chips = [];

    if (state.rate) {
      const label = state.rate === "night" ? "Night Shift (+30%)" : `${state.rate}%`;
      chips.push({ key: "rate", icon: "fa-percent", label: "Rate", value: label });
    }
    if (state.status) {
      chips.push({ key: "status", icon: "fa-circle-check", label: "Status", value: state.status });
    }
    if (state.compMode) {
      chips.push({ key: "compMode", icon: "fa-wallet", label: "Comp", value: state.compMode });
    }
    if (state.dept) {
      chips.push({ key: "dept", icon: "fa-building", label: "Dept", value: state.dept });
    }
    if (state.capAlertOnly) {
      chips.push({ key: "capAlertOnly", icon: "fa-shield-halved", label: "Compliance", value: "Cap Alert (≥85%)" });
    }

    if (chips.length === 0) {
      bar.classList.add("d-none");
      bar.innerHTML = "";
      return;
    }

    bar.classList.remove("d-none");
    bar.innerHTML =
      `<span class="text-muted small fw-semibold me-1">Active Filters:</span>` +
      chips
        .map(
          (c) => `
        <span class="filter-chip">
          <i class="fa-solid ${c.icon} chip-icon"></i> ${c.label}:
          <strong>${c.value}</strong>
          <i class="fa-solid fa-xmark chip-remove-btn" data-remove-filter="${c.key}" role="button" aria-label="Remove ${c.label} filter"></i>
        </span>`
        )
        .join("") +
      `<button type="button" class="btn btn-link text-muted p-0 border-0 btn-clear-all-chips ms-auto" id="otClearAllChipsBtn">
        <i class="fa-solid fa-trash-can me-1"></i> Clear All
      </button>`;
  }

  function renderBulkBar() {
    const bar = document.getElementById("otBulkBar");
    const count = state.selectedIds.size;
    if (count === 0 || state.view !== "list") {
      bar.classList.add("d-none");
      return;
    }
    bar.classList.remove("d-none");
    document.getElementById("otBulkCount").textContent = String(count);
  }

  /* ------------------------------------------------------------------------
     6. List View Rendering
     ------------------------------------------------------------------------ */
  function statusBadgeHtml(status) {
    if (status === "Approved") {
      return `<span class="badge-soft badge-green"><i class="fa-solid fa-circle-check"></i> Approved</span>`;
    }
    if (status === "Rejected") {
      return `<span class="badge-soft badge-red"><i class="fa-solid fa-circle-xmark"></i> Rejected</span>`;
    }
    return `<span class="badge-soft badge-amber"><i class="fa-solid fa-hourglass-half"></i> Pending</span>`;
  }

  function rateBadgeHtml(metrics) {
    const cls =
      metrics.baseRate === 300
        ? "ot-rate-300"
        : metrics.baseRate === 200
        ? "ot-rate-200"
        : "ot-rate-150";
    const nightTag = metrics.isNight
      ? `<span class="ot-night-tag" title="Night Shift +30% premium"><i class="fa-solid fa-moon"></i>+30%</span>`
      : "";
    return `<span class="ot-rate-badge ${cls}">${metrics.baseRate}% ${metrics.rateLabel}</span>${nightTag}`;
  }

  function compBadgeHtml(compMode) {
    if (compMode === "Comp-off") {
      return `<span class="ot-comp-badge ot-comp-off"><i class="fa-solid fa-calendar-plus"></i> Comp-off</span>`;
    }
    return `<span class="ot-comp-badge ot-comp-paid"><i class="fa-solid fa-money-bill-wave"></i> Paid OT</span>`;
  }

  function renderListView() {
    const filtered = getFilteredRequests();
    const tbody = document.getElementById("otListTableBody");
    const emptyState = document.getElementById("otListEmptyState");
    const resultCountEl = document.getElementById("otResultCount");
    const totalPagesEl = document.getElementById("otTotalPages");
    const jumpInput = document.getElementById("otPageJumpInput");
    const pageNumbersGroup = document.getElementById("otPageNumbersGroup");
    const firstBtn = document.getElementById("otFirstBtn");
    const prevBtn = document.getElementById("otPrevBtn");
    const nextBtn = document.getElementById("otNextBtn");
    const lastBtn = document.getElementById("otLastBtn");

    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;

    const startIdx = (state.page - 1) * state.pageSize;
    const endIdx = Math.min(startIdx + state.pageSize, filtered.length);
    const pageRows = filtered.slice(startIdx, endIdx);

    totalPagesEl.textContent = String(totalPages);
    jumpInput.max = String(totalPages);
    jumpInput.value = String(state.page);

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      emptyState.classList.remove("d-none");
      resultCountEl.innerHTML = `Showing <strong>0</strong> of <strong>0</strong> items`;
      pageNumbersGroup.innerHTML = `<button type="button" class="app-page-btn active" aria-current="page" data-page="1">1</button>`;
      firstBtn.disabled = true;
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      lastBtn.disabled = true;
      document.getElementById("otSelectAllCheckbox").checked = false;
      renderBulkBar();
      return;
    }

    emptyState.classList.add("d-none");
    resultCountEl.innerHTML = `Showing <strong>${startIdx + 1} – ${endIdx}</strong> of <strong>${filtered.length}</strong> items`;

    tbody.innerHTML = pageRows
      .map((req) => {
        const emp = getEmployee(req.empId);
        const m = calculateOtMetrics(req);
        const monthHours = getEmployeeMonthlyHours(req.empId, req.date.slice(0, 7));
        const capLvl = getCapLevel(monthHours);
        const capPct = Math.min(100, Math.round((monthHours / MONTHLY_CAP_HOURS) * 100));
        const capFlag =
          capLvl === "exceeded"
            ? `<span class="ot-cap-flag is-exceeded">Over</span>`
            : capLvl === "warning"
            ? `<span class="ot-cap-flag is-warning">Near</span>`
            : "";

        const checked = state.selectedIds.has(req.id) ? "checked" : "";
        const pendingActions =
          req.status === "Pending"
            ? `
              <button type="button" class="ot-icon-btn is-approve" data-action="quick-approve" data-id="${req.id}" title="Quick Approve" aria-label="Approve ${req.id}">
                <i class="fa-solid fa-check"></i>
              </button>
              <button type="button" class="ot-icon-btn is-reject" data-action="quick-reject" data-id="${req.id}" title="Quick Reject" aria-label="Reject ${req.id}">
                <i class="fa-solid fa-xmark"></i>
              </button>`
            : "";

        return `
          <tr data-row-id="${req.id}">
            <td class="col-pin">
              <input class="ot-row-check" type="checkbox" value="${req.id}" ${checked} aria-label="Select ${req.id}" />
            </td>
            <td>
              <div class="ot-row-actions">
                <button type="button" class="ot-icon-btn" data-action="view-detail" data-id="${req.id}" title="View Details" aria-label="View details for ${req.id}">
                  <i class="fa-regular fa-eye"></i>
                </button>
                ${pendingActions}
              </div>
            </td>
            <td>
              <div class="emp-list-identity">
                <img src="${emp.avatar}" alt="${emp.name}" class="emp-list-avatar" />
                <div>
                  <div class="emp-list-name">${emp.name}</div>
                  <div class="text-muted small">${emp.id} &bull; ${emp.dept}</div>
                </div>
              </div>
            </td>
            <td>
              <div class="ot-date-primary">${formatShortDate(req.date)}</div>
              <div class="ot-time-slot">
                <span>${req.startTime}–${req.endTime}</span>
                <span>&bull;</span>
                <span class="ot-hours-pill">${m.rawHours.toFixed(1)}h</span>
              </div>
            </td>
            <td>
              <div class="d-flex align-items-center gap-1 flex-wrap">${rateBadgeHtml(m)}</div>
              <div class="ot-eff-sub">&rarr; ${m.payableHours.toFixed(2)}h payable (${m.totalPercent}%)</div>
            </td>
            <td>${compBadgeHtml(req.compMode)}</td>
            <td class="ot-cap-cell">
              <div class="ot-cap-header">
                <span class="ot-cap-value">${monthHours.toFixed(1)} / ${MONTHLY_CAP_HOURS}h</span>
                ${capFlag}
              </div>
              <div class="ot-cap-track">
                <div class="ot-cap-fill ${capLvl !== "normal" ? "is-" + capLvl : ""}" style="width: ${capPct}%"></div>
              </div>
            </td>
            <td>${statusBadgeHtml(req.status)}</td>
          </tr>`;
      })
      .join("");

    // Select-all sync
    const allPageSelected = pageRows.length > 0 && pageRows.every((r) => state.selectedIds.has(r.id));
    document.getElementById("otSelectAllCheckbox").checked = allPageSelected;

    // Enterprise pagination buttons
    firstBtn.disabled = state.page <= 1;
    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= totalPages;
    lastBtn.disabled = state.page >= totalPages;

    let numsHtml = "";
    for (let p = 1; p <= totalPages; p++) {
      const isCurrent = p === state.page;
      numsHtml += `<button type="button" class="app-page-btn ${isCurrent ? "active" : ""}" ${
        isCurrent ? 'aria-current="page"' : ""
      } data-page="${p}">${p}</button>`;
    }
    pageNumbersGroup.innerHTML = numsHtml;

    renderBulkBar();
  }

  /* ------------------------------------------------------------------------
     7. Monthly OT Heatmap Grid Rendering
     ------------------------------------------------------------------------ */
  function getHeatClass(hours) {
    if (hours <= 2.0) return "ot-heat-1";
    if (hours <= 4.0) return "ot-heat-2";
    if (hours <= 6.0) return "ot-heat-3";
    return "ot-heat-4";
  }

  function getVisibleHeatmapEmployees(monthStr) {
    const q = state.search.trim().toLowerCase();
    return EMPLOYEES.filter((emp) => {
      if (state.dept && emp.dept !== state.dept) return false;
      if (q && !`${emp.name} ${emp.id} ${emp.dept}`.toLowerCase().includes(q)) return false;
      if (state.capAlertOnly && getCapLevel(getEmployeeMonthlyHours(emp.id, monthStr)) === "normal") {
        return false;
      }
      return true;
    });
  }

  function renderHeatmapView() {
    const monthStr = state.month || "2025-05";
    const [year, month] = monthStr.split("-").map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();

    document.getElementById("heatmapMonthLabel").innerHTML =
      `<i class="fa-regular fa-calendar text-primary me-1"></i> ${formatMonthLabel(monthStr)}`;
    document.getElementById("heatmapMonthPicker").value = monthStr;

    const headEl = document.getElementById("otHeatmapHead");
    const bodyEl = document.getElementById("otHeatmapBody");

    // Header Row
    let headHtml = `<tr><th class="col-ot-employee">Employee</th>`;
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month - 1, d);
      const dow = dateObj.getDay();
      const isWknd = dow === 0 || dow === 6;
      const isToday = monthStr === "2025-05" && d === 19;
      headHtml += `<th class="${isWknd ? "is-weekend" : ""} ${isToday ? "is-today" : ""}">
        <div>${d}</div>
        <div style="font-size:0.64rem;font-weight:500;">${dayNames[dow]}</div>
      </th>`;
    }
    headHtml += `<th class="col-ot-total">Total / 40h Cap</th></tr>`;
    headEl.innerHTML = headHtml;

    const visibleEmployees = getVisibleHeatmapEmployees(monthStr);

    // Heatmap Pagination (reusing shared state.page & state.pageSize)
    const totalEmp = visibleEmployees.length;
    const totalPages = Math.max(1, Math.ceil(totalEmp / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;

    const startIdx = (state.page - 1) * state.pageSize;
    const endIdx = Math.min(startIdx + state.pageSize, totalEmp);
    const pagedEmployees = visibleEmployees.slice(startIdx, endIdx);

    const resultCountEl = document.getElementById("heatmapResultCount");
    const totalPagesEl = document.getElementById("heatmapTotalPages");
    const jumpInput = document.getElementById("heatmapPageJumpInput");
    const pageNumbersGroup = document.getElementById("heatmapPageNumbersGroup");
    const firstBtn = document.getElementById("heatmapFirstBtn");
    const prevBtn = document.getElementById("heatmapPrevBtn");
    const nextBtn = document.getElementById("heatmapNextBtn");
    const lastBtn = document.getElementById("heatmapLastBtn");
    const heatmapSizeSelect = document.getElementById("heatmapPageSizeSelect");
    if (heatmapSizeSelect) heatmapSizeSelect.value = String(state.pageSize);

    if (totalPagesEl) totalPagesEl.textContent = String(totalPages);
    if (jumpInput) {
      jumpInput.max = String(totalPages);
      jumpInput.value = String(state.page);
    }
    if (resultCountEl) {
      resultCountEl.innerHTML =
        totalEmp === 0
          ? `Showing <strong>0</strong> of <strong>0</strong> employees`
          : `Showing <strong>${startIdx + 1} – ${endIdx}</strong> of <strong>${totalEmp}</strong> employees`;
    }
    if (firstBtn) firstBtn.disabled = state.page <= 1 || totalEmp === 0;
    if (prevBtn) prevBtn.disabled = state.page <= 1 || totalEmp === 0;
    if (nextBtn) nextBtn.disabled = state.page >= totalPages || totalEmp === 0;
    if (lastBtn) lastBtn.disabled = state.page >= totalPages || totalEmp === 0;
    if (pageNumbersGroup) {
      let numsHtml = "";
      for (let p = 1; p <= totalPages; p++) {
        const isCurrent = p === state.page;
        numsHtml += `<button type="button" class="app-page-btn ${isCurrent ? "active" : ""}" ${
          isCurrent ? 'aria-current="page"' : ""
        } data-heatmap-page="${p}">${p}</button>`;
      }
      pageNumbersGroup.innerHTML = numsHtml;
    }

    if (pagedEmployees.length === 0) {
      bodyEl.innerHTML = `<tr><td colspan="${daysInMonth + 2}" class="text-center py-4 text-muted small">No employees match your current filters.</td></tr>`;
      return;
    }

    // Body Rows
    bodyEl.innerHTML = pagedEmployees
      .map((emp) => {
        const empMonthReqs = otRequests.filter((r) => {
          if (r.empId !== emp.id || !r.date.startsWith(monthStr)) return false;
          if (state.status && r.status !== state.status) return false;
          if (state.compMode && r.compMode !== state.compMode) return false;
          if (state.rate) {
            const rm = calculateOtMetrics(r);
            if (state.rate === "night" && !rm.isNight) return false;
            if (state.rate !== "night" && String(rm.baseRate) !== state.rate) return false;
          }
          return true;
        });
        const byDay = {};
        empMonthReqs.forEach((r) => {
          const dayNum = Number(r.date.slice(8, 10));
          if (!byDay[dayNum]) byDay[dayNum] = [];
          byDay[dayNum].push(r);
        });

        let rowHtml = `<tr>
          <td class="col-ot-employee">
            <div class="d-flex align-items-center gap-2">
              <img src="${emp.avatar}" alt="${emp.name}" class="ot-emp-avatar-sm" />
              <div class="min-w-0">
                <div class="fw-bold text-dark text-truncate" style="font-size:0.8rem;">${emp.name}</div>
                <div class="text-muted text-truncate" style="font-size:0.7rem;">${emp.dept}</div>
              </div>
            </div>
          </td>`;

        for (let d = 1; d <= daysInMonth; d++) {
          const dateStr = `${monthStr}-${String(d).padStart(2, "0")}`;
          const isWknd = isWeekendDate(dateStr);
          const dayReqs = byDay[d] || [];

          if (dayReqs.length === 0) {
            rowHtml += `<td class="${isWknd ? "is-weekend" : ""}">
              <button type="button" class="ot-heat-cell is-empty" data-heat-create="1" data-emp-id="${emp.id}" data-date="${dateStr}" title="Add OT for ${emp.name} on ${dateStr}" aria-label="Add OT for ${emp.name} on ${dateStr}"></button>
            </td>`;
          } else {
            const totalDayHrs = dayReqs.reduce((s, r) => s + calculateOtMetrics(r).rawHours, 0);
            const allRejected = dayReqs.every((r) => r.status === "Rejected");
            const hasPending = !allRejected && dayReqs.some((r) => r.status === "Pending");
            const statusClass = allRejected ? "is-rejected" : hasPending ? "is-pending" : "";
            const firstReq = dayReqs[0];
            const firstMetrics = calculateOtMetrics(firstReq);
            const tooltip = `${emp.name} • ${totalDayHrs.toFixed(1)}h (${firstMetrics.totalPercent}%) • ${firstReq.status}`;

            rowHtml += `<td class="${isWknd ? "is-weekend" : ""}">
              <button type="button" class="ot-heat-cell ${getHeatClass(totalDayHrs)} ${statusClass}" data-heat-detail="${firstReq.id}" title="${tooltip}" aria-label="${tooltip}">
                ${totalDayHrs.toFixed(1)}h
              </button>
            </td>`;
          }
        }

        const totalMonthHrs = getEmployeeMonthlyHours(emp.id, monthStr);
        const capLvl = getCapLevel(totalMonthHrs);
        const capPct = Math.min(100, Math.round((totalMonthHrs / MONTHLY_CAP_HOURS) * 100));
        const capFlag =
          capLvl === "exceeded"
            ? `<span class="ot-cap-flag is-exceeded">Over</span>`
            : capLvl === "warning"
            ? `<span class="ot-cap-flag is-warning">Near</span>`
            : "";

        rowHtml += `<td class="col-ot-total">
          <div class="ot-cap-header">
            <span class="ot-cap-value">${totalMonthHrs.toFixed(1)}/${MONTHLY_CAP_HOURS}h</span>
            ${capFlag}
          </div>
          <div class="ot-cap-track">
            <div class="ot-cap-fill ${capLvl !== "normal" ? "is-" + capLvl : ""}" style="width: ${capPct}%"></div>
          </div>
        </td></tr>`;

        return rowHtml;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     8. Create / Edit Modal & Live Calculator
     ------------------------------------------------------------------------ */
  function initFormOptions() {
    const empSelect = document.getElementById("otEmpSelect");
    empSelect.innerHTML = EMPLOYEES.map(
      (e) => `<option value="${e.id}">${e.name} (${e.id} &bull; ${e.dept})</option>`
    ).join("");

    const depts = [...new Set(EMPLOYEES.map((e) => e.dept))];
    document.getElementById("otGroupDeptQuickBtns").innerHTML = depts
      .map(
        (d) =>
          `<button type="button" class="btn btn-sm btn-pastel-slate py-0 px-2 rounded-pill" style="font-size:0.7rem;" data-quick-dept="${d}">+ ${d}</button>`
      )
      .join("");

    renderGroupChips();
  }

  function renderGroupChips() {
    const grid = document.getElementById("otGroupChipGrid");
    grid.innerHTML = EMPLOYEES.map((e) => {
      const selected = state.groupSelectedEmpIds.has(e.id);
      return `
        <button type="button" class="ot-emp-select-chip ${selected ? "is-selected" : ""}" data-group-emp="${e.id}">
          <i class="fa-solid fa-check chip-check"></i>
          <span>${e.name}</span>
          <span class="text-muted fw-normal" style="font-size:0.7rem;">(${e.dept})</span>
        </button>`;
    }).join("");
    document.getElementById("otGroupSelectedCount").textContent = `${state.groupSelectedEmpIds.size} selected`;
  }

  function setFormMode(mode) {
    state.formMode = mode;
    document.getElementById("otModeSingleBtn").classList.toggle("active", mode === "single");
    document.getElementById("otModeGroupBtn").classList.toggle("active", mode === "group");
    document.getElementById("otSingleEmpSection").classList.toggle("d-none", mode !== "single");
    document.getElementById("otGroupEmpSection").classList.toggle("d-none", mode !== "group");
    document.getElementById("otModeHint").textContent =
      mode === "group"
        ? "Creates individual linked OT requests for each selected team member"
        : "Submit an overtime record for one employee";
    updateLiveCalculator();
  }

  function updateLiveCalculator() {
    const date = document.getElementById("otDateInput").value || "2025-05-19";
    const startTime = document.getElementById("otStartTimeInput").value || "18:00";
    const endTime = document.getElementById("otEndTimeInput").value || "21:00";
    const breakMins = Number(document.getElementById("otBreakInput").value) || 0;
    const isHoliday = document.getElementById("otHolidayCheck").checked;
    const editId = document.getElementById("otFormEditId").value || null;

    const m = calculateOtMetrics({ date, startTime, endTime, breakMins, isHoliday });

    document.getElementById("otCalcRawHours").textContent = `${m.rawHours.toFixed(2)} hrs`;
    document.getElementById("otCalcMultiplier").textContent = `${m.totalPercent}%`;
    document.getElementById("otCalcPayableHours").textContent = `${m.payableHours.toFixed(2)} hrs`;
    document.getElementById("otCalcRateBadges").innerHTML = rateBadgeHtml(m);

    // Compliance Check
    const monthStr = date.slice(0, 7);
    const alertEl = document.getElementById("otCalcComplianceAlert");
    const targetEmpIds =
      state.formMode === "group"
        ? [...state.groupSelectedEmpIds]
        : [document.getElementById("otEmpSelect").value];

    if (state.formMode === "single" && targetEmpIds[0]) {
      const curr = getEmployeeMonthlyHours(targetEmpIds[0], monthStr, editId);
      const yr = getEmployeeYearlyHours(targetEmpIds[0], editId);
      document.getElementById("otSingleEmpCapHint").innerHTML =
        `Current usage: <strong>${curr.toFixed(1)} / ${MONTHLY_CAP_HOURS}h</strong> this month &bull; <strong>${yr.toFixed(1)} / ${YEARLY_CAP_HOURS}h</strong> this year`;
    }

    const exceededNames = [];
    const warningNames = [];
    targetEmpIds.forEach((eid) => {
      if (!eid) return;
      const emp = getEmployee(eid);
      const projected = getEmployeeMonthlyHours(eid, monthStr, editId) + m.rawHours;
      const lvl = getCapLevel(projected);
      if (lvl === "exceeded") exceededNames.push(`${emp.name} (${projected.toFixed(1)}h)`);
      else if (lvl === "warning") warningNames.push(`${emp.name} (${projected.toFixed(1)}h)`);
    });

    if (exceededNames.length > 0) {
      alertEl.className = "ot-compliance-alert is-exceeded";
      alertEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation mt-1"></i>
        <div><strong>Labor Law Cap Exceeded (&gt;40h/month):</strong> ${exceededNames.join(", ")}. Submitting requires HR compliance sign-off.</div>`;
    } else if (warningNames.length > 0) {
      alertEl.className = "ot-compliance-alert is-warning";
      alertEl.innerHTML = `<i class="fa-solid fa-circle-exclamation mt-1"></i>
        <div><strong>Approaching 40h Monthly Limit (&ge;85%):</strong> ${warningNames.join(", ")}. Consider Comp-off or workload rebalancing.</div>`;
    } else {
      alertEl.className = "ot-compliance-alert d-none";
      alertEl.innerHTML = "";
    }
  }

  function openCreateModal(prefill = {}) {
    document.getElementById("otFormEditId").value = "";
    document.getElementById("otFormModalTitle").textContent = "Create Overtime Request";
    document.getElementById("otFormSubmitBtn").innerHTML =
      `<i class="fa-solid fa-paper-plane me-1"></i> Submit OT Request`;
    document.getElementById("otFormModeRow").classList.remove("d-none");

    state.groupSelectedEmpIds.clear();
    renderGroupChips();
    setFormMode("single");

    const defaultDate = prefill.date || `${state.month || "2025-05"}-22`;
    document.getElementById("otEmpSelect").value = prefill.empId || EMPLOYEES[0].id;
    document.getElementById("otDateInput").value = defaultDate;
    document.getElementById("otStartTimeInput").value = "18:00";
    document.getElementById("otEndTimeInput").value = "21:00";
    document.getElementById("otBreakInput").value = "0";
    document.getElementById("otCompModeSelect").value = "Paid";
    document.getElementById("otHolidayCheck").checked = isKnownHoliday(defaultDate);
    document.getElementById("otProjectInput").value = "";
    document.getElementById("otReasonInput").value = "";

    updateLiveCalculator();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("otFormModal")).show();
  }

  function openEditModal(reqId) {
    const req = otRequests.find((r) => r.id === reqId);
    if (!req) return;

    document.getElementById("otFormEditId").value = req.id;
    document.getElementById("otFormModalTitle").textContent = `Edit Overtime Request (${req.id})`;
    document.getElementById("otFormSubmitBtn").innerHTML =
      `<i class="fa-solid fa-floppy-disk me-1"></i> Save Changes`;
    document.getElementById("otFormModeRow").classList.add("d-none");
    setFormMode("single");

    document.getElementById("otEmpSelect").value = req.empId;
    document.getElementById("otDateInput").value = req.date;
    document.getElementById("otStartTimeInput").value = req.startTime;
    document.getElementById("otEndTimeInput").value = req.endTime;
    document.getElementById("otBreakInput").value = String(req.breakMins || 0);
    document.getElementById("otCompModeSelect").value = req.compMode;
    document.getElementById("otHolidayCheck").checked = Boolean(req.isHoliday);
    document.getElementById("otProjectInput").value = req.project;
    document.getElementById("otReasonInput").value = req.reason;

    updateLiveCalculator();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("otFormModal")).show();
  }

  /* ------------------------------------------------------------------------
     9. Centered Detail & Approval Modal
     ------------------------------------------------------------------------ */
  function openDetailModal(reqId) {
    const req = otRequests.find((r) => r.id === reqId);
    if (!req) return;
    state.activeDetailId = req.id;

    const emp = getEmployee(req.empId);
    const m = calculateOtMetrics(req);
    const monthHrs = getEmployeeMonthlyHours(req.empId, req.date.slice(0, 7));
    const yearHrs = getEmployeeYearlyHours(req.empId);
    const monthLvl = getCapLevel(monthHrs, MONTHLY_CAP_HOURS);
    const yearLvl = getCapLevel(yearHrs, YEARLY_CAP_HOURS);

    document.getElementById("detailOtAvatar").src = emp.avatar;
    document.getElementById("otDetailModalTitle").textContent = emp.name;
    document.getElementById("detailOtIdBadge").textContent = req.id;
    document.getElementById("detailOtStatusBadge").innerHTML = statusBadgeHtml(req.status);
    document.getElementById("detailOtEmpMeta").textContent = `${emp.id} • ${emp.role} • ${emp.dept}`;

    document.getElementById("detailOtSchedule").textContent =
      `${formatShortDate(req.date)}  |  ${req.startTime} – ${req.endTime} (${m.rawHours.toFixed(2)}h)`;
    document.getElementById("detailOtBreakNote").textContent =
      `Break deducted: ${req.breakMins || 0} mins`;

    document.getElementById("detailOtRateRow").innerHTML = rateBadgeHtml(m);
    document.getElementById("detailOtPayableNote").textContent =
      `${m.rawHours.toFixed(2)}h × ${m.totalPercent}% = ${m.payableHours.toFixed(2)}h payable`;

    document.getElementById("detailOtCompBadge").innerHTML = compBadgeHtml(req.compMode);
    document.getElementById("detailOtProject").textContent = req.project;
    document.getElementById("detailOtReason").textContent = req.reason;

    // Cap Progress Bars
    document.getElementById("detailCapMonthText").textContent = `${monthHrs.toFixed(1)} / ${MONTHLY_CAP_HOURS}h`;
    const mFill = document.getElementById("detailCapMonthFill");
    mFill.style.width = `${Math.min(100, Math.round((monthHrs / MONTHLY_CAP_HOURS) * 100))}%`;
    mFill.className = `ot-cap-fill ${monthLvl !== "normal" ? "is-" + monthLvl : ""}`;

    document.getElementById("detailCapYearText").textContent = `${yearHrs.toFixed(1)} / ${YEARLY_CAP_HOURS}h`;
    const yFill = document.getElementById("detailCapYearFill");
    yFill.style.width = `${Math.min(100, Math.round((yearHrs / YEARLY_CAP_HOURS) * 100))}%`;
    yFill.className = `ot-cap-fill ${yearLvl !== "normal" ? "is-" + yearLvl : ""}`;

    // Rejection note display
    const rejNoteBox = document.getElementById("detailRejectionNoteBox");
    if (req.status === "Rejected" && req.rejectReason) {
      rejNoteBox.classList.remove("d-none");
      rejNoteBox.innerHTML = `<i class="fa-solid fa-circle-xmark mt-1"></i>
        <div><strong>Rejection Reason:</strong> ${req.rejectReason}</div>`;
    } else {
      rejNoteBox.classList.add("d-none");
    }

    // Reset inline reject input
    document.getElementById("detailRejectInputBox").classList.add("d-none");
    document.getElementById("detailRejectReasonInput").value = "";

    // Show approval buttons only when Pending
    document.getElementById("detailApprovalActions").classList.toggle("d-none", req.status !== "Pending");

    // Timeline
    const step2Done = req.status !== "Pending";
    const step2Title =
      req.status === "Approved"
        ? `Approved by ${req.reviewedBy || "Tristan Nguyen"}`
        : req.status === "Rejected"
        ? `Rejected by ${req.reviewedBy || "Tristan Nguyen"}`
        : "Awaiting Manager / HR Review";
    const step2Time = req.reviewedAt || "Pending action";

    document.getElementById("detailOtTimeline").innerHTML = `
      <div class="timeline-item mb-2">
        <div class="small fw-bold text-dark"><i class="fa-solid fa-circle-check text-success me-2"></i>Submitted by ${emp.name}</div>
        <div class="small text-muted ms-4">${req.submittedAt}</div>
      </div>
      <div class="timeline-item mb-2">
        <div class="small fw-bold text-dark">
          <i class="fa-solid ${
            req.status === "Approved"
              ? "fa-circle-check text-success"
              : req.status === "Rejected"
              ? "fa-circle-xmark text-danger"
              : "fa-hourglass-half text-warning"
          } me-2"></i>${step2Title}
        </div>
        <div class="small text-muted ms-4">${step2Time}</div>
      </div>
      <div class="timeline-item">
        <div class="small fw-bold ${step2Done && req.status === "Approved" ? "text-dark" : "text-muted"}">
          <i class="fa-solid ${
            req.status === "Approved" ? "fa-coins text-primary" : "fa-circle text-muted"
          } me-2"></i>${req.compMode === "Paid" ? "Queued for Payroll Payout" : "Credited to Comp-off Balance"}
        </div>
        <div class="small text-muted ms-4">${req.status === "Approved" ? "Synced automatically" : "Triggered after approval"}</div>
      </div>`;

    bootstrap.Modal.getOrCreateInstance(document.getElementById("otDetailModal")).show();
  }

  /* ------------------------------------------------------------------------
     10. Actions: Approve, Reject, Delete, Export, Import
     ------------------------------------------------------------------------ */
  function approveRequests(ids) {
    let count = 0;
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    otRequests.forEach((r) => {
      if (ids.includes(r.id) && r.status === "Pending") {
        r.status = "Approved";
        r.reviewedBy = "Tristan Nguyen";
        r.reviewedAt = nowStr;
        r.rejectReason = "";
        count++;
      }
    });
    ids.forEach((id) => state.selectedIds.delete(id));
    renderAll();
    if (count > 0) {
      notify("Overtime Approved", `Approved ${count} overtime ${count === 1 ? "request" : "requests"}.`, "success");
    } else {
      notify("No Pending Requests", "Selected requests are already finalized.", "info");
    }
  }

  function rejectRequests(ids, reason) {
    let count = 0;
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    otRequests.forEach((r) => {
      if (ids.includes(r.id) && r.status === "Pending") {
        r.status = "Rejected";
        r.reviewedBy = "Tristan Nguyen";
        r.reviewedAt = nowStr;
        r.rejectReason = reason || "Rejected by manager.";
        count++;
      }
    });
    ids.forEach((id) => state.selectedIds.delete(id));
    renderAll();
    if (count > 0) {
      notify("Overtime Rejected", `Rejected ${count} overtime ${count === 1 ? "request" : "requests"}.`, "warning");
    }
  }

  function exportFilteredCsv() {
    const rows = getFilteredRequests();
    if (rows.length === 0) {
      notify("Nothing to Export", "No overtime requests match your current filters.", "info");
      return;
    }
    const headers = [
      "Request ID",
      "Employee ID",
      "Employee Name",
      "Department",
      "Date",
      "Start",
      "End",
      "Break (mins)",
      "Raw Hours",
      "Rate (%)",
      "Night Shift",
      "Payable Hours",
      "Compensation",
      "Status",
      "Project",
    ];
    const lines = [headers.join(",")];
    rows.forEach((r) => {
      const emp = getEmployee(r.empId);
      const m = calculateOtMetrics(r);
      const vals = [
        r.id,
        emp.id,
        `"${emp.name}"`,
        `"${emp.dept}"`,
        r.date,
        r.startTime,
        r.endTime,
        r.breakMins || 0,
        m.rawHours.toFixed(2),
        m.totalPercent,
        m.isNight ? "Yes" : "No",
        m.payableHours.toFixed(2),
        r.compMode,
        r.status,
        `"${r.project.replace(/"/g, '""')}"`,
      ];
      lines.push(vals.join(","));
    });

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nexus-overtime-${state.month || "all"}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("Export Complete", `Exported ${rows.length} overtime records to CSV.`, "success");
  }

  function renderAll() {
    renderKpis();
    renderActiveChips();
    renderListView();
    if (state.view === "heatmap") {
      renderHeatmapView();
    }
  }

  /* ------------------------------------------------------------------------
     11. Event Binding
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // View Switcher
    document.getElementById("otListViewBtn").addEventListener("click", () => {
      state.view = "list";
      state.page = 1;
      document.getElementById("otListViewBtn").classList.add("active");
      document.getElementById("otHeatmapViewBtn").classList.remove("active");
      document.getElementById("otListView").classList.remove("d-none");
      document.getElementById("otHeatmapView").classList.add("d-none");
      document.getElementById("otPageSizeSelect").value = String(state.pageSize);
      renderListView();
    });

    document.getElementById("otHeatmapViewBtn").addEventListener("click", () => {
      state.view = "heatmap";
      state.page = 1;
      document.getElementById("otHeatmapViewBtn").classList.add("active");
      document.getElementById("otListViewBtn").classList.remove("active");
      document.getElementById("otHeatmapView").classList.remove("d-none");
      document.getElementById("otListView").classList.add("d-none");
      renderBulkBar();
      renderHeatmapView();
    });

    // Search & Filters
    document.getElementById("otSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      state.page = 1;
      renderAll();
    });

    document.getElementById("filterOtRate").addEventListener("change", (e) => {
      state.rate = e.target.value;
      state.page = 1;
      renderAll();
    });
    document.getElementById("filterOtStatus").addEventListener("change", (e) => {
      state.status = e.target.value;
      state.page = 1;
      renderAll();
    });
    document.getElementById("filterOtComp").addEventListener("change", (e) => {
      state.compMode = e.target.value;
      state.page = 1;
      renderAll();
    });
    document.getElementById("filterOtDept").addEventListener("change", (e) => {
      state.dept = e.target.value;
      state.page = 1;
      renderAll();
    });
    document.getElementById("filterOtMonth").addEventListener("change", (e) => {
      state.month = e.target.value || "2025-05";
      state.page = 1;
      renderAll();
    });

    function resetAllFilters() {
      state.search = "";
      state.rate = "";
      state.status = "";
      state.compMode = "";
      state.dept = "";
      state.capAlertOnly = false;
      state.page = 1;
      document.getElementById("otSearchInput").value = "";
      document.getElementById("filterOtRate").value = "";
      document.getElementById("filterOtStatus").value = "";
      document.getElementById("filterOtComp").value = "";
      document.getElementById("filterOtDept").value = "";
      renderAll();
    }

    document.getElementById("otResetFiltersBtn").addEventListener("click", resetAllFilters);
    document.getElementById("otEmptyResetBtn").addEventListener("click", resetAllFilters);

    // Active Chips Remove
    document.getElementById("otActiveChipsBar").addEventListener("click", (e) => {
      if (e.target.closest("#otClearAllChipsBtn")) {
        resetAllFilters();
        return;
      }
      const removeBtn = e.target.closest("[data-remove-filter]");
      if (!removeBtn) return;
      const key = removeBtn.getAttribute("data-remove-filter");
      if (key === "capAlertOnly") state.capAlertOnly = false;
      else state[key] = "";

      if (key === "rate") document.getElementById("filterOtRate").value = "";
      if (key === "status") document.getElementById("filterOtStatus").value = "";
      if (key === "compMode") document.getElementById("filterOtComp").value = "";
      if (key === "dept") document.getElementById("filterOtDept").value = "";
      state.page = 1;
      renderAll();
    });

    // Clickable KPI Quick Filters
    function togglePendingKpi() {
      state.status = state.status === "Pending" ? "" : "Pending";
      document.getElementById("filterOtStatus").value = state.status;
      state.page = 1;
      renderAll();
    }
    document.getElementById("kpiPendingCard").addEventListener("click", togglePendingKpi);
    document.getElementById("kpiPendingCard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePendingKpi();
      }
    });

    function toggleCapAlertKpi() {
      state.capAlertOnly = !state.capAlertOnly;
      state.page = 1;
      renderAll();
    }
    document.getElementById("kpiCapAlertCard").addEventListener("click", toggleCapAlertKpi);
    document.getElementById("kpiCapAlertCard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCapAlertKpi();
      }
    });

    // Toolbar CRUD Buttons
    document.getElementById("addOtBtn").addEventListener("click", () => openCreateModal());

    document.getElementById("editOtBtn").addEventListener("click", () => {
      if (state.selectedIds.size !== 1) {
        notify("Select One Request", "Please check exactly one overtime request to edit.", "info");
        return;
      }
      const [id] = [...state.selectedIds];
      openEditModal(id);
    });

    document.getElementById("deleteOtBtn").addEventListener("click", () => {
      if (state.selectedIds.size === 0) {
        notify("No Selection", "Please select at least one overtime request to delete.", "info");
        return;
      }
      const count = state.selectedIds.size;
      otRequests = otRequests.filter((r) => !state.selectedIds.has(r.id));
      state.selectedIds.clear();
      renderAll();
      notify("Deleted", `Removed ${count} overtime ${count === 1 ? "request" : "requests"}.`, "warning");
    });

    document.getElementById("exportOtBtn").addEventListener("click", exportFilteredCsv);

    // Table Checkbox & Row Actions
    document.getElementById("otSelectAllCheckbox").addEventListener("change", (e) => {
      const checked = e.target.checked;
      document.querySelectorAll(".ot-row-check").forEach((cb) => {
        cb.checked = checked;
        if (checked) state.selectedIds.add(cb.value);
        else state.selectedIds.delete(cb.value);
      });
      renderBulkBar();
    });

    document.getElementById("otListTableBody").addEventListener("change", (e) => {
      const cb = e.target.closest(".ot-row-check");
      if (!cb) return;
      if (cb.checked) state.selectedIds.add(cb.value);
      else state.selectedIds.delete(cb.value);
      renderBulkBar();
    });

    document.getElementById("otListTableBody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (btn) {
        const action = btn.getAttribute("data-action");
        const id = btn.getAttribute("data-id");
        if (action === "view-detail") openDetailModal(id);
        if (action === "quick-approve") approveRequests([id]);
        if (action === "quick-reject") {
          state.rejectTargetIds = [id];
          document.getElementById("otRejectTargetSummary").textContent =
            `Enter a rejection reason for request ${id}:`;
          document.getElementById("otQuickRejectReason").value = "";
          bootstrap.Modal.getOrCreateInstance(document.getElementById("otRejectModal")).show();
        }
        return;
      }
      // Clicking anywhere else on the row (except checkbox) opens detail modal
      if (e.target.closest("input[type='checkbox']")) return;
      const tr = e.target.closest("tr[data-row-id]");
      if (tr) openDetailModal(tr.getAttribute("data-row-id"));
    });

    // Enterprise Pagination controls
    document.getElementById("otPageSizeSelect").addEventListener("change", (e) => {
      state.pageSize = Number(e.target.value) || 10;
      state.page = 1;
      renderListView();
    });

    document.getElementById("otPageJumpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const totalPages = Math.max(1, Math.ceil(getFilteredRequests().length / state.pageSize));
      const target = Math.min(totalPages, Math.max(1, Number(document.getElementById("otPageJumpInput").value) || 1));
      state.page = target;
      renderListView();
    });

    document.getElementById("otFirstBtn").addEventListener("click", () => {
      state.page = 1;
      renderListView();
    });

    document.getElementById("otPrevBtn").addEventListener("click", () => {
      if (state.page > 1) {
        state.page -= 1;
        renderListView();
      }
    });

    document.getElementById("otNextBtn").addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredRequests().length / state.pageSize));
      if (state.page < totalPages) {
        state.page += 1;
        renderListView();
      }
    });

    document.getElementById("otLastBtn").addEventListener("click", () => {
      state.page = Math.max(1, Math.ceil(getFilteredRequests().length / state.pageSize));
      renderListView();
    });

    document.getElementById("otPageNumbersGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-page]");
      if (!btn) return;
      state.page = Number(btn.getAttribute("data-page")) || 1;
      renderListView();
    });

    // Bulk Action Bar
    document.getElementById("bulkApproveOtBtn").addEventListener("click", () => {
      approveRequests([...state.selectedIds]);
    });

    document.getElementById("bulkRejectOtBtn").addEventListener("click", () => {
      const ids = [...state.selectedIds];
      if (ids.length === 0) return;
      state.rejectTargetIds = ids;
      document.getElementById("otRejectTargetSummary").textContent =
        `Enter a rejection reason for ${ids.length} selected requests:`;
      document.getElementById("otQuickRejectReason").value = "";
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otRejectModal")).show();
    });

    document.getElementById("bulkClearOtBtn").addEventListener("click", () => {
      state.selectedIds.clear();
      renderListView();
    });

    // Quick Reject Modal Confirm
    document.getElementById("confirmQuickRejectBtn").addEventListener("click", () => {
      const reason = document.getElementById("otQuickRejectReason").value.trim();
      if (!reason) {
        notify("Reason Required", "Please provide a brief rejection reason.", "warning");
        return;
      }
      rejectRequests(state.rejectTargetIds, reason);
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otRejectModal")).hide();
    });

    // Detail Modal Approve / Reject
    document.getElementById("detailApproveBtn").addEventListener("click", () => {
      if (!state.activeDetailId) return;
      approveRequests([state.activeDetailId]);
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otDetailModal")).hide();
    });

    document.getElementById("detailRejectBtn").addEventListener("click", () => {
      const box = document.getElementById("detailRejectInputBox");
      if (box.classList.contains("d-none")) {
        box.classList.remove("d-none");
        document.getElementById("detailRejectReasonInput").focus();
        return;
      }
      const reason = document.getElementById("detailRejectReasonInput").value.trim();
      if (!reason) {
        notify("Reason Required", "Please enter a rejection reason before confirming.", "warning");
        return;
      }
      rejectRequests([state.activeDetailId], reason);
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otDetailModal")).hide();
    });

    // Heatmap Navigation & Cell Clicks
    function shiftMonth(delta) {
      const [y, m] = (state.month || "2025-05").split("-").map(Number);
      const next = new Date(y, m - 1 + delta, 1);
      state.month = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`;
      document.getElementById("filterOtMonth").value = state.month;
      renderAll();
    }

    document.getElementById("heatmapPrevMonthBtn").addEventListener("click", () => shiftMonth(-1));
    document.getElementById("heatmapNextMonthBtn").addEventListener("click", () => shiftMonth(1));
    document.getElementById("heatmapCurrentMonthBtn").addEventListener("click", () => {
      state.month = "2025-05";
      document.getElementById("filterOtMonth").value = "2025-05";
      renderAll();
    });
    document.getElementById("heatmapMonthPicker").addEventListener("change", (e) => {
      state.month = e.target.value || "2025-05";
      document.getElementById("filterOtMonth").value = state.month;
      renderAll();
    });

    // Heatmap Enterprise Pagination controls
    const getHeatmapTotalPages = () =>
      Math.max(1, Math.ceil(getVisibleHeatmapEmployees(state.month || "2025-05").length / state.pageSize));

    document.getElementById("heatmapPageSizeSelect").addEventListener("change", (e) => {
      state.pageSize = Number(e.target.value) || 10;
      state.page = 1;
      document.getElementById("otPageSizeSelect").value = String(state.pageSize);
      renderHeatmapView();
    });

    document.getElementById("heatmapPageJumpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const totalPages = getHeatmapTotalPages();
      const target = Math.min(
        totalPages,
        Math.max(1, Number(document.getElementById("heatmapPageJumpInput").value) || 1)
      );
      state.page = target;
      renderHeatmapView();
    });

    document.getElementById("heatmapFirstBtn").addEventListener("click", () => {
      state.page = 1;
      renderHeatmapView();
    });

    document.getElementById("heatmapPrevBtn").addEventListener("click", () => {
      if (state.page > 1) {
        state.page -= 1;
        renderHeatmapView();
      }
    });

    document.getElementById("heatmapNextBtn").addEventListener("click", () => {
      if (state.page < getHeatmapTotalPages()) {
        state.page += 1;
        renderHeatmapView();
      }
    });

    document.getElementById("heatmapLastBtn").addEventListener("click", () => {
      state.page = getHeatmapTotalPages();
      renderHeatmapView();
    });

    document.getElementById("heatmapPageNumbersGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-heatmap-page]");
      if (!btn) return;
      state.page = Number(btn.getAttribute("data-heatmap-page")) || 1;
      renderHeatmapView();
    });

    document.getElementById("otHeatmapBody").addEventListener("click", (e) => {
      const detailBtn = e.target.closest("[data-heat-detail]");
      if (detailBtn) {
        openDetailModal(detailBtn.getAttribute("data-heat-detail"));
        return;
      }
      const createBtn = e.target.closest("[data-heat-create]");
      if (createBtn) {
        openCreateModal({
          empId: createBtn.getAttribute("data-emp-id"),
          date: createBtn.getAttribute("data-date"),
        });
      }
    });

    // Create/Edit Modal Mode Switcher, Group Chips & Live Calculator Inputs
    document.getElementById("otModeSingleBtn").addEventListener("click", () => setFormMode("single"));
    document.getElementById("otModeGroupBtn").addEventListener("click", () => setFormMode("group"));

    document.getElementById("otGroupChipGrid").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-group-emp]");
      if (!chip) return;
      const empId = chip.getAttribute("data-group-emp");
      if (state.groupSelectedEmpIds.has(empId)) state.groupSelectedEmpIds.delete(empId);
      else state.groupSelectedEmpIds.add(empId);
      renderGroupChips();
      updateLiveCalculator();
    });

    document.getElementById("otGroupDeptQuickBtns").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-dept]");
      if (!btn) return;
      const dept = btn.getAttribute("data-quick-dept");
      EMPLOYEES.filter((emp) => emp.dept === dept).forEach((emp) => state.groupSelectedEmpIds.add(emp.id));
      renderGroupChips();
      updateLiveCalculator();
    });

    ["otEmpSelect", "otDateInput", "otStartTimeInput", "otEndTimeInput", "otBreakInput", "otHolidayCheck"].forEach(
      (id) => {
        document.getElementById(id).addEventListener("input", () => {
          if (id === "otDateInput") {
            document.getElementById("otHolidayCheck").checked = isKnownHoliday(
              document.getElementById("otDateInput").value
            );
          }
          updateLiveCalculator();
        });
        document.getElementById(id).addEventListener("change", updateLiveCalculator);
      }
    );

    // Form Submit (Create Single / Create Group / Edit)
    document.getElementById("otRequestForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("otFormEditId").value;
      const date = document.getElementById("otDateInput").value;
      const startTime = document.getElementById("otStartTimeInput").value;
      const endTime = document.getElementById("otEndTimeInput").value;
      const breakMins = Number(document.getElementById("otBreakInput").value) || 0;
      const compMode = document.getElementById("otCompModeSelect").value;
      const isHoliday = document.getElementById("otHolidayCheck").checked;
      const project = document.getElementById("otProjectInput").value.trim();
      const reason = document.getElementById("otReasonInput").value.trim();

      if (!date || !startTime || !endTime || !project || !reason) {
        notify("Missing Fields", "Please fill in date, time slot, project, and reason.", "warning");
        return;
      }

      const metrics = calculateOtMetrics({ date, startTime, endTime, breakMins, isHoliday });
      if (metrics.rawHours <= 0) {
        notify("Invalid Duration", "Net overtime duration must be greater than 0 hours.", "warning");
        return;
      }

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

      if (editId) {
        const existing = otRequests.find((r) => r.id === editId);
        if (existing) {
          existing.empId = document.getElementById("otEmpSelect").value;
          existing.date = date;
          existing.startTime = startTime;
          existing.endTime = endTime;
          existing.breakMins = breakMins;
          existing.compMode = compMode;
          existing.isHoliday = isHoliday;
          existing.project = project;
          existing.reason = reason;
          notify("Updated", `Saved changes to ${editId}.`, "success");
        }
      } else if (state.formMode === "group") {
        const empIds = [...state.groupSelectedEmpIds];
        if (empIds.length === 0) {
          notify("Select Team Members", "Please select at least one employee for Group OT.", "warning");
          return;
        }
        empIds.forEach((empId) => {
          otRequests.unshift({
            id: `OT-2025-0${nextIdCounter++}`,
            empId,
            date,
            startTime,
            endTime,
            breakMins,
            isHoliday,
            compMode,
            project,
            reason,
            status: "Pending",
            submittedAt: nowStr,
            reviewedBy: "",
            reviewedAt: "",
            rejectReason: "",
          });
        });
        notify("Group OT Created", `Submitted ${empIds.length} linked overtime requests.`, "success");
      } else {
        const empId = document.getElementById("otEmpSelect").value;
        otRequests.unshift({
          id: `OT-2025-0${nextIdCounter++}`,
          empId,
          date,
          startTime,
          endTime,
          breakMins,
          isHoliday,
          compMode,
          project,
          reason,
          status: "Pending",
          submittedAt: nowStr,
          reviewedBy: "",
          reviewedAt: "",
          rejectReason: "",
        });
        notify("OT Request Submitted", `Created ${metrics.rawHours.toFixed(1)}h (${metrics.totalPercent}%) request.`, "success");
      }

      state.month = date.slice(0, 7);
      document.getElementById("filterOtMonth").value = state.month;
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otFormModal")).hide();
      renderAll();
    });

    // Import Sample Batch
    document.getElementById("confirmOtImportBtn").addEventListener("click", () => {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      otRequests.unshift(
        {
          id: `OT-2025-0${nextIdCounter++}`,
          empId: "EMP-108",
          date: `${state.month || "2025-05"}-27`,
          startTime: "18:00",
          endTime: "20:30",
          breakMins: 0,
          isHoliday: false,
          compMode: "Paid",
          project: "Imported Timesheet Batch",
          reason: "Regression sign-off for payroll hotfix.",
          status: "Pending",
          submittedAt: nowStr,
          reviewedBy: "",
          reviewedAt: "",
          rejectReason: "",
        },
        {
          id: `OT-2025-0${nextIdCounter++}`,
          empId: "EMP-119",
          date: `${state.month || "2025-05"}-28`,
          startTime: "18:00",
          endTime: "21:00",
          breakMins: 0,
          isHoliday: false,
          compMode: "Comp-off",
          project: "Month-End Close",
          reason: "Reconciling overtime accruals for finance ledger.",
          status: "Pending",
          submittedAt: nowStr,
          reviewedBy: "",
          reviewedAt: "",
          rejectReason: "",
        }
      );
      bootstrap.Modal.getOrCreateInstance(document.getElementById("otImportModal")).hide();
      renderAll();
      notify("Import Successful", "Imported 2 overtime records into the approval queue.", "success");
    });
  }

  /* ------------------------------------------------------------------------
     12. Bootstrap Initialization
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("otListTable")) return;
    initFormOptions();
    bindEvents();
    renderAll();
  });
})();
