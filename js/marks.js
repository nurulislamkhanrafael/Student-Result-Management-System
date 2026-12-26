/* =========================================================
   Marks Entry Page Controller
   Select course & semester, enter marks with live calc & validation
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "marks",
    title: "Marks Entry",
    subtitle: "Enter Attendance (10), Assignment (10), Midterm (30) & Final (50) marks",
    allowedRoles: ["admin", "teacher"]
  });
  if (!session) return;

  var courseSelect = document.getElementById("marksCourseSelect");
  var semSelect = document.getElementById("marksSemesterSelect");
  var tbody = document.getElementById("marksTableBody");
  var summaryInfo = document.getElementById("marksSummaryInfo");
  var errorBanner = document.getElementById("marksErrorBanner");
  var metaNote = document.getElementById("courseMetaNote");

  var courses = SRMS.storage.getCourses();
  courses.forEach(function (c) {
    courseSelect.add(new Option(c.code + " — " + c.title + " (" + c.credit + " cr)", c.code));
  });
  SRMS.config.SEMESTERS.forEach(function (s) {
    semSelect.add(new Option("Semester " + s, s));
  });

  // Preselect from query params if opened from Courses page
  var params = new URLSearchParams(window.location.search);
  if (params.get("course") && SRMS.storage.getCourseByCode(params.get("course"))) {
    courseSelect.value = params.get("course");
  }
  if (params.get("semester")) {
    semSelect.value = params.get("semester");
  } else {
    var first = SRMS.storage.getCourseByCode(courseSelect.value);
    if (first) semSelect.value = String(first.semester);
  }

  function findExistingMark(studentId, courseCode, semester) {
    var marks = SRMS.storage.getMarks();
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (m.studentId === studentId && m.courseCode === courseCode && Number(m.semester) === Number(semester)) {
        return m;
      }
    }
    return null;
  }

  function updateRowPreview(tr) {
    var att = tr.querySelector('[data-field="attendance"]').value;
    var asg = tr.querySelector('[data-field="assignment"]').value;
    var mid = tr.querySelector('[data-field="midterm"]').value;
    var fin = tr.querySelector('[data-field="final"]').value;

    var inputs = tr.querySelectorAll("input.mark-input");
    inputs.forEach(function (inp) { inp.classList.remove("is-invalid"); });

    var totalEl = tr.querySelector("[data-cell-total]");
    var gradeEl = tr.querySelector("[data-cell-grade]");
    var gpaEl = tr.querySelector("[data-cell-gpa]");

    var anyFilled = att !== "" || asg !== "" || mid !== "" || fin !== "";
    if (!anyFilled) {
      totalEl.textContent = "—";
      gradeEl.innerHTML = '<span class="badge badge-neutral">Pending</span>';
      gpaEl.textContent = "—";
      return { empty: true, valid: true };
    }

    // Highlight any individual out-of-range inputs
    var limits = SRMS.config.MARK_LIMITS;
    var rowValid = true;
    var total = 0;
    ["attendance", "assignment", "midterm", "final"].forEach(function (field) {
      var inp = tr.querySelector('[data-field="' + field + '"]');
      var raw = inp.value;
      if (raw === "") {
        rowValid = false;
        return;
      }
      var num = Number(raw);
      if (isNaN(num) || num < 0 || num > limits[field]) {
        inp.classList.add("is-invalid");
        rowValid = false;
      } else {
        total += num;
      }
    });

    if (!rowValid) {
      totalEl.textContent = "Invalid";
      gradeEl.innerHTML = '<span class="badge badge-fail">Check</span>';
      gpaEl.textContent = "—";
      return { empty: false, valid: false };
    }

    total = Math.round(total * 100) / 100;
    var info = SRMS.config.getGradeInfo(total);
    totalEl.textContent = SRMS.config.formatNumber(total);
    gradeEl.innerHTML = '<span class="badge ' + info.cssClass + '">' + info.grade + '</span>';
    gpaEl.textContent = SRMS.config.formatGPA(info.gpa);
    return { empty: false, valid: true, total: total };
  }

  function renderTable() {
    errorBanner.textContent = "";
    var course = SRMS.storage.getCourseByCode(courseSelect.value);
    var semester = Number(semSelect.value);

    if (!course) {
      tbody.innerHTML = '<tr><td colspan="9"><div class="empty-state"><h3>No courses available</h3><p>Add a course first from the Courses page.</p></div></td></tr>';
      summaryInfo.textContent = "0 students listed";
      return;
    }

    metaNote.innerHTML =
      '<strong>' + SRMS.ui.escapeHTML(course.code + " — " + course.title) + '</strong> &nbsp;|&nbsp; ' +
      'Dept: <strong>' + SRMS.ui.escapeHTML(course.department) + '</strong> &nbsp;|&nbsp; ' +
      'Credit: <strong>' + SRMS.config.formatNumber(course.credit) + '</strong> &nbsp;|&nbsp; ' +
      'Teacher: <strong>' + SRMS.ui.escapeHTML(course.teacher) + '</strong> &nbsp;|&nbsp; ' +
      'Limits: Attendance 10, Assignment 10, Midterm 30, Final 50';

    var students = SRMS.storage.getStudents().filter(function (s) {
      return s.department === course.department;
    });

    summaryInfo.textContent = students.length + " student" + (students.length === 1 ? "" : "s") + " in " + course.department + " department";

    if (!students.length) {
      tbody.innerHTML = '<tr><td colspan="9"><div class="empty-state"><h3>No students in ' + SRMS.ui.escapeHTML(course.department) + '</h3><p>Add students in this department to record marks.</p></div></td></tr>';
      return;
    }

    tbody.innerHTML = students.map(function (s) {
      var m = findExistingMark(s.id, course.code, semester);
      return (
        '<tr data-student-id="' + SRMS.ui.escapeHTML(s.id) + '">' +
          '<td><div class="fw-600">' + SRMS.ui.escapeHTML(s.name) + '</div><div class="text-muted" style="font-size:0.74rem;">Sem ' + s.semester + '</div></td>' +
          '<td class="mono fw-600">' + SRMS.ui.escapeHTML(s.id) + '</td>' +
          '<td class="text-center"><input type="number" class="mark-input" data-field="attendance" min="0" max="10" step="0.5" value="' + (m ? m.attendance : "") + '" /></td>' +
          '<td class="text-center"><input type="number" class="mark-input" data-field="assignment" min="0" max="10" step="0.5" value="' + (m ? m.assignment : "") + '" /></td>' +
          '<td class="text-center"><input type="number" class="mark-input" data-field="midterm" min="0" max="30" step="0.5" value="' + (m ? m.midterm : "") + '" /></td>' +
          '<td class="text-center"><input type="number" class="mark-input" data-field="final" min="0" max="50" step="0.5" value="' + (m ? m.final : "") + '" /></td>' +
          '<td class="text-center fw-700" data-cell-total>—</td>' +
          '<td class="text-center" data-cell-grade>—</td>' +
          '<td class="text-center mono fw-600" data-cell-gpa>—</td>' +
        '</tr>'
      );
    }).join("");

    tbody.querySelectorAll("tr[data-student-id]").forEach(updateRowPreview);
  }

  tbody.addEventListener("input", function (e) {
    var tr = e.target.closest("tr[data-student-id]");
    if (tr) {
      updateRowPreview(tr);
      errorBanner.textContent = "";
    }
  });

  document.getElementById("saveMarksBtn").addEventListener("click", function () {
    var courseCode = courseSelect.value;
    var semester = Number(semSelect.value);
    var rows = tbody.querySelectorAll("tr[data-student-id]");
    var batch = [];
    var errors = [];

    rows.forEach(function (tr) {
      var sid = tr.getAttribute("data-student-id");
      var att = tr.querySelector('[data-field="attendance"]').value;
      var asg = tr.querySelector('[data-field="assignment"]').value;
      var mid = tr.querySelector('[data-field="midterm"]').value;
      var fin = tr.querySelector('[data-field="final"]').value;

      if (att === "" && asg === "" && mid === "" && fin === "") return;

      var check = SRMS.config.validateMarks(att, asg, mid, fin);
      if (!check.valid) {
        errors.push(sid + ": " + check.error);
        updateRowPreview(tr);
        return;
      }

      batch.push({
        studentId: sid,
        courseCode: courseCode,
        semester: semester,
        attendance: Number(att),
        assignment: Number(asg),
        midterm: Number(mid),
        final: Number(fin)
      });
    });

    if (errors.length) {
      errorBanner.textContent = errors[0];
      SRMS.ui.toast("Fix invalid marks before saving. " + errors[0], "error", 4500);
      return;
    }

    if (!batch.length) {
      SRMS.ui.toast("Enter marks for at least one student before saving.", "warning");
      return;
    }

    SRMS.storage.upsertMarksBatch(batch);
    errorBanner.textContent = "";
    SRMS.ui.toast("Saved marks for " + batch.length + " student" + (batch.length === 1 ? "" : "s") + ".", "success");
  });

  courseSelect.addEventListener("change", function () {
    var c = SRMS.storage.getCourseByCode(courseSelect.value);
    if (c) semSelect.value = String(c.semester);
    renderTable();
  });

  semSelect.addEventListener("change", renderTable);

  renderTable();
})();
