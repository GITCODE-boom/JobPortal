/* ============================================================
   validation.js — client-side form validation (Module 4)
   Functions: isValidEmail(), showError(), clearError(),
              validateRegisterForm(), validateLoginForm(),
              validateApplyForm(), validateContactForm(),
              validatePostJobForm()
   Rules follow report Table 4. Errors appear as red text below
   the field with a red border — no alert() boxes are used.
   ============================================================ */

/* Check an email against a simple regular expression */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

/* Show the error message under a field and mark the field red */
function showError(field, message) {
  if (!field) return;
  field.classList.add("invalid");
  var group = field.closest(".form-group");
  if (!group) return;
  var box = group.querySelector(".field-error");
  if (!box) {
    box = document.createElement("span");
    box.className = "field-error";
    group.appendChild(box);
  }
  box.textContent = message;
  box.classList.add("show");
}

/* Clear the error state of a field */
function clearError(field) {
  if (!field) return;
  field.classList.remove("invalid");
  var group = field.closest(".form-group");
  if (!group) return;
  var box = group.querySelector(".field-error");
  if (box) box.classList.remove("show");
}

/* Clear every error inside a form (called before re-validating) */
function clearFormErrors(form) {
  var invalid = form.querySelectorAll(".invalid");
  for (var i = 0; i < invalid.length; i++) clearError(invalid[i]);
}

/* Show / hide the green success note of a form */
function showNote(form, message, isError) {
  var note = form.querySelector(".form-note");
  if (!note) return;
  note.textContent = message;
  note.classList.toggle("error", !!isError);
  note.classList.add("show");
  if (!isError && note.scrollIntoView) note.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- Registration: name, email, password, confirm ---------- */
function validateRegisterForm(form) {
  clearFormErrors(form);
  var ok = true;

  var name = form.querySelector("#regName");
  if (!name.value.trim()) {
    showError(name, "Please enter your full name.");
    ok = false;
  }

  var email = form.querySelector("#regEmail");
  if (!isValidEmail(email.value)) {
    showError(email, "Please enter a valid email address.");
    ok = false;
  }

  var password = form.querySelector("#regPassword");
  if (password.value.length < 8) {
    showError(password, "Password must be at least 8 characters.");
    ok = false;
  }

  var confirm = form.querySelector("#regConfirm");
  if (confirm.value !== password.value || !confirm.value) {
    showError(confirm, "Passwords do not match.");
    ok = false;
  }

  return ok;
}

/* ---------- Login: neither field can be empty ---------- */
function validateLoginForm(form) {
  clearFormErrors(form);
  var ok = true;

  var email = form.querySelector("#loginEmail");
  if (!email.value.trim()) {
    showError(email, "Please fill in this field.");
    ok = false;
  } else if (!isValidEmail(email.value)) {
    showError(email, "Please enter a valid email address.");
    ok = false;
  }

  var password = form.querySelector("#loginPassword");
  if (!password.value.trim()) {
    showError(password, "Please fill in this field.");
    ok = false;
  }

  return ok;
}

/* ---------- Job application: resume must be PDF/DOC up to 2 MB ---------- */
function validateApplyForm(form) {
  clearFormErrors(form);
  var ok = true;

  var name = form.querySelector("#applyName");
  if (name && !name.value.trim()) {
    showError(name, "Please enter your full name.");
    ok = false;
  }

  var email = form.querySelector("#applyEmail");
  if (email && !isValidEmail(email.value)) {
    showError(email, "Please enter a valid email address.");
    ok = false;
  }

  var resume = form.querySelector("#applyResume");
  if (resume) {
    if (!resume.files || resume.files.length === 0) {
      showError(resume, "Please upload a PDF or DOC file under 2 MB.");
      ok = false;
    } else {
      var file = resume.files[0];
      var name2 = file.name.toLowerCase();
      var isPdf = name2.endsWith(".pdf");
      var isDoc = name2.endsWith(".doc") || name2.endsWith(".docx");
      if (!isPdf && !isDoc) {
        showError(resume, "Please upload a PDF or DOC file under 2 MB.");
        ok = false;
      } else if (file.size > 2 * 1024 * 1024) {
        showError(resume, "Please upload a PDF or DOC file under 2 MB.");
        ok = false;
      }
    }
  }

  return ok;
}

/* ---------- Contact: message must be at least 10 characters ---------- */
function validateContactForm(form) {
  clearFormErrors(form);
  var ok = true;

  var name = form.querySelector("#contactName");
  if (name && !name.value.trim()) {
    showError(name, "Please enter your full name.");
    ok = false;
  }

  var email = form.querySelector("#contactEmail");
  if (email && !isValidEmail(email.value)) {
    showError(email, "Please enter a valid email address.");
    ok = false;
  }

  var message = form.querySelector("#contactMessage");
  if (message && message.value.trim().length < 10) {
    showError(message, "Please write a little more in your message.");
    ok = false;
  }

  return ok;
}

/* ---------- Post a job: required vacancy fields ---------- */
function validatePostJobForm(form) {
  clearFormErrors(form);
  var ok = true;

  var fields = [
    { id: "#postTitle", msg: "Please enter the job title." },
    { id: "#postCompany", msg: "Please enter the company name." },
    { id: "#postLocation", msg: "Please enter the job location." },
    { id: "#postEmail", msg: "Please enter a valid email address.", email: true },
    { id: "#postDescription", msg: "Please write a short job description." }
  ];

  for (var i = 0; i < fields.length; i++) {
    var field = form.querySelector(fields[i].id);
    if (!field) continue;
    if (!field.value.trim()) {
      showError(field, fields[i].msg);
      ok = false;
    } else if (fields[i].email && !isValidEmail(field.value)) {
      showError(field, fields[i].msg);
      ok = false;
    }
  }

  var description = form.querySelector("#postDescription");
  if (description && description.value.trim() && description.value.trim().length < 20) {
    showError(description, "Please write at least 20 characters about the role.");
    ok = false;
  }

  return ok;
}

/* ---------- Save a user in localStorage (no server in this phase) ---------- */
function saveRegisteredUser(user) {
  var users = [];
  try { users = JSON.parse(localStorage.getItem("jp_users")) || []; } catch (e) { users = []; }
  users.push(user);
  localStorage.setItem("jp_users", JSON.stringify(users));
}

function findUser(email) {
  try {
    var users = JSON.parse(localStorage.getItem("jp_users")) || [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === String(email).toLowerCase()) return users[i];
    }
  } catch (e) { /* ignore */ }
  return null;
}

/* ---------- Page wiring ---------- */
document.addEventListener("DOMContentLoaded", function () {

  /* --- Login / Register tabs --- */
  var tabButtons = document.querySelectorAll(".tab-btn");
  for (var t = 0; t < tabButtons.length; t++) {
    tabButtons[t].addEventListener("click", function () {
      var target = this.getAttribute("data-tab");
      var btns = document.querySelectorAll(".tab-btn");
      var panels = document.querySelectorAll(".tab-panel");
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove("active");
      for (var j = 0; j < panels.length; j++) panels[j].classList.remove("active");
      this.classList.add("active");
      var panel = document.getElementById(target);
      if (panel) panel.classList.add("active");
    });
  }

  /* --- Registration form --- */
  var regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateRegisterForm(regForm)) {
        showNote(regForm, "Please fix the highlighted fields.", true);
        return;
      }
      var email = regForm.querySelector("#regEmail").value.trim();
      if (findUser(email)) {
        showNote(regForm, "An account with this email already exists. Please log in.", true);
        return;
      }
      saveRegisteredUser({
        name: regForm.querySelector("#regName").value.trim(),
        email: email,
        password: regForm.querySelector("#regPassword").value,
        role: (regForm.querySelector("input[name='regRole']:checked") || {}).value || "Job Seeker"
      });
      showNote(regForm, "Registration successful! You can now log in.", false);
      regForm.reset();
    });
  }

  /* --- Login form --- */
  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateLoginForm(loginForm)) {
        showNote(loginForm, "Please fix the highlighted fields.", true);
        return;
      }
      var email = loginForm.querySelector("#loginEmail").value.trim();
      var password = loginForm.querySelector("#loginPassword").value;
      var user = findUser(email);
      if (!user || user.password !== password) {
        showNote(loginForm, "Email or password is incorrect. Please register first.", true);
        return;
      }
      localStorage.setItem("jp_session", JSON.stringify({ name: user.name, email: user.email, role: user.role }));
      showNote(loginForm, "Welcome back, " + user.name + "! You are now logged in.", false);
      loginForm.reset();
    });
  }

  /* --- Job application form (inside the Apply Now pop-up) --- */
  var applyForm = document.getElementById("applyForm");
  if (applyForm) {
    applyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateApplyForm(applyForm)) return;

      var applications = [];
      try { applications = JSON.parse(localStorage.getItem("jp_applications")) || []; } catch (e) { applications = []; }
      applications.push({
        jobId: applyForm.getAttribute("data-job-id") || "",
        name: applyForm.querySelector("#applyName").value.trim(),
        email: applyForm.querySelector("#applyEmail").value.trim(),
        phone: applyForm.querySelector("#applyPhone") ? applyForm.querySelector("#applyPhone").value.trim() : "",
        date: new Date().toISOString()
      });
      localStorage.setItem("jp_applications", JSON.stringify(applications));

      showNote(applyForm, "Application submitted successfully! The employer will contact you.", false);
      applyForm.reset();

      var submitBtn = applyForm.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.textContent = "Applied ✓";
        submitBtn.disabled = true;
        setTimeout(function () {
          submitBtn.textContent = "Submit Application";
          submitBtn.disabled = false;
          var modal = document.getElementById("applyModal");
          if (modal) modal.classList.remove("open");
          document.body.style.overflow = "";
          var note = applyForm.querySelector(".form-note");
          if (note) note.classList.remove("show");
        }, 2200);
      }
    });
  }

  /* --- Contact form --- */
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateContactForm(contactForm)) {
        showNote(contactForm, "Please fix the highlighted fields.", true);
        return;
      }
      showNote(contactForm, "Thank you! Your message has been received — we will reply within 24 hours.", false);
      contactForm.reset();
    });
  }

  /* --- Post a job form --- */
  var postForm = document.getElementById("postJobForm");
  if (postForm) {
    postForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validatePostJobForm(postForm)) {
        showNote(postForm, "Please fix the highlighted fields.", true);
        return;
      }

      var posted = [];
      try { posted = JSON.parse(localStorage.getItem("jp_postedJobs")) || []; } catch (e) { posted = []; }

      var typeField = postForm.querySelector("#postType");
      posted.push({
        id: "p" + Date.now(),
        title: postForm.querySelector("#postTitle").value.trim(),
        company: postForm.querySelector("#postCompany").value.trim(),
        location: postForm.querySelector("#postLocation").value.trim(),
        type: typeField ? typeField.value : "Full Time",
        salary: postForm.querySelector("#postSalary").value.trim() || "As per company standards",
        description: postForm.querySelector("#postDescription").value.trim(),
        requirements: [
          "Relevant experience for the role",
          "Good communication and teamwork skills"
        ],
        skills: ["Communication", "Team Work"],
        email: postForm.querySelector("#postEmail").value.trim(),
        posted: new Date().toISOString().slice(0, 10),
        isNew: true
      });
      localStorage.setItem("jp_postedJobs", JSON.stringify(posted));

      showNote(postForm, "Vacancy posted successfully! It is now live on the Jobs page.", false);
      postForm.reset();
    });
  }

  /* Clear a field's error as soon as the user starts typing again */
  var allForms = document.querySelectorAll("form");
  for (var f = 0; f < allForms.length; f++) {
    (function (form) {
      form.addEventListener("input", function (event) {
        if (event.target.classList.contains("invalid")) clearError(event.target);
      });
    })(allForms[f]);
  }
});
