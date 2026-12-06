/* ============================================================
   jobs.js — dynamic job list (Module 4)
   Functions: showJobs(), filterJobs(), saveJob(),
              openApplyModal(), closeApplyModal(), renderJobTable()
   Job data lives in a JavaScript array (no database). Saved jobs
   are stored in localStorage so the count survives a refresh.
   ============================================================ */

/* ---------- Job data (array → cards are created from this) ---------- */
var JOBS = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "NovaTech Solutions",
    location: "Noida, UP",
    type: "Full Time",
    salary: "₹6 – 9 LPA",
    posted: "2026-11-28",
    summary: "Build responsive web interfaces with HTML, CSS and JavaScript for client projects.",
    description: "NovaTech Solutions is looking for a Frontend Developer who enjoys turning designs into clean, responsive web pages. You will work with our UI team on portals for education and retail clients.",
    requirements: [
      "Strong knowledge of HTML5, CSS3 and JavaScript (ES6)",
      "Experience with responsive design and media queries",
      "Basic understanding of Git and version control",
      "Fresher candidates with strong projects are welcome"
    ],
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"]
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "Analytics Edge",
    location: "Remote",
    type: "Internship",
    salary: "₹15,000 / month",
    posted: "2026-12-01",
    summary: "Analyse business data, build dashboards and present insights to the product team.",
    description: "Analytics Edge offers a 6-month internship where you will clean real datasets, create dashboards and present weekly insights. Mentorship and a completion certificate are provided.",
    requirements: [
      "Comfortable with Excel and basic statistics",
      "Knowledge of SQL or Python is a plus",
      "Good analytical and presentation skills",
      "Available for at least 4 hours a day"
    ],
    skills: ["Excel", "SQL", "Data Visualisation"]
  },
  {
    id: 3,
    title: "UI/UX Design Trainee",
    company: "PixelWave Studio",
    location: "Bengaluru, KA",
    type: "Internship",
    salary: "₹12,000 / month",
    posted: "2026-11-25",
    summary: "Design mobile and web screens, user flows and simple prototypes for startups.",
    description: "PixelWave Studio is hiring design trainees who want hands-on experience with real client briefs. You will create wireframes, high-fidelity screens and design systems under senior designers.",
    requirements: [
      "Portfolio with 2–3 personal projects",
      "Familiarity with Figma or similar tools",
      "Understanding of colour, typography and layout",
      "Curiosity and willingness to iterate"
    ],
    skills: ["Figma", "Wireframing", "Prototyping"]
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Orbit Commerce Pvt. Ltd.",
    location: "Hyderabad, TS",
    type: "Full Time",
    salary: "₹10 – 15 LPA",
    posted: "2026-11-20",
    summary: "Develop e-commerce features end-to-end using modern JavaScript frameworks.",
    description: "Orbit Commerce runs a fast-growing online marketplace. As a Full Stack Developer you will own features from database to deployment, improve performance and ship weekly releases.",
    requirements: [
      "2+ years with JavaScript-based frameworks",
      "Experience with REST APIs and SQL databases",
      "Understanding of authentication and security basics",
      "Ability to debug and write clean, tested code"
    ],
    skills: ["JavaScript", "Node.js", "SQL", "REST APIs"]
  },
  {
    id: 5,
    title: "Digital Marketing Executive",
    company: "BrightReach Media",
    location: "Greater Noida, UP",
    type: "Full Time",
    salary: "₹4 – 6 LPA",
    posted: "2026-11-30",
    summary: "Plan social media campaigns, write ad copy and track performance metrics.",
    description: "BrightReach Media helps local businesses grow online. You will manage social media accounts, run paid campaigns and prepare weekly performance reports for clients.",
    requirements: [
      "Good written English and creative thinking",
      "Knowledge of Meta and Google ad platforms",
      "Basic understanding of SEO and analytics",
      "Freshers with a strong internship record may apply"
    ],
    skills: ["SEO", "Social Media", "Google Ads"]
  },
  {
    id: 6,
    title: "Python Developer (Part Time)",
    company: "SoftSpark Labs",
    location: "Remote",
    type: "Part Time",
    salary: "₹25,000 / month",
    posted: "2026-11-22",
    summary: "Write automation scripts and internal tools for a growing SaaS product.",
    description: "SoftSpark Labs needs a part-time Python developer to automate internal workflows and build small tools. The role offers flexible hours and fully remote work.",
    requirements: [
      "Strong Python fundamentals",
      "Experience with file handling and APIs",
      "Ability to work independently and meet deadlines",
      "8–10 hours per week availability"
    ],
    skills: ["Python", "Automation", "APIs"]
  },
  {
    id: 7,
    title: "Campus Placement Coordinator",
    company: "EduHire Foundation",
    location: "Delhi NCR",
    type: "Part Time",
    salary: "₹18,000 / month",
    posted: "2026-12-02",
    summary: "Coordinate campus drives, schedule interviews and support student candidates.",
    description: "EduHire Foundation works with colleges to organise placement drives. You will coordinate with recruiters, manage student registrations and ensure smooth interview days.",
    requirements: [
      "Excellent organisation and people skills",
      "Comfortable with spreadsheets and scheduling",
      "Good command of English and Hindi",
      "Prior volunteering or event experience is a plus"
    ],
    skills: ["Coordination", "Communication", "Events"]
  },
  {
    id: 8,
    title: "Mobile App Developer",
    company: "FinTrust Microfinance",
    location: "Pune, MH",
    type: "Full Time",
    salary: "₹8 – 12 LPA",
    posted: "2026-11-18",
    summary: "Build secure Android and iOS apps used by thousands of rural customers.",
    description: "FinTrust builds digital tools for financial inclusion. You will develop and maintain our customer-facing mobile apps, focusing on performance, offline support and accessibility.",
    requirements: [
      "Experience with cross-platform mobile development",
      "Knowledge of secure storage and authentication",
      "Understanding of app-store release processes",
      "Passion for usability and accessibility"
    ],
    skills: ["Mobile Development", "Security", "Accessibility"]
  },
  {
    id: 9,
    title: "Content Writing Intern",
    company: "StoryLoom Agency",
    location: "Remote",
    type: "Internship",
    salary: "₹10,000 / month",
    posted: "2026-12-03",
    summary: "Write blogs, website copy and social captions for lifestyle brands.",
    description: "StoryLoom Agency is looking for a curious writer who can research topics, follow brand voice guidelines and deliver polished articles on schedule.",
    requirements: [
      "Strong writing samples (blogs or college magazine)",
      "Good grammar and proofreading skills",
      "Ability to meet deadlines without reminders",
      "Basic SEO knowledge is a bonus"
    ],
    skills: ["Content Writing", "SEO", "Proofreading"]
  },
  {
    id: 10,
    title: "Customer Support Specialist",
    company: "CareFirst BPO",
    location: "Noida, UP",
    type: "Full Time",
    salary: "₹3.5 – 5 LPA",
    posted: "2026-11-26",
    summary: "Resolve customer queries over chat and email with empathy and speed.",
    description: "CareFirst BPO supports D2C brands across India. You will handle customer questions, log issues accurately and escalate complex cases to the technical team.",
    requirements: [
      "Clear written and spoken English",
      "Patience and a helpful attitude",
      "Comfort with ticketing tools (training provided)",
      "Willingness to work in rotational shifts"
    ],
    skills: ["Customer Service", "Chat Support", "Ticketing"]
  }
];

/* ---------- localStorage helpers ---------- */
function getPostedJobs() {
  try { return JSON.parse(localStorage.getItem("jp_postedJobs")) || []; }
  catch (e) { return []; }
}

/* Posted jobs first, then the built-in array */
function getAllJobs() {
  return getPostedJobs().concat(JOBS);
}

function getJobById(id) {
  var all = getAllJobs();
  for (var i = 0; i < all.length; i++) {
    if (String(all[i].id) === String(id)) return all[i];
  }
  return null;
}

function getSavedJobs() {
  try { return JSON.parse(localStorage.getItem("jp_savedJobs")) || []; }
  catch (e) { return []; }
}

/* ---------- Save / un-save a job (count kept in localStorage) ---------- */
function saveJob(id) {
  var saved = getSavedJobs();
  var index = saved.indexOf(String(id));
  if (index === -1) saved.push(String(id));
  else saved.splice(index, 1);
  localStorage.setItem("jp_savedJobs", JSON.stringify(saved));
  updateSavedCount();
  /* Rebuild the visible lists so the button state is correct */
  filterJobs();
  renderJobTable();
  return index === -1;
}

function isSaved(id) {
  return getSavedJobs().indexOf(String(id)) !== -1;
}

/* Refresh every saved-count pill on the page */
function updateSavedCount() {
  var count = getSavedJobs().length;
  var pills = document.querySelectorAll(".saved-count");
  for (var i = 0; i < pills.length; i++) pills[i].textContent = count;
}

/* ---------- Build one job card with document.createElement ---------- */
function buildJobCard(job) {
  var card = document.createElement("article");
  card.className = "card job-card";

  var top = document.createElement("div");
  top.className = "job-top";

  var logo = document.createElement("div");
  logo.className = "job-logo";
  logo.textContent = job.company.charAt(0).toUpperCase();

  var head = document.createElement("div");
  var title = document.createElement("h3");
  var link = document.createElement("a");
  link.href = "job-details.html?id=" + encodeURIComponent(job.id);
  link.textContent = job.title;
  link.style.color = "inherit";
  link.style.textDecoration = "none";
  title.appendChild(link);

  var company = document.createElement("div");
  company.className = "company";
  company.textContent = job.company;

  head.appendChild(title);
  head.appendChild(company);
  top.appendChild(logo);
  top.appendChild(head);
  card.appendChild(top);

  var meta = document.createElement("ul");
  meta.className = "job-meta";
  var metaItems = [
    { text: job.location, cls: "" },
    { text: job.type, cls: job.type === "Full Time" ? "type-fulltime" : (job.type === "Internship" ? "type-internship" : "type-parttime") },
    { text: "Posted " + job.posted, cls: "" }
  ];
  for (var i = 0; i < metaItems.length; i++) {
    var li = document.createElement("li");
    li.textContent = metaItems[i].text;
    if (metaItems[i].cls) li.className = metaItems[i].cls;
    meta.appendChild(li);
  }
  card.appendChild(meta);

  var summary = document.createElement("p");
  summary.className = "job-summary";
  summary.textContent = job.summary || "";
  card.appendChild(summary);

  var foot = document.createElement("div");
  foot.className = "job-foot";

  var salary = document.createElement("span");
  salary.className = "salary";
  salary.textContent = job.salary;

  var actions = document.createElement("div");
  actions.style.display = "flex";
  actions.style.gap = "0.4rem";

  var saveBtn = document.createElement("button");
  saveBtn.className = "save-btn" + (isSaved(job.id) ? " saved" : "");
  saveBtn.type = "button";
  saveBtn.textContent = isSaved(job.id) ? "Saved ✓" : "Save Job";
  saveBtn.addEventListener("click", function () { saveJob(job.id); });

  var applyLink = document.createElement("a");
  applyLink.className = "btn btn-sm";
  applyLink.href = "job-details.html?id=" + encodeURIComponent(job.id);
  applyLink.textContent = "View & Apply";

  actions.appendChild(saveBtn);
  actions.appendChild(applyLink);
  foot.appendChild(salary);
  foot.appendChild(actions);
  card.appendChild(foot);

  return card;
}

/* ---------- Render jobs into a container (showJobs) ---------- */
function showJobs(targetId, limit) {
  var target = document.getElementById(targetId);
  if (!target) return;
  var jobs = getAllJobs();
  if (limit) jobs = jobs.slice(0, limit);
  target.innerHTML = "";
  for (var i = 0; i < jobs.length; i++) {
    target.appendChild(buildJobCard(jobs[i]));
  }
}

/* ---------- Search + filter (keyup on search, change on dropdown) ---------- */
function filterJobs() {
  var grid = document.getElementById("jobCards");
  if (!grid) return;

  var searchEl = document.getElementById("jobSearch");
  var typeEl = document.getElementById("jobType");
  var query = searchEl ? searchEl.value.trim().toLowerCase() : "";
  var type = typeEl ? typeEl.value : "all";

  var jobs = getAllJobs();
  var matches = jobs.filter(function (job) {
    var haystack = (job.title + " " + job.company + " " + job.location + " " + (job.skills || []).join(" ")).toLowerCase();
    var matchesQuery = !query || haystack.indexOf(query) !== -1;
    var matchesType = type === "all" || job.type === type;
    return matchesQuery && matchesType;
  });

  grid.innerHTML = "";

  if (matches.length === 0) {
    var empty = document.createElement("div");
    empty.className = "empty-state";
    var b = document.createElement("b");
    b.textContent = "No jobs found";
    var span = document.createElement("span");
    span.textContent = "Try a different keyword or job type filter.";
    empty.appendChild(b);
    empty.appendChild(span);
    grid.appendChild(empty);
  } else {
    for (var i = 0; i < matches.length; i++) {
      grid.appendChild(buildJobCard(matches[i]));
    }
  }

  var countEl = document.getElementById("resultCount");
  if (countEl) countEl.textContent = matches.length + " job" + (matches.length === 1 ? "" : "s") + " found";

  renderJobTable(matches);
}

/* ---------- Job listing table (title, company, location, type, salary, apply) ---------- */
function renderJobTable(jobs) {
  var tbody = document.getElementById("jobTableBody");
  if (!tbody) return;
  if (!jobs) jobs = getAllJobs();
  tbody.innerHTML = "";

  for (var i = 0; i < jobs.length; i++) {
    (function (job) {
      var tr = document.createElement("tr");

      var tdTitle = document.createElement("td");
      tdTitle.textContent = job.title;

      var tdCompany = document.createElement("td");
      tdCompany.textContent = job.company;

      var tdLocation = document.createElement("td");
      tdLocation.textContent = job.location;

      var tdType = document.createElement("td");
      tdType.textContent = job.type;

      var tdSalary = document.createElement("td");
      tdSalary.textContent = job.salary;

      var tdApply = document.createElement("td");
      var a = document.createElement("a");
      a.className = "btn btn-sm btn-soft";
      a.href = "job-details.html?id=" + encodeURIComponent(job.id);
      a.textContent = "Apply";
      tdApply.appendChild(a);

      tr.appendChild(tdTitle);
      tr.appendChild(tdCompany);
      tr.appendChild(tdLocation);
      tr.appendChild(tdType);
      tr.appendChild(tdSalary);
      tr.appendChild(tdApply);
      tbody.appendChild(tr);
    })(jobs[i]);
  }
}

/* ---------- Apply Now pop-up ---------- */
function openApplyModal(jobId) {
  var modal = document.getElementById("applyModal");
  if (!modal) return;
  var job = getJobById(jobId);
  var titleEl = document.getElementById("applyJobTitle");
  if (titleEl && job) titleEl.textContent = job.title + " — " + job.company;

  var form = document.getElementById("applyForm");
  if (form) {
    form.setAttribute("data-job-id", jobId);
    var note = form.querySelector(".form-note");
    if (note) note.classList.remove("show");
  }
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeApplyModal() {
  var modal = document.getElementById("applyModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- Page wiring ---------- */
document.addEventListener("DOMContentLoaded", function () {

  /* Home page: featured jobs */
  if (document.getElementById("featuredJobs")) {
    showJobs("featuredJobs", 3);
  }

  /* Jobs page: initial list + search/filter events */
  if (document.getElementById("jobCards")) {
    var search = document.getElementById("jobSearch");
    var type = document.getElementById("jobType");

    /* Support jobs.html?q=keyword coming from the home search box */
    var params = new URLSearchParams(window.location.search);
    var q = params.get("q");
    if (q && search) search.value = q;

    filterJobs();

    if (search) search.addEventListener("keyup", filterJobs);
    if (search) search.addEventListener("input", filterJobs);
    if (type) type.addEventListener("change", filterJobs);

    var clearBtn = document.getElementById("clearFilters");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (search) search.value = "";
        if (type) type.value = "all";
        filterJobs();
      });
    }
  }

  /* Job details page */
  if (document.getElementById("jobDetail")) {
    var params2 = new URLSearchParams(window.location.search);
    var id = params2.get("id") || "1";
    var job = getJobById(id);
    var host = document.getElementById("jobDetail");

    if (!job) {
      host.innerHTML = '<div class="empty-state"><b>Job not found</b><span>This vacancy may have been filled or removed. <a href="jobs.html">Browse all jobs</a>.</span></div>';
    } else {
      document.title = job.title + " at " + job.company + " | JobPortal";
      renderJobDetail(job);
    }
  }

  /* Apply modal buttons */
  var openers = document.querySelectorAll("[data-apply-job]");
  for (var i = 0; i < openers.length; i++) {
    openers[i].addEventListener("click", function () {
      openApplyModal(this.getAttribute("data-apply-job"));
    });
  }
  var closers = document.querySelectorAll(".apply-close");
  for (var j = 0; j < closers.length; j++) {
    closers[j].addEventListener("click", closeApplyModal);
  }
  var modalEl = document.getElementById("applyModal");
  if (modalEl) {
    modalEl.addEventListener("click", function (event) {
      if (event.target === modalEl) closeApplyModal();
    });
  }

  /* Home hero search → jobs page */
  var heroForm = document.getElementById("heroSearchForm");
  if (heroForm) {
    heroForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = document.getElementById("heroSearchInput").value.trim();
      window.location.href = "jobs.html" + (value ? "?q=" + encodeURIComponent(value) : "");
    });
  }

  updateSavedCount();
});

/* ---------- Render the full job-details page ---------- */
function renderJobDetail(job) {
  var host = document.getElementById("jobDetail");
  host.innerHTML = "";

  /* Head block */
  var head = document.createElement("div");
  head.className = "job-detail-head";

  var logo = document.createElement("div");
  logo.className = "job-logo";
  logo.textContent = job.company.charAt(0).toUpperCase();

  var info = document.createElement("div");
  var h1 = document.createElement("h2");
  h1.textContent = job.title;
  var comp = document.createElement("div");
  comp.className = "company";
  comp.style.color = "#6425c9";
  comp.style.fontWeight = "600";
  comp.textContent = job.company + " · " + job.location;
  info.appendChild(h1);
  info.appendChild(comp);

  var meta = document.createElement("ul");
  meta.className = "job-meta";
  [job.location, job.type, job.salary, "Posted " + job.posted].forEach(function (text) {
    var li = document.createElement("li");
    li.textContent = text;
    meta.appendChild(li);
  });
  info.appendChild(meta);

  var actions = document.createElement("div");
  actions.className = "actions";

  var saveBtn = document.createElement("button");
  saveBtn.className = "save-btn" + (isSaved(job.id) ? " saved" : "");
  saveBtn.type = "button";
  saveBtn.textContent = isSaved(job.id) ? "Saved ✓" : "Save Job";
  saveBtn.addEventListener("click", function () {
    saveJob(job.id);
    saveBtn.className = "save-btn" + (isSaved(job.id) ? " saved" : "");
    saveBtn.textContent = isSaved(job.id) ? "Saved ✓" : "Save Job";
  });

  var applyBtn = document.createElement("button");
  applyBtn.className = "btn";
  applyBtn.type = "button";
  applyBtn.textContent = "Apply Now";
  applyBtn.addEventListener("click", function () { openApplyModal(job.id); });

  actions.appendChild(saveBtn);
  actions.appendChild(applyBtn);

  head.appendChild(logo);
  head.appendChild(info);
  head.appendChild(actions);
  host.appendChild(head);

  /* Two-column detail area */
  var grid = document.createElement("div");
  grid.className = "detail-grid";

  var main = document.createElement("div");
  main.className = "detail-main";

  var about = document.createElement("div");
  about.className = "detail-card";
  about.innerHTML = "<h2>Job Description</h2>";
  var desc = document.createElement("p");
  desc.textContent = job.description || job.summary || "";
  about.appendChild(desc);
  main.appendChild(about);

  var req = document.createElement("div");
  req.className = "detail-card";
  req.innerHTML = "<h2>Requirements</h2>";
  var ul = document.createElement("ul");
  ul.className = "detail-list";
  (job.requirements || []).forEach(function (r) {
    var li = document.createElement("li");
    li.textContent = r;
    ul.appendChild(li);
  });
  req.appendChild(ul);
  main.appendChild(req);

  var skills = document.createElement("div");
  skills.className = "detail-card";
  skills.innerHTML = "<h2>Skills / Tags</h2>";
  var chips = document.createElement("ul");
  chips.className = "skill-chips";
  (job.skills || []).forEach(function (s) {
    var li = document.createElement("li");
    li.textContent = s;
    chips.appendChild(li);
  });
  skills.appendChild(chips);
  main.appendChild(skills);

  /* Side summary card */
  var side = document.createElement("div");
  side.className = "detail-side";
  var sideCard = document.createElement("div");
  sideCard.className = "detail-card";
  sideCard.innerHTML = "<h2>Job Summary</h2>";

  var rows = [
    ["Company", job.company],
    ["Location", job.location],
    ["Job Type", job.type],
    ["Salary", job.salary],
    ["Date Posted", job.posted],
    ["Openings", "2"]
  ];
  rows.forEach(function (row) {
    var kv = document.createElement("div");
    kv.className = "kv";
    var s = document.createElement("span");
    s.textContent = row[0];
    var b = document.createElement("b");
    b.textContent = row[1];
    kv.appendChild(s);
    kv.appendChild(b);
    sideCard.appendChild(kv);
  });

  var applyBtn2 = document.createElement("button");
  applyBtn2.className = "btn btn-block mt-1";
  applyBtn2.type = "button";
  applyBtn2.textContent = "Apply Now";
  applyBtn2.addEventListener("click", function () { openApplyModal(job.id); });
  sideCard.appendChild(applyBtn2);

  var back = document.createElement("a");
  back.href = "jobs.html";
  back.className = "btn btn-outline btn-block mt-1";
  back.textContent = "← Back to Jobs";
  sideCard.appendChild(back);

  side.appendChild(sideCard);
  grid.appendChild(main);
  grid.appendChild(side);
  host.appendChild(grid);
}
