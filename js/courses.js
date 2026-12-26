/* =========================================================
   Courses Page Controller
   Course CRUD, credit hours & teacher assignment
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "courses",
    title: "Course Catalog",
    subtitle: "Manage course codes, titles, credits & assigned instructors",
    allowedRoles: ["admin", "teacher"]
  });
  if (!session) return;

  var isAdmin = session.role === "admin";
  var editingCode = null;

  var addBtn = document.getElementById("addCourseBtn");
  if (!isAdmin) addBtn.style.display = "none";

  var searchInput = document.getElementById("courseSearch");
  var deptFilter = document.getElementById("courseDeptFilter");
  var semFilter = document.getElementById("courseSemFilter");
  var tbody = document.getElementById("coursesTableBody");
  var countEl = document.getElementById("coursesCount");
  var creditsEl = document.getElementById("totalCreditsSummary");

  var crsDept = document.getElementById("crsDept");
  var crsSemester = document.getElementById("crsSemester");
  var crsTeacher = document.getElementById("crsTeacher");

  SRMS.config.DEPARTMENTS.forEach(function (d) {
    deptFilter.add(new Option(d, d));
    crsDept.add(new Option(d, d));
  });
  SRMS.config.SEMESTERS.forEach(function (s) {
    semFilter.add(new Option("Semester " + s, s));
    crsSemester.add(new Option("Semester " + s, s));
  });
  SRMS.storage.getTeachers().forEach(function (t) {
    crsTeacher.add(new Option(t.name + " (" + t.department + ")", t.name));
  });

  function clearErrors() {
    document.querySelectorAll("#courseForm .form-error").forEach(function (el) { el.textContent = ""; });
    document.querySelectorAll("#courseForm .is-invalid").forEach(function (el) { el.classList.remove("is-invalid"); });
  }

  function setError(inputId, errId, msg) {
    document.getElementById(inputId).classList.add("is-invalid");
    document.getElementById(errId).textContent = msg;
  }

  function renderTable() {
    var query = searchInput.value.trim().toLowerCase();
    var dept = deptFilter.value;
    var sem = semFilter.value;

    var courses = SRMS.storage.getCourses().filter(function (c) {
      if (dept !== "all" && c.department !== dept) return false;
      if (sem !== "all" && Number(c.semester) !== Number(sem)) return false;
      if (query) {
        var hay = (c.code + " " + c.title + " " + c.teacher).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    var totalCredits = courses.reduce(function (sum, c) { return sum + Number(c.credit); }, 0);
    countEl.textContent = courses.length + " course" + (courses.length === 1 ? "" : "s") + " shown";
    creditsEl.textContent = "Total Credits: " + SRMS.config.formatNumber(totalCredits);

    if (!courses.length) {
      tbody.innerHTML = '<tr><td colspan="7"><div class="empty-state"><h3>No courses found</h3><p>Adjust filters or add a new course.</p></div></td></tr>';
      return;
    }

    tbody.innerHTML = courses.map(function (c) {
      var codeAttr = SRMS.ui.escapeHTML(c.code);
      var actionsHtml = isAdmin
        ? '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-edit="' + codeAttr + '" title="Edit">' + SRMS.ui.ICONS.edit + '</button>' +
          '<button type="button" class="btn btn-danger-soft btn-icon btn-sm" data-delete="' + codeAttr + '" title="Delete">' + SRMS.ui.ICONS.trash + '</button>'
        : '<a href="marks.html?course=' + encodeURIComponent(c.code) + '&semester=' + c.semester + '" class="btn btn-secondary btn-sm">Enter Marks</a>';

      return (
        '<tr>' +
          '<td class="mono fw-700 text-primary">' + codeAttr + '</td>' +
          '<td class="fw-600">' + SRMS.ui.escapeHTML(c.title) + '</td>' +
          '<td><span class="badge badge-dept">' + SRMS.ui.escapeHTML(c.department) + '</span></td>' +
          '<td class="text-center">Sem ' + c.semester + '</td>' +
          '<td class="text-center fw-700">' + SRMS.config.formatNumber(c.credit) + '</td>' +
          '<td>' + SRMS.ui.escapeHTML(c.teacher) + '</td>' +
          '<td class="text-right"><div class="table-actions" style="justify-content:flex-end;">' + actionsHtml + '</div></td>' +
        '</tr>'
      );
    }).join("");
  }

  addBtn.addEventListener("click", function () {
    editingCode = null;
    clearErrors();
    document.getElementById("courseForm").reset();
    document.getElementById("crsCredit").value = "3";
    document.getElementById("courseModalTitle").textContent = "Add New Course";
    document.getElementById("saveCourseBtn").textContent = "Add Course";
    SRMS.ui.openModal("courseModal");
  });

  tbody.addEventListener("click", function (e) {
    var editBtn = e.target.closest("[data-edit]");
    var delBtn = e.target.closest("[data-delete]");
    if (editBtn) {
      var code = editBtn.getAttribute("data-edit");
      var c = SRMS.storage.getCourseByCode(code);
      if (!c) return;
      editingCode = code;
      clearErrors();
      document.getElementById("courseModalTitle").textContent = "Edit Course";
      document.getElementById("saveCourseBtn").textContent = "Update Course";
      document.getElementById("crsCode").value = c.code;
      document.getElementById("crsTitle").value = c.title;
      document.getElementById("crsCredit").value = c.credit;
      document.getElementById("crsDept").value = c.department;
      document.getElementById("crsSemester").value = String(c.semester);
      document.getElementById("crsTeacher").value = c.teacher;
      SRMS.ui.openModal("courseModal");
    } else if (delBtn) {
      var delCode = delBtn.getAttribute("data-delete");
      SRMS.ui.confirmDialog({
        title: "Delete Course",
        message: "Delete course " + delCode + "? All marks recorded for this course will also be removed.",
        confirmText: "Delete Course",
        onConfirm: function () {
          SRMS.storage.deleteCourse(delCode);
          renderTable();
          SRMS.ui.toast("Course deleted.", "success");
        }
      });
    }
  });

  document.getElementById("courseForm").addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var code = document.getElementById("crsCode").value.trim().toUpperCase();
    var title = document.getElementById("crsTitle").value.trim();
    var credit = Number(document.getElementById("crsCredit").value);
    var dept = document.getElementById("crsDept").value;
    var sem = Number(document.getElementById("crsSemester").value);
    var teacher = document.getElementById("crsTeacher").value;

    var valid = true;
    if (!code || code.length < 3) {
      setError("crsCode", "errCrsCode", "Enter a valid course code (e.g. CSE301).");
      valid = false;
    }
    if (!title || title.length < 3) {
      setError("crsTitle", "errCrsTitle", "Course title is required.");
      valid = false;
    }
    if (isNaN(credit) || credit <= 0 || credit > 6) {
      setError("crsCredit", "errCrsCredit", "Credit must be between 0.5 and 6.");
      valid = false;
    }
    if (!teacher) {
      setError("crsTeacher", "errCrsTeacher", "Select an assigned teacher.");
      valid = false;
    }
    if (!valid) return;

    var payload = { code: code, title: title, credit: credit, department: dept, semester: sem, teacher: teacher };
    var res = editingCode
      ? SRMS.storage.updateCourse(editingCode, payload)
      : SRMS.storage.addCourse(payload);

    if (!res.success) {
      setError("crsCode", "errCrsCode", res.error);
      return;
    }

    SRMS.ui.closeModal("courseModal");
    renderTable();
    SRMS.ui.toast(editingCode ? "Course updated." : "Course added.", "success");
  });

  searchInput.addEventListener("input", renderTable);
  deptFilter.addEventListener("change", renderTable);
  semFilter.addEventListener("change", renderTable);

  renderTable();
})();
