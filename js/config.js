/* =========================================================
   Student Result Management System — Central Configuration
   Single source of truth for grading scale, GPA math & constants
   ========================================================= */
(function (global) {
  "use strict";

  var SRMS = (global.SRMS = global.SRMS || {});

  var GRADING_SCALE = [
    { min: 80, max: 100, grade: "A+", gpa: 4.00, cssClass: "grade-A-plus",  color: "#16a34a" },
    { min: 75, max: 79,  grade: "A",  gpa: 3.75, cssClass: "grade-A",       color: "#059669" },
    { min: 70, max: 74,  grade: "A-", gpa: 3.50, cssClass: "grade-A-minus", color: "#0891b2" },
    { min: 65, max: 69,  grade: "B+", gpa: 3.25, cssClass: "grade-B-plus",  color: "#2563eb" },
    { min: 60, max: 64,  grade: "B",  gpa: 3.00, cssClass: "grade-B",       color: "#4f46e5" },
    { min: 55, max: 59,  grade: "B-", gpa: 2.75, cssClass: "grade-B-minus", color: "#7c3aed" },
    { min: 50, max: 54,  grade: "C+", gpa: 2.50, cssClass: "grade-C-plus",  color: "#d97706" },
    { min: 45, max: 49,  grade: "C",  gpa: 2.25, cssClass: "grade-C",       color: "#ea580c" },
    { min: 40, max: 44,  grade: "D",  gpa: 2.00, cssClass: "grade-D",       color: "#64748b" },
    { min: 0,  max: 39,  grade: "F",  gpa: 0.00, cssClass: "grade-F",       color: "#dc2626" }
  ];

  var MARK_LIMITS = {
    attendance: 10,
    assignment: 10,
    midterm: 30,
    final: 50,
    total: 100
  };

  var DEPARTMENTS = ["CSE", "EEE", "BBA"];
  var SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
  var INSTITUTION = {
    name: "Apex Institute of Technology",
    shortName: "EduResult Pro",
    tagline: "Student Result Management System",
    academicYear: "2026"
  };

  /**
   * Returns the grading entry for a total mark (0–100).
   */
  function getGradeInfo(totalMarks) {
    var score = Number(totalMarks);
    if (isNaN(score) || score < 0) score = 0;
    if (score > 100) score = 100;
    var rounded = Math.round(score);
    for (var i = 0; i < GRADING_SCALE.length; i++) {
      if (rounded >= GRADING_SCALE[i].min) {
        return GRADING_SCALE[i];
      }
    }
    return GRADING_SCALE[GRADING_SCALE.length - 1];
  }

  /**
   * Validates mark components against MARK_LIMITS.
   * Returns { valid: boolean, error: string, total: number }
   */
  function validateMarks(attendance, assignment, midterm, finalExam) {
    var fields = [
      { name: "Attendance", value: attendance, max: MARK_LIMITS.attendance },
      { name: "Assignment", value: assignment, max: MARK_LIMITS.assignment },
      { name: "Midterm",    value: midterm,    max: MARK_LIMITS.midterm },
      { name: "Final",      value: finalExam,  max: MARK_LIMITS.final }
    ];

    var total = 0;
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (f.value === "" || f.value === null || f.value === undefined) {
        return { valid: false, error: f.name + " mark is required.", total: 0 };
      }
      var num = Number(f.value);
      if (isNaN(num)) {
        return { valid: false, error: f.name + " must be a valid number.", total: 0 };
      }
      if (num < 0) {
        return { valid: false, error: f.name + " cannot be negative.", total: 0 };
      }
      if (num > f.max) {
        return { valid: false, error: f.name + " cannot exceed " + f.max + ".", total: 0 };
      }
      total += num;
    }

    total = Math.round(total * 100) / 100;
    if (total > MARK_LIMITS.total) {
      return { valid: false, error: "Total marks cannot exceed " + MARK_LIMITS.total + ".", total: total };
    }
    return { valid: true, error: "", total: total };
  }

  /**
   * Calculates weighted GPA = sum(gradePoint * credit) / sum(credit).
   * items: Array<{ gpa: number, credit: number }>
   */
  function calculateGPA(items) {
    if (!items || !items.length) return 0;
    var weightedSum = 0;
    var totalCredits = 0;
    for (var i = 0; i < items.length; i++) {
      var credit = Number(items[i].credit) || 0;
      var gp = Number(items[i].gpa) || 0;
      weightedSum += gp * credit;
      totalCredits += credit;
    }
    if (totalCredits === 0) return 0;
    return Math.round((weightedSum / totalCredits) * 100) / 100;
  }

  function formatGPA(value) {
    var num = Number(value);
    if (isNaN(num)) return "0.00";
    return num.toFixed(2);
  }

  function formatNumber(value) {
    var num = Number(value);
    if (isNaN(num)) return "0";
    return Number.isInteger(num) ? String(num) : num.toFixed(1);
  }

  SRMS.config = {
    INSTITUTION: INSTITUTION,
    GRADING_SCALE: GRADING_SCALE,
    MARK_LIMITS: MARK_LIMITS,
    DEPARTMENTS: DEPARTMENTS,
    SEMESTERS: SEMESTERS,
    getGradeInfo: getGradeInfo,
    validateMarks: validateMarks,
    calculateGPA: calculateGPA,
    formatGPA: formatGPA,
    formatNumber: formatNumber
  };
})(window);
