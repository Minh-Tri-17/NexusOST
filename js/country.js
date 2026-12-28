/* ==========================================================================
   NexusOST — Country Management Page Module (Mock Data & Modals)
   ========================================================================== */

/* 7. Country Page Modal Handler */
function initCountryPageModal() {
  const countryModalEl = document.getElementById("countryFormModal");
  if (!countryModalEl) return;

  const countryModal =
    typeof bootstrap !== "undefined"
      ? bootstrap.Modal.getInstance(countryModalEl) || new bootstrap.Modal(countryModalEl)
      : null;

  const modalTitle = document.getElementById("countryModalTitle");
  const modalForm = document.getElementById("countryModalForm");
  const modalBadge = document.getElementById("modalHeaderBadge");
  const modalEyebrow = document.getElementById("modalHeaderEyebrow");

  const addBtn = document.getElementById("addCountryBtn");
  const editBtn = document.getElementById("editCountryBtn");

  if (addBtn && countryModal) {
    addBtn.addEventListener("click", () => {
      if (modalEyebrow) {
        modalEyebrow.innerHTML = `<span class="eyebrow-dot"></span> CREATE ENTRY`;
      }
      if (modalBadge) {
        modalBadge.innerHTML = `<i class="fa-solid fa-plus text-success"></i>`;
      }
      if (modalTitle) {
        modalTitle.innerHTML = `
          <i class="fa-solid fa-plus text-success me-2"></i>
          <span>Create New Country</span>
        `;
      }
      if (modalForm) modalForm.reset();
      countryModal.show();
    });
  }

  if (editBtn && countryModal) {
    editBtn.addEventListener("click", () => {
      if (modalEyebrow) {
        modalEyebrow.innerHTML = `<span class="eyebrow-dot"></span> EDIT CONFIGURATION`;
      }
      if (modalBadge) {
        modalBadge.innerHTML = `<i class="fa-solid fa-pen-to-square text-warning"></i>`;
      }
      if (modalTitle) {
        modalTitle.innerHTML = `
          <i class="fa-solid fa-pen-to-square text-warning me-2"></i>
          <span>Update Country Information</span>
        `;
      }
      const elCode = document.getElementById("modalCountryCode");
      const elName = document.getElementById("modalCountryName");
      const elRegion = document.getElementById("modalCountryRegion");
      const elDial = document.getElementById("modalDialCode");
      const elPriority = document.getElementById("modalCountryPriority");
      const elStatus = document.getElementById("modalCountryStatus");

      const checkedBoxes = Array.from(document.querySelectorAll(".country-row-cb:checked"));
      if (checkedBoxes.length > 0) {
        const row = checkedBoxes[0].closest("tr");
        const name = row?.querySelector(".fw-semibold.text-main")?.innerText?.trim() || "Vietnam";
        const code = row?.querySelector(".badge-soft")?.innerText?.replace("#", "").trim() || "VN";
        const region =
          row?.querySelector(".fa-globe-asia, .fa-earth-americas, .fa-earth-europe")
            ?.parentElement?.innerText?.trim() || "Asia";
        if (elCode) elCode.value = code;
        if (elName) elName.value = name;
        if (elRegion) elRegion.value = region;
        if (elDial) elDial.value = "+84";
        if (elPriority) elPriority.value = "High";
        if (elStatus) elStatus.value = "Active";
      } else {
        if (elCode) elCode.value = "VN";
        if (elName) elName.value = "Vietnam";
        if (elRegion) elRegion.value = "Asia";
        if (elDial) elDial.value = "+84";
        if (elPriority) elPriority.value = "High";
        if (elStatus) elStatus.value = "Active";
      }

      countryModal.show();
    });
  }

  // Country Delete Confirmation Dialog Handler
  const deleteBtn = document.getElementById("deleteCountryBtn");
  const deleteModalEl = document.getElementById("countryDeleteConfirmModal");
  const confirmDeleteBtn = document.getElementById("confirmDeleteCountryBtn");

  const deleteModal =
    deleteModalEl && typeof bootstrap !== "undefined"
      ? bootstrap.Modal.getInstance(deleteModalEl) || new bootstrap.Modal(deleteModalEl)
      : null;

  let pendingDeleteRows = [];

  // Table Row Selection & Select All Sync
  const selectAllCb = document.getElementById("selectAllList");
  const rowCheckboxes = document.querySelectorAll(".country-row-cb");

  function updateSelectedExportCount() {
    const checkedCount = Array.from(document.querySelectorAll(".country-row-cb:checked")).length;
    const badge = document.getElementById("exportSelectedItemCountBadge");
    if (badge) {
      badge.textContent = `${checkedCount} Item${checkedCount !== 1 ? "s" : ""} Selected`;
    }
    const exportRadioSelected = document.getElementById("exportScopeSelected");
    if (exportRadioSelected) {
      exportRadioSelected.disabled = checkedCount === 0;
      const card = exportRadioSelected.closest(".custom-radio-card");
      if (card) {
        if (checkedCount === 0) {
          card.classList.add("disabled");
        } else {
          card.classList.remove("disabled");
        }
      }
    }
  }

  if (selectAllCb) {
    selectAllCb.addEventListener("change", (e) => {
      const isChecked = e.target.checked;
      rowCheckboxes.forEach((cb) => {
        const row = cb.closest("tr");
        if (row && !row.classList.contains("d-none")) {
          cb.checked = isChecked;
          if (isChecked) {
            row.classList.add("table-active-row");
          } else {
            row.classList.remove("table-active-row");
          }
        }
      });
      updateSelectedExportCount();
    });
  }

  rowCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      const row = cb.closest("tr");
      if (row) {
        if (cb.checked) {
          row.classList.add("table-active-row");
        } else {
          row.classList.remove("table-active-row");
        }
      }
      if (selectAllCb) {
        const visibleCbs = Array.from(rowCheckboxes).filter((c) => {
          const r = c.closest("tr");
          return r && !r.classList.contains("d-none");
        });
        const checkedCount = visibleCbs.filter((c) => c.checked).length;
        selectAllCb.checked = checkedCount > 0 && checkedCount === visibleCbs.length;
        selectAllCb.indeterminate = checkedCount > 0 && checkedCount < visibleCbs.length;
      }
      updateSelectedExportCount();
    });
  });

  if (deleteBtn && deleteModal) {
    deleteBtn.addEventListener("click", () => {
      const checkedBoxes = Array.from(document.querySelectorAll(".country-row-cb:checked"));

      const targetDesc = document.getElementById("deleteModalDesc");

      if (checkedBoxes.length > 0) {
        pendingDeleteRows = checkedBoxes.map((cb) => cb.closest("tr")).filter(Boolean);

        if (pendingDeleteRows.length === 1) {
          const row = pendingDeleteRows[0];
          const name = row.querySelector(".fw-semibold.text-main")?.innerText?.trim() || "Vietnam";
          const code = row.querySelector(".badge-soft")?.innerText?.trim() || "#VN";

          if (targetDesc) {
            targetDesc.innerHTML = `Bạn có chắc chắn muốn xóa quốc gia <strong>${name} (${code})</strong> không?`;
          }
        } else {
          if (targetDesc) {
            targetDesc.innerHTML = `Bạn có chắc chắn muốn xóa <strong>${pendingDeleteRows.length} quốc gia đã chọn</strong> không?`;
          }
        }
      } else {
        // If no row is checked, select the first visible non-deleted row as current target
        const firstRow = document.querySelector("#countryTableBody tr:not(.deleted-row)");
        if (firstRow) {
          pendingDeleteRows = [firstRow];
          const name =
            firstRow.querySelector(".fw-semibold.text-main")?.innerText?.trim() || "Vietnam";
          const code = firstRow.querySelector(".badge-soft")?.innerText?.trim() || "#VN";

          if (targetDesc) {
            targetDesc.innerHTML = `Bạn có chắc chắn muốn xóa quốc gia <strong>${name} (${code})</strong> không?`;
          }
        } else {
          showToast({
            title: "Không có dữ liệu",
            message: "Không tìm thấy bản ghi quốc gia phù hợp để xóa.",
            type: "warning",
            duration: 3500,
          });
          return;
        }
      }

      deleteModal.show();
    });
  }

  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener("click", () => {
      if (deleteModal) deleteModal.hide();

      if (pendingDeleteRows && pendingDeleteRows.length > 0) {
        const chkIsDelete = document.getElementById("chkIsDelete");
        const isShowDeletedActive = chkIsDelete && chkIsDelete.checked;
        const deletedCount = pendingDeleteRows.length;
        const deletedFirstName =
          pendingDeleteRows[0].querySelector(".fw-semibold.text-main")?.innerText?.trim() ||
          "Bản ghi";

        pendingDeleteRows.forEach((row) => {
          row.classList.add("deleted-row");
          if (!isShowDeletedActive) {
            row.classList.add("d-none");
          } else {
            row.classList.add("table-danger-subtle");
          }

          const cb = row.querySelector(".country-row-cb");
          if (cb) cb.checked = false;
          row.classList.remove("table-active-row");

          // Add strikethrough and soft delete badge if not already added
          const nameCol = row.children[2];
          if (nameCol && !nameCol.querySelector(".badge-deleted-tag")) {
            const nameEl = nameCol.querySelector(".fw-semibold.text-main");
            if (nameEl) nameEl.classList.add("text-decoration-line-through");
            const avatarEl = nameCol.querySelector(".country-avatar-badge");
            if (avatarEl) avatarEl.className = "country-avatar-badge avatar-deleted";

            const badgeSpan = document.createElement("span");
            badgeSpan.className =
              "badge bg-danger-subtle text-danger border border-danger-subtle fs-xs rounded-pill px-2 py-0.5 mt-1 badge-deleted-tag d-inline-flex align-items-center gap-1";
            badgeSpan.innerHTML = `<i class="fa-solid fa-trash-can"></i> Soft Deleted`;
            nameEl?.parentElement?.appendChild(badgeSpan);
          }
        });

        if (selectAllCb) {
          selectAllCb.checked = false;
          selectAllCb.indeterminate = false;
        }

        updateSelectedExportCount();

        // Update active stats counter
        const activeStatEl = document.getElementById("statActiveMarkets");
        if (activeStatEl) {
          const currentVal = parseInt(activeStatEl.innerText.replace(/,/g, ""), 10);
          if (!isNaN(currentVal) && currentVal >= deletedCount) {
            activeStatEl.innerText = (currentVal - deletedCount).toString();
          }
        }

        showToast({
          title: "Đã xóa bản ghi / Record Deleted",
          message:
            deletedCount === 1
              ? `Quốc gia "${deletedFirstName}" đã được chuyển sang trạng thái đã xóa (Soft Delete).`
              : `${deletedCount} quốc gia đã được chuyển sang trạng thái đã xóa (Soft Delete).`,
          type: "danger",
          duration: 4000,
        });

        pendingDeleteRows = [];
      }
    });
  }

  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (countryModal) countryModal.hide();

      const isEdit = modalTitle && modalTitle.innerText.toLowerCase().includes("update");

      showToast({
        title: isEdit ? "Changes Saved" : "Country Created",
        message: isEdit
          ? "Country information has been updated successfully."
          : "New country record has been created successfully.",
        type: "success",
        duration: 4000,
      });
    });
  }

  // Initialize Import Modal handler
  initCountryImportModal();
  // Initialize Export Modal handler
  initCountryExportModal();
  // Initialize Country Table Loading Skeleton (Bootstrap Placeholders)
  initCountryTableSkeleton();
}

/* 8. Country Import Modal Handler & Dropzone Logic */
function initCountryImportModal() {
  const importModalEl = document.getElementById("countryImportModal");
  const importBtn = document.getElementById("importCountryBtn");
  if (!importModalEl) return;

  const importModal =
    typeof bootstrap !== "undefined"
      ? bootstrap.Modal.getInstance(importModalEl) || new bootstrap.Modal(importModalEl)
      : null;

  if (importBtn && importModal) {
    importBtn.addEventListener("click", () => {
      importModal.show();
    });
  }

  const dropzone = document.getElementById("importDropzone");
  const fileInput = document.getElementById("importFileInput");
  const previewCard = document.getElementById("importFilePreview");
  const fileNameText = document.getElementById("fileNameText");
  const fileSizeText = document.getElementById("fileSizeText");
  const removeFileBtn = document.getElementById("removeFileBtn");
  const importForm = document.getElementById("countryImportForm");
  const processBtn = document.getElementById("processImportBtn");

  const progressContainer = document.getElementById("importProgressContainer");
  const progressStatusText = document.getElementById("importProgressStatusText");
  const progressPercentText = document.getElementById("importProgressPercentText");
  const progressBar = document.getElementById("importProgressBar");

  let selectedFile = null;
  let progressInterval = null;

  function formatBytes(bytes) {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }

  function resetProgressBar() {
    if (progressInterval) clearInterval(progressInterval);
    if (progressContainer) progressContainer.classList.add("d-none");
    if (progressBar) {
      progressBar.style.width = "0%";
      progressBar.setAttribute("aria-valuenow", "0");
    }
    if (progressPercentText) progressPercentText.textContent = "0%";
    if (progressStatusText) progressStatusText.textContent = "Parsing spreadsheet data...";
  }

  function handleFileSelect(file) {
    if (!file) return;
    selectedFile = file;

    if (fileNameText) fileNameText.textContent = file.name;
    if (fileSizeText) fileSizeText.textContent = formatBytes(file.size);

    if (previewCard) previewCard.classList.remove("d-none");
    resetProgressBar();
  }

  function clearSelectedFile() {
    selectedFile = null;
    if (fileInput) fileInput.value = "";
    if (previewCard) previewCard.classList.add("d-none");
    if (fileNameText) fileNameText.textContent = "";
    if (fileSizeText) fileSizeText.textContent = "";
    resetProgressBar();
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => {
      fileInput.click();
    });

    ["dragenter", "dragover"].forEach((eventName) => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach((eventName) => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove("dragover");
      });
    });

    dropzone.addEventListener("drop", (e) => {
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        handleFileSelect(files[0]);
      }
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFileSelect(e.target.files[0]);
      }
    });
  }

  if (removeFileBtn) {
    removeFileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearSelectedFile();
    });
  }

  if (importForm) {
    importForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!selectedFile && fileInput && (!fileInput.files || fileInput.files.length === 0)) {
        showToast({
          title: "File Required",
          message: "Please choose an Excel (.xlsx) or CSV file to import.",
          type: "warning",
          duration: 4000,
        });
        return;
      }

      if (processBtn) {
        processBtn.disabled = true;
        processBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-1"></i> Processing...`;
      }

      // Show Progress Bar and start animation
      if (progressContainer) progressContainer.classList.remove("d-none");
      let currentProgress = 0;

      if (progressInterval) clearInterval(progressInterval);

      progressInterval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 15) + 10;
        if (currentProgress > 100) currentProgress = 100;

        if (progressBar) {
          progressBar.style.width = currentProgress + "%";
          progressBar.setAttribute("aria-valuenow", currentProgress);
        }
        if (progressPercentText) {
          progressPercentText.textContent = currentProgress + "%";
        }

        if (progressStatusText) {
          if (currentProgress < 30) {
            progressStatusText.textContent = "Reading & parsing file data...";
          } else if (currentProgress < 70) {
            progressStatusText.textContent = "Validating country ISO records...";
          } else if (currentProgress < 100) {
            progressStatusText.textContent = "Saving country records to database...";
          } else {
            progressStatusText.textContent = "Import completed successfully!";
          }
        }

        if (currentProgress >= 100) {
          clearInterval(progressInterval);

          setTimeout(() => {
            if (importModal) importModal.hide();

            showToast({
              title: "Import Successful",
              message: `Successfully processed "${selectedFile ? selectedFile.name : "data file"}" and updated country records.`,
              type: "success",
              duration: 4500,
            });

            clearSelectedFile();
            if (processBtn) {
              processBtn.disabled = false;
              processBtn.innerHTML = `<i class="fa-solid fa-file-import me-1"></i> Start Import`;
            }
          }, 400);
        }
      }, 150);
    });
  }
}

/* 9. Country Export Modal Handler & Scope Selection Logic */
function initCountryExportModal() {
  const exportModalEl = document.getElementById("countryExportModal");
  const exportBtn = document.getElementById("exportCountryBtn");
  if (!exportModalEl) return;

  const exportModal =
    typeof bootstrap !== "undefined"
      ? bootstrap.Modal.getInstance(exportModalEl) || new bootstrap.Modal(exportModalEl)
      : null;

  if (exportBtn && exportModal) {
    exportBtn.addEventListener("click", () => {
      exportModal.show();
    });
  }

  const exportForm = document.getElementById("countryExportForm");
  const processExportBtn = document.getElementById("processExportBtn");
  const exportProgressContainer = document.getElementById("exportProgressContainer");
  const exportProgressStatusText = document.getElementById("exportProgressStatusText");
  const exportProgressPercentText = document.getElementById("exportProgressPercentText");
  const exportProgressBar = document.getElementById("exportProgressBar");

  let exportInterval = null;

  function resetExportProgress() {
    if (exportInterval) clearInterval(exportInterval);
    if (exportProgressContainer) exportProgressContainer.classList.add("d-none");
    if (exportProgressBar) {
      exportProgressBar.style.width = "0%";
      exportProgressBar.setAttribute("aria-valuenow", "0");
    }
    if (exportProgressPercentText) exportProgressPercentText.textContent = "0%";
    if (exportProgressStatusText)
      exportProgressStatusText.textContent = "Generating export file...";
  }

  if (exportForm) {
    exportForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const selectedScopeInput = document.querySelector('input[name="exportScope"]:checked');
      const scopeValue = selectedScopeInput ? selectedScopeInput.value : "all";

      let scopeLabel = "all country data (120 items)";
      if (scopeValue === "current") {
        scopeLabel = "current page (10 items)";
      } else if (scopeValue === "selected") {
        scopeLabel = "selected items (3 items)";
      }

      if (processExportBtn) {
        processExportBtn.disabled = true;
        processExportBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-1"></i> Exporting...`;
      }

      if (exportProgressContainer) exportProgressContainer.classList.remove("d-none");
      let currentProgress = 0;

      if (exportInterval) clearInterval(exportInterval);

      exportInterval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 18) + 12;
        if (currentProgress > 100) currentProgress = 100;

        if (exportProgressBar) {
          exportProgressBar.style.width = currentProgress + "%";
          exportProgressBar.setAttribute("aria-valuenow", currentProgress);
        }
        if (exportProgressPercentText) {
          exportProgressPercentText.textContent = currentProgress + "%";
        }

        if (exportProgressStatusText) {
          if (currentProgress < 30) {
            exportProgressStatusText.textContent = "Preparing export dataset...";
          } else if (currentProgress < 75) {
            exportProgressStatusText.textContent = "Generating Excel spreadsheet...";
          } else if (currentProgress < 100) {
            exportProgressStatusText.textContent = "Finalizing file download...";
          } else {
            exportProgressStatusText.textContent = "Export completed successfully!";
          }
        }

        if (currentProgress >= 100) {
          clearInterval(exportInterval);

          setTimeout(() => {
            if (exportModal) exportModal.hide();

            showToast({
              title: "Export Completed",
              message: `Successfully exported ${scopeLabel} into Excel file.`,
              type: "success",
              duration: 4500,
            });

            resetExportProgress();
            if (processExportBtn) {
              processExportBtn.disabled = false;
              processExportBtn.innerHTML = `<i class="fa-solid fa-file-export me-1"></i> Start Export`;
            }
          }, 400);
        }
      }, 140);
    });
  }
}

/* ==========================================================================
   BOOTSTRAP PLACEHOLDERS TABLE SKELETON CONTROLLER
   ========================================================================== */
function renderCountrySkeletonRows(count = 6) {
  let rowsHtml = "";
  for (let i = 0; i < count; i++) {
    const nameWidth = [60, 75, 50, 65, 70, 80][i % 6];
    const capitalWidth = [50, 70, 60, 45, 65, 55][i % 6];
    const popWidth = [65, 55, 75, 60, 50, 70][i % 6];
    const userWidth = [70, 55, 65, 80, 60, 75][i % 6];
    const noteWidth = [85, 65, 90, 75, 80, 70][i % 6];

    rowsHtml += `
      <tr class="skeleton-row placeholder-glow">
        <td class="col-pin">
          <span class="placeholder col-12 rounded opacity-25" style="height: 18px;"></span>
        </td>
        <td>
          <span class="placeholder col-9 rounded-pill bg-secondary opacity-50" style="height: 22px;"></span>
        </td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <span class="placeholder rounded-circle bg-secondary opacity-50" style="width: 32px; height: 32px; flex-shrink: 0;"></span>
            <div class="flex-grow-1">
              <span class="placeholder col-${nameWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
            </div>
          </div>
        </td>
        <td>
          <span class="placeholder col-${capitalWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-8 rounded-pill bg-primary opacity-25" style="height: 22px;"></span>
        </td>
        <td>
          <span class="placeholder col-${popWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-9 rounded-pill bg-danger opacity-25" style="height: 22px;"></span>
        </td>
        <td>
          <span class="placeholder col-8 rounded-pill bg-success opacity-25" style="height: 22px;"></span>
        </td>
        <td>
          <span class="placeholder col-${userWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-7 rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-${userWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-7 rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
        <td>
          <span class="placeholder col-${noteWidth} rounded bg-secondary opacity-50" style="height: 16px;"></span>
        </td>
      </tr>
    `;
  }
  return rowsHtml;
}

function loadCountryTableData(showToastNotice = false, delayMs = 1200) {
  const tableBody = document.getElementById("countryTableBody");
  if (!tableBody) return;

  // Cache original HTML content if not cached
  if (!window._cachedCountryRowsHtml) {
    window._cachedCountryRowsHtml = tableBody.innerHTML;
  }

  // Render Bootstrap Placeholders Skeleton
  tableBody.innerHTML = renderCountrySkeletonRows(6);

  const reloadBtn = document.getElementById("reloadCountryTableBtn");
  if (reloadBtn) {
    reloadBtn.disabled = true;
    reloadBtn.classList.add("disabled");
    const icon = reloadBtn.querySelector("i");
    if (icon) icon.className = "fa-solid fa-rotate-right fa-spin";
  }

  setTimeout(() => {
    tableBody.innerHTML = window._cachedCountryRowsHtml;

    // Preserve IsDelete filter state
    const chkIsDelete = document.getElementById("chkIsDelete");
    if (chkIsDelete && chkIsDelete.checked) {
      const deletedRows = tableBody.querySelectorAll(".deleted-row");
      deletedRows.forEach((r) => r.classList.remove("d-none"));
    }

    if (reloadBtn) {
      reloadBtn.disabled = false;
      reloadBtn.classList.remove("disabled");
      const icon = reloadBtn.querySelector("i");
      if (icon) icon.className = "fa-solid fa-rotate-right";
    }

    if (showToastNotice && typeof showToast === "function") {
      showToast({
        title: "Tải dữ liệu thành công",
        message: "Dữ liệu bảng Quốc Gia đã được tải thành công với hiệu ứng Bootstrap Placeholders!",
        type: "success",
        duration: 3500,
      });
    }
  }, delayMs);
}

function initCountryTableSkeleton() {
  const reloadBtn = document.getElementById("reloadCountryTableBtn");
  if (reloadBtn && !reloadBtn.dataset.bound) {
    reloadBtn.dataset.bound = "true";
    reloadBtn.addEventListener("click", () => {
      loadCountryTableData(true, 1200);
    });
  }

  // Run skeleton loading simulation on initial page load once
  if (!window._countrySkeletonLoaded) {
    window._countrySkeletonLoaded = true;
    loadCountryTableData(false, 1000);
  }
}


// Expose globally
window.initCountryPageModal = initCountryPageModal;
window.initCountryImportModal = initCountryImportModal;
window.initCountryExportModal = initCountryExportModal;
window.renderCountrySkeletonRows = renderCountrySkeletonRows;
window.loadCountryTableData = loadCountryTableData;
window.initCountryTableSkeleton = initCountryTableSkeleton;

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("countryFormModal")) {
    initCountryPageModal();
  }
});