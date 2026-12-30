/* ==========================================================================
   NexusOST — Leave Management & Planner Page Module
   ========================================================================== */

/* ==========================================================================
   LEAVE MANAGEMENT & PLANNER PAGE LOGIC
   ========================================================================== */

function initLeaveManagementPage() {
  // Render Chart
  if (typeof window.renderLeaveDistributionChart === "function") {
    window.renderLeaveDistributionChart();
  }

  // 0. View Mode Toggle (Schedule vs List)
  const scheduleViewBtn =
    document.getElementById("scheduleViewBtn") || document.getElementById("calendarViewBtn");
  const listViewBtn =
    document.getElementById("listViewBtn") || document.getElementById("tableViewBtn");
  const leaveScheduleView =
    document.getElementById("leaveScheduleView") || document.getElementById("leaveCalendarView");
  const leaveListView =
    document.getElementById("leaveListView") || document.getElementById("leaveTableView");

  if (scheduleViewBtn && listViewBtn && leaveScheduleView && leaveListView) {
    scheduleViewBtn.addEventListener("click", () => {
      scheduleViewBtn.classList.add("active");
      listViewBtn.classList.remove("active");
      leaveScheduleView.classList.remove("d-none");
      leaveScheduleView.style.display = "block";
      leaveListView.classList.add("d-none");
      leaveListView.style.display = "none";
    });

    listViewBtn.addEventListener("click", () => {
      listViewBtn.classList.add("active");
      scheduleViewBtn.classList.remove("active");
      leaveScheduleView.classList.add("d-none");
      leaveScheduleView.style.display = "none";
      leaveListView.classList.remove("d-none");
      leaveListView.style.display = "block";
    });
  }

  // 1. Compact 1-day / 2-day Leave Pills (Hover-to-Expand)
  initCompactLeavePills();

  // 2. Click empty schedule cell (or Create button) to open Create Leave modal
  initLeaveCellQuickCreate();
}

function initLeaveCellQuickCreate() {
  const table = document.getElementById("leavePlannerTable");
  const modalEl = document.getElementById("requestLeaveModal");
  const form = document.getElementById("requestLeaveForm");
  if (!table || !modalEl || !form) return;

  const empSelect = document.getElementById("leaveModalEmployee");
  const categorySelect = document.getElementById("leaveModalCategory");
  const statusSelect = document.getElementById("leaveModalStatus");
  const startInput = document.getElementById("leaveModalStartDate");
  const endInput = document.getElementById("leaveModalEndDate");
  const durationPreview = document.getElementById("leaveModalDurationPreview");
  const empCapHint = document.getElementById("leaveModalEmpCapHint");
  const complianceAlert = document.getElementById("leaveModalComplianceAlert");
  const noteInput = document.getElementById("leaveModalNote");
  const monthPicker = document.getElementById("scheduleMonthPicker");

  const getActiveMonth = () => (monthPicker && monthPicker.value ? monthPicker.value : "2025-05");

  // Collect employees from schedule rows & annotate empty day cells with real day numbers
  const rows = Array.from(table.querySelectorAll("tbody tr"));
  const employees = [];

  rows.forEach((tr) => {
    const nameEl = tr.querySelector(".leave-emp-name");
    const roleEl = tr.querySelector(".leave-emp-role");
    const empName = nameEl ? nameEl.textContent.trim() : "";
    const empRole = roleEl ? roleEl.textContent.trim() : "";
    if (empName) {
      employees.push({ name: empName, role: empRole, tr });
    }

    let currentDay = 1;
    const cells = Array.from(tr.children).filter(
      (td) => !td.classList.contains("col-employee") && !td.classList.contains("col-leave-total")
    );
    cells.forEach((td) => {
      const span = parseInt(td.getAttribute("colspan") || "1", 10);
      const hasPill = Boolean(td.querySelector(".leave-pill-block"));
      if (!hasPill && span === 1) {
        const dayStr = String(currentDay).padStart(2, "0");
        const dateStr = `${getActiveMonth()}-${dayStr}`;
        td.classList.add("leave-empty-cell");
        td.setAttribute("data-emp-name", empName);
        td.setAttribute("data-day", String(currentDay));
        td.setAttribute("role", "button");
        td.setAttribute("tabindex", "0");
        td.setAttribute("title", `Add leave for ${empName} on ${dateStr}`);
        td.setAttribute("aria-label", `Add leave for ${empName} on ${dateStr}`);
      }
      currentDay += span;
    });
  });

  const LEAVE_MONTHLY_CAP_DAYS = 5;

  function updateLeaveScheduleSummaryColumn() {
    const headRow = table.querySelector("thead tr");
    if (headRow && !headRow.querySelector("th.col-leave-total")) {
      const th = document.createElement("th");
      th.className = "col-leave-total";
      th.textContent = `Total / ${LEAVE_MONTHLY_CAP_DAYS}d Cap`;
      headRow.appendChild(th);
    }

    rows.forEach((tr) => {
      let totalDays = 0;
      Array.from(tr.children).forEach((td) => {
        if (td.classList.contains("col-employee") || td.classList.contains("col-leave-total")) return;
        const pill = td.querySelector(".leave-pill-block");
        if (pill && !pill.classList.contains("is-rejected")) {
          totalDays += parseInt(td.getAttribute("colspan") || "1", 10);
        }
      });

      let capLvl = "normal";
      if (totalDays > LEAVE_MONTHLY_CAP_DAYS) capLvl = "exceeded";
      else if (totalDays >= LEAVE_MONTHLY_CAP_DAYS - 1) capLvl = "warning";

      const capPct = Math.min(100, Math.round((totalDays / LEAVE_MONTHLY_CAP_DAYS) * 100));
      const capFlag =
        capLvl === "exceeded"
          ? `<span class="ot-cap-flag is-exceeded">Over</span>`
          : capLvl === "warning"
          ? `<span class="ot-cap-flag is-warning">Near</span>`
          : `<span class="ot-cap-flag is-normal">Safe</span>`;

      let totalTd = tr.querySelector("td.col-leave-total");
      if (!totalTd) {
        totalTd = document.createElement("td");
        totalTd.className = "col-leave-total";
        tr.appendChild(totalTd);
      }
      totalTd.innerHTML = `
        <div class="ot-cap-header">
          <span class="ot-cap-value">${totalDays}/${LEAVE_MONTHLY_CAP_DAYS}d</span>
          ${capFlag}
        </div>
        <div class="ot-cap-track">
          <div class="ot-cap-fill ${capLvl !== "normal" ? "is-" + capLvl : ""}" style="width: ${capPct}%"></div>
        </div>`;
    });
  }

  updateLeaveScheduleSummaryColumn();

  if (empSelect && employees.length) {
    empSelect.innerHTML = employees
      .map((e) => `<option value="${e.name}">${e.name}${e.role ? " (" + e.role + ")" : ""}</option>`)
      .join("");
  }

  function getEmployeeUsedDays(empName) {
    const matchEmp = employees.find((item) => item.name === empName);
    if (!matchEmp) return 0;
    let used = 0;
    Array.from(matchEmp.tr.children).forEach((td) => {
      if (td.classList.contains("col-employee") || td.classList.contains("col-leave-total")) return;
      const pill = td.querySelector(".leave-pill-block");
      if (pill && !pill.classList.contains("is-rejected")) {
        used += parseInt(td.getAttribute("colspan") || "1", 10);
      }
    });
    return used;
  }

  function updateDurationPreview() {
    let reqDays = 0;
    if (!startInput.value || !endInput.value) {
      durationPreview.textContent = "—";
    } else {
      const start = new Date(startInput.value + "T00:00:00");
      const end = new Date(endInput.value + "T00:00:00");
      const diff = Math.round((end - start) / 86400000) + 1;
      if (diff <= 0) {
        durationPreview.textContent = "Invalid range";
      } else {
        reqDays = diff;
        durationPreview.textContent = `${diff} ${diff === 1 ? "Day" : "Days"}`;
      }
    }

    const empName = empSelect ? empSelect.value : "";
    const usedDays = getEmployeeUsedDays(empName);
    if (empCapHint) {
      empCapHint.innerHTML = `<i class="fa-solid fa-circle-info"></i> Current usage: <strong>${usedDays} / ${LEAVE_MONTHLY_CAP_DAYS}d</strong> this month`;
    }

    if (complianceAlert) {
      const projected = usedDays + reqDays;
      if (reqDays > 0 && projected > LEAVE_MONTHLY_CAP_DAYS) {
        complianceAlert.className = "ot-compliance-alert mt-0 is-exceeded";
        complianceAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation mt-1"></i>
          <div><strong>Monthly Leave Cap Exceeded (&gt;${LEAVE_MONTHLY_CAP_DAYS}d/month):</strong> ${empName} will reach <strong>${projected}d</strong> this month (${usedDays}d used + ${reqDays}d new). Submitting requires HR approval.</div>`;
      } else if (reqDays > 0 && projected >= LEAVE_MONTHLY_CAP_DAYS - 1) {
        complianceAlert.className = "ot-compliance-alert mt-0 is-warning";
        complianceAlert.innerHTML = `<i class="fa-solid fa-circle-exclamation mt-1"></i>
          <div><strong>Approaching ${LEAVE_MONTHLY_CAP_DAYS}d Monthly Limit:</strong> ${empName} will reach <strong>${projected}/${LEAVE_MONTHLY_CAP_DAYS}d</strong> this month (${usedDays}d used + ${reqDays}d new).</div>`;
      } else {
        complianceAlert.className = "ot-compliance-alert mt-0 d-none";
        complianceAlert.innerHTML = "";
      }
    }
  }

  function openLeaveCreateModal(prefill = {}) {
    const activeMonth = getActiveMonth();
    const defaultDate = prefill.date || `${activeMonth}-13`;
    if (prefill.empName && empSelect) {
      empSelect.value = prefill.empName;
    }
    if (categorySelect) categorySelect.value = "Annual Leave";
    if (statusSelect) statusSelect.value = "Pending";
    if (startInput) startInput.value = defaultDate;
    if (endInput) endInput.value = defaultDate;
    if (noteInput) noteInput.value = "";
    updateDurationPreview();
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  if (empSelect) {
    empSelect.addEventListener("change", updateDurationPreview);
  }
  startInput.addEventListener("change", () => {
    if (endInput.value && endInput.value < startInput.value) {
      endInput.value = startInput.value;
    }
    updateDurationPreview();
  });
  endInput.addEventListener("change", updateDurationPreview);

  // Toolbar Create button
  const addLeaveBtn = document.getElementById("addLeaveBtn");
  if (addLeaveBtn) {
    addLeaveBtn.addEventListener("click", () => openLeaveCreateModal());
  }

  // Click / keyboard on empty schedule cells
  table.addEventListener("click", (e) => {
    const emptyCell = e.target.closest("td.leave-empty-cell");
    if (!emptyCell) return;
    const day = String(emptyCell.getAttribute("data-day") || "1").padStart(2, "0");
    openLeaveCreateModal({
      empName: emptyCell.getAttribute("data-emp-name") || "",
      date: `${getActiveMonth()}-${day}`,
    });
  });

  table.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const emptyCell = e.target.closest("td.leave-empty-cell");
    if (!emptyCell) return;
    e.preventDefault();
    const day = String(emptyCell.getAttribute("data-day") || "1").padStart(2, "0");
    openLeaveCreateModal({
      empName: emptyCell.getAttribute("data-emp-name") || "",
      date: `${getActiveMonth()}-${day}`,
    });
  });

  // Submit new leave request and insert pill directly into the schedule row
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const empName = empSelect.value;
    const category = categorySelect.value;
    const startVal = startInput.value;
    const endVal = endInput.value;

    if (!empName || !startVal || !endVal || endVal < startVal) {
      if (typeof showToast === "function") {
        showToast({
          title: "Invalid Leave Dates",
          message: "Please choose a valid start and end date.",
          type: "warning",
        });
      }
      return;
    }

    const startDate = new Date(startVal + "T00:00:00");
    const endDate = new Date(endVal + "T00:00:00");
    const spanDays = Math.round((endDate - startDate) / 86400000) + 1;
    const startDay = startDate.getDate();

    const pillClassMap = {
      "Annual Leave": "leave-pill-annual",
      "Sick Leave": "leave-pill-sick",
      "Personal Leave": "leave-pill-personal",
      "Maternity Leave": "leave-pill-maternity",
      "Remote Leave": "leave-pill-remote",
    };
    const pillClass = pillClassMap[category] || "leave-pill-annual";
    const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const subtitle = spanDays === 1 ? fmt(startDate) : `${fmt(startDate)} – ${fmt(endDate)}`;

    // Insert into matching schedule row if in the currently displayed month
    const matchEmp = employees.find((item) => item.name === empName);
    if (matchEmp && startVal.startsWith(getActiveMonth())) {
      const startCell = matchEmp.tr.querySelector(`td.leave-empty-cell[data-day="${startDay}"]`);
      if (startCell) {
        let actualSpan = 1;
        const cellsToRemove = [];
        let cursor = startCell.nextElementSibling;
        while (actualSpan < spanDays && cursor && cursor.classList.contains("leave-empty-cell")) {
          cellsToRemove.push(cursor);
          cursor = cursor.nextElementSibling;
          actualSpan++;
        }
        cellsToRemove.forEach((c) => c.remove());

        startCell.classList.remove("leave-empty-cell");
        startCell.removeAttribute("role");
        startCell.removeAttribute("tabindex");
        startCell.removeAttribute("title");
        startCell.removeAttribute("aria-label");
        if (actualSpan > 1) startCell.setAttribute("colspan", String(actualSpan));
        startCell.innerHTML = `
          <div class="leave-pill-block ${pillClass}${statusSelect && statusSelect.value === "Pending" ? " is-pending" : ""}">
            <div class="leave-pill-title">${category}</div>
            <div class="leave-pill-subtitle">${subtitle}</div>
          </div>`;
        initCompactLeavePills();
        updateLeaveScheduleSummaryColumn();
      }
    }

    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    if (typeof showToast === "function") {
      showToast({
        title: "Leave Request Created",
        message: `${empName} — ${category} (${subtitle}).`,
        type: "success",
      });
    }
  });
}

function initCompactLeavePills() {
  const pills = document.querySelectorAll("#leavePlannerTable .leave-pill-block");
  if (!pills.length) return;

  pills.forEach((pill) => {
    const cell = pill.closest("td");
    if (!cell) return;

    const span = parseInt(cell.getAttribute("colspan") || "1", 10);
    if (!pill.hasAttribute("tabindex")) {
      pill.setAttribute("tabindex", "0");
    }

    if (span === 1) {
      pill.classList.add("is-single-day");
      if (!pill.getAttribute("data-short-code")) {
        const titleEl = pill.querySelector(".leave-pill-title");
        const title = titleEl ? titleEl.textContent.trim() : "";
        const words = title.split(/\s+/).filter(Boolean);
        const code =
          words.length >= 2
            ? (words[0][0] + words[1][0]).toUpperCase()
            : title.slice(0, 2).toUpperCase() || "1d";
        pill.setAttribute("data-short-code", code);
      }
    } else if (span === 2) {
      pill.classList.add("is-two-day");
    }
  });
}

window.initLeaveManagementPage = initLeaveManagementPage;

document.addEventListener("DOMContentLoaded", () => {
  if (
    document.getElementById("leavePlannerTable") ||
    document.getElementById("requestLeaveModal")
  ) {
    initLeaveManagementPage();
  }
});