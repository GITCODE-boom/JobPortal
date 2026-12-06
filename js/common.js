/* ============================================================
   common.js — small helpers used on many pages
   Functions: scrollToTop(), togglePassword(), initBackToTop()
   ============================================================ */

/* Show/hide password in a field next to the toggle button */
function togglePassword(toggleBtn) {
  var targetId = toggleBtn.getAttribute("data-target");
  var field = document.getElementById(targetId);
  if (!field) return;
  if (field.type === "password") {
    field.type = "text";
    toggleBtn.textContent = "Hide";
  } else {
    field.type = "password";
    toggleBtn.textContent = "Show";
  }
}

/* Scroll smoothly back to the top of the page */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Wire up the "Back to top" button: appears after scrolling, returns to top on click */
function initBackToTop() {
  var btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 420) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", scrollToTop);
}

/* Fill the copyright year automatically */
function initYear() {
  var el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", function () {
  /* Wire every show/hide password button (data-target → field id) */
  var toggles = document.querySelectorAll(".pw-toggle");
  for (var i = 0; i < toggles.length; i++) {
    (function (btn) {
      btn.addEventListener("click", function () { togglePassword(btn); });
    })(toggles[i]);
  }

  initBackToTop();
  initYear();
});
