# JobPortal — Job Portal Website

**PBL Capstone · Web Designing (DCSE0152) · Team B12 · Month 3**

**🌐 Live website:** https://gitcode-boom.github.io/JobPortal/
**📦 Repository:** https://github.com/GITCODE-boom/JobPortal
**🚀 Deployed:** 06/12/2026 · GitHub Pages (main branch, root folder) · Tested on Chrome, Edge and mobile browser

A responsive, multi-page **Job Portal** static website where job seekers can browse and apply for jobs and employers can post vacancies. Built with **HTML5, CSS and JavaScript only** — no database or server needed. Supports **UN SDG 8 — Decent Work and Economic Growth**.

## 📄 Sitemap

| Level | Page | File | Purpose |
|------:|------|------|---------|
| 1 | Home | `index.html` | Landing page with search entry, featured jobs and links to all sections |
| 2 | About | `about.html` | Introduction to the portal and its purpose |
| 2 | Jobs | `jobs.html` | List of available jobs with search + filter |
| 3 | Job Details | `job-details.html` | Full description of a job with an Apply pop-up (under Jobs) |
| 2 | Companies | `companies.html` | Employers registered on the portal |
| 2 | Gallery | `gallery.html` | Photos of placement drives and career events |
| 2 | Login / Register | `login.html` | Sign-in and registration for seekers and employers |
| 3 | Post a Job | `post-job.html` | Vacancy form for employers (under Login / Register) |
| 2 | Contact | `contact.html` | Enquiry form and contact details |

Every page is reachable from Home within **three clicks**; navigation and footer are identical on all pages.

## 📁 Project structure

```
jobportal/
├── index.html            # Home (hero search, featured jobs, how it works)
├── about.html            # About + feature-comparison table + team
├── jobs.html             # Search box, job-type filter, dynamic cards, job table
├── job-details.html      # Full job description + Apply Now pop-up
├── companies.html        # Employer cards
├── gallery.html          # Photo gallery + image viewer (lightbox)
├── login.html            # Login / Register tabs with validation
├── post-job.html         # Employer vacancy form
├── contact.html          # Enquiry form + address, email, map link
├── css/
│   └── style.css         # Single external stylesheet (theme + responsive)
├── js/
│   ├── validation.js     # isValidEmail(), validateRegisterForm(), showError() …
│   ├── menu.js           # toggleMenu(), highlightActivePage()
│   ├── jobs.js           # showJobs(), filterJobs(), saveJob() + job array
│   ├── gallery.js        # openImage(), closeImage()
│   └── common.js         # scrollToTop(), togglePassword()
└── images/               # Gallery photos (placement drives, career events)
```

## 🎨 Theme (report Table 3)

| Element | Style used |
|---------|-----------|
| Header and menu | Light lavender background with dark text |
| Hero section | Light blue background with a centred heading and button |
| Buttons | Purple background with white text |
| Job cards and forms | White or soft pastel boxes with rounded corners |
| Font | One simple sans-serif font for all headings and text |
| Footer | Same design and quick links on every page |

## ⚡ Interactive features (report Table 5)

| Component | What it does | Event |
|-----------|--------------|-------|
| Mobile menu button | Opens/closes the menu on small screens | click |
| Job search box | Shows only the jobs matching the typed words | keyup / input |
| Job type filter | Filters Full Time / Part Time / Internship | change |
| Apply Now pop-up | Opens a window to confirm the application | click |
| Gallery image viewer | Shows a clicked photo in a larger size | click |
| Show / hide password | Lets the user see the password while typing | click |
| Back to top button | Appears after scrolling, returns to the top | scroll, click |
| Save Job | Stores saved jobs in `localStorage`, count survives refresh | click |

Validation rules (report Table 4): full name required · email format · password ≥ 8 chars · passwords must match · login fields required · resume must be PDF/DOC ≤ 2 MB · contact message ≥ 10 characters. Errors show as **red text below the field** (no `alert()` boxes).

## 🧪 Test cases (report Table 8)

| ID | Test case | Expected result | Status |
|----|-----------|-----------------|--------|
| T1 | Open the website | Home page loads with the style | ✅ Pass |
| T2 | Click every menu and footer link | Correct page opens, no broken link | ✅ Pass |
| T3 | Submit the registration form empty | Error messages appear below the fields | ✅ Pass |
| T4 | Enter an email without @ | Email error message is shown | ✅ Pass |
| T5 | Enter different passwords | “Passwords do not match” is shown | ✅ Pass |
| T6 | Search “data” in the job search box | Only matching jobs are shown | ✅ Pass |
| T7 | Select Internship in the filter | Only internship jobs are shown | ✅ Pass |
| T8 | Click Save Job and refresh the page | Saved count remains the same | ✅ Pass |
| T9 | Open the site on a mobile screen | Single column layout, menu button works | ✅ Pass |
| T10 | Open the gallery images | Image opens in larger view and closes | ✅ Pass |
| T11 | Check images and style on the live site | All images and CSS load | ✅ Pass |

## 🚀 Deployment (GitHub Pages)

1. Keep the home page named **`index.html`** at the repository root.
2. Use **relative paths** only (`css/style.css`, `js/jobs.js`, `images/g1.jpg`).
3. Push all files to the **main** branch of a GitHub repository.
4. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** / **root**.
5. Wait a minute — GitHub prints the live URL. **Ours:** https://gitcode-boom.github.io/JobPortal/
6. Open the link in Chrome, Edge and a mobile browser to confirm.

> **Case-sensitivity note:** the server treats `Style.css` and `style.css` as different files. Always match file-name casing exactly, and double-check image paths — these were the two issues found during the original deployment.

### Updating the live site
Edit or upload a file on GitHub → **Commit** with a short message → the Pages site refreshes in 1–2 minutes. To roll back, revert the commit from **History**.

## 🔧 Maintenance plan (report Table 9)

| Task | Frequency | Purpose |
|------|-----------|---------|
| Update job listings | Weekly | Remove old jobs, add new ones |
| Check all links and forms | Monthly | Find broken links/forms |
| Test on new browser versions | Every 3 months | Layout and scripts still work |
| Backup of all files | Monthly | Copy kept via GitHub history |
| Read user feedback (Contact page) | Weekly | Understand user problems |
| Review code, remove unused files | Every 6 months | Keep the project clean |

## 🏃 Run locally

```bash
cd jobportal
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply double-click `index.html` — everything works from `file://` too.

## 🔮 Future enhancements
Back end + database · real authentication and dashboards · resume storage and email notifications · advanced search with alerts · accessibility & multi-language · mobile app.
