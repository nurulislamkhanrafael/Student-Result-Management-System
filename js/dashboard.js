/* =========================================================
   Dashboard Page Controller
   KPI cards, Top Performers, Department Summary & Canvas Chart
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "dashboard",
    title: "Academic Dashboard",
    subtitle: "Overview of students, courses, pass rate & grade distribution",
    allowedRoles: ["admin", "teacher"],
    onThemeChange: function () {
      renderDashboard();
    }
  });
  if (!session) return;

  function renderStats(students, courses, results) {
    var gradedStudents = results.filter(function (r) { return r.allCourses.length > 0; });
    var passedStudents = gradedStudents.filter(function (r) { return r.overallPassed; }).length;
    var passRate = gradedStudents.length ? Math.round((passedStudents / gradedStudents.length) * 100) : 0;

    var avgGpa = gradedStudents.length
      ? gradedStudents.reduce(function (sum, r) { return sum + r.cgpa; }, 0) / gradedStudents.length
      : 0;

    var totalMarksRecords = SRMS.storage.getMarks().length;

    var cards = [
      {
        label: "Total Students",
        value: students.length,
        meta: gradedStudents.length + " with published results",
        theme: "indigo",
        icon: SRMS.ui.ICONS.students
      },
      {
        label: "Active Courses",
        value: courses.length,
        meta: SRMS.config.DEPARTMENTS.length + " academic departments",
        theme: "blue",
        icon: SRMS.ui.ICONS.courses
      },
      {
        label: "Pass Rate",
        value: passRate + "%",
        meta: passedStudents + " of " + gradedStudents.length + " students passed",
        theme: "emerald",
        icon: SRMS.ui.ICONS.check
      },
      {
        label: "Average GPA",
        value: SRMS.config.formatGPA(avgGpa),
        meta: "Across " + totalMarksRecords + " graded entries",
        theme: "amber",
        icon: SRMS.ui.ICONS.award
      }
    ];

    document.getElementById("statsGrid").innerHTML = cards.map(function (c) {
      return (
        '<article class="stat-card ' + c.theme + '">' +
          '<div>' +
            '<div class="stat-label">' + SRMS.ui.escapeHTML(c.label) + '</div>' +
            '<div class="stat-value">' + SRMS.ui.escapeHTML(c.value) + '</div>' +
            '<div class="stat-meta">' + SRMS.ui.escapeHTML(c.meta) + '</div>' +
          '</div>' +
          '<div class="stat-icon">' + c.icon + '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderQuickActions() {
    var actions = [];
    if (session.role === "admin") {
      actions.push({ href: "students.html", title: "Manage Students", desc: "Add, edit & filter records", icon: SRMS.ui.ICONS.students });
    }
    actions.push({ href: "courses.html", title: "Manage Courses", desc: "Credits & assigned teachers", icon: SRMS.ui.ICONS.courses });
    actions.push({ href: "marks.html", title: "Enter Marks", desc: "Attendance, Mid & Final", icon: SRMS.ui.ICONS.marks });
    actions.push({ href: "results.html", title: "View Results", desc: "GPA, CGPA & merit list", icon: SRMS.ui.ICONS.results });

    document.getElementById("quickActions").innerHTML = actions.map(function (a) {
      return (
        '<a class="quick-action" href="' + a.href + '">' +
          '<div class="quick-action-icon">' + a.icon + '</div>' +
          '<div><strong>' + SRMS.ui.escapeHTML(a.title) + '</strong><span>' + SRMS.ui.escapeHTML(a.desc) + '</span></div>' +
        '</a>'
      );
    }).join("");
  }

  function renderTopPerformers(results) {
    var ranked = results
      .filter(function (r) { return r.allCourses.length > 0; })
      .sort(function (a, b) {
        if (b.cgpa !== a.cgpa) return b.cgpa - a.cgpa;
        return a.student.name.localeCompare(b.student.name);
      })
      .slice(0, 5);

    var tbody = document.getElementById("topPerformersBody");
    if (!ranked.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted" style="padding:24px;">No graded students yet.</td></tr>';
      return;
    }

    tbody.innerHTML = ranked.map(function (r, idx) {
      var rankClass = idx < 3 ? " rank-" + (idx + 1) : "";
      return (
        '<tr>' +
          '<td><span class="rank-badge' + rankClass + '">' + (idx + 1) + '</span></td>' +
          '<td>' +
            '<div class="student-cell">' +
              '<div class="mini-avatar">' + SRMS.ui.escapeHTML(SRMS.ui.getInitials(r.student.name)) + '</div>' +
              '<div><div class="fw-600">' + SRMS.ui.escapeHTML(r.student.name) + '</div><div class="text-muted mono" style="font-size:0.75rem;">' + SRMS.ui.escapeHTML(r.student.id) + '</div></div>' +
            '</div>' +
          '</td>' +
          '<td><span class="badge badge-dept">' + SRMS.ui.escapeHTML(r.student.department) + '</span></td>' +
          '<td class="text-right mono fw-700">' + SRMS.config.formatGPA(r.cgpa) + '</td>' +
        '</tr>'
      );
    }).join("");
  }

  function renderDeptOverview(students, courses, results) {
    var tbody = document.getElementById("deptOverviewBody");
    tbody.innerHTML = SRMS.config.DEPARTMENTS.map(function (dept) {
      var deptStudents = students.filter(function (s) { return s.department === dept; });
      var deptCourses = courses.filter(function (c) { return c.department === dept; });
      var deptResults = results.filter(function (r) { return r.student.department === dept && r.allCourses.length > 0; });
      var avg = deptResults.length
        ? deptResults.reduce(function (acc, r) { return acc + r.cgpa; }, 0) / deptResults.length
        : 0;
      var passed = deptResults.filter(function (r) { return r.overallPassed; }).length;
      var rate = deptResults.length ? Math.round((passed / deptResults.length) * 100) : 0;

      return (
        '<tr>' +
          '<td><span class="badge badge-dept">' + SRMS.ui.escapeHTML(dept) + '</span></td>' +
          '<td class="text-center fw-600">' + deptStudents.length + '</td>' +
          '<td class="text-center">' + deptCourses.length + '</td>' +
          '<td class="text-center mono fw-700">' + SRMS.config.formatGPA(avg) + '</td>' +
          '<td class="text-center">' +
            '<span class="badge ' + (rate >= 70 ? "badge-pass" : "badge-fail") + '">' + rate + '%</span>' +
          '</td>' +
        '</tr>'
      );
    }).join("");
  }

  function drawGradeChart() {
    var canvas = document.getElementById("gradeChart");
    if (!canvas) return;
    var parent = canvas.parentElement;
    var width = parent.clientWidth || 560;
    var height = parent.clientHeight || 290;
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    var ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    var isDark = SRMS.storage.getTheme() === "dark";
    var textColor = isDark ? "#cbd5e1" : "#334155";
    var mutedColor = isDark ? "#64748b" : "#94a3b8";
    var gridColor = isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.08)";

    var scale = SRMS.config.GRADING_SCALE;
    var counts = {};
    scale.forEach(function (g) { counts[g.grade] = 0; });

    var marks = SRMS.storage.getMarks();
    document.getElementById("gradedCountBadge").textContent = marks.length + " records";

    marks.forEach(function (m) {
      var total = Number(m.attendance) + Number(m.assignment) + Number(m.midterm) + Number(m.final);
      var info = SRMS.config.getGradeInfo(total);
      counts[info.grade] = (counts[info.grade] || 0) + 1;
    });

    var maxVal = 1;
    scale.forEach(function (g) {
      if (counts[g.grade] > maxVal) maxVal = counts[g.grade];
    });
    // Round up grid max nicely
    var yMax = Math.max(4, Math.ceil(maxVal / 2) * 2);

    var pad = { top: 24, right: 16, bottom: 38, left: 36 };
    var chartW = width - pad.left - pad.right;
    var chartH = height - pad.top - pad.bottom;

    ctx.clearRect(0, 0, width, height);

    // Horizontal grid lines & Y labels
    ctx.font = "11px " + getComputedStyle(document.body).fontFamily;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    var steps = 4;
    for (var s = 0; s <= steps; s++) {
      var val = Math.round((yMax / steps) * s);
      var y = pad.top + chartH - (chartH * s) / steps;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = mutedColor;
      ctx.fillText(String(val), pad.left - 8, y);
    }

    // Bars
    var slotW = chartW / scale.length;
    var barW = Math.min(38, slotW * 0.62);

    scale.forEach(function (g, i) {
      var count = counts[g.grade] || 0;
      var barH = (count / yMax) * chartH;
      var x = pad.left + i * slotW + (slotW - barW) / 2;
      var y = pad.top + chartH - barH;
      var r = Math.min(6, barW / 2, barH);

      if (barH > 0) {
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.moveTo(x, y + barH);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.lineTo(x + barW - r, y);
        ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
        ctx.lineTo(x + barW, y + barH);
        ctx.closePath();
        ctx.fill();

        // Count above bar
        ctx.fillStyle = textColor;
        ctx.font = "600 11px " + getComputedStyle(document.body).fontFamily;
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(String(count), x + barW / 2, y - 5);
      }

      // Grade label below axis
      ctx.fillStyle = textColor;
      ctx.font = "700 11px " + getComputedStyle(document.body).fontFamily;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(g.grade, x + barW / 2, pad.top + chartH + 10);
    });
  }

  function renderDashboard() {
    var students = SRMS.storage.getStudents();
    var courses = SRMS.storage.getCourses();
    var results = SRMS.storage.getAllStudentResults();
    renderStats(students, courses, results);
    renderQuickActions();
    renderTopPerformers(results);
    renderDeptOverview(students, courses, results);
    drawGradeChart();
  }

  document.getElementById("resetDataBtn").addEventListener("click", function () {
    SRMS.ui.confirmDialog({
      title: "Reset Demo Data",
      message: "This will restore all students, courses, and marks back to the original sample dataset.",
      confirmText: "Reset Data",
      onConfirm: function () {
        SRMS.storage.resetDemoData();
        renderDashboard();
        SRMS.ui.toast("Sample dataset restored successfully.", "success");
      }
    });
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawGradeChart, 120);
  });

  renderDashboard();
})();
