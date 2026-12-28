document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initSidebarActiveState();
  initMobileSidebarToggle();
  initTopbarScrollEffect();
  initTopbarInteractiveControls();
  initFilterChipsSystem();
  initIsDeleteFilter();

  // Render Dashboard Charts
  if (
    document.getElementById("chartMonthlyOverview") &&
    typeof renderMonthlyWorkforceOverviewChart === "function"
  ) {
    renderMonthlyWorkforceOverviewChart();
  }
  if (
    document.getElementById("chartDepartmentCategories") &&
    typeof renderDepartmentCategoriesDonutChart === "function"
  ) {
    renderDepartmentCategoriesDonutChart();
  }
  if (
    document.getElementById("chartEmployeeOrgTree") &&
    typeof initEmployeeOrgChart === "function"
  ) {
    initEmployeeOrgChart();
  }
  if (
    (document.getElementById("map") || document.getElementById("chartApexMap")) &&
    typeof initApexMap === "function"
  ) {
    initApexMap();
  }
});

/* 1. Sidebar Active Link matching current path */
function initSidebarActiveState() {
  const currentPath = window.location.pathname.split("/").pop() || "dashboard.html";

  // Handle standard nav links (exclude collapse-toggle)
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link:not(.collapse-toggle)");
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (
      href === currentPath ||
      (currentPath === "" && href === "dashboard.html") ||
      (currentPath === "index.html" && href === "dashboard.html")
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Handle submenu links (Country, Province, Ward)
  const submenuLinks = document.querySelectorAll(".submenu-link");
  let isSubmenuActive = false;

  submenuLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
      isSubmenuActive = true;
    } else {
      link.classList.remove("active");
    }
  });

  // If a submenu link is active, expand parent Categories collapse and set it active
  if (isSubmenuActive) {
    const categoriesToggle = document.querySelector(".collapse-toggle");
    const categoriesCollapse = document.getElementById("collapseCategories");
    if (categoriesToggle && categoriesCollapse) {
      categoriesToggle.classList.add("active");
      categoriesToggle.classList.remove("collapsed");
      categoriesToggle.setAttribute("aria-expanded", "true");
      categoriesCollapse.classList.add("show");
    }
  }
}

/* 2. Desktop & Mobile Sidebar Toggle */
function initMobileSidebarToggle() {
  const toggleBtn = document.getElementById("sidebarToggleBtn");
  const sidebar = document.querySelector(".app-sidebar");

  // Create or select mobile backdrop overlay
  let backdrop = document.querySelector(".sidebar-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    document.body.appendChild(backdrop);
  }

  // Helper function to close mobile sidebar drawer
  const closeMobileSidebar = () => {
    if (sidebar) sidebar.classList.remove("show-sidebar");
    if (backdrop) backdrop.classList.remove("show");
  };

  // Helper function to open mobile sidebar drawer
  const openMobileSidebar = () => {
    if (sidebar) sidebar.classList.add("show-sidebar");
    if (backdrop) backdrop.classList.add("show");
  };

  // Apply saved collapsed preference on desktop
  const isCollapsed = localStorage.getItem("nexus_sidebar_collapsed") === "true";
  if (isCollapsed && window.innerWidth >= 992) {
    document.documentElement.classList.add("sidebar-collapsed");
  } else if (window.innerWidth >= 992) {
    document.documentElement.classList.remove("sidebar-collapsed");
  }

  // Toggle button click handler
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.innerWidth < 992) {
        if (sidebar.classList.contains("show-sidebar")) {
          closeMobileSidebar();
        } else {
          openMobileSidebar();
        }
      } else {
        document.documentElement.classList.toggle("sidebar-collapsed");
        const nowCollapsed = document.documentElement.classList.contains("sidebar-collapsed");
        localStorage.setItem("nexus_sidebar_collapsed", nowCollapsed);
      }
    });
  }

  const mobileCloseBtn = document.querySelector(".sidebar-mobile-close");
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", closeMobileSidebar);
  }

  // Event listener to close sidebar when clicking backdrop
  if (backdrop) {
    backdrop.addEventListener("click", closeMobileSidebar);
  }

  // Auto-close mobile sidebar when clicking any navigation link
  const navLinks = document.querySelectorAll(".sidebar-nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        closeMobileSidebar();
      }
    });
  });

  // Auto-close mobile sidebar on window resize to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 992) {
      closeMobileSidebar();
    }
  });
}

/* 3. Dark/Light Theme & Mono/Multi Palette Toggle Functionality */
function withThemeSwitchFreeze(applyFn) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  applyFn();
  void root.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
}

function syncThemeColorMeta() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      isDark ? (isMulti ? "#121214" : "#121110") : isMulti ? "#f5f7fc" : "#f7f5f3",
    );
  }
}

function refreshThemedVisuals() {
  if (typeof window.rethemeCharts === "function") {
    window.rethemeCharts();
  }
  if (typeof window.initEmployeeOrgChart === "function") {
    window.initEmployeeOrgChart();
  }
  if (typeof window.initApexMap === "function") {
    window.initApexMap();
  }
}

function initThemeToggle() {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const savedTheme = localStorage.getItem("nexus_theme") || "light";

  // Apply saved theme on initial load
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
  initPaletteToggle();
  syncThemeColorMeta();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      withThemeSwitchFreeze(() => {
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("nexus_theme", newTheme);
        updateThemeIcon(newTheme);
        syncThemeColorMeta();
      });
      refreshThemedVisuals();
    });
  }
}

function syncBrandLogos(palette) {
  const targetSrc =
    palette === "multi" ? "../assets/logo-multi.png" : "../assets/logo-mono.png";
  document.querySelectorAll(".brand-logo-img").forEach((img) => {
    if (img.getAttribute("src") !== targetSrc) {
      img.setAttribute("src", targetSrc);
    }
  });
}

function initPaletteToggle() {
  const paletteToggleBtn = document.getElementById("paletteToggleBtn");
  const savedPalette = localStorage.getItem("nexus_palette") || "multi";

  document.documentElement.setAttribute("data-palette", savedPalette);
  updatePaletteIcon(savedPalette);
  syncBrandLogos(savedPalette);

  if (paletteToggleBtn) {
    paletteToggleBtn.addEventListener("click", () => {
      const currentPalette = document.documentElement.getAttribute("data-palette") || "multi";
      const newPalette = currentPalette === "multi" ? "mono" : "multi";

      withThemeSwitchFreeze(() => {
        document.documentElement.setAttribute("data-palette", newPalette);
        localStorage.setItem("nexus_palette", newPalette);
        updatePaletteIcon(newPalette);
        syncBrandLogos(newPalette);
        syncThemeColorMeta();
      });
      refreshThemedVisuals();
    });
  }
}

function updatePaletteIcon(palette) {
  const btn = document.getElementById("paletteToggleBtn");
  if (!btn) return;
  const label =
    palette === "multi"
      ? "Switch to Monochrome Mode"
      : "Switch to Multi-Color Mode";
  btn.setAttribute("title", label);
  btn.setAttribute("aria-label", label);
  btn.setAttribute("aria-pressed", palette === "multi" ? "true" : "false");
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#themeToggleBtn i");
  if (icon) {
    if (theme === "dark") {
      icon.className = "fa-solid fa-sun";
      icon.parentElement.setAttribute("title", "Switch to Light Mode");
      icon.parentElement.setAttribute("aria-label", "Switch to Light Mode");
    } else {
      icon.className = "fa-regular fa-moon";
      icon.parentElement.setAttribute("title", "Switch to Dark Mode");
      icon.parentElement.setAttribute("aria-label", "Switch to Dark Mode");
    }
  }
}

/* 4. Topbar Scroll Effect */
function initTopbarScrollEffect() {
  const topbar = document.querySelector(".app-topbar");
  if (!topbar) return;

  const handleScroll = () => {
    if (window.scrollY > 10) {
      topbar.classList.add("topbar-scrolled");
    } else {
      topbar.classList.remove("topbar-scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* 5. Interactive Topbar Controls (Search, Language, Notifications) */
function initTopbarInteractiveControls() {
  initLanguageDropdown();

  const notifBtn = document.getElementById("notifBellBtn");
  if (notifBtn) {
    initNotificationDropdown(notifBtn);
  }
}

function initLanguageDropdown() {
  const savedLang = localStorage.getItem("nexus_lang") || "vi";
  document.documentElement.setAttribute("lang", savedLang);

  const langItems = document.querySelectorAll(".lang-dropdown-menu .dropdown-item[data-lang]");
  if (!langItems.length) return;

  langItems.forEach((item) => {
    const code = item.getAttribute("data-lang");
    if (code === savedLang) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }

    item.addEventListener("click", (e) => {
      e.preventDefault();
      const selectedCode = item.getAttribute("data-lang");

      langItems.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");

      localStorage.setItem("nexus_lang", selectedCode);
      document.documentElement.setAttribute("lang", selectedCode);

      const langName = item.querySelector(".lang-name")?.textContent || selectedCode;
      if (typeof showToast === "function") {
        showToast({
          title: "Ngôn ngữ đã thay đổi",
          message: `Hệ thống đã chuyển sang ${langName}`,
          type: "info",
        });
      }
    });
  });
}

/* ==========================================================================
   NexusOST Enterprise Notification Dropdown & Modal Manager
   ========================================================================== */

function initNotificationDropdown(notifBtn) {
  if (!notifBtn) notifBtn = document.getElementById("notifBellBtn");
  if (!notifBtn || notifBtn.dataset.notifDropdownInit === "true") return;
  notifBtn.dataset.notifDropdownInit = "true";

  // Handle Mark All Read in static HTML Dropdown
  const markAllBtn = document.getElementById("dropdownMarkAllReadBtn");
  if (markAllBtn && !markAllBtn.dataset.bound) {
    markAllBtn.dataset.bound = "true";
    markAllBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".notif-dropdown .notif-item").forEach((el) => {
        el.classList.remove("unread");
        const dot = el.querySelector(".unread-dot");
        if (dot) dot.remove();
      });
      const badgeText = document.getElementById("dropdownUnreadBadge");
      if (badgeText) badgeText.innerText = "0 chưa đọc";
      const bellBadge = notifBtn.querySelector(".badge-dot");
      if (bellBadge) bellBadge.style.display = "none";

      if (typeof showToast === "function") {
        showToast({
          title: "Thông báo",
          message: "Đã đánh dấu tất cả thông báo là đã đọc",
          type: "info",
        });
      }
    });
  }

  // Handle click on item in static HTML dropdown
  const itemEls = document.querySelectorAll(".notif-dropdown .notif-item");
  itemEls.forEach((el) => {
    if (!el.dataset.bound) {
      el.dataset.bound = "true";
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        el.classList.remove("unread");
        const dot = el.querySelector(".unread-dot");
        if (dot) dot.remove();
        updateNotifBellBadge(notifBtn);
      });
    }
  });

  // Bind static Modal events if Modal exists
  bindNotifModalEvents();
}

function updateNotifBellBadge(notifBtn) {
  if (!notifBtn) notifBtn = document.getElementById("notifBellBtn");

  const modalEl = document.getElementById("nexusAllNotifModal");
  let unreadCount = 0;
  if (modalEl) {
    unreadCount = modalEl.querySelectorAll(".notif-modal-item.unread").length;
  } else {
    unreadCount = document.querySelectorAll(".notif-dropdown .notif-item.unread").length;
  }

  if (notifBtn) {
    let badge = notifBtn.querySelector(".badge-dot");
    notifBtn.classList.toggle("has-unread", unreadCount > 0);

    if (unreadCount > 0) {
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "badge-dot";
        notifBtn.appendChild(badge);
      }
      badge.innerText = unreadCount;
      badge.style.display = "inline-flex";
    } else {
      if (badge) {
        badge.style.display = "none";
      }
    }
  }

  const badgeText = document.getElementById("dropdownUnreadBadge");
  if (badgeText) badgeText.innerText = `${unreadCount} chưa đọc`;

  updateNotifModalCounts();
}

function updateNotifModalCounts() {
  const modalEl = document.getElementById("nexusAllNotifModal");
  if (!modalEl) return;

  const allItems = modalEl.querySelectorAll(".notif-modal-item");
  const unreadItems = modalEl.querySelectorAll(".notif-modal-item.unread");
  const totalCount = allItems.length;
  const unreadCount = unreadItems.length;
  const readCount = totalCount - unreadCount;

  const totalBadge = modalEl.querySelector("#modalTotalNotifBadge");
  if (totalBadge) totalBadge.innerText = totalCount;

  const totalText = modalEl.querySelector("#modalTotalCountText");
  if (totalText) totalText.innerText = totalCount;

  const unreadText = modalEl.querySelector("#modalUnreadCountText");
  if (unreadText) unreadText.innerText = unreadCount;

  const readText = modalEl.querySelector("#modalReadCountText");
  if (readText) readText.innerText = readCount;
}

function ensureNotifModalCreated() {
  // Modal is defined directly in static HTML
  bindNotifModalEvents();
}

function bindNotifModalEvents() {
  const modalEl = document.getElementById("nexusAllNotifModal");
  if (!modalEl) return;

  updateNotifModalCounts();

  if (modalEl.dataset.eventsBound === "true") return;
  modalEl.dataset.eventsBound = "true";

  // Mark all read in static HTML modal
  const markAllBtn = modalEl.querySelector("#modalMarkAllReadBtn");
  if (markAllBtn) {
    markAllBtn.addEventListener("click", () => {
      modalEl.querySelectorAll(".notif-modal-item").forEach((item) => {
        item.classList.remove("unread");
        const badge = item.querySelector(".badge");
        if (badge) badge.remove();
        const markBtn = item.querySelector(".mark-read-item-btn");
        if (markBtn) markBtn.remove();
      });
      updateNotifBellBadge();
      if (typeof showToast === "function") {
        showToast({ title: "Thông báo", message: "Đã đánh dấu tất cả là đã đọc", type: "info" });
      }
    });
  }

  // Clear read notifications in static HTML modal
  const clearReadBtn = modalEl.querySelector("#modalClearReadBtn");
  if (clearReadBtn) {
    clearReadBtn.addEventListener("click", () => {
      modalEl.querySelectorAll(".notif-modal-item:not(.unread)").forEach((item) => {
        item.remove();
      });
      updateNotifBellBadge();
      if (typeof showToast === "function") {
        showToast({ title: "Thông báo", message: "Đã xóa các thông báo đã đọc", type: "warning" });
      }
    });
  }

  // Item mark read action inside modal
  modalEl.querySelectorAll(".mark-read-item-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = btn.closest(".notif-modal-item");
      if (item) {
        item.classList.remove("unread");
        const badge = item.querySelector(".badge");
        if (badge) badge.remove();
        btn.remove();
        updateNotifBellBadge();
      }
    });
  });

  // Item delete action inside modal
  modalEl.querySelectorAll(".delete-item-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = btn.closest(".notif-modal-item");
      if (item) {
        item.remove();
        updateNotifBellBadge();
      }
    });
  });
}

function openNotificationModal() {
  bindNotifModalEvents();
  const modalEl = document.getElementById("nexusAllNotifModal");
  if (modalEl) {
    const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modal.show();
  }
}

/* 6. Nexus Enterprise Toast Notification System */
function showToast({
  title = "Notification",
  message = "",
  type = "success", // 'primary' | 'info' | 'success' | 'warning' | 'danger'
  duration = 4000,
  icon = null,
} = {}) {
  let container = document.getElementById("nexusToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "nexusToastContainer";
    container.className = "toast-container-custom";
    document.body.appendChild(container);
  }

  const iconMap = {
    primary: "fa-solid fa-bell",
    info: "fa-solid fa-circle-info",
    success: "fa-solid fa-circle-check",
    warning: "fa-solid fa-triangle-exclamation",
    danger: "fa-solid fa-circle-xmark",
  };

  const validTypes = ["primary", "info", "success", "warning", "danger"];
  const toastType = validTypes.includes(type) ? type : "success";
  const toastIcon = icon || iconMap[toastType];

  const toastEl = document.createElement("div");
  toastEl.className = `toast-item toast-${toastType}`;
  toastEl.setAttribute("role", "alert");
  toastEl.setAttribute("aria-live", "polite");
  toastEl.setAttribute("aria-atomic", "true");

  toastEl.innerHTML = `
    <div class="toast-accent-bar"></div>
    <div class="toast-icon-box">
      <i class="${toastIcon}"></i>
    </div>
    <div class="toast-content">
      <h6 class="toast-title">${title}</h6>
      ${message ? `<p class="toast-message">${message}</p>` : ""}
    </div>
    <button type="button" class="toast-close" aria-label="Close">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  const closeBtn = toastEl.querySelector(".toast-close");
  const dismiss = () => {
    if (toastEl.classList.contains("toast-hiding")) return;
    toastEl.classList.add("toast-hiding");
    setTimeout(() => {
      if (toastEl.parentNode) {
        toastEl.parentNode.removeChild(toastEl);
      }
    }, 250);
  };

  if (closeBtn) {
    closeBtn.addEventListener("click", dismiss);
  }

  container.appendChild(toastEl);

  if (duration > 0) {
    setTimeout(dismiss, duration);
  }

  return toastEl;
}

// Expose global toast helper
window.showToast = showToast;

/* 10. Global Interactive Filter Chips System */
function initFilterChipsSystem() {
  document.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".chip-remove-btn");
    if (removeBtn) {
      const chip = removeBtn.closest(".filter-chip");
      if (chip) {
        const chipsBar = chip.parentElement;
        chip.remove();
        updateActiveFilterBadgeCount(chipsBar);
        showToast({
          title: "Filter Removed",
          message: "Filter criteria updated.",
          type: "info",
          duration: 2500,
        });
      }
    }

    const clearAllBtn = e.target.closest(".btn-clear-all-chips");
    if (clearAllBtn) {
      const chipsBar = clearAllBtn.parentElement;
      if (chipsBar) {
        const chips = chipsBar.querySelectorAll(".filter-chip");
        chips.forEach((c) => c.remove());
        updateActiveFilterBadgeCount(chipsBar);
        showToast({
          title: "Filters Cleared",
          message: "All active filter criteria have been reset.",
          type: "info",
          duration: 3000,
        });
      }
    }
  });
}

function updateActiveFilterBadgeCount(chipsBar) {
  if (!chipsBar) return;
  const count = chipsBar.querySelectorAll(".filter-chip").length;
  const container = chipsBar.closest(".container-fluid, body, main") || document;
  const badge = container.querySelector("#activeFilterCountBadge, #empActiveFilterCount");
  if (badge) {
    badge.textContent = count;
    if (count === 0) {
      badge.className = "badge-soft badge-slate ms-1";
    }
  }
}

/* ==========================================================================
   ISDELETE (SOFT DELETE) FILTER SYSTEM
   ========================================================================== */
function initIsDeleteFilter() {
  const chkIsDelete = document.getElementById("chkIsDelete");
  const matrixChkIsDelete = document.getElementById("matrixChkIsDelete");
  const chipIsDelete = document.getElementById("chipIsDelete");
  const removeChipIsDelete = document.getElementById("removeChipIsDelete");

  if (!chkIsDelete && !matrixChkIsDelete) return;

  const handleIsDeleteToggle = (isValChecked) => {
    // Sync both toolbar and matrix checkboxes
    if (chkIsDelete) chkIsDelete.checked = isValChecked;
    if (matrixChkIsDelete) matrixChkIsDelete.checked = isValChecked;

    // Toggle chip visibility
    if (chipIsDelete) {
      if (isValChecked) {
        chipIsDelete.classList.remove("d-none");
        chipIsDelete.classList.add("d-inline-flex");
      } else {
        chipIsDelete.classList.add("d-none");
        chipIsDelete.classList.remove("d-inline-flex");
      }
    }

    // Toggle deleted rows in data grid
    const deletedRows = document.querySelectorAll(".deleted-row");
    deletedRows.forEach((row) => {
      if (isValChecked) {
        row.classList.remove("d-none");
      } else {
        row.classList.add("d-none");
      }
    });

    if (typeof showToast === "function") {
      showToast({
        title: isValChecked ? "Show Deleted Active" : "Show Deleted Inactive",
        message: isValChecked
          ? "Displaying grid dataset including soft-deleted records (IsDelete = True)"
          : "Hiding soft-deleted records from data grid",
        type: isValChecked ? "warning" : "info",
      });
    }
  };

  if (chkIsDelete) {
    chkIsDelete.addEventListener("change", (e) => handleIsDeleteToggle(e.target.checked));
  }
  if (matrixChkIsDelete) {
    matrixChkIsDelete.addEventListener("change", (e) => handleIsDeleteToggle(e.target.checked));
  }
  if (removeChipIsDelete) {
    removeChipIsDelete.addEventListener("click", () => handleIsDeleteToggle(false));
  }
}

window.initIsDeleteFilter = initIsDeleteFilter;
