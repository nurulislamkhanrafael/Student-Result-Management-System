/* =========================================================
   Students Page Controller
   CRUD, search, department & semester filtering, validation
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  var session = SRMS.ui.initProtectedPage({
    activePage: "students",
    title: "Student Directory",
    subtitle: "Add, edit, search, and filter student records by department & semester",
    allowedRoles: ["admin"]
  });
  if (!session) return;

  var editingId = null;

  var searchInput = document.getElementById("studentSearch");
  var deptFilter = document.getElementById("deptFilter");
  var semesterFilter = document.getElementById("semesterFilter");
  var tbody = document.getElementById("studentsTableBody");
  var countEl = document.getElementById("studentsCount");

  var stuDeptSelect = document.getElementById("stuDept");
  var stuSemSelect = document.getElementById("stuSemester");

  // Populate dropdowns
  SRMS.config.DEPARTMENTS.forEach(function (d) {
    deptFilter.add(new Option(d, d));
    stuDeptSelect.add(new Option(d, d));
  });
  SRMS.config.SEMESTERS.forEach(function (s) {
    semesterFilter.add(new Option("Semester " + s, s));
    stuSemSelect.add(new Option("Semester " + s, s));
  });

  function clearErrors() {
    document.querySelectorAll("#studentForm .form-error").forEach(function (el) { el.textContent = ""; });
    document.querySelectorAll("#studentForm .is-invalid").forEach(function (el) { el.classList.remove("is-invalid"); });
  }

  function setError(inputId, errId, msg) {
    document.getElementById(inputId).classList.add("is-invalid");
    document.getElementById(errId).textContent = msg;
  }

  function renderTable() {
    var query = searchInput.value.trim().toLowerCase();
    var dept = deptFilter.value;
    var sem = semesterFilter.value;

    var students = SRMS.storage.getStudents().filter(function (s) {
      if (dept !== "all" && s.department !== dept) return false;
      if (sem !== "all" && Number(s.semester) !== Number(sem)) return false;
      if (query) {
        var hay = (s.name + " " + s.id + " " + (s.email || "")).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    countEl.textContent = students.length + " student" + (students.length === 1 ? "" : "s") + " shown";

    if (!students.length) {
      tbody.innerHTML =
        '<tr><td colspan="7"><div class="empty-state">' +
          '<h3>No students found</h3><p>Try adjusting your search or filter criteria.</p>' +
        '</div></td></tr>';
      return;
    }

    tbody.innerHTML = students.map(function (s) {
      var summary = SRMS.storage.getStudentResultSummary(s.id);
      var cgpaText = summary && summary.allCourses.length ? SRMS.config.formatGPA(summary.cgpa) : "—";
      var idAttr = SRMS.ui.escapeHTML(s.id);

      return (
        '<tr>' +
          '<td>' +
            '<div class="student-cell">' +
              '<div class="mini-avatar">' + SRMS.ui.escapeHTML(SRMS.ui.getInitials(s.name)) + '</div>' +
              '<div><div class="fw-600">' + SRMS.ui.escapeHTML(s.name) + '</div><div class="text-muted" style="font-size:0.75rem;">Batch ' + SRMS.ui.escapeHTML(s.batch || "2024") + '</div></div>' +
            '</div>' +
          '</td>' +
          '<td class="mono fw-600">' + idAttr + '</td>' +
          '<td><span class="badge badge-dept">' + SRMS.ui.escapeHTML(s.department) + '</span></td>' +
          '<td class="text-center">Sem ' + s.semester + '</td>' +
          '<td>' +
            '<div style="font-size:0.82rem;">' + SRMS.ui.escapeHTML(s.email || "—") + '</div>' +
            '<div class="text-muted" style="font-size:0.74rem;">' + SRMS.ui.escapeHTML(s.phone || "") + '</div>' +
          '</td>' +
          '<td class="text-center mono fw-700">' + cgpaText + '</td>' +
          '<td class="text-right">' +
            '<div class="table-actions" style="justify-content:flex-end;">' +
              '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-edit="' + idAttr + '" title="Edit">' + SRMS.ui.ICONS.edit + '</button>' +
              '<button type="button" class="btn btn-danger-soft btn-icon btn-sm" data-delete="' + idAttr + '" title="Delete">' + SRMS.ui.ICONS.trash + '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join("");
  }

  function openAddModal() {
    editingId = null;
    clearErrors();
    document.getElementById("studentForm").reset();
    document.getElementById("studentModalTitle").textContent = "Add New Student";
    document.getElementById("saveStudentBtn").textContent = "Add Student";
    document.getElementById("stuBatch").value = "2024";
    SRMS.ui.openModal("studentModal");
  }

  function openEditModal(id) {
    var s = SRMS.storage.getStudentById(id);
    if (!s) return;
    editingId = id;
    clearErrors();
    document.getElementById("studentModalTitle").textContent = "Edit Student";
    document.getElementById("saveStudentBtn").textContent = "Update Student";
    document.getElementById("stuId").value = s.id;
    document.getElementById("stuName").value = s.name;
    document.getElementById("stuDept").value = s.department;
    document.getElementById("stuSemester").value = String(s.semester);
    document.getElementById("stuEmail").value = s.email || "";
    document.getElementById("stuPhone").value = s.phone || "";
    document.getElementById("stuBatch").value = s.batch || "2024";
    SRMS.ui.openModal("studentModal");
  }

  document.getElementById("addStudentBtn").addEventListener("click", openAddModal);

  tbody.addEventListener("click", function (e) {
    var editBtn = e.target.closest("[data-edit]");
    var delBtn = e.target.closest("[data-delete]");
    if (editBtn) {
      openEditModal(editBtn.getAttribute("data-edit"));
    } else if (delBtn) {
      var id = delBtn.getAttribute("data-delete");
      var s = SRMS.storage.getStudentById(id);
      SRMS.ui.confirmDialog({
        title: "Delete Student",
        message: "Delete " + (s ? s.name + " (" + id + ")" : id) + "? All associated marks will also be removed.",
        confirmText: "Delete Student",
        onConfirm: function () {
          SRMS.storage.deleteStudent(id);
          renderTable();
          SRMS.ui.toast("Student deleted.", "success");
        }
      });
    }
  });

  document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var id = document.getElementById("stuId").value.trim().toUpperCase();
    var name = document.getElementById("stuName").value.trim();
    var dept = document.getElementById("stuDept").value;
    var sem = Number(document.getElementById("stuSemester").value);
    var email = document.getElementById("stuEmail").value.trim();
    var phone = document.getElementById("stuPhone").value.trim();
    var batch = document.getElementById("stuBatch").value.trim() || "2024";

    var valid = true;
    if (!id || id.length < 3) {
      setError("stuId", "errStuId", "Enter a valid Student ID (min 3 characters).");
      valid = false;
    }
    if (!name || name.length < 2) {
      setError("stuName", "errStuName", "Full name is required.");
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("stuEmail", "errStuEmail", "Enter a valid email address.");
      valid = false;
    }
    if (!valid) return;

    var payload = {
      id: id,
      name: name,
      department: dept,
      semester: sem,
      email: email,
      phone: phone,
      batch: batch
    };

    var res = editingId
      ? SRMS.storage.updateStudent(editingId, payload)
      : SRMS.storage.addStudent(payload);

    if (!res.success) {
      setError("stuId", "errStuId", res.error);
      return;
    }

    SRMS.ui.closeModal("studentModal");
    renderTable();
    SRMS.ui.toast(editingId ? "Student updated successfully." : "Student added successfully.", "success");
  });

  searchInput.addEventListener("input", renderTable);
  deptFilter.addEventListener("change", renderTable);
  semesterFilter.addEventListener("change", renderTable);

  renderTable();
})();
