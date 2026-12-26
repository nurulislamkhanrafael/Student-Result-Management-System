/* =========================================================
   Student Result Management System — localStorage Layer
   CRUD operations, authentication, sample data seeding & helpers
   ========================================================= */
(function (global) {
  "use strict";

  var SRMS = (global.SRMS = global.SRMS || {});
  var KEYS = {
    DATA: "srms_data_v1",
    SESSION: "srms_session_v1",
    THEME: "srms_theme_v1"
  };

  function getDefaultData() {
    return {
      version: 1,
      users: [
        { username: "admin",        password: "admin123",   role: "admin",   name: "System Administrator", email: "admin@apex.edu" },
        { username: "teacher1",     password: "teacher123", role: "teacher", name: "Dr. Kamal Hossain",    email: "kamal@apex.edu" },
        { username: "teacher2",     password: "teacher123", role: "teacher", name: "Prof. Nusrat Jahan",   email: "nusrat@apex.edu" },
        { username: "CSE-2024-001", password: "student123", role: "student", name: "Amina Rahman",         studentId: "CSE-2024-001" },
        { username: "CSE-2024-002", password: "student123", role: "student", name: "Rafiqul Islam",        studentId: "CSE-2024-002" },
        { username: "EEE-2024-001", password: "student123", role: "student", name: "Tanvir Ahmed",         studentId: "EEE-2024-001" }
      ],
      teachers: [
        { id: "T-01", name: "Dr. Kamal Hossain",  username: "teacher1", department: "CSE", email: "kamal@apex.edu" },
        { id: "T-02", name: "Prof. Nusrat Jahan", username: "teacher2", department: "CSE", email: "nusrat@apex.edu" },
        { id: "T-03", name: "Dr. Mahmud Hasan",   username: "teacher3", department: "EEE", email: "mahmud@apex.edu" },
        { id: "T-04", name: "Ms. Farzana Karim",  username: "teacher4", department: "BBA", email: "farzana@apex.edu" }
      ],
      students: [
        { id: "CSE-2024-001", name: "Amina Rahman",     department: "CSE", semester: 2, email: "amina.rahman@student.apex.edu",  phone: "01711-234501", batch: "2024" },
        { id: "CSE-2024-002", name: "Rafiqul Islam",    department: "CSE", semester: 2, email: "rafiqul.islam@student.apex.edu", phone: "01711-234502", batch: "2024" },
        { id: "CSE-2024-003", name: "Sadia Akter",      department: "CSE", semester: 2, email: "sadia.akter@student.apex.edu",   phone: "01711-234503", batch: "2024" },
        { id: "CSE-2024-004", name: "Mehedi Hasan",     department: "CSE", semester: 1, email: "mehedi.hasan@student.apex.edu",  phone: "01711-234504", batch: "2024" },
        { id: "CSE-2024-005", name: "Nadia Sultana",    department: "CSE", semester: 1, email: "nadia.sultana@student.apex.edu", phone: "01711-234505", batch: "2024" },
        { id: "EEE-2024-001", name: "Tanvir Ahmed",     department: "EEE", semester: 2, email: "tanvir.ahmed@student.apex.edu",  phone: "01811-234506", batch: "2024" },
        { id: "EEE-2024-002", name: "Tasnim Chowdhury", department: "EEE", semester: 1, email: "tasnim.c@student.apex.edu",      phone: "01811-234507", batch: "2024" },
        { id: "BBA-2024-001", name: "Ariful Haque",     department: "BBA", semester: 1, email: "ariful.haque@student.apex.edu",  phone: "01911-234508", batch: "2024" },
        { id: "BBA-2024-002", name: "Jannatul Ferdous", department: "BBA", semester: 2, email: "jannatul.f@student.apex.edu",    phone: "01911-234509", batch: "2024" },
        { id: "CSE-2024-006", name: "Shakib Al Mamun",  department: "CSE", semester: 2, email: "shakib.m@student.apex.edu",      phone: "01711-234510", batch: "2024" }
      ],
      courses: [
        { code: "CSE101", title: "Structured Programming",        credit: 3, department: "CSE", semester: 1, teacher: "Dr. Kamal Hossain" },
        { code: "CSE102", title: "Discrete Mathematics",          credit: 3, department: "CSE", semester: 1, teacher: "Prof. Nusrat Jahan" },
        { code: "MAT101", title: "Calculus & Linear Algebra",     credit: 3, department: "CSE", semester: 1, teacher: "Prof. Nusrat Jahan" },
        { code: "CSE201", title: "Data Structures & Algorithms",  credit: 4, department: "CSE", semester: 2, teacher: "Dr. Kamal Hossain" },
        { code: "CSE202", title: "Object-Oriented Programming",   credit: 3, department: "CSE", semester: 2, teacher: "Dr. Kamal Hossain" },
        { code: "CSE203", title: "Digital Logic Design",          credit: 2, department: "CSE", semester: 2, teacher: "Prof. Nusrat Jahan" },
        { code: "EEE101", title: "Basic Electrical Circuits",     credit: 3, department: "EEE", semester: 1, teacher: "Dr. Mahmud Hasan" },
        { code: "EEE201", title: "Electronic Devices & Circuits", credit: 3, department: "EEE", semester: 2, teacher: "Dr. Mahmud Hasan" },
        { code: "BBA101", title: "Principles of Management",      credit: 3, department: "BBA", semester: 1, teacher: "Ms. Farzana Karim" },
        { code: "BBA201", title: "Financial Accounting",          credit: 3, department: "BBA", semester: 2, teacher: "Ms. Farzana Karim" }
      ],
      marks: [
        // Amina Rahman (CSE-2024-001) — Semester 1 (A+ 4.00, A 3.75, A+ 4.00 => GPA 3.92)
        { studentId: "CSE-2024-001", courseCode: "CSE101", semester: 1, attendance: 10, assignment: 9,  midterm: 27, final: 44 }, // 90 A+
        { studentId: "CSE-2024-001", courseCode: "CSE102", semester: 1, attendance: 9,  assignment: 8,  midterm: 24, final: 37 }, // 78 A
        { studentId: "CSE-2024-001", courseCode: "MAT101", semester: 1, attendance: 10, assignment: 9,  midterm: 25, final: 40 }, // 84 A+
        // Amina Rahman — Semester 2 (A+ 4.00 [4cr], A- 3.50 [3cr], A 3.75 [2cr] => GPA 3.78)
        { studentId: "CSE-2024-001", courseCode: "CSE201", semester: 2, attendance: 10, assignment: 9,  midterm: 26, final: 42 }, // 87 A+
        { studentId: "CSE-2024-001", courseCode: "CSE202", semester: 2, attendance: 9,  assignment: 8,  midterm: 21, final: 35 }, // 73 A-
        { studentId: "CSE-2024-001", courseCode: "CSE203", semester: 2, attendance: 9,  assignment: 9,  midterm: 23, final: 36 }, // 77 A

        // Rafiqul Islam (CSE-2024-002) — Semester 1
        { studentId: "CSE-2024-002", courseCode: "CSE101", semester: 1, attendance: 8,  assignment: 8,  midterm: 21, final: 34 }, // 71 A-
        { studentId: "CSE-2024-002", courseCode: "CSE102", semester: 1, attendance: 8,  assignment: 7,  midterm: 19, final: 33 }, // 67 B+
        { studentId: "CSE-2024-002", courseCode: "MAT101", semester: 1, attendance: 7,  assignment: 7,  midterm: 18, final: 30 }, // 62 B
        // Rafiqul Islam — Semester 2
        { studentId: "CSE-2024-002", courseCode: "CSE201", semester: 2, attendance: 8,  assignment: 7,  midterm: 20, final: 31 }, // 66 B+
        { studentId: "CSE-2024-002", courseCode: "CSE202", semester: 2, attendance: 9,  assignment: 8,  midterm: 22, final: 36 }, // 75 A
        { studentId: "CSE-2024-002", courseCode: "CSE203", semester: 2, attendance: 7,  assignment: 6,  midterm: 17, final: 27 }, // 57 B-

        // Sadia Akter (CSE-2024-003) — Semester 1
        { studentId: "CSE-2024-003", courseCode: "CSE101", semester: 1, attendance: 10, assignment: 10, midterm: 26, final: 40 }, // 86 A+
        { studentId: "CSE-2024-003", courseCode: "CSE102", semester: 1, attendance: 9,  assignment: 9,  midterm: 24, final: 38 }, // 80 A+
        { studentId: "CSE-2024-003", courseCode: "MAT101", semester: 1, attendance: 9,  assignment: 8,  midterm: 22, final: 34 }, // 73 A-
        // Sadia Akter — Semester 2
        { studentId: "CSE-2024-003", courseCode: "CSE201", semester: 2, attendance: 10, assignment: 9,  midterm: 24, final: 38 }, // 81 A+
        { studentId: "CSE-2024-003", courseCode: "CSE202", semester: 2, attendance: 10, assignment: 9,  midterm: 25, final: 38 }, // 82 A+
        { studentId: "CSE-2024-003", courseCode: "CSE203", semester: 2, attendance: 9,  assignment: 8,  midterm: 20, final: 31 }, // 68 B+

        // Mehedi Hasan (CSE-2024-004) — Semester 1 (includes a failing mark)
        { studentId: "CSE-2024-004", courseCode: "CSE101", semester: 1, attendance: 6,  assignment: 5,  midterm: 14, final: 22 }, // 47 C
        { studentId: "CSE-2024-004", courseCode: "CSE102", semester: 1, attendance: 5,  assignment: 4,  midterm: 10, final: 15 }, // 34 F
        { studentId: "CSE-2024-004", courseCode: "MAT101", semester: 1, attendance: 7,  assignment: 6,  midterm: 15, final: 24 }, // 52 C+

        // Nadia Sultana (CSE-2024-005) — Semester 1
        { studentId: "CSE-2024-005", courseCode: "CSE101", semester: 1, attendance: 9,  assignment: 9,  midterm: 23, final: 35 }, // 76 A
        { studentId: "CSE-2024-005", courseCode: "CSE102", semester: 1, attendance: 8,  assignment: 7,  midterm: 19, final: 29 }, // 63 B
        { studentId: "CSE-2024-005", courseCode: "MAT101", semester: 1, attendance: 8,  assignment: 7,  midterm: 18, final: 25 }, // 58 B-

        // Shakib Al Mamun (CSE-2024-006) — Semester 2 (includes D and F)
        { studentId: "CSE-2024-006", courseCode: "CSE201", semester: 2, attendance: 6,  assignment: 5,  midterm: 12, final: 19 }, // 42 D
        { studentId: "CSE-2024-006", courseCode: "CSE202", semester: 2, attendance: 5,  assignment: 4,  midterm: 9,  final: 14 }, // 32 F
        { studentId: "CSE-2024-006", courseCode: "CSE203", semester: 2, attendance: 7,  assignment: 6,  midterm: 14, final: 21 }, // 48 C

        // Tanvir Ahmed (EEE-2024-001) — Semester 1 & 2
        { studentId: "EEE-2024-001", courseCode: "EEE101", semester: 1, attendance: 9,  assignment: 9,  midterm: 25, final: 39 }, // 82 A+
        { studentId: "EEE-2024-001", courseCode: "EEE201", semester: 2, attendance: 9,  assignment: 8,  midterm: 23, final: 36 }, // 76 A

        // Tasnim Chowdhury (EEE-2024-002) — Semester 1
        { studentId: "EEE-2024-002", courseCode: "EEE101", semester: 1, attendance: 8,  assignment: 8,  midterm: 20, final: 32 }, // 68 B+

        // Ariful Haque (BBA-2024-001) — Semester 1
        { studentId: "BBA-2024-001", courseCode: "BBA101", semester: 1, attendance: 9,  assignment: 8,  midterm: 22, final: 35 }, // 74 A-

        // Jannatul Ferdous (BBA-2024-002) — Semester 1 & 2
        { studentId: "BBA-2024-002", courseCode: "BBA101", semester: 1, attendance: 10, assignment: 9,  midterm: 24, final: 37 }, // 80 A+
        { studentId: "BBA-2024-002", courseCode: "BBA201", semester: 2, attendance: 9,  assignment: 8,  midterm: 22, final: 34 }  // 73 A-
      ]
    };
  }

  function loadData() {
    try {
      var raw = global.localStorage.getItem(KEYS.DATA);
      if (!raw) {
        var seeded = getDefaultData();
        saveData(seeded);
        return seeded;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.students) || !Array.isArray(parsed.courses)) {
        var fallback = getDefaultData();
        saveData(fallback);
        return fallback;
      }
      return parsed;
    } catch (e) {
      return getDefaultData();
    }
  }

  function saveData(data) {
    try {
      global.localStorage.setItem(KEYS.DATA, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetDemoData() {
    var fresh = getDefaultData();
    saveData(fresh);
    return fresh;
  }

  /* ---------- Auth / Session ---------- */
  function login(username, password) {
    var data = loadData();
    var u = String(username || "").trim().toLowerCase();
    var p = String(password || "");
    for (var i = 0; i < data.users.length; i++) {
      var user = data.users[i];
      if (user.username.toLowerCase() === u && user.password === p) {
        var session = {
          username: user.username,
          role: user.role,
          name: user.name,
          studentId: user.studentId || null,
          loginAt: new Date().toISOString()
        };
        global.localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
        return { success: true, user: session };
      }
    }
    return { success: false, error: "Invalid username/ID or password." };
  }

  function logout() {
    global.localStorage.removeItem(KEYS.SESSION);
  }

  function getSession() {
    try {
      var raw = global.localStorage.getItem(KEYS.SESSION);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Theme ---------- */
  function getTheme() {
    return global.localStorage.getItem(KEYS.THEME) || "light";
  }

  function setTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    global.localStorage.setItem(KEYS.THEME, t);
    document.documentElement.setAttribute("data-theme", t);
    return t;
  }

  /* ---------- Students CRUD ---------- */
  function getStudents() {
    return loadData().students;
  }

  function getStudentById(id) {
    var students = getStudents();
    for (var i = 0; i < students.length; i++) {
      if (students[i].id === id) return students[i];
    }
    return null;
  }

  function addStudent(student) {
    var data = loadData();
    var exists = data.students.some(function (s) {
      return s.id.toLowerCase() === student.id.toLowerCase();
    });
    if (exists) {
      return { success: false, error: "A student with ID " + student.id + " already exists." };
    }
    data.students.push(student);
    // Also create a default student login account so new students can sign in
    var userExists = data.users.some(function (u) {
      return u.username.toLowerCase() === student.id.toLowerCase();
    });
    if (!userExists) {
      data.users.push({
        username: student.id,
        password: "student123",
        role: "student",
        name: student.name,
        studentId: student.id
      });
    }
    saveData(data);
    return { success: true };
  }

  function updateStudent(originalId, updated) {
    var data = loadData();
    var idx = -1;
    for (var i = 0; i < data.students.length; i++) {
      if (data.students[i].id === originalId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return { success: false, error: "Student not found." };
    if (updated.id !== originalId) {
      var dup = data.students.some(function (s) {
        return s.id.toLowerCase() === updated.id.toLowerCase();
      });
      if (dup) return { success: false, error: "Another student already uses ID " + updated.id + "." };
      // Cascade ID update to marks & user account
      data.marks.forEach(function (m) {
        if (m.studentId === originalId) m.studentId = updated.id;
      });
      data.users.forEach(function (u) {
        if (u.studentId === originalId) {
          u.studentId = updated.id;
          u.username = updated.id;
          u.name = updated.name;
        }
      });
    } else {
      data.users.forEach(function (u) {
        if (u.studentId === originalId) u.name = updated.name;
      });
    }
    data.students[idx] = updated;
    saveData(data);
    return { success: true };
  }

  function deleteStudent(id) {
    var data = loadData();
    data.students = data.students.filter(function (s) { return s.id !== id; });
    data.marks = data.marks.filter(function (m) { return m.studentId !== id; });
    data.users = data.users.filter(function (u) { return u.studentId !== id; });
    saveData(data);
    return { success: true };
  }

  /* ---------- Courses CRUD ---------- */
  function getCourses() {
    return loadData().courses;
  }

  function getTeachers() {
    return loadData().teachers;
  }

  function getCourseByCode(code) {
    var courses = getCourses();
    for (var i = 0; i < courses.length; i++) {
      if (courses[i].code === code) return courses[i];
    }
    return null;
  }

  function addCourse(course) {
    var data = loadData();
    var exists = data.courses.some(function (c) {
      return c.code.toLowerCase() === course.code.toLowerCase();
    });
    if (exists) {
      return { success: false, error: "Course code " + course.code + " already exists." };
    }
    data.courses.push(course);
    saveData(data);
    return { success: true };
  }

  function updateCourse(originalCode, updated) {
    var data = loadData();
    var idx = -1;
    for (var i = 0; i < data.courses.length; i++) {
      if (data.courses[i].code === originalCode) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return { success: false, error: "Course not found." };
    if (updated.code !== originalCode) {
      var dup = data.courses.some(function (c) {
        return c.code.toLowerCase() === updated.code.toLowerCase();
      });
      if (dup) return { success: false, error: "Course code " + updated.code + " already exists." };
      data.marks.forEach(function (m) {
        if (m.courseCode === originalCode) m.courseCode = updated.code;
      });
    }
    data.courses[idx] = updated;
    saveData(data);
    return { success: true };
  }

  function deleteCourse(code) {
    var data = loadData();
    data.courses = data.courses.filter(function (c) { return c.code !== code; });
    data.marks = data.marks.filter(function (m) { return m.courseCode !== code; });
    saveData(data);
    return { success: true };
  }

  /* ---------- Marks & Result Computation ---------- */
  function getMarks() {
    return loadData().marks;
  }

  function upsertMarksBatch(entries) {
    var data = loadData();
    entries.forEach(function (entry) {
      var idx = -1;
      for (var i = 0; i < data.marks.length; i++) {
        var m = data.marks[i];
        if (m.studentId === entry.studentId && m.courseCode === entry.courseCode && Number(m.semester) === Number(entry.semester)) {
          idx = i;
          break;
        }
      }
      if (idx >= 0) {
        data.marks[idx] = entry;
      } else {
        data.marks.push(entry);
      }
    });
    saveData(data);
    return { success: true };
  }

  function enrichMark(mark, courseMap) {
    var course = courseMap[mark.courseCode] || { code: mark.courseCode, title: mark.courseCode, credit: 3, department: "", semester: mark.semester };
    var total = Math.round((Number(mark.attendance) + Number(mark.assignment) + Number(mark.midterm) + Number(mark.final)) * 100) / 100;
    var gradeInfo = SRMS.config.getGradeInfo(total);
    return {
      studentId: mark.studentId,
      courseCode: mark.courseCode,
      courseTitle: course.title,
      credit: Number(course.credit),
      semester: Number(mark.semester),
      attendance: Number(mark.attendance),
      assignment: Number(mark.assignment),
      midterm: Number(mark.midterm),
      final: Number(mark.final),
      total: total,
      grade: gradeInfo.grade,
      gpa: gradeInfo.gpa,
      cssClass: gradeInfo.cssClass,
      passed: gradeInfo.grade !== "F"
    };
  }

  function buildCourseMap(courses) {
    var map = {};
    courses.forEach(function (c) { map[c.code] = c; });
    return map;
  }

  /**
   * Computes detailed results for a single student.
   * If semesterFilter is provided (number), returns semester-specific stats plus overall CGPA.
   */
  function getStudentResultSummary(studentId, semesterFilter) {
    var data = loadData();
    var student = data.students.find(function (s) { return s.id === studentId; });
    if (!student) return null;

    var courseMap = buildCourseMap(data.courses);
    var allEnriched = data.marks
      .filter(function (m) { return m.studentId === studentId; })
      .map(function (m) { return enrichMark(m, courseMap); })
      .sort(function (a, b) {
        if (a.semester !== b.semester) return a.semester - b.semester;
        return a.courseCode.localeCompare(b.courseCode);
      });

    var cgpa = SRMS.config.calculateGPA(allEnriched);
    var totalCreditsAll = allEnriched.reduce(function (acc, r) { return acc + r.credit; }, 0);
    var failedAll = allEnriched.filter(function (r) { return !r.passed; }).length;

    var semestersMap = {};
    allEnriched.forEach(function (r) {
      if (!semestersMap[r.semester]) semestersMap[r.semester] = [];
      semestersMap[r.semester].push(r);
    });

    var semesterSummaries = Object.keys(semestersMap)
      .map(Number)
      .sort(function (a, b) { return a - b; })
      .map(function (sem) {
        var rows = semestersMap[sem];
        var semCredits = rows.reduce(function (acc, r) { return acc + r.credit; }, 0);
        var semFails = rows.filter(function (r) { return !r.passed; }).length;
        return {
          semester: sem,
          courses: rows,
          credits: semCredits,
          gpa: SRMS.config.calculateGPA(rows),
          failedCount: semFails,
          passed: semFails === 0
        };
      });

    var selectedRows = semesterFilter ? (semestersMap[Number(semesterFilter)] || []) : allEnriched;
    var selectedCredits = selectedRows.reduce(function (acc, r) { return acc + r.credit; }, 0);
    var selectedFails = selectedRows.filter(function (r) { return !r.passed; }).length;

    return {
      student: student,
      courses: selectedRows,
      allCourses: allEnriched,
      semesters: semesterSummaries,
      credits: selectedCredits,
      totalCreditsAll: totalCreditsAll,
      semesterGPA: SRMS.config.calculateGPA(selectedRows),
      cgpa: cgpa,
      failedCount: selectedFails,
      failedAll: failedAll,
      passed: selectedRows.length > 0 ? selectedFails === 0 : null,
      overallPassed: allEnriched.length > 0 ? failedAll === 0 : null
    };
  }

  function getAllStudentResults(filters) {
    filters = filters || {};
    var students = getStudents();
    var results = [];
    students.forEach(function (s) {
      if (filters.department && filters.department !== "all" && s.department !== filters.department) return;
      var summary = getStudentResultSummary(s.id, filters.semester && filters.semester !== "all" ? Number(filters.semester) : null);
      if (!summary) return;
      if (filters.onlyWithMarks && summary.courses.length === 0) return;
      results.push(summary);
    });
    return results;
  }

  SRMS.storage = {
    loadData: loadData,
    saveData: saveData,
    resetDemoData: resetDemoData,
    login: login,
    logout: logout,
    getSession: getSession,
    getTheme: getTheme,
    setTheme: setTheme,
    getStudents: getStudents,
    getStudentById: getStudentById,
    addStudent: addStudent,
    updateStudent: updateStudent,
    deleteStudent: deleteStudent,
    getCourses: getCourses,
    getTeachers: getTeachers,
    getCourseByCode: getCourseByCode,
    addCourse: addCourse,
    updateCourse: updateCourse,
    deleteCourse: deleteCourse,
    getMarks: getMarks,
    upsertMarksBatch: upsertMarksBatch,
    getStudentResultSummary: getStudentResultSummary,
    getAllStudentResults: getAllStudentResults,
    enrichMark: enrichMark,
    buildCourseMap: buildCourseMap
  };
})(window);
