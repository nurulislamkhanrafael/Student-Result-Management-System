/* =========================================================
   Student Portal Controller
   Displays ONLY the logged-in student's own results & printable marksheet
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "student-portal",
    title: "My Academic Results",
    subtitle: "Personal transcript, semester GPA, CGPA & printable marksheet",
    allowedRoles: ["student"]
  });
  if (!session) return;

  var studentId = session.studentId || session.username;
  var semSelect = document.getElementById("studentSemSelect");
  var summaryStrip = document.getElementById("studentSummaryStrip");
  var container = document.getElementById("marksheetContainer");

  var fullSummary = SRMS.storage.getStudentResultSummary(studentId);
  if (!fullSummary) {
    container.innerHTML =
      '<div class="card"><div class="card-body"><div class="empty-state">' +
        '<h3>Student profile not found</h3>' +
        '<p>Please contact the administrator to verify your account.</p>' +
      '</div></div></div>';
    return;
  }

  // Populate only semesters that belong to this student's records
  fullSummary.semesters.forEach(function (sem) {
    semSelect.add(new Option("Semester " + sem.semester + " (GPA " + SRMS.config.formatGPA(sem.gpa) + ")", sem.semester));
  });

  function render() {
    var semVal = semSelect.value === "all" ? null : Number(semSelect.value);
    var summary = SRMS.storage.getStudentResultSummary(studentId, semVal);

    summaryStrip.innerHTML =
      '<div class="summary-tile"><span>Student ID</span><strong class="mono" style="font-size:1.05rem;">' + SRMS.ui.escapeHTML(summary.student.id) + '</strong></div>' +
      '<div class="summary-tile"><span>Cumulative CGPA</span><strong class="text-primary">' + SRMS.config.formatGPA(summary.cgpa) + '</strong></div>' +
      '<div class="summary-tile"><span>Credits Completed</span><strong>' + SRMS.config.formatNumber(summary.totalCreditsAll) + '</strong></div>' +
      '<div class="summary-tile"><span>Overall Status</span><strong class="' + (summary.overallPassed ? "text-success" : "text-danger") + '">' +
        (summary.overallPassed === null ? "Pending" : (summary.overallPassed ? "Passed" : "Needs Retake (" + summary.failedAll + ")")) +
      '</strong></div>';

    var title = semVal ? "Semester " + semVal + " Official Marksheet" : "Cumulative Official Academic Transcript";
    container.innerHTML = SRMS.ui.renderMarksheetHTML(summary, title);
  }

  document.getElementById("printTranscriptBtn").addEventListener("click", function () {
    window.print();
  });

  semSelect.addEventListener("change", render);
  render();
})();
