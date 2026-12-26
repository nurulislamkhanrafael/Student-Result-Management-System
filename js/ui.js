/* =========================================================
   Student Result Management System — Shared UI Helpers
   App shell, role guard, icons, modals, confirm dialog & toasts
   ========================================================= */
(function (global) {
  "use strict";

  var SRMS = (global.SRMS = global.SRMS || {});

  var ICONS = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    students: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    courses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    marks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    results: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',
    portal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>'
  };

  function escapeHTML(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    var parts = String(name || "U").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* ---------- Theme ---------- */
  function applySavedTheme() {
    var theme = SRMS.storage.getTheme();
    document.documentElement.setAttribute("data-theme", theme);
    return theme;
  }

  function toggleTheme(onChange) {
    var current = SRMS.storage.getTheme();
    var next = current === "dark" ? "light" : "dark";
    SRMS.storage.setTheme(next);
    updateThemeButtons();
    if (typeof onChange === "function") onChange(next);
  }

  function updateThemeButtons() {
    var isDark = SRMS.storage.getTheme() === "dark";
    var btns = document.querySelectorAll("[data-theme-toggle]");
    btns.forEach(function (btn) {
      btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
      btn.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
      btn.setAttribute("aria-label", btn.title);
    });
  }

  /* ---------- Toast Notifications ---------- */
  function ensureToastContainer() {
    var el = document.querySelector(".toast-container");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast-container";
      document.body.appendChild(el);
    }
    return el;
  }

  function toast(message, type, duration) {
    type = type || "info";
    duration = duration || 3200;
    var container = ensureToastContainer();
    var item = document.createElement("div");
    item.className = "toast " + type;
    item.innerHTML = "<span>" + escapeHTML(message) + "</span>";
    container.appendChild(item);

    setTimeout(function () {
      item.classList.add("leaving");
      setTimeout(function () {
        if (item.parentNode) item.parentNode.removeChild(item);
      }, 220);
    }, duration);
  }

  /* ---------- Modal Helpers ---------- */
  function openModal(id) {
    var overlay = document.getElementById(id);
    if (overlay) {
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal(id) {
    var overlay = document.getElementById(id);
    if (overlay) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function bindModalCloseEvents() {
    document.addEventListener("click", function (e) {
      if (e.target.matches("[data-close-modal]")) {
        var targetId = e.target.getAttribute("data-close-modal");
        closeModal(targetId);
      } else if (e.target.classList.contains("modal-overlay")) {
        e.target.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.open").forEach(function (el) {
          el.classList.remove("open");
        });
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- Confirm Dialog ---------- */
  function confirmDialog(options) {
    options = options || {};
    var title = options.title || "Confirm Action";
    var message = options.message || "Are you sure you want to continue?";
    var confirmText = options.confirmText || "Delete";
    var onConfirm = options.onConfirm;

    var existing = document.getElementById("srmsConfirmModal");
    if (existing) existing.parentNode.removeChild(existing);

    var overlay = document.createElement("div");
    overlay.id = "srmsConfirmModal";
    overlay.className = "modal-overlay open";
    overlay.innerHTML =
      '<div class="modal modal-sm" role="dialog" aria-modal="true">' +
        '<div class="modal-header">' +
          '<h3 class="modal-title">' + escapeHTML(title) + '</h3>' +
          '<button type="button" class="btn btn-ghost btn-icon btn-sm" id="srmsConfirmCancelX" aria-label="Close">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="modal-body">' +
          '<p class="text-secondary">' + escapeHTML(message) + '</p>' +
        '</div>' +
        '<div class="modal-footer">' +
          '<button type="button" class="btn btn-secondary" id="srmsConfirmCancel">Cancel</button>' +
          '<button type="button" class="btn btn-danger" id="srmsConfirmOk">' + escapeHTML(confirmText) + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    function cleanup() {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      document.body.style.overflow = "";
    }

    document.getElementById("srmsConfirmCancel").onclick = cleanup;
    document.getElementById("srmsConfirmCancelX").onclick = cleanup;
    document.getElementById("srmsConfirmOk").onclick = function () {
      cleanup();
      if (typeof onConfirm === "function") onConfirm();
    };
  }

  /* ---------- Role Guard & App Shell ---------- */
  function getNavLinks(role) {
    if (role === "student") {
      return [
        { key: "student-portal", href: "student-portal.html", label: "My Results", icon: ICONS.portal }
      ];
    }
    var links = [
      { key: "dashboard", href: "dashboard.html", label: "Dashboard",   icon: ICONS.dashboard }
    ];
    if (role === "admin") {
      links.push({ key: "students", href: "students.html", label: "Students", icon: ICONS.students });
    }
    links.push({ key: "courses", href: "courses.html", label: "Courses",     icon: ICONS.courses });
    links.push({ key: "marks",   href: "marks.html",   label: "Marks Entry", icon: ICONS.marks });
    links.push({ key: "results", href: "results.html", label: "Results",     icon: ICONS.results });
    return links;
  }

  function initProtectedPage(opts) {
    opts = opts || {};
    applySavedTheme();
    bindModalCloseEvents();

    var session = SRMS.storage.getSession();
    if (!session) {
      window.location.href = "index.html";
      return null;
    }

    var allowed = opts.allowedRoles || ["admin", "teacher", "student"];
    if (allowed.indexOf(session.role) === -1) {
      window.location.href = session.role === "student" ? "student-portal.html" : "dashboard.html";
      return null;
    }

    var shellMount = document.getElementById("sidebarMount");
    var topbarMount = document.getElementById("topbarMount");
    var navItems = getNavLinks(session.role);

    if (shellMount) {
      var navHtml = navItems.map(function (item) {
        var active = item.key === opts.activePage ? " active" : "";
        return '<a href="' + item.href + '" class="nav-link' + active + '">' + item.icon + '<span>' + escapeHTML(item.label) + '</span></a>';
      }).join("");

      shellMount.innerHTML =
        '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>' +
        '<aside class="sidebar" id="appSidebar">' +
          '<div class="sidebar-brand">' +
            '<div class="brand-logo">' + ICONS.logo + '</div>' +
            '<div class="brand-text">' +
              '<strong>' + escapeHTML(SRMS.config.INSTITUTION.shortName) + '</strong>' +
              '<span>' + escapeHTML(SRMS.config.INSTITUTION.name) + '</span>' +
            '</div>' +
          '</div>' +
          '<nav class="sidebar-nav">' +
            '<div class="nav-section-label">Navigation</div>' +
            navHtml +
          '</nav>' +
          '<div class="sidebar-footer">' +
            '<div class="sidebar-user">' +
              '<div class="user-avatar">' + escapeHTML(getInitials(session.name)) + '</div>' +
              '<div class="sidebar-user-meta">' +
                '<strong>' + escapeHTML(session.name) + '</strong>' +
                '<span>' + escapeHTML(session.role) + (session.studentId ? " • " + escapeHTML(session.studentId) : "") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</aside>';
    }

    if (topbarMount) {
      topbarMount.innerHTML =
        '<header class="topbar">' +
          '<div class="topbar-left">' +
            '<button type="button" class="btn btn-ghost btn-icon mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Menu">' + ICONS.menu + '</button>' +
            '<div class="topbar-title-wrap">' +
              '<h1 class="topbar-title">' + escapeHTML(opts.title || "Dashboard") + '</h1>' +
              '<p class="topbar-sub">' + escapeHTML(opts.subtitle || SRMS.config.INSTITUTION.name) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="topbar-actions">' +
            '<span class="role-chip">' + escapeHTML(session.role) + ' Portal</span>' +
            '<button type="button" class="btn btn-ghost btn-icon" data-theme-toggle aria-label="Toggle Theme"></button>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="logoutBtn">' + ICONS.logout + '<span>Logout</span></button>' +
          '</div>' +
        '</header>';
    }

    updateThemeButtons();

    // Wire events
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleTheme(opts.onThemeChange);
      });
    });

    var logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        SRMS.storage.logout();
        window.location.href = "index.html";
      });
    }

    var menuBtn = document.getElementById("mobileMenuBtn");
    var sidebar = document.getElementById("appSidebar");
    var backdrop = document.getElementById("sidebarBackdrop");
    if (menuBtn && sidebar && backdrop) {
      menuBtn.addEventListener("click", function () {
        sidebar.classList.toggle("open");
        backdrop.classList.toggle("show");
      });
      backdrop.addEventListener("click", function () {
        sidebar.classList.remove("open");
        backdrop.classList.remove("show");
      });
    }

    return session;
  }

  /* ---------- Marksheet HTML Renderer ---------- */
  function renderMarksheetHTML(summary, titleText) {
    var s = summary.student;
    var rows = summary.courses;
    var rowsHtml = rows.length
      ? rows.map(function (r, idx) {
          return '<tr>' +
            '<td class="mono">' + (idx + 1) + '</td>' +
            '<td class="mono fw-600">' + escapeHTML(r.courseCode) + '</td>' +
            '<td>' + escapeHTML(r.courseTitle) + '</td>' +
            '<td class="text-center">Sem ' + r.semester + '</td>' +
            '<td class="text-center">' + SRMS.config.formatNumber(r.credit) + '</td>' +
            '<td class="text-center">' + SRMS.config.formatNumber(r.attendance) + '</td>' +
            '<td class="text-center">' + SRMS.config.formatNumber(r.assignment) + '</td>' +
            '<td class="text-center">' + SRMS.config.formatNumber(r.midterm) + '</td>' +
            '<td class="text-center">' + SRMS.config.formatNumber(r.final) + '</td>' +
            '<td class="text-center fw-700">' + SRMS.config.formatNumber(r.total) + '</td>' +
            '<td class="text-center"><span class="badge ' + r.cssClass + '">' + r.grade + '</span></td>' +
            '<td class="text-center mono fw-600">' + SRMS.config.formatGPA(r.gpa) + '</td>' +
          '</tr>';
        }).join("")
      : '<tr><td colspan="12" class="text-center text-muted" style="padding:24px;">No graded courses found for this selection.</td></tr>';

    var statusBadge = summary.passed === null
      ? '<span class="badge badge-neutral">Pending</span>'
      : (summary.passed
          ? '<span class="badge badge-pass">PASSED</span>'
          : '<span class="badge badge-fail">FAILED (' + summary.failedCount + ')</span>');

    var legendHtml = SRMS.config.GRADING_SCALE.map(function (g) {
      return '<span><strong>' + g.grade + '</strong> (' + g.min + (g.max === 100 ? '+' : '-' + g.max) + '): ' + g.gpa.toFixed(2) + '</span>';
    }).join(" • ");

    return (
      '<div class="marksheet-sheet" id="printableMarksheet">' +
        '<div class="marksheet-header">' +
          '<div class="marksheet-inst">' +
            '<h2>' + escapeHTML(SRMS.config.INSTITUTION.name) + '</h2>' +
            '<p>Office of the Controller of Examinations • ' + escapeHTML(titleText || "Official Academic Transcript") + '</p>' +
          '</div>' +
          '<div style="text-align:right;">' +
            '<div style="font-size:0.75rem;color:var(--text-muted);">Issued Date</div>' +
            '<div class="fw-600">' + new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + '</div>' +
            '<div style="margin-top:6px;">' + statusBadge + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="marksheet-meta-grid">' +
          '<div class="marksheet-meta-item"><span>Student Name</span><strong>' + escapeHTML(s.name) + '</strong></div>' +
          '<div class="marksheet-meta-item"><span>Student ID</span><strong class="mono">' + escapeHTML(s.id) + '</strong></div>' +
          '<div class="marksheet-meta-item"><span>Department</span><strong>' + escapeHTML(s.department) + '</strong></div>' +
          '<div class="marksheet-meta-item"><span>Current Semester</span><strong>Semester ' + s.semester + '</strong></div>' +
          '<div class="marksheet-meta-item"><span>Credits Completed</span><strong>' + SRMS.config.formatNumber(summary.credits) + '</strong></div>' +
          '<div class="marksheet-meta-item"><span>Academic Standing</span><strong>GPA ' + SRMS.config.formatGPA(summary.semesterGPA) + ' &nbsp;|&nbsp; CGPA ' + SRMS.config.formatGPA(summary.cgpa) + '</strong></div>' +
        '</div>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead>' +
              '<tr>' +
                '<th>#</th><th>Code</th><th>Course Title</th><th class="text-center">Sem</th>' +
                '<th class="text-center">Cr</th><th class="text-center">Att (10)</th><th class="text-center">Asg (10)</th>' +
                '<th class="text-center">Mid (30)</th><th class="text-center">Final (50)</th>' +
                '<th class="text-center">Total</th><th class="text-center">Grade</th><th class="text-center">GP</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="summary-strip" style="margin-top:18px;">' +
          '<div class="summary-tile"><span>Total Credits</span><strong>' + SRMS.config.formatNumber(summary.credits) + '</strong></div>' +
          '<div class="summary-tile"><span>Selected GPA</span><strong>' + SRMS.config.formatGPA(summary.semesterGPA) + '</strong></div>' +
          '<div class="summary-tile"><span>Cumulative CGPA</span><strong>' + SRMS.config.formatGPA(summary.cgpa) + '</strong></div>' +
          '<div class="summary-tile"><span>Result Status</span><strong>' + (summary.passed === null ? "Pending" : (summary.passed ? "Pass" : "Fail")) + '</strong></div>' +
        '</div>' +
        '<div class="marksheet-legend"><strong>Grading Scale:</strong> &nbsp;' + legendHtml + '</div>' +
        '<div class="marksheet-signatures">' +
          '<div class="signature-line">Course Advisor</div>' +
          '<div class="signature-line">Head of Department</div>' +
          '<div class="signature-line">Controller of Examinations</div>' +
        '</div>' +
      '</div>'
    );
  }

  SRMS.ui = {
    ICONS: ICONS,
    escapeHTML: escapeHTML,
    getInitials: getInitials,
    applySavedTheme: applySavedTheme,
    toggleTheme: toggleTheme,
    updateThemeButtons: updateThemeButtons,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    confirmDialog: confirmDialog,
    initProtectedPage: initProtectedPage,
    renderMarksheetHTML: renderMarksheetHTML
  };
})(window);
