/* =========================================================
   Login Page Controller
   ========================================================= */
(function () {
  "use strict";

  var SRMS = window.SRMS;
  SRMS.ui.applySavedTheme();
  SRMS.ui.updateThemeButtons();
  // Ensure sample data is seeded on first visit
  SRMS.storage.loadData();

  var existing = SRMS.storage.getSession();
  if (existing) {
    redirectByRole(existing.role);
    return;
  }

  function redirectByRole(role) {
    window.location.href = role === "student" ? "student-portal.html" : "dashboard.html";
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      SRMS.ui.toggleTheme();
    });
  });

  var form = document.getElementById("loginForm");
  var usernameInput = document.getElementById("username");
  var passwordInput = document.getElementById("password");
  var alertBox = document.getElementById("loginAlert");

  function showError(msg) {
    alertBox.textContent = msg;
    alertBox.classList.add("show");
  }

  function hideError() {
    alertBox.textContent = "";
    alertBox.classList.remove("show");
  }

  document.querySelectorAll("[data-demo-user]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      usernameInput.value = btn.getAttribute("data-demo-user");
      passwordInput.value = btn.getAttribute("data-demo-pass");
      hideError();
      usernameInput.focus();
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hideError();

    var username = usernameInput.value.trim();
    var password = passwordInput.value;

    if (!username || !password) {
      showError("Please enter both your username/ID and password.");
      return;
    }

    var res = SRMS.storage.login(username, password);
    if (!res.success) {
      showError(res.error);
      return;
    }

    redirectByRole(res.user.role);
  });
})();
