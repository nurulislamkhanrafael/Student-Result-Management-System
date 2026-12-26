/* =========================================================
   Results & Merit List Page Controller
   Semester GPA, CGPA, pass/fail status, merit ranking & marksheet modal
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "results",
    title: "Results & Merit List",
    subtitle: "Semester GPA, cumulative CGPA, pass/fail status & official marksheets",
    allowedRoles: ["admin", "teacher"]
  });
  if (!session) return;

  var viewMode = "merit";
  var searchInput = document.getElementById("resultSearch");
  var deptFilter = document.getElementById("resultDeptFilter");
  var semFilter = document.getElementById("resultSemFilter");
  var tbody = document.getElementById("resultsTableBody");
  var strip = document.getElementById("resultsSummaryStrip");

  SRMS.config.DEPARTMENTS.forEach(function (d) {
    deptFilter.add(new Option(d, d));
  });
  SRMS.config.SEMESTERS.forEach(function (s) {
    semFilter.add(new Option("Semester " + s, s));
  });

  function render() {
    var query = searchInput.value.trim().toLowerCase();
    var dept = deptFilter.value;
    var semVal = semFilter.value;

    var list = SRMS.storage.getAllStudentResults({
      department: dept,
      semester: semVal,
      onlyWithMarks: viewMode === "merit"
    });

    if (query) {
      list = list.filter(function (item) {
        var hay = (item.student.name + " " + item.student.id).toLowerCase();
        return hay.indexOf(query) !== -1;
      });
    }

    // Sort by selected GPA (or CGPA when viewing cumulative), then CGPA, then pass status
    list.sort(function (a, b) {
      var aHas = a.courses.length > 0 ? 1 : 0;
      var bHas = b.courses.length > 0 ? 1 : 0;
      if (bHas !== aHas) return bHas - aHas;
      var aPass = a.passed ? 1 : 0;
      var bPass = b.passed ? 1 : 0;
      if (viewMode === "merit" && bPass !== aPass) return bPass - aPass;
      var scoreA = semVal === "all" ? a.cgpa : a.semesterGPA;
      var scoreB = semVal === "all" ? b.cgpa : b.semesterGPA;
      if (scoreB !== scoreA) return scoreB - scoreA;
      return a.student.name.localeCompare(b.student.name);
    });

    // Summary strip
    var graded = list.filter(function (r) { return r.courses.length > 0; });
    var passed = graded.filter(function (r) { return r.passed; }).length;
    var failed = graded.length - passed;
    var avgGpa = graded.length
      ? graded.reduce(function (s, r) { return s + (semVal === "all" ? r.cgpa : r.semesterGPA); }, 0) / graded.length
      : 0;
    var topScore = graded.length
      ? Math.max.apply(null, graded.map(function (r) { return semVal === "all" ? r.cgpa : r.semesterGPA; }))
      : 0;

    strip.innerHTML =
      '<div class="summary-tile"><span>Graded Students</span><strong>' + graded.length + '</strong></div>' +
      '<div class="summary-tile"><span>Passed</span><strong class="text-success">' + passed + '</strong></div>' +
      '<div class="summary-tile"><span>Failed</span><strong class="text-danger">' + failed + '</strong></div>' +
      '<div class="summary-tile"><span>Average ' + (semVal === "all" ? "CGPA" : "GPA") + '</span><strong>' + SRMS.config.formatGPA(avgGpa) + '</strong></div>' +
      '<div class="summary-tile"><span>Highest ' + (semVal === "all" ? "CGPA" : "GPA") + '</span><strong class="text-primary">' + SRMS.config.formatGPA(topScore) + '</strong></div>';

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="9"><div class="empty-state"><h3>No results found</h3><p>Try a different semester, department, or enter marks first.</p></div></td></tr>';
      return;
    }

    var meritCounter = 0;
    tbody.innerHTML = list.map(function (r) {
      var meritHtml = "—";
      if (r.courses.length > 0 && r.passed) {
        meritCounter += 1;
        var rankClass = meritCounter <= 3 ? " rank-" + meritCounter : "";
        meritHtml = '<span class="rank-badge' + rankClass + '">' + meritCounter + '</span>';
      }

      var statusBadge = r.passed === null
        ? '<span class="badge badge-neutral">Pending</span>'
        : (r.passed
            ? '<span class="badge badge-pass">Pass</span>'
            : '<span class="badge badge-fail">Fail (' + r.failedCount + ')</span>');

      return (
        '<tr>' +
          '<td>' + meritHtml + '</td>' +
          '<td>' +
            '<div class="student-cell">' +
              '<div class="mini-avatar">' + SRMS.ui.escapeHTML(SRMS.ui.getInitials(r.student.name)) + '</div>' +
              '<div><div class="fw-600">' + SRMS.ui.escapeHTML(r.student.name) + '</div><div class="text-muted" style="font-size:0.74rem;">' + r.courses.length + ' course(s)</div></div>' +
            '</div>' +
          '</td>' +
          '<td class="mono fw-600">' + SRMS.ui.escapeHTML(r.student.id) + '</td>' +
          '<td><span class="badge badge-dept">' + SRMS.ui.escapeHTML(r.student.department) + '</span></td>' +
          '<td class="text-center">' + SRMS.config.formatNumber(r.credits) + '</td>' +
          '<td class="text-center mono fw-700">' + (r.courses.length ? SRMS.config.formatGPA(r.semesterGPA) : "—") + '</td>' +
          '<td class="text-center mono fw-700 text-primary">' + (r.allCourses.length ? SRMS.config.formatGPA(r.cgpa) : "—") + '</td>' +
          '<td class="text-center">' + statusBadge + '</td>' +
          '<td class="text-right">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-view-marksheet="' + SRMS.ui.escapeHTML(r.student.id) + '">' + SRMS.ui.ICONS.printer + '<span>Marksheet</span></button>' +
          '</td>' +
        '</tr>'
      );
    }).join("");
  }

  document.querySelectorAll(".tab-btn[data-view]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".tab-btn[data-view]").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      viewMode = btn.getAttribute("data-view");
      render();
    });
  });

  tbody.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-view-marksheet]");
    if (!btn) return;
    var sid = btn.getAttribute("data-view-marksheet");
    var semVal = semFilter.value === "all" ? null : Number(semFilter.value);
    var summary = SRMS.storage.getStudentResultSummary(sid, semVal);
    if (!summary) return;
    var title = semVal ? "Semester " + semVal + " Marksheet" : "Cumulative Academic Transcript";
    document.getElementById("marksheetModalTitle").textContent = summary.student.name + " — " + title;
    document.getElementById("marksheetModalBody").innerHTML = SRMS.ui.renderMarksheetHTML(summary, title);
    SRMS.ui.openModal("marksheetModal");
  });

  document.getElementById("printModalMarksheetBtn").addEventListener("click", function () {
    window.print();
  });

  searchInput.addEventListener("input", render);
  deptFilter.addEventListener("change", render);
  semFilter.addEventListener("change", render);

  render();
})();
