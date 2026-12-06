/* ============================================================
   menu.js — navigation menu behaviour
   Functions: toggleMenu(), toggleDropdown(), highlightActivePage()
   - Mobile menu button opens/closes the menu (click)
   - Dropdowns (Jobs, Companies, Login/Register) open on click
   - Current page is highlighted by comparing the file name
   ============================================================ */

/* Open / close the whole navigation menu on small screens */
function toggleMenu() {
  var nav = document.getElementById("mainNav");
  var btn = document.getElementById("navToggle");
  if (!nav || !btn) return;
  var open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  btn.textContent = open ? "✕" : "☰";
}

/* Open / close a dropdown submenu (used on touch / small screens) */
function toggleDropdown(event) {
  /* Only intercept on screens where the CSS hover does not work */
  if (window.matchMedia("(min-width: 901px)").matches) return;
  var li = event.currentTarget.parentElement;
  if (!li.classList.contains("has-dropdown")) return;
  if (!li.classList.contains("open")) {
    event.preventDefault();
    closeAllDropdowns(li);
    li.classList.add("open");
  }
}

function closeAllDropdowns(except) {
  var items = document.querySelectorAll(".nav-list > li.has-dropdown");
  for (var i = 0; i < items.length; i++) {
    if (items[i] !== except) items[i].classList.remove("open");
  }
}

/* Highlight the link of the page that is currently open.
   Also marks the top-level dropdown parent (Jobs, Login/Register…). */
function highlightActivePage() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".main-nav a");

  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href") || "";
    var file = href.split("?")[0].split("#")[0];
    if (!file) continue;

    /* Match the exact page; Job Details also belongs to Jobs */
    var isMatch = file === path ||
      (path === "job-details.html" && file === "jobs.html");
    if (!isMatch) continue;

    links[i].classList.add("active");

    var li = links[i].closest("li");
    if (li) li.classList.add("active");

    /* If the link sits inside a dropdown, light up the parent menu item too */
    if (li && li.parentElement && li.parentElement.classList.contains("dropdown")) {
      var topLi = li.parentElement.parentElement;
      if (topLi) topLi.classList.add("active");
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("navToggle");
  if (toggle) toggle.addEventListener("click", toggleMenu);

  var dropdowns = document.querySelectorAll(".nav-list > li.has-dropdown > a");
  for (var i = 0; i < dropdowns.length; i++) {
    dropdowns[i].addEventListener("click", toggleDropdown);
  }

  /* Close dropdowns when clicking anywhere else */
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".has-dropdown")) closeAllDropdowns(null);
  });

  highlightActivePage();
});
